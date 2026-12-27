<script setup lang="ts">
import { onMounted, ref, shallowRef, useAttrs, useId, useTemplateRef, watch } from "vue";
import Button from "./Button.vue";
import type { ExistingFile } from "./file-upload";
import { joinIds, useFormControl } from "./form-control";
import { omit } from "./internal/attrs";
import { prepareCustomElements } from "./internal/custom-elements";
import FileUploadButton from "./internal/FileUploadButton.vue";
import { mirror } from "./internal/mirror";

defineOptions({ inheritAttrs: false });

interface FileUploadElement extends HTMLElement {
  files: { id: string; isExisting: boolean; file?: File }[];
  errors: string[];
  addFiles(files: File[]): void;
  removeFile(id: string): void;
}

const { dropAreaSize = "normal" } = defineProps<{
  multiple?: boolean;
  /** 選べる種類。input の accept と同じ書き方 */
  accept?: string;
  maxFiles?: number;
  /** 1ファイルの大きさの上限。5MBのように、B、KB、MB、GBで書く */
  maxFileSize?: string;
  /** 全部を合わせた大きさの上限 */
  maxTotalSize?: string;
  /** ドロップできる範囲。normalは枠の中、viewportはウィンドウ全体、noneはボタンだけ */
  dropAreaSize?: "normal" | "viewport" | "none";
  name?: string;
}>();

/** 選んだファイル。エラーのあるファイルも入る */
const files = defineModel<File[]>();
/** 送信済みのファイル。最初の値を一覧に出し、「解除」を押すと配列から外れる */
const existing = defineModel<ExistingFile[]>("existing");
/** 数、大きさ、種類のどれかがエラーになっている。読み取り用 */
const invalid = defineModel<boolean>("invalid");

prepareCustomElements();

const attrs = useAttrs();
const control = useFormControl();
const uid = useId();

const describedby = () =>
  joinIds(`${uid}-selected`, `${uid}-errors`, control?.describedby, attrs["aria-describedby"]);

const element = useTemplateRef<FileUploadElement>("element");
const ready = ref(false);

// 一覧の項目は file-upload.js が消すので、Vueからは最初に並べるだけにする
const initial = shallowRef([...(existing.value ?? [])]);
watch(
  () => dropAreaSize,
  () => (initial.value = [...(existing.value ?? [])]),
);
const originals = new Map<string, ExistingFile>();

onMounted(async () => {
  // カスタム要素の登録はブラウザでしかできない
  await import("lav-css/components/file-upload.js");
  await import("lav-css/components/file-upload-motion.js");
  ready.value = true;
});

watch(
  [ready, element],
  (_, __, onCleanup) => {
    const upload = element.value;
    if (!ready.value || !upload) return;
    originals.clear();
    upload.files
      .filter((file) => file.isExisting)
      .forEach((file, i) => originals.set(file.id, initial.value[i]!));
    // 要素はファイルが変わったことを知らせないが、そのたびに data-multiple を付け直す
    onCleanup(mirror(upload, { attributeFilter: ["data-multiple"] }, () => receive(upload)));
    show();
  },
  { flush: "post" },
);

function receive(upload: FileUploadElement) {
  const rows = upload.files;
  files.value = rows.flatMap(({ file }) => file ?? []);
  if (existing.value) existing.value = rows.flatMap((row) => originals.get(row.id) ?? []);
  invalid.value = upload.errors.length > 0;
}

function show() {
  const upload = element.value;
  if (!ready.value || !upload) return;
  const next = files.value ?? [];
  const rows = upload.files.filter((row) => row.file);
  for (const row of rows) if (!next.includes(row.file!)) upload.removeFile(row.id);
  const added = next.filter((file) => !rows.some((row) => row.file === file));
  if (added.length) upload.addFiles(added);
}
watch(files, show, { flush: "post" });

function formatSize(bytes: number) {
  if (bytes === 0) return "0B";
  const unit = Math.min(3, Math.floor(Math.log(bytes) / Math.log(1024)));
  return `${Number((bytes / 1024 ** unit).toFixed(unit && 1))}${["B", "KB", "MB", "GB"][unit]}`;
}

