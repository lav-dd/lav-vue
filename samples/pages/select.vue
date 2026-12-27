<script setup lang="ts">
import { Select } from "lav-vue";
import { ref } from "vue";

const areas = ["東京都", "大阪府", "福岡県"];
const area = ref("大阪府");
const count = ref<number>();
const sizes = ["lg", "md", "sm"] as const;
</script>

<template>
  <Select v-model="area" aria-label="都道府県">
    <option v-for="name in areas" :key="name">{{ name }}</option>
  </Select>
  <button type="button" @click="area = '福岡県'">福岡県にする</button>
  <output>{{ area }}</output>

  <Select v-model="count" aria-label="個数">
    <option v-for="i in 3" :key="i" :value="i">{{ i }}個</option>
  </Select>
  <p data-testid="count">{{ JSON.stringify(count) }}</p>

  <Select v-for="size in sizes" :key="size" :size="size" :aria-label="size">
    <option>東京都</option>
  </Select>
  <Select aria-label="エラー" aria-invalid="true"><option>選択してください</option></Select>
  <Select aria-label="無効" disabled><option>東京都</option></Select>
</template>
