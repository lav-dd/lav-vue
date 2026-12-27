<script setup lang="ts">
import { Button, NotificationBanner } from "lav-vue";
import { ref } from "vue";

const open = ref(true);
const closed = ref(0);
const variants = ["error", "warning", "info-1", "info-2"] as const;
</script>

<template>
  <Button @click="open = !open">保存の結果を切り替える</Button>
  <output>{{ open ? "出ている" : "閉じている" }} {{ closed }}</output>

  <NotificationBanner
    v-model:open="open"
    variant="success"
    heading="変更を保存しました"
    @close="closed++"
  >
    <p>プロフィールに反映されています。</p>
  </NotificationBanner>

  <NotificationBanner
    v-for="variant in variants"
    :key="variant"
    :variant="variant"
    appearance="color-chip"
    heading="1月5日にメンテナンスを行います"
    :close-button="false"
  >
    <p>午前2時から4時まで利用できません。</p>
    <template #actions>
      <Button variant="outline">あとで</Button>
    </template>
  </NotificationBanner>
</template>
