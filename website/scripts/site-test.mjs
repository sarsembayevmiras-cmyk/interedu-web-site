// Derlenmiş sitenin kapsamlı testi (GÖREV 002). Çalıştırma:
//   node scripts/site-test.mjs dist          → yayın derlemesi (taslaklar OLMAMALI)
//   node scripts/site-test.mjs dist-drafts   → taslak önizleme derlemesi (taslaklar OLMALI)
// Denetlenenler: dahili bağlantılar ve sayfa içi çapalar (K15), dil ve dil eşleştirmesi (K06, K07),
// taslaklar (K13), SEO etiketleri ve başlık hiyerarşisi (K14), erişilebilirlik temelleri (K11), içerik ilişkileri (K12).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const outName = process.argv[2] ?? "dist";
const drafts = outName.includes("drafts");
const dist = fileURLToPath(new URL(`../${outName}/`, import.meta.url));
const failures = [];
let passed = 0;
const check = (ok, msg) => {
  if (ok) passed++;
  else {
    failures.push(msg);
    console.log(`FAIL ${msg}`);
  }
};
const group = (title, fn) => {
  const before = failures.length;
  const p0 = passed;
  fn();
  console.log(`${failures.length === before ? "OK  " : "FAIL"} ${title} (${passed - p0} denetim)`);
};

