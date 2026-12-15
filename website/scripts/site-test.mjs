// Derlenmiş sitenin kapsamlı testi (GÖREV 002). Çalıştırma:
//   node scripts/site-test.mjs dist          → yayın derlemesi: yalnız "published" içerik OLMALI
//   node scripts/site-test.mjs dist-drafts   → taslak önizleme: taslaklar dahil TÜM içerik OLMALI
//   node scripts/site-test.mjs dist-fixtures → sentetik test derlemesi (GÖREV 004, karar 4): beklentiler
//                                             tests/fixtures/content/ klasöründen; yayın kuralları geçerli
// Beklentiler elle yazılmaz; src/content/ altındaki içerik dosyalarından (durum, slug, başlık) okunur.
// Denetlenenler: yayınlanmamış içeriğin sızmaması (K12, K13), dahili bağlantılar ve çapalar (K15),
// dil ve dil eşleştirmesi (K06, K07), SEO ve başlık hiyerarşisi (K14), erişilebilirlik temelleri (K11),
// içerik ilişkileri (K12), istemci JS'i ve gizli bilgi (K18).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const outName = process.argv[2] ?? "dist";
const drafts = outName.includes("drafts");
const fixtures = outName.includes("fixtures");
const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, outName);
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
const listFiles = (base) => {
  const out = [];
  const walk = (d) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) walk(p);
      else out.push(relative(base, p).split(sep).join("/"));
    }
  };
  walk(base);
  return out;
};
const files = listFiles(dist);
const html = files.filter((f) => f.endsWith(".html"));
const read = (f) => readFileSync(join(dist, f), "utf8");
const pages = new Map(html.map((f) => [f, read(f)]));
const fileOf = (url) => {
  const p = url.replace(/^\//, "");
  return p === "" || p.endsWith("/") ? `${p}index.html` : p;
};
const attrs = (h, tag, attr) => [...h.matchAll(new RegExp(`<${tag}\\b[^>]*\\b${attr}="([^"]*)"`, "g"))].map((m) => m[1]);
const contentPages = html.filter((f) => /^(kk|ru)\//.test(f));
const isCatalogPage = (f) => /^(kk|ru)\/universities\/index\.html$/.test(f);
const LANGS = ["kk", "ru"];

// ---- Kaynak içerik (beklentiler buradan) ----
const contentDir = join(root, fixtures ? "tests/fixtures/content" : "src/content");
const json = (dir) =>
  readdirSync(join(contentDir, dir))
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ id: f.replace(/\.json$/, ""), ...JSON.parse(readFileSync(join(contentDir, dir, f), "utf8")) }));
const frontmatter = (text) => {
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? "";
  const get = (k) => /^(?:"|')?(.*?)(?:"|')?$/.exec((new RegExp(`^${k}:\\s*(.*)$`, "m").exec(fm)?.[1] ?? "").trim())[1];
  return { slug: get("slug"), title: get("title"), status: get("status"), lang: get("lang"), translationKey: get("translationKey") };
};
const src = {
  countries: json("countries"),
  universities: json("universities"),
  programs: json("programs"),
  sections: existsSync(join(contentDir, "sections")) ? json("sections") : [],
  articles: LANGS.flatMap((l) =>
    (existsSync(join(contentDir, "articles", l)) ? readdirSync(join(contentDir, "articles", l)) : [])
      .filter((f) => f.endsWith(".md"))
      .map((f) => ({ id: `${l}/${f.replace(/\.md$/, "")}`, ...frontmatter(readFileSync(join(contentDir, "articles", l, f), "utf8")) })),
  ),
};
const shown = (e) => drafts || e.status === "published";
const countryUrls = (c) => LANGS.map((l) => `${l}/${c.slug}/index.html`);
const uniUrls = (u) => LANGS.map((l) => `${l}/universities/${u.slug}/index.html`);
// GÖREV 004: program sayfası /{dil}/universities/{üniversite}/{program}/ — program ve üniversitesi görünürse.
const uniOf = (p) => src.universities.find((u) => u.id === p.university);
const programShown = (p) => shown(p) && Boolean(uniOf(p)) && shown(uniOf(p));
const programPath = (l, p) => `/${l}/universities/${uniOf(p)?.slug}/${p.slug}/`;
const programUrls = (p) => LANGS.map((l) => `${programPath(l, p).slice(1)}index.html`);
const articleUrl = (a) => `${a.lang}/articles/${a.slug}/index.html`;
const count = (list) => `${list.filter(shown).length}/${list.length}`;

console.log(
  `${outName}/: ${html.length} HTML sayfası (${fixtures ? "sentetik test" : drafts ? "taslak önizleme" : "yayın"} derlemesi). ` +
    `Görünmesi gereken içerik: ülke ${count(src.countries)}, üniversite ${count(src.universities)}, ` +
    `program ${count(src.programs)}, makale ${count(src.articles)}, ana sayfa bölümü ${count(src.sections)}\n`,
);

group("Sabit sayfalar var (ana sayfa, listeler, 404, kök yönlendirme)", () => {
  for (const l of LANGS) for (const p of ["", "universities/", "articles/"]) check(pages.has(`${l}/${p}index.html`), `/${l}/${p} yok`);
  check(pages.has("404.html"), "404.html yok");
  check(pages.has("index.html"), "index.html yok");
});

group("Görünmesi gereken her içeriğin sayfası var; görünmemesi gerekenin YOK", () => {
  for (const c of src.countries) for (const u of countryUrls(c)) check(pages.has(u) === shown(c), `${u}: ${c.status}`);
  for (const x of src.universities) for (const u of uniUrls(x)) check(pages.has(u) === shown(x), `${u}: ${x.status}`);
  for (const a of src.articles) check(pages.has(articleUrl(a)) === shown(a), `${articleUrl(a)}: ${a.status}`);
  for (const p of src.programs) for (const u of programUrls(p)) check(pages.has(u) === programShown(p), `${u}: ${p.status}`);
  const expected =
    3 * LANGS.length + 2 + // ana sayfa + 2 liste, 404, kök
    2 * src.countries.filter(shown).length +
    2 * src.universities.filter(shown).length +
    2 * src.programs.filter(programShown).length +
    src.articles.filter(shown).length;
  check(html.length === expected, `HTML sayısı ${html.length}, beklenen ${expected} (beklenmeyen sayfa var/yok)`);
});

group("Yayınlanmamış içerik hiçbir sayfada geçmiyor (adres, başlık, ad, program)", () => {
  const all = [...pages.values()].join("\n");
  // Metin, etiket içeriği ya da öznitelik değeri olarak TAM geçiyorsa sızmıştır
  // (ör. sabit slogan "Түркия мен Қытайда оқу" ülke başlığı "Қытайда оқу"yu içerir ama sızıntı değildir).
  const has = (s) => all.includes(`>${s}<`) || all.includes(`"${s}"`) || all.includes(`>${s} `);
  const hidden = (list) => list.filter((e) => !shown(e));
  for (const c of hidden(src.countries)) {
    check(!all.includes(`/${c.slug}/"`), `ülke adresi sızmış: /${c.slug}/`);
    for (const l of LANGS) check(!has(c.title[l]), `ülke başlığı sızmış: ${c.title[l]}`);
  }
  for (const u of hidden(src.universities)) {
    check(!all.includes(`/universities/${u.slug}/`), `üniversite adresi sızmış: ${u.slug}`);
    check(!has(u.name), `üniversite adı sızmış: ${u.name}`);
  }
  for (const p of src.programs.filter((x) => !programShown(x))) {
    for (const l of LANGS) check(!has(p.field[l]), `program sızmış: ${p.field[l]}`);
    check(!all.includes(`/universities/${uniOf(p)?.slug}/${p.slug}/`), `program adresi sızmış: ${uniOf(p)?.slug}/${p.slug}`);
  }
  for (const s of hidden(src.sections)) {
    for (const l of LANGS) {
      check(!has(s.title[l]), `bölüm başlığı sızmış (${s.id}): ${s.title[l]}`);
      if (s.intro) check(!has(s.intro[l]), `bölüm girişi sızmış (${s.id})`);
      for (const i of s.items ?? []) check(!has(i.title[l]) && !has(i.text[l]), `bölüm öğesi sızmış (${s.id}): ${i.title[l]}`);
    }
  }
  if (!drafts) check(!all.includes("Мәтін жобасы") && !all.includes("Черновик текста"), "yayın çıktısında onaysız metin işareti var");
  for (const a of hidden(src.articles)) {
    check(!all.includes(`/articles/${a.slug}/`), `makale adresi sızmış: ${a.slug}`);
    check(!has(a.title), `makale başlığı sızmış: ${a.title}`);
  }
  if (!drafts) {
    check(!all.includes("draft-notice") && !all.includes("Жоба — жарияланбаған") && !all.includes("Черновик — не опубликовано"), "yayın çıktısında taslak işareti var");
  }
});

group("Boş koleksiyonda liste sayfası açıklama gösteriyor (boş/bozuk sayfa yok)", () => {
  const msg = { kk: "әзірленуде", ru: "готовится" };
  const art = { kk: "дайындалуда", ru: "готовятся" };
  for (const l of LANGS) {
    const uni = pages.get(`${l}/universities/index.html`) ?? "";
    const hasUni = src.universities.some(shown);
    check(hasUni ? /class="card"/.test(uni) : uni.includes(msg[l]) && !/<ul class="grid"/.test(uni), `/${l}/universities/ boş durum`);
    const arts = pages.get(`${l}/articles/index.html`) ?? "";
    const hasArt = src.articles.some((a) => shown(a) && a.lang === l);
    check(hasArt ? /class="card"/.test(arts) : arts.includes(art[l]) && !/<ul class="grid"/.test(arts), `/${l}/articles/ boş durum`);
  }
});

group("Taslak sayfalar (yalnız önizlemede) uyarı taşıyor", () => {
  const draftPages = [
    ...src.countries.filter((c) => c.status === "draft" && shown(c)).flatMap(countryUrls),
    ...src.universities.filter((u) => u.status === "draft" && shown(u)).flatMap(uniUrls),
    ...src.programs.filter((p) => programShown(p) && (p.status === "draft" || uniOf(p).status === "draft")).flatMap(programUrls),
    ...src.articles.filter((a) => a.status === "draft" && shown(a)).map(articleUrl),
  ];
  for (const u of draftPages) check((pages.get(u) ?? "").includes("draft-notice"), `${u}: taslak uyarısı yok`);
  if (!drafts) check(draftPages.length === 0, "yayın derlemesinde taslak sayfa");
});

const sec = (id) => src.sections.find((s) => s.id === id);
const shownSec = (id) => (sec(id) && shown(sec(id)) ? sec(id) : undefined);
const between = (h, id) => {
  // <section id="x" ...> … ilgili </section> (iç içe section yok)
  const m = new RegExp(`<section[^>]*\\bid="${id}"[\\s\\S]*?</section>`).exec(h);
  return m?.[0] ?? "";
};

group("Ana sayfa: bölümler içeriğe göre görünür/gizli; başlık hiyerarşisi ve içerik doğru", () => {
  for (const l of LANGS) {
    const h = pages.get(`${l}/index.html`) ?? "";
    const hero = shownSec("hero");
    const h1 = /<h1[^>]*>([^<]*)<\/h1>/.exec(h)?.[1];
    check(h1 === (hero ? hero.title[l] : "Inter Edu"), `/${l}/: h1 "${h1}"`);
    for (const id of ["services", "why", "process", "faq", "stories"]) {
      const s = shownSec(id);
      const block = between(h, id);
      const want = Boolean(s && (s.items ?? []).length);
      check(Boolean(block) === want, `/${l}/: #${id} bölümü ${want ? "yok" : "olmamalı"}`);
      if (want) {
        check(block.includes(`>${s.title[l]}</h2>`), `/${l}/ #${id}: başlık`);
        for (const i of s.items) check(block.includes(i.title[l]) && block.includes(i.text[l]), `/${l}/ #${id}: öğe ${i.title[l]}`);
        check(block.includes("Мәтін жобасы") || block.includes("Черновик текста") ? s.status === "draft" : s.status === "published", `/${l}/ #${id}: taslak işareti durumla uyuşmuyor`);
        // Olgusal bölüm: kaynakları bölüm içinde listelenir (GÖREV 003 düzeltmesi, madde 6).
        if (s.claims === "factual") {
          check((s.sources ?? []).length > 0, `/${l}/ #${id}: olgusal bölümün kaynağı yok`);
          for (const r of s.sources ?? []) check(block.includes(`href="${r.url}"`), `/${l}/ #${id}: kaynak bağlantısı ${r.url}`);
        }
      }
    }
    if (shownSec("process")) check((between(h, "process").match(/<li class="steps__item"/g) ?? []).length === sec("process").items.length, `/${l}/: süreç adım sayısı`);
    if (shownSec("faq")) check((between(h, "faq").match(/<details/g) ?? []).length === sec("faq").items.length, `/${l}/: SSS soru sayısı`);
    const countries = src.countries.filter(shown);
    check(Boolean(between(h, "directions")) === countries.length > 0, `/${l}/: yön bölümü`);
    for (const c of countries) check(between(h, "directions").includes(`href="/${l}/${c.slug}/"`), `/${l}/: yön kartı ${c.slug}`);
    const featured = src.universities.filter((u) => shown(u) && u.featured);
    check(Boolean(between(h, "featured")) === featured.length > 0, `/${l}/: öne çıkan üniversiteler bölümü`);
    for (const u of featured) check(between(h, "featured").includes(`href="/${l}/universities/${u.slug}/"`), `/${l}/: öne çıkan ${u.slug}`);
    const arts = src.articles.filter((a) => shown(a) && a.lang === l);
    check(Boolean(between(h, "latest-articles")) === arts.length > 0, `/${l}/: son makaleler bölümü`);
  }
});

group("Ülke sayfaları: bölümler, süreç, SSS, burs/maliyet (doğrulanmamışsa 'hazırlanıyor')", () => {
  const pending = { kk: "Тексерілген ақпарат дайындалуда", ru: "Проверенная информация готовится" };
  for (const c of src.countries.filter(shown)) {
    for (const l of LANGS) {
      const f = `${l}/${c.slug}/index.html`;
      const h = pages.get(f) ?? "";
      for (const id of ["system", "admission", "funding"]) check(Boolean(between(h, id)), `${f}: #${id} yok`);
      check(Boolean(between(h, "process")) === (c.process ?? []).length > 0, `${f}: süreç bölümü`);
      check((between(h, "process").match(/<li class="steps__item"/g) ?? []).length === (c.process ?? []).length, `${f}: süreç adım sayısı`);
      for (const s of c.process ?? []) check(between(h, "process").includes(s.title[l]), `${f}: adım ${s.title[l]}`);
      check((between(h, "faq").match(/<details/g) ?? []).length === (c.faq ?? []).length, `${f}: SSS sayısı`);
      for (const q of c.faq ?? []) check(between(h, "faq").includes(q.title[l]) && between(h, "faq").includes(q.text[l]), `${f}: SSS ${q.title[l]}`);
      const fund = between(h, "funding");
      check(c.scholarships ? fund.includes(c.scholarships[l]) : fund.includes(pending[l]), `${f}: burs bölümü`);
      check(c.costs ? fund.includes(c.costs[l]) : fund.split(pending[l]).length - 1 >= (c.scholarships ? 1 : 2), `${f}: maliyet bölümü`);
      check(/<nav class="toc"/.test(h), `${f}: sayfa içi gezinme yok`);
      const unis = src.universities.filter((u) => shown(u) && u.country === c.id);
      for (const u of unis) check(between(h, "universities").includes(`href="/${l}/universities/${u.slug}/"`), `${f}: üniversite ${u.slug}`);
    }
  }
});

group("CTA: form/veri toplama yok, çalışmayan bağlantı yok, durum açıkça yazılı", () => {
  const cta = shownSec("cta");
  const ctaPages = ["kk/index.html", "ru/index.html", ...src.countries.filter(shown).flatMap(countryUrls)];
  for (const f of ctaPages) {
    const block = between(pages.get(f) ?? "", "apply");
    check(Boolean(block) === Boolean(cta), `${f}: CTA ${cta ? "yok" : "olmamalı"}`);
    if (!cta) continue;
    const l = f.slice(0, 2);
    check(block.includes(`>${cta.title[l]}</h2>`), `${f}: CTA başlığı`);
    check(block.includes("data-cta-status"), `${f}: form durumu yazılı değil`);
    const links = attrs(block, "a", "href");
    check(links.length >= 1 && links.every((x) => x.startsWith(`/${l}/`)), `${f}: CTA bağlantıları ${links.join(",")}`);
  }
  for (const [f, h] of pages) {
    // GÖREV 004: yalnız katalog sayfasında arama/filtre formu olabilir (veri göndermez, kişisel veri istemez).
    if (isCatalogPage(f)) {
      const forms = h.match(/<form\b[^>]*>/g) ?? [];
      check(forms.length <= 1 && forms.every((x) => /role="search"/.test(x) && !/\b(action|method)=/.test(x)), `${f}: filtre formu yalnız arama formu olmalı (action/method yok)`);
      const types = [...h.matchAll(/<input\b[^>]*\btype="([^"]*)"/g)].map((m) => m[1]);
      check((h.match(/<input\b/g) ?? []).length === types.length && types.every((x) => x === "search" || x === "number"), `${f}: izin verilmeyen girdi türü (${types.join(",")})`);
      check(!/<textarea\b|type="submit"|type="(email|tel|password|hidden|file)"|autocomplete="(name|tel|email)/.test(h), `${f}: kişisel veri alanı/gönderme düğmesi`);
    } else {
      check(!/<form\b|<input\b|<select\b|<textarea\b|type="submit"/.test(h), `${f}: form/girdi alanı var`);
    }
    check(!/href="(#|javascript:[^"]*)"/.test(h), `${f}: çalışmayan bağlantı (href="#" / javascript:)`);
    check(!/(жіберілді|отправлена|успешно)/i.test(h), `${f}: sahte başarı mesajı`);
  }
});

group("Dahili bağlantılar ve kaynaklar kırık değil (href/src → dosya var, çapalar var)", () => {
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
    for (const raw of attrs(h, "a", "href").filter((x) => x.startsWith("/") && !x.includes(".") && !x.includes("#"))) {
      check(raw.endsWith("/"), `${f}: sonu / ile bitmeyen dahili bağlantı ${raw}`);
    }
  }
});

