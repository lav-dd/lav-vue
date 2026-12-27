<script setup lang="ts" generic="Item extends { id: string; label: string }">
import { computed, nextTick, onMounted, useId, useTemplateRef } from "vue";

const {
  label,
  tabs,
  position = "top",
  keys = "arrow",
  headingLevel = 3,
  activation = "auto",
} = defineProps<{
  /** タブ全体の名前。読み上げに使う */
  label: string;
  /** 並べるタブ。id はこの中で重ならない値にする */
  tabs: Item[];
  /** タブの位置 */
  position?: "top" | "bottom" | "left" | "right";
  /**
   * タブの間を移るキー。arrowは管理画面などのアプリ、tabは読みもののページに向く。
   * tabでは、切り替えたあとパネルの見出しにフォーカスが移る
   */
  keys?: "arrow" | "tab";
  /** keysがtabのとき、パネルに入る見出しの段階。見出しは読み上げだけに使う */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** keysがarrowのとき、manualでは、矢印キーで移ったあとEnterかスペースで切り替える */
  activation?: "auto" | "manual";
}>();

/** 選んでいるタブの id。書かなければ最初のタブ */
const selected = defineModel<string>("selected");

const emit = defineEmits<{
  /** 切り替えたあとに届く */
  change: [id: string];
}>();

defineSlots<{
  /** パネルの中身。タブごとに呼ばれる */
  panel?(props: { tab: Item }): unknown;
}>();

const id = useId();
const panels = useTemplateRef<HTMLElement[]>("panels");

// 選んでいたタブがなくなったときは、最初のタブを開く
const index = computed(() =>
  Math.max(
    tabs.findIndex((tab) => tab.id === selected.value),
    0,
  ),
);

onMounted(() => {
  import("lav-css/components/tab-motion.js");
});

function select(to: number) {
  if (to === index.value) return;
  selected.value = tabs[to]!.id;
  emit("change", tabs[to]!.id);
}

async function openPanel(to: number) {
  select(to);
  await nextTick();
  const panel = panels.value?.[0]?.children[to];
  (panel?.firstElementChild as HTMLElement | null | undefined)?.focus();
}

function handleKeydown(event: KeyboardEvent, from: number) {
  const last = tabs.length - 1;
  const to = {
    ArrowLeft: from === 0 ? last : from - 1,
    ArrowUp: from === 0 ? last : from - 1,
    ArrowRight: from === last ? 0 : from + 1,
    ArrowDown: from === last ? 0 : from + 1,
    Home: 0,
    End: last,
  }[event.key];
  if (to === undefined) return;
  event.preventDefault();
  const button = event.currentTarget as HTMLElement;
  (button.parentElement!.children[to] as HTMLElement).focus();
  if (activation === "auto") select(to);
}
</script>

<template>
  <div class="dads-tab" :data-position="position">
    <template
      v-for="part in position === 'bottom' ? ['panels', 'list'] : ['list', 'panels']"
      :key="part"
    >
      <div v-if="part === 'panels'" ref="panels" class="dads-tab__panels">
        <div
          v-for="(tab, i) in tabs"
          :id="`${id}-panel-${tab.id}`"
          :key="tab.id"
          class="dads-tab__panel"
          :role="keys === 'arrow' ? 'tabpanel' : undefined"
          :tabindex="keys === 'arrow' ? 0 : undefined"
          :aria-labelledby="keys === 'arrow' ? `${id}-tab-${tab.id}` : undefined"
          :hidden="i !== index"
        >
          <component
            :is="`h${headingLevel}`"
            v-if="keys === 'tab'"
            class="dads-u-visually-hidden"
            tabindex="-1"
            >{{ tab.label }}</component
          >
          <slot name="panel" :tab="tab" />
        </div>
      </div>
      <ul v-else-if="keys === 'tab'" class="dads-tab__list" :aria-label="label">
        <li v-for="(tab, i) in tabs" :key="tab.id">
          <a
            class="dads-tab__tab"
            :href="`#${id}-panel-${tab.id}`"
            :aria-current="i === index ? 'true' : undefined"
            @click.prevent="openPanel(i)"
          >
            <span>{{ tab.label }}</span>
          </a>
        </li>
      </ul>
      <div v-else class="dads-tab__list" role="tablist" :aria-label="label">
        <button
          v-for="(tab, i) in tabs"
          :id="`${id}-tab-${tab.id}`"
          :key="tab.id"
          class="dads-tab__tab"
          type="button"
          role="tab"
          :aria-selected="i === index"
          :aria-controls="`${id}-panel-${tab.id}`"
          :tabindex="i === index ? 0 : -1"
          @click="select(i)"
          @keydown="handleKeydown($event, i)"
        >
          <span>{{ tab.label }}</span>
        </button>
      </div>
    </template>
  </div>
</template>
