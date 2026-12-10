// K09/K11: tasarım değişkenlerindeki metin renk çiftleri WCAG AA kontrastını (≥ 4.5:1) sağlıyor mu?
// Renkler doğrudan src/styles/global.css dosyasından okunur; değişken değişirse test de değişikliği görür.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/global.css", import.meta.url), "utf8");
const token = (name: string) => {
  const m = new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`).exec(css);
  assert.ok(m, `--${name} bulunamadı`);
  return m[1];
};
const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
export const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// [metin, zemin, nerede kullanılıyor]
const pairs: [string, string, string][] = [
  ["ie-navy", "ie-bg", "ana metin / başlıklar"],
  ["ie-navy", "ie-surface", "program kutuları"],
  ["ie-navy", "ie-warm-bg", "taslak uyarısı, durum notu"],
  ["ie-muted", "ie-bg", "ikincil metin"],
  ["ie-muted", "ie-surface", "ikincil metin, açık zemin"],
  ["ie-blue-text", "ie-bg", "bağlantılar"],
  ["ie-blue-text", "ie-surface", "bağlantılar, açık zemin"],
  ["ie-blue-text", "ie-surface-strong", "etkin dil"],
  ["ie-on-dark", "ie-navy", "alt bilgi, yön butonları"],
  ["ie-on-dark", "ie-blue-text", "birincil buton"],
];

for (const [fg, bg, where] of pairs) {
  test(`kontrast ${fg} / ${bg} (${where}) ≥ 4.5:1`, () => {
    const r = ratio(token(fg), token(bg));
    assert.ok(r >= 4.5, `${r.toFixed(2)}:1`);
    console.log(`    ${fg} ${token(fg)} / ${bg} ${token(bg)}: ${r.toFixed(2)}:1`);
  });
}
