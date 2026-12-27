<script setup lang="ts">
import { Button, ProgressIndicator } from "lav-vue";
import { ref } from "vue";

const value = ref(20);
const active = ref(true);
</script>

<template>
  <Button @click="value += 40">進める</Button>
  <Button variant="outline" @click="active = !active">表示を切り替える</Button>

  <ProgressIndicator
    label="アップロード中"
    shape="line"
    :value="value"
    :active="active"
    announce
  />
  <ProgressIndicator />
  <ProgressIndicator label="送信中" variant="inlined" />
</template>