// ---- GÖREV 004: katalog, üniversite ve program sayfaları ----
const catalogJson = (h) => {
  const m = /<script type="application\/json" id="catalog-data">([\s\S]*?)<\/script>/.exec(h);
  return m ? m[1] : null;
};
group("Katalog: kart listesi JS'siz çalışır; filtre verisi yalnız görünür kayıtlar; formda etiketler", () => {
  for (const l of LANGS) {
    const f = `${l}/universities/index.html`;
    const h = pages.get(f) ?? "";
    const unis = src.universities.filter(shown);
    const raw = catalogJson(h);
    if (unis.length === 0) {
      check(raw === null && !/<form\b/.test(h) && !/<script\b/.test(h), `${f}: boş katalogda filtre/betik olmamalı`);
      continue;
    }
    check(raw !== null && !raw.includes("</") && !raw.includes("<"), `${f}: katalog verisi güvenle gömülü değil`);
    let data = { universities: [] };
    try {
      data = JSON.parse(raw);
    } catch {
      check(false, `${f}: katalog verisi JSON değil`);
    }
    const slugs = data.universities.map((u) => u.slug).sort();
    check(JSON.stringify(slugs) === JSON.stringify(unis.map((u) => u.slug).sort()), `${f}: veri üniversiteleri ${slugs} ≠ görünür üniversiteler`);
    for (const u of unis) {
      const want = src.programs.filter((p) => p.university === u.id && programShown(p)).map((p) => p.slug).sort();
      const got = (data.universities.find((x) => x.slug === u.slug)?.programs ?? []).map((p) => p.slug).sort();
      check(JSON.stringify(got) === JSON.stringify(want), `${f}: ${u.slug} programları ${got} ≠ ${want}`);
      const card = new RegExp(`<li[^>]*data-uni="${u.slug}"[\\s\\S]*?</article>\\s*</li>`).exec(h)?.[0] ?? "";
      check(card.includes(`href="/${l}/universities/${u.slug}/"`), `${f}: ${u.slug} kartı/bağlantısı yok`);
      for (const p of src.programs.filter((x) => x.university === u.id && programShown(x))) {
        check(card.includes(`data-program="${p.slug}"`) && card.includes(`href="${programPath(l, p)}"`), `${f}: ${u.slug} kartında ${p.slug} bağlantısı yok`);
      }
      // Ücret kuralı: yalnız yıllık ücretler filtre verisine girer; bilinmeyen ücret 0 yazılmaz.
      for (const p of src.programs.filter((x) => x.university === u.id && programShown(x))) {
        const d = data.universities.find((x) => x.slug === u.slug)?.programs.find((x) => x.slug === p.slug);
        const annual = p.tuition && p.tuition.period === "year" && p.academicYear ? { amount: p.tuition.amount, currency: p.tuition.currency } : null;
        check(JSON.stringify(d?.annualFee ?? null) === JSON.stringify(annual), `${f}: ${u.slug}/${p.slug} ücret verisi ${JSON.stringify(d?.annualFee)}`);
        check(d?.scholarship === p.scholarship.status, `${f}: ${u.slug}/${p.slug} burs durumu`);
      }
    }
    check((h.match(/<li[^>]*data-uni=/g) ?? []).length === unis.length, `${f}: kart sayısı`);
    // Panel JS kapalıyken CSS ile gizli (display:none), betik açıkken "scripting" medya sorgusuyla görünür.
    const css = files.filter((x) => x.endsWith(".css")).map(read).join("\n") + (h.match(/<style>[\s\S]*?<\/style>/g) ?? []).join("\n");
    check(/class="catalog__filters[^"]*"[^>]*data-catalog-filters/.test(h) && /\.catalog__filters\[[^\]]+\]\{display:none\}|\.catalog__filters[^{]*\{display:none\}/.test(css.replace(/\s+/g, "")), `${f}: filtre paneli JS'siz gizli değil`);
    check(/@media\s*\(scripting:\s*enabled\)/.test(css), `${f}: betik açık medya sorgusu yok`);
    check(/<noscript>/.test(h), `${f}: JS kapalı için açıklama yok`);
    check(/role="status"[^>]*aria-live="polite"/.test(h), `${f}: erişilebilir sonuç sayısı yok`);
    for (const id of [...h.matchAll(/<(?:input|select)\b[^>]*\bid="([^"]+)"/g)].map((m) => m[1])) {
      check(h.includes(`<label for="${id}"`), `${f}: #${id} etiketsiz`);
    }
    check(/<script type="module" src="\/_astro\/[^"]+\.js"><\/script>|<script type="module">/.test(h), `${f}: katalog betiği yok`);
  }
});

