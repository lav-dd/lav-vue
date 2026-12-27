declare const __VLS_export: <Item extends {
    id: string;
    label: string;
}>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit"> & {
    slots: Partial<NonNullable<Awaited<typeof __VLS_setup>>["slots"]>;
}>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        /** タブ全体の名前。読み上げに使う */
        label: string;
        /** 並べるタブ。id はこの中で重ならない値にする */
        tabs: Item[];
        /** タブの位置 */
        position?: "top" | "bottom" | "left" | "right";
        /**
         * タブの間を移るキー。arrowは管理画面などのアプリ、tabは読みもののページに向く。
         * tabでは、切り替えたあとパネルの見出しにフォーカスが移る
         */
        keys?: "arrow" | "tab";
        /** keysがtabのとき、パネルに入る見出しの段階。見出しは読み上げだけに使う */
        headingLevel?: 2 | 3 | 4 | 5 | 6;
        /** keysがarrowのとき、manualでは、矢印キーで移ったあとEnterかスペースで切り替える */
        activation?: "auto" | "manual";
    } & {
        /** 選んでいるタブの id。書かなければ最初のタブ */
        selected?: string;
    } & {
        onChange?: ((id: string) => any) | undefined;
        "onUpdate:selected"?: ((value: string | undefined) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        /** パネルの中身。タブごとに呼ばれる */
        panel?(props: {
            tab: Item;
        }): unknown;
    };
    emit: ((evt: "change", id: string) => void) & ((event: "update:selected", value: string | undefined) => void);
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
