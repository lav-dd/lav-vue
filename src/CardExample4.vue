<script setup lang="ts">
// メニューとボタンのあるカード
const { heading, headingLevel = 2 } = defineProps<{
  heading: string;
  headingLevel?: 2 | 3 | 4;
}>();

defineSlots<{
  default?(): unknown;
  /** 右上に置くボタン */
  menu?(): unknown;
  /** 下に並べるボタン。1つずつ li で囲む */
  actions?(): unknown;
}>();
</script>

<template>
  <div class="dads-card-example-4">
    <component :is="`h${headingLevel}`" class="dads-card-example-4__heading">{{
      heading
    }}</component>
    <div v-if="$slots.menu" class="dads-card-example-4__function"><slot name="menu" /></div>
    <div class="dads-card-example-4__contents"><slot /></div>
    <ul v-if="$slots.actions" class="dads-card-example-4__actions">
      <slot name="actions" />
    </ul>
  </div>
</template>
