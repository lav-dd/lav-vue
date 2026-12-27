<script setup lang="ts">
import { onMounted, useId, useSlots } from "vue";
import { prepareCustomElements } from "./internal/custom-elements";
import { findLeavingLink } from "./internal/links";

defineProps<{
  label: string;
  /** リンク先。メガメニューを開く項目には書かない */
  href?: string;
  /** 今いるページの項目か */
  current?: boolean;
}>();

defineSlots<{
  /** 開く面の中身。MegaMenuTitle、MegaMenuColumn、MegaMenuBannerMenu を並べる */
  default?(): unknown;
  /** 文字の前に置くアイコン。svgに class="dads-horizontal-menu__front-icon" を付ける */
  icon?(): unknown;
}>();

prepareCustomElements();

const id = useId();
const slots = useSlots();

onMounted(() => {
  if (!slots.default) return;
  import("lav-css/components/mega-menu.js");
  import("lav-css/components/mega-menu-motion.js");
});

// ページを読み直さずに移動するアプリでは、移ったあともメニューが残る
function closeOnLeave(event: MouseEvent) {
  if (findLeavingLink(event)) (event.currentTarget as HTMLElement).hidePopover();
}
</script>

<template>
  <li class="dads-horizontal-menu__item">
    <template v-if="$slots.default">
      <button
        class="dads-horizontal-menu__item-inner"
        type="button"
        :popovertarget="`${id}-menu`"
      >
        <slot name="icon" />
        <span class="dads-horizontal-menu__label">{{ label }}</span>
        <svg
          class="dads-horizontal-menu__chevron"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
        </svg>
      </button>
      <dads-mega-menu
        :id="`${id}-menu`"
        class="dads-mega-menu"
        popover="auto"
        @click="closeOnLeave"
      >
        <slot />
      </dads-mega-menu>
    </template>
    <a
      v-else
      class="dads-horizontal-menu__item-inner"
      :href="href"
      :aria-current="current ? 'page' : undefined"
    >
      <slot name="icon" />
      <span class="dads-horizontal-menu__label">{{ label }}</span>
    </a>
  </li>
</template>
