/*
  GitHub Actions'da ishga tushadi (.github/workflows/pages.yml):
  js/data.js dagi har bir video uchun anime/<id>/index.html (yoki multfilm/, kino/) sahifasini,
  shuningdek sitemap.xml va robots.txt ni yasaydi.
  Qo'lda o'zgartirish shart emas — data.js yoki index.html o'zgarsa, o'zi yangilanadi.
*/
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import vm from "node:vm";
import { animePage, pagePath, sitemap, robots } from "./pages-lib.mjs";

function evalWindow(path) {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(path, "utf8"), sandbox, { timeout: 2000 });
  return sandbox.window;
}

const movies = evalWindow("js/data.js").MOVIES || [];
const ru = evalWindow("js/data-ru.js").MOVIES_RU || {};
const index = readFileSync("index.html", "utf8");
if (!index.includes("<!-- seo:start")) throw new Error("index.html da <!-- seo:start --> belgisi topilmadi");

// Eski sahifalarni o'chirib, qaytadan yasaymiz (o'chirilgan videolar sahifasi qolib ketmasin)
for (const dir of ["anime", "multfilm", "kino"]) rmSync(dir, { recursive: true, force: true });

for (const m of movies) {
  const dir = pagePath(m);
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "index.html", animePage(index, m, ru[m.id]));
}
writeFileSync("sitemap.xml", sitemap(movies));
writeFileSync("robots.txt", robots());
console.log(`Tayyor: ${movies.length} ta sahifa, sitemap.xml, robots.txt`);
