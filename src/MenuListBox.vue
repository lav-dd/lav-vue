<script setup lang="ts">
import { onMounted, useId } from "vue";
import { prepareCustomElements } from "./internal/custom-elements";
import MenuOpener from "./internal/MenuOpener.vue";

const {
  label,
  size = "md",
  appearance = "outlined",
  textWeight = "normal",
} = defineProps<{
  /** ボタンの文字 */
  label: string;
  size?: "md" | "sm";
  appearance?: "text" | "outlined" | "filled";
  textWeight?: "normal" | "bold";
}>();

defineSlots<{
  /** MenuListBoxItem を並べる */
  default?(): unknown;
  /** ボタンの文字の前に置くアイコン。svgに class="dads-menu-list-box__opener-icon" を付ける */
  icon?(): unknown;
}>();

prepareCustomElements();

const id = useId();

onMounted(() => {
  import("lav-css/components/menu-list-box.js");
  import("lav-css/components/menu-list-box-motion.js");
});
</script>

<template>
  <dads-menu-list-box class="dads-menu-list-box">
    <MenuOpener
      :id="`${id}-opener`"
      :label="label"
      :size="size"
      :appearance="appearance"
      :text-weight="textWeight"
      :aria-controls="`${id}-menu`"
      aria-haspopup="menu"
    >
      <slot name="icon" />
    </MenuOpener>
    <div class="dads-menu-list-box__popup" data-js-popup hidden>
      <div class="dads-menu-list">
        <ul
          :id="`${id}-menu`"
          class="dads-menu-list__list"
          data-js-menu
          role="menu"
          :aria-labelledby="`${id}-opener`"
        >
          <slot />
        </ul>
      </div>
    </div>
  </dads-menu-list-box>
</template>
