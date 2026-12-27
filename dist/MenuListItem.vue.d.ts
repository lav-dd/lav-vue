type __VLS_Props = {
    label: string;
    /** リンク先。子メニューを付けるときは書かない */
    href?: string;
    /** _blankでは、文字の後ろに新規タブのアイコンが付く */
    target?: string;
    /** 今いるページの項目か */
    current?: boolean;
};
type __VLS_Slots = {
    /** 子メニュー。MenuListItem を並べる */
    default?(): unknown;
    /** 文字の前に置くアイコン。svgに class="dads-menu-list__front-icon" を付ける */
    icon?(): unknown;
    /** 文字の後ろに置くアイコン。svgに class="dads-menu-list__tail-icon" を付ける */
    "tail-icon"?(): unknown;
};
type __VLS_ModelProps = {
    /** 子メニューを開いているか */
    "expanded"?: boolean;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:expanded": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:expanded"?: ((value: boolean) => any) | undefined;
}>, {
    expanded: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
