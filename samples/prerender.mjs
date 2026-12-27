// 見本のページをサーバー側で描いて、HTMLのファイルにする。
// Nuxtのように、サーバーで作ったHTMLにあとからVueがつながる使い方を確かめるため
import { readFile, writeFile } from "node:fs/promises";
import { paths, render } from "../build/server/entry-server.js";

const out = new URL("../build/client/", import.meta.url);
const html = await readFile(new URL("index.html", out), "utf8");

for (const path of paths) {
  const name = path === "/" ? "index" : path.slice(1);
  const body = await render(path);
  // 置き換える文字を関数で渡し、中身の $ を記号として読ませない
  await writeFile(new URL(`${name}.html`, out), html.replace("<!--app-->", () => body));
}
