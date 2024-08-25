<template>
  <div>
    <Scatter id="scatterChart" :data="chartData" :options="chartOptions" />

    <div class="chart-settings-container">
      <Fieldset class="chart-settings" legend="Chart Settings">
        <label for="chart-title">Chart Title</label>
        <InputText id="chart-title" v-model="chartSettings.title" :disabled="!chartSettings.showTitle"/>
        <!-- <InputText id="chart-title" v-model="chartSettings.title" aria-describedby="username-help" /> -->
        <!-- <small id="username-help">Enter your username to reset your password.</small> -->    
        <br />

        <Checkbox id="chart-showTitle" v-model="chartSettings.showTitle" :binary="true" />
        <label for="chart-showTitle">Show Title</label>

        <br/>

        <Checkbox id="chart-showLegend" v-model="chartSettings.showLegend" :binary="true" />
        <label for="chart-showLegend">Show Legend</label>

      </Fieldset>

      <Fieldset class="scale-settings" legend="Scale Settings">
        <!-- <Select v-model="scales" :options="scalesList" optionLabel="name" placeholder="Select data series" class="w-full md:w-56" change="changeDataSeries" /> -->
        <!-- <InputText id="chart-title" v-model="chartSettings.title" :disabled="!chartSettings.showTitle"/> -->
        <!-- 
          - title
          - min
          - max
        -->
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
  PointElement, LineElement, 
  ChartOptions, Title, Legend } from 'chart.js'
import { useDataSeriesStore } from '../stores/chartStore'

Chart.register(ScatterController, LinearScale, LogarithmicScale, PointElement, LineElement, Title, Legend)

const chartStore = useDataSeriesStore()

const chartSettings = reactive({ 
  title: 'Hello',
  showTitle: true,
  showLegend: true, 
})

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
    scales: {
        x: {
          type: 'linear',
          position: 'bottom'
        }
    },
    plugins: {
      title: {
        display: chartSettings.showTitle,
        text: chartSettings.title.toString(),
      },
      legend: { 
        dislay: chartSettings.showLegend,
        position: 'bottom',
      },
    },
  } as ChartOptions<'scatter'>
})

</script>

<style scoped>
.chart-settings-container {
  display: flex;
  flex-direction: row;
}

.chart-settings {
  flex: 1;
}

.scale-settings {
  flex: 1;
}

</style>