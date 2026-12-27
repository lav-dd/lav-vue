type __VLS_Props = {
    label?: string;
    /** 進み具合。0から100まで。書かなければ、同じ動きをくり返す */
    value?: number;
    /** 表示するか */
    active?: boolean;
    shape?: "circle" | "line";
    /** 文字を下に置くか、横に置くか、白い面に載せるか */
    variant?: "stacked" | "inlined" | "stacked-underlay";
    /** 始まりと終わりを、読み上げに伝えるか */
    announce?: boolean;
    /** 途中の読み上げの間隔（秒） */
    announceInterval?: number;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    label: string;
    variant: "stacked" | "inlined" | "stacked-underlay";
    active: boolean;
    shape: "circle" | "line";
    announce: boolean;
    announceInterval: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
