<script setup lang="ts">
import { UtilityLink } from "lav-vue";
</script>

<template>
  <UtilityLink href="/">
    <template #icon>
      <svg
        class="dads-utility-link__lead-icon"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentcolor"
        stroke-width="2"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 16v1.5" />
      </svg>
    </template>
    ヘルプ
  </UtilityLink>
  <UtilityLink href="https://example.com/" target="_blank">採用情報</UtilityLink>
</template>
