type __VLS_Props = {
    name?: string;
    /** nameを付けると、オンのときにフォームから送る値。初期値は on */
    value?: string;
    disabled?: boolean;
};
type __VLS_ModelProps = {
    modelValue?: boolean;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {
    /** 中のbutton */
    element: Readonly<import("vue").ShallowRef<HTMLButtonElement | null, HTMLButtonElement | null>>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {
    modelValue: boolean;
    value: string;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
