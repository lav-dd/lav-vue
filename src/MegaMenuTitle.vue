<script setup lang="ts">
defineProps<{
  heading: string;
  description?: string;
  /** まとめのページへのリンク */
  link?: { label: string; href: string };
}>();
</script>

<template>
  <div class="dads-mega-menu__title">
    <h2 class="dads-mega-menu__heading">{{ heading }}</h2>
    <p v-if="description" class="dads-mega-menu__description">{{ description }}</p>
    <p v-if="link" class="dads-mega-menu__parent-link">
      <a class="dads-link" :href="link.href">{{ link.label }}</a>
    </p>
  </div>
</template>
