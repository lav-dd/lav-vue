<script setup lang="ts">
import { computed, useId } from "vue";
import { joinIds, provideFormControl } from "./form-control";
import FormControlLabelText from "./internal/FormControlLabelText.vue";

defineOptions({ inheritAttrs: false });

const {
  size = "md",
  group = false,
  for: controlId,
  support,
  error,
  direction = "vertical",
} = defineProps<{
  label: string;
  size?: "lg" | "md" | "sm";
  /** ラジオボタンや日付ピッカーなど、入力欄が2つ以上あるときに付ける */
  group?: boolean;
  /** 中の入力欄のid。書かなければ自動で決まる */
  for?: string;
  requirement?: "required" | "optional";
  /** 「編集不可」など、ラベルの横に出す状態 */
  status?: string;
  support?: string;
  /** エラーの文。入れると、中の入力欄もエラーの表示になる */
  error?: string;
  /** horizontalは、幅48rem以上でラベルを左に置く */
  direction?: "vertical" | "horizontal";
}>();

const uid = useId();
const inputId = computed(() => controlId ?? `${uid}-control`);
const messageIds = computed(() => joinIds(error && `${uid}-error`, support && `${uid}-support`));

provideFormControl({
  get id() {
    return group ? undefined : inputId.value;
  },
  get describedby() {
    return group ? undefined : messageIds.value;
  },
  get invalid() {
    return Boolean(error);
  },
  labelId: `${uid}-label`,
  name: `${uid}-name`,
});
</script>

<template>
  <component
    :is="group ? 'fieldset' : 'div'"
    v-bind="$attrs"
    class="dads-form-control-label"
    :data-size="size"
    :data-direction="direction === 'horizontal' ? 'horizontal' : undefined"
    :aria-describedby="joinIds(group && messageIds, $attrs['aria-describedby'])"
  >
    <legend v-if="group" class="dads-form-control-label__legend">
      <span :id="`${uid}-label`" class="dads-form-control-label__label">
        <FormControlLabelText :label="label" :requirement="requirement" :status="status" />
      </span>
    </legend>
    <label
      v-else
      :id="`${uid}-label`"
      class="dads-form-control-label__label"
      :for="inputId"
    >
      <FormControlLabelText :label="label" :requirement="requirement" :status="status" />
    </label>
    <p v-if="support" :id="`${uid}-support`" class="dads-form-control-label__support-text">
      {{ support }}
    </p>
    <div class="dads-form-control-label__field">
      <slot />
      <p v-if="error" :id="`${uid}-error`" class="dads-form-control-label__error-text">
        {{ error }}
      </p>
    </div>
  </component>
</template>
