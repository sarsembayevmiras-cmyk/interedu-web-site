// Üniversite kataloğu: arama ve filtreleme mantığı (GÖREV 004).
// Saf modül: DOM'a, Astro'ya veya ağa erişmez. Hem derleme sırasında (katalog verisi) hem tarayıcıda
// (src/scripts/catalog.ts) hem de birim testlerinde (tests/catalog-filter.test.ts) aynı kod çalışır.
//
// Kurallar (Issue #9 ve 15.12.2026 teknik kararları):
// - Üniversite düzeyi filtreler: ad, ülke, şehir (ülkeye bağlı), tür.
// - Program düzeyi filtreler: seviye, dil, program adı, burs, ücret. Hepsi AYNI program kaydında
//   birlikte sağlanmalı (bir programın seviyesi, başka bir programın dili eşleşmez).
// - Ücret (karar 3): yalnız yıllık, akademik yılı ve para birimi belli ücretler. Para birimleri karşılaştırılmaz,
//   çevrilmez: filtre seçilen para birimindeki ücretlere bakar. Bilinmeyen ücret 0 sayılmaz ve ücret filtresi
//   açıkken eşleşmez. Ücret filtresi kapalıyken ücreti bilinmeyen programlar da listelenir.
// - Burs (karar 6): available / unavailable / unknown ayrı değerlerdir; "unknown" "unavailable" sayılmaz.
// - Adres parametreleri güvenle ayrıştırılır: bilinmeyen anahtar ve değerler atılır, sayılar sınırlanır.

export type ScholarshipStatus = "available" | "unavailable" | "unknown";

/** Katalogda filtrelenebilir program (yalnız görünür kayıtlar; taslaklar yayın derlemesinde hiç yoktur). */
export interface CatalogProgram {
  slug: string;
  level: string;
  language: string;
  /** Program adı, her dilde (aramada iki dil de taranır). */
  names: string[];
  scholarship: ScholarshipStatus;
  /** Yalnız filtrelenebilir (yıllık + akademik yıl + para birimi) ücret; değilse null. */
  annualFee: { amount: number; currency: string } | null;
}

export interface CatalogUniversity {
  slug: string;
  name: string;
  country: string;
  city: string;
  type: string;
  programs: CatalogProgram[];
}

export interface Filters {
  q?: string;
  country?: string;
  city?: string;
  type?: string;
  level?: string;
  language?: string;
  program?: string;
  scholarship?: ScholarshipStatus;
  currency?: string;
  min?: number;
  max?: number;
}

/** Adres parametrelerinin sabit sırası (aynı filtre her zaman aynı adresi üretir). */
export const PARAM_KEYS = [
  "q",
  "country",
  "city",
  "type",
  "level",
  "language",
  "program",
  "scholarship",
  "currency",
  "min",
  "max",
] as const satisfies readonly (keyof Filters)[];

/** Bir parametre için izin verilen değerler (veriden ve sabit listelerden üretilir). */
export interface Allowed {
  countries: readonly string[];
  /** Şehir kimliği → ülke kimliği. */
  cities: Readonly<Record<string, string>>;
  types: readonly string[];
  levels: readonly string[];
  languages: readonly string[];
  currencies: readonly string[];
  scholarships: readonly ScholarshipStatus[];
}

export const MAX_TEXT = 100;
export const MAX_FEE = 1_000_000_000;

/** Arama için metin sadeleştirme: büyük/küçük harf, aksan (ü, ş, ı, İ, ё) farkı gözetilmez. */
export function normalize(s: string): string {
  return s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/\s+/g, " ")
    .trim();
}

const cleanText = (v: string | null | undefined) => {
  if (v == null) return undefined;
  // Denetim karakterleri atılır, uzunluk sınırlanır. Değer yalnız karşılaştırmada ve input.value'da kullanılır.
  const t = v.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, MAX_TEXT);
  return t === "" ? undefined : t;
};
const oneOf = <T extends string>(v: string | null | undefined, list: readonly T[]) =>
  v != null && (list as readonly string[]).includes(v) ? (v as T) : undefined;
const fee = (v: string | null | undefined) => {
  if (v == null || !/^\d{1,10}$/.test(v.trim())) return undefined;
  const n = Number(v.trim());
  return n <= MAX_FEE ? n : undefined;
};

/**
 * Filtreleri izin verilen değerlere göre temizler. Geçersiz olan atılır (hata verilmez, sayfa bozulmaz):
 * - ülkesi seçili değilse şehir yalnız bilinen bir şehir olmalı; ülke seçiliyse şehir o ülkede olmalı;
 * - ücret sınırları yalnız para birimi seçiliyken geçerlidir; alt sınır üst sınırdan büyükse yer değiştirir.
 */
