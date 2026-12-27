<script setup lang="ts">
import "../src/fonts.css";
import "../src/lav.css";
import { pages } from "./app";
</script>

<template>
  <nav class="nav" aria-label="見本">
    <a v-for="page in pages" :key="page" class="dads-link" :href="`/${page}`">{{ page }}</a>
  </nav>
  <main class="main">
    <h1 v-if="$route.path === '/'" class="dads-heading" data-size="28">lav-vueの見本</h1>
    <RouterView />
  </main>
</template>

<style>
body {
  margin: 0;
  background: var(--lav-color-bg);
  color: var(--lav-color-text);
  font-family: var(--font-family-sans);
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  padding: 1rem 1.5rem;
}

.main {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  padding: 1rem 1.5rem 4rem;
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}
</style>
