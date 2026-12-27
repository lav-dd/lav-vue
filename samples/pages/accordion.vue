<script setup lang="ts">
import { Accordion } from "lav-vue";
import { ref } from "vue";

const open = ref(false);
</script>

<template>
  <div style="width: 100%">
    <Accordion v-model:open="open" heading="送料はいくらですか？">
      全国一律500円です。5,000円以上の注文では無料になります。
    </Accordion>
    <Accordion heading="返品できますか？" :heading-level="4" open back-link>
      届いてから14日以内なら返品できます。未使用のものに限ります。
    </Accordion>
  </div>
  <output>{{ open ? "開いている" : "閉じている" }}</output>
</template>
