// K06/K07: adresler ve dil eşleştirmesi; eksik çeviride boş/yanlış sayfaya gidilmez.
import { test } from "node:test";
import assert from "node:assert/strict";
import { alternates, paths, sameSlugAlternates, t, LANGS } from "../src/i18n/index.ts";

test("iki dil tanımlı, varsayılan kk", () => {
  assert.deepEqual([...LANGS], ["kk", "ru"]);
});

test("arayüz çevirilerinde iki dilin anahtarları aynı ve boş değer yok", () => {
  const keys = (o: object, p = ""): string[] =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" && !Array.isArray(v) ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
  assert.deepEqual(keys(t("kk")).sort(), keys(t("ru")).sort());
  for (const l of LANGS) {
    const walk = (o: object): void =>
      Object.values(o).forEach((v) => (typeof v === "string" ? assert.ok(v.trim(), "boş çeviri") : walk(v)));
    walk(t(l));
  }
});

test("adresler okunabilir ve sonu / ile biter", () => {
  assert.equal(paths.country("kk", "turkey"), "/kk/turkey/");
  assert.equal(paths.university("ru", "sakarya"), "/ru/universities/sakarya/");
  assert.equal(paths.article("kk", "x"), "/kk/articles/x/");
});

test("makale çevirisi varsa dil geçişi çeviriye gider", () => {
  const a = alternates({ kk: "/kk/articles/a/", ru: "/ru/articles/a-ru/" }, paths.articles);
  assert.deepEqual(a, [
    { lang: "kk", href: "/kk/articles/a/", exact: true },
    { lang: "ru", href: "/ru/articles/a-ru/", exact: true },
  ]);
});

test("çeviri yoksa o dilin makale listesine gidilir (boş/yanlış sayfa yok)", () => {
  const a = alternates({ kk: "/kk/articles/a/" }, paths.articles);
  assert.deepEqual(a[1], { lang: "ru", href: "/ru/articles/", exact: false });
});

test("ortak veri (ülke/üniversite) her dilde aynı slug ile eşleşir", () => {
  assert.deepEqual(
    sameSlugAlternates(paths.university, "blcu").map((x) => x.href),
    ["/kk/universities/blcu/", "/ru/universities/blcu/"],
  );
});
