type __VLS_Props = {
    heading: string;
    /** 種類。info-1は紫、info-2は灰色 */
    variant?: "success" | "error" | "warning" | "info-1" | "info-2";
    /** color-chipは左に帯が付く */
    appearance?: "standard" | "color-chip";
    headingLevel?: 2 | 3 | 4 | 5 | 6;
    /** 「閉じる」を出すか。幅48rem未満では、アイコンだけのボタンになる */
    closeButton?: boolean;
};
type __VLS_Slots = {
    default?(): unknown;
    /** 下に並べるボタン */
    actions?(): unknown;
};
type __VLS_ModelProps = {
    /** 出しているか */
    "open"?: boolean;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:open": (value: boolean) => any;
    close: () => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
    onClose?: (() => any) | undefined;
}>, {
    headingLevel: 2 | 3 | 4 | 5 | 6;
    open: boolean;
    variant: "error" | "success" | "warning" | "info-1" | "info-2";
    appearance: "standard" | "color-chip";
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
