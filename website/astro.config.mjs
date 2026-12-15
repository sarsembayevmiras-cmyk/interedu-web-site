// Inter Edu SEO sitesi — Astro yapılandırması.
// Bu proje kök dizindeki CRM'den bağımsızdır (bkz. website/README.md).
import { defineConfig } from "astro/config";

export default defineConfig({
  // Domain henüz alınmadı. Alınınca buraya yazılacak (sitemap ve hreflang için gerekli):
  // site: "https://ornek.kz",
  // Çıktı türü varsayılan olarak statiktir (her sayfa önceden HTML üretilir).
  // Sentetik test derlemesi (INTEREDU_FIXTURES=1, scripts/build-fixtures.mjs) ayrı önbellek kullanır:
  // içerik deposu normal derlemeyle paylaşılmaz, sentetik kayıt normal derlemeye taşınamaz.
  ...(process.env.INTEREDU_FIXTURES === "1" ? { cacheDir: "./node_modules/.astro-fixtures" } : {}),
  trailingSlash: "always",
  i18n: {
    locales: ["kk", "ru"],
    defaultLocale: "kk",
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  server: { port: 4321, host: "127.0.0.1" },
  devToolbar: { enabled: false },
});
