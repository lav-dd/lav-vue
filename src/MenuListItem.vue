<script setup lang="ts">
import { inject, provide, useTemplateRef, watch } from "vue";
import { menuListKey } from "./internal/menu-list";
import MenuListItemContent from "./internal/MenuListItemContent.vue";
import { mirror } from "./internal/mirror";

defineProps<{
  label: string;
  /** リンク先。子メニューを付けるときは書かない */
  href?: string;
  /** _blankでは、文字の後ろに新規タブのアイコンが付く */
  target?: string;
  /** 今いるページの項目か */
  current?: boolean;
}>();

/** 子メニューを開いているか */
const expanded = defineModel<boolean>("expanded", { default: false });

defineSlots<{
  /** 子メニュー。MenuListItem を並べる */
  default?(): unknown;
  /** 文字の前に置くアイコン。svgに class="dads-menu-list__front-icon" を付ける */
  icon?(): unknown;
  /** 文字の後ろに置くアイコン。svgに class="dads-menu-list__tail-icon" を付ける */
  "tail-icon"?(): unknown;
}>();

const list = inject(menuListKey);
if (!list) throw new Error("MenuListItemは、MenuListかMegaMenuColumnの中に置いてください。");
const depth = list.depth + 1;
provide(menuListKey, {
  get variant() {
    return list.variant;
  },
  get size() {
    return list.size;
  },
  depth,
});

// 開閉の属性は menu-list.js が書き換えるので、ここでは最初の値だけを書く
const initial = expanded.value;

const button = useTemplateRef("button");
const isExpanded = (element: Element) => element.getAttribute("aria-expanded") === "true";

// 押したときの開閉は menu-list.js が行い、その結果を expanded に写す
watch(
  button,
  (element, _, onCleanup) => {
    if (!element) return;
    sync();
    onCleanup(
      mirror(element, { attributeFilter: ["aria-expanded"] }, () => {
        expanded.value = isExpanded(element);
      }),
    );
  },
  { flush: "post" },
);
watch(expanded, sync, { flush: "post" });

async function sync() {
  const element = button.value;
  if (!element) return;
  const next = expanded.value;
  const { toggleMenuList } = await import("lav-css/components/menu-list.js");
  if (element.isConnected && next !== isExpanded(element)) toggleMenuList(element, next);
}
</script>

<template>
  <li>
    <template v-if="$slots.default">
      <button
        ref="button"
        class="dads-menu-list__item"
        type="button"
        :data-type="list.variant"
        :data-size="list.size"
        :aria-expanded="initial"
        :data-expanded="initial ? '' : undefined"
      >
        <MenuListItemContent :label="label">
          <template #icon><slot name="icon" /></template>
          <template #tail-icon><slot name="tail-icon" /></template>
        </MenuListItemContent>
        <svg
          class="dads-menu-list__end-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentcolor"
          aria-hidden="true"
        >
          <path d="M12.5 17.1 3.5 8l1-1 8 8 8-8 1 1-9 9.1Z" />
        </svg>
      </button>
      <ul
        class="dads-menu-list__list"
        :style="{ '--menu-list-indentation': depth }"
        :hidden="!initial"
      >
        <slot />
      </ul>
    </template>
    <a
      v-else
      class="dads-menu-list__item"
      :href="href"
      :target="target"
      :data-type="list.variant"
      :data-size="list.size"
      :data-current="current ? '' : undefined"
      :aria-current="current ? 'page' : undefined"
    >
      <MenuListItemContent :label="label" :is-new-tab="target === '_blank'">
        <template #icon><slot name="icon" /></template>
        <template #tail-icon><slot name="tail-icon" /></template>
      </MenuListItemContent>
    </a>
  </li>
</template>
