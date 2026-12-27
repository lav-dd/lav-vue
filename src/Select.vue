<script setup lang="ts" generic="T">
import { onMounted, useTemplateRef } from "vue";
import { joinIds, useFormControl } from "./form-control";
import { omit } from "./internal/attrs";

defineOptions({ inheritAttrs: false });

const { size = "md" } = defineProps<{ size?: "lg" | "md" | "sm" }>();

const value = defineModel<T>();

defineSlots<{
  /** optionを並べる */
  default?(): unknown;
}>();

const control = useFormControl();

const element = useTemplateRef("element");
defineExpose({
  /** 中のselect */
  element,
});

// Vueは値がundefinedのselectを空にする。HTMLのselectと同じように、最初の項目を選んでおく
onMounted(() => {
  if (value.value !== undefined) return;
  const options = [...element.value!.options];
  const first = options.find((option) => option.defaultSelected) ?? options[0];
  if (!first) return;
  first.selected = true;
  // :value で渡した文字列以外の値は、Vueが _value に入れている
  value.value = "_value" in first ? (first._value as T) : (first.value as T);
});
</script>

<template>
  <span :class="['dads-select', $attrs.class]">
    <span class="dads-select__control">
      <select
        :id="control?.id"
        :aria-invalid="control?.invalid || undefined"
        v-bind="omit($attrs, 'class')"
        ref="element"
        v-model="value"
        class="dads-select__select"
        :data-size="size"
        :aria-describedby="joinIds(control?.describedby, $attrs['aria-describedby'])"
      >
        <slot />
      </select>
      <svg
        class="dads-select__chevron"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
      </svg>
    </span>
  </span>
</template>
