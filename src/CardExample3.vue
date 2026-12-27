<script setup lang="ts">
import type { ImageAttributes } from "./image";

// 見出しがリンクのカード。著者のアイコンを付けられる
const { heading, headingLevel = 2 } = defineProps<{
  href: string;
  heading: string;
  headingLevel?: 2 | 3 | 4;
  label?: string;
  avatar?: ImageAttributes;
  image?: ImageAttributes;
}>();

defineSlots<{
  default?(): unknown;
  /** 下に並べるボタン。1つずつ li で囲む */
  actions?(): unknown;
}>();
</script>

<template>
  <div class="dads-card-example-3">
    <div class="dads-card-example-3__main">
      <div class="dads-card-example-3__main-header">
        <div class="dads-card-example-3__heading">
          <component :is="`h${headingLevel}`" class="dads-card-example-3__title">
            <a class="dads-link" :href="href">{{ heading }}</a>
          </component>
          <span v-if="label" class="dads-card-example-3__label">{{ label }}</span>
        </div>
        <img
          v-if="avatar"
          width="64"
          height="64"
          v-bind="avatar"
          class="dads-card-example-3__avatar"
        />
      </div>
      <div class="dads-card-example-3__contents">
        <p><slot /></p>
      </div>
    </div>
    <div v-if="image || $slots.actions" class="dads-card-example-3__sub">
      <div v-if="image" class="dads-card-example-3__contents">
        <p><img v-bind="image" /></p>
      </div>
      <ul v-if="$slots.actions" class="dads-card-example-3__actions">
        <slot name="actions" />
      </ul>
    </div>
  </div>
</template>
