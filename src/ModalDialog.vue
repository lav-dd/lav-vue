<script setup lang="ts">
import { useId } from "vue";
import CloseIcon from "./internal/CloseIcon.vue";
import Dialog from "./internal/Dialog.vue";

const {
  heading,
  width,
  scroll = "outer",
  closeButton = true,
} = defineProps<{
  heading: string;
  /** 幅。40rem など。書かなければ中身に合わせる */
  width?: string;
  /** outerは画面ごと、innerは本文だけがスクロールする */
  scroll?: "outer" | "inner";
  /** 右上の「閉じる」を出すか */
  closeButton?: boolean;
}>();

const open = defineModel<boolean>("open", { default: false });

defineEmits<{
  /** 閉じる動きが終わったあとに届く */
  close: [];
}>();

defineSlots<{
  default?(): unknown;
  /** 下に並べるボタン */
  actions?(): unknown;
}>();

const id = useId();
</script>

<template>
  <Dialog
    v-model:open="open"
    class="dads-modal-dialog"
    :aria-labelledby="`${id}-title`"
    :data-scroll="scroll"
    :style="{ '--modal-dialog-width': width }"
    @close="$emit('close')"
  >
    <div class="dads-modal-dialog__dialog">
      <div class="dads-modal-dialog__header">
        <!-- 開いた直後に、読み上げを見出しから始める -->
        <h2 :id="`${id}-title`" class="dads-modal-dialog__heading" tabindex="-1" autofocus>
          {{ heading }}
        </h2>
        <button
          v-if="closeButton"
          class="dads-modal-dialog__close"
          type="button"
          @click="open = false"
        >
          <CloseIcon class="dads-modal-dialog__close-icon" />
          閉じる
        </button>
      </div>
      <div v-if="scroll === 'inner'" class="dads-modal-dialog__scroll-area">
        <div class="dads-modal-dialog__body"><slot /></div>
      </div>
      <div v-else class="dads-modal-dialog__body"><slot /></div>
      <div
        v-if="$slots.actions"
        class="dads-modal-dialog__actions"
        style="display: flex; flex-wrap: wrap; justify-content: end; gap: 0.75rem"
      >
        <slot name="actions" />
      </div>
    </div>
  </Dialog>
</template>
