<script setup lang="ts" generic="T">
import { useTemplateRef } from "vue";
import { useFormControl } from "./form-control";
import { omit } from "./internal/attrs";

defineOptions({ inheritAttrs: false });

const { size = "md" } = defineProps<{
  size?: "lg" | "md" | "sm";
  /** v-modelに配列を渡したとき、選ぶとこの値が入る */
  value?: T;
}>();

/** 選んだかどうか。配列を渡すと、選んだ項目のvalueが入る */
const checked = defineModel<boolean | T[]>();
const indeterminate = defineModel<boolean>("indeterminate", { default: false });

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
  <label :class="['dads-checkbox', $attrs.class]" :data-size="size">
    <span class="dads-checkbox__checkbox">
      <input
        :aria-invalid="control?.invalid || undefined"
        v-bind="omit($attrs, 'class')"
        ref="element"
        v-model="checked"
        class="dads-checkbox__input"
        type="checkbox"
        :value="value"
        :indeterminate="indeterminate"
        @change="indeterminate = false"
      />
    </span>
    <span v-if="$slots.default" class="dads-checkbox__label"><slot /></span>
  </label>
</template>