group("Üniversite sayfaları: programlar kendi sayfasına bağlanır; başvuru koşulları; özet bilgiler", () => {
  for (const u of src.universities.filter(shown)) {
    for (const l of LANGS) {
      const f = `${l}/universities/${u.slug}/index.html`;
      const h = pages.get(f) ?? "";
      for (const p of src.programs.filter((x) => x.university === u.id && programShown(x))) {
        check(h.includes(`href="${programPath(l, p)}"`), `${f}: program bağlantısı ${p.slug}`);
      }
      const adm = /<h2 id="uni-admission"[^>]*>[\s\S]*?<\/section>/.exec(h)?.[0] ?? "";
      const c = src.countries.find((x) => x.id === u.country);
      check(u.admissionRequirements ? adm.includes(u.admissionRequirements[l]) : adm.includes(`href="/${l}/${c.slug}/#admission"`), `${f}: başvuru koşulları`);
      check(h.includes(`href="${u.website}"`), `${f}: resmî site bağlantısı`);
    }
  }
});

group("Program sayfaları: ad, üniversite, seviye, dil, ücret, burs, kaynak; dil geçişi aynı slug", () => {
  const unknown = { kk: "Нақтыланады", ru: "Уточняется" };
  const schName = { kk: { available: "Бар", unavailable: "Жоқ", unknown: "Нақтыланады" }, ru: { available: "Есть", unavailable: "Нет", unknown: "Уточняется" } };
  for (const p of src.programs.filter(programShown)) {
    const u = uniOf(p);
    for (const l of LANGS) {
      const f = `${programPath(l, p).slice(1)}index.html`;
      const h = pages.get(f) ?? "";
      check(new RegExp(`<h1[^>]*>${p.field[l].replace(/[()]/g, "\\$&")}</h1>`).test(h), `${f}: h1`);
      check(h.includes(`href="/${l}/universities/${u.slug}/"`), `${f}: üniversite bağlantısı`);
      check(h.includes(`href="${p.source.url}"`), `${f}: kaynak bağlantısı`);
      const facts = /<dl class="facts"[\s\S]*?<\/dl>/.exec(h)?.[0] ?? "";
      check(facts.includes(schName[l][p.scholarship.status]), `${f}: burs durumu`);
      // Ücret satırı: bilinmiyorsa "Нақтыланады" (uydurma yok); 0 ise "Тегін"; yoksa tutar ve para birimi.
      const tuitionLabel = { kk: "Оқу ақысы", ru: "Стоимость обучения" }[l];
      const fee = new RegExp(`<dt[^>]*>${tuitionLabel}</dt>\\s*<dd[^>]*>([\\s\\S]*?)</dd>`).exec(facts)?.[1] ?? "";
      const free = { kk: "Тегін", ru: "Бесплатно" }[l];
      if (!p.tuition) check(fee.trim() === unknown[l], `${f}: bilinmeyen ücret "${fee}"`);
      else if (p.tuition.amount === 0) check(fee.trim() === free, `${f}: ücretsiz eğitim "${fee}"`);
      else {
        const digits = fee.replace(/\D/g, "");
        check(digits.startsWith(String(p.tuition.amount)) && !fee.includes(unknown[l]), `${f}: ücret tutarı "${fee}"`);
        check(p.tuition.period === "year" ? !fee.includes('class="note"') : fee.includes('class="note"'), `${f}: yıllık olmayan ücret notu`);
      }
      if (p.academicYear) check(facts.includes(p.academicYear), `${f}: akademik yıl`);
      const s = switcher(f);
      for (const o of LANGS) check(s[o] === programPath(o, p), `${f}: ${o} dil bağlantısı ${s[o]}`);
      check(/class="breadcrumbs"[\s\S]*?href="\/[a-z]{2}\/universities\/[^"]+\/"/.test(h), `${f}: konum yolunda üniversite yok`);
    }
  }
});

