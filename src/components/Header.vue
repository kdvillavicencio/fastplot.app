<template>
  <div>
    <Menubar >
      <template #start>
        <h2>⚡️ FastPlot - curve fitting simplified!</h2>
      </template>
      <!-- <template #item="{ item, props, hasSubmenu, root }">
          <a v-ripple class="flex items-center" v-bind="props.action">
              <span :class="item.icon" />
              <span class="ml-2">{{ item.label }}</span>
              <Badge v-if="item.badge" :class="{ 'ml-auto': !root, 'ml-2': root }" :value="item.badge" />
              <span v-if="item.shortcut" class="ml-auto border border-surface rounded bg-emphasis text-muted-color text-xs p-1">{{ item.shortcut }}</span>
              <i v-if="hasSubmenu" :class="['pi pi-angle-down', { 'pi-angle-down ml-2': root, 'pi-angle-right ml-auto': !root }]"></i>
          </a>
      </template> -->
      <template #end>
          <div class="flex items-center gap-2">
              <!-- <InputText placeholder="Search" type="text" class="w-32 sm:w-auto" /> -->
              <!-- <Avatar image="/images/avatar/amyelsner.png" shape="circle" /> -->
              <Button outlined :icon="(darkmode)?'pi pi-moon':'pi pi-sun'" @click="toggleDarkMode()" />
              <Button outlined :icon="'pi pi-question-circle'" @click="visibleHelpDrawer = true" />
            </div>
      </template>

    </Menubar>
  </div>

  <div>
    <Drawer v-model:visible="visibleHelpDrawer" header="📖 Quick Guide" position="right" class="!w-full md:!w-80 lg:!w-[30rem]">
      <div class="mt-6">
        <p>Thank you for using FastPlot!</p>
        <p>If you're in need of a quick curve fit but tired of setting up something on a spreadsheet everytime, then you have come to the right place.</p>
        <br/>

        <h3>Data Points</h3>
        <p>You simply add your datapoints on the area provided. There are multiple options to go about this:</p>
        <div>
          <ul>
            <li>  • Enter x,y points one by one, separated by a comma</li>
            <li>  • Paste a comma-separated list of points</li>
            <li>  • Paste from a spreadsheet (two columns: x and y)</li>
          </ul>
        </div>
        <p>NOTE: Each row should be a single point</p>
        <br/>
      
        <h3>Curve Fit</h3>
        <p>This will be calculated from your data points, and will recalculate automatically as you add or remove points.</p>
        <p>At any moment, you can switch between different curve types, and change the order (for polynomial) and precision of the fit.</p>
        <p>We'll give the curve equation and R-squared value.</p>
        <br/>

        <h3>Chart Settings</h3>
        <p>Finally, you can also modify the rendered chart based on your preference, including:</p>
        <div>
          <ul>
            <li>  • Chart Title & Legend</li>
            <li>  • Axis titles, bounds, and scale type</li>
            <li>  • Data point color and size</li>
          </ul>
        </div>
        <br/>

        <!-- <h3>Examples</h3>
        <Button outlined :icon="'pi pi-question-circle'" @click="" />
        <template #footer>
          <div class="flex items-center gap-2">
          </div>
        </template> -->

      </div>

    </Drawer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import { useScalesStore } from '../stores/scalesStore'

const darkmode = ref(true)
const visibleHelpDrawer = ref(false)
// const scalesStore = useScalesStore()

// if (window.matchMedia) {
//   const isDarkMode = window.matchMedia('prefers-color-scheme: dark').matches;
//   if(!isDarkMode) { toggleDarkMode() }
// }

function toggleDarkMode() {
    const element = document.querySelector('html') as HTMLElement;
    element.classList.toggle('my-app-dark');
    darkmode.value = element.classList.contains('my-app-dark')

}



</script>

<style scoped>
p, ul {
  margin-bottom: 0.7em;
}

</style>