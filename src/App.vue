<script setup lang="ts">
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import Data from './components/Data.vue'
import Chart from './components/Chart.vue'
import Extraction from './components/Extraction.vue'
// import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <Header />
  <div class="root-container gap-6">
    <Data class="data-container" />
    <Chart class="chart-container"/>
  </div>
  <Extraction />
  <Footer />
  <!-- <div>
    <a href="https://vitejs.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div> -->
  <!-- <HelloWorld msg="Vite + Vue" /> -->
  
</template>

<style scoped>
.root-container {
  display: flex;
  flex-direction: row;
  /* justify-content: space-around; */
  /* max-width: 800px; */
  margin: 20px auto;
  padding: 10px;
}

.data-container {
  flex: 1;
}

.chart-container {
  flex: 2;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
