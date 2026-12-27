# lav-vue

紫色のデザインシステム[lav-css](https://github.com/lav-dd/lav-css)を、Vue 3のコンポーネントにしたものです。Vue 3.5以上で動きます。

見た目のCSSはlav-cssにあり、このリポジトリには置いていません。色や動きを変えるときはlav-cssを直します。見本は[lav-cssの一覧サイト](https://lav-dd.github.io/lav-css/)にあります。

## 使い方

npmには公開していないので、GitHubから入れます。lav-cssも一緒に入ります。

```sh
npm install github:lav-dd/lav-vue
```

CSSはアプリで1回だけ読み込みます。Viteで作ったアプリなら `src/main.ts` に書きます。

```ts
import "lav-vue/fonts.css";
import "lav-vue/lav.css";
```

あとは、使うところで読み込みます。

```vue
<script setup>
import { Button } from "lav-vue";

const save = () => alert("保存しました");
</script>

<template>
  <Button variant="outline" size="lg" @click="save">保存する</Button>
  <Button href="/settings">設定を開く</Button>
</template>
```

ページの背景と文字色の付け方、ダークモード、対応ブラウザはlav-cssと同じです。[lav-cssのREADME](https://github.com/lav-dd/lav-css#readme)を見てください。

### Vue Routerを使うとき

コンポーネントの `href` は、ふつうの `<a>` になります。そのままでは押すたびにページを読み直すので、アプリの始めに `interceptLinks` を呼びます。ルートにあるページへのリンクは、Vue Routerで移動するようになります。

```ts
import { interceptLinks } from "lav-vue";

const router = createRouter({ /* … */ });
interceptLinks(router);
```

Nuxtでは `plugins/links.client.ts` に書きます。

```ts
import { interceptLinks } from "lav-vue";

export default defineNuxtPlugin(() => {
  interceptLinks(useRouter());
});
```

`target` か `download` の付いたリンクは、ブラウザがそのまま開きます。どのURLにも当てはまる404用のルートがあるときは、PDFなどのファイルへのリンクにどちらかを付けてください。

## プロパティの決まり

- 名前は、lav-cssの属性から `data-` を取ったものです。`data-size` は `size` になります。HTMLの属性と重なる2つは名前を変えていて、`data-type` は `variant`、`data-style` は `appearance` です。
- 見出しの文字は `heading`、見出しの段階は `heading-level` で渡します。
- アイコンは中身かスロットに書き、lav-cssのクラス（`dads-button__icon` など）を付けます。
- `@click` や `aria-label` など、ほかの属性はそのままHTMLの要素に付きます。`class` は元のクラスに足されます。
- 開閉や選択の状態は `v-model:open`、`v-model:selected`、`v-model:page` のように受け渡します。

動く部品は、必要なlav-cssのスクリプトを自分で読み込みます。CDNの `lav.js` も読み込むと、同じスクリプトが2回動いてエラーになるので、読み込まないでください。

```vue
<script setup>
import { Button, ModalDialog } from "lav-vue";
import { ref } from "vue";

const open = ref(false);
</script>

<template>
  <Button @click="open = true">下書きを削除</Button>

  <ModalDialog v-model:open="open" heading="下書きを削除しますか？">
    <p>削除した下書きは元に戻せません。</p>
    <template #actions>
      <Button @click="open = false">削除する</Button>
    </template>
  </ModalDialog>
</template>
```

## フォーム

入力欄の値は `v-model` で受け渡します。入力欄は `FormControlLabel` の中に置きます。ラベル、補足、エラーの文が、読み上げでも入力欄と結び付きます。`error` に文を入れると、入力欄もエラーの表示になります。

```vue
<script setup>
import { DatePicker, FormControlLabel, InputText } from "lav-vue";
import { ref } from "vue";

const email = ref("");
const date = ref("");
const invalid = ref(false);
</script>

<template>
  <FormControlLabel label="メールアドレス" requirement="required" support="確認のメールを送ります。">
    <InputText v-model="email" type="email" />
  </FormControlLabel>

  <FormControlLabel
    label="配送希望日"
    :error="invalid ? '＊正しい日付を入力してください。' : ''"
    group
  >
    <DatePicker v-model="date" v-model:invalid="invalid" />
  </FormControlLabel>
</template>
```

- `Radio`、`Checkbox`、`DatePicker` のように入力欄が2つ以上あるときは、`FormControlLabel` に `group` を付けます。
- `Checkbox` の `v-model` に配列を渡すと、選んだ項目の `value` が入ります。
- `Calendar` と `DatePicker` の日付は `YYYY-MM-DD` の文字列です。
- `InputText`、`Textarea`、`Select`、`Checkbox`、`Radio`、`SwitchOnOff`、`SearchBox` の中の要素は、テンプレート参照の `element` で取れます。

## 開発

```sh
npm install
npm run dev     # 見本のページを開く
npm run check   # 型を確かめる
npm run build   # distを作り直す
npm test        # Chromiumで動かして確かめる。初回は npx playwright install chromium
```

GitHubからそのまま入れられるように、`dist/` もコミットしています。`src/` を変えたら `npm run build` を実行してください。

コンポーネントを足すときは、次の4つを書きます。

1. `src/名前.vue`。名前はlav-cssのクラス名から `dads-` を取ったもの（`dads-input-text` なら `InputText`）
2. `src/index.ts` に1行。アルファベット順
3. `samples/pages/クラス名.vue` に見本。目次には自動で出る
4. `tests/クラス名.spec.ts` にテスト。見本のページを開いて確かめる

テストは、見本をサーバー側で描いたHTMLに、ブラウザでVueをつないで動かします。サーバーとブラウザで中身がずれると `tests/hydration.spec.ts` が失敗します。

lav-cssのスクリプトは読み込んだ時点で `document` を使うので、サーバーでは動きません。`onMounted` の中で `import("lav-css/components/dialog-motion.js")` のように読み込みます。

`dads-` で始まるカスタム要素を使うときは、次の3つに気を付けます。

- `src/internal/custom-elements.ts` の `prepareCustomElements()` を `<script setup>` の中で呼ぶ。呼ばないと、Safariでは最初に出した要素が動かないことがある
- 要素が同じ名前のプロパティを持つ属性には `.attr` を付ける。付けないと、Vueは属性ではなくプロパティに入れる
- 中に置く `<template>` は、文字列にして `v-html` で渡す。そのまま書くと、サーバーで作ったHTMLにつながるときにVueが消してしまう

使うlav-cssの版は `package.json` のコミット番号で固定しています。lav-cssを変えたら、番号を新しくします。

```sh
npm install github:lav-dd/lav-css#コミット番号
```

## ライセンス

[MIT](LICENSE)です。lav-cssに含まれるデジタル庁デザインシステムの著作権表示は、[lav-cssのTHIRD_PARTY_LICENSES.md](https://github.com/lav-dd/lav-css/blob/main/THIRD_PARTY_LICENSES.md)にあります。
