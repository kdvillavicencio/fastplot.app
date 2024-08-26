<template>
  <div>
    <div class="my-5">
      <Fieldset legend="Chart">
        <Scatter id="scatterChart" :data="chartData" :options="chartOptions" />
      </Fieldset>
    </div>

    <div id="chart-settings-container" class="flex flex-row gap-4">
      <Fieldset class="chart-settings" legend="Chart Settings">

        <div class="flex-1">
          <label for="chart-title">Chart Title</label>
          <InputText id="chart-title" v-model="chartSettings.title" size="small" :disabled="!chartSettings.showTitle" fluid/>
          <!-- <InputText id="chart-title" v-model="chartSettings.title" aria-describedby="username-help" /> -->
          <!-- <small id="username-help">Enter your username to reset your password.</small> -->    
        </div>

        <div class="flex flex-col m-2 gap-1">
          <div class="flex items-center gap-2">
            <Checkbox id="chart-showTitle" v-model="chartSettings.showTitle" :binary="true" />
            <label for="chart-showTitle">Show Title</label>
          </div> 

          <div class="flex items-center gap-2">
            <Checkbox id="chart-showLegend" v-model="chartSettings.showLegend" :binary="true" />
            <label for="chart-showLegend">Show Legend</label>
          </div> 

          <div class="flex items-center gap-2">
            <Checkbox id="xaxis-display" v-model="xAxisSettings.titleDisplay" :binary="true" />
            <label for="xaxis-display">Show X-Axis</label>
          </div> 

          <div class="flex items-center gap-2">
            <Checkbox id="yaxis-display" v-model="yAxisSettings.titleDisplay" :binary="true" />
            <label for="yaxis-display">Show Y-Axis</label>
          </div>                         
        </div>
        
      </Fieldset>

      <!-- X-Axis Settings -->
      <Fieldset class="flex-1 flex-col gap-y-2" legend="X-Axis">
      <!-- <div class="my-2"> -->

        <!--
        <Divider align="left" type="solid" class="m-0">
          <b>X-Axis</b>
        </Divider>
         -->

        <div class="flex-1">
          <label for="chart-point" class="mb-2">Title</label>
          <InputText class="" v-model="xAxisSettings.titleText" size="small" fluid />
        </div>

        <div class="flex-col flex-auto">
          <label for="curvefit-type">Scale</label>
          <Select id="curvefit-type" v-model="xAxisSettings.type" :options="scalesTypeList" 
            optionLabel="label" optionValue="id" class="min-w-44"
              placeholder="Select scale type" fluid></Select>          
        </div>

        <div class="flex flex-row gap-2">
          <div class="flex-col">
            <label for="curvefit-precision">Min</label>
            <IconField>
              <InputNumber id="xAxisSettings-min" v-model="xAxisSettings.min" mode="decimal" size="small" fluid />
              <InputIcon class="clear-button pi pi-times" @click="clearMinMax('x', 'min')"/>
            </IconField>
          </div>

          <div class="flex-col">
            <label for="curvefit-precision">Max</label>
            <IconField>
              <InputNumber id="xAxisSettings-max" v-model="xAxisSettings.max" mode="decimal" size="small" fluid />
              <InputIcon class="clear-button pi pi-times" @click="clearMinMax('x', 'max')"/>
            </IconField>
          </div>

        </div>

      <!-- </div> -->
      </Fieldset>

      <!-- Y-Axis Settings -->
      <Fieldset class="flex-1 flex-col gap-y-2" legend="Y-Axis">
      <!-- <div class="my-2"> -->

        <!--
        <Divider align="left" type="solid" class="m-0">
          <b>Y-Axis</b>
        </Divider>
         -->

        <div class="flex-1">
          <label for="chart-point" class="mb-2">Title</label>
          <InputText class="" v-model="yAxisSettings.titleText" size="small" fluid />
        </div>

        <div class="flex-col flex-auto">
          <label for="curvefit-type">Scale</label>
          <Select id="curvefit-type" v-model="yAxisSettings.type" :options="scalesTypeList" 
            optionLabel="label" optionValue="id" class="min-w-44"
              placeholder="Select scale type" fluid></Select>          
        </div>

        <div class="flex flex-row gap-2">
          <div class="flex-col">
            <label for="curvefit-precision">Min</label>
            <IconField>
              <InputNumber id="xAxisSettings-min" v-model="yAxisSettings.min" mode="decimal" size="small" fluid />
              <InputIcon class="clear-button pi pi-times" @click="clearMinMax('y', 'min')"/>
            </IconField>
          </div>

          <div class="flex-col">
            <label for="curvefit-precision">Max</label>
            <IconField>
              <InputNumber id="xAxisSettings-max" v-model="yAxisSettings.max" mode="decimal" size="small" fluid />
              <InputIcon class="clear-button pi pi-times" @click="clearMinMax('y', 'max')"/>
            </IconField>
          </div>

        </div>

      <!-- </div> -->
      </Fieldset>

    </div>

  </div>

