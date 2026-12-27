type __VLS_Props = {
    label: string;
    href: string;
    /** _blankでは、文字の後ろに新規タブのアイコンが付く */
    target?: string;
    /** 画像。widthとheightは画像の本来の大きさ */
    image: {
        src: string;
        width: number;
        height: number;
    };
};
type __VLS_Slots = {
    /** 文字の前に置くアイコン。svgに class="dads-mega-menu__banner-front-icon" を付ける */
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