export function sanitize(input: Partial<Record<keyof Filters, string | number | null | undefined>>, allowed: Allowed): Filters {
  const s = (k: keyof Filters) => {
    const v = input[k];
    return v == null ? undefined : String(v);
  };
  const f: Filters = {};
  const q = cleanText(s("q"));
  if (q) f.q = q;
  const country = oneOf(s("country"), allowed.countries);
  if (country) f.country = country;
  const city = oneOf(s("city"), Object.keys(allowed.cities));
  if (city && (!country || allowed.cities[city] === country)) f.city = city;
  const type = oneOf(s("type"), allowed.types);
  if (type) f.type = type;
  const level = oneOf(s("level"), allowed.levels);
  if (level) f.level = level;
  const language = oneOf(s("language"), allowed.languages);
  if (language) f.language = language;
  const program = cleanText(s("program"));
  if (program) f.program = program;
  const scholarship = oneOf(s("scholarship"), allowed.scholarships);
  if (scholarship) f.scholarship = scholarship;
  const currency = oneOf(s("currency"), allowed.currencies);
  if (currency) {
    f.currency = currency;
    let min = fee(s("min"));
    let max = fee(s("max"));
    if (min !== undefined && max !== undefined && min > max) [min, max] = [max, min];
    if (min !== undefined && min > 0) f.min = min;
    if (max !== undefined) f.max = max;
  }
  return f;
}

/** Adres sorgusundan (ör. location.search) filtreler. Bilinmeyen parametreler yok sayılır; tekrar edende ilki alınır. */
export function parseQuery(search: string, allowed: Allowed): Filters {
  const p = new URLSearchParams(search);
  return sanitize(Object.fromEntries(PARAM_KEYS.map((k) => [k, p.get(k)])), allowed);
}

/** Filtrelerden adres sorgusu ("" veya "?a=b&c=d"), sabit parametre sırasıyla. */
export function toQuery(f: Filters): string {
  const p = new URLSearchParams();
  for (const k of PARAM_KEYS) {
    const v = f[k];
    if (v !== undefined && v !== "") p.set(k, String(v));
  }
  const s = p.toString();
  return s ? `?${s}` : "";
}

export const hasProgramFilters = (f: Filters) =>
  Boolean(f.level || f.language || f.program || f.scholarship || f.currency);

export const isEmpty = (f: Filters) => PARAM_KEYS.every((k) => f[k] === undefined);

/** Programın, program düzeyindeki TÜM filtreleri birlikte sağlayıp sağlamadığı. */
export function programMatches(p: CatalogProgram, f: Filters): boolean {
  if (f.level && p.level !== f.level) return false;
  if (f.language && p.language !== f.language) return false;
  if (f.scholarship && p.scholarship !== f.scholarship) return false;
  if (f.program) {
    const needle = normalize(f.program);
    if (!p.names.some((n) => normalize(n).includes(needle))) return false;
  }
  if (f.currency) {
    // Ücret filtresi açık: yalnız seçilen para biriminde yıllık ücreti bilinen programlar.
    if (!p.annualFee || p.annualFee.currency !== f.currency) return false;
    if (f.min !== undefined && p.annualFee.amount < f.min) return false;
    if (f.max !== undefined && p.annualFee.amount > f.max) return false;
  }
  return true;
}

export interface Match {
  slug: string;
  /** Program düzeyi filtre varsa eşleşen programlar; yoksa tüm programlar. */
  programs: string[];
}

/** Filtreye uyan üniversiteler (verilen sırayı korur) ve her birinde eşleşen programlar. */
export function filterCatalog(unis: readonly CatalogUniversity[], f: Filters): Match[] {
  const name = f.q ? normalize(f.q) : "";
  const programLevel = hasProgramFilters(f);
  const out: Match[] = [];
  for (const u of unis) {
    if (name && !normalize(u.name).includes(name)) continue;
    if (f.country && u.country !== f.country) continue;
    if (f.city && u.city !== f.city) continue;
    if (f.type && u.type !== f.type) continue;
    const programs = programLevel ? u.programs.filter((p) => programMatches(p, f)) : u.programs;
    if (programLevel && programs.length === 0) continue;
    out.push({ slug: u.slug, programs: programs.map((p) => p.slug) });
  }
  return out;
}

/** Ülkeye bağlı şehir listesi: ülke seçili değilse tüm şehirler. */
export const citiesFor = (allowed: Allowed, country?: string) =>
  Object.keys(allowed.cities).filter((c) => !country || allowed.cities[c] === country);

/** Katalog verisindeki üniversitelerden izin verilen değerler. Sabit listeler (seviye, dil, para birimi) dışarıdan gelir. */
export function allowedFrom(
  unis: readonly CatalogUniversity[],
  fixed: Pick<Allowed, "types" | "levels" | "languages" | "currencies" | "scholarships">,
): Allowed {
  const cities: Record<string, string> = {};
  for (const u of unis) cities[u.city] ??= u.country;
  return { ...fixed, countries: [...new Set(unis.map((u) => u.country))], cities };
}
