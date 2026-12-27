<script setup lang="ts">
import type { TocItem } from "../toc";

defineProps<{ items: TocItem[] }>();
</script>

<template>
  <ul class="dads-list" data-spacing="8">
    <li v-for="item in items" :key="item.href">
      <a class="dads-link" :href="item.href">{{ item.label }}</a>
      <TocList v-if="item.children?.length" :items="item.children" />
    </li>
  </ul>
</template>
