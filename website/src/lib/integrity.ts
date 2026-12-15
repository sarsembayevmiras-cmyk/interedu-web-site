// İçerikler arası bütünlük denetimi. Şema tek kaydı denetler; bu modül kayıtlar arası kuralları denetler.
// Astro'nun reference() alanı başvurulan kaydın var olup olmadığını denetlemez; bu denetim burada yapılır.
// Derleme sırasında (src/lib/content.ts) çalışır; hata varsa derleme durur. Birim testleri: tests/integrity.test.ts

import { SECTION_IDS } from "../content/schemas.ts";

export type Ref = string | { id: string };
export interface Entry<T> {
  id: string;
  data: T;
}
interface Base {
  status: "draft" | "published";
}
export interface IntegrityInput {
  countries: Entry<Base & { slug: string; code: string }>[];
  universities: Entry<Base & { slug: string; country: Ref; citySlug?: string; city?: { kk: string; ru: string } }>[];
  programs: Entry<Base & { university: Ref; slug: string }>[];
  articles: Entry<Base & { lang: string; slug: string; translationKey: string; countries: Ref[]; universities: Ref[] }>[];
  sections?: Entry<Base & { consentDocumented?: boolean }>[];
}


/** Ülke sayfaları /{dil}/{ülke-slug}/ adresinde; bu adlar başka sayfalara ayrıldığı için ülke slug'ı olamaz. */
export const RESERVED_SLUGS = ["universities", "articles"];

export const refId = (r: Ref) => (typeof r === "string" ? r : r.id);

export function checkIntegrity(d: IntegrityInput): string[] {
  const errors: string[] = [];
  const byId = <T extends Base>(list: Entry<T>[]) => new Map(list.map((e) => [e.id, e]));
  const countries = byId(d.countries);
  const universities = byId(d.universities);

  const unique = (label: string, keyed: [key: string, id: string][]) => {
    const seen = new Map<string, string>();
    for (const [k, id] of keyed) {
      if (seen.has(k)) errors.push(`${label}: "${k}" iki kayıtta kullanılmış (${seen.get(k)}, ${id})`);
      else seen.set(k, id);
    }
  };
  unique("Ülke slug", d.countries.map((e) => [e.data.slug, e.id]));
  unique("Ülke kodu", d.countries.map((e) => [e.data.code, e.id]));
  unique("Üniversite slug", d.universities.map((e) => [e.data.slug, e.id]));
  // Program adresi /{dil}/universities/{üniversite}/{program}/: slug üniversite içinde benzersiz olmalı (karar 5).
  unique("Program slug (üniversite içinde)", d.programs.map((e) => [`${refId(e.data.university)}/${e.data.slug}`, e.id]));
  unique("Makale slug (dil içinde)", d.articles.map((e) => [`${e.data.lang}/${e.data.slug}`, e.id]));
  unique(
    "Makale çeviri anahtarı (dil içinde)",
    d.articles.map((e) => [`${e.data.lang}/${e.data.translationKey}`, e.id]),
  );

  // Şehir kimliği (katalog filtresi): aynı kimlik her yerde aynı ülke ve aynı şehir adı demek.
  const cities = new Map<string, Entry<Base & { slug: string; country: Ref; citySlug?: string; city?: { kk: string; ru: string } }>>();
  for (const u of d.universities) {
    if (!u.data.citySlug) continue;
    const first = cities.get(u.data.citySlug);
    if (!first) cities.set(u.data.citySlug, u);
    else if (refId(first.data.country) !== refId(u.data.country) || JSON.stringify(first.data.city) !== JSON.stringify(u.data.city)) {
      errors.push(`Şehir kimliği "${u.data.citySlug}": ${first.id} ve ${u.id} kayıtlarında farklı ülke veya şehir adı`);
    }
  }

  for (const c of d.countries) {
    if (RESERVED_SLUGS.includes(c.data.slug)) errors.push(`Ülke ${c.id}: "${c.data.slug}" ayrılmış bir adres, slug olamaz`);
  }

  /** Başvurulan kayıt var mı; yayındaki kayıt taslağa bağlanıyor mu (yayın çıktısında bozuk bağlantı olurdu). */
  const follow = <T extends Base>(
    from: string,
    fromStatus: Base["status"],
    field: string,
    target: Map<string, Entry<T>>,
    r: Ref,
  ) => {
    const id = refId(r);
    const t = target.get(id);
    if (!t) errors.push(`${from}: ${field} alanı olmayan bir kayda başvuruyor: "${id}"`);
    else if (fromStatus === "published" && t.data.status !== "published") {
      errors.push(`${from}: yayındaki kayıt, taslak durumundaki "${id}" kaydına başvuruyor (${field})`);
    }
  };

  for (const u of d.universities) follow(`Üniversite ${u.id}`, u.data.status, "country", countries, u.data.country);
  for (const p of d.programs) follow(`Program ${p.id}`, p.data.status, "university", universities, p.data.university);
  for (const a of d.articles) {
    const folder = a.id.split("/")[0];
    if (folder !== a.data.lang) errors.push(`Makale ${a.id}: lang "${a.data.lang}" ama dosya "${folder}/" klasöründe`);
    for (const r of a.data.countries) follow(`Makale ${a.id}`, a.data.status, "countries", countries, r);
    for (const r of a.data.universities) follow(`Makale ${a.id}`, a.data.status, "universities", universities, r);
  }
  for (const s of d.sections ?? []) {
    if (!(SECTION_IDS as readonly string[]).includes(s.id)) {
      errors.push(`Bölüm ${s.id}: bilinmeyen bölüm adı; izin verilenler: ${SECTION_IDS.join(", ")}`);
    }
    if (s.id === "stories" && s.data.status === "published" && s.data.consentDocumented !== true) {
      errors.push("Bölüm stories: öğrenci hikâyeleri yayın izni belgelenmeden (consentDocumented: true) yayınlanamaz");
    }
  }
  return errors;
}
