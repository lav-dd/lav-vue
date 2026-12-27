import type { ComboboxGroup, ComboboxOption } from "./combobox-select";
declare const __VLS_export: <Multiple extends boolean = false>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit"> & {
    slots: Partial<NonNullable<Awaited<typeof __VLS_setup>>["slots"]>;
}>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        options: readonly (ComboboxOption | ComboboxGroup)[];
        /** 2つ以上選べるようにする */
        multiple?: Multiple & boolean;
        size?: "lg" | "md" | "sm";
        placeholder?: string;
        /** 選択解除、並び替え、選択済みのみ表示の3つを、選択肢の上に付ける */
        controls?: boolean;
        name?: string;
        required?: boolean;
        disabled?: boolean;
    } & {
        /** 選んだ項目のvalue。選んでいなければ空文字。multipleを付けると、valueの配列になる */
        modelValue?: Multiple extends true ? string[] : string;
    } & {
        "onUpdate:modelValue"?: ((value: (Multiple extends true ? string[] : string) | undefined) => any) | undefined;
        onChange?: ((event: Event) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {};
    emit: ((evt: "change", event: Event) => void) & ((event: "update:modelValue", value: (Multiple extends true ? string[] : string) | undefined) => void);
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
