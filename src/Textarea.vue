<script setup lang="ts">
import { useTemplateRef } from "vue";
import { joinIds, useFormControl } from "./form-control";
import { omit } from "./internal/attrs";
import TextareaCounter from "./internal/TextareaCounter.vue";

defineOptions({ inheritAttrs: false });

defineProps<{
  /** 文字数の上限。入力した数を下に出す。超えても入力は止めず、フォームの送信を止める */
  max?: number;
}>();

const value = defineModel<string>();

const control = useFormControl();

const element = useTemplateRef("element");
defineExpose({
  /** 中のtextarea */
  element,
});
</script>

<template>
  <span :class="['dads-textarea', $attrs.class]">
    <textarea
      :id="control?.id"
      :rows="4"
      :aria-invalid="control?.invalid || undefined"
      v-bind="omit($attrs, 'class')"
      ref="element"
      v-model="value"
      class="dads-textarea__textarea"
      :aria-describedby="joinIds(control?.describedby, $attrs['aria-describedby'])"
    ></textarea>
    <TextareaCounter v-if="max !== undefined" :value="value" :max="max" :textarea="element" />
  </span>
</template>
