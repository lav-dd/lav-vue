declare const __VLS_export: <Selected>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit"> & {
    slots: Partial<NonNullable<Awaited<typeof __VLS_setup>>["slots"]>;
}>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        heading: string;
        headingLevel?: 2 | 3 | 4 | 5 | 6;
        appearance?: "list" | "frame";
        href?: string;
        /** v-modelの値は、checkboxでは選んだかどうか、radioでは選んだ項目のvalue */
        select?: "checkbox" | "radio";
        name?: string;
        value?: unknown;
        disabled?: boolean;
        /** 行全体を押せるようにする。falseにすると、押せるのは見出しだけになる */
        whole?: boolean;
        /** 見出しの上の小さい文字 */
        label?: string;
        /** 見出しの下の補足 */
        support?: string;
        /** 右端の補足 */
        sub?: string;
    } & {
        modelValue?: Selected;
    } & {
        "onUpdate:modelValue"?: ((value: Selected | undefined) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        icon?(): unknown;
        /** 行の右に置くボタン。buttonに dads-resource-list__action-button を付ける */
        action?(): unknown;
    };
    emit: (event: "update:modelValue", value: Selected | undefined) => void;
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
