type __VLS_Props = {
    heading?: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** standardは角丸、boxは端まで広がる四角 */
    variant?: "standard" | "box";
    size?: "regular" | "small";
};
type __VLS_Slots = {
    /** MenuListItem を並べる */
    default?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    headingLevel: 2 | 3 | 4 | 5 | 6;
    variant: "box" | "standard";
    size: "small" | "regular";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
