<script setup lang="ts">
defineProps<{
  label: string;
  size: "md" | "sm";
  appearance: "text" | "outlined" | "filled";
  textWeight: "normal" | "bold";
}>();
</script>

<template>
  <!-- aria-expanded は、開閉するlav-cssのスクリプトが書き換える -->
  <button
    class="dads-menu-list-box__opener"
    type="button"
    data-js-opener
    aria-expanded="false"
    :data-size="size"
    :data-style="appearance"
    :data-text-weight="textWeight"
  >
    <slot />
    {{ label }}
    <svg
      class="dads-menu-list-box__opener-arrow"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentcolor"
      aria-hidden="true"
    >
      <path d="m20.5 6.6-8 8-8-8L3.1 8l9.4 9.4L21.9 8l-1.4-1.4Z" />
    </svg>
  </button>
</template>
