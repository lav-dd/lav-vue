<script setup lang="ts">
import { computed, onMounted } from "vue";
import { prepareCustomElements } from "./internal/custom-elements";

const {
  label = "読み込み中",
  value,
  active = true,
  shape = "circle",
  variant = "stacked",
  announce = false,
  announceInterval = 5,
} = defineProps<{
  label?: string;
  /** 進み具合。0から100まで。書かなければ、同じ動きをくり返す */
  value?: number;
  /** 表示するか */
  active?: boolean;
  shape?: "circle" | "line";
  /** 文字を下に置くか、横に置くか、白い面に載せるか */
  variant?: "stacked" | "inlined" | "stacked-underlay";
  /** 始まりと終わりを、読み上げに伝えるか */
  announce?: boolean;
  /** 途中の読み上げの間隔（秒） */
  announceInterval?: number;
}>();

prepareCustomElements();

const isSmall = computed(() => variant === "inlined");
const width = computed(() => {
  if (shape === "line") return isSmall.value ? 80 : 240;
  return isSmall.value ? 24 : 48;
});
const height = computed(() => (shape === "line" ? 4 : width.value));
const center = computed(() => width.value / 2);
const radius = computed(() => (isSmall.value ? 8 : 22));
const stroke = computed(() => (isSmall.value ? 3 : 4));

onMounted(() => {
  import("lav-css/components/progress-indicator.js");
});
</script>

<template>
  <!-- .attr を付けないと、同じ名前のプロパティに入れようとしてエラーになる -->
  <dads-progress-indicator
    class="dads-progress-indicator"
    :data-type="variant"
    :intent.attr="announce ? 'explicit' : 'passive'"
    :announce-interval.attr="announceInterval"
    :value.attr="value"
    :active.attr="active ? '' : undefined"
  >
    <svg
      :class="`dads-progress-indicator__${shape === 'line' ? 'linear' : 'spinner'}`"
      data-js-indicator
      :width="width"
      :height="height"
      :viewBox="`0 0 ${width} ${height}`"
      stroke="currentcolor"
      fill="none"
      aria-hidden="true"
    >
      <template v-if="shape === 'line'">
        <line
          class="dads-progress-indicator__track"
          x1="0"
          y1="2"
          :x2="width"
          y2="2"
          stroke-width="4"
        />
        <line
          class="dads-progress-indicator__bar"
          x1="0"
          y1="2"
          :x2="width"
          y2="2"
          stroke-width="4"
          pathLength="100"
        />
        <line
          class="dads-progress-indicator__border"
          x1="0"
          y1="3.5"
          :x2="width"
          y2="3.5"
          stroke-width="1"
        />
      </template>
      <template v-else>
        <circle
          class="dads-progress-indicator__track"
          :cx="center"
          :cy="center"
          :r="radius"
          :stroke-width="stroke"
        />
        <g>
          <g>
            <circle
              class="dads-progress-indicator__bar"
              :cx="center"
              :cy="center"
              :r="radius"
              :stroke-width="stroke"
              pathLength="100"
            />
          </g>
        </g>
        <circle
          class="dads-progress-indicator__border"
          :cx="center"
          :cy="center"
          :r="radius + 1.5"
          stroke-width="1"
        />
      </template>
    </svg>
    <span class="dads-progress-indicator__label" data-js-label
      >{{ label }}<span class="dads-progress-indicator__percentage" data-js-percentage></span
    ></span>
  </dads-progress-indicator>
</template>
