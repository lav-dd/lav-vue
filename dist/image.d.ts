import type { ImgHTMLAttributes } from "vue";
/** 部品の中のimgに付ける属性 */
export interface ImageAttributes extends /* @vue-ignore */ ImgHTMLAttributes {
    src: string;
    alt: string;
}
