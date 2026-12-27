<script setup lang="ts">
const {
  headingLevel = 2,
  size = 36,
  chip = false,
  rule,
  shoulder,
} = defineProps<{
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: 64 | 57 | 45 | 36 | 32 | 28 | 24 | 20 | 18 | 16;
  /** 左に印を付ける */
  chip?: boolean;
  /** 下線の太さ（px） */
  rule?: 8 | 6 | 4 | 2;
  /** 見出しの上に置く小さい文字 */
  shoulder?: string;
}>();
</script>

<template>
  <component
    :is="shoulder ? 'hgroup' : 'div'"
    class="dads-heading"
    :data-size="size"
    :data-chip="chip ? '' : undefined"
    :data-rule="rule"
  >
    <p v-if="shoulder" class="dads-heading__shoulder">{{ shoulder }}</p>
    <component :is="`h${headingLevel}`" class="dads-heading__heading"><slot /></component>
  </component>
</template>
