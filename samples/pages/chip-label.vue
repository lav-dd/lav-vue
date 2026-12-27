<script setup lang="ts">
import { ChipLabel } from "lav-vue";

const appearances = ["text", "outlined", "filled-1", "filled-2"] as const;
const colors = [
  "gray",
  "blue",
  "light-blue",
  "cyan",
  "green",
  "lime",
  "yellow",
  "orange",
  "red",
  "magenta",
  "purple",
] as const;
</script>

<template>
  <div v-for="appearance in appearances" :key="appearance" class="row">
    <ChipLabel v-for="color in colors" :key="color" :appearance="appearance" :color="color">{{
      color
    }}</ChipLabel>
  </div>
  <ChipLabel title="今の状態">公開中</ChipLabel>
</template>
