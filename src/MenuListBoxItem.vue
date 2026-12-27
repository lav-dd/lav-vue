<script setup lang="ts">
defineProps<{ label: string }>();

defineEmits<{
  /** 選んだときに届く。一覧は自動で閉じる */
  click: [];
}>();

defineSlots<{
  /** 文字の前に置くアイコン。svgに class="dads-menu-list__front-icon" を付ける */
  icon?(): unknown;
  /** 文字の後ろに置くアイコン。svgに class="dads-menu-list__tail-icon" を付ける */
  "tail-icon"?(): unknown;
}>();
</script>

<template>
  <li role="presentation">
    <button
      class="dads-menu-list__item"
      type="button"
      data-type="box"
      data-size="regular"
      role="menuitem"
      data-js-menu-item
      @click="$emit('click')"
    >
      <slot name="icon" />
      <span class="dads-menu-list__label">
        {{ label }}
        <slot name="tail-icon" />
      </span>
    </button>
  </li>
</template>
