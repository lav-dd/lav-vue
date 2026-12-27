/** 中の要素に渡す属性から、外側の要素に付けるものや自分で組み立てるものを除く */
export declare const omit: (attrs: Record<string, unknown>, ...names: string[]) => {
    [k: string]: unknown;
};
