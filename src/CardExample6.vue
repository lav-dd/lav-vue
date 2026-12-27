<script setup lang="ts">
import { useId } from "vue";
import type { ImageAttributes } from "./image";

// チェックボックスで選ぶカード
const { heading, headingLevel = 2 } = defineProps<{
  heading: string;
  headingLevel?: 2 | 3 | 4;
  image: ImageAttributes;
  name?: string;
  value?: unknown;
  disabled?: boolean;
}>();

const checked = defineModel<boolean>({ default: false });

const id = useId();
</script>

<template>
  <div class="dads-card-example-6">
    <div class="dads-card-example-6__main">
      <component :is="`h${headingLevel}`" class="dads-card-example-6__heading">
        <label :for="`${id}-input`">{{ heading }}</label>
      </component>
      <p class="dads-card-example-6__contents"><slot /></p>
    </div>
    <div class="dads-card-example-6__image">
      <span class="dads-card-example-6__checkbox">
        <span class="dads-checkbox" data-size="sm">
          <span class="dads-checkbox__checkbox">
            <input
              :id="`${id}-input`"
              v-model="checked"
              class="dads-checkbox__input"
              type="checkbox"
              :name="name"
              :value="value"
              :disabled="disabled"
            />
          </span>
        </span>
      </span>
      <img v-bind="image" class="dads-card-example-6__image-img" />
    </div>
  </div>
</template>
