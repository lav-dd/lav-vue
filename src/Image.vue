<script setup lang="ts">
import { omit } from "./internal/attrs";

defineOptions({ inheritAttrs: false });

defineProps<{
  src: string;
  alt: string;
  href?: string;
  bordered?: boolean;
  fullWidth?: boolean;
  caption?: string;
  /** キャプションの枠 */
  captionAppearance?: "dashed" | "solid";
}>();
</script>

<template>
  <figure :class="['dads-image', $attrs.class]" :data-full-width="fullWidth ? '' : undefined">
    <component
      :is="href === undefined ? 'div' : 'a'"
      class="dads-image__image-area"
      :href="href"
      :data-bordered="bordered ? '' : undefined"
    >
      <img v-bind="omit($attrs, 'class')" class="dads-image__img" :src="src" :alt="alt" />
    </component>
    <figcaption v-if="caption" class="dads-image__caption" :data-style="captionAppearance">
      {{ caption }}
    </figcaption>
  </figure>
</template>
