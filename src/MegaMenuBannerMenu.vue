<script setup lang="ts">
defineSlots<{
  /** MegaMenuBanner を並べる */
  default?(): unknown;
}>();
</script>

<template>
  <div class="dads-mega-menu__banner-menu">
    <ul class="dads-mega-menu__banner-list">
      <slot />
    </ul>
  </div>
</template>
