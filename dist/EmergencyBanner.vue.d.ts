type __VLS_Props = {
    heading: string;
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 更新日時として見せる文字 */
    timestamp?: string;
    /** 更新日時の機械用の形。2026-12-24T06:00:00+09:00 など */
    datetime?: string;
    /** 詳しいページへのリンク */
    link?: {
        href: string;
        label: string;
        target?: "_blank";
    };
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    headingLevel: 2 | 3 | 4 | 5 | 6;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
