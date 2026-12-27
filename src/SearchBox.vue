<script setup lang="ts">
import { onMounted, useTemplateRef } from "vue";
import Button from "./Button.vue";
import Disclosure from "./Disclosure.vue";
import { omit } from "./internal/attrs";

defineOptions({ inheritAttrs: false });

const {
  size = "lg",
  label = "検索",
  buttonLabel = "検索",
  scopes,
  scopeLabel = "検索対象",
  detailLabel = "詳細検索",
} = defineProps<{
  size?: "lg" | "md" | "sm";
  /** 読み上げに使う、入力欄の名前 */
  label?: string;
  buttonLabel?: string;
  /** 検索対象の選択肢。入れると、入力欄の左に選択欄が付く */
  scopes?: readonly { value: string; label: string }[];
  scopeLabel?: string;
  scopeName?: string;
  detailLabel?: string;
  disabled?: boolean;
}>();

const value = defineModel<string>();
const scope = defineModel<string>("scope");
const detailOpen = defineModel<boolean>("detailOpen", { default: false });

defineSlots<{
  /** 詳細検索の中身。検索ボタンは自動で付く */
  detail?(): unknown;
}>();

const element = useTemplateRef("element");
defineExpose({
  /** 中のinput */
  element,
});

// 選ばなくても、見えている1つ目の検索対象を送る
onMounted(() => {
  if (scope.value === undefined && scopes?.length) scope.value = scopes[0]!.value;
});
</script>

<template>
  <div :class="['dads-search-box', $attrs.class]" :data-size="size">
    <div class="dads-search-box__fields">
      <label v-if="scopes" class="dads-search-box__select">
        <span>{{ scopeLabel }}</span>
        <select v-model="scope" :name="scopeName" autocomplete="off" :disabled="disabled">
          <option v-for="option in scopes" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
        </svg>
      </label>
      <label class="dads-search-box__input">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
          <path
            d="m21 20.5-6-6a7.4 7.4 0 0 0 1.9-5A7.4 7.4 0 0 0 9.5 2 7.5 7.5 0 1 0 14 15.5l6 6 1-1ZM3.5 9.5a6 6 0 0 1 6-6 6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6Z"
          />
        </svg>
        <span class="dads-u-visually-hidden">{{ label }}</span>
        <input
          autocomplete="off"
          v-bind="omit($attrs, 'class')"
          ref="element"
          v-model="value"
          type="search"
          :disabled="disabled"
        />
      </label>
    </div>
    <Disclosure
      v-if="$slots.detail"
      v-model:open="detailOpen"
      class="dads-search-box__detail"
      :summary="detailLabel"
    >
      <slot name="detail" />
      <div class="dads-search-box__detail-actions" style="margin-top: 1.5rem">
        <Button type="submit" :size="size">{{ buttonLabel }}</Button>
      </div>
    </Disclosure>
    <Button type="submit" :size="size">{{ buttonLabel }}</Button>
  </div>
</template>
