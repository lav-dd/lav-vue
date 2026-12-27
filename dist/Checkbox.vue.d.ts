declare const __VLS_export: <T>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit"> & {
    slots: Partial<NonNullable<Awaited<typeof __VLS_setup>>["slots"]>;
}>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        size?: "lg" | "md" | "sm";
        /** v-modelに配列を渡したとき、選ぶとこの値が入る */
        value?: T;
    } & {
        /** 選んだかどうか。配列を渡すと、選んだ項目のvalueが入る */
        modelValue?: boolean | T[];
        indeterminate?: boolean;
    } & {
        "onUpdate:modelValue"?: ((value: boolean | T[] | undefined) => any) | undefined;
        "onUpdate:indeterminate"?: ((value: boolean) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: import("vue").ShallowUnwrapRef<{
        /** 中のinput */
        element: Readonly<import("vue").ShallowRef<HTMLInputElement | null, HTMLInputElement | null>>;
    }>) => void;
    attrs: any;
    slots: {
        /** ラベル。書かないときは aria-label を付ける */
        default?(): unknown;
    };
    emit: ((event: "update:modelValue", value: boolean | T[] | undefined) => void) & ((event: "update:indeterminate", value: boolean) => void);
}>) => import("vue").VNode & {
    __ctx?: __VLS_PrettifyLocal<NonNullable<Awaited<typeof __VLS_setup>>>;
};
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};
