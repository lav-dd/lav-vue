<script setup lang="ts">
import { useTemplateRef } from "vue";
import { joinIds, useFormControl } from "./form-control";
import { omit } from "./internal/attrs";

defineOptions({ inheritAttrs: false });

const { value = "on" } = defineProps<{
  name?: string;
  /** nameを付けると、オンのときにフォームから送る値。初期値は on */
  value?: string;
  disabled?: boolean;
}>();

const checked = defineModel<boolean>({ default: false });

const control = useFormControl();

const element = useTemplateRef("element");
defineExpose({
  /** 中のbutton */
  element,
});

function toggle(event: MouseEvent) {
  const button = event.currentTarget as HTMLButtonElement;
  if (event.defaultPrevented || button.getAttribute("aria-disabled") === "true") return;
  checked.value = !checked.value;
}
</script>

<template>
  <span :class="['dads-switch-on-off', $attrs.class]">
    <button
      :id="control?.id"
      v-bind="omit($attrs, 'class')"
      ref="element"
      class="dads-switch-on-off__button"
      type="button"
      role="switch"
      :disabled="disabled"
      :aria-checked="checked"
      :aria-describedby="joinIds(control?.describedby, $attrs['aria-describedby'])"
      @click="toggle"
    >
      <svg
        class="dads-switch-on-off__track"
        viewBox="0 0 56 36"
        width="56"
        height="36"
        aria-hidden="true"
      >
        <rect
          class="dads-switch-on-off__rail"
          x="1"
          y="1"
          width="54"
          height="34"
          rx="17"
          stroke-width="2"
        />
        <g class="dads-switch-on-off__thumb">
          <circle cx="18" cy="18" r="12" fill="currentcolor" />
          <path
            class="dads-switch-on-off__icon"
            d="M16.4 22.3l-4.1-4.1 1.2-1.3 2.9 2.9 6-6.1 1.3 1.2z"
          />
        </g>
      </svg>
    </button>
    <input v-if="name && checked" type="hidden" :name="name" :value="value" :disabled="disabled" />
  </span>
</template>
