<script setup lang="ts" generic="T">
import { computed } from "vue";

const { options } = defineProps<{
  /** 切り替える2つのモード */
  options: readonly [{ value: T; label: string }, { value: T; label: string }];
  disabled?: boolean;
}>();

/** 選んでいるモード。書かなければ1つ目 */
const value = defineModel<T>();
const current = computed(() => (value.value === undefined ? options[0].value : value.value));

// どちらを押しても、もう一方に切り替わる。選んでいるほうを押したときも同じ
function toggle() {
  value.value = options[0].value === current.value ? options[1].value : options[0].value;
}
</script>

<template>
  <span class="dads-switch-mode">
    <template v-for="(option, i) in options" :key="i">
      <button
        class="dads-switch-mode__option"
        type="button"
        role="switch"
        :aria-checked="option.value === current"
        :disabled="disabled"
        @click="toggle"
      >
        <span class="dads-switch-mode__label">{{ option.label }}</span>
      </button>
      <svg
        v-if="i === 0"
        class="dads-switch-mode__control"
        viewBox="0 0 60 28"
        width="60"
        height="28"
        aria-hidden="true"
      >
        <rect
          class="dads-switch-mode__rail"
          x="7"
          y="7"
          width="46"
          height="14"
          rx="7"
          stroke-width="2"
        />
        <circle class="dads-switch-mode__thumb" cx="14" cy="14" r="13" stroke-width="2" />
      </svg>
    </template>
  </span>
</template>
