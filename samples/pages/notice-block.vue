<script setup lang="ts">
import { NoticeBlock } from "lav-vue";

const appearances = ["border-rounded", "border-solid", "fill-rounded", "fill-solid"] as const;
</script>

<template>
  <NoticeBlock
    v-for="appearance in appearances"
    :key="appearance"
    :appearance="appearance"
    color="gray"
    heading="領収書の宛名"
    :heading-level="3"
  >
    <p>発行したあとは変更できません。注文を確定する前に確認してください。</p>
  </NoticeBlock>
  <NoticeBlock heading="送料">
    <p>5,000円以上の注文では無料になります。</p>
  </NoticeBlock>
</template>
