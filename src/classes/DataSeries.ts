import { nanoid } from "nanoid"
import { 
  linear, polynomial, exponential, logarithmic, power,  
  Result as RegressionResult, 
  Options} from "regression"
import { DataSourceType, EquationType, DataPoint, EquationSettings, SeriesSettings } from "../types/DataTypes"
import { ChartDataPoint } from "../types/ChartTypes"

export class DataSeries {
  id: string
  fitId: string
  name: string
  inputType: DataSourceType
  showFitCurve: boolean = true

  equationSettings: EquationSettings
  rawSeriesSettings: SeriesSettings
  fitSeriesSettings: SeriesSettings

  rawDataPoints: Array<DataPoint> = []
  fitDataPoints: Array<DataPoint> = []
  rawChartDataPoints: Array<ChartDataPoint> = []
  fitChartDataPoints: Array<ChartDataPoint> = []
  
  regression?: RegressionResult
  xMin = 0
  xMax = 0
  xScale: 'x' = 'x'
  yScale: 'y' = 'y'

  constructor(name: string, inputType: DataSourceType = 'datapoints') {
    this.id = nanoid(8)
    this.fitId = `${this.id}-curvefit`
    this.name = name
    this.inputType = inputType
    this.rawSeriesSettings = defaultRawSeriesSettings
    this.fitSeriesSettings = defaultFitSeriesSettings
    this.equationSettings = defaultEquationSettings

  }

  getEquation() {
    return this.regression
  }

  getRawChartDataPoints() {
    return this.rawChartDataPoints
  }

  getFitChartDataPoints() {
    return this.fitChartDataPoints
  }

  getEquationSettings() {
    return this.equationSettings
  }

  getRawSeriesSettings() {
    return this.rawSeriesSettings
  }

  getFitSeriesSettings() {
    return this.fitSeriesSettings
  }

  isFitCurveVisible() {
    return this.showFitCurve
  }

  updateRawChartDataPoints() {
    this.rawChartDataPoints = []
    this.rawChartDataPoints.push(...this.parseDPtoChartDP(this.rawDataPoints))
    return this.rawChartDataPoints
  }

  updateFitChartDataPoints() {
    this.fitChartDataPoints = []
    this.fitChartDataPoints.push(...this.parseDPtoChartDP(this.fitDataPoints))
    return this.fitChartDataPoints
  }

  updateRawDataPoints(datapoints: Array<DataPoint>): void {
    this.rawDataPoints = []
    this.rawDataPoints.push(...datapoints)
    this.updateRawChartDataPoints()
  }

  generateFitDataPoints(lowBound: number, upBound: number, dpCount: number = 20): void {
    if (dpCount < 2) { throw 'Invalid datapoint count.'}
    if (!this.regression) { throw 'No equation provided.' }

    const step = (upBound-lowBound)/(dpCount-1)
    let x = lowBound
    let dpArray: Array<DataPoint> = []

    while (x < upBound) {
      const datapoint = this.regression.predict(x)
      dpArray.push(datapoint)
      x = x + step
    }

    this.fitDataPoints = []
    this.fitDataPoints.push(...dpArray)
  }

  generateEquation(xMin?: number, xMax?: number): RegressionResult {
    if (xMin) { this.xMin = xMin - Math.abs(0.1 * xMin) }
    if (xMax) { this.xMax = xMax + Math.abs(0.1 * xMax) }
    const eqSettings = this.equationSettings
    this.regression = this.curveFit(eqSettings.type, { order: eqSettings.order, precision: eqSettings.precision})
    this.generateFitDataPoints(this.xMin, this.xMax, 20)
    return this.regression
  }

  private curveFit(eqType: EquationType, options: Options): RegressionResult {
    switch(eqType) {
      case 'linear':
        return linear(this.rawDataPoints, options)

      case 'polynomial':
        return polynomial(this.rawDataPoints, options)
      
      case 'exponential':
        return exponential(this.rawDataPoints, options)      
      
      case 'logarithmic':
        return logarithmic(this.rawDataPoints, options)
      
      case 'power':
        return power(this.rawDataPoints, options)

    }
  }

  private parseDPtoChartDP(dpArray: Array<DataPoint>) {
    let chartdpArray: Array<ChartDataPoint> = []
    dpArray.forEach((dp) => {
      const chartdp: ChartDataPoint = { x:dp[0], y:dp[1] }
      // chartdp[this.xScale] = dp[0]
      // chartdp[this.yScale] = dp[1]
      chartdpArray.push(chartdp)
    })
    return chartdpArray
  }

}

const defaultRawSeriesSettings: SeriesSettings = {
  name: 'Ethanol Density',
  scale: 'y',
  pointSize: 4,
  pointSizeHover: 6,
  pointColor: 'FF6384', //'FFAD60',
  lineSize: 2,
  borderColor: 'C92246', //'A02334',
  showLine: false,
}

const defaultFitSeriesSettings: SeriesSettings = {
  name: 'Curve fit',
  scale: 'y',
  pointSize: 0.4,
  pointSizeHover: 0.4,
  pointColor: '4CCD9990',
  lineSize: 3,
  borderColor: '4CCD9990',
  showLine: true,
}

const defaultEquationSettings: EquationSettings = {
  type: 'polynomial',
  order: 2,
  precision: 6  
}