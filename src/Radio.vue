<script setup lang="ts" generic="T">
import { useTemplateRef } from "vue";
import { useFormControl } from "./form-control";
import { omit } from "./internal/attrs";

defineOptions({ inheritAttrs: false });

const { size = "md" } = defineProps<{
  value: T;
  size?: "lg" | "md" | "sm";
}>();

/** 選んだ項目のvalue。同じ変数を渡したラジオボタンが、1つのグループになる */
const selected = defineModel<T>();

defineSlots<{
  /** ラベル。書かないときは aria-label を付ける */
  default?(): unknown;
}>();

const control = useFormControl();

const element = useTemplateRef("element");
defineExpose({
  /** 中のinput */
  element,
});
</script>

<template>
  <label :class="['dads-radio', $attrs.class]" :data-size="size">
    <span class="dads-radio__radio">
      <input
        :name="control?.name"
        :aria-invalid="control?.invalid || undefined"
        v-bind="omit($attrs, 'class')"
        ref="element"
        v-model="selected"
        class="dads-radio__input"
        type="radio"
        :value="value"
      />
    </span>
    <span v-if="$slots.default" class="dads-radio__label"><slot /></span>
  </label>
</template>
