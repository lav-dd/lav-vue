export interface CarouselSlide {
    src: string;
    /** 画像の説明 */
    alt: string;
    /** 画像の本来の大きさ。縦横比は全部の画像で揃える */
    width: number;
    height: number;
    /** 押したときに開くページ */
    href?: string;
}
