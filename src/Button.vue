<script setup lang="ts">
const {
  variant = "solid-fill",
  size = "md",
  disabled = false,
  href,
} = defineProps<{
  variant?: "solid-fill" | "outline" | "text";
  size?: "lg" | "md" | "sm" | "xs";
  disabled?: boolean;
  /** 書くと、ボタンではなくリンクになる */
  href?: string;
}>();
</script>

<template>
  <!-- リンクにはdisabledがないので、無効のときはhrefを外す -->
  <a
    v-if="href !== undefined"
    class="dads-button"
    :href="disabled ? undefined : href"
    :role="disabled ? 'link' : undefined"
    :aria-disabled="disabled ? 'true' : undefined"
    :data-type="variant"
    :data-size="size"
  >
    <slot />
  </a>
  <button
    v-else
    type="button"
    class="dads-button"
    :disabled="disabled"
    :data-type="variant"
    :data-size="size"
  >
    <slot />
  </button>
</template>
