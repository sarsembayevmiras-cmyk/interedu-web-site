// K13: hangi içerik hangi derlemede görünür? (src/lib/visibility.ts)
import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldShowDrafts, visibleEntries } from "../src/lib/visibility.ts";

const e = (id: string, status: "draft" | "published") => ({ id, data: { status } });
const list = [e("a", "published"), e("b", "draft"), e("c", "draft")];

test("yayın derlemesi yalnız published içeriği alır", () => {
  assert.deepEqual(visibleEntries(list, false).map((x) => x.id), ["a"]);
});

test("taslak önizleme ve dev sunucusu tüm içeriği alır", () => {
  assert.deepEqual(visibleEntries(list, true).map((x) => x.id), ["a", "b", "c"]);
});

test("hepsi taslaksa yayın derlemesi boş liste alır (hata yok)", () => {
  assert.deepEqual(visibleEntries([e("b", "draft")], false), []);
  assert.deepEqual(visibleEntries([], false), []);
});

test("taslaklar yalnız dev'de veya INTEREDU_SHOW_DRAFTS=1 ile gösterilir", () => {
  assert.equal(shouldShowDrafts(false, {}), false);
  assert.equal(shouldShowDrafts(false, { INTEREDU_SHOW_DRAFTS: "0" }), false);
  assert.equal(shouldShowDrafts(false, { INTEREDU_SHOW_DRAFTS: "true" }), false);
  assert.equal(shouldShowDrafts(false, { INTEREDU_SHOW_DRAFTS: "1" }), true);
  assert.equal(shouldShowDrafts(true, {}), true);
});
