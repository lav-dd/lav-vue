type __VLS_Props = {
    heading: string;
    /** 幅。40rem など。書かなければ中身に合わせる */
    width?: string;
    /** outerは画面ごと、innerは本文だけがスクロールする */
    scroll?: "outer" | "inner";
    /** 右上の「閉じる」を出すか */
    closeButton?: boolean;
};
type __VLS_Slots = {
    default?(): unknown;
    /** 下に並べるボタン */
    actions?(): unknown;
};
type __VLS_ModelProps = {
    "open"?: boolean;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
    close: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    onClose?: (() => any) | undefined;
}>, {
    open: boolean;
    scroll: "outer" | "inner";
    closeButton: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
