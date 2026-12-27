<script setup lang="ts">
import { onMounted } from "vue";
import { prepareCustomElements } from "./internal/custom-elements";

const { padding = "0px" } = defineProps<{
  /** 中身の左右に空ける幅。外側の余白まで影を広げるときに使う */
  padding?: string;
}>();

prepareCustomElements();

onMounted(() => {
  import("lav-css/components/scroll-shadow.js");
});
</script>

<template>
  <dads-scroll-shadow :style="{ '--scroll-shadow-padding': padding }"><slot /></dads-scroll-shadow>
</template>
