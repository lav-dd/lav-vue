<script setup lang="ts">
import { Button, StepNavigation, type Step } from "lav-vue";
import { ref } from "vue";

const current = ref(2);
const steps: Step[] = [
  { heading: "カート", description: "商品と数量" },
  { heading: "お届け先", description: "住所と日時" },
  { heading: "支払い", description: "カードか振込" },
  { heading: "確認", description: "内容の確認" },
];
const states: Step[] = [
  { heading: "入力", state: "done" },
  { heading: "本人確認", state: "completed-1" },
  { heading: "住所", state: "editing" },
  { heading: "口座", state: "error" },
  { heading: "紹介者", state: "skipped" },
  { heading: "完了" },
];
const links: Step[] = [
  { heading: "カート", href: "/" },
  { heading: "支払い", href: "/button" },
  { heading: "確認" },
];
</script>

<template>
  <StepNavigation :steps="steps" :current="current" />
  <Button :disabled="current === steps.length" @click="current++">次へ</Button>

  <StepNavigation size="small" :steps="states" />

  <StepNavigation
    aria-label="申し込みの手順"
    orientation="vertical"
    size="small"
    :current="2"
    :steps="links"
  />
</template>
