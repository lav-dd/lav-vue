<script setup lang="ts">
import { Toc } from "lav-vue";

const sections = [
  { id: "order", label: "注文について" },
  { id: "shipping", label: "配送について" },
  { id: "return", label: "返品について" },
];
</script>

<template>
  <div class="page">
    <Toc
      border="solid"
      style="position: sticky; top: 1rem"
      :items="sections.map(({ id, label }) => ({ label, href: `#${id}` }))"
    />
    <div>
      <section v-for="{ id, label } in sections" :key="id">
        <h2 :id="id">{{ label }}</h2>
        <p>くわしい内容が入ります。</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  align-items: start;
  gap: 3rem;
}

section {
  height: 90vh;
}
</style>
