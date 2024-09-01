<template>
  <div>  
    <Toast position="top-left" group="datapointError" />

    <!-- Details -->
    <!--
    <div class="series-control">
      <label for="seriesSelect">Data Series</label>
      <Select id="seriesSelect" v-model="series.id" :options="series.list" optionValue="id" optionLabel="label" placeholder="Select data series" class="w-full md:w-56" @change="changeDataSeries" />
      <Button icon="pi pi-plus" aria-label="Add Series" @click="addSeries" />
      <Button icon="pi pi-trash" aria-label="Delete Series" @click="deleteSeries" />
    </div>
    -->
    
    <div class="series-info">
      <div class="flex flex-col">
        <label for="series-name">Series name</label>
        <InputText id="series-name" v-model="seriesSettings.name" />
      </div>
      <!--
      <div class="series-datasource">
        <label for="series-datasource">Source of data:</label>
        <SelectButton id="series-datasource" v-model="datasourceType" :options="inputTypeList" optionValue="id" optionLabel="label" aria-labelledby="basic" @change="changeInputType" />
      </div>
      -->
    </div>
    
    <!-- Datapoints -->
    <!-- <Divider align="left" type="solid" class="m-0">
      <b>📝 Data Points</b>
    </Divider>
    
    <div class="m-4"> -->
      <Fieldset legend="📝 Data Points" :toggleable="true">
      <small id="datapoints-help" class="text-slate-500">Allows comma- or tab-separated (eg. from spreadsheet) pairs.</small>    
      <Textarea
        class="overflow-y-auto"
        :readonly="(datasourceType === 'datapoints') ? false : true"
        v-model="datapoints"
        :rows="10" fluid
        label="Datapoints"
        placeholder="x1,y1&#10;x2,y2"
        @change="updateRawDataPoints"
        @keydown.enter="updateRawDataPoints"
        @keydown.up="updateRawDataPoints"
        @keydown.down="updateRawDataPoints" />
      </Fieldset>
    <!-- </div> -->

    <!-- Equation -->
    <!-- <Divider align="left" type="solid" class="m-0">
      <b>Curve Fit</b>
    </Divider> -->

    <!-- <div class="m-4"> -->
    <Fieldset legend="📈 Curve Fit" :toggleable="true">
      <div id="curvefit" class="flex flex-col gap-4 my-2">
        <div class=" flex items-center gap-2">
          <Checkbox id="curvefit-showLine" v-model="showFitCurve" :binary="true" @change="toggleFitCurve"/>
          <label for="curvefit-showLine">Show curve fit</label>
        </div>

        <div class="flex flex-row gap-2">
          <div class="flex-col flex-auto">
            <label for="curvefit-type">Type</label>
            <Select id="curvefit-type" v-model="eqSettings.type" :options="eqTypeList" 
              class="min-w-44" 
              optionLabel="name" optionValue="value" 
              placeholder="Select curve type" 
              @change="updateEquationSettings" fluid></Select>          
          </div>

          <div class="flex-col">
            <label for="curvefit-order">Order:</label>
            <InputNumber id="curvefit-order" class="max-w-20" v-model="eqSettings.order" :disabled="(eqSettings.type === 'polynomial') ? false : true"
              mode="decimal" showButtons :min="1" :max="6" @input="updateEquationSettings" fluid />
          </div>

          <div class="flex-col">
            <label for="curvefit-precision">Precision:</label>
            <InputNumber id="curvefit-precision" class="max-w-20" v-model="eqSettings.precision" 
              mode="decimal" showButtons :min="2" :max="10" @input="updateEquationSettings" fluid />
          </div>
        </div>

      </div>

      <div class="regression">
        <div class="regression-eq">
          <label for="regression-eq">Equation:</label>
          <Textarea id="regression-eq" v-model="equation.string" autoResize fluid readonly />
        </div>

        <div class="regression-r2">
          <label for="regression-r2">R-squared:</label>
          <InputNumber id="regression-r2" v-model="equation.r2" :maxFractionDigits="8" autoResize fluid readonly />
        </div>
      </div>
    </Fieldset>
    <!-- </div> -->

    <!-- Settings -->
    <Fieldset legend="⚙️ Chart Settings" class="flex flex-col" :toggleable="true" :collapsed="true">
      <div id="chart-point" class="flex flex-row sm:flex-row sm:items-center gap-4 my-2">
        <div class="flex-1">
          <label for="chart-point" class="mb-2">Data Point Size</label>
          <InputNumber class="" v-model="seriesSettings.pointSize" mode="decimal" showButtons :min="1" :max="10" :step="1" fluid />
        </div>
        <div class="flex-1">
          <label for="chart-point" class="mb-2">Data Points Color</label>
          <InputGroup>
            <ColorPicker v-model="seriesSettings.pointColor" />
            <InputMask v-model="seriesSettings.pointColor" mask="******" fluid/>
          </InputGroup>
        </div>
      </div>

      <div id="chart-line" class="flex flex-row sm:flex-row sm:items-center gap-4 my-2">
        <div class="flex-1">
          <label for="chart-point" class="mb-2">Border Thickness</label>
          <InputNumber v-model="seriesSettings.lineSize" mode="decimal" showButtons size="small" :min="1" :max="10" :step="1" fluid/>
        </div>
        <div class="flex-1">
          <label for="chart-point" class="mb-2">Border Color</label>
          <InputGroup>
            <ColorPicker v-model="seriesSettings.borderColor" />
            <InputMask v-model="seriesSettings.borderColor" mask="******" fluid/>
          </InputGroup>
        </div>
      </div>
  
      <div class="chart-showLine flex items-center gap-2">
        <Checkbox id="chart-showLine" v-model="seriesSettings.showLine" :binary="true" />
        <label for="chart-showLine">Show line</label>
      </div>

    </Fieldset>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useToast } from 'primevue/usetoast';
