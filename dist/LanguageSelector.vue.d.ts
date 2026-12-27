type __VLS_Props = {
    /** 選べる言語。label はその言語での呼び名、href はその言語のページ */
    languages: {
        lang: string;
        label: string;
        href: string;
    }[];
    /** 今の言語。languages の lang と同じ値 */
    current: string;
    /** ボタンの文字 */
    label?: string;
    size?: "md" | "sm";
    appearance?: "text" | "outlined" | "filled";
    textWeight?: "normal" | "bold";
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    label: string;
    size: "md" | "sm";
    appearance: "text" | "outlined" | "filled";
    textWeight: "bold" | "normal";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
