<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from "vue";

const open = defineModel<boolean>("open", { default: false });
const emit = defineEmits<{ close: [] }>();

const element = useTemplateRef("element");

// サーバーでは動かないので、ブラウザに出てから読み込む
const load = () => import("lav-css/components/dialog-motion.js");

function sync() {
  const dialog = element.value!;
  if (open.value && !dialog.open) dialog.showModal();
  else if (!open.value && dialog.open) load().then(({ closeDialog }) => closeDialog(dialog));
}

onMounted(() => {
  load();
  sync();
});
watch(open, sync, { flush: "post" });

function handleCancel(event: Event) {
  // 中のファイル選択を取り消したときの cancel も、ここまで伝わってくる
  if (event.target !== element.value) return;
  event.preventDefault();
  open.value = false;
}

function handleClose() {
  const dialog = element.value!;
  // 閉じる動きの途中で open が true に戻ったときは、開き直す
  if (open.value && dialog.hasAttribute("data-closing")) {
    dialog.showModal();
    return;
  }
  open.value = false;
  emit("close");
}
</script>

<template>
  <dialog ref="element" @cancel="handleCancel" @close="handleClose"><slot /></dialog>
</template>