// 下の一覧の項目と同じ形。
// Vueは <template> の中身を正しく作れず、サーバーで作ったHTMLにつながるときには消してしまうので、
// HTMLの文字列で渡す
const itemTemplate = `
<template data-js-template>
<li class="dads-file-upload__file-item">
  <div class="dads-file-upload__file-marker"></div>
  <div class="dads-file-upload__file-info" data-js-file-info>
    <p>
      <span class="dads-file-upload__file-name" data-slot="fileName"></span>
      <span class="dads-file-upload__file-meta">
        <span data-slot="fileSize"></span>（<span data-slot="fileSizeBytes"></span>バイト）
      </span>
    </p>
  </div>
  <button class="dads-button dads-file-upload__remove-button" type="button" data-type="text" data-size="xs" data-js-remove-button>解除</button>
</li>
</template>`;
</script>

<template>
  <!-- file-upload.js は、つながったときの形に合わせて動くので、形が変わったら作り直す -->
  <dads-file-upload
    v-bind="omit($attrs, 'id', 'aria-describedby')"
    ref="element"
    :key="dropAreaSize"
    class="dads-file-upload"
    :max-files="maxFiles"
    :max-file-size="maxFileSize"
    :max-total-size="maxTotalSize"
    :data-drop-area-size="dropAreaSize === 'viewport' ? undefined : 'normal'"
  >
    <input
      :id="($attrs.id as string | undefined) ?? control?.id ?? `${uid}-input`"
      class="dads-file-upload__input"
      type="file"
      :name="name"
      :multiple="multiple"
      :accept="accept"
      data-js-input
    />
    <div class="dads-u-visually-hidden" aria-live="polite" data-js-announcer></div>
    <div class="dads-u-visually-hidden" aria-live="assertive" data-js-announcer-assertive></div>
    <div class="dads-file-upload__inner">
      <FileUploadButton
        v-if="dropAreaSize === 'none'"
        :id="`${uid}-button`"
        :can-drop="false"
        :aria-labelledby="joinIds(control?.labelId, `${uid}-button`)"
        :aria-describedby="describedby()"
      />
      <div v-else class="dads-file-upload__drop-area" data-js-drop-area>
        <FileUploadButton
          :id="`${uid}-button`"
          :can-drop="true"
          :aria-labelledby="joinIds(control?.labelId, `${uid}-button`)"
          :aria-describedby="describedby()"
        />
      </div>
      <p
        :id="`${uid}-selected`"
        class="dads-file-upload__select-summary"
        data-js-select-summary
      ></p>
      <ul
        :id="`${uid}-errors`"
        class="dads-file-upload__error-messages"
        data-js-error-messages
      ></ul>
      <ul
        class="dads-file-upload__file-list"
        :hidden="initial.length === 0"
        data-js-file-list
      >
        <li v-for="(file, i) in initial" :key="i" class="dads-file-upload__file-item">
          <div class="dads-file-upload__file-marker"></div>
          <div class="dads-file-upload__file-info" data-js-file-info>
            <p>
              <span class="dads-file-upload__file-name" data-slot="fileName">{{ file.name }}</span
              >{{ " " }}
              <span class="dads-file-upload__file-meta">
                <span data-slot="fileSize">{{ formatSize(file.size) }}</span
                >（<span data-slot="fileSizeBytes">{{ file.size.toLocaleString("ja-JP") }}</span
                >バイト）
              </span>
            </p>
          </div>
          <Button
            class="dads-file-upload__remove-button"
            variant="text"
            size="xs"
            data-js-remove-button
            >解除</Button
          >
        </li>
      </ul>
    </div>
    <div
      v-if="dropAreaSize === 'viewport'"
      class="dads-file-upload__viewport-overlay"
      data-js-viewport-overlay
      hidden
    >
      <div class="dads-file-upload__viewport-overlay-message">
        <span
          class="dads-file-upload__viewport-overlay-label"
          data-js-viewport-overlay-label
          hidden
        ></span>
        <span>このエリア内にファイルを</span><span>ドラッグ＆ドロップ</span>
      </div>
    </div>
    <div hidden v-html="itemTemplate"></div>
  </dads-file-upload>
</template>
