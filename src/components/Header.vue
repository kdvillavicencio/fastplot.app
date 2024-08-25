<template>
  <div>
    <Menubar >
      <template #start>
        <p>fastplot.app</p>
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
              <Button :icon="(darkmode)?'pi pi-moon':'pi pi-sun'" size="small" @click="toggleDarkMode()" />
            </div>
      </template>

    </Menubar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const darkmode = ref(true)


function toggleDarkMode() {
    const element = document.querySelector('html') as HTMLElement;
    element.classList.toggle('my-app-dark');
    darkmode.value = element.classList.contains('my-app-dark')
}

</script>

<style scoped>

</style>