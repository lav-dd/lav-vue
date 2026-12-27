<script setup lang="ts">
import Button from "../Button.vue";

defineOptions({ inheritAttrs: false });

defineProps<{ canDrop: boolean }>();
</script>

<template>
  <div class="dads-file-upload__button-area">
    <Button v-bind="$attrs" variant="outline" data-js-select-button>ファイルを選択</Button>
    <template v-if="canDrop">
      <span>または、</span>
      <span>このエリア内にドラッグ＆ドロップ</span>
    </template>
  </div>
</template>
