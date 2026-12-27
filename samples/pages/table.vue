<script setup lang="ts">
import { Table, TableSortHeader } from "lav-vue";
import { computed, ref } from "vue";

const orders = [
  { id: 1042, date: "12月20日", price: 4800 },
  { id: 1038, date: "12月12日", price: 2300 },
  { id: 1031, date: "12月3日", price: 12600 },
];
const sort = ref<"ascending" | "descending">();
const sorted = computed(() =>
  sort.value
    ? orders.toSorted((a, b) => (a.price - b.price) * (sort.value === "ascending" ? 1 : -1))
    : orders,
);
</script>

<template>
  <div style="max-width: 100%; width: 32rem">
    <Table
      caption="12月の注文"
      width="full"
      cell-border="bottom"
      row-hover-highlight
      style="white-space: nowrap"
    >
      <thead>
        <tr>
          <th class="dads-table__col-header" scope="col">注文番号</th>
          <th class="dads-table__col-header" scope="col">注文日</th>
          <TableSortHeader
            :sort="sort"
            @click="sort = sort === 'ascending' ? 'descending' : 'ascending'"
          >
            金額
          </TableSortHeader>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in sorted" :key="order.id">
          <th class="dads-table__row-header" scope="row">{{ order.id }}</th>
          <td>{{ order.date }}</td>
          <td>{{ order.price.toLocaleString("ja-JP") }}円</td>
        </tr>
      </tbody>
    </Table>
  </div>

  <div style="width: 12rem">
    <Table size="dense" row-stripe cell-border style="white-space: nowrap">
      <tbody>
        <tr>
          <td>幅が足りない表は横にスクロールします</td>
          <td>東京都</td>
        </tr>
        <tr>
          <td>影で続きがあることを示します</td>
          <td>大阪府</td>
        </tr>
      </tbody>
    </Table>
  </div>
</template>
