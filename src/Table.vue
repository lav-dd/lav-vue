<script setup lang="ts">
import { computed, onMounted } from "vue";
import { omit } from "./internal/attrs";
import { prepareCustomElements } from "./internal/custom-elements";

defineOptions({ inheritAttrs: false });

const { cellBorder } = defineProps<{
  /** denseは行を詰める */
  size?: "dense";
  width?: "full";
  /** セルの罫線。値を書かなければ四方。"top bottom" のように並べられる */
  cellBorder?: boolean | string;
  rowStripe?: boolean;
  rowHoverHighlight?: boolean;
  /** チェックした行に色を付ける */
  selectable?: boolean;
  caption?: string;
}>();

const border = computed(() => (cellBorder === true ? "" : cellBorder || undefined));

prepareCustomElements();

// はみ出したときに、横へ続くことを影で示す
onMounted(() => {
  import("lav-css/components/scroll-shadow.js");
});
</script>

<template>
  <dads-scroll-shadow style="--scroll-shadow-padding: 0px">
    <component
      :is="caption ? 'figure' : 'div'"
      :class="['dads-table', $attrs.class]"
      style="flex-grow: 1"
      :data-size="size"
      :data-row-stripe="rowStripe ? '' : undefined"
      :data-row-hover-highlight="rowHoverHighlight ? '' : undefined"
      :data-selectable="selectable ? '' : undefined"
    >
      <figcaption v-if="caption" class="dads-table__caption">{{ caption }}</figcaption>
      <table
        v-bind="omit($attrs, 'class')"
        class="dads-table__table"
        :data-width="width"
        :data-cell-border="border"
      >
        <slot />
      </table>
    </component>
  </dads-scroll-shadow>
</template>