// Aynı dil içinde benzersiz. kk ve ru sürümleri birbirinin çevirisidir (dil geçişiyle bağlı); "Магистратура" gibi
// iki dilde aynı yazılan adlarda başlıkları aynı olabilir.
group("SEO: sayfa başlıkları aynı dil içinde benzersiz (üniversite ve program dahil)", () => {
  const seen = new Map();
  for (const [f, h] of pages) {
    if (f === "index.html") continue;
    const key = `${f.slice(0, 2)}|${/<title>([^<]*)<\/title>/.exec(h)?.[1] ?? ""}`;
    check(!seen.has(key), `${f}: başlık ${seen.get(key)} ile aynı: ${key}`);
    seen.set(key, f);
  }
});

group("Sentetik test verisi (GÖREV 004, karar 4): yayın ve taslak önizlemede YOK", () => {
  const text = files.filter((f) => /\.(html|js|css|txt|svg|json|xml)$/.test(f)).map(read).join("\n");
  if (fixtures) {
    check(text.includes("FIXTURE"), "sentetik derlemede sentetik veri yok (pozitif kontrol)");
  } else {
    check(!text.includes("FIXTURE"), "sentetik veri (FIXTURE) sızmış");
    check(!/\/universities\/fixture-/.test(text) && !text.includes("example.com/fixture"), "sentetik adres sızmış");
  }
});

