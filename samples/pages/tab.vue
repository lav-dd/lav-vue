<script setup lang="ts">
import { Button, Tab } from "lav-vue";
import { ref } from "vue";

const tabs = [
  {
    id: "price",
    label: "料金",
    text: "月額800円です。年払いにすると、1か月分が無料になります。",
  },
  { id: "payment", label: "支払い方法", text: "クレジットカードと口座振替に対応しています。" },
  { id: "cancel", label: "解約", text: "設定の「契約」から、いつでも解約できます。" },
];
const selected = ref("price");
</script>

<template>
  <Tab v-model:selected="selected" label="料金プラン" :tabs="tabs">
    <template #panel="{ tab }">
      <p>{{ tab.text }}</p>
    </template>
  </Tab>
  <output>{{ selected }}</output>
  <Button variant="outline" @click="selected = 'cancel'">解約を開く</Button>

  <Tab label="Tabキーで移動するプラン" :tabs="tabs" keys="tab" :heading-level="2">
    <template #panel="{ tab }">
      <p>{{ tab.text }}</p>
    </template>
  </Tab>

  <Tab label="左に並べたプラン" :tabs="tabs" position="left" activation="manual">
    <template #panel="{ tab }">
      <p>{{ tab.text }}</p>
    </template>
  </Tab>
</template>
