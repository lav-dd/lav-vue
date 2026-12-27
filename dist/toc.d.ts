export interface TocItem {
    label: string;
    /** 見出しへのリンク。#id の形で書く */
    href: string;
    children?: TocItem[];
}
