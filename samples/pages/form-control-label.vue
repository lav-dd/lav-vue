<script setup lang="ts">
import { FormControlLabel, InputText, Radio } from "lav-vue";
import { ref } from "vue";

const error = ref("");
const plan = ref("free");
</script>

<template>
  <FormControlLabel
    label="氏名"
    requirement="required"
    support="本人確認書類と同じ表記で入力してください。"
    :error="error"
  >
    <InputText autocomplete="off" />
  </FormControlLabel>
  <button type="button" @click="error = error ? '' : '＊氏名を入力してください。'">
    エラーを切り替える
  </button>

  <FormControlLabel
    label="会員番号"
    status="編集不可"
    size="sm"
    for="member"
    direction="horizontal"
  >
    <InputText size="sm" model-value="A-1024" readonly />
  </FormControlLabel>

  <FormControlLabel
    label="プラン"
    requirement="optional"
    support="あとから変えられます。"
    size="lg"
    group
  >
    <Radio v-model="plan" value="free">無料</Radio>
    <Radio v-model="plan" value="paid">有料</Radio>
  </FormControlLabel>
</template>
