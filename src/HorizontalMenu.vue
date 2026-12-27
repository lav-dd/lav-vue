<script setup lang="ts">
import { omit } from "./internal/attrs";

defineOptions({ inheritAttrs: false });

defineProps<{
  /** メニューの名前。読み上げに使う */
  label: string;
}>();

defineSlots<{
  /** HorizontalMenuItem を並べる */
  default?(): unknown;
}>();
</script>

<template>
  <nav v-bind="omit($attrs, 'class')" :aria-label="label">
    <ul :class="['dads-horizontal-menu', $attrs.class]" data-js-mega-menu-navigation>
      <slot />
    </ul>
  </nav>
</template>
