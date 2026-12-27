<script setup lang="ts">
import { onMounted, useId, useTemplateRef, watch } from "vue";
import CompactCloseIcon from "./internal/CompactCloseIcon.vue";
import { mirror } from "./internal/mirror";

const {
  heading,
  variant = "info-1",
  appearance = "standard",
  headingLevel = 2,
  closeButton = true,
} = defineProps<{
  heading: string;
  /** 種類。info-1は紫、info-2は灰色 */
  variant?: "success" | "error" | "warning" | "info-1" | "info-2";
  /** color-chipは左に帯が付く */
  appearance?: "standard" | "color-chip";
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** 「閉じる」を出すか。幅48rem未満では、アイコンだけのボタンになる */
  closeButton?: boolean;
}>();

/** 出しているか */
const open = defineModel<boolean>("open", { default: true });

const emit = defineEmits<{
  /** 閉じる動きが終わったあとに届く */
  close: [];
}>();

defineSlots<{
  default?(): unknown;
  /** 下に並べるボタン */
  actions?(): unknown;
}>();

const info =
  '<circle cx="12" cy="12" r="10" fill="currentcolor"/><circle cx="12" cy="8" r="1" fill="Canvas"/><path d="M11 11h2v6h-2z" fill="Canvas"/>';
const icons = {
  success: [
    "成功",
    '<circle cx="12" cy="12" r="10" fill="currentcolor"/><path d="m17.6 9.6-7 7-4.3-4.3L7.7 11l2.9 2.9 5.7-5.6 1.3 1.4Z" fill="Canvas"/>',
  ],
  error: [
    "エラー",
    '<path d="M8.25 21 3 15.75v-7.5L8.25 3h7.5L21 8.25v7.5L15.75 21h-7.5Z" fill="currentcolor"/><path d="m12 13.4-2.85 2.85-1.4-1.4L10.6 12 7.75 9.15l1.4-1.4L12 10.6l2.85-2.85 1.4 1.4L13.4 12l2.85 2.85-1.4 1.4L12 13.4Z" fill="Canvas"/>',
  ],
  warning: [
    "警告",
    '<path d="M1 21 12 2l11 19H1Z" fill="currentcolor"/><path d="M13 15h-2v-5h2v5Z" fill="Canvas"/><circle cx="12" cy="17" r="1" fill="Canvas"/>',
  ],
  "info-1": ["インフォメーション", info],
  "info-2": ["インフォメーション", info],
};

const id = useId();
const element = useTemplateRef("element");

// hidden は notification-banner.js が書き換えるので、ここでは最初の値だけを書く
const initial = open.value;

/** openを変えて閉じ始めた。「閉じる」を押したときは入らない */
let isRequested = false;

async function sync() {
  const banner = element.value!;
  if (open.value) {
    banner.hidden = false;
  } else if (!banner.hidden) {
    isRequested = true;
    const { closeNotificationBanner } = await import("lav-css/components/notification-banner.js");
    closeNotificationBanner(banner);
  }
}
watch(open, sync, { flush: "post" });

onMounted(() => {
  import("lav-css/components/notification-banner.js");
});

// 「閉じる」を押したときは notification-banner.js が閉じ、その結果を open に写す
watch(
  element,
  (banner, _, onCleanup) => {
    if (!banner) return;
    onCleanup(mirror(banner, { attributeFilter: ["hidden"] }, () => handleHidden(banner)));
  },
  { flush: "post" },
);

function handleHidden(banner: HTMLElement) {
  if (!banner.hidden) return;
  // 閉じる動きの途中で open が true に戻ったときは、出し直す
  const isReopened = isRequested && open.value;
  isRequested = false;
  if (isReopened) {
    banner.hidden = false;
    return;
  }
  open.value = false;
  emit("close");
}
</script>

<template>
  <div
    ref="element"
    class="dads-notification-banner"
    :data-style="appearance"
    :data-type="variant"
    :hidden="!initial"
  >
    <component :is="`h${headingLevel}`" class="dads-notification-banner__heading">
      <svg
        class="dads-notification-banner__icon"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        role="img"
        :aria-label="icons[variant][0]"
        v-html="icons[variant][1]"
      />
      <span class="dads-notification-banner__heading-text">{{ heading }}</span>
    </component>
    <template v-if="closeButton">
      <button
        class="dads-notification-banner__close"
        type="button"
        :aria-labelledby="`${id}-close`"
      >
        <svg
          class="dads-notification-banner__close-icon"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            d="m6.4 18.6-1-1 5.5-5.6-5.6-5.6 1.1-1 5.6 5.5 5.6-5.6 1 1.1L13 12l5.6 5.6-1 1L12 13l-5.6 5.6Z"
            fill="currentcolor"
          />
        </svg>
        <span :id="`${id}-close`" class="dads-notification-banner__close-label">閉じる</span>
      </button>
      <!-- 幅に合わせて、lav-cssがどちらか片方だけを出す -->
      <button class="dads-notification-banner__mobile-close" type="button">
        <CompactCloseIcon class="dads-notification-banner__mobile-close-icon" />
      </button>
    </template>
    <div v-if="$slots.default" class="dads-notification-banner__body"><slot /></div>
    <div v-if="$slots.actions" class="dads-notification-banner__actions">
      <slot name="actions" />
    </div>
  </div>
</template>
