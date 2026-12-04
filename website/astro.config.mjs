// Inter Edu SEO sitesi — Astro yapılandırması.
// Bu proje kök dizindeki CRM'den bağımsızdır (bkz. website/README.md).
import { defineConfig } from "astro/config";

export default defineConfig({
  // Domain henüz alınmadı. Alınınca buraya yazılacak (sitemap ve hreflang için gerekli):
  // site: "https://ornek.kz",
  // Çıktı türü varsayılan olarak statiktir (her sayfa önceden HTML üretilir).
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
