<script setup lang="ts">
const { appearance = "filled-1", color = "purple" } = defineProps<{
  appearance?: "text" | "outlined" | "filled-1" | "filled-2";
  color?:
    | "gray"
    | "blue"
    | "light-blue"
    | "cyan"
    | "green"
    | "lime"
    | "yellow"
    | "orange"
    | "red"
    | "magenta"
    | "purple";
}>();
</script>

<template>
  <span class="dads-chip-label" :data-style="appearance" :data-color="color"><slot /></span>
</template>
