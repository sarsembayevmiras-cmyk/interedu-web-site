// K04/K05: dört içerik türünün şeması geçerli veriyi kabul, hatalı veriyi ret ediyor mu?
import { test } from "node:test";
import assert from "node:assert/strict";
import { z } from "astro/zod";
import { makeSchemas } from "../src/content/schemas.ts";
import { validArticle, validCountry, validProgram, validUniversity } from "./fixtures.ts";

// Testte başvurular düz metin kimliktir; var olup olmadıkları integrity.test.ts'de denetlenir.
const s = makeSchemas(() => z.string());

const fails = (schema: z.ZodType, data: unknown, path: string) => {
  const r = schema.safeParse(data);
  assert.equal(r.success, false, `geçersiz veri kabul edildi (${path})`);
  const paths = r.error!.issues.map((i) => i.path.join("."));
  assert.ok(paths.includes(path), `beklenen hata yolu "${path}", gelen: ${JSON.stringify(paths)}`);
};
const ok = (schema: z.ZodType, data: unknown) => {
  const r = schema.safeParse(data);
  assert.ok(r.success, r.success ? "" : JSON.stringify(r.error.issues, null, 1));
};

test("geçerli örnek kayıtlar kabul edilir (dört içerik türü)", () => {
  ok(s.country, validCountry());
  ok(s.university, validUniversity());
  ok(s.program, validProgram());
  ok(s.article, validArticle());
});

test("ülke: eksik çeviri (ru yok) reddedilir", () => {
  const c = validCountry();
  fails(s.country, { ...c, title: { kk: "Türkiye" } }, "title.ru");
});

test("ülke: boş metin, yanlış kod, yanlış slug reddedilir", () => {
  fails(s.country, { ...validCountry(), description: { kk: "  ", ru: "x" } }, "description.kk");
  fails(s.country, { ...validCountry(), code: "TUR" }, "code");
  fails(s.country, { ...validCountry(), slug: "Türkiye" }, "slug");
});

test("tanımsız alan (yazım hatası) reddedilir", () => {
  fails(s.country, { ...validCountry(), titel: "x" }, "");
});

test("yayındaki kayıt kaynaksız olamaz; taslak olabilir", () => {
  fails(s.country, { ...validCountry(), sources: [] }, "sources");
  ok(s.country, { ...validCountry(), sources: [], status: "draft" });
});

test("doğrulanmamış içerik (verifiedAt yok) yayına alınamaz; taslak kalabilir — dört tür", () => {
  const unverified = <T extends object>(x: T) => {
    const { verifiedAt: _, ...rest } = x as T & { verifiedAt?: unknown };
    return rest;
  };
  fails(s.country, unverified(validCountry()), "verifiedAt");
  fails(s.university, unverified(validUniversity()), "verifiedAt");
  fails(s.program, unverified(validProgram()), "verifiedAt");
  fails(s.article, unverified(validArticle()), "verifiedAt");
  ok(s.country, { ...unverified(validCountry()), status: "draft" });
  ok(s.university, { ...unverified(validUniversity()), status: "draft" });
  ok(s.program, { ...unverified(validProgram()), status: "draft" });
  ok(s.article, { ...unverified(validArticle()), status: "draft" });
});

test("kaynak adresi https olmalı; durum yalnız draft/published", () => {
  fails(s.university, { ...validUniversity(), sources: [{ title: "x", url: "http://x.edu/" }] }, "sources.0.url");
  fails(s.university, { ...validUniversity(), status: "yayinda" }, "status");
});

test("üniversite: dil/seviye listesi boş olamaz, bilinmeyen değer kabul edilmez", () => {
  fails(s.university, { ...validUniversity(), languages: [] }, "languages");
  fails(s.university, { ...validUniversity(), levels: ["lisans"] }, "levels.0");
  fails(s.university, { ...validUniversity(), type: "vakıf" }, "type");
});

test("üniversite: görsel verilirse alt metin ve lisans zorunlu", () => {
  const image = { src: "/img/a.jpg", alt: { kk: "a" }, license: "CC BY 4.0", credit: "x" };
  fails(s.university, { ...validUniversity(), image }, "image.alt.ru");
  const noLicense = { src: "/img/a.jpg", alt: { kk: "a", ru: "a" }, credit: "x" };
  fails(s.university, { ...validUniversity(), image: noLicense }, "image.license");
});

