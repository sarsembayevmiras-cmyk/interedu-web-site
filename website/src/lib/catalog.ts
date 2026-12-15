// Katalog: derleme zamanı yardımcıları (GÖREV 004). Görünür içerikten (taslaklar yayın derlemesinde hiç yoktur)
// filtre verisi ve kart özetleri üretir. Filtre mantığı: src/lib/catalog-filter.ts
import { LANGUAGE_CODES, LEVELS, SCHOLARSHIP_STATUSES, UNIVERSITY_TYPES, type ScholarshipStatus } from "../content/schemas.ts";
import { allowedFrom, type Allowed, type CatalogUniversity } from "./catalog-filter.ts";
import { refId } from "./integrity.ts";

interface ProgramData {
  slug: string;
  university: string | { id: string };
  field: { kk: string; ru: string };
  level: string;
  language: string;
  tuition?: { amount: number; currency: string; period: "year" | "semester" | "total" };
  academicYear?: string;
  scholarship: { status: ScholarshipStatus };
}
interface UniversityData {
  slug: string;
  name: string;
  country: string | { id: string };
  citySlug: string;
  type: string;
}
type E<T> = { id: string; data: T };

/**
 * Ücret filtresine girebilen yıllık ücret (karar 3): yalnız period "year", akademik yılı ve para birimi belli.
 * Dönemlik ve toplam ücret çevrilmez → null. Bilinmeyen ücret → null (0 değil).
 */
export function annualFee(p: Pick<ProgramData, "tuition" | "academicYear">) {
  const t = p.tuition;
  return t && t.period === "year" && p.academicYear && t.currency ? { amount: t.amount, currency: t.currency } : null;
}

/** Karttaki ücret özeti: para birimine göre ayrı aralıklar (birimler karşılaştırılmaz). */
export function feeSummary(programs: Pick<ProgramData, "tuition" | "academicYear">[]) {
  const by = new Map<string, { currency: string; min: number; max: number }>();
  for (const p of programs) {
    const f = annualFee(p);
    if (!f) continue;
    const r = by.get(f.currency);
    if (!r) by.set(f.currency, { currency: f.currency, min: f.amount, max: f.amount });
    else {
      r.min = Math.min(r.min, f.amount);
      r.max = Math.max(r.max, f.amount);
    }
  }
  return [...by.values()].sort((a, b) => a.currency.localeCompare(b.currency));
}

/** Kart özeti: herhangi bir programda burs varsa "available"; hepsi açıkça yoksa "unavailable"; aksi halde "unknown". */
export function scholarshipSummary(programs: Pick<ProgramData, "scholarship">[]): ScholarshipStatus {
  if (programs.some((p) => p.scholarship.status === "available")) return "available";
  if (programs.length > 0 && programs.every((p) => p.scholarship.status === "unavailable")) return "unavailable";
  return "unknown";
}

/** Filtre için katalog verisi (yalnız verilen — yani görünür — kayıtlardan). */
export function catalogData(universities: E<UniversityData>[], programs: E<ProgramData>[]): CatalogUniversity[] {
  return universities.map((u) => ({
    slug: u.data.slug,
    name: u.data.name,
    country: refId(u.data.country),
    city: u.data.citySlug,
    type: u.data.type,
    programs: programs
      .filter((p) => refId(p.data.university) === u.id)
      .map((p) => ({
        slug: p.data.slug,
        level: p.data.level,
        language: p.data.language,
        names: [p.data.field.kk, p.data.field.ru],
        scholarship: p.data.scholarship.status,
        annualFee: annualFee(p.data),
      })),
  }));
}

/**
 * İzin verilen filtre değerleri: yalnız katalogda gerçekten bulunanlar (seçim listeleri de bunlardan üretilir).
 * Adreste listede olmayan değer gelirse atılır.
 */
export function catalogAllowed(unis: CatalogUniversity[]): Allowed {
  const ps = unis.flatMap((u) => u.programs);
  const present = <T extends string>(order: readonly T[], values: string[]) => order.filter((x) => values.includes(x));
  return allowedFrom(unis, {
    types: present(UNIVERSITY_TYPES, unis.map((u) => u.type)),
    levels: present(LEVELS, ps.map((p) => p.level)),
    languages: present(LANGUAGE_CODES, ps.map((p) => p.language)),
    currencies: [...new Set(ps.flatMap((p) => (p.annualFee ? [p.annualFee.currency] : [])))].sort(),
    scholarships: [...SCHOLARSHIP_STATUSES],
  });
}

/**
 * JSON'u <script type="application/json"> içine güvenle gömmek için: "<", ">", "&" ve satır ayırıcılar kaçırılır
 * (içerikteki "</script>" benzeri metin bloğu kapatamaz).
 */
export const safeJson = (value: unknown) =>
  JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(new RegExp("\\u2028", "g"), "\\u2028")
    .replace(new RegExp("\\u2029", "g"), "\\u2029");
