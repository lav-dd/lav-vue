<script setup lang="ts">
import {
  Button,
  CardExample1,
  CardExample2,
  CardExample3,
  CardExample4,
  CardExample5,
  CardExample6,
} from "lav-vue";
import { ref } from "vue";
import MoreButton from "../MoreButton.vue";

const image = { src: "/images/slide-1.svg", alt: "山と太陽の絵", width: 480, height: 270 };
const checked = ref(false);
</script>

<template>
  <ul class="dads-card-example-1-list">
    <li>
      <CardExample1 href="/" heading="富良野のラベンダー畑">
        <template #icon>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
            <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
          </svg>
        </template>
        北海道。7月が見頃です。
      </CardExample1>
    </li>
  </ul>

  <CardExample2
    heading="河口湖のラベンダー"
    :image="image"
    :link="{ href: '/', label: '詳しく見る' }"
  >
    <template #menu><MoreButton /></template>
    山梨県。6月下旬から咲きます。
  </CardExample2>

  <CardExample3
    href="/"
    heading="ラベンダーの育て方"
    label="園芸"
    :avatar="{ src: '/images/avatar.svg', alt: '著者のアイコン' }"
    :image="image"
  >
    水やりの回数と、剪定の時期をまとめました。
    <template #actions>
      <li><Button size="sm" variant="outline">共有する</Button></li>
      <li><Button size="sm">申し込む</Button></li>
    </template>
  </CardExample3>

  <CardExample4 heading="たんばらラベンダーパーク">
    <template #menu><MoreButton /></template>
    <img v-bind="image" />
    <template #actions>
      <li><Button size="sm" variant="outline">共有する</Button></li>
      <li><Button size="sm">申し込む</Button></li>
    </template>
  </CardExample4>

  <CardExample5
    href="/"
    heading="ラベンダーの摘み取り体験"
    :image="image"
    :month="7"
    :day="12"
    label="イベント"
  >
    所要時間は40分です。道具は貸し出します。
    <template #actions>
      <li><Button size="sm" variant="outline">共有する</Button></li>
      <li><Button size="sm">申し込む</Button></li>
    </template>
  </CardExample5>

  <CardExample6 v-model="checked" heading="摘み取り体験コース" :image="image">
    所要時間は40分です。
  </CardExample6>
  <output>{{ checked ? "選んだ" : "選んでいない" }}</output>
</template>
