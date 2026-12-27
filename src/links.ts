import { findLeavingLink } from "./internal/links";

/** Vue Routerのうち、ここで使うもの */
export interface LinkRouter {
  options: { history: { base: string } };
  resolve(to: string): { matched: readonly unknown[] };
  push(to: string): Promise<unknown>;
}

/**
 * ふつうのリンク（a要素）を押したときも、ページを読み直さずにVue Routerで移動する。
 * lav-vueのコンポーネントは RouterLink ではなくa要素を出すので、アプリの始めに1回呼ぶ。
 * 戻り値の関数を呼ぶと、やめる
 */
export function interceptLinks(router: LinkRouter) {
  const handleClick = (event: MouseEvent) => {
    if (event.defaultPrevented) return;
    const link = findLeavingLink(event);
    if (!link || link.origin !== location.origin) return;
    const { pathname, search, hash } = link;
    // ページの中の見出しへのリンクは、ブラウザに任せる
    if (hash && pathname === location.pathname && search === location.search) return;

    const { base } = router.options.history;
    if (!`${pathname}/`.startsWith(`${base}/`)) return;
    const to = (pathname.slice(base.length) || "/") + search + hash;
    if (!router.resolve(to).matched.length) return;
    event.preventDefault();
    router.push(to);
  };
  document.addEventListener("click", handleClick);
  return () => document.removeEventListener("click", handleClick);
}
