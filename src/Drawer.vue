<script setup lang="ts">
import { useId } from "vue";
import HamburgerMenuButton from "./HamburgerMenuButton.vue";
import Dialog from "./internal/Dialog.vue";
import { findLeavingLink } from "./internal/links";

const { heading = "メニュー", placement = "left" } = defineProps<{
  /** 読み上げ用の見出し */
  heading?: string;
  /** 開く側 */
  placement?: "left" | "right";
}>();

const open = defineModel<boolean>("open", { default: false });

defineEmits<{
  /** 閉じる動きが終わったあとに届く */
  close: [];
}>();

const id = useId();

// ページを読み直さずに移動するアプリでは、移ったあともドロワーが残る
function closeOnLeave(event: MouseEvent) {
  if (findLeavingLink(event)) open.value = false;
}
</script>

<template>
  <Dialog
    v-model:open="open"
    class="dads-drawer"
    :data-placement="placement"
    :aria-labelledby="`${id}-heading`"
    @close="$emit('close')"
  >
    <h2 :id="`${id}-heading`" class="dads-u-visually-hidden">{{ heading }}</h2>
    <div class="dads-drawer__header">
      <HamburgerMenuButton action="close" @click="open = false" />
    </div>
    <div class="dads-drawer__body" @click="closeOnLeave"><slot /></div>
  </Dialog>
</template>
