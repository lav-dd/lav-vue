type __VLS_Props = {
    label: string;
    /** リンク先。メガメニューを開く項目には書かない */
    href?: string;
    /** 今いるページの項目か */
    current?: boolean;
};
type __VLS_Slots = {
    /** 開く面の中身。MegaMenuTitle、MegaMenuColumn、MegaMenuBannerMenu を並べる */
    default?(): unknown;
    /** 文字の前に置くアイコン。svgに class="dads-horizontal-menu__front-icon" を付ける */
    icon?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
