<script setup lang="ts">
import type { ImageAttributes } from "./image";

// 絵が横にあるカード。狭い画面では絵が上になる
const { heading, headingLevel = 2 } = defineProps<{
  heading: string;
  headingLevel?: 2 | 3 | 4;
  image: ImageAttributes;
  link?: { href: string; label: string };
}>();

defineSlots<{
  default?(): unknown;
  /** 右上に置くボタン */
  menu?(): unknown;
}>();
</script>

<template>
  <div class="dads-card-example-2">
    <div class="dads-card-example-2__main">
      <div class="dads-card-example-2__main-header">
        <component :is="`h${headingLevel}`" class="dads-card-example-2__heading">{{
          heading
        }}</component>
        <div v-if="$slots.menu" class="dads-card-example-2__function"><slot name="menu" /></div>
      </div>
      <p class="dads-card-example-2__contents"><slot /></p>
      <template v-if="link">
        <div class="dads-card-example-2__divider"></div>
        <div class="dads-card-example-2__links">
          <a class="dads-card-example-2__learn-more" :href="link.href">{{ link.label }}</a>
        </div>
      </template>
    </div>
    <div class="dads-card-example-2__image">
      <img v-bind="image" class="dads-card-example-2__image-img" />
    </div>
  </div>
</template>
