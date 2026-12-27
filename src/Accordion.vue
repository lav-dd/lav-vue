<script setup lang="ts">
import { useId } from "vue";
import BackLinkIcon from "./internal/BackLinkIcon.vue";

const {
  heading,
  headingLevel = 3,
  backLink = false,
} = defineProps<{
  heading: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** 中身の最後に「先頭に戻る」リンクを付ける */
  backLink?: boolean;
}>();

const open = defineModel<boolean>("open", { default: false });

const id = useId();
</script>

<template>
  <details
    class="dads-accordion"
    :open="open"
    @toggle="open = ($event.currentTarget as HTMLDetailsElement).open"
  >
    <summary :id="`${id}-summary`" class="dads-accordion__summary">
      <span class="dads-accordion__icon">
        <svg
          class="dads-accordion__icon-svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M3.3 7.3L12 16L20.7 7.3" fill="none" stroke="currentcolor" stroke-width="2" />
        </svg>
      </span>
      <component :is="`h${headingLevel}`">{{ heading }}</component>
    </summary>
    <div class="dads-accordion__content">
      <template v-if="backLink">
        <div style="margin-bottom: 1lh"><slot /></div>
        <a class="dads-accordion__back-link" :href="`#${id}-summary`">
          <BackLinkIcon class="dads-accordion__back-link-icon" />
          「{{ heading }}」の先頭に戻る
        </a>
      </template>
      <slot v-else />
    </div>
  </details>
</template>
