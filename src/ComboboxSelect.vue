<script setup lang="ts" generic="Multiple extends boolean = false">
import { computed, onBeforeUnmount, onMounted, ref, useAttrs, useTemplateRef, watch } from "vue";
import Button from "./Button.vue";
import type { ComboboxGroup, ComboboxOption } from "./combobox-select";
import { joinIds, useFormControl } from "./form-control";
import { omit } from "./internal/attrs";
import { prepareCustomElements } from "./internal/custom-elements";

defineOptions({ inheritAttrs: false });

interface ComboboxElement extends HTMLElement {
  name: string;
  setOptions(options: (ComboboxOption | ComboboxGroup)[]): void;
  formStateRestoreCallback(state: string | FormData): void;
}

const {
  options,
  multiple,
  size = "md",
  placeholder = "選択してください",
  controls = false,
} = defineProps<{
  options: readonly (ComboboxOption | ComboboxGroup)[];
  /** 2つ以上選べるようにする */
  multiple?: Multiple & boolean;
  size?: "lg" | "md" | "sm";
  placeholder?: string;
  /** 選択解除、並び替え、選択済みのみ表示の3つを、選択肢の上に付ける */
  controls?: boolean;
  name?: string;
  required?: boolean;
  disabled?: boolean;
}>();

/** 選んだ項目のvalue。選んでいなければ空文字。multipleを付けると、valueの配列になる */
const value = defineModel<Multiple extends true ? string[] : string>();

const emit = defineEmits<{ change: [event: Event] }>();

prepareCustomElements();

const attrs = useAttrs();
const control = useFormControl();
// 元の選択欄にも、置き換わったあとのボタンにも付ける
const aria = () => ({
  "aria-label": attrs["aria-label"] as string | undefined,
  "aria-labelledby": attrs["aria-labelledby"] as string | undefined,
  "aria-describedby": joinIds(control?.describedby, attrs["aria-describedby"]),
  "aria-invalid": (attrs["aria-invalid"] ?? (control?.invalid || undefined)) as
    | boolean
    | "true"
    | "false"
    | undefined,
});

const element = useTemplateRef<ComboboxElement>("element");
const ready = ref(false);

onMounted(async () => {
  // カスタム要素の登録はブラウザでしかできない
  await import("lav-css/components/combobox-select.js");
  ready.value = true;
});

const selected = computed(() => {
  const current: string | string[] | undefined = value.value;
  if (Array.isArray(current)) return new Set(current);
  return new Set(current ? [current] : []);
});

const withSelection = (option: ComboboxOption) => ({
  ...option,
  selected: selected.value.has(option.value),
});

// 親が描き直すたびに同じ中身の新しい配列が届くことがあるので、中身で比べる。
// 入れ替えると、開いている一覧と、リセットで戻る値が変わってしまう。
// elementはshallowRefなので、そのまま並べると、値が同じでも毎回呼ばれる
watch(
  [ready, () => element.value, () => JSON.stringify(options)],
  () => {
    if (!ready.value || !element.value) return;
    element.value.setOptions(
      options.map((entry) =>
        "group" in entry
          ? { ...entry, items: entry.items.map(withSelection) }
          : withSelection(entry),
      ),
    );
  },
  { flush: "post" },
);

// 要素は選んだ値を返さないので、一覧の印から読む
const readSelected = (combobox: ComboboxElement) =>
  [...combobox.querySelectorAll<HTMLElement>('[data-js-listbox] > [aria-selected="true"]')].map(
    (option) => option.dataset.value ?? "",
  );

watch(
  [ready, () => element.value, selected],
  () => {
    if (!ready.value || !element.value) return;
    const current = readSelected(element.value);
    const next = [...selected.value];
    if (current.length === next.length && current.every((item) => next.includes(item))) return;
    // setOptions と違い、フォームをリセットしたときに戻る値を変えない
    if (multiple) {
      const state = new FormData();
      for (const item of next) state.append(element.value.name, item);
      element.value.formStateRestoreCallback(state);
    } else {
      element.value.formStateRestoreCallback(next[0] ?? "");
    }
  },
  { flush: "post" },
);

function send(values: string[]) {
  value.value = (multiple ? values : (values[0] ?? "")) as typeof value.value;
}

function handleChange(event: Event) {
  // 中の検索欄とチェックボックスのchangeも届くので、要素が出したものだけを使う
  if (event.target !== event.currentTarget) return;
  send(readSelected(event.currentTarget as ComboboxElement));
  emit("change", event);
}

// スクリプトを読み込む前は、元の選択欄で選べる
function handleFallbackChange(event: Event) {
  send([...(event.currentTarget as HTMLSelectElement).selectedOptions].map(({ value }) => value));
}

function handleReset(event: Event) {
  if (!element.value || element.value.closest("form") !== event.target) return;
  // resetイベントは、値が戻る前に届く
  setTimeout(() => {
    if (element.value) send(readSelected(element.value));
  });
}
onMounted(() => document.addEventListener("reset", handleReset));
onBeforeUnmount(() => document.removeEventListener("reset", handleReset));

// Vueは <template> の中身を正しく作れず、サーバーで作ったHTMLにつながるときには消してしまうので、
// HTMLの文字列で渡す
const templates = `
<template data-js-option-template>
  <div class="dads-combobox-select__option" role="option" aria-selected="false" tabindex="-1">
    <span class="dads-combobox-select__option-text">
      <span class="dads-combobox-select__option-label" data-slot="label"></span>
      <span class="dads-combobox-select__option-sub-label" data-slot="subLabel"></span>
    </span>
    <span class="dads-combobox-select__check-state" data-slot="checkState"></span>
  </div>
</template>
<template data-js-option-check-template>
  <span class="dads-combobox-select__option-check">
    <svg width="20" height="20" viewBox="0 0 14 14" fill="currentcolor" aria-hidden="true">
      <path d="M5.6 11.2L12.65 4.15L11.25 2.75L5.6 8.4L2.75 5.55L1.35 6.95L5.6 11.2Z" />
    </svg>
  </span>
</template>
<template data-js-group-child-icon-template>
  <svg class="dads-combobox-select__group-child-icon" width="12" height="26" viewBox="0 0 12 26" fill="none" stroke="currentcolor" stroke-width="1" aria-hidden="true">
    <path d="M1.5 0.5v14h10" />
  </svg>
</template>`;
</script>

