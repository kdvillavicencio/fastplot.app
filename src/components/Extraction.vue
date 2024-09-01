<template>
  <div>
    <div id="upload" class="flex flex-row">
      <Button class="w-20" label="Upload" @click="upload" severity="secondary"></Button>
      <FileUpload ref="fileupload" mode="basic" name="demo[]" url="/api/upload" accept="image/*" :maxFileSize="1000000" @upload="onUpload" />
    </div>

    <div id="extracted">
      

    </div>
  </div>

</template>

<script setup lang="ts">
import { ref } from 'vue';

const fileupload = ref();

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