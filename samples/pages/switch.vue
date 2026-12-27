<script setup lang="ts">
import { FormControlLabel, SwitchMode, SwitchOnOff } from "lav-vue";
import { ref } from "vue";

const notify = ref(true);
const view = ref("list");
const sent = ref("");

function submit(event: Event) {
  sent.value = JSON.stringify([...new FormData(event.currentTarget as HTMLFormElement)]);
}
</script>

<template>
  <form @submit.prevent="submit">
    <FormControlLabel label="メール通知" support="返信が付いたときに届きます。">
      <SwitchOnOff v-model="notify" name="notify" />
    </FormControlLabel>
    <button type="submit">送信</button>
  </form>
  <SwitchOnOff aria-label="無効" :model-value="true" disabled />

  <SwitchMode
    v-model="view"
    :options="[
      { value: 'list', label: 'リスト' },
      { value: 'map', label: '地図' },
    ]"
  />
  <output>{{ notify }} {{ view }} {{ sent }}</output>
</template>
