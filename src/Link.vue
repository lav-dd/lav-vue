<script setup lang="ts">
import NewTabIcon from "./internal/NewTabIcon.vue";

defineProps<{
  href: string;
  /** _blankでは、文字の後ろに新規タブのアイコンが付く */
  target?: string;
}>();
</script>

<template>
  <a class="dads-link" :href="href" :target="target"
    ><slot /><NewTabIcon v-if="target === '_blank'" class="dads-link__icon"
  /></a>
</template>
