<script setup lang="ts">
import { HamburgerMenuButton, HamburgerMenuIconButton } from "lav-vue";
</script>

<template>
  <HamburgerMenuButton />
  <HamburgerMenuButton action="close" />

  <HamburgerMenuIconButton />
  <HamburgerMenuIconButton action="close" />
</template>
