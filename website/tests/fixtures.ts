// Testler için geçerli örnek kayıtlar (doğrulanmış, yayına hazır: kaynak + verifiedAt). Her test bunları kopyalayıp tek bir alanı bozar.
export const L = (s: string) => ({ kk: `${s} kk`, ru: `${s} ru` });
const seo = { title: L("t"), description: L("d") };
const src = { title: "Resmî kaynak", url: "https://example.edu/" };

export const validCountry = () => ({
  slug: "turkey",
  code: "TR",
  title: L("Türkiye"),
  description: L("açıklama"),
  educationSystem: L("sistem"),
  admissionRequirements: L("koşullar"),
  seo,
  sources: [src],
  verifiedAt: "2026-12-01",
  status: "published",
});

export const validUniversity = () => ({
  slug: "sakarya",
  name: "Sakarya Üniversitesi",
  country: "turkey",
  city: L("Sakarya"),
  citySlug: "sakarya",
  type: "state",
  languages: ["tr"],
  levels: ["bachelor"],
  website: "https://www.sakarya.edu.tr/",
  description: L("açıklama"),
  seo,
  sources: [src],
  verifiedAt: "2026-12-01",
  status: "published",
});

export const validProgram = () => ({
  university: "sakarya",
  slug: "international-relations",
  field: L("Uluslararası İlişkiler"),
  level: "bachelor",
  language: "tr",
  duration: L("4 yıl"),
  scholarship: { status: "unknown" },
  source: src,
  verifiedAt: "2026-12-01",
  status: "published",
});

export const validArticle = () => ({
  translationKey: "turkey-admission-steps",
  lang: "kk",
  slug: "turkiyaga-tusu",
  title: "Başlık",
  summary: "Özet",
  category: "admission",
  countries: ["turkey"],
  universities: ["sakarya"],
  publishedAt: "2026-12-10",
  sources: [src],
  verifiedAt: "2026-12-10",
  status: "published",
});
