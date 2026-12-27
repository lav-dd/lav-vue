<script setup lang="ts">
import { useId } from "vue";
import BackLinkIcon from "./internal/BackLinkIcon.vue";

const { summary, backLink = false } = defineProps<{
  /** 押すと開閉する行の文字 */
  summary: string;
  /** 中身の最後に「先頭に戻る」リンクを付ける */
  backLink?: boolean;
}>();

const open = defineModel<boolean>("open", { default: false });

const id = useId();
</script>

<template>
  <details
    class="dads-disclosure"
    :open="open"
    @toggle="open = ($event.currentTarget as HTMLDetailsElement).open"
  >
    <summary :id="`${id}-summary`" class="dads-disclosure__summary">
      <svg
        class="dads-disclosure__icon"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="11" fill="currentcolor" />
        <circle class="dads-disclosure__icon-circle" cx="12" cy="12" r="8" fill="currentcolor" />
        <path class="dads-disclosure__icon-triangle" d="M17 10H7L12 15L17 10Z" fill="Canvas" />
      </svg>
      {{ summary }}
    </summary>
    <div class="dads-disclosure__content">
      <template v-if="backLink">
        <div style="margin-bottom: 1lh"><slot /></div>
        <a class="dads-disclosure__back-link" :href="`#${id}-summary`">
          <BackLinkIcon class="dads-disclosure__back-link-icon" />
          「{{ summary }}」の先頭に戻る
        </a>
      </template>
      <slot v-else />
    </div>
  </details>
</template>
