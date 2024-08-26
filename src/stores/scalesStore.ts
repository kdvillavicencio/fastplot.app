import { defineStore } from 'pinia'
// import { ChartOptions } from 'chart.js'

// type ScatterScaleSettings = ChartOptions<'scatter'>['scales']
export type BaseScaleSettings = {
  type: 'linear'|'logarithmic'
  titleText: string, 
  titleDisplay: boolean,
  max: number|undefined,
  min: number|undefined,
  position: 'bottom'|'left'|'right'
  gridColor: string,
  tickColor: string,
}

export const useScalesStore = defineStore('scalesStore', {
  state: (): Record<string, BaseScaleSettings> => {
    return {
      // scales: defaultScales
      x: {
        type: 'linear',
        position: 'left',
        titleText: 'Temperature (degC)',
        titleDisplay: true,
        gridColor: '#aaaaaa50',
        tickColor: '#777777',
        max: undefined,
        min: undefined,
      },
      y: {
        type: 'linear',
        position: 'left',
        titleText: 'Density (kg/m3)',
        titleDisplay: true,
        gridColor: '#aaaaaa50',
        tickColor: '#777777',
        max: undefined,
        min: undefined,
      },
    }
  },

  getters: {
    // getScalesSettings(): Record<string, ScaleSettings> {
    //   return this.scales
    // }

    getXAxisSettings(): BaseScaleSettings {
      return this.x
    },

    getYAxisSettings(): BaseScaleSettings {
      return this.y
    }

  },

  actions: {
    // addNewScale() {

    // }


  }
})

// const defaultScaleSettings: ScaleSettings = {
//   type: 'linear',
//   position: 'left',
//   title: { text:'New axis', display: true },
//   max: undefined,
//   min: undefined,
// }