if (!existsSync(dist)) {
  console.log(`FAIL ${outName}/ yok. Önce derleyin.`);
  process.exit(1);
}
const files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(relative(dist, p).split(sep).join("/"));
  }
};
walk(dist);
const html = files.filter((f) => f.endsWith(".html"));
const read = (f) => readFileSync(join(dist, f), "utf8");
const pages = new Map(html.map((f) => [f, read(f)]));
const fileOf = (url) => {
  const p = url.replace(/^\//, "");
  if (p === "" || p.endsWith("/")) return `${p}index.html`;
  return p;
};
const attrs = (h, tag, attr) => [...h.matchAll(new RegExp(`<${tag}\\b[^>]*\\b${attr}="([^"]*)"`, "g"))].map((m) => m[1]);
// Ana sayfa yönlendirme sayfası (index.html) ve 404 dışındaki içerik sayfaları
const contentPages = html.filter((f) => /^(kk|ru)\//.test(f));

console.log(`${outName}/: ${html.length} HTML sayfası (${drafts ? "taslak önizleme" : "yayın"} derlemesi)\n`);

group("Beklenen sayfalar oluştu (2 ülke, 2 üniversite, 2 makale × 2 dil + listeler)", () => {
  for (const l of ["kk", "ru"]) {
    for (const p of ["", "turkey/", "china/", "universities/", "universities/sakarya/", "universities/blcu/", "articles/"]) {
      check(pages.has(`${l}/${p}index.html`), `/${l}/${p} yok`);
    }
  }
  for (const p of [
    "kk/articles/turkiyaga-tusu-qadamdary/",
    "ru/articles/postuplenie-v-turciyu-shagi/",
    "kk/articles/qytaidagy-til-bagdarlamalary/",
    "ru/articles/yazykovye-programmy-v-kitae/",
  ]) {
    check(pages.has(`${p}index.html`), `/${p} yok`);
  }
  check(pages.has("404.html"), "404.html yok");
});

group("Dahili bağlantılar ve kaynaklar kırık değil (href/src → dosya var)", () => {
  for (const [f, h] of pages) {
    for (const raw of [...attrs(h, "a", "href"), ...attrs(h, "link", "href"), ...attrs(h, "img", "src")]) {
      check(raw !== "", `${f}: boş href`);
      if (!raw.startsWith("/") || raw.startsWith("//")) continue;
      const [path, hash] = raw.split("#");
      const target = fileOf(path.split("?")[0]);
      check(files.includes(target), `${f}: kırık bağlantı ${raw}`);
      if (hash && pages.has(target)) check(pages.get(target).includes(`id="${hash}"`), `${f}: çapa yok ${raw}`);
    }
    for (const hash of attrs(h, "a", "href").filter((x) => x.startsWith("#"))) {
      check(h.includes(`id="${hash.slice(1)}"`), `${f}: sayfa içi çapa yok ${hash}`);
    }
    // Dahili bağlantılar sondaki "/" ile (trailingSlash: always) — yönlendirmesiz
    for (const raw of attrs(h, "a", "href").filter((x) => x.startsWith("/") && !x.includes(".") && !x.includes("#"))) {
      check(raw.endsWith("/"), `${f}: sonu / ile bitmeyen dahili bağlantı ${raw}`);
    }
  }
});

group("Dil: html lang adresteki dille aynı; arayüz metni o dilde", () => {
  for (const f of contentPages) {
    const l = f.slice(0, 2);
    const h = pages.get(f);
    check(h.includes(`<html lang="${l}"`), `${f}: lang="${l}" değil`);
    const nav = l === "kk" ? "Тілді таңдау" : "Выбор языка";
    check(h.includes(`aria-label="${nav}"`), `${f}: dil menüsü etiketi sayfa dilinde değil`);
    const other = l === "kk" ? "/ru/" : "/kk/";
    check(attrs(h, "a", "href").some((x) => x.startsWith(other)), `${f}: diğer dile bağlantı yok`);
  }
});

group("Dil eşleştirmesi: aynı içeriğin çevirisine gidilir", () => {
  const sw = (f) => {
    const h = pages.get(f) ?? "";
    const nav = /<nav class="lang-switch"[\s\S]*?<\/nav>/.exec(h)?.[0] ?? "";
    return Object.fromEntries([...nav.matchAll(/href="([^"]+)"[^>]*hreflang="(\w+)"/g)].map((m) => [m[2], m[1]]));
  };
  const pairs = [
    ["kk/articles/turkiyaga-tusu-qadamdary/index.html", "ru", "/ru/articles/postuplenie-v-turciyu-shagi/"],
    ["ru/articles/postuplenie-v-turciyu-shagi/index.html", "kk", "/kk/articles/turkiyaga-tusu-qadamdary/"],
    ["kk/articles/qytaidagy-til-bagdarlamalary/index.html", "ru", "/ru/articles/yazykovye-programmy-v-kitae/"],
    ["kk/universities/sakarya/index.html", "ru", "/ru/universities/sakarya/"],
    ["ru/china/index.html", "kk", "/kk/china/"],
    ["kk/index.html", "ru", "/ru/"],
  ];
  for (const [f, l, href] of pairs) check(sw(f)[l] === href, `${f}: ${l} bağlantısı ${sw(f)[l]} (beklenen ${href})`);
  for (const f of contentPages) {
    const s = sw(f);
    check(s.kk && s.ru, `${f}: dil geçişinde iki dil yok`);
  }
});

group("SEO: title, description, tek h1, başlık sırası, noindex; domain yokken canonical/hreflang/sitemap yok", () => {
  for (const [f, h] of pages) {
    if (f === "index.html") continue; // yönlendirme sayfası (smoke testte denetlenir)
    const title = /<title>([^<]*)<\/title>/.exec(h)?.[1] ?? "";
    check(title.includes("Inter Edu") && title.length > 10, `${f}: başlık eksik`);
    const desc = /<meta name="description" content="([^"]*)"/.exec(h)?.[1] ?? "";
    check(desc.trim().length > 20, `${f}: description eksik`);
    check(h.includes('content="noindex, nofollow"'), `${f}: noindex yok`);
    check(h.includes('name="viewport"'), `${f}: viewport yok`);
    check(!/rel="canonical"|hreflang="[^"]+" href="http/.test(h), `${f}: domain yokken canonical/hreflang`);
    const levels = [...h.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    check(levels.filter((x) => x === 1).length === 1, `${f}: h1 sayısı ${levels.filter((x) => x === 1).length}`);
    check(levels[0] === 1, `${f}: ilk başlık h1 değil`);
    for (let i = 1; i < levels.length; i++) {
      check(levels[i] <= levels[i - 1] + 1, `${f}: başlık atlıyor h${levels[i - 1]} → h${levels[i]}`);
    }
  }
  check(!files.some((f) => /sitemap/i.test(f)), "domain yokken sitemap üretilmiş");
  check(read("robots.txt").includes("Disallow: /"), "robots.txt kapalı değil");
});

group("Erişilebilirlik temelleri: atlama bağlantısı, görsellerde alt, konum yolu, odak stili", () => {
  for (const f of contentPages) {
    const h = pages.get(f);
    check(h.includes('href="#main"') && h.includes('id="main"'), `${f}: içeriğe atlama bağlantısı yok`);
    for (const img of h.match(/<img\b[^>]*>/g) ?? []) check(/\balt="[^"]+"/.test(img), `${f}: alt metni olmayan görsel`);
    const isHome = /^(kk|ru)\/index\.html$/.test(f);
    check(isHome || /class="breadcrumbs"/.test(h), `${f}: konum yolu (breadcrumbs) yok`);
  }
  const css = files.filter((f) => f.endsWith(".css")).map(read).join("\n");
  check(css.includes(":focus-visible"), "CSS'te görünür odak stili yok");
});

group("İçerik ilişkileri ve kaynaklar görünür; bilinmeyen ücret uydurulmuyor", () => {
  const uni = pages.get("kk/universities/sakarya/index.html") ?? "";
  check(uni.includes('href="/kk/turkey/"'), "üniversite → ülke bağlantısı yok");
  check(uni.includes("Халықаралық қатынастар"), "üniversite sayfasında programı yok");
  check(uni.includes("Нақтыланады"), "bilinmeyen ücret için 'Нақтыланады' yazmıyor");
  check(uni.includes('href="/kk/articles/turkiyaga-tusu-qadamdary/"'), "üniversite → ilgili makale yok");
  const country = pages.get("ru/china/index.html") ?? "";
  check(country.includes('href="/ru/universities/blcu/"'), "ülke → üniversite bağlantısı yok");
  check(country.includes('href="/ru/articles/yazykovye-programmy-v-kitae/"'), "ülke → makale bağlantısı yok");
  for (const f of contentPages.filter((x) => /(turkey|china|universities\/[^/]+|articles\/[^/]+)\/index\.html$/.test(x))) {
    check(/<h[2-4][^>]*>(Дереккөздер|Источники)<\/h[2-4]>/.test(pages.get(f)), `${f}: kaynaklar bölümü yok`);
  }
});

const draftUrl = "kk/articles/qujattar-tizimi/index.html";
const draftText = ["Жоба — жарияланбаған", "Черновик — не опубликовано"];
if (drafts) {
  group("Taslak önizleme: taslak görünür, işaretli; çevirisi yoksa dil geçişi listeye gider", () => {
    const h = pages.get(draftUrl) ?? "";
    check(h.length > 0, "taslak makale sayfası yok");
    check(h.includes("draft-notice"), "taslak sayfasında uyarı yok");
    check(/href="\/ru\/articles\/"[^>]*hreflang="ru"/.test(h), "çevirisi olmayan taslakta ru bağlantısı listeye gitmiyor");
    check((pages.get("kk/articles/index.html") ?? "").includes(draftText[0]), "listede taslak işareti yok");
  });
} else {
  group("Yayın derlemesinde taslak yok (sayfa, bağlantı, metin)", () => {
    check(!pages.has(draftUrl), "taslak makale yayın çıktısında");
    for (const [f, h] of pages) {
      check(!h.includes("qujattar-tizimi"), `${f}: taslağa bağlantı`);
      check(!draftText.some((x) => h.includes(x)) && !h.includes("draft-notice"), `${f}: taslak işareti`);
    }
  });
}

group("İstemci JavaScript'i ve gizli bilgi yok", () => {
  check(!files.some((f) => f.endsWith(".js")), "JS dosyası üretilmiş");
  for (const [f, h] of pages) check(!/<script\b(?![^>]*type="application\/ld\+json")/.test(h), `${f}: <script> var`);
  const text = files.filter((f) => /\.(html|css|txt|svg)$/.test(f)).map(read).join("\n");
  check(!/PUBLIC_SITE_BRIDGE_KEY|api[_-]?key|secret/i.test(text), "çıktıda gizli bilgi adı");
});

console.log(
  failures.length ? `\n${failures.length} denetim başarısız (${passed} geçti).` : `\nTüm denetimler geçti (${passed} denetim).`,
);
process.exit(failures.length ? 1 : 0);
