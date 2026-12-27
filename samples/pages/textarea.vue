<script setup lang="ts">
import { Textarea } from "lav-vue";
import { ref } from "vue";

const memo = ref("こんにちは");
</script>

<template>
  <Textarea v-model="memo" aria-label="メモ" cols="32" :max="10" />
  <button type="button" @click="memo = ''">空にする</button>
  <output>{{ memo }}</output>

  <Textarea aria-label="エラー" aria-invalid="true" />
  <Textarea aria-label="無効" disabled model-value="入力できません" />
</template>
