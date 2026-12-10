// Taslak önizleme derlemesi: taslaklar dahil, ayrı klasöre (dist-drafts/). Yayına gitmez.
// Çalıştırma: npm run build:drafts, ardından npm run preview:drafts
import { spawnSync } from "node:child_process";

const r = spawnSync("npx", ["astro", "build", "--outDir", "dist-drafts"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, INTEREDU_SHOW_DRAFTS: "1" },
});
process.exit(r.status ?? 1);
