import { defineStore } from 'pinia'
import { Result as RegressionResult } from 'regression'
import { DataSeries } from '../classes/DataSeries'
import { EquationSettings, SeriesSettings, DataPoint } from '../types/DataTypes'
import { ChartDataPoint } from "../types/ChartTypes"


export const useDataSeriesStore = defineStore('dataseriesStore', {
  state: () => {
    const initialDataSeries = new DataSeries('Ethanol Density', 'datapoints')
    const dataseriesMap = new Map()

    dataseriesMap.set(initialDataSeries.id, initialDataSeries)
    initialDataSeries.updateRawDataPoints(defaultDataPoints)
    initialDataSeries.generateEquation(-30, 240)
    initialDataSeries.updateFitChartDataPoints()

    return {
      dataseries: dataseriesMap,
      dataseriesList: updateDataSeriesList(dataseriesMap),

      activeDataSeriesId: initialDataSeries.id,
      activeDataSeries: initialDataSeries,
      activeEquation: initialDataSeries.generateEquation(),
      activeShowFitCurve: initialDataSeries.isFitCurveVisible(),

      activeEquationSettings: initialDataSeries.getEquationSettings(),
      activeRawSeriesSettings: initialDataSeries.getRawSeriesSettings(),
      activeFitSeriesSettings: initialDataSeries.getFitSeriesSettings(),

      activeRawChartDataPoints: initialDataSeries.getRawChartDataPoints(),
      activeFitChartDataPoints: initialDataSeries.getFitChartDataPoints(),

    }
  },

  getters: {
    getActiveSeriesId(): String {
      return this.activeDataSeriesId
    }, 

    getDataSeriesList(): Array<{ id:string, label:String }> {
      return this.dataseriesList
    },

    getDataSeries(): DataSeries {
      return this.activeDataSeries as DataSeries
    }, 

    getActiveEquation(): RegressionResult {
      return this.activeEquation as RegressionResult
    },

    isFitCurveVisible(): boolean {
      return this.activeShowFitCurve
    },

    // Chart Config
    getEquationSettings(): EquationSettings {
      // return this.dataseries.get(this.activeDataSeriesId).eqSettings
      return this.activeEquationSettings
    },

    getRawSeriesSettings(): SeriesSettings {
      // return this.dataseries.get(this.activeDataSeriesId).rawSeriesSettings
      return this.activeRawSeriesSettings
    },

    getFitSeriesSettings(): SeriesSettings {
      // return this.dataseries.get(this.activeDataSeriesId).rawSeriesSettings
      return this.activeFitSeriesSettings
    },

    getRawChartDataPoints(): Array<ChartDataPoint> {
      return this.activeRawChartDataPoints
    },

    getFitChartDataPoints(): Array<ChartDataPoint> {
      return this.activeFitChartDataPoints
    },

  },

  actions: {
    newDataSeries(): void {
      const dataseries = new DataSeries('New Series', 'datapoints')
      this.dataseries.set(dataseries.id.toString(), dataseries)
      this.dataseriesList.push({ id:dataseries.id, label:dataseries.name })
      // this.dataseriesList = updateDataSeriesList(this.dataseries)
      this.activeDataSeriesId = dataseries.id
      // return dataseries.id
    },

    changeActiveDataSeries(id: String): void {
      const dataseries = this.  dataseries.get(id)
      this.activeDataSeriesId = dataseries.id
      this.activeDataSeries = dataseries
      this.activeEquation = dataseries.generateEquation()
    },

    updateData(regressionData: Array<DataPoint>, xMin: number, xMax: number) {
      const dataseries = this.activeDataSeries as DataSeries
      dataseries.updateRawDataPoints(regressionData)

      const newRawChartDataPoints = dataseries.updateRawChartDataPoints()
      this.activeRawChartDataPoints = []
      this.activeRawChartDataPoints.push(...newRawChartDataPoints)

      const newEquation = dataseries.generateEquation(xMin, xMax)
      Object.assign(this.activeEquation, newEquation)

      const newFitChartDataPoints = dataseries.updateFitChartDataPoints()
      this.activeFitChartDataPoints = []
      this.activeFitChartDataPoints.push(...newFitChartDataPoints)

    },

    updateEquationSettings() {
      const dataseries = this.activeDataSeries as DataSeries
      const newEquation = dataseries.generateEquation()
      Object.assign(this.activeEquation, newEquation)

      const newFitChartDataPoints = dataseries.updateFitChartDataPoints()
      this.activeFitChartDataPoints = []
      this.activeFitChartDataPoints.push(...newFitChartDataPoints)

    },

    toggleFitCurve(showFitCurve: boolean) {
      const dataseries = this.activeDataSeries as DataSeries
      dataseries.showFitCurve = showFitCurve
      this.activeShowFitCurve  = showFitCurve
      if (dataseries.showFitCurve) {
        this.activeFitChartDataPoints = []
        this.activeFitChartDataPoints.push(...dataseries.getFitChartDataPoints())
      } else { 
        this.activeFitChartDataPoints = []
      }
    }
  }


})

// const defaultDataPoints: Array<DataPoint> = [
//   [-10, 0],
//   [0, 10],
//   [10, 5],
//   [0.5, 5.5],
// ]

// const defaultDataPoints: Array<DataPoint> = [
//   [0.56470588235, 151.866028708],
//   [20.047058823, 152.440191387],
//   [39.5294117647, 151.866028708],
//   [59.2941176470, 150.43062200],
//   [80.188235294, 146.411483253],
//   [99.670588235, 140.09569377],
//   [120, 131.770334928],
//   [139.764705882, 122.870813397],
//   [160.094117647, 113.110047846],
//   [179.858823529, 100.191387559],
// ]

const defaultDataPoints: Array<DataPoint> = [
  [-23.2, 825.2],
  [6.9, 800.5],
  [36.9, 775.3],
  [66.9, 747.8],
  [96.9, 716.7],
  [127, 680.6],
  [151, 647.2],
  [157, 637.7],
  [187, 584],
  [217, 507.1],
  [228, 461.3],
  [241, 276],
]

function updateDataSeriesList(dataseries: Map<string, DataSeries>): Array<{ id:string, label:String }> {
  const list = [] as Array<{ id: string, label: String }>
  dataseries.forEach((series, key) => {
    list.push({ id:key, label:series.name })
  })
  return list
}