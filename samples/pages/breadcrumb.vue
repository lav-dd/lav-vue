<script setup lang="ts">
import { Breadcrumb } from "lav-vue";

const items = [{ label: "ホーム", href: "/" }, { label: "設定", href: "/button" }, { label: "通知" }];
</script>

<template>
  <Breadcrumb :items="items" home />
  <Breadcrumb :items="items" label="今のページ" show-label />
</template>
