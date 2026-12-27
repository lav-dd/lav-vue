type __VLS_Props = {
    /** ボタンの文字 */
    label: string;
    size?: "md" | "sm";
    appearance?: "text" | "outlined" | "filled";
    textWeight?: "normal" | "bold";
};
type __VLS_Slots = {
    /** MenuListBoxItem を並べる */
    default?(): unknown;
    /** ボタンの文字の前に置くアイコン。svgに class="dads-menu-list-box__opener-icon" を付ける */
    icon?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: "md" | "sm";
    appearance: "text" | "outlined" | "filled";
    textWeight: "bold" | "normal";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
