<script setup lang="ts">
defineProps<{
  /** 番号を付ける。番号は、各項目の最初の span に書く */
  marker?: "number";
  /** 項目の間隔（px） */
  spacing?: 4 | 8 | 12;
}>();
</script>

<template>
  <ul class="dads-list" :data-marker="marker" :data-spacing="spacing">
    <slot />
  </ul>
</template>
