<script setup lang="ts">
import { Button, ModalDialog } from "lav-vue";
import { ref } from "vue";

const open = ref(false);
const fixed = ref(false);
const closed = ref(0);
</script>

<template>
  <Button @click="open = true">下書きを削除</Button>
  <p>
    閉じた回数: <output>{{ closed }}</output>
  </p>

  <ModalDialog v-model:open="open" heading="下書きを削除しますか？" @close="closed++">
    <p>削除した下書きは元に戻せません。</p>
    <input type="file" aria-label="添付ファイル" />
    <template #actions>
      <Button variant="outline" @click="open = false">キャンセル</Button>
      <Button @click="open = false">削除する</Button>
    </template>
  </ModalDialog>

  <Button variant="outline" @click="fixed = true">利用規約を読む</Button>

  <ModalDialog v-model:open="fixed" heading="利用規約の変更" width="36rem" scroll="inner">
    <p v-for="i in 12" :key="i">料金を変更するときは、30日前までにメールで連絡します。</p>
    <template #actions>
      <Button @click="fixed = false">同意する</Button>
    </template>
  </ModalDialog>
</template>
