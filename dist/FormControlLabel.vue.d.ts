type __VLS_Props = {
    label: string;
    size?: "lg" | "md" | "sm";
    /** ラジオボタンや日付ピッカーなど、入力欄が2つ以上あるときに付ける */
    group?: boolean;
    /** 中の入力欄のid。書かなければ自動で決まる */
    for?: string;
    requirement?: "required" | "optional";
    /** 「編集不可」など、ラベルの横に出す状態 */
    status?: string;
    support?: string;
    /** エラーの文。入れると、中の入力欄もエラーの表示になる */
    error?: string;
    /** horizontalは、幅48rem以上でラベルを左に置く */
    direction?: "vertical" | "horizontal";
};
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: "lg" | "md" | "sm";
    group: boolean;
    direction: "horizontal" | "vertical";
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
