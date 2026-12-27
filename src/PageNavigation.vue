<script setup lang="ts">
import { computed, nextTick, onMounted, useTemplateRef } from "vue";

const {
  total,
  variant = "arrow",
  size = "lg",
  label = "ページ",
} = defineProps<{
  /** 全部のページ数 */
  total: number;
  /** arrowは矢印だけ、ほかは文字付き */
  variant?: "arrow" | "text" | "outline";
  size?: "lg" | "md" | "sm" | "xs";
  /** ナビゲーションの名前。読み上げに使う */
  label?: string;
}>();

/** 今のページ。1から数える */
const page = defineModel<number>("page", { default: 1 });

const emit = defineEmits<{
  /** ページを移ったあとに届く */
  change: [page: number];
}>();

const nav = useTemplateRef("nav");

const buttonAttrs = computed(() =>
  variant === "arrow"
    ? { class: "dads-page-navigation__arrow-button" }
    : { class: "dads-button", "data-type": variant },
);

onMounted(() => {
  import("lav-css/components/page-navigation-motion.js");
});

async function go(to: number) {
  page.value = to;
  emit("change", to);
  await nextTick();
  // 端のページでは押したボタンがなくなるので、残ったほうへフォーカスを移す
  if (!nav.value?.contains(document.activeElement)) nav.value?.querySelector("button")?.focus();
}
</script>

<template>
  <nav ref="nav" class="dads-page-navigation" :aria-label="label">
    <button
      v-if="page > 1"
      v-bind="buttonAttrs"
      type="button"
      :data-size="size"
      data-control="prev"
      @click="go(page - 1)"
    >
      <svg
        :class="variant === 'arrow' ? undefined : 'dads-button__icon'"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="m7.9 12 8-8-1.4-1.4L5.1 12l9.4 9.4 1.4-1.4z" fill="currentcolor" />
      </svg>
      <span :class="variant === 'arrow' ? 'dads-u-visually-hidden' : undefined">前のページ</span>
    </button>
    <span class="dads-page-navigation__counter">{{ page }} / {{ total }}</span>
    <button
      v-if="page < total"
      v-bind="buttonAttrs"
      type="button"
      :data-size="size"
      data-control="next"
      @click="go(page + 1)"
    >
      <span :class="variant === 'arrow' ? 'dads-u-visually-hidden' : undefined">次のページ</span>
      <svg
        :class="variant === 'arrow' ? undefined : 'dads-button__icon'"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M9 2.6 7.6 4l8 8-8 8L9 21.4l9.4-9.4z" fill="currentcolor" />
      </svg>
    </button>
  </nav>
</template>
