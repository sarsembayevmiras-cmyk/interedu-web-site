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
export const UNIVERSITY_TYPES = ["state", "private"] as const;
/**
 * Burs/grant durumu (GÖREV 004, karar 6): üç ayrı durum. "unknown" hiçbir zaman "unavailable" sayılmaz.
 * Varsayılan yok: yazar durumu açıkça bildirir.
 */
export const SCHOLARSHIP_STATUSES = ["available", "unavailable", "unknown"] as const;
export type ScholarshipStatus = (typeof SCHOLARSHIP_STATUSES)[number];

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

/** Başlık + metin çifti: süreç adımı, SSS (başlık = soru), avantaj kartı. */
export const item = z.strictObject({ title: localized, text: localized });

/**
 * Sayfa bölümleri (src/content/sections/<kimlik>.json): ana sayfa ve ülke sayfalarındaki pazarlama metinleri.
 * Kimlik dosya adıdır ve SECTION_IDS listesinden biri olmalıdır (src/lib/integrity.ts denetler).
 */
export const SECTION_IDS = ["hero", "services", "why", "process", "faq", "stories", "cta"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

/**
 * Pazarlama metni yayın kuralı (PROJE.md §8: ChatGPT yazar → resmî verilerle karşılaştırılır → Miras onaylar → yayın).
 * "published" bölüm proje sahibinin onay tarihini (approvedAt) taşımalı. Olgusal iddia içeren bölüm kaynak da göstermeli.
 */
const approvedRules = (d: { status: string; approvedAt?: Date }, ctx: z.RefinementCtx) => {
  if (d.status === "published" && !d.approvedAt) {
    ctx.addIssue({
      code: "custom",
      path: ["approvedAt"],
      message: "Yayındaki bölüm proje sahibinin onay tarihini (approvedAt) içermeli; onaysız metin taslak kalır",
    });
  }
};

/**
 * Olgusal iddia kuralı (GÖREV 003 düzeltmesi): her bölüm `claims` alanında türünü açıkça bildirir.
 * - "none": yalnız Inter Edu'nun kendi hizmetini/yaklaşımını anlatır; dış dünya hakkında olgu içermez.
 * - "factual": sınav, burs, vize, kabul koşulu gibi doğrulanabilir bilgi içerir. Taslakta bile
 *   en az bir resmî kaynak zorunlu; yayında ayrıca resmî kaynaklarla son kontrol tarihi (verifiedAt) zorunlu.
 */
const factualRules = (
  d: { claims: string; status: string; sources: unknown[]; verifiedAt?: Date },
  ctx: z.RefinementCtx,
) => {
  if (d.claims !== "factual") return;
  if (d.sources.length === 0) {
    ctx.addIssue({ code: "custom", path: ["sources"], message: "Olgusal iddia içeren bölüm en az bir resmî kaynak göstermeli" });
  }
  if (d.status === "published" && !d.verifiedAt) {
    ctx.addIssue({
      code: "custom",
      path: ["verifiedAt"],
      message: "Olgusal iddia içeren yayındaki bölüm doğrulama tarihi (verifiedAt) içermeli",
    });
  }
};

export const section = z
  .strictObject({
    title: localized,
    intro: localized.optional(),
    items: z.array(item).default([]),
    /** Zorunlu ve varsayılansız: yazar bölümün olgusal iddia içerip içermediğini açıkça bildirmeli. */
    claims: z.enum(["none", "factual"]),
    sources: z.array(source).default([]),
    /** Olgusal bilgilerin resmî kaynaklarla son kontrol tarihi. "factual" bölüm için yayında zorunlu. */
    verifiedAt: isoDate.optional(),
    /** Proje sahibinin metni yazılı onayladığı tarih (PR yorumu). Yayın için zorunlu. */
    approvedAt: isoDate.optional(),
    /** Yalnız "stories": her hikâye için yayın izni alındığı belgelenmeli (PROJE.md §4). */
    consentDocumented: z.boolean().optional(),
    status,
  })
  .superRefine(approvedRules)
  .superRefine(factualRules);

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
      /** Başvuru süreci adımları (sırayla). Boşsa bölüm gösterilmez. */
      process: z.array(item).default([]),
      /** Sık sorulan sorular (title = soru, text = yanıt). Boşsa bölüm gösterilmez. */
      faq: z.array(item).default([]),
      /** Burs/grant ve maliyet: yalnız resmî kaynaktan doğrulanmış genel bilgi. Yoksa "hazırlanıyor" gösterilir. */
      scholarships: localized.optional(),
      costs: localized.optional(),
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
      /** Şehrin dilden bağımsız kimliği (katalog filtresi ve adres parametresi için; ör. "istanbul"). */
      citySlug: slug,
      type: z.enum(UNIVERSITY_TYPES),
      languages: z.array(z.enum(LANGUAGE_CODES)).min(1),
      levels: z.array(z.enum(LEVELS)).min(1),
      website: z.url({ protocol: /^https?$/ }),
      description: localized,
      /** Üniversiteye özgü başvuru koşulları (resmî kaynaktan). Yoksa sayfa ülkenin genel koşullarına yönlendirir. */
      admissionRequirements: localized.optional(),
      /** Ana sayfada "öne çıkan üniversiteler" bölümünde gösterilir (yalnız yayındaysa). */
      featured: z.boolean().default(false),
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
      /**
       * Program adresi: /{dil}/universities/{üniversite-slug}/{program-slug}/ (GÖREV 004, karar 5).
       * İki dilde aynı; aynı üniversite içinde benzersiz (src/lib/integrity.ts denetler).
       */
      slug,
      field: localized,
      level: z.enum(LEVELS),
      language: z.enum(LANGUAGE_CODES),
      duration: localized,
      /**
       * Bilinmiyorsa yazılmaz; sayfada "kesinleşecek" gösterilir. Uydurma ücret yazılmaz.
       * 0 yalnız resmî kaynakla doğrulanmış ücretsiz eğitim içindir (karar 3); bilinmeyen ücret 0 yazılmaz.
       * Katalogdaki ücret filtresine yalnız period "year" olan ücretler girer; dönemlik/toplam ücret çevrilmez.
       */
      tuition: z
        .strictObject({
          amount: z.number().nonnegative(),
          currency: z.enum(CURRENCIES),
          period: z.enum(["year", "semester", "total"]),
        })
        .optional(),
      academicYear: z.string().regex(/^(\d{4})[-–](\d{4})$/, "Biçim: 2026-2027").optional(),
      /** Burs/grant: durum zorunlu (karar 6); açıklama isteğe bağlı. */
      scholarship: z.strictObject({ status: z.enum(SCHOLARSHIP_STATUSES), note: localized.optional() }),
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

  return { country, university, program, article, section };
}
