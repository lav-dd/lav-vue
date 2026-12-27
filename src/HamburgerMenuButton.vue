<script setup lang="ts">
import CloseIcon from "./internal/CloseIcon.vue";

const { action = "open", label } = defineProps<{
  /** openは「メニュー」、closeは「閉じる」のボタン */
  action?: "open" | "close";
  /** ボタンの文字 */
  label?: string;
}>();
</script>

<template>
  <button
    type="button"
    class="dads-hamburger-menu-button"
    :command="action === 'close' ? 'close' : undefined"
  >
    <CloseIcon v-if="action === 'close'" class="dads-hamburger-menu-button__icon" />
    <svg
      v-else
      class="dads-hamburger-menu-button__icon"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z" fill="currentcolor" />
    </svg>
    {{ label ?? (action === "open" ? "メニュー" : "閉じる") }}
  </button>
</template>
