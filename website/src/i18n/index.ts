// Dil yardımcıları: arayüz çevirileri, adres üretimi ve dil eşleştirmesi.
// Arayüz metinleri tek yerde (ui.json); içerik metinleri içerik dosyalarında.
import ui from "./ui.json" with { type: "json" };
import { LANGS, type Lang } from "../content/schemas.ts";

export { LANGS, type Lang };
export const DEFAULT_LANG: Lang = "kk";
export const t = (lang: Lang) => ui[lang];
export const isLang = (x: unknown): x is Lang => typeof x === "string" && (LANGS as readonly string[]).includes(x);

/** Sitenin tüm dahili adresleri buradan üretilir (sondaki "/" zorunlu: trailingSlash "always"). */
export const paths = {
  home: (l: Lang) => `/${l}/`,
  country: (l: Lang, slug: string) => `/${l}/${slug}/`,
  universities: (l: Lang) => `/${l}/universities/`,
  university: (l: Lang, slug: string) => `/${l}/universities/${slug}/`,
  /** Program adresi (GÖREV 004, karar 5): iki dilde aynı slug'lar. */
  program: (l: Lang, university: string, program: string) => `/${l}/universities/${university}/${program}/`,
  articles: (l: Lang) => `/${l}/articles/`,
  article: (l: Lang, slug: string) => `/${l}/articles/${slug}/`,
};

export interface Alternate {
  lang: Lang;
  href: string;
  /** true: aynı içeriğin çevirisi. false: çeviri yok, o dildeki üst sayfaya gidilir (boş/yanlış sayfa yok). */
  exact: boolean;
}

/**
 * Dil geçişi bağlantıları. `translations` bir dilde yoksa (ör. makalenin rusça sürümü yazılmamış),
 * o dil için `fallback` adresi (ör. /ru/articles/) kullanılır.
 */
export function alternates(translations: Partial<Record<Lang, string>>, fallback: (l: Lang) => string): Alternate[] {
  return LANGS.map((lang) => {
    const href = translations[lang];
    return href ? { lang, href, exact: true } : { lang, href: fallback(lang), exact: false };
  });
}

/** Ortak veri (ülke, üniversite): iki dil zorunlu olduğu için her dilde aynı slug ile eşleşir. */
export const sameSlugAlternates = (make: (l: Lang, slug: string) => string, slug: string) =>
  alternates(Object.fromEntries(LANGS.map((l) => [l, make(l, slug)])), paths.home);

const locales: Record<Lang, string> = { kk: "kk-KZ", ru: "ru-RU" };
export const formatDate = (lang: Lang, d: Date) =>
  new Intl.DateTimeFormat(locales[lang], { dateStyle: "long", timeZone: "UTC" }).format(d);
export const formatMoney = (lang: Lang, amount: number, currency: string) =>
  new Intl.NumberFormat(locales[lang], { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);

/** "{n}" gibi yer tutucuları doldurur (arayüz metinleri için). */
export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (m, k: string) => (k in values ? String(values[k]) : m));
