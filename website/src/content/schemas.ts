// İçerik şemaları. Hem Astro (src/content.config.ts) hem birim testleri (tests/) kullanır.
// `ref` parametresi: Astro'da `reference()`, testlerde düz metin kimliği.
import { z } from "astro/zod";

export const LANGS = ["kk", "ru"] as const;
export type Lang = (typeof LANGS)[number];

const text = z.string().trim().min(1, "Boş olamaz");
/** Her iki dilde zorunlu metin. Ortak veri (ülke, üniversite, program) tek dosyada iki dili taşır. */
export const localized = z.strictObject({ kk: text, ru: text });
export const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug yalnız küçük latin harf, rakam ve tire içerebilir");
export const status = z.enum(["draft", "published"]);
export const source = z.strictObject({ title: text, url: z.url({ protocol: /^https$/ }) });
export const seo = z.strictObject({ title: localized, description: localized });
/** Tarih: JSON'da "YYYY-AA-GG" metni; Markdown (YAML) başlığında YAML bunu zaten tarihe çevirir. */
const isoDate = z.union([
  z.date(),
  z.iso.date("Tarih biçimi YYYY-AA-GG olmalı").transform((d) => new Date(`${d}T00:00:00Z`)),
]);

export const LANGUAGE_CODES = ["tr", "en", "zh", "ru", "kk"] as const;
export const LEVELS = ["foundation", "language", "bachelor", "master", "phd"] as const;
export const CURRENCIES = ["TRY", "USD", "CNY", "KZT", "EUR"] as const;
export const ARTICLE_CATEGORIES = ["admission", "scholarships", "costs", "documents", "guide"] as const;

/**
 * Yayın kuralı: "published" yalnız doğrulanmış içerik içindir.
 * Yayındaki kayıt en az bir resmî kaynak göstermeli ve doğrulama tarihi (verifiedAt) taşımalı.
 * Doğrulanmamış içerik "draft" kalır ve yayın derlemesine (dist/) girmez. Süreç: website/README.md.
 */
const publishedRules = (d: { status: string; sources?: unknown[]; verifiedAt?: Date }, ctx: z.RefinementCtx) => {
  if (d.status !== "published") return;
  if (d.sources && d.sources.length === 0) {
    ctx.addIssue({ code: "custom", path: ["sources"], message: "Yayındaki kayıt en az bir kaynak içermeli" });
  }
  if (!d.verifiedAt) {
    ctx.addIssue({
      code: "custom",
      path: ["verifiedAt"],
      message: "Yayındaki kayıt doğrulama tarihi (verifiedAt) içermeli; doğrulanmamış içerik taslak kalır",
    });
  }
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function makeSchemas(ref: (collection: "countries" | "universities") => z.ZodType<any>) {
  const country = z
    .strictObject({
      slug,
      code: z.string().regex(/^[A-Z]{2}$/, "ISO 3166-1 alpha-2 ülke kodu (ör. TR)"),
      /** Menüde ve listelerde sıra (küçük önce). PROJE.md §6: Türkiye, Çin. */
      order: z.number().int().min(0).default(100),
      title: localized,
      description: localized,
      educationSystem: localized,
      admissionRequirements: localized,
      seo,
      sources: z.array(source),
      verifiedAt: isoDate.optional(),
      status,
    })
    .superRefine(publishedRules);

  const university = z
    .strictObject({
      slug,
      name: text,
      country: ref("countries"),
      city: localized,
      type: z.enum(["state", "private"]),
      languages: z.array(z.enum(LANGUAGE_CODES)).min(1),
      levels: z.array(z.enum(LEVELS)).min(1),
      website: z.url({ protocol: /^https?$/ }),
      description: localized,
      image: z
        .strictObject({
          src: z.string().regex(/^\/[^\s]+\.(jpg|jpeg|png|webp|avif|svg)$/),
          alt: localized,
          license: text,
          credit: text,
        })
        .optional(),
      seo,
      sources: z.array(source),
      verifiedAt: isoDate.optional(),
      status,
    })
    .superRefine(publishedRules);

  const program = z
    .strictObject({
      university: ref("universities"),
      field: localized,
      level: z.enum(LEVELS),
      language: z.enum(LANGUAGE_CODES),
      duration: localized,
      /** Bilinmiyorsa yazılmaz; sayfada "kesinleşecek" gösterilir. Uydurma ücret yazılmaz. */
      tuition: z
        .strictObject({
          amount: z.number().positive(),
          currency: z.enum(CURRENCIES),
          period: z.enum(["year", "semester", "total"]),
        })
        .optional(),
      academicYear: z.string().regex(/^(\d{4})[-–](\d{4})$/, "Biçim: 2026-2027").optional(),
      scholarship: localized.optional(),
      requirements: localized.optional(),
      dates: z.array(z.strictObject({ label: localized, date: isoDate })).default([]),
      source,
      verifiedAt: isoDate.optional(),
      status,
    })
    .superRefine(publishedRules)
    .superRefine((d, ctx) => {
      if (d.tuition && !d.academicYear) {
        ctx.addIssue({ code: "custom", path: ["academicYear"], message: "Ücret yazıldıysa akademik yıl zorunlu" });
      }
      if (d.academicYear) {
        const [, a, b] = /^(\d{4})[-–](\d{4})$/.exec(d.academicYear)!;
        if (Number(b) !== Number(a) + 1) {
          ctx.addIssue({ code: "custom", path: ["academicYear"], message: "Akademik yıl ardışık iki yıl olmalı" });
        }
      }
    });

  const article = z
    .strictObject({
      /** Aynı makalenin kk ve ru sürümlerini eşleştiren ortak kimlik. */
      translationKey: slug,
      lang: z.enum(LANGS),
      slug,
      title: text,
      summary: text,
      category: z.enum(ARTICLE_CATEGORIES),
      countries: z.array(ref("countries")).default([]),
      universities: z.array(ref("universities")).default([]),
      publishedAt: isoDate,
      updatedAt: isoDate.optional(),
      seoTitle: text.optional(),
      seoDescription: text.optional(),
      sources: z.array(source),
      /** Makaledeki bilgilerin resmî kaynaklardan son kontrol tarihi. Yayın için zorunlu. */
      verifiedAt: isoDate.optional(),
      status,
    })
    .superRefine(publishedRules)
    .superRefine((d, ctx) => {
      if (d.updatedAt && d.updatedAt < d.publishedAt) {
        ctx.addIssue({ code: "custom", path: ["updatedAt"], message: "Güncelleme tarihi yayın tarihinden önce olamaz" });
      }
    });

  return { country, university, program, article };
}
