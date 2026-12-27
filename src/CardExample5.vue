<script setup lang="ts">
import type { ImageAttributes } from "./image";

// 絵の上に日付が載るカード
const { heading, headingLevel = 2 } = defineProps<{
  href: string;
  heading: string;
  headingLevel?: 2 | 3 | 4;
  image: ImageAttributes;
  month: number;
  day: number;
  label?: string;
}>();

defineSlots<{
  default?(): unknown;
  /** 下に並べるボタン。1つずつ li で囲む */
  actions?(): unknown;
}>();
</script>

<template>
  <div class="dads-card-example-5">
    <a class="dads-card-example-5__link" :href="href">
      <component :is="`h${headingLevel}`" class="dads-card-example-5__heading">
        <img v-bind="image" class="dads-card-example-5__image-img" />
        <span class="dads-card-example-5__image-label">
          <span class="dads-card-example-5__month">{{ month }}月</span>
          <span class="dads-card-example-5__date"
            >{{ day }}<span class="dads-u-visually-hidden">日</span></span
          >
        </span>
        <span v-if="label" class="dads-card-example-5__label">{{ label }}</span>
        <b class="dads-card-example-5__title">{{ heading }}</b>
      </component>
    </a>
    <div class="dads-card-example-5__sub">
      <div class="dads-card-example-5__contents"><slot /></div>
      <ul v-if="$slots.actions" class="dads-card-example-5__actions">
        <slot name="actions" />
      </ul>
    </div>
  </div>
</template>
