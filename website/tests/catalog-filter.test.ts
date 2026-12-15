// GÖREV 004 (K04–K10): katalog arama ve filtre mantığı. Veriler sentetiktir (gerçek üniversite değil).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  allowedFrom,
  citiesFor,
  filterCatalog,
  hasProgramFilters,
  isEmpty,
  normalize,
  parseQuery,
  programMatches,
  sanitize,
  toQuery,
  type CatalogProgram,
  type CatalogUniversity,
  type Filters,
} from "../src/lib/catalog-filter.ts";

const P = (slug: string, o: Partial<CatalogProgram> = {}): CatalogProgram => ({
  slug,
  level: "bachelor",
  language: "tr",
  names: [`${slug} kk`, `${slug} ru`],
  scholarship: "unknown",
  annualFee: null,
  ...o,
});
const unis: CatalogUniversity[] = [
  {
    slug: "alpha",
    name: "Alpha Üniversitesi",
    country: "turkey",
    city: "istanbul",
    type: "state",
    programs: [
      P("a-bachelor-en", { language: "en", scholarship: "available", annualFee: { amount: 3000, currency: "USD" }, names: ["Компьютерлік инженерия", "Компьютерная инженерия"] }),
      P("a-master-tr", { level: "master", scholarship: "unavailable", annualFee: { amount: 50000, currency: "TRY" } }),
    ],
  },
  {
    slug: "beta",
    name: "Beta Private University",
    country: "turkey",
    city: "ankara",
    type: "private",
    // Dönemlik ücret: filtrelenmez (annualFee null). Ücretsiz eğitim açıkça 0.
    programs: [P("b-semester"), P("b-free-en", { language: "en", scholarship: "available", annualFee: { amount: 0, currency: "USD" } })],
  },
  {
    slug: "gamma",
    name: "Gamma University",
    country: "china",
    city: "beijing",
    type: "state",
    programs: [P("g-language", { level: "language", language: "zh", scholarship: "available", annualFee: { amount: 20000, currency: "CNY" } })],
  },
  // Tuzak: bakalavr bir programda, İngilizce başka bir programda. "bachelor + en" eşleşmemeli.
  {
    slug: "zeta",
    name: "Zeta Universitesi",
    country: "turkey",
    city: "istanbul",
    type: "private",
    programs: [P("z-bachelor-tr", { scholarship: "available" }), P("z-master-en", { level: "master", language: "en", scholarship: "unavailable" })],
  },
  { slug: "epsilon", name: "Epsilon Işık University", country: "turkey", city: "izmir", type: "private", programs: [] },
];
const allowed = allowedFrom(unis, {
  types: ["state", "private"],
  levels: ["foundation", "language", "bachelor", "master", "phd"],
  languages: ["tr", "en", "zh", "ru", "kk"],
  currencies: ["TRY", "USD", "CNY", "KZT", "EUR"],
  scholarships: ["available", "unavailable", "unknown"],
});
const slugs = (f: Filters) => filterCatalog(unis, f).map((m) => m.slug);
const all = unis.map((u) => u.slug);

test("filtre yokken tüm üniversiteler (programı olmayan dahil) ve tüm programlar listelenir", () => {
  assert.deepEqual(slugs({}), all);
  assert.deepEqual(filterCatalog(unis, {}).find((m) => m.slug === "alpha")!.programs, ["a-bachelor-en", "a-master-tr"]);
  assert.equal(isEmpty({}), true);
});

test("tek filtre: ad, ülke, şehir, tür, seviye, dil, burs", () => {
  assert.deepEqual(slugs({ q: "alpha" }), ["alpha"]);
  assert.deepEqual(slugs({ country: "china" }), ["gamma"]);
  assert.deepEqual(slugs({ city: "istanbul" }), ["alpha", "zeta"]);
  assert.deepEqual(slugs({ type: "private" }), ["beta", "zeta", "epsilon"]);
  assert.deepEqual(slugs({ level: "master" }), ["alpha", "zeta"]);
  assert.deepEqual(slugs({ language: "zh" }), ["gamma"]);
  assert.deepEqual(slugs({ scholarship: "unavailable" }), ["alpha", "zeta"]);
});

