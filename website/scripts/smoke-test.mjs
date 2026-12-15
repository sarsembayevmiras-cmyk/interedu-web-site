// Derlenmiş sitenin (dist/) temel duman testi. Çalıştırma: npm run smoke (önce npm run build).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const failures = [];
const check = (ok, msg) => {
  console.log(`${ok ? "OK  " : "FAIL"} ${msg}`);
  if (!ok) failures.push(msg);
};
const read = (p) => (existsSync(join(dist, p)) ? readFileSync(join(dist, p), "utf8") : "");

const pages = {
  kk: { file: "kk/index.html", other: "ru", text: "Түркия мен Қытайда оқу", nav: "Тілді таңдау" },
  ru: { file: "ru/index.html", other: "kk", text: "обучении в Турции и Китае", nav: "Выбор языка" },
};

for (const [lang, p] of Object.entries(pages)) {
  const html = read(p.file);
  check(html.length > 0, `${p.file} oluştu`);
  check(html.includes(`<html lang="${lang}"`), `${p.file}: lang="${lang}"`);
  check(/<title>Inter Edu[^<]*<\/title>/.test(html), `${p.file}: başlıkta "Inter Edu"`);
  check(html.includes('name="description"'), `${p.file}: meta description var`);
  check(html.includes("noindex"), `${p.file}: yayından önce noindex`);
  check(html.includes(`href="/${p.other}/"`), `${p.file}: diğer dile bağlantı (/${p.other}/)`);
  check(html.includes(p.text), `${p.file}: dile uygun metin`);
  check(html.includes(`aria-label="${p.nav}"`), `${p.file}: dil menüsü etiketi sayfa dilinde`);
}

const root = read("index.html");
check(/\/kk\//.test(root), "index.html varsayılan dile (/kk/) yönlendiriyor");
check(read("robots.txt").includes("Disallow: /"), "robots.txt yayından önce kapalı");

// Derleme çıktısında gizli bilgi veya istemci JS'i olmamalı (iskelet tamamen statik).
const all = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else all.push(p);
  }
};
if (existsSync(dist)) walk(dist);
const text = all.filter((f) => /\.(html|js|css|txt|svg)$/.test(f)).map((f) => readFileSync(f, "utf8")).join("\n");
check(!/PUBLIC_SITE_BRIDGE_KEY|api[_-]?key|secret/i.test(text), "çıktıda gizli bilgi adı yok");
// GÖREV 004, karar 1: istemci JavaScript'i yalnız katalog sayfalarında (/{dil}/universities/) olabilir.
const rel = (f) => f.slice(dist.length).split("\\").join("/");
const isCatalog = (f) => /^(kk|ru)\/universities\/index\.html$/.test(rel(f));
const scriptsIn = (h) => (h.match(/<script\b(?![^>]*type="application\/(ld\+)?json")[^>]*>/g) ?? []);
const jsFiles = all.filter((f) => f.endsWith(".js")).map((f) => rel(f));
const htmlFiles = all.filter((f) => f.endsWith(".html"));
const outside = htmlFiles.filter((f) => !isCatalog(f)).filter((f) => {
  const h = readFileSync(f, "utf8");
  return scriptsIn(h).length > 0 || jsFiles.some((j) => h.includes(`/${j}`));
});
check(outside.length === 0, `istemci JavaScript'i yalnız katalog sayfasında${outside.length ? ` (dışarıda: ${outside.map(rel).join(", ")})` : ""}`);

console.log(failures.length ? `\n${failures.length} kontrol başarısız.` : "\nTüm kontroller geçti.");
process.exit(failures.length ? 1 : 0);
