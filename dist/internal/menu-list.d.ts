import type { InjectionKey } from "vue";
interface MenuListContext {
    readonly variant: "standard" | "box";
    readonly size: "regular" | "small";
    /** 何段目の子メニューか */
    readonly depth: number;
}
export declare const menuListKey: InjectionKey<MenuListContext>;
export {};
