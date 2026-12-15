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
| `npm run build:fixtures` | **Sentetik test derlemesi** → `dist-fixtures/`: içerik `tests/fixtures/content/` klasöründen (uydurma, `FIXTURE` etiketli). Yalnız katalog filtrelerini sınamak için; yayına gitmez |
| `npm run preview:fixtures` | `dist-fixtures/` klasörünü yerelde sunar |
| `npm run check` | Astro ve TypeScript tip kontrolü |
| `npm run test:unit` | Birim testleri (`tests/`): şemalar, hatalı veri, ilişkiler, dil eşleştirmesi, renk kontrastı |
| `npm test` | Hepsi: tip kontrolü → birim testleri → yayın derlemesi → duman testi → site testi → taslak derlemesi → site testi → sentetik derleme → site testi |

## Adresler

| Adres | İçerik |
| --- | --- |
| `/` | Varsayılan dile (`/kk/`) yönlendirir |
| `/kk/`, `/ru/` | Ana sayfa: giriş (hero), yönler, Neden Inter Edu, süreç, öne çıkan üniversiteler, öğrenci hikâyeleri (yalnız izinli), SSS, son makaleler, başvuru çağrısı (CTA). İçeriği olmayan bölüm gösterilmez |
| `/{dil}/{ülke}/` | Ülke sayfası (ör. `/kk/turkey/`, `/ru/china/`): eğitim sistemi ve seviyeler, başvuru şartları, süreç, üniversiteler, burs/maliyet, SSS, ilgili makaleler, kaynaklar, CTA |
| `/{dil}/universities/` | **Üniversite kataloğu**: kartlar (ülke, şehir, tür, seviyeler, diller, program sayısı, yıllık ücret, burs) ve arama/filtreler. Filtre durumu adreste: `?q=&country=&city=&type=&level=&language=&program=&scholarship=&currency=&min=&max=` |
| `/{dil}/universities/{slug}/` | Üniversite: tanıtım, bilgiler, başvuru koşulları, programlar, kaynaklar, CTA (ör. `/ru/universities/sakarya/`) |
| `/{dil}/universities/{üniversite}/{program}/` | Program: seviye, dil, süre, ücret, akademik yıl, burs, kabul şartları, tarihler, kaynak, CTA (ör. `/kk/universities/sakarya/international-relations/`). İki dilde aynı slug |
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
| Ana sayfa bölümü (pazarlama metni) | `src/content/sections/<bölüm>.json` | Dosya adı: `hero`, `services`, `why`, `process`, `faq`, `stories`, `cta`. Başlık, giriş, öğeler (`title` + `text`) iki dilde; `claims` (`none` / `factual`) zorunlu |

- **Kimlik** dosya adıdır (uzantısız). İlişkiler kimlikle kurulur; `slug` yalnız sayfa adresidir.
- **Durum:** `"status": "draft"` (taslak) veya `"published"` (yayında). Taslaklar `npm run build` çıktısına (`dist/`) hiç girmez: sayfası, menü bağlantısı, kartı, başlığı yoktur. Yalnız `npm run dev` ve `npm run build:drafts` ile görünür.
- **Yeni içerik her zaman `draft` olarak eklenir.** Doğrulanmamış içerik yayına alınamaz: `published` kayıt en az bir resmî kaynak (`sources`) ve doğrulama tarihi (`verifiedAt`, `YYYY-AA-GG`) içermek zorundadır; eksikse derleme durur.
- Yayındaki kayıt taslak bir kayda bağlanamaz (ör. yayındaki üniversitenin ülkesi de yayında olmalı); bağlanırsa derleme durur.
- Bir koleksiyonda yayında kayıt yoksa liste sayfası "hazırlanıyor" açıklaması gösterir; menüde o ülkenin bağlantısı çıkmaz.