function switcher(f) {
  const nav = /<nav class="lang-switch"[\s\S]*?<\/nav>/.exec(pages.get(f) ?? "")?.[0] ?? "";
  return Object.fromEntries([...nav.matchAll(/href="([^"]+)"[^>]*hreflang="(\w+)"/g)].map((m) => [m[2], m[1]]));
}

group("Dil: html lang adresteki dille aynı; arayüz metni o dilde; dil geçişinde iki dil", () => {
  for (const f of contentPages) {
    const l = f.slice(0, 2);
    const h = pages.get(f);
    check(h.includes(`<html lang="${l}"`), `${f}: lang="${l}" değil`);
    check(h.includes(`aria-label="${l === "kk" ? "Тілді таңдау" : "Выбор языка"}"`), `${f}: dil menüsü etiketi sayfa dilinde değil`);
    const s = switcher(f);
    check(s.kk && s.ru, `${f}: dil geçişinde iki dil yok`);
  }
  check(switcher("kk/index.html").ru === "/ru/", "kk ana sayfa → /ru/");
  check(switcher("ru/universities/index.html").kk === "/kk/universities/", "ru üniversite listesi → /kk/universities/");
});

group("Dil eşleştirmesi: görünen her içerik diğer dildeki karşılığına (yoksa o dilin listesine) gider", () => {
  for (const c of src.countries.filter(shown)) {
    check(switcher(`kk/${c.slug}/index.html`).ru === `/ru/${c.slug}/`, `ülke ${c.id}: kk → ru`);
  }
  for (const u of src.universities.filter(shown)) {
    check(switcher(`ru/universities/${u.slug}/index.html`).kk === `/kk/universities/${u.slug}/`, `üniversite ${u.id}: ru → kk`);
  }
  for (const a of src.articles.filter(shown)) {
    for (const other of LANGS.filter((l) => l !== a.lang)) {
      const t = src.articles.find((x) => shown(x) && x.lang === other && x.translationKey === a.translationKey);
      const want = t ? `/${other}/articles/${t.slug}/` : `/${other}/articles/`;
      check(switcher(articleUrl(a))[other] === want, `makale ${a.id}: ${other} bağlantısı ${switcher(articleUrl(a))[other]} (beklenen ${want})`);
    }
  }
});

group("SEO: title, description, tek h1, başlık sırası, noindex; domain yokken canonical/hreflang/sitemap yok", () => {
  for (const [f, h] of pages) {
    if (f === "index.html") continue; // kök yönlendirme (smoke testte denetlenir)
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
    for (let i = 1; i < levels.length; i++) check(levels[i] <= levels[i - 1] + 1, `${f}: başlık atlıyor h${levels[i - 1]} → h${levels[i]}`);
  }
  check(!files.some((f) => /sitemap/i.test(f)), "domain yokken sitemap üretilmiş");
  check(read("robots.txt").includes("Disallow: /"), "robots.txt kapalı değil");
});

group("Erişilebilirlik temelleri: atlama bağlantısı, görsellerde alt, konum yolu, odak stili", () => {
  for (const f of contentPages) {
    const h = pages.get(f);
    check(h.includes('href="#main"') && h.includes('id="main"'), `${f}: içeriğe atlama bağlantısı yok`);
    for (const img of h.match(/<img\b[^>]*>/g) ?? []) check(/\balt="[^"]+"/.test(img), `${f}: alt metni olmayan görsel`);
    check(/^(kk|ru)\/index\.html$/.test(f) || /class="breadcrumbs"/.test(h), `${f}: konum yolu yok`);
  }
  const css = files.filter((f) => f.endsWith(".css")).map(read).join("\n");
  check(css.includes(":focus-visible"), "CSS'te görünür odak stili yok");
});

if (drafts) {
  group("İçerik ilişkileri ve kaynaklar görünür; bilinmeyen ücret uydurulmuyor (önizlemede)", () => {
    const uni = pages.get("kk/universities/sakarya/index.html") ?? "";
    check(uni.includes('href="/kk/turkey/"'), "üniversite → ülke bağlantısı yok");
    check(uni.includes("Халықаралық қатынастар"), "üniversite sayfasında programı yok");
    check(uni.includes("Нақтыланады"), "bilinmeyen ücret için 'Нақтыланады' yazmıyor");
    check(uni.includes('href="/kk/articles/turkiyaga-tusu-qadamdary/"'), "üniversite → ilgili makale yok");
    const country = pages.get("ru/china/index.html") ?? "";
    check(country.includes('href="/ru/universities/blcu/"'), "ülke → üniversite bağlantısı yok");
    check(country.includes('href="/ru/articles/yazykovye-programmy-v-kitae/"'), "ülke → makale bağlantısı yok");
    for (const f of contentPages.filter((x) => /(turkey|china|universities\/[^/]+|universities\/[^/]+\/[^/]+|articles\/[^/]+)\/index\.html$/.test(x))) {
      check(/<h[2-4][^>]*>(Дереккөздер|Источники)<\/h[2-4]>/.test(pages.get(f)), `${f}: kaynaklar bölümü yok`);
    }
    const kkOnly = src.articles.find((a) => a.lang === "kk" && !src.articles.some((x) => x.lang === "ru" && x.translationKey === a.translationKey));
    check(kkOnly && switcher(articleUrl(kkOnly)).ru === "/ru/articles/", "çevirisi olmayan makalede ru bağlantısı listeye gitmiyor");
  });
}

group("İstemci JavaScript'i yalnız katalogda ve içerik verisi taşımıyor; gizli bilgi yok", () => {
  // GÖREV 004, karar 1: yalnız katalog sayfasında küçük filtre betiği. Diğer sayfalarda <script> yok.
  const jsFiles = files.filter((f) => f.endsWith(".js"));
  for (const [f, h] of pages) {
    const scripts = h.match(/<script\b(?![^>]*type="application\/(ld\+)?json")[^>]*>/g) ?? [];
    if (isCatalogPage(f)) check(scripts.length <= 1, `${f}: birden çok betik`);
    else {
      check(scripts.length === 0, `${f}: <script> var`);
      check(!/<script type="application\/json"/.test(h), `${f}: katalog dışı sayfada veri bloğu`);
      for (const j of jsFiles) check(!h.includes(`/${j}`), `${f}: ${j} bağlanmış`);
    }
  }
  // Betik dosyası içerik (ad, program, şehir) taşımaz: veri yalnız katalog HTML'indeki görünür kayıtlardan gelir.
  const js = jsFiles.map(read).join("\n");
  check(js.length < 12000, `JS boyutu ${js.length} bayt (küçük kalmalı)`);
  for (const u of src.universities) check(!js.includes(u.name), `JS içinde üniversite adı: ${u.name}`);
  for (const p of src.programs) for (const l of LANGS) check(!js.includes(p.field[l]), `JS içinde program adı: ${p.field[l]}`);
  check(!/\binnerHTML\b|\beval\(|new Function\(|document\.write/.test(js), "JS'te güvensiz DOM/kod çalıştırma");
  const text = files.filter((f) => /\.(html|css|txt|svg|js)$/.test(f)).map(read).join("\n");
  check(!/PUBLIC_SITE_BRIDGE_KEY|api[_-]?key|secret/i.test(text), "çıktıda gizli bilgi adı");
  check(!/@[a-z0-9-]+\.[a-z]{2,}/i.test(text.replace(/@(media|import|font-face|supports|keyframes|layer|property|container)\b/g, "")), "çıktıda e-posta adresi");
  check(!/\+?7[\s-]?\(?7\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/.test(text), "çıktıda Kazakistan telefon numarası");
});

console.log(failures.length ? `\n${failures.length} denetim başarısız (${passed} geçti).` : `\nTüm denetimler geçti (${passed} denetim).`);
process.exit(failures.length ? 1 : 0);
