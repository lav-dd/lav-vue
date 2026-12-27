<script setup lang="ts">
import { DatePicker, FormControlLabel } from "lav-vue";
import { ref } from "vue";

const value = ref("2027-01-15");
const invalid = ref(false);
const birthday = ref("");
const sizes = ["lg", "md", "sm"] as const;
</script>

<template>
  <FormControlLabel
    label="配送希望日"
    requirement="required"
    :error="invalid ? '＊正しい日付を入力してください。' : ''"
    group
  >
    <DatePicker
      v-model="value"
      v-model:invalid="invalid"
      name="delivery"
      min="2027-01-01"
      max="2027-12-31"
    />
  </FormControlLabel>
  <output>{{ JSON.stringify({ value, birthday }) }}</output>
  <button type="button" @click="value = '2027-03-01'">3月1日にする</button>

  <FormControlLabel label="生年月日" group>
    <DatePicker v-model="birthday" variant="separated" :calendar="false" />
  </FormControlLabel>

  <DatePicker v-for="size in sizes" :key="size" :size="size" :aria-label="size" />
  <DatePicker disabled model-value="2027-01-15" />
  <DatePicker readonly model-value="2027-01-15" />
</template>
