<script setup lang="ts">
import { Disclosure } from "lav-vue";
</script>

<template>
  <Disclosure summary="メールが届かないとき">
    迷惑メールフォルダーを確認してください。見つからなければ、10分後にもう一度送ってください。
  </Disclosure>
  <Disclosure summary="返品の条件" open back-link>届いてから14日以内なら返品できます。</Disclosure>
</template>
