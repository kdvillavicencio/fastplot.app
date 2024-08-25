<template>
  <div>
    <!-- Details -->
    
    <div class="series-control">
      <label for="seriesSelect">Data Series</label>
      <Select id="seriesSelect" v-model="series.id" :options="series.list" optionValue="id" optionLabel="label" placeholder="Select data series" class="w-full md:w-56" @change="changeDataSeries" />
      <Button icon="pi pi-plus" aria-label="Add Series" @click="addSeries" />
      <Button icon="pi pi-trash" aria-label="Delete Series" @click="deleteSeries" />
    </div>
    
    <div class="series-info">
      <div class="series-name">
        <label for="series-name">Series name:</label>
        <InputText id="series-name" v-model="seriesSettings.name" />
      </div>

      <div class="series-datasource">
        <label for="series-datasource">Source of data:</label>
        <SelectButton id="series-datasource" v-model="datasourceType" :options="inputTypeList" optionValue="id" optionLabel="label" aria-labelledby="basic" @change="changeInputType" />
      </div>
    </div>
    
    <!-- Settings -->
    <Fieldset legend="Chart Settings" :toggleable="true">
      <div id="chart-point">
        <label for="chart-point">Data Points:</label>
        <InputNumber v-model="seriesSettings.pointSize" mode="decimal" showButtons :min="1" :max="10" :step="1" />
        <InputGroup>
          <ColorPicker v-model="seriesSettings.pointColor" />
          <InputMask v-model="seriesSettings.pointColor" mask="******" />
        </InputGroup>
      </div>

      <div id="chart-line">
        <label for="chart-point">Border:</label>
        <InputNumber v-model="seriesSettings.lineSize" mode="decimal" showButtons size="small" :min="1" :max="10" :step="1" />
        <InputGroup>
          <ColorPicker v-model="seriesSettings.borderColor" />
          <InputMask v-model="seriesSettings.borderColor" mask="******" />
        </InputGroup>
      </div>
  
      <div class="chart-showLine">
        <label for="chart-showLine">Show line:</label>
        <Checkbox id="chart-showLine" v-model="seriesSettings.showLine" :binary="true" />
      </div>
      <!-- later: axis scale -->

    </Fieldset>

    <!-- Datapoints -->
    <Fieldset legend="Data Points">
    <Textarea autoResize
      :readonly="(datasourceType === 'datapoints') ? null : ''"
      v-model="datapoints"
      :rows="10" fluid
      label="Datapoints"
      placeholder="x1,y1&#10;x2,y2"
      @change="updateRawDataPoints"
      @keydown.enter="updateRawDataPoints"
      @keydown.up="updateRawDataPoints"
      @keydown.down="updateRawDataPoints" />
    </Fieldset>

    <!-- Equation -->
    <Fieldset legend="Equation">
      <div class="curvefit">
        <div class="curvefit-showLine">
          <label for="curvefit-showLine">Show curve fit:</label>
          <Checkbox id="curvefit-showLine" v-model="showFitCurve" :binary="true" @change="toggleFitCurve"/>
        </div>

        <div class="curvefit-type">
          <label for="curvefit-type">Type</label>
          <Select id="curvefit-type" v-model="eqSettings.type" :options="eqTypeList" 
            class="w-full md:w-56" 
            optionLabel="name" optionValue="value" 
            placeholder="Select curve type" 
            @change="updateEquationSettings" ></Select>          
        </div>

        <div class="curvefit-order">
          <label for="curvefit-order">Order:</label>
          <InputNumber id="curvefit-order" v-model="eqSettings.order" :disabled="(eqSettings.type === 'polynomial') ? null : ''"
            mode="decimal" showButtons :min="1" :max="6" @input="updateEquationSettings" />
        </div>

        <div class="curvefit-precision">
          <label for="curvefit-precision">Precision:</label>
          <InputNumber id="curvefit-precision" v-model="eqSettings.precision" mode="decimal" showButtons :min="2" :max="10" @input="updateEquationSettings" />
        </div>
      </div>

      <div class="regression">
        <div class="regression-eq">
          <label for="regression-eq">Equation:</label>
          <Textarea id="regression-eq" v-model="equation.string" autoResize fluid readonly />
        </div>

        <div class="regression-r2">
          <label for="regression-r2">R-squared:</label>
          <Textarea id="regression-r2" v-model="equation.r2" autoResize fluid readonly />
        </div>
      </div>
    </Fieldset>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { DataSourceType, DataPoint, EQUATION_TYPES } from "../types/DataTypes"
import { useDataSeriesStore } from '../stores/chartStore'

const dataseriesStore = useDataSeriesStore()
const activeDataSeries = dataseriesStore.getDataSeries

const datasourceType = ref<DataSourceType>('datapoints')
const inputTypeList = ref([
  { id:'datapoints', label:'Data Points' },
  { id:'equation', label:'Equation' } 
])

const datapoints = ref(parseDataPoints(activeDataSeries.rawDataPoints))
const equation = reactive(dataseriesStore.getActiveEquation)

const series = reactive({
  id: dataseriesStore.getActiveSeriesId,
  list: dataseriesStore.getDataSeriesList,
})

const showFitCurve = ref(dataseriesStore.isFitCurveVisible)

const eqTypeList = [...EQUATION_TYPES]

const seriesSettings = reactive(dataseriesStore.getRawSeriesSettings)
const eqSettings = reactive(dataseriesStore.getEquationSettings)

function addSeries() {
  console.log('New series!')
  dataseriesStore.newDataSeries()
  // const newSeriesId = chartStore.newDataSeries()
  // chartStore.changeActiveDataSeries(newSeriesId)
}

function deleteSeries() {
  console.log('Delete series!')
}

function parseDataPoints(datapoint: Array<DataPoint>) {
  let stringData = ''
  for (const dp of datapoint) {
    stringData += `${dp[0]},${dp[1]}\n`
  }
  return stringData
}

function changeDataSeries() {
  // change active series in series store
  dataseriesStore.changeActiveDataSeries(series.id)
  // chartStore.changeActiveDataSeries(seriesId.value)
  // console.log('Change Data Series', seriesId.value)
}

function changeInputType() {
  // consider setting this up only during the init?
  console.log('Change Input', datasourceType.value)
}

function updateRawDataPoints() {
  let regressionData: Array<[number, number]> = []
  const dpString = datapoints.value
  const dpArray = dpString.split('\n')
  dpArray.forEach((dp) => {
    try {
      const xy = dp.split(',')
      if (xy.length !== 2) { throw 'Error'}
      regressionData.push([ Number(xy[0]), Number(xy[1]) ])
    } catch (err) {
      console.error(err)
    }
  })

  dataseriesStore.updateData(regressionData)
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