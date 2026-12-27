import type { Step } from "./step-navigation";
type __VLS_Props = {
    steps: Step[];
    /** 今のステップの番号。1から数える */
    current?: number;
    orientation?: "horizontal" | "vertical";
    size?: "normal" | "small";
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: "small" | "normal";
    orientation: "horizontal" | "vertical";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