</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { Scatter } from 'vue-chartjs'
import { Chart, 
  ChartData, ChartDataset, Point,
  ScatterController, 
  LinearScale, LogarithmicScale, 
  PointElement, LineElement, Tooltip,
  ChartOptions, Title, Legend } from 'chart.js'
import { useDataSeriesStore } from '../stores/chartStore'
import { useScalesStore, BaseScaleSettings } from '../stores/scalesStore'
import { SCALE_TYPES } from '../types/DataTypes'

Chart.register(ScatterController, LinearScale, LogarithmicScale, PointElement, LineElement, Title, Legend, Tooltip)

const chartStore = useDataSeriesStore()
const scalesStore = useScalesStore()

const chartSettings = reactive({ 
  title: 'Sample Chart',
  showTitle: true,
  showLegend: true, 
})

const scalesTypeList = [...SCALE_TYPES]
const xAxisSettings = reactive(scalesStore.getXAxisSettings)
const yAxisSettings = reactive(scalesStore.getYAxisSettings)


const datasetMap: Record<string, ChartDataset<'scatter'>> = {}

const chartData = computed((): ChartData<'scatter'> => {
  const activeId = String(chartStore.getActiveSeriesId)
  const rawSeriesSettings = chartStore.getRawSeriesSettings
  const fitSeriesSettings = chartStore.getFitSeriesSettings
  const rawChartDataPoints = chartStore.getRawChartDataPoints
  const fitChartDataPoints = chartStore.getFitChartDataPoints

  const showFitCurve = chartStore.isFitCurveVisible
  if (showFitCurve) {
    delete datasetMap[`${activeId}-curvefit`]
    datasetMap[`${activeId}-curvefit`] = {
      label: fitSeriesSettings.name.toString(),
      backgroundColor: `#${fitSeriesSettings.pointColor}`,
      pointRadius: fitSeriesSettings.pointSize,
      pointHoverRadius: fitSeriesSettings.pointSizeHover,
      borderWidth: fitSeriesSettings.lineSize,
      borderColor: `#${fitSeriesSettings.borderColor}`,
      showLine: fitSeriesSettings.showLine,
      data: fitChartDataPoints as Point[],
    }
  } else {
    delete datasetMap[`${activeId}-curvefit`]
  }

  delete datasetMap[activeId]
  datasetMap[activeId] = {
      animation: false,
      label: rawSeriesSettings.name.toString(),
      backgroundColor: `#${rawSeriesSettings.pointColor}`,
      pointRadius: rawSeriesSettings.pointSize,
      pointHoverRadius: rawSeriesSettings.pointSizeHover,
      borderWidth: rawSeriesSettings.lineSize,
      borderColor: `#${rawSeriesSettings.borderColor}`,
      showLine: rawSeriesSettings.showLine,
      data: rawChartDataPoints as Point[],
    }



  return {
    datasets: Object.values(datasetMap)
  }
})


const chartOptions = computed(() => {
  const scales = {
    x: getChartScaleConfig(scalesStore.getXAxisSettings),
    y: getChartScaleConfig(scalesStore.getYAxisSettings),
  }

  return {
    responsive: true,
    // animation:false,
    // animations: {
    //   x: {
    //     from: undefined,
    //     to: undefined,
    //   },
    //   y: {
    //     from: false,
    //     to: false,
    //   }, 
    // },
    scales: scales,
    plugins: {
      legend: getLegendObject(),
      title: {
        display: chartSettings.showTitle,
        text: chartSettings.title.toString(),
        font: { size: 16 }
      }
    },
  } as ChartOptions<'scatter'>
})

function getLegendObject() {
  if(chartSettings.showLegend) {
    return {
      dislay: chartSettings.showLegend,
      position: 'bottom',
    }
  } else {
    return false
  }
}

function getChartScaleConfig(settings: BaseScaleSettings) {
  return {
    type: settings.type,
    position: settings.position,
    title: { 
      text:settings.titleText, 
      display: settings.titleDisplay,
      font: { size: 14 }
    },
    grid: { color:settings.gridColor },
    ticks: { color:settings.tickColor },
    min: settings.min,
    max: settings.max,
  }
}

function clearMinMax(axis:'x'|'y', bound:'max'|'min') {
  if (axis === 'x') { xAxisSettings[bound] = undefined }
  if (axis === 'y') { yAxisSettings[bound] = undefined }
}

</script>

<style scoped>
.chart-settings-container {
  display: flex;
  flex-direction: row;
}

.chart-settings {
  flex: 1;
}

.axis-settings {
  flex: 1;
}

.clear-button {
  cursor: pointer;
}
</style>