type __VLS_Props = {
    size?: "lg" | "md" | "sm";
    /** 読み上げに使う、入力欄の名前 */
    label?: string;
    buttonLabel?: string;
    /** 検索対象の選択肢。入れると、入力欄の左に選択欄が付く */
    scopes?: readonly {
        value: string;
        label: string;
    }[];
    scopeLabel?: string;
    scopeName?: string;
    detailLabel?: string;
    disabled?: boolean;
};
type __VLS_Slots = {
    /** 詳細検索の中身。検索ボタンは自動で付く */
    detail?(): unknown;
};
type __VLS_ModelProps = {
    modelValue?: string;
    "scope"?: string;
    "detailOpen"?: boolean;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {
    /** 中のinput */
    element: Readonly<import("vue").ShallowRef<HTMLInputElement | null, HTMLInputElement | null>>;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:modelValue": (value: string | undefined) => any;
    "update:scope": (value: string | undefined) => any;
    "update:detailOpen": (value: boolean) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: string | undefined) => any) | undefined;
    "onUpdate:scope"?: ((value: string | undefined) => any) | undefined;
    "onUpdate:detailOpen"?: ((value: boolean) => any) | undefined;
}>, {
    label: string;
    size: "lg" | "md" | "sm";
    buttonLabel: string;
    scopeLabel: string;
    detailLabel: string;
    detailOpen: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