import { DataSourceType, DataPoint, EQUATION_TYPES } from "../types/DataTypes"
import { useDataSeriesStore } from '../stores/chartStore'

const dataseriesStore = useDataSeriesStore()
const activeDataSeries = dataseriesStore.getDataSeries
const toast = useToast()

const datasourceType = ref<DataSourceType>('datapoints')
// const inputTypeList = ref([
//   { id:'datapoints', label:'Data Points' },
//   { id:'equation', label:'Equation' } 
// ])

const datapoints = ref(parseDataPoints(activeDataSeries.rawDataPoints))
const equation = reactive(dataseriesStore.getActiveEquation)

// const series = reactive({
//   id: dataseriesStore.getActiveSeriesId,
//   list: dataseriesStore.getDataSeriesList,
// })

const showFitCurve = ref(dataseriesStore.isFitCurveVisible)

const eqTypeList = [...EQUATION_TYPES]

const seriesSettings = reactive(dataseriesStore.getRawSeriesSettings)
const eqSettings = reactive(dataseriesStore.getEquationSettings)

// function addSeries() {
//   console.log('New series!')
//   dataseriesStore.newDataSeries()
//   // const newSeriesId = chartStore.newDataSeries()
//   // chartStore.changeActiveDataSeries(newSeriesId)
// }

// function deleteSeries() {
//   console.log('Delete series!')
// }

function parseDataPoints(datapoint: Array<DataPoint>) {
  let stringData = ''
  for (const dp of datapoint) {
    stringData += `${dp[0]}, ${dp[1]}\n`
  }
  return stringData
}

// function changeDataSeries() {
//   // change active series in series store
//   dataseriesStore.changeActiveDataSeries(series.id)
//   // chartStore.changeActiveDataSeries(seriesId.value)
//   // console.log('Change Data Series', seriesId.value)
// }

// function changeInputType() {
//   // consider setting this up only during the init?
//   console.log('Change Input', datasourceType.value)
// }

function updateRawDataPoints() {
  toast.removeGroup('datapointError')
  let xMin = 0
  let xMax = 0
  let errArray = [] as Array<string>
  let regressionData: Array<[number, number]> = []
  const dpString = datapoints.value
  const dpArray = dpString.split('\n')
  dpArray.forEach((dp, i) => {
    if (dp === '') { return }
    try {
      const xy = dp.split(/,|\t/)
      if (xy.length !== 2) { throw `Row ${i+1}: Number pair required`}
      if (isNaN(Number(xy[0])) || isNaN(Number(xy[1]))) { throw `Row ${i+1}: Not a number` }

      regressionData.push([ Number(xy[0]), Number(xy[1]) ])
      if (i === 0) { xMin = Number(xy[0]); xMax = Number(xy[0]); }
      if (Number(xy[0]) < xMin) { xMin = Number(xy[0]) }
      if (Number(xy[0]) > xMax) { xMax = Number(xy[0]) }

    } catch (err) {
      errArray.push(err as string)
      // console.error(err)
    }
  })

  if(errArray.length > 0) {
    let errMessage = errArray.reduce((acc, current, idx) => {
      return `${acc}${(idx === 0) ? '' : '\n'}${current}`
    }, '')
    toast.add({ 
        severity: 'error', 
        summary: 'Data Point Error', 
        detail: errMessage, 
        group: 'datapointError', 
        // life: 5000 
      });

  }
  
  dataseriesStore.updateData(regressionData, xMin, xMax)
}

function updateEquationSettings() {
  dataseriesStore.updateEquationSettings()
}

function toggleFitCurve() {
  dataseriesStore.toggleFitCurve(showFitCurve.value)
}

</script>

<style scoped>

</style>