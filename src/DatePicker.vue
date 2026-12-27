<script setup lang="ts">
import { computed, onMounted, ref, useAttrs, watch } from "vue";
import Calendar from "./Calendar.vue";
import { formatDate, parseDate } from "./date";
import { joinIds, useFormControl } from "./form-control";
import { omit } from "./internal/attrs";
import { prepareCustomElements } from "./internal/custom-elements";

defineOptions({ inheritAttrs: false });

const {
  variant = "consolidated",
  size = "md",
  calendar = true,
} = defineProps<{
  /** consolidatedは年月日を1つの枠にまとめ、separatedは3つに分ける */
  variant?: "consolidated" | "separated";
  size?: "lg" | "md" | "sm";
  /** カレンダーから選ぶボタンを付ける */
  calendar?: boolean;
  /** カレンダーで選べる最初の日。YYYY-MM-DD。maxと両方書く。書かなければ前後1年 */
  min?: string;
  /** カレンダーで選べる最後の日。YYYY-MM-DD */
  max?: string;
  /** 付けると、フォームからv-modelの値を送る */
  name?: string;
  disabled?: boolean;
  readonly?: boolean;
}>();

/** 日付。YYYY-MM-DD。年月日がそろっていないときや、ない日付のときは空文字 */
const value = defineModel<string>();
/** 何か入力されているのに、日付として正しくない。読み取り用 */
const invalid = defineModel<boolean>("invalid");

prepareCustomElements();

const attrs = useAttrs();
const control = useFormControl();
const hasError = () =>
  control?.invalid || attrs["aria-invalid"] === true || attrs["aria-invalid"] === "true";
const part = computed(() => (variant === "separated" ? "separated-" : ""));

const fields = [
  { name: "year", label: "年" },
  { name: "month", label: "月" },
  { name: "day", label: "日" },
];

function split(text: string | undefined) {
  const [year = "", month = "", day = ""] = text && parseDate(text) ? text.split("-") : [];
  return [year, month, day];
}

const parts = ref(split(value.value));
// 入力欄から出した値。外から変わった値と見分ける
let sent = value.value;

watch(value, (next) => {
  if (next === sent) return;
  sent = next;
  parts.value = split(next);
  invalid.value = false;
});

onMounted(async () => {
  await import("lav-css/components/date-picker.js");
  await import("lav-css/components/date-picker-motion.js");
});

function update(index: number, event: Event) {
  parts.value[index] = (event.target as HTMLInputElement).value;
  send();
}

function send() {
  const date = parseDate(parts.value.map((text) => text.trim()).join("-"));
  sent = formatDate(date);
  value.value = sent;
  invalid.value = !date && parts.value.some((text) => text.trim() !== "");
}

function handleSelect({ detail }: CustomEvent<{ date: Date | null }>) {
  parts.value = split(formatDate(detail.date));
  send();
}
</script>

<template>
  <!-- date-picker.js は、つながったときの形に合わせて動くので、形が変わったら作り直す -->
  <dads-date-picker
    v-bind="omit($attrs, 'aria-describedby', 'aria-invalid')"
    :key="`${variant}/${calendar}`"
    class="dads-date-picker"
    :data-type="variant"
    @date-selected="handleSelect"
  >
    <div class="dads-date-picker__controls" :data-size="size">
      <div
        :class="`dads-date-picker__${part}inputs`"
        :data-error="hasError() ? '' : undefined"
        :data-disabled="disabled ? '' : undefined"
        :data-readonly="readonly ? '' : undefined"
      >
        <label
          v-for="(field, i) in fields"
          :key="field.name"
          :class="`dads-date-picker__${part}${field.name}`"
        >
          <span :class="`dads-date-picker__${part}label`">{{ field.label }}</span>
          <input
            v-bind="{ [`data-js-${field.name}-input`]: '' }"
            :class="`dads-date-picker__${part}input`"
            type="text"
            inputmode="numeric"
            pattern="[0-9]+"
            autocomplete="off"
            :value="parts[i]"
            :disabled="disabled"
            :readonly="readonly"
            :aria-invalid="hasError() || undefined"
            :aria-describedby="joinIds(control?.describedby, $attrs['aria-describedby'])"
            @input="update(i, $event)"
          />
        </label>
      </div>
      <template v-if="calendar">
        <button
          class="dads-date-picker__calendar-button"
          type="button"
          aria-haspopup="dialog"
          aria-expanded="false"
          :disabled="disabled || readonly"
          data-js-calendar-button
        >
          <svg
            class="dads-date-picker__calendar-icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            role="img"
            aria-label="カレンダー"
          >
            <rect x="5" y="10" width="14" height="10" fill="Canvas" />
            <path
              d="M9 16.5C7.62 16.5 6.5 15.38 6.5 14C6.5 12.62 7.62 11.5 9 11.5C10.38 11.5 11.5 12.62 11.5 14C11.5 15.38 10.38 16.5 9 16.5ZM5 22C3.9 22 3 21.09 3 20V6C3 4.91 3.91 4 5 4H6V2H8V4H16V2H18V4H19C20.09 4 21 4.91 21 6V20C21 21.09 20.09 22 19 22H5ZM5 20H19V10H5V20Z"
              fill="currentcolor"
            />
          </svg>
          <svg class="dads-date-picker__calendar-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 17.1L3 8L4 7L12 15L20 7L21 8L12 17.1Z" fill="currentcolor" />
          </svg>
        </button>
        <div
          class="dads-date-picker__calendar-popover"
          role="dialog"
          aria-label="カレンダー"
          aria-modal="true"
          data-js-calendar-popover
          style="display: none"
        >
          <div class="dads-date-picker__backdrop" data-js-backdrop></div>
          <Calendar :min="min" :max="max" data-js-calendar />
        </div>
      </template>
    </div>
    <input v-if="name" type="hidden" :name="name" :value="value" :disabled="disabled" />
  </dads-date-picker>
</template>
