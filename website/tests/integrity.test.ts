// K05/K12/K13/K15: kayıtlar arası kurallar (eksik başvuru, yinelenen slug, yayındaki kaydın taslağa bağlanması).
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkIntegrity, type IntegrityInput } from "../src/lib/integrity.ts";

const base = (): IntegrityInput => ({
  countries: [
    { id: "turkey", data: { slug: "turkey", code: "TR", status: "published" } },
    { id: "china", data: { slug: "china", code: "CN", status: "published" } },
  ],
  universities: [{ id: "sakarya", data: { slug: "sakarya", country: "turkey", status: "published" } }],
  programs: [{ id: "sakarya-ir", data: { university: "sakarya", status: "published" } }],
  articles: [
    {
      id: "kk/a",
      data: { lang: "kk", slug: "a", translationKey: "x", countries: ["turkey"], universities: ["sakarya"], status: "published" },
    },
    {
      id: "ru/a-ru",
      data: { lang: "ru", slug: "a-ru", translationKey: "x", countries: [{ id: "turkey" }], universities: [], status: "published" },
    },
  ],
});
const has = (errors: string[], part: string) =>
  assert.ok(errors.some((e) => e.includes(part)), `beklenen hata "${part}" yok: ${JSON.stringify(errors)}`);

test("geçerli içerikte hata yok", () => {
  assert.deepEqual(checkIntegrity(base()), []);
});

test("olmayan ülkeye başvuran üniversite yakalanır", () => {
  const d = base();
  d.universities[0].data.country = "japan";
  has(checkIntegrity(d), `olmayan bir kayda başvuruyor: "japan"`);
});

test("olmayan üniversiteye başvuran program yakalanır", () => {
  const d = base();
  d.programs[0].data.university = "bilkent";
  has(checkIntegrity(d), `"bilkent"`);
});

test("makalenin olmayan ülke/üniversite başvurusu yakalanır (Astro nesne biçimi dahil)", () => {
  const d = base();
  d.articles[1].data.countries = [{ id: "korea" }];
  d.articles[0].data.universities = ["yok"];
  const e = checkIntegrity(d);
  has(e, `"korea"`);
  has(e, `"yok"`);
});

test("yayındaki üniversite taslak ülkeye bağlanamaz (yayında bozuk bağlantı olurdu)", () => {
  const d = base();
  d.countries[0].data.status = "draft";
  has(checkIntegrity(d), "taslak durumundaki");
});

test("taslak kayıt taslağa bağlanabilir", () => {
  const d = base();
  d.countries[0].data.status = "draft";
  d.universities[0].data.status = "draft";
  d.programs[0].data.status = "draft";
  d.articles = [];
  assert.deepEqual(checkIntegrity(d), []);
});

test("yinelenen slug, ülke kodu ve aynı dilde yinelenen çeviri anahtarı yakalanır", () => {
  const d = base();
  d.countries[1].data.slug = "turkey";
  d.countries[1].data.code = "TR";
  d.articles.push({
    id: "kk/b",
    data: { lang: "kk", slug: "a", translationKey: "x", countries: [], universities: [], status: "published" },
  });
  const e = checkIntegrity(d);
  has(e, "Ülke slug");
  has(e, "Ülke kodu");
  has(e, "Makale slug");
  has(e, "çeviri anahtarı");
});

test("ayrılmış adres ülke slug'ı olamaz", () => {
  const d = base();
  d.countries[1].data.slug = "articles";
  has(checkIntegrity(d), "ayrılmış");
});

test("makalenin dili ile klasörü uyuşmalı", () => {
  const d = base();
  d.articles[0].data.lang = "ru";
  has(checkIntegrity(d), "klasöründe");
});

test("bölüm (sections) adı yalnız izin verilen listeden olabilir", () => {
  const d = base();
  d.sections = [
    { id: "why", data: { status: "draft" } },
    { id: "hero", data: { status: "published" } },
  ];
  assert.deepEqual(checkIntegrity(d), []);
  d.sections.push({ id: "pricing", data: { status: "draft" } });
  has(checkIntegrity(d), "bilinmeyen bölüm adı");
});

test("öğrenci hikâyeleri yayın izni belgelenmeden yayınlanamaz; taslak olabilir", () => {
  const d = base();
  d.sections = [{ id: "stories", data: { status: "draft" } }];
  assert.deepEqual(checkIntegrity(d), []);
  d.sections = [{ id: "stories", data: { status: "published" } }];
  has(checkIntegrity(d), "yayın izni");
  d.sections = [{ id: "stories", data: { status: "published", consentDocumented: true } }];
  assert.deepEqual(checkIntegrity(d), []);
});
