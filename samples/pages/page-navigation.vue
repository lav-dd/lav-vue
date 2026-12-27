<script setup lang="ts">
import { PageNavigation } from "lav-vue";
import { ref } from "vue";

const page = ref(1);
</script>

<template>
  <PageNavigation v-model:page="page" :total="3" />
  <output>{{ page }}ページ目</output>
  <PageNavigation :total="10" :page="5" variant="outline" size="md" label="注文のページ" />
</template>
