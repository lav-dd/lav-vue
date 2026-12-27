type __VLS_Props = {
    label: string;
};
type __VLS_Slots = {
    /** 文字の前に置くアイコン。svgに class="dads-menu-list__front-icon" を付ける */
    icon?(): unknown;
    /** 文字の後ろに置くアイコン。svgに class="dads-menu-list__tail-icon" を付ける */
    "tail-icon"?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    click: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
