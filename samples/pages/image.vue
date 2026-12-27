<script setup lang="ts">
import { Image } from "lav-vue";
</script>

<template>
  <Image
    src="/images/slide-1.svg"
    alt="山と太陽の絵"
    width="480"
    height="270"
    bordered
    caption="夏の企画展のメインビジュアル"
    caption-appearance="dashed"
  />
  <Image
    src="/images/slide-1.svg"
    alt="企画展のページへ"
    width="480"
    height="270"
    href="/"
    loading="lazy"
  />
</template>
