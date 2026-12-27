<script setup lang="ts">
import { computed, ref, watch } from "vue";

/* 待ち時間と文は、lav-cssの textarea-counter.js に合わせている */
const { value, max, textarea } = defineProps<{
  value: string | undefined;
  max: number;
  textarea: HTMLTextAreaElement | null;
}>();

const count = computed(() => value?.length ?? 0);
const remaining = computed(() => max - count.value);

const polite = ref("");
const assertive = ref("");

watch(
  [() => textarea, remaining],
  ([element, rest], _, onCleanup) => {
    element?.setCustomValidity(rest < 0 ? `${-rest}文字超過しています` : "");
    onCleanup(() => element?.setCustomValidity(""));
  },
  { immediate: true },
);

// 最初の表示では読み上げない
watch(remaining, (rest, _, onCleanup) => {
  polite.value = "";
  assertive.value = "";
  const wait = rest < 0 ? 100 : Math.max(1, Math.log10(Math.max(1, rest))) * 1000 + 100;
  const timer = setTimeout(() => {
    if (rest < 0) assertive.value = `${-rest}文字超過`;
    else polite.value = `残り${rest}文字`;
  }, wait);
  onCleanup(() => clearTimeout(timer));
});
</script>

<template>
  <span class="dads-textarea__counter" :data-exceeded="remaining < 0 ? '' : undefined">
    <span class="dads-u-visually-hidden" aria-live="assertive">{{ assertive }}</span>
    <span class="dads-u-visually-hidden" aria-live="polite">{{ polite }}</span>
    <span>{{ count }} / {{ max }}</span>
  </span>
</template>
