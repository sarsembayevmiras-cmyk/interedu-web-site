// Sayfaların içerik erişimi. Taslak filtresi ve bütünlük denetimi burada, tek yerde yapılır.
import { getCollection, type CollectionEntry } from "astro:content";
import { checkIntegrity, refId } from "./integrity.ts";
import { shouldShowDrafts, visibleEntries } from "./visibility.ts";
import { LANGS, type Lang } from "../i18n/index.ts";
import { LEVELS, type SectionId } from "../content/schemas.ts";

/**
 * Taslaklar normal yayın derlemesine (npm run build → dist/) girmez.
 * Yerel geliştirmede (npm run dev) ve taslak önizleme derlemesinde (npm run build:drafts → dist-drafts/) görünür.
 */
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
export const SHOW_DRAFTS = shouldShowDrafts(import.meta.env.DEV, env);
const visible = <T extends { data: { status: "draft" | "published" } }>(list: T[]) => visibleEntries(list, SHOW_DRAFTS);

export type Country = CollectionEntry<"countries">;
export type University = CollectionEntry<"universities">;
export type Program = CollectionEntry<"programs">;
export type Article = CollectionEntry<"articles">;
export type Section = CollectionEntry<"sections">;

let cache: Promise<SiteData> | undefined;
export interface SiteData {
  countries: Country[];
  universities: University[];
  programs: Program[];
  articles: Article[];
  /** Görünür bölümler, kimliğe göre. Taslak bölüm yayın derlemesinde yoktur → sayfa o bölümü göstermez. */
  sections: Partial<Record<SectionId, Section>>;
}

async function load(): Promise<SiteData> {
  const all = {
    countries: await getCollection("countries"),
    universities: await getCollection("universities"),
    programs: await getCollection("programs"),
    articles: await getCollection("articles"),
    sections: await getCollection("sections"),
  };
  // Bütünlük her zaman taslaklar dahil tüm içerik üzerinde denetlenir.
  const errors = checkIntegrity(all);
  if (errors.length) {
    throw new Error(`İçerik bütünlük hatası (${errors.length}):\n- ${errors.join("\n- ")}`);
  }
  const byTitle = (a: University, b: University) => a.data.name.localeCompare(b.data.name);
  return {
    countries: visible(all.countries).sort((a, b) => a.data.order - b.data.order || a.data.slug.localeCompare(b.data.slug)),
    universities: visible(all.universities).sort(byTitle),
    programs: visible(all.programs),
    articles: visible(all.articles).sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime()),
    sections: Object.fromEntries(visible(all.sections).map((s) => [s.id, s])),
  };
}

export const getSiteData = () => (cache ??= load());

export const countryOf = (d: SiteData, u: University) => d.countries.find((c) => c.id === refId(u.data.country))!;
export const programsOf = (d: SiteData, u: University) => d.programs.filter((p) => refId(p.data.university) === u.id);
export const universitiesIn = (d: SiteData, c: Country) => d.universities.filter((u) => refId(u.data.country) === c.id);
export const articlesIn = (d: SiteData, lang: Lang) => d.articles.filter((a) => a.data.lang === lang);
export const articlesAbout = (d: SiteData, lang: Lang, pred: (a: Article) => boolean) =>
  articlesIn(d, lang).filter(pred);

/** Ana sayfadaki öne çıkan üniversiteler (görünür ve featured). */
export const featuredUniversities = (d: SiteData) => d.universities.filter((u) => u.data.featured);

/** Ülkede sunulan eğitim seviyeleri: görünür üniversitelerin seviyelerinden, sabit sırada. */
export const levelsIn = (d: SiteData, c: Country) => {
  const set = new Set(universitiesIn(d, c).flatMap((u) => u.data.levels));
  return LEVELS.filter((l) => set.has(l));
};

/** Makalenin diğer dillerdeki sürümleri (ortak translationKey ile). */
export function articleTranslations(d: SiteData, a: Article): Partial<Record<Lang, Article>> {
  const out: Partial<Record<Lang, Article>> = {};
  for (const l of LANGS) {
    const m = d.articles.find((x) => x.data.lang === l && x.data.translationKey === a.data.translationKey);
    if (m) out[l] = m;
  }
  return out;
}
