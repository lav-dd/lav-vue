<script setup lang="ts">
import MenuList from "./MenuList.vue";

defineProps<{ heading?: string }>();

defineSlots<{
  /** MenuListItem を並べる */
  default?(): unknown;
}>();
</script>

<template>
  <div class="dads-mega-menu__menu">
    <MenuList :heading="heading"><slot /></MenuList>
  </div>
</template>
