// Sentetik test derlemesi (GÖREV 004, karar 4): içerik tests/fixtures/content/ klasöründen, çıktı dist-fixtures/.
// Yalnız katalog filtrelerini gerçek tarayıcıda ve site testinde sınamak içindir; yayına gitmez.
// Normal yayın (dist/) ve taslak önizleme (dist-drafts/) derlemeleri bu veriyi içermez (site testi denetler).
import { spawnSync } from "node:child_process";

const env = { ...process.env, INTEREDU_FIXTURES: "1" };
delete env.INTEREDU_SHOW_DRAFTS; // sentetik derleme yayın kurallarıyla: taslak sentetik kayıt görünmemeli
const r = spawnSync("npx", ["astro", "build", "--outDir", "dist-fixtures"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env,
});
process.exit(r.status ?? 1);