test("program: ücret zorunlu değil (bilinmiyorsa yazılmaz)", () => {
  ok(s.program, validProgram());
});

test("GÖREV 004: program slug zorunlu ve slug biçiminde", () => {
  const { slug: _, ...noSlug } = validProgram();
  fails(s.program, noSlug, "slug");
  fails(s.program, { ...validProgram(), slug: "Uluslararası İlişkiler" }, "slug");
});

test("GÖREV 004: burs durumu üç değerden biri, zorunlu ve varsayılansız; açıklama isteğe bağlı", () => {
  const { scholarship: _, ...none } = validProgram();
  fails(s.program, none, "scholarship");
  fails(s.program, { ...validProgram(), scholarship: {} }, "scholarship.status");
  fails(s.program, { ...validProgram(), scholarship: { status: "yes" } }, "scholarship.status");
  // Eski biçim (yalnız metin) artık kabul edilmez: durum açıkça yazılmalı.
  fails(s.program, { ...validProgram(), scholarship: { kk: "бар", ru: "есть" } }, "scholarship.status");
  for (const status of ["available", "unavailable", "unknown"]) ok(s.program, { ...validProgram(), scholarship: { status } });
  ok(s.program, { ...validProgram(), scholarship: { status: "available", note: { kk: "Түркия гранты", ru: "Türkiye Bursları" } } });
});

test("GÖREV 004: doğrulanmış ücretsiz eğitim 0 olarak yazılabilir; negatif ücret reddedilir", () => {
  ok(s.program, { ...validProgram(), tuition: { amount: 0, currency: "USD", period: "year" }, academicYear: "2026-2027" });
  fails(s.program, { ...validProgram(), tuition: { amount: 0, currency: "USD", period: "year" } }, "academicYear");
});

test("GÖREV 004: üniversite şehir kimliği zorunlu ve slug biçiminde; başvuru koşulları isteğe bağlı (iki dil)", () => {
  const { citySlug: _, ...noCity } = validUniversity();
  fails(s.university, noCity, "citySlug");
  fails(s.university, { ...validUniversity(), citySlug: "İstanbul" }, "citySlug");
  ok(s.university, { ...validUniversity(), admissionRequirements: { kk: "a", ru: "a" } });
  fails(s.university, { ...validUniversity(), admissionRequirements: { kk: "a" } }, "admissionRequirements.ru");
});

test("program: ücret yazıldıysa akademik yıl zorunlu; ücret negatif olamaz; para birimi listede", () => {
  const tuition = { amount: 1000, currency: "USD", period: "year" };
  fails(s.program, { ...validProgram(), tuition }, "academicYear");
  ok(s.program, { ...validProgram(), tuition, academicYear: "2026-2027" });
  fails(s.program, { ...validProgram(), tuition: { ...tuition, amount: -5 }, academicYear: "2026-2027" }, "tuition.amount");
  fails(s.program, { ...validProgram(), tuition: { ...tuition, currency: "TL" }, academicYear: "2026-2027" }, "tuition.currency");
});

test("program: akademik yıl ardışık iki yıl olmalı; tarih biçimi denetlenir", () => {
  fails(s.program, { ...validProgram(), academicYear: "2026-2028" }, "academicYear");
  fails(s.program, { ...validProgram(), dates: [{ label: { kk: "a", ru: "a" }, date: "10.12.2026" }] }, "dates.0.date");
});

test("makale: dil yalnız kk/ru; güncelleme tarihi yayından önce olamaz", () => {
  fails(s.article, { ...validArticle(), lang: "tr" }, "lang");
  fails(s.article, { ...validArticle(), updatedAt: "2026-12-01" }, "updatedAt");
  ok(s.article, { ...validArticle(), updatedAt: "2026-12-11" });
});

test("makale: YAML'ın ürettiği tarih nesnesi de kabul edilir", () => {
  ok(s.article, { ...validArticle(), publishedAt: new Date("2026-12-10T00:00:00Z") });
});