<template>
  <!-- combobox-select.js は、つながったときの形に合わせて動くので、形が変わったら作り直す。
    .attr を付けないと、読み取り専用のプロパティに入れようとする -->
  <dads-combobox-select
    v-bind="
      omit(
        $attrs,
        'id',
        'aria-label',
        'aria-labelledby',
        'aria-describedby',
        'aria-invalid',
      )
    "
    ref="element"
    :key="`${multiple}/${controls}`"
    class="dads-combobox-select"
    :name.attr="name ?? ''"
    :required.attr="required ? '' : undefined"
    :disabled.attr="disabled ? '' : undefined"
    :data-label-placeholder="placeholder"
    @change="handleChange"
  >
    <span class="dads-select" data-js-select>
      <span class="dads-select__control">
        <select
          v-bind="aria()"
          :id="($attrs.id as string | undefined) ?? control?.id"
          class="dads-select__select"
          :name="name"
          :multiple="multiple"
          :required="required"
          :disabled="disabled"
          :data-size="size"
          @change="handleFallbackChange"
        >
          <option v-if="!multiple" value="">{{ placeholder }}</option>
          <template v-for="(entry, i) in options" :key="i">
            <optgroup v-if="'group' in entry" :label="entry.group" :disabled="entry.disabled">
              <option
                v-for="item in entry.items"
                :key="item.value"
                :value="item.value"
                :disabled="item.disabled"
                :selected="selected.has(item.value)"
              >
                {{ item.label }}
              </option>
            </optgroup>
            <option
              v-else
              :value="entry.value"
              :disabled="entry.disabled"
              :selected="selected.has(entry.value)"
            >
              {{ entry.label }}
            </option>
          </template>
        </select>
        <svg
          class="dads-select__chevron"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" fill="currentcolor" />
        </svg>
      </span>
    </span>
    <button
      v-bind="aria()"
      class="dads-combobox-select__trigger"
      type="button"
      :data-size="size"
      data-js-trigger
      role="combobox"
      aria-haspopup="dialog"
      aria-expanded="false"
    >
      <span class="dads-combobox-select__opener" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
          <path d="M12 17L3 8L4 7L12 15L20 7L21 8L12 17Z" />
        </svg>
      </span>
    </button>
    <div
      class="dads-combobox-select__picker"
      :data-size="size"
      data-js-picker
      role="dialog"
      aria-label="選択"
      popover="auto"
    >
      <span
        class="dads-u-visually-hidden"
        aria-live="polite"
        data-js-search-results-announcer
      ></span>
      <div class="dads-combobox-select__search">
        <div class="dads-input-text">
          <span hidden data-js-search-label>検索</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentcolor" aria-hidden="true">
            <path
              d="m21 20.5-6-6a7.4 7.4 0 0 0 1.9-5A7.4 7.4 0 0 0 9.5 2 7.5 7.5 0 1 0 14 15.5l6 6 1-1ZM3.5 9.5a6 6 0 0 1 6-6 6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6Z"
            />
          </svg>
          <!-- aria-controls は combobox-select.js が付ける -->
          <input
            class="dads-input-text__input"
            type="text"
            :data-size="size"
            data-js-search-input
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            autocomplete="off"
          />
        </div>
      </div>
      <div v-if="controls" class="dads-combobox-select__controls">
        <Button variant="text" data-js-clear-button>選択解除</Button>
        <Button
          class="dads-combobox-select__sort-button"
          variant="text"
          data-js-sort-button
          data-sort="none"
        >
          <svg
            class="dads-button__icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            role="img"
            aria-label="現在：なし"
          >
            <path
              class="dads-combobox-select__sort-icon-none"
              d="M17 18.11L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM8 5.88L12.27 10L13 9.3L7.5 4L2 9.3L2.73 10L7 5.88V20H8V5.88Z"
            />
            <path
              class="dads-combobox-select__sort-icon-asc"
              d="M17 18.12L21.27 14L22 14.7L16.5 20L11 14.7L11.73 14L16 18.12V4H17V18.12ZM14 8.92L11.73 11L9 8.52V20H6V8.52L3.27 11L1 8.93L7.5 3L14 8.93Z"
            />
            <path
              class="dads-combobox-select__sort-icon-desc"
              d="M7 5.88L2.73 10L2 9.3L7.5 4L13 9.3L12.27 10L8 5.88V20H7V5.88ZM10 15.08L12.27 13L15 15.48V4H18V15.48L20.73 13L23 15.07L16.5 21L10 15.07Z"
            />
          </svg>
          並び替え
        </Button>
        <label class="dads-checkbox dads-combobox-select__selection-filter" data-size="sm">
          <span class="dads-checkbox__checkbox">
            <input class="dads-checkbox__input" type="checkbox" data-js-selection-filter />
          </span>
          <span class="dads-checkbox__label">選択済みのみ表示</span>
        </label>
      </div>
      <div
        class="dads-combobox-select__listbox"
        role="listbox"
        aria-label="候補"
        tabindex="0"
        data-js-listbox
      ></div>
    </div>
    <div hidden v-html="templates"></div>
  </dads-combobox-select>
</template>