test("ad araması büyük/küçük harf ve aksan farkını gözetmez (ü, ı, İ)", () => {
  assert.deepEqual(slugs({ q: "ALPHA UNIVERSITESI" }), ["alpha"]);
  assert.deepEqual(slugs({ q: "isik" }), ["epsilon"]);
  assert.deepEqual(slugs({ q: "IŞIK" }), ["epsilon"]);
  assert.equal(normalize("  İstanbul   Üniversitesi "), "istanbul universitesi");
});

test("program araması iki dilde de program adına bakar", () => {
  assert.deepEqual(slugs({ program: "компьютерлік" }), ["alpha"]);
  assert.deepEqual(slugs({ program: "КОМПЬЮТЕРНАЯ" }), ["alpha"]);
  assert.deepEqual(filterCatalog(unis, { program: "инженерия" })[0].programs, ["a-bachelor-en"]);
});

test("birden fazla filtre birlikte uygulanır (VE)", () => {
  assert.deepEqual(slugs({ country: "turkey", type: "private" }), ["beta", "zeta", "epsilon"]);
  assert.deepEqual(slugs({ country: "turkey", type: "private", level: "master" }), ["zeta"]);
  assert.deepEqual(slugs({ country: "china", type: "private" }), []);
});

test("program düzeyi filtreler AYNI program kaydında eşleşir (seviye bir programda, dil başka programda olmaz)", () => {
  // zeta: bakalavr (tr) + magistr (en). "bachelor + en" zeta'yı getirmemeli.
  assert.deepEqual(slugs({ level: "bachelor", language: "en" }), ["alpha", "beta"]);
  assert.deepEqual(slugs({ level: "bachelor", scholarship: "unavailable" }), []);
  assert.deepEqual(slugs({ language: "en", scholarship: "available" }), ["alpha", "beta"]);
  const alpha = filterCatalog(unis, { level: "bachelor", language: "en" }).find((m) => m.slug === "alpha")!;
  assert.deepEqual(alpha.programs, ["a-bachelor-en"]);
});

test("programı olmayan üniversite, program düzeyi filtre açıkken listelenmez; kapalıyken listelenir", () => {
  assert.ok(slugs({ type: "private" }).includes("epsilon"));
  assert.ok(!slugs({ type: "private", level: "bachelor" }).includes("epsilon"));
});

test("bilinmeyen burs 'mevcut değil' sayılmaz; 'bilinmiyor' ayrı seçilebilir", () => {
  assert.deepEqual(slugs({ scholarship: "unavailable" }), ["alpha", "zeta"]); // beta'nın b-semester'ı unknown → yok
  assert.deepEqual(slugs({ scholarship: "unknown" }), ["beta"]);
  assert.equal(programMatches(P("x", { scholarship: "unknown" }), { scholarship: "unavailable" }), false);
});

test("ücret: yalnız seçilen para birimindeki yıllık ücret; para birimleri karşılaştırılmaz/çevrilmez", () => {
  assert.deepEqual(slugs({ currency: "USD" }), ["alpha", "beta"]);
  assert.deepEqual(slugs({ currency: "TRY" }), ["alpha"]);
  assert.deepEqual(slugs({ currency: "CNY" }), ["gamma"]);
  // 20 000 CNY, "USD ≤ 25 000" filtresine girmez (kur dönüşümü yok).
  assert.deepEqual(slugs({ currency: "USD", max: 25000 }), ["alpha", "beta"]);
  assert.deepEqual(slugs({ currency: "USD", min: 1000, max: 5000 }), ["alpha"]);
  assert.deepEqual(slugs({ currency: "KZT" }), []);
});

test("ücret: bilinmeyen ücret 0 sayılmaz; doğrulanmış ücretsiz (0) eğitim alt sınırsız aramada bulunur", () => {
  assert.deepEqual(slugs({ currency: "USD", max: 0 }), ["beta"]);
  assert.deepEqual(filterCatalog(unis, { currency: "USD", max: 0 })[0].programs, ["b-free-en"]); // b-semester (ücret bilinmiyor) yok
  assert.equal(programMatches(P("unknown-fee"), { currency: "USD", max: 100000 }), false);
});

test("ücret filtresi kapalıyken ücreti bilinmeyen ve dönemlik ücretli programlar listelenmeye devam eder", () => {
  assert.deepEqual(filterCatalog(unis, { country: "turkey", type: "private" }).find((m) => m.slug === "beta")!.programs, ["b-semester", "b-free-en"]);
});

