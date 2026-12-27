<script setup lang="ts">
import { useTemplateRef } from "vue";
import { joinIds, useFormControl } from "./form-control";
import { omit } from "./internal/attrs";

defineOptions({ inheritAttrs: false });

const { size = "md" } = defineProps<{ size?: "lg" | "md" | "sm" }>();

const value = defineModel<string | number | null>();

const control = useFormControl();

const element = useTemplateRef("element");
defineExpose({
  /** 中のinput */
  element,
});
</script>

<template>
  <span :class="['dads-input-text', $attrs.class]">
    <input
      :id="control?.id"
      :aria-invalid="control?.invalid || undefined"
      v-bind="omit($attrs, 'class')"
      ref="element"
      v-model="value"
      class="dads-input-text__input"
      :data-size="size"
      :aria-describedby="joinIds(control?.describedby, $attrs['aria-describedby'])"
    />
  </span>
</template>
