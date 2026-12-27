<script setup lang="ts">
import { ScrollShadow } from "lav-vue";
</script>

<template>
  <ScrollShadow>
    <ul class="months">
      <li v-for="month in 12" :key="month">{{ month }}月</li>
    </ul>
  </ScrollShadow>
</template>

<style scoped>
.months {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}

.months li {
  flex-shrink: 0;
  box-sizing: border-box;
  border: 1px solid var(--lav-color-border);
  background: var(--lav-color-surface);
  padding: 2.5rem 1rem;
  width: 8rem;
  text-align: center;
}
</style>
