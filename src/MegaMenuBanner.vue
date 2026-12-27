<script setup lang="ts">
import NewTabIcon from "./internal/NewTabIcon.vue";

defineProps<{
  label: string;
  href: string;
  /** _blankでは、文字の後ろに新規タブのアイコンが付く */
  target?: string;
  /** 画像。widthとheightは画像の本来の大きさ */
  image: { src: string; width: number; height: number };
}>();

defineSlots<{
  /** 文字の前に置くアイコン。svgに class="dads-mega-menu__banner-front-icon" を付ける */
  icon?(): unknown;
}>();
</script>

<template>
  <li>
    <a class="dads-mega-menu__banner" :href="href" :target="target">
      <img
        class="dads-mega-menu__banner-image"
        :src="image.src"
        :width="image.width"
        :height="image.height"
        alt=""
      />
      <span class="dads-mega-menu__banner-inner">
        <slot name="icon" />
        <span class="dads-mega-menu__banner-label">
          {{ label }}
          <NewTabIcon v-if="target === '_blank'" class="dads-mega-menu__banner-tail-icon" />
        </span>
        <svg
          class="dads-mega-menu__banner-end-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentcolor"
          aria-hidden="true"
        >
          <path d="m8 21 9-9-9-9 1.4-1.4L19.8 12 9.4 22.4z" />
        </svg>
      </span>
    </a>
  </li>
</template>
