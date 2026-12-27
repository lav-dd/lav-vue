type __VLS_Props = {
    /** openは「メニュー」、closeは「閉じる」のボタン */
    action?: "open" | "close";
    /** 読み上げに使う名前。図の中の文字は変わらない */
    label?: string;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    action: "open" | "close";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
