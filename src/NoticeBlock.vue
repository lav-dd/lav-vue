<script setup lang="ts">
const { appearance = "fill-solid", color = "light-blue" } = defineProps<{
  appearance?: "border-rounded" | "border-solid" | "fill-rounded" | "fill-solid";
  /** light-blueは、lavでは紫になる */
  color?: "gray" | "light-blue";
  heading?: string;
  /** 書かなければ、headingは見出しではなくただの文字になる */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
}>();
</script>

<template>
  <div class="dads-notice-block" role="note" :data-style="appearance" :data-color="color">
    <component
      :is="headingLevel ? `h${headingLevel}` : 'div'"
      v-if="heading"
      class="dads-notice-block__header"
      >{{ heading }}</component
    >
    <div class="dads-notice-block__body"><slot /></div>
  </div>
</template>
