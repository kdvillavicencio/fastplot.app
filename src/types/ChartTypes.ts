export interface ChartDataSet {
  label: string
  backgroundColor: string
  pointRadius: number
  pointHoverRadius: number
  borderWidth: number
  borderColor: string
  showLine: boolean
  data: Array<ChartDataPoint>
}

// export type ChartDataPoint = {[key:string]: number}
export type ChartDataPoint = { x:number, y:number }

export interface ChartScale {}