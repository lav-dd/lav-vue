<script setup lang="ts">
import { Calendar } from "lav-vue";
import { ref } from "vue";

const value = ref("2027-01-15");
const max = ref("2027-03-20");
</script>

<template>
  <Calendar v-model="value" min="2027-01-10" :max="max" />
  <output>{{ value }}</output>
  <button type="button" @click="value = '2027-02-03'">2月3日にする</button>
  <button type="button" @click="max = '2027-04-30'">4月まで広げる</button>
</template>
