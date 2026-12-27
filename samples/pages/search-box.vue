<script setup lang="ts">
import { Checkbox, SearchBox } from "lav-vue";
import { ref } from "vue";

const word = ref("");
const scope = ref("");
const sent = ref("");
</script>

<template>
  <form role="search" @submit.prevent="sent = `${scope}:${word}`">
    <SearchBox
      v-model="word"
      v-model:scope="scope"
      :scopes="[
        { value: '', label: 'すべて' },
        { value: 'title', label: '件名' },
      ]"
    >
      <template #detail>
        <Checkbox size="sm">添付ファイルあり</Checkbox>
      </template>
    </SearchBox>
  </form>
  <output>{{ sent }}</output>

  <SearchBox size="md" label="ヘルプを検索" />
  <SearchBox size="sm" label="社員を検索" />
</template>
