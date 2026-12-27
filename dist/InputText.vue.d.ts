type __VLS_Props = {
    size?: "lg" | "md" | "sm";
};
type __VLS_ModelProps = {
    modelValue?: string | number | null;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {
    /** 中のinput */
    element: Readonly<import("vue").ShallowRef<HTMLInputElement | null, HTMLInputElement | null>>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | number | null | undefined) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | number | null | undefined) => any) | undefined;
}>, {
    size: "lg" | "md" | "sm";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
