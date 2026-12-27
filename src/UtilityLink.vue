<script setup lang="ts">
import NewTabIcon from "./internal/NewTabIcon.vue";

defineProps<{
  href: string;
  /** _blankでは、文字の後ろに新規タブのアイコンが付く */
  target?: string;
}>();

defineSlots<{
  default?(): unknown;
  /** 文字の前のアイコン。svgに dads-utility-link__lead-icon を付ける */
  icon?(): unknown;
}>();
</script>

<template>
  <a class="dads-utility-link" :href="href" :target="target">
    <!-- 改行はVueが消すので、アイコンとの間の空白を書いておく -->
    <slot name="icon" />{{ " " }}
    <span class="dads-utility-link__label"><slot /></span>{{ " " }}
    <NewTabIcon v-if="target === '_blank'" class="dads-utility-link__tail-icon" />
  </a>
</template>
