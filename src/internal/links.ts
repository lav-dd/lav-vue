/**
 * 同じタブで移動するクリックなら、そのリンクを返す。
 * RouterLinkは移動するときに preventDefault を呼ぶので、defaultPrevented は見ない
 */
export function findLeavingLink(event: MouseEvent) {
  if (event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
  if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download")) return null;
  return link.target === "" || link.target === "_self" ? link : null;
}
