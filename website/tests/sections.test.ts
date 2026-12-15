// GÖREV 003 — K03/K04/K05/K13: sayfa bölümleri (pazarlama metni) ve ülke sayfası alanlarının şeması.
import { test } from "node:test";
import assert from "node:assert/strict";
import { z } from "astro/zod";
import { makeSchemas, section } from "../src/content/schemas.ts";
import { L, validCountry } from "./fixtures.ts";

const s = makeSchemas(() => z.string());
const issues = (schema: z.ZodType, data: unknown) => {
  const r = schema.safeParse(data);
  return r.success ? [] : r.error.issues.map((i) => i.path.join("."));
};
const item = { title: L("başlık"), text: L("metin") };
const validSection = () => ({ title: L("Neden"), items: [item], claims: "none", status: "published", approvedAt: "2026-12-10" });

test("onaylı bölüm (approvedAt) yayınlanabilir; onaysız bölüm yalnız taslak olabilir", () => {
  assert.deepEqual(issues(section, validSection()), []);
  const { approvedAt: _, ...unapproved } = validSection();
  assert.ok(issues(section, unapproved).includes("approvedAt"));
  assert.deepEqual(issues(section, { ...unapproved, status: "draft" }), []);
});

test("bölüm: iki dil zorunlu, öğe başlık+metin içerir, tanımsız alan reddedilir", () => {
  assert.ok(issues(section, { ...validSection(), title: { kk: "x" } }).includes("title.ru"));
  assert.ok(issues(section, { ...validSection(), items: [{ title: L("x") }] }).includes("items.0.text"));
  assert.ok(issues(section, { ...validSection(), button: "x" }).includes(""));
});

test("bölüm: kaynak https olmalı; öğe listesi verilmezse boş", () => {
  assert.ok(issues(section, { ...validSection(), sources: [{ title: "x", url: "http://x.kz/" }] }).includes("sources.0.url"));
  const r = section.safeParse({ title: L("x"), claims: "none", status: "draft" });
  assert.ok(r.success && r.data.items.length === 0);
});

test("ülke: süreç ve SSS isteğe bağlı (varsayılan boş); verilirse iki dilde başlık+metin", () => {
  const r = s.country.safeParse(validCountry());
  assert.ok(r.success && r.data.process.length === 0 && r.data.faq.length === 0);
  assert.deepEqual(issues(s.country, { ...validCountry(), process: [item], faq: [item] }), []);
  assert.ok(issues(s.country, { ...validCountry(), faq: [{ title: L("q"), text: { kk: "a" } }] }).includes("faq.0.text.ru"));
});

test("ülke: burs ve maliyet isteğe bağlı; verilirse iki dil zorunlu", () => {
  assert.deepEqual(issues(s.country, { ...validCountry(), scholarships: L("x"), costs: L("y") }), []);
  assert.ok(issues(s.country, { ...validCountry(), costs: { ru: "y" } }).includes("costs.kk"));
});

test("üniversite: featured varsayılan false", () => {
  const r = s.university.safeParse({
    slug: "u", name: "U", country: "turkey", city: L("c"), citySlug: "c", type: "state", languages: ["tr"], levels: ["bachelor"],
    website: "https://u.edu/", description: L("d"), seo: { title: L("t"), description: L("d") },
    sources: [{ title: "s", url: "https://u.edu/" }], status: "draft",
  });
  assert.ok(r.success && r.data.featured === false);
});

// GÖREV 003 düzeltmesi (ChatGPT madde 6): olgusal iddia içeren bölüm kaynak ve doğrulama tarihi göstermeli.
const src = [{ title: "ÖSYM", url: "https://www.osym.gov.tr/" }];

test("bölüm: claims alanı zorunlu ve yalnız none/factual olabilir", () => {
  const { claims: _, ...noClaims } = validSection();
  assert.ok(issues(section, noClaims).includes("claims"));
  assert.ok(issues(section, { ...validSection(), claims: "maybe" }).includes("claims"));
});

test("olgusal bölüm: taslakta bile en az bir kaynak zorunlu", () => {
  const draft = { ...validSection(), claims: "factual", status: "draft" };
  assert.ok(issues(section, draft).includes("sources"));
  assert.deepEqual(issues(section, { ...draft, sources: src }), []);
});

test("olgusal bölüm: yayında doğrulama tarihi (verifiedAt) ve onay (approvedAt) zorunlu", () => {
  const pub = { ...validSection(), claims: "factual", sources: src };
  assert.ok(issues(section, pub).includes("verifiedAt"));
  assert.deepEqual(issues(section, { ...pub, verifiedAt: "2026-12-15" }), []);
  const { approvedAt: _, ...unapproved } = { ...pub, verifiedAt: "2026-12-15" };
  assert.ok(issues(section, unapproved).includes("approvedAt"));
});

test("olgusal olmayan bölüm: kaynak ve doğrulama tarihi istenmez", () => {
  assert.deepEqual(issues(section, validSection()), []);
});
