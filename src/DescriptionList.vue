<script setup lang="ts">
defineProps<{
  /** customのときは、DescriptionListItemのmarkerに番号などを渡す */
  marker?: "bullet" | "custom";
}>();
</script>

<template>
  <dl class="dads-description-list" :data-marker="marker"><slot /></dl>
</template>
