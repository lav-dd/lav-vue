import type { ImageAttributes } from "./image";
type __VLS_Props = {
    href: string;
    heading: string;
    headingLevel?: 2 | 3 | 4;
    image: ImageAttributes;
    month: number;
    day: number;
    label?: string;
};
type __VLS_Slots = {
    default?(): unknown;
    /** 下に並べるボタン。1つずつ li で囲む */
    actions?(): unknown;
};
declare const __VLS_base: import("vue").DefineComponent<__VLS_Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    headingLevel: 2 | 3 | 4;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
