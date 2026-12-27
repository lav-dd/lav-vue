declare const __VLS_export: <T>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit"> & {
    slots: Partial<NonNullable<Awaited<typeof __VLS_setup>>["slots"]>;
}>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        value: T;
        size?: "lg" | "md" | "sm";
    } & {
        /** 選んだ項目のvalue。同じ変数を渡したラジオボタンが、1つのグループになる */
        modelValue?: T;
    } & {
        "onUpdate:modelValue"?: ((value: T | undefined) => any) | undefined;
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
    emit: (event: "update:modelValue", value: T | undefined) => void;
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
