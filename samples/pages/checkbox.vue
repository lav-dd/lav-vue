<script setup lang="ts">
import { Checkbox, FormControlLabel } from "lav-vue";
import { ref } from "vue";

const days = ["月", "火", "水"];
const agreed = ref(false);
const selected = ref(["火"]);
const sizes = ["lg", "md", "sm"] as const;
</script>

<template>
  <Checkbox v-model="agreed">利用規約に同意する</Checkbox>

  <Checkbox
    :model-value="selected.length === days.length"
    :indeterminate="selected.length > 0 && selected.length < days.length"
    @update:model-value="selected = $event ? [...days] : []"
  >
    すべて
  </Checkbox>
  <FormControlLabel label="曜日" group>
    <Checkbox v-for="day in days" :key="day" v-model="selected" :value="day">{{ day }}</Checkbox>
  </FormControlLabel>
  <output>{{ JSON.stringify({ agreed, selected }) }}</output>

  <Checkbox v-for="size in sizes" :key="size" :size="size" :model-value="true">{{ size }}</Checkbox>
  <FormControlLabel label="エラー" error="＊1つ以上選んでください。" group>
    <Checkbox>選択肢</Checkbox>
  </FormControlLabel>
  <Checkbox :model-value="true" disabled>無効</Checkbox>
</template>
