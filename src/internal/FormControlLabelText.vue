<script setup lang="ts">
defineProps<{
  label: string;
  requirement?: "required" | "optional";
  status?: string;
}>();
</script>

<template>
  {{ label }}
  <span
    v-if="requirement === 'required'"
    class="dads-form-control-label__requirement"
    data-required="true"
    >※必須</span
  >
  <span v-else-if="requirement === 'optional'" class="dads-form-control-label__requirement"
    >任意</span
  >
  {{ " " }}
  <span v-if="status" class="dads-form-control-label__status">{{ status }}</span>
</template>
