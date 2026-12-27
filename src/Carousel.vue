<script setup lang="ts">
import { computed, onMounted, useId, useTemplateRef, watch } from "vue";
import type { CarouselSlide } from "./carousel";
import { prepareCustomElements } from "./internal/custom-elements";
import { mirror } from "./internal/mirror";

const { slides } = defineProps<{
  /** 上に出す見出し */
  heading?: string;
  /** 見出しを出さないときの名前。読み上げに使う */
  label?: string;
  slides: CarouselSlide[];
}>();

/** 今の画像の番号。0から数える */
const index = defineModel<number>("index", { default: 0 });

prepareCustomElements();

const id = useId();
const element = useTemplateRef<HTMLElement & { goTo(index: number): void }>("element");

// carousel.js が中身を組み替えるので、画像が変わったら全部作り直す。
// 親が描き直すたびに同じ中身の新しい配列が届くことがあるので、中身で比べる
const slidesKey = computed(() => JSON.stringify(slides));

const load = () =>
  Promise.all([
    import("lav-css/components/carousel.js"),
    import("lav-css/components/carousel-motion.js"),
  ]);
onMounted(load);

const readNumber = (carousel: Element) =>
  carousel.querySelector("[data-js-current-number]") as HTMLElement;
const readIndex = (carousel: Element) => Number(readNumber(carousel).textContent) - 1;

async function sync() {
  const carousel = element.value;
  if (!carousel) return;
  const next = index.value;
  await load();
  if (carousel.isConnected && next !== readIndex(carousel)) carousel.goTo(next);
}
watch(index, sync, { flush: "post" });

// 画像の入れ替えは carousel.js が行い、今の番号を index に写す
watch(
  element,
  (carousel, _, onCleanup) => {
    if (!carousel) return;
    sync();
    onCleanup(
      mirror(readNumber(carousel), { childList: true }, () => {
        index.value = readIndex(carousel);
      }),
    );
  },
  { flush: "post" },
);
</script>

<template>
  <div v-if="slides.length === 1" class="dads-carousel-single">
    <component
      :is="slides[0]!.href ? 'a' : 'div'"
      class="dads-carousel-single__link"
      :href="slides[0]!.href"
    >
      <img
        class="dads-carousel-single__image"
        :src="slides[0]!.src"
        :width="slides[0]!.width"
        :height="slides[0]!.height"
        :alt="slides[0]!.alt"
      />
    </component>
  </div>
  <dads-carousel
    v-else-if="slides.length"
    ref="element"
    :key="slidesKey"
    class="dads-carousel"
    breakpoint-rem="64"
    role="region"
    :aria-labelledby="heading ? `${id}-heading` : undefined"
    :aria-label="heading ? undefined : label"
    data-js-unit="スライド"
  >
    <div class="dads-carousel__inner">
      <h2 v-if="heading" :id="`${id}-heading`" class="dads-carousel__heading">{{ heading }}</h2>
      <div class="dads-carousel__panels">
        <div class="dads-carousel__panel-set">
          <p
            class="dads-carousel__number dads-carousel__panel-number"
            aria-current="true"
            aria-hidden="true"
            data-js-current-number
          >
            1
          </p>
          <div class="dads-carousel__main" aria-live="polite" aria-atomic="true">
            <div class="dads-carousel__main-panel" data-js-main-panel>
              <!-- リンク先は carousel.js が付け替える -->
              <a class="dads-carousel__main-link" :href="slides[0]!.href" data-js-main-link>
                <span class="dads-u-visually-hidden" data-js-main-label>スライド1</span>
                <div class="dads-carousel__image-container" data-js-main-images>
                  <img
                    :src="slides[0]!.src"
                    :width="slides[0]!.width"
                    :height="slides[0]!.height"
                    :alt="slides[0]!.alt"
                  />
                </div>
              </a>
            </div>
          </div>
          <p class="dads-carousel__next">
            <button type="button" data-js-next-button>
              <span class="dads-carousel__next-image-container" data-js-next-image-container>
                <img
                  :src="slides[1]!.src"
                  :width="slides[1]!.width"
                  :height="slides[1]!.height"
                  alt=""
                />
              </span>
              <span class="dads-carousel__next-image-label">次のスライド</span>
            </button>
          </p>
          <div class="dads-carousel__main-bg"><div data-js-main-bg></div></div>
          <div class="dads-carousel__next-bg"><div data-js-next-bg></div></div>
        </div>
      </div>
      <div class="dads-carousel__controls">
        <dads-carousel-step-nav>
          <ul class="dads-carousel__step-nav" role="tablist" aria-label="スライド選択">
            <li v-for="(_, i) in slides" :key="i" role="presentation">
              <button class="dads-carousel__step dads-carousel__number" type="button" role="tab">
                <span class="dads-u-visually-hidden">スライド</span>{{ i + 1 }}
              </button>
            </li>
          </ul>
        </dads-carousel-step-nav>
        <p class="dads-carousel__page-nav">
          <button type="button" data-js-prev-slide-button>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="m5.27 8 5.33-5.33-.93-.94L3.4 8l6.27 6.27.93-.94L5.27 8Z"
                fill="currentcolor"
              />
            </svg>
            <span class="dads-u-visually-hidden">前のスライド</span>
          </button>
          <span data-js-current-slide></span>
          <button type="button" data-js-next-slide-button>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="m6 1.73-.93.94L10.4 8l-5.33 5.33.93.94L12.27 8 6 1.73Z"
                fill="currentcolor"
              />
            </svg>
            <span class="dads-u-visually-hidden">次のスライド</span>
          </button>
        </p>
        <details class="dads-carousel__others dads-disclosure">
          <summary class="dads-disclosure__summary">
            <svg
              class="dads-disclosure__icon"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="11" fill="currentcolor" />
              <circle
                class="dads-disclosure__icon-circle"
                cx="12"
                cy="12"
                r="8"
                fill="currentcolor"
              />
              <path
                class="dads-disclosure__icon-triangle"
                d="M17 10H7L12 15L17 10Z"
                fill="Canvas"
              />
            </svg>
            すべてのスライド
          </summary>
          <div class="dads-carousel__others-content dads-disclosure__content">
            <ul data-js-slide-container>
              <li
                v-for="(slide, i) in slides"
                :key="i"
                class="dads-carousel__panel-set"
                data-js-slide
              >
                <p class="dads-carousel__number dads-carousel__panel-number" aria-hidden="true">
                  {{ i + 1 }}
                </p>
                <div class="dads-carousel__main">
                  <a class="dads-carousel__main-link" :href="slide.href">
                    <span class="dads-u-visually-hidden">スライド{{ i + 1 }}</span>
                    <div class="dads-carousel__image-container">
                      <img
                        :src="slide.src"
                        :width="slide.width"
                        :height="slide.height"
                        :alt="slide.alt"
                      />
                    </div>
                  </a>
                </div>
                <div class="dads-carousel__main-bg"><div data-js-bg-container></div></div>
              </li>
            </ul>
          </div>
        </details>
      </div>
    </div>
  </dads-carousel>
</template>
