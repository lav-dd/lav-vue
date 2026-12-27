<script setup lang="ts">
// 全体がリンクのカード
const { heading, headingLevel = 2 } = defineProps<{
  href: string;
  heading: string;
  headingLevel?: 2 | 3 | 4;
}>();

defineSlots<{
  default?(): unknown;
  /** 絵の代わりに置くsvg */
  icon?(): unknown;
}>();
</script>

<template>
  <a class="dads-card-example-1" :href="href">
    <div v-if="$slots.icon" class="dads-card-example-1__image"><slot name="icon" /></div>
    <div class="dads-card-example-1__main">
      <component :is="`h${headingLevel}`">{{ heading }}</component>
      <p><slot /></p>
    </div>
  </a>
</template>