test("sonuç bulunamadı: boş liste döner (hata yok)", () => {
  assert.deepEqual(filterCatalog(unis, { q: "olmayan üniversite" }), []);
  assert.deepEqual(filterCatalog([], { country: "turkey" }), []);
});

test("temizleme: boş filtre = filtresiz liste; boş adres sorgusu", () => {
  const cleared = sanitize({}, allowed);
  assert.deepEqual(cleared, {});
  assert.equal(toQuery(cleared), "");
  assert.deepEqual(slugs(cleared), all);
  assert.equal(hasProgramFilters(cleared), false);
});

test("adres parametreleri: filtre → adres → filtre aynı kalır; parametre sırası sabit", () => {
  const f: Filters = { q: "alpha üni", country: "turkey", city: "istanbul", type: "state", level: "bachelor", language: "en", program: "инженерия", scholarship: "available", currency: "USD", min: 1000, max: 5000 };
  const q = toQuery(f);
  assert.equal(q.startsWith("?q=alpha+%C3%BCni&country=turkey&city=istanbul&type=state&level=bachelor&language=en"), true, q);
  assert.deepEqual(parseQuery(q, allowed), f);
  assert.equal(toQuery({ max: 5, country: "china" } as Filters), "?country=china&max=5");
});

test("geçersiz parametreler güvenle atılır (bilinmeyen değer, bilinmeyen anahtar, yanlış ülkenin şehri)", () => {
  assert.deepEqual(parseQuery("?country=japan&type=vakif&level=lisans&language=de&scholarship=yes&currency=TL&foo=bar", allowed), {});
  assert.deepEqual(parseQuery("?country=china&city=istanbul", allowed), { country: "china" });
  assert.deepEqual(parseQuery("?city=istanbul", allowed), { city: "istanbul" });
  assert.deepEqual(parseQuery("?city=atlantis", allowed), {});
});

test("geçersiz ücret parametreleri: para birimi yoksa sınır yok; negatif/ondalık/çok büyük/metin atılır; ters aralık düzelir", () => {
  assert.deepEqual(parseQuery("?min=100&max=200", allowed), {});
  assert.deepEqual(parseQuery("?currency=USD&min=-5&max=1e5", allowed), { currency: "USD" });
  assert.deepEqual(parseQuery("?currency=USD&min=10.5&max=abc", allowed), { currency: "USD" });
  assert.deepEqual(parseQuery("?currency=USD&max=99999999999", allowed), { currency: "USD" });
  assert.deepEqual(parseQuery("?currency=USD&min=5000&max=1000", allowed), { currency: "USD", min: 1000, max: 5000 });
  assert.deepEqual(parseQuery("?currency=USD&min=0", allowed), { currency: "USD" });
});

test("metin parametreleri: zararlı içerik yalnız düz metin olarak kalır, denetim karakterleri atılır, uzunluk sınırlı", () => {
  const f = parseQuery(`?q=${encodeURIComponent('<img src=x onerror=alert(1)>')}&program=${encodeURIComponent("a\u0000b\nc")}`, allowed);
  assert.equal(f.q, "<img src=x onerror=alert(1)>"); // DOM'a yalnız input.value olarak yazılır, HTML olarak asla.
  assert.equal(f.program, "a b c");
  assert.equal(parseQuery(`?q=${"x".repeat(500)}`, allowed).q!.length, 100);
  assert.deepEqual(parseQuery("?q=%20%20%20", allowed), {});
  assert.deepEqual(slugs(parseQuery(`?q=${encodeURIComponent("<script>")}`, allowed)), []);
});

test("tekrarlanan parametrede ilk değer alınır; bozuk kodlama sayfayı bozmaz", () => {
  assert.deepEqual(parseQuery("?country=china&country=turkey", allowed), { country: "china" });
  assert.doesNotThrow(() => parseQuery("?q=%E0%A4%A", allowed));
});

test("ülkeye bağlı şehirler", () => {
  assert.deepEqual(citiesFor(allowed, "turkey"), ["istanbul", "ankara", "izmir"]);
  assert.deepEqual(citiesFor(allowed, "china"), ["beijing"]);
  assert.deepEqual(citiesFor(allowed), ["istanbul", "ankara", "beijing", "izmir"]);
});
