<script setup lang="ts">
import { Drawer, HamburgerMenuButton, MenuList, MenuListItem } from "lav-vue";
import { ref } from "vue";
import { RouterLink } from "vue-router";

const left = ref(false);
const right = ref(false);
</script>

<template>
  <HamburgerMenuButton @click="left = true" />

  <Drawer v-model:open="left">
    <MenuList>
      <MenuListItem label="ホーム" href="/drawer" current />
      <MenuListItem label="注文">
        <MenuListItem label="注文履歴" href="/menu-list" />
        <MenuListItem label="領収書" href="/menu-list" />
      </MenuListItem>
      <MenuListItem label="お知らせ" href="/drawer?news" />
    </MenuList>
  </Drawer>

  <HamburgerMenuButton label="右から開く" @click="right = true" />

  <Drawer v-model:open="right" placement="right" heading="設定">
    <MenuList>
      <MenuListItem label="プロフィール" href="/drawer" />
    </MenuList>
    <RouterLink to="/drawer?help">ヘルプ</RouterLink>
  </Drawer>
</template>
