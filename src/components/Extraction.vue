<template>
  <div>
    <div id="upload" class="flex flex-row">
      <Button class="w-20" label="Upload" @click="upload" severity="secondary"></Button>
      <FileUpload ref="fileupload" mode="basic" name="demo[]" url="/api/upload" accept="image/*" :maxFileSize="1000000" @upload="onUpload" />
    </div>

    <div id="extracted">
      <hot-table :settings="settings"></hot-table>
    </div>
  </div>

</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { HotTable } from '@handsontable/vue3';
import { registerAllModules } from 'handsontable/registry';

// register Handsontable's modules
registerAllModules();

let rawData: Array<Array<string|number>> = []

const fileupload = ref();
const settings = reactive({
  data: rawData,
  height: 'auto',
  licenseKey: 'non-commercial-and-evaluation',
})
// const data = computed(() => { 
//   return {
//       hotSettings: {
//         data: [],
//         height: 'auto',
//         licenseKey: 'non-commercial-and-evaluation',
//       },
//       secondColumnSettings: {
//         title: 'Second column header',
//       },
//     };
// })
// const data = ref(rawData)

const upload = async () => {
  const url = "http://localhost:5000/data/extract_from_image";

  try {
    const formData = new FormData();
    formData.append('image_file', fileupload.value.files[0]);

    const response = await fetch(url, {
      method: 'POST',
      // mode: 'no-cors',
      // headers: {
      //   // 'accept': 'application/json',
      //   // 'Content-Type': 'multipart/form-data'
      // },  
      body: formData
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const json = await response.json();
    console.log(json);
    settings.data.length = 0
    settings.data.push(...json.data[0])

  } catch (error) {
    console.error(error);
  }

};

const onUpload = () => {
  console.log('uploaded')
  // toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};
</script>

<style scoped>

</style>