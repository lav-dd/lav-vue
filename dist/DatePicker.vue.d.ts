type __VLS_Props = {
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
};
type __VLS_ModelProps = {
    /** 日付。YYYY-MM-DD。年月日がそろっていないときや、ない日付のときは空文字 */
    modelValue?: string;
    /** 何か入力されているのに、日付として正しくない。読み取り用 */
    "invalid"?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | undefined) => any;
    "update:invalid": (value: boolean | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | undefined) => any) | undefined;
    "onUpdate:invalid"?: ((value: boolean | undefined) => any) | undefined;
}>, {
    variant: "consolidated" | "separated";
    size: "lg" | "md" | "sm";
    calendar: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
