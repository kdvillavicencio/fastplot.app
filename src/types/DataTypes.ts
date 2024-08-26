export type DataSourceType = typeof DATA_SOURCE_TYPES[number]
export type EquationType = typeof EQUATION_TYPES[number]['value']
export type DataPoint = [number, number]

export type EquationSettings = {
  type: EquationType
  order: number
  precision?: number
}

export type SeriesSettings = {
  name: string
  scale: string
  pointSize: number
  pointSizeHover: number
  pointColor: string
  lineSize: number
  borderColor: string
  showLine: boolean
}

export const DATA_SOURCE_TYPES = [
  'datapoints', 
  'equation',
] as const

export const EQUATION_TYPES = [
  { value:'linear', name:'Linear' },
  { value:'polynomial', name:'Polynomial' },
  { value:'exponential', name:'Exponential' },
  { value:'logarithmic', name:'Logarithmic' },
  { value:'power', name:'Power' },
] as const

export const SCALE_TYPES = [
  { id:'linear', label:'Linear' },
  { id:'logarithmic', label:'Logarithmic' },
]