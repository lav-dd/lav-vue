/**
 * 同じタブで移動するクリックなら、そのリンクを返す。
 * RouterLinkは移動するときに preventDefault を呼ぶので、defaultPrevented は見ない
 */
export declare function findLeavingLink(event: MouseEvent): HTMLAnchorElement | null;
