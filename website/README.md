# Inter Edu — SEO sitesi (`website/`)

Inter Edu'nun herkese açık, Kazakça ve Rusça SEO sitesi. Astro ile statik HTML üretir.

**Bu klasör kök dizindeki CRM'den tamamen bağımsızdır.** Kendi `package.json`, kendi bağımlılıkları (npm) ve kendi derlemesi var. CRM dosyalarını kullanmaz ve değiştirmez. CRM'yi çalıştırmak için kök dizindeki `README.md` dosyasına bakın.

Proje kararları: [`../docs/PROJE.md`](../docs/PROJE.md) · Güncel durum: [`../docs/DURUM.md`](../docs/DURUM.md)

## Gerekenler

- Node.js **>=22.23.4** (önerilen `22.23.5`, bkz. `.node-version`; npm Node ile birlikte gelir)
- Astro `7.4.14` (sürüm sabit; proje sahibi onayı 10.12.2026, bkz. `docs/DURUM.md`)

## Kurulum ve çalıştırma

```sh
cd website
npm ci             # bağımlılıkları package-lock.json'a göre kurar
npm run dev        # geliştirme sunucusu (taslaklar dahil): http://127.0.0.1:4321/
```

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu; değişiklikler anında görünür, **taslaklar görünür** |
| `npm run build` | Yayın derlemesi → `dist/` (**taslaklar hariç**) |
| `npm run preview` | `dist/` klasörünü yerelde sunar: http://127.0.0.1:4321/ |
| `npm run build:drafts` | Taslak önizleme derlemesi → `dist-drafts/` (taslaklar dahil, sayfada "Жоба / Черновик" uyarısı) |
| `npm run preview:drafts` | `dist-drafts/` klasörünü yerelde sunar |
| `npm run check` | Astro ve TypeScript tip kontrolü |
| `npm run test:unit` | Birim testleri (`tests/`): şemalar, hatalı veri, ilişkiler, dil eşleştirmesi, renk kontrastı |
| `npm test` | Hepsi: tip kontrolü → birim testleri → yayın derlemesi → duman testi → site testi → taslak derlemesi → site testi |

## Adresler

| Adres | İçerik |
| --- | --- |
| `/` | Varsayılan dile (`/kk/`) yönlendirir |
| `/kk/`, `/ru/` | Başlangıç sayfası (nihai ana sayfa sonraki görevde) |
| `/{dil}/{ülke}/` | Ülke sayfası (ör. `/kk/turkey/`, `/ru/china/`) |
| `/{dil}/universities/` | Üniversite listesi |
| `/{dil}/universities/{slug}/` | Üniversite ve programları (ör. `/ru/universities/sakarya/`) |
| `/{dil}/articles/` | Makale listesi |
| `/{dil}/articles/{slug}/` | Makale; slug dile göre farklı olabilir (ör. `/kk/articles/turkiyaga-tusu-qadamdary/`) |

## İçerik nasıl düzenlenir

İçerik kod değil, `src/content/` altındaki dosyalardır. Yönetim paneli (sonraki görev) de bu dosyaları düzenleyecek.

| Tür | Dosya | Not |
| --- | --- | --- |
| Ülke | `src/content/countries/<kimlik>.json` | İki dil aynı dosyada (`"kk"`, `"ru"`) |
| Üniversite | `src/content/universities/<kimlik>.json` | `"country": "turkey"` → ülkenin kimliği |
| Program | `src/content/programs/<kimlik>.json` | `"university": "sakarya"` → üniversitenin kimliği |
| Makale | `src/content/articles/kk/<ad>.md`, `.../ru/<ad>.md` | Her dil ayrı dosya; **aynı `translationKey`** ile eşleşir |

- **Kimlik** dosya adıdır (uzantısız). İlişkiler kimlikle kurulur; `slug` yalnız sayfa adresidir.
- **Durum:** `"status": "draft"` (taslak) veya `"published"` (yayında). Taslaklar `npm run build` çıktısına girmez.
- **Yayındaki kayıt** en az bir resmî kaynak (`sources`) içermeli ve taslak bir kayda bağlanamaz.
- **Doğrulama tarihi** (`verifiedAt`, `YYYY-AA-GG`) yalnız bilgi resmî kaynaktan kontrol edildiğinde yazılır; yoksa sayfada "henüz doğrulanmadı" görünür.
- **Ücret ve burs** bilinmiyorsa yazılmaz; sayfada "Нақтыланады / Уточняется" görünür. Ücret yazılırsa akademik yıl zorunludur. **Uydurma ücret, burs, sıralama veya garanti yazılmaz.**
- Alanların tam listesi ve kuralları: `src/content/schemas.ts`. Hatalı veri (eksik çeviri, yanlış tarih, olmayan kayda başvuru, yinelenen slug) derlemeyi durdurur ve hatayı Türkçe açıklar.

## Klasör yapısı

```
website/
  astro.config.mjs          Astro ayarları (diller: kk, ru; trailingSlash: always)
  src/content.config.ts     İçerik koleksiyonları (Astro Content Collections)
  src/content/schemas.ts    Alan tanımları ve doğrulama kuralları
  src/content/…             İçerik dosyaları (yukarıdaki tablo)
  src/lib/integrity.ts      Kayıtlar arası denetim (eksik başvuru, yinelenen slug, taslağa bağlanma)
  src/lib/content.ts        Sayfaların içerik erişimi, taslak filtresi
  src/i18n/                 Arayüz metinleri (ui.json) ve dil yardımcıları (adresler, dil eşleştirmesi)
  src/styles/global.css     Ortak tasarım değişkenleri (renk, yazı, boşluk, odak)
  src/components/           Header, Footer, Navigation, LanguageSwitcher, Container, Breadcrumbs,
                            Button, Card, SEO, SourceList, DraftNotice
  src/layouts/Base.astro    Ortak sayfa düzeni
  src/pages/                Sayfalar ([lang]/…, 404, kök yönlendirme)
  public/                   Doğrudan sunulan dosyalar (robots.txt, favicon)
  tests/                    Birim testleri (node --test)
  scripts/smoke-test.mjs    Temel derleme kontrolleri (GÖREV 001'den, 20 kontrol)
  scripts/site-test.mjs     Derlenmiş sitenin kapsamlı testi (bağlantılar, dil, taslak, SEO, erişilebilirlik)
  scripts/build-drafts.mjs  Taslak önizleme derlemesi
```

## Bilinen ortam notları

- Site yayından önce **arama motorlarına kapalıdır** (`noindex` ve `robots.txt`). Yayın görevinde açılacak.
- Domain henüz alınmadı. Alınınca `astro.config.mjs` içindeki `site` ayarı doldurulacak; canonical ve hreflang etiketleri o zaman otomatik üretilir (`src/components/SEO.astro`). Domain yokken sahte adres veya sitemap üretilmez.
- Henüz form, CRM bağlantısı, analitik veya istemci JavaScript'i yok.
- Örnek içerikler (2 ülke, 2 üniversite, 2 program, 2 makale) Miras'ın onayını bekleyen taslak metinlerdir; doğrulama tarihi bu yüzden boştur.
- Gizli bilgiler (`.env`, API anahtarları) asla depoya eklenmez.
