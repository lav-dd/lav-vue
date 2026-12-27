<script setup lang="ts">
import { provide } from "vue";
import { menuListKey } from "./internal/menu-list";

const {
  heading,
  headingLevel = 3,
  variant = "standard",
  size = "regular",
} = defineProps<{
  heading?: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** standardは角丸、boxは端まで広がる四角 */
  variant?: "standard" | "box";
  size?: "regular" | "small";
}>();

defineSlots<{
  /** MenuListItem を並べる */
  default?(): unknown;
}>();

provide(menuListKey, {
  get variant() {
    return variant;
  },
  get size() {
    return size;
  },
  depth: 0,
});
</script>

<template>
  <div class="dads-menu-list">
    <component
      :is="`h${headingLevel}`"
      v-if="heading"
      class="dads-menu-list__title"
      :data-size="size"
    >
      <span class="dads-menu-list__label">{{ heading }}</span>
    </component>
    <ul class="dads-menu-list__list">
      <slot />
    </ul>
  </div>
</template>
