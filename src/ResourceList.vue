<script setup lang="ts" generic="Selected">
import { computed, useId } from "vue";

const {
  heading,
  headingLevel = 3,
  appearance = "frame",
  href,
  select,
  whole = true,
} = defineProps<{
  heading: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  appearance?: "list" | "frame";
  href?: string;
  /** v-modelの値は、checkboxでは選んだかどうか、radioでは選んだ項目のvalue */
  select?: "checkbox" | "radio";
  name?: string;
  value?: unknown;
  disabled?: boolean;
  /** 行全体を押せるようにする。falseにすると、押せるのは見出しだけになる */
  whole?: boolean;
  /** 見出しの上の小さい文字 */
  label?: string;
  /** 見出しの下の補足 */
  support?: string;
  /** 右端の補足 */
  sub?: string;
}>();

const selected = defineModel<Selected>();

defineSlots<{
  icon?(): unknown;
  /** 行の右に置くボタン。buttonに dads-resource-list__action-button を付ける */
  action?(): unknown;
}>();

const id = useId();
const wholeLink = computed(() => href !== undefined && whole && !select);
</script>

<template>
  <div
    class="dads-resource-list"
    :data-style="appearance"
    :data-interaction="select && whole ? 'whole' : undefined"
  >
    <component
      :is="wholeLink ? 'a' : 'div'"
      class="dads-resource-list__body"
      :href="wholeLink ? href : undefined"
    >
      <span v-if="select === 'checkbox'" class="dads-checkbox" data-size="md">
        <span class="dads-checkbox__checkbox">
          <input
            :id="`${id}-input`"
            v-model="selected"
            class="dads-checkbox__input"
            type="checkbox"
            :name="name"
            :value="value"
            :disabled="disabled"
          />
        </span>
      </span>
      <span v-else-if="select === 'radio'" class="dads-radio" data-size="md">
        <span class="dads-radio__radio">
          <input
            :id="`${id}-input`"
            v-model="selected"
            class="dads-radio__input"
            type="radio"
            :name="name"
            :value="value"
            :disabled="disabled"
          />
        </span>
      </span>
      <slot name="icon" />
      <div class="dads-resource-list__contents">
        <component :is="`h${headingLevel}`" class="dads-resource-list__title">
          <label v-if="select" :for="`${id}-input`">{{ heading }}</label>
          <a v-else-if="href !== undefined && !whole" :href="href">{{ heading }}</a>
          <template v-else>{{ heading }}</template>
        </component>
        <div v-if="label" class="dads-resource-list__label">
          <p>{{ label }}</p>
        </div>
        <div v-if="support" class="dads-resource-list__support">
          <p>{{ support }}</p>
        </div>
      </div>
      <div v-if="sub" class="dads-resource-list__sub">
        <p>{{ sub }}</p>
      </div>
    </component>
    <div v-if="$slots.action" class="dads-resource-list__action"><slot name="action" /></div>
  </div>
</template>