- **Ülke sayfasının ek alanları:** `process` (süreç adımları), `faq` (soru = `title`, yanıt = `text`), `scholarships` ve `costs` (yalnız resmî kaynaktan doğrulanmış genel bilgi; yazılmazsa sayfada "hazırlanıyor" görünür, rakam uydurulmaz). Üniversitede `"featured": true` → ana sayfada öne çıkar.
- **Pazarlama metinleri** (`sections/`): yayın için proje sahibinin onay tarihi `approvedAt` zorunludur; onaysız metin `draft` kalır ve yayın derlemesinde o bölüm hiç görünmez. Taslak önizlemede "Мәтін жобасы / Черновик текста" işaretiyle görünür. Şirket hakkında olgusal iddia (kuruluş yılı, öğrenci sayısı) kanıtlanmadan yazılmaz (PROJE.md §4).
- **Olgusal iddia kuralı** (`claims`): her bölüm dosyası olgusal iddia içerip içermediğini açıkça yazar. `"claims": "none"` yalnız Inter Edu'nun kendi hizmetini ve yaklaşımını anlatan metin içindir. Sınav, burs, vize, kabul koşulu, yaş sınırı, tarih gibi doğrulanabilir bilgi içeren bölüm `"claims": "factual"` olur: taslakta bile en az bir resmî kaynak (`sources`) zorunludur, yayında ayrıca resmî kaynaklarla son kontrol tarihi (`verifiedAt`) zorunludur. Kaynaklar bölümün sonunda listelenir. Kural `src/content/schemas.ts` içinde, derleme sırasında uygulanır.
- **Öğrenci hikâyeleri** (`sections/stories.json`): yalnız öğrencinin yazılı yayın izniyle; yayında `"consentDocumented": true` zorunlu. Dosya yoksa bölüm gösterilmez.
- **Başvuru çağrısı (CTA):** gerçek form henüz yok. CTA formun açılmadığını açıkça yazar ve yalnız çalışan sayfalara (üniversiteler, makaleler) bağlantı verir; form, girdi alanı, `href="#"` veya sahte "gönderildi" mesajı yoktur (site testi denetler).

### İçeriği yayına alma (doğrulama süreci)

