<script setup lang="ts">
defineProps<{
  term: string;
  /** 項目名の前に置く番号 */
  marker?: string;
}>();

defineSlots<{
  default?(): unknown;
  /** 項目名の前に置くアイコン */
  marker?(): unknown;
}>();
</script>

<template>
  <div class="dads-description-list__item">
    <dt>
      <span v-if="marker || $slots.marker"
        ><slot name="marker">{{ marker }}</slot></span
      >{{ term }}
    </dt>
    <dd><slot /></dd>
  </div>
</template>
