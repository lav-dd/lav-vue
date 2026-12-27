<script setup lang="ts">
import { MenuListBox, MenuListBoxItem } from "lav-vue";
import { ref } from "vue";

const selected = ref("まだ選ばれていません");
</script>

<template>
  <div class="row" style="align-items: start; min-height: 12rem">
    <MenuListBox label="操作">
      <MenuListBoxItem
        v-for="label in ['編集', '複製', '削除']"
        :key="label"
        :label="label"
        @click="selected = label"
      />
    </MenuListBox>
    <MenuListBox label="並べ替え" size="sm" appearance="filled" text-weight="bold">
      <MenuListBoxItem label="新しい順" />
      <MenuListBoxItem label="古い順" />
      <MenuListBoxItem label="おすすめ順">
        <template #tail-icon>
          <svg
            class="dads-menu-list__tail-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentcolor"
            aria-hidden="true"
          >
            <path d="m12 2 3 6.6 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.2l1.4-7L2 9.4l7-.8 3-6.6Z" />
          </svg>
        </template>
      </MenuListBoxItem>
    </MenuListBox>
  </div>
  <output>{{ selected }}</output>
</template>
