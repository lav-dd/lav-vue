<script setup lang="ts">
import NewTabIcon from "./NewTabIcon.vue";

defineProps<{ label: string; isNewTab?: boolean }>();
</script>

<template>
  <slot name="icon" />
  <span class="dads-menu-list__label">
    {{ label }}
    <NewTabIcon v-if="isNewTab" class="dads-menu-list__tail-icon" />
    <slot name="tail-icon" />
  </span>
</template>
