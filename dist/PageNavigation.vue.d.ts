type __VLS_Props = {
    /** 全部のページ数 */
    total: number;
    /** arrowは矢印だけ、ほかは文字付き */
    variant?: "arrow" | "text" | "outline";
    size?: "lg" | "md" | "sm" | "xs";
    /** ナビゲーションの名前。読み上げに使う */
    label?: string;
};
type __VLS_ModelProps = {
    /** 今のページ。1から数える */
    "page"?: number;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    change: (page: number) => any;
    "update:page": (value: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    onChange?: ((page: number) => any) | undefined;
    "onUpdate:page"?: ((value: number) => any) | undefined;
}>, {
    label: string;
    page: number;
    variant: "text" | "outline" | "arrow";
    size: "lg" | "md" | "sm" | "xs";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
