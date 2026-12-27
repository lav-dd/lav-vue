type __VLS_Props = {
    appearance?: "border-rounded" | "border-solid" | "fill-rounded" | "fill-solid";
    /** light-blueは、lavでは紫になる */
    color?: "gray" | "light-blue";
    heading?: string;
    /** 書かなければ、headingは見出しではなくただの文字になる */
    headingLevel?: 2 | 3 | 4 | 5 | 6;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    color: "gray" | "light-blue";
    appearance: "border-rounded" | "border-solid" | "fill-rounded" | "fill-solid";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
