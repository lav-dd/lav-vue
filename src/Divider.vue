<script setup lang="ts">
const {
  color = "solid-gray-420",
  appearance = "solid",
  width = 1,
  decorative = false,
} = defineProps<{
  color?: "solid-gray-420" | "solid-gray-536" | "black";
  appearance?: "solid" | "dashed";
  width?: 1 | 2 | 3 | 4;
  /** 話題の区切りではない、飾りの線にする */
  decorative?: boolean;
}>();
</script>

<template>
  <component
    :is="decorative ? 'div' : 'hr'"
    class="dads-divider"
    :data-color="color"
    :data-style="appearance"
    :data-width="width"
  />
</template>
