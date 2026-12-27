import type { CarouselSlide } from "./carousel";
type __VLS_Props = {
    /** 上に出す見出し */
    heading?: string;
    /** 見出しを出さないときの名前。読み上げに使う */
    label?: string;
    slides: CarouselSlide[];
};
type __VLS_ModelProps = {
    /** 今の画像の番号。0から数える */
    "index"?: number;
};
declare const __VLS_export: import("vue").DefineComponent<__VLS_Props & __VLS_ModelProps, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "update:index": (value: number) => any;
}, string, import("vue").PublicProps, Readonly<__VLS_Props & __VLS_ModelProps> & Readonly<{
    "onUpdate:index"?: ((value: number) => any) | undefined;
}>, {
    index: number;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
