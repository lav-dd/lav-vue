type __VLS_Props = {
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    size?: 64 | 57 | 45 | 36 | 32 | 28 | 24 | 20 | 18 | 16;
    /** 左に印を付ける */
    chip?: boolean;
    /** 下線の太さ（px） */
    rule?: 8 | 6 | 4 | 2;
    /** 見出しの上に置く小さい文字 */
    shoulder?: string;
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    headingLevel: 1 | 2 | 3 | 4 | 5 | 6;
    size: 16 | 18 | 20 | 32 | 64 | 57 | 45 | 36 | 28 | 24;
    chip: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
