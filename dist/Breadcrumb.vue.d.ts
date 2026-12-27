type __VLS_Props = {
    /** 上の階層から順に並べる。最後が今のページになる */
    items: {
        label: string;
        href?: string;
    }[];
    /** 先頭にホームのアイコンを付ける */
    home?: boolean;
    label?: string;
    /** labelを画面にも出す */
    showLabel?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    label: string;
    home: boolean;
    showLabel: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
