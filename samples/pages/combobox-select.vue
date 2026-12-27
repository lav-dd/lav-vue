<script setup lang="ts">
import { ComboboxSelect, FormControlLabel } from "lav-vue";
import { ref } from "vue";

const areas = [
  { value: "hokkaido", label: "北海道", sortKey: "ほっかいどう" },
  { value: "tokyo", label: "東京都", sortKey: "とうきょうと" },
  { value: "osaka", label: "大阪府", sortKey: "おおさかふ" },
  { value: "okinawa", label: "沖縄県", sortKey: "おきなわけん", disabled: true },
];
const kyoto = { value: "kyoto", label: "京都府", sortKey: "きょうとふ" };

const options = ref(areas);
const area = ref("tokyo");
const many = ref(["osaka"]);
const disabled = ref(false);
const error = ref("");
const shown = ref(true);
const sent = ref("");

function submit(event: Event) {
  sent.value = JSON.stringify([...new FormData(event.currentTarget as HTMLFormElement)]);
}
</script>

<template>
  <form @submit.prevent="submit">
    <FormControlLabel v-if="shown" label="都道府県" :error="error">
      <ComboboxSelect
        v-model="area"
        name="area"
        :options="options"
        :disabled="disabled"
        style="width: 20rem"
      />
    </FormControlLabel>
    <FormControlLabel label="配送する地域">
      <!-- 描き直すたびに新しい配列を渡しても、開いた一覧は変わらない -->
      <ComboboxSelect
        v-model="many"
        name="many"
        :options="[...areas]"
        multiple
        controls
        style="width: 20rem"
      />
    </FormControlLabel>
    <button type="submit">送信</button>
    <button type="reset">リセット</button>
  </form>
  <output>{{ JSON.stringify({ area, many }) }} {{ sent }}</output>

  <div>
    <button type="button" @click="area = 'osaka'">大阪府にする</button>
    <button type="button" @click="many = ['hokkaido', 'tokyo']">2つにする</button>
    <button type="button" @click="area = ''">空にする</button>
    <button type="button" @click="options = [...areas, kyoto]">京都府を足す</button>
    <button type="button" @click="disabled = !disabled">無効を切り替える</button>
    <button type="button" @click="error = error ? '' : '＊選んでください。'">
      エラーを切り替える
    </button>
    <button type="button" @click="shown = !shown">表示を切り替える</button>
  </div>

  <ComboboxSelect
    aria-label="勘定科目"
    size="sm"
    required
    :options="[
      {
        group: '旅費交通費',
        items: [
          { value: 'train', label: '電車・バス' },
          { value: 'taxi', label: 'タクシー' },
        ],
      },
      {
        group: '通信費',
        items: [{ value: 'phone', label: '電話', subLabel: '携帯電話を含む' }],
      },
    ]"
  />
</template>
