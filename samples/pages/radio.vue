<script setup lang="ts">
import { FormControlLabel, Radio } from "lav-vue";
import { ref } from "vue";

const payment = ref("card");
const sizes = ["lg", "md", "sm"] as const;
</script>

<template>
  <FormControlLabel label="支払い方法" group>
    <Radio v-model="payment" value="card">クレジットカード</Radio>
    <Radio v-model="payment" value="bank">銀行振込</Radio>
    <Radio v-model="payment" value="cash" disabled>代金引換</Radio>
  </FormControlLabel>
  <output>{{ payment }}</output>
  <button type="button" @click="payment = 'card'">カードに戻す</button>

  <Radio
    v-for="size in sizes"
    :key="size"
    :size="size"
    :model-value="size"
    :value="size"
    :name="`size-${size}`"
    >{{ size }}</Radio
  >
  <Radio value="x" aria-invalid="true">エラー</Radio>
</template>
