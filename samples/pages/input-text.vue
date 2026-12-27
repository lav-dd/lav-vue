<script setup lang="ts">
import { InputText } from "lav-vue";
import { ref, useTemplateRef } from "vue";

const name = ref("山田");
const count = ref<number | string>(1);
const nameInput = useTemplateRef("nameInput");
const sizes = ["lg", "md", "sm"] as const;
</script>

<template>
  <InputText
    v-for="size in sizes"
    :key="size"
    :size="size"
    :aria-label="size"
    placeholder="山田 花子"
  />
  <InputText aria-label="エラー" aria-invalid="true" model-value="山田" />
  <InputText aria-label="編集不可" readonly model-value="山田 花子" />
  <InputText aria-label="無効" disabled model-value="山田 花子" />

  <InputText ref="nameInput" v-model="name" aria-label="氏名" />
  <InputText v-model="count" aria-label="個数" type="number" min="1" />
  <output>{{ JSON.stringify({ name, count }) }}</output>
  <button type="button" @click="name = '佐藤'">佐藤にする</button>
  <button type="button" @click="nameInput?.element?.focus()">氏名へ移動</button>
</template>
