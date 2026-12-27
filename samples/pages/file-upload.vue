<script setup lang="ts">
import { FileUpload, FormControlLabel, type ExistingFile } from "lav-vue";
import { ref } from "vue";

const files = ref<File[]>([]);
const existing = ref<ExistingFile[]>([
  { name: "領収書_12月.pdf", size: 862_208 },
  { name: "商品の写真.jpg", size: 1_887_436 },
]);
const invalid = ref(false);
</script>

<template>
  <FormControlLabel
    label="添付ファイル"
    requirement="optional"
    support="JPEG、PNG、PDF。3ファイルまで"
  >
    <FileUpload
      v-model="files"
      v-model:existing="existing"
      v-model:invalid="invalid"
      name="attachment"
      multiple
      accept=".jpg,.png,.pdf"
      :max-files="3"
      max-file-size="5MB"
    />
  </FormControlLabel>
  <output>{{
    JSON.stringify({
      files: files.map((file) => file.name),
      existing: existing.map((file) => file.name),
      invalid,
    })
  }}</output>
  <button type="button" @click="files = []">選び直す</button>

  <FormControlLabel label="本人確認書類">
    <FileUpload drop-area-size="none" />
  </FormControlLabel>
</template>
