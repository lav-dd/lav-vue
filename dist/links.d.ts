/** Vue Routerのうち、ここで使うもの */
export interface LinkRouter {
    options: {
        history: {
            base: string;
        };
    };
    resolve(to: string): {
        matched: readonly unknown[];
    };
    push(to: string): Promise<unknown>;
}
/**
 * ふつうのリンク（a要素）を押したときも、ページを読み直さずにVue Routerで移動する。
 * lav-vueのコンポーネントは RouterLink ではなくa要素を出すので、アプリの始めに1回呼ぶ。
 * 戻り値の関数を呼ぶと、やめる
 */
export declare function interceptLinks(router: LinkRouter): () => void;
