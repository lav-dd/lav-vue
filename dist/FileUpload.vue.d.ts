import type { ExistingFile } from "./file-upload";
type __VLS_Props = {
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
};
type __VLS_ModelProps = {
    /** 選んだファイル。エラーのあるファイルも入る */
    modelValue?: File[];
    /** 送信済みのファイル。最初の値を一覧に出し、「解除」を押すと配列から外れる */
    "existing"?: ExistingFile[];
    /** 数、大きさ、種類のどれかがエラーになっている。読み取り用 */
    "invalid"?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: File[] | undefined) => any;
    "update:invalid": (value: boolean | undefined) => any;
    "update:existing": (value: ExistingFile[] | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: File[] | undefined) => any) | undefined;
    "onUpdate:invalid"?: ((value: boolean | undefined) => any) | undefined;
    "onUpdate:existing"?: ((value: ExistingFile[] | undefined) => any) | undefined;
}>, {
    dropAreaSize: "none" | "normal" | "viewport";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
