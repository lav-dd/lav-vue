<script setup lang="ts">
import { onMounted, useId, useTemplateRef, watch } from "vue";
import TocList from "./internal/TocList.vue";
import type { TocItem } from "./toc";

const { items, heading = "このページの内容" } = defineProps<{
  items: TocItem[];
  heading?: string;
  /** 左の枠線 */
  border?: "dotted" | "solid";
}>();

const id = useId();
const nav = useTemplateRef("nav");

// 項目が変わったら、読んでいる見出しの印を置き直す。toc-motion.js は scroll で測り直す
async function mark() {
  await import("lav-css/components/toc-motion.js");
  nav.value?.dispatchEvent(new Event("scroll"));
}
onMounted(mark);
watch(() => JSON.stringify(items), mark, { flush: "post" });
</script>

<template>
  <nav ref="nav" class="dads-toc" :data-border="border" :aria-labelledby="`${id}-heading`">
    <h2 :id="`${id}-heading`" class="dads-toc__heading">{{ heading }}</h2>
    <TocList :items="items" />
  </nav>
</template>
