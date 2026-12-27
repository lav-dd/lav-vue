<script setup lang="ts">
import NewTabIcon from "./internal/NewTabIcon.vue";

const { heading, headingLevel = 2 } = defineProps<{
  heading: string;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** 更新日時として見せる文字 */
  timestamp?: string;
  /** 更新日時の機械用の形。2026-12-24T06:00:00+09:00 など */
  datetime?: string;
  /** 詳しいページへのリンク */
  link?: { href: string; label: string; target?: "_blank" };
}>();
</script>

<template>
  <article class="dads-emergency-banner">
    <header class="dads-emergency-banner__header">
      <component :is="`h${headingLevel}`" class="dads-emergency-banner__heading">{{
        heading
      }}</component>
      <time v-if="timestamp" class="dads-emergency-banner__timestamp" :datetime="datetime">{{
        timestamp
      }}</time>
    </header>
    <div class="dads-emergency-banner__body"><slot /></div>
    <div v-if="link" class="dads-emergency-banner__action">
      <a class="dads-emergency-banner__button" :href="link.href" :target="link.target">
        {{ link.label }}
        <span v-if="link.target === '_blank'" class="dads-emergency-banner__button-icon">
          <NewTabIcon class="dads-emergency-banner__button-icon-glyph" />
        </span>
      </a>
    </div>
  </article>
</template>
