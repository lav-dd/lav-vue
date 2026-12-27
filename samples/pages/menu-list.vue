<script setup lang="ts">
import { Button, MenuList, MenuListItem } from "lav-vue";
import { ref } from "vue";

const expanded = ref(false);
</script>

<template>
  <Button @click="expanded = !expanded">子メニューを切り替える</Button>
  <output>{{ expanded ? "開いている" : "閉じている" }}</output>

  <MenuList heading="マイページ" style="width: 16rem">
    <MenuListItem label="ホーム" href="/menu-list" current>
      <template #icon>
        <svg
          class="dads-menu-list__front-icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentcolor"
          aria-hidden="true"
        >
          <path d="M4 21V9l8-6 8 6v12h-6v-7h-4v7H4Zm2-2h2v-7h8v7h2v-9l-6-4.5L6 10v9Z" />
        </svg>
      </template>
    </MenuListItem>
    <MenuListItem v-model:expanded="expanded" label="注文">
      <MenuListItem label="注文履歴" href="/menu-list" />
      <MenuListItem label="領収書" href="/menu-list" />
    </MenuListItem>
    <MenuListItem label="お知らせ" href="/menu-list" />
    <MenuListItem label="ヘルプ" href="/menu-list" target="_blank" />
  </MenuList>

  <MenuList variant="box" size="small" style="width: 16rem">
    <MenuListItem label="設定" expanded>
      <MenuListItem label="通知" href="/menu-list" />
    </MenuListItem>
  </MenuList>
</template>
