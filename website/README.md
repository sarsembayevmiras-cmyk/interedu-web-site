# Inter Edu — SEO sitesi (`website/`)

Inter Edu'nun herkese açık, Kazakça ve Rusça SEO sitesi. Astro ile statik HTML üretir.

**Bu klasör kök dizindeki CRM'den tamamen bağımsızdır.** Kendi `package.json`, kendi bağımlılıkları (npm) ve kendi derlemesi var. CRM dosyalarını kullanmaz ve değiştirmez. CRM'yi çalıştırmak için kök dizindeki `README.md` dosyasına bakın.

Proje kararları: [`../docs/PROJE.md`](../docs/PROJE.md) · Güncel durum: [`../docs/DURUM.md`](../docs/DURUM.md)

## Gerekenler

- Node.js **>=22.13.0** (npm Node ile birlikte gelir)
- Astro `7.3.8` (sürüm sabitlendi; nedeni `docs/DURUM.md` dosyasında)

## Kurulum ve çalıştırma

```sh
cd website
npm ci             # bağımlılıkları package-lock.json'a göre kurar
npm run dev        # geliştirme sunucusu: http://127.0.0.1:4321/
```

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu, değişiklikler anında görünür |
| `npm run build` | Statik siteyi `website/dist/` klasörüne üretir |
| `npm run preview` | Derlenmiş siteyi yerelde sunar: http://127.0.0.1:4321/ |
| `npm run check` | Astro ve TypeScript tip kontrolü |
| `npm test` | Tip kontrolü + derleme + duman testi (`scripts/smoke-test.mjs`) |

## Adresler

| Adres | İçerik |
| --- | --- |
| `/` | Varsayılan dile (`/kk/`) yönlendirir |
| `/kk/` | Kazakça başlangıç sayfası |
| `/ru/` | Rusça başlangıç sayfası |

## Klasör yapısı

```
website/
  astro.config.mjs     Astro ayarları (diller: kk, ru)
  src/i18n/ui.json     Arayüz metinleri (iki dil)
  src/layouts/         Ortak sayfa iskeleti (başlık, dil geçişi)
  src/pages/           Sayfalar: index (yönlendirme), kk/, ru/
  public/              Doğrudan sunulan dosyalar (robots.txt, favicon)
  scripts/smoke-test.mjs  Derleme sonrası temel kontroller
```

## Bilinen ortam notları

- Site yayından önce **arama motorlarına kapalıdır** (`noindex` ve `robots.txt`). Yayın görevinde açılacak.
- Domain henüz alınmadı. Alınınca `astro.config.mjs` içindeki `site` ayarı doldurulacak (sitemap ve hreflang için).
- Henüz form, CRM bağlantısı, analitik veya istemci JavaScript'i yok.
- Gizli bilgiler (`.env`, API anahtarları) asla depoya eklenmez. Gerekirse değer içermeyen `.env.example` kullanılır.