1. **Taslak hazırlanır:** `"status": "draft"`, `verifiedAt` yok. `npm run dev` veya `npm run build:drafts && npm run preview:drafts` ile "Жоба / Черновик" uyarısıyla önizlenir.
2. **Kaynak kontrolü:** Her bilgi `sources` içindeki resmî sayfayla (üniversite, bakanlık, resmî burs portalı) karşılaştırılır. Kaynakta olmayan bilgi silinir; ücret, burs, sıralama veya garanti uydurulmaz.
3. **Proje sahibi onayı:** Miras metni ve kaynakları kontrol edip yayına uygun olduğunu yazılı olarak (PR yorumunda) onaylar. Pazarlama metinleri (`sections/`) için akış: ChatGPT taslağı → Miras onayı → `approvedAt`.
4. **Yayına alma:** Aynı PR'da `"status": "published"` ve `"verifiedAt": "<kontrol tarihi>"` yazılır. İlişkili kayıtlar (ör. üniversite → ülke, makale → üniversite) da yayında olmalı; değilse derleme hangi bağlantının sorunlu olduğunu söyler.
5. **Doğrulama:** `npm test` geçmeli; PR ChatGPT denetiminden ve proje sahibi kabulünden sonra birleştirilir.
6. **Güncellik:** Bilgi değiştiğinde (yeni akademik yıl, kural değişikliği) kaynak yeniden kontrol edilir ve `verifiedAt` güncellenir.
- **Program alanları (GÖREV 004):** `slug` zorunlu (adres; aynı üniversite içinde benzersiz). `scholarship.status` zorunlu ve varsayılansız: `available` / `unavailable` / `unknown` — "bilinmiyor" hiçbir zaman "yok" sayılmaz; `scholarship.note` isteğe bağlı açıklama. Doğrulanmış ücretsiz eğitim `tuition.amount: 0` ile yazılır; **bilinmeyen ücret 0 yazılmaz**, `tuition` hiç yazılmaz.
- **Üniversite alanları (GÖREV 004):** `citySlug` zorunlu (dilden bağımsız şehir kimliği, ör. `istanbul`; aynı kimlik her yerde aynı ülke ve aynı şehir adı olmalı). `admissionRequirements` isteğe bağlı; yoksa sayfa ülkenin genel koşullarına bağlanır.
- **Katalog ücret filtresi:** yalnız `period: "year"`, akademik yılı ve para birimi belli ücretler. Dönemlik/toplam ücret yıllığa çevrilmez, para birimleri birbirine çevrilmez; ücret filtresi seçilen para birimine bakar. Ücret filtresi kapalıyken ücreti bilinmeyen programlar da listelenir.
- **Katalog ve JavaScript:** kart listesi ve detay bağlantıları JavaScript'siz çalışır. Arama/filtre, yalnız katalog sayfasında yüklenen küçük, bağımlılıksız bir betikle çalışır (`src/scripts/catalog.ts`; mantık `src/lib/catalog-filter.ts`). Diğer sayfalarda istemci JavaScript'i yoktur (testler denetler).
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
  src/lib/content.ts        Sayfaların içerik erişimi
  src/lib/visibility.ts     Hangi içeriğin hangi derlemede görüneceği (taslak filtresi)
  src/lib/catalog-filter.ts Katalog arama/filtre mantığı ve adres parametreleri (saf; tarayıcı + birim testi)
  src/lib/catalog.ts        Katalog verisi ve kart özetleri (derleme zamanı)
  src/scripts/catalog.ts    Katalog sayfasının istemci betiği (yalnız /{dil}/universities/)
  src/i18n/                 Arayüz metinleri (ui.json) ve dil yardımcıları (adresler, dil eşleştirmesi)
  src/styles/global.css     Ortak tasarım değişkenleri (renk, yazı, boşluk, odak)
  src/components/           Header, Footer, Navigation, LanguageSwitcher, Container, Breadcrumbs,
                            Button, Card, SEO, SourceList, DraftNotice,
                            Section, Steps, Faq, FeatureGrid, Cta (ana sayfa ve ülke sayfası ortak bölümleri)
  src/layouts/Base.astro    Ortak sayfa düzeni
  src/pages/                Sayfalar ([lang]/…, 404, kök yönlendirme)
  public/                   Doğrudan sunulan dosyalar (robots.txt, favicon)
  tests/                    Birim testleri (node --test)
  tests/fixtures/content/   Sentetik katalog verisi (yalnız build:fixtures; yayına ve taslak önizlemeye girmez)
  scripts/smoke-test.mjs    Temel derleme kontrolleri (GÖREV 001'den, 20 kontrol)
  scripts/site-test.mjs     Derlenmiş sitenin kapsamlı testi; beklentileri içerik dosyalarından okur
                            (yayınlanmamış içerik sızıntısı, bağlantılar, dil, SEO, erişilebilirlik)
  scripts/build-drafts.mjs  Taslak önizleme derlemesi
  scripts/build-fixtures.mjs Sentetik test derlemesi (INTEREDU_FIXTURES=1, ayrı önbellek)
```

## Bilinen ortam notları

- Site yayından önce **arama motorlarına kapalıdır** (`noindex` ve `robots.txt`). Yayın görevinde açılacak.
- Domain henüz alınmadı. Alınınca `astro.config.mjs` içindeki `site` ayarı doldurulacak; canonical ve hreflang etiketleri o zaman otomatik üretilir (`src/components/SEO.astro`). Domain yokken sahte adres veya sitemap üretilmez.
- Henüz form, CRM bağlantısı, analitik veya istemci JavaScript'i yok. SSS `<details>` ile JavaScript'siz açılır.
- Görsel yok: lisanslı fotoğraf gelene kadar tasarım yalnız renk, yazı ve düzenle kurulur. Görsel eklenirse alt metin ve lisans zorunludur.
- Örnek içerikler (2 ülke, 2 üniversite, 2 program, 2 makale × 2 dil, 1 taslak makale) doğrulanmadığı için **hepsi `draft`**'tır; GÖREV 003'ün ana sayfa metinleri de onay beklediği için `draft`'tır. Yayın derlemesinde (`dist/`) içerik sayfası ve onaysız bölüm yoktur; ana sayfa yalnız başlangıç metnini, boş listeler ve 404 vardır. Önizleme: `npm run build:drafts && npm run preview:drafts`.
- Gizli bilgiler (`.env`, API anahtarları) asla depoya eklenmez.
