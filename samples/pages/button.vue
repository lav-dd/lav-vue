<script setup lang="ts">
import { Button } from "lav-vue";
import { ref } from "vue";

const count = ref(0);
const variants = ["solid-fill", "outline", "text"] as const;
const sizes = ["lg", "md", "sm", "xs"] as const;
</script>

<template>
  <div v-for="variant in variants" :key="variant" class="row">
    <Button v-for="size in sizes" :key="size" :variant="variant" :size="size">保存する</Button>
    <Button :variant="variant" disabled>保存する</Button>
  </div>

  <div class="row">
    <Button @click="count++">増やす</Button>
    <output>{{ count }}</output>
  </div>

  <div class="row">
    <Button href="/" variant="outline" class="my-link">一覧へ</Button>
    <Button href="/" variant="outline" disabled>無効のリンク</Button>
  </div>
</template>
