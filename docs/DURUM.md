# Inter Edu — Proje Durumu

**Son güncelleme:** 15.12.2026
**Güncelleyen:** Claude Code (GÖREV 004 teslimi)

## 1. Onay ve kararlar

- Proje sahibi (Miras Sarsembayev), `docs/PROJE.md` içindeki proje özetini **04.12.2026** tarihinde ChatGPT sohbetinde açıkça **"ONAYLIYORUM"** diyerek onaylamıştır.
- `docs/PROJE.md` §1–12'deki "бекітуін күтіп тұрған" (onay bekliyor, 2026-11-27) ifadesi orijinal metnin parçasıdır ve değiştirilmemiştir. Güncel onay durumu bu dosyadaki kayıttır.
- **04.12.2026 mimari kararları** (ayrıntı: `docs/PROJE.md` §13):
  1. **Astro**, aynı depoda `website/` klasöründe, CRM'den bağımsız. (PROJE.md §9'daki WordPress önerisinin yerine geçer.)
  2. **Yönetim paneli:** Önce iskelet; yayından önce kod yazmadan içerik düzenlemeyi sağlayan panel. GÖREV 001'de yapılmaz.
  3. **`PUBLIC_SITE_BRIDGE_KEY`:** Canlı ortamda tanımlı olup olmadığı form entegrasyonu aşamasında kontrol edilecek. Değeri paylaşılmaz.
  4. **Hukuk:** Yayından önce Kazakistan'da uzman hukukçu belirlenecek. Hukuki uygunluk doğrulanmadan yeni siteden gerçek müşteri verisi toplanmaz.
- **04.12.2026 — CRM izolasyon ayarları:** Proje sahibi, Claude'un önerdiği iki CRM ayar değişikliğini (`app/globals.css` içinde iki `@source not` satırı; `eslint.config.mjs` içinde `"website/**"`) ChatGPT sohbetinde açıkça **onaylamıştır**. Uygulama ve testler: §6, §9.
- **GÖREV 001 kabulü:** ChatGPT nihai teknik denetimi **ONAY**; proje sahibi kararı **KABUL EDİLDİ** (onaylanan son commit `558628e6270a15320a754a17382c829a673af702`). PR #1, proje sahibi tarafından **06.12.2026**'da `main` dalına birleştirildi.
- **10.12.2026 — GÖREV 002 onayları:** Proje sahibi GÖREV 002 kapsamını (Issue #3) onayladı; PR #2'nin (GÖREV 001 kapanış kaydı) Claude tarafından birleştirilmesine yetki verdi (birleştirme `ac7f4ce`); şu sürüm değişikliklerini açıkça **ONAYLADI**: Astro `7.3.8 → 7.4.14`, geliştirme ortamında Node `22.14.0 → 22.23.5`, `website/` Node şartı `>=22.23.4`. CRM'nin Node şartı (`>=22.13`) ve kaynak kodu değişmedi.
- **10.12.2026 — GÖREV 002 teknik denetimi (ChatGPT, commit `684cdef`): DÜZELTME.** K12 ve K13: proje sahibince doğrulanmamış örnek içerik `published` durumundaydı ve yayın çıktısına giriyordu. Zorunlu düzeltme: doğrulanmamış tüm örnek içerik `draft`; yayın çıktısında olmadıklarının ve taslak önizlemede eksiksiz olduklarının kanıtı; boş koleksiyonda sayfaların hata vermemesi; yayına alma sürecinin README'de anlatılması. `css-what`: kayıt altında tut, `npm audit fix --force` çalıştırma, onaysız bağımlılık değişikliği yapma. Button'ın kullanılmaması, lisanslı görsel olmaması ve canonical/hreflang'ın domain beklemesi **engel değil**. Düzeltme aynı PR #4'te yapıldı.
- **10.12.2026 — GÖREV 002 kabulü:** ChatGPT yeniden teknik denetimi **ONAY**; proje sahibi kararı **KABUL EDİLDİ** (onaylanan son commit `a46684a6a5f353a529b7111322fe558af32a4164`). Proje sahibi PR #4'ün birleştirilmesi, Issue #3'ün kapatılması ve kapanış raporu için Claude'a yetki verdi. Kapanış kaydı (bu değişiklik) `main`'e doğrudan değil, yalnız `docs/DURUM.md` içeren ayrı belge PR'ıyla.
- **10.12.2026 — GÖREV 003 başlangıcı:** ChatGPT PR #5'i (GÖREV 002 kapanış kaydı, onaylanan `d31b0aa`) teknik olarak **ONAYLADI**; proje sahibinin yetkisiyle Claude birleştirdi: merge commit `c93c0ed430b4d629cbb5e97acc5ff1c0b6173a1c` (içerik onaylanan commit ile aynı). Proje sahibi GÖREV 003 kapsamını **ONAYLADI** (Issue #6). Nihai pazarlama metinleri ChatGPT taslağı ve proje sahibi onayıyla yayınlanacak; o zamana kadar `draft`.
- **15.12.2026 — GÖREV 003 1. denetim:** ChatGPT PR #7'yi (`cc33991`) inceledi: **DÜZELTME**. Zorunlu maddeler: (1) ana sayfa metinleri eğitim danışmanlığı hizmetlerine odaklanmalı, (2) Türkiye'de güncel TR-YÖS terminolojisi, (3) Çin'e CSCA ve HSK farkı, (4) vize, kabul belgeleri ve burs koşulları resmî kaynaklarla karşılaştırılmalı, (5) Kazakça/Rusça dil kalitesi, (6) olgusal iddia içeren bölümlerde kaynak ve doğrulama tarihini zorunlu kılan şema kontrolü, (7) metinler onaya kadar `draft`, (8) testler ve K01–K20 tablosu yenilenmeli. Düzeltme aynı PR'da yapıldı (bkz. §6).
- **15.12.2026 — GÖREV 003 kabulü:** ChatGPT 2. teknik denetimi **ONAY**; proje sahibi kararı **KABUL EDİLDİ** (onaylanan son commit `9b4c148296049420e0c16f256306e9451e45bda8`). Proje sahibi PR #7'nin birleştirilmesi, Issue #6'nın kapatılması ve kapanış raporu için Claude'a yetki verdi. **Teknik kabul, içerik veya canlı yayın onayı değildir:** tüm içerik `draft` kalır; onaysız `approvedAt`/`verifiedAt` eklenmez. Kapanış kaydı  `main`'e doğrudan değil, yalnız `docs/DURUM.md` içeren ayrı belge PR'ıyla.
- **15.12.2026 — PR #8 (GÖREV 003 kapanış kaydı):** ChatGPT teknik denetimi **ONAY** (onaylanan `a8c6e9f414731fa6f8ecc98d3b1f1a17d9b526f7`); proje sahibinin yetkisiyle Claude birleştirdi: merge commit `a4fd58cb0bb56a13ffcc1530c4a58e6af6c2dadb` (içerik onaylanan commit ile aynı).
- **15.12.2026 — GÖREV 004 başlangıcı:** Proje sahibi kapsamı onayladı; Issue [#9](https://github.com/sarsembayevmiras-cmyk/interedu-web-site/issues/9) açıldı. Proje sahibi WhatsApp ile **KARAR: BAŞLA** ve şu 7 teknik kararı iletti:
  1. **İstemci JavaScript'i:** ONAY — yalnız katalog sayfalarında, filtreleme ve arama için gerekli, küçük ve bağımlılıksız. JavaScript testi buna göre güncellenecek; diğer sayfalarda istemci JavaScript'i olmadığı denetlenmeye devam edecek. Normal derlemede taslak içerik HTML, JSON veya JavaScript üzerinden sızmayacak. Kullanıcı girdisi güvenli işlenecek. JavaScript kapalıyken temel liste ve detay bağlantıları çalışacak.
  2. **Uzmanlık alanı sınıflandırması:** Claude listeyi önerir, ChatGPT değerlendirir, Miras nihai onayı verir. Sabit kategori kimlikleri ve merkezî KK/RU çevirileri. Onay beklerken sınıflandırmadan bağımsız işler sürer.
  3. **Ücret filtresi:** yalnız yıllık kaydedilmiş, akademik yılı ve para birimi belirtilmiş ücretler. Dönemlik ve toplam ücret otomatik çevrilmez. Bilinmeyen ücret sıfır sayılmaz; doğrulanmış ücretsiz eğitim açıkça sıfır olarak modellenebilir. Ücret filtresi kapalıyken diğer programlar görünmeye devam eder.
  4. **Sentetik test verileri:** yalnız ayrı test ortamında veya test derlemesinde; normal yayın derlemesine ve taslak önizlemeye girmez. İki derleme için de sentetik veri sızıntısı negatif testi.
  5. **Program adresi:** ONAY — `/{dil}/universities/{üniversite-slug}/{program-slug}/`. KK ve RU'da slug aynı; program slug'ı üniversite içinde benzersiz; mevcut üniversite adresleri ve dil geçişleri korunur.
  6. **Burs durumu:** üç durum ONAY — mevcut / mevcut değil / bilinmiyor. "Bilinmiyor" "mevcut değil" sayılmaz.
  7. **CRM kataloğu:** yalnız veri eşleştirme planı. Veri aktarımı, CRM kaynak kodu değişikliği veya kişisel veri kopyalama yok.
  Önceki bütün güvenlik, taslak içerik, CRM izolasyonu, SEO ve test kuralları geçerli. Tamamlanınca Issue #9'a bağlı tek PR; ChatGPT teknik onayı ve proje sahibi kabulü olmadan birleştirme, Issue kapatma veya GÖREV 005 yok.

## 2. Görev durumu

**Aktif görev:**

| | |
| --- | --- |
| Görev | GÖREV 004 — Üniversite Kataloğu ve Gelişmiş Filtreleme |
| Issue | [#9](https://github.com/sarsembayevmiras-cmyk/interedu-web-site/issues/9) (K01–K20) |
| Çalışma dalı | `gorev/004-universite-katalogu` (`main` `a4fd58c` üzerinden) |
| PR | [#10](https://github.com/sarsembayevmiras-cmyk/interedu-web-site/pull/10) (Issue #9'a bağlı tek geliştirme PR'ı) |
| Durum | **ChatGPT teknik denetimine sunuldu.** Uzmanlık alanı kategori listesi ve önlisans seviyesi onay bekliyor; onaydan sonra kategori filtresi aynı PR'a eklenecek |

**Tamamlanan görevler:**

| Görev | Sonuç |
| --- | --- |
| GÖREV 003 — Ana Sayfa ve Ülke Sayfaları | **Tamamlandı.** Issue [#6](https://github.com/sarsembayevmiras-cmyk/interedu-web-site/issues/6) (K01–K20), PR [#7](https://github.com/sarsembayevmiras-cmyk/interedu-web-site/pull/7). İlk teslim `55b98db`; 1. denetim `cc33991`: DÜZELTME (8 madde) → düzeltme `08a59c9`, `9b4c148`. 2. denetim: **ONAY**; proje sahibi **KABUL**. Onaylanan commit `9b4c148296049420e0c16f256306e9451e45bda8`. PR #7, 15.12.2026'da proje sahibinin yetkisiyle Claude tarafından birleştirildi: merge commit **`339418f18b5a30968fcfcd820e04de59caeb3add`** (ebeveynler `c93c0ed` ve onaylanan `9b4c148`; dosya ağacı onaylanan commit ile birebir aynı, `3867ac6e…`). `main` üzerinde temiz kurulum + `npm test` başarılı (birim 55/55, duman 20/20, site testi 472 + 1946). Issue #6 aynı gün kapatıldı (tamamlandı). Tüm içerik `draft`. |
| GÖREV 002 — İçerik Modeli ve Ortak Sayfa Düzeni | **Tamamlandı.** Kapanış kaydı PR #5 → `c93c0ed` (10.12.2026). Issue [#3](https://github.com/sarsembayevmiras-cmyk/interedu-web-site/issues/3) (K01–K20), PR [#4](https://github.com/sarsembayevmiras-cmyk/interedu-web-site/pull/4). 1. denetim `684cdef`: DÜZELTME (K12, K13) → düzeltme `c5f8712`. 2. denetim: **ONAY**; proje sahibi **KABUL**. Onaylanan commit `a46684a6a5f353a529b7111322fe558af32a4164`. PR #4, 10.12.2026'da proje sahibinin yetkisiyle Claude tarafından birleştirildi: merge commit **`4333dc1f43bd1501c37bc43fa80f705c98173dd9`** (ebeveynler `ac7f4ce` ve onaylanan `a46684a`; içerik onaylanan commit ile birebir aynı). `main` üzerinde `npm test` başarılı (birim 43/43, site testi 369 + 1461). Issue #3 aynı gün kapatıldı (tamamlandı). |
| GÖREV 001 — Proje Belgeleri, Teknik Değerlendirme ve Başlangıç İskeleti | **Tamamlandı.** PR #1, 06.12.2026, proje sahibi; merge commit `88d239939e485b919e340e2af82daeafecad9f71` (ebeveynler `7cc334f` ve onaylanan `558628e`). Issue açılmamıştı. Kapanış kaydı PR #2 (`ac7f4ce`, 10.12.2026, proje sahibinin yetkisiyle Claude birleştirdi). |

## 3. Depo durumu

- Depo: `sarsembayevmiras-cmyk/interedu-web-site` (private), ana dal `main`
- Görev başlangıç commit'i: `7cc334f4252b9edc022bd685079489aadec3f8e0` (09.11.2026)
- Görev başında açık Issue ve PR yoktu; tek dal `main` idi.

```
interedu-web-site/
  (kök)      Mevcut InterEdu CRM — değiştirilmedi
  website/   Yeni Inter Edu SEO sitesi (Astro) — bağımsız
  docs/      PROJE.md, DURUM.md
```

## 4. Mevcut CRM'nin teknik durumu

- **Ne:** InterEdu CRM (öğrenci takibi, başvuru listesi), herkese açık başvuru anketi (`/apply`), 5 üniversitelik program kataloğu (`/programs`), Anadolu ürün sayfası. Arayüz dili Rusça.
- **Teknoloji:** React 19, TypeScript, Vinext `1.0.0-beta.5` (beta), Vite 8, Cloudflare Workers + D1 (SQLite), Drizzle ORM, Tailwind 4, pnpm 11.25.0, Node >=22.13.
- **Ortam bağımlılığı:** ChatGPT Sites ortamında çalışıyor (`.openai/hosting.json`, `app/chatgpt-auth.ts`, `lib/owner.ts`). Kimlik doğrulama ve üretim veritabanı bu ortama bağlı. GitHub'dan otomatik yayın yok.
- **Arama motorları:** `app/robots.ts` tüm siteyi indekslemeye kapatıyor. CRM için doğru; SEO sitesi bu uygulama üzerinde olamaz.
- **Halka açık siteden başvuru alma API'si — VAR:**
  - `POST /api/website-intake`: `X-InterEdu-Bridge` başlığında paylaşılan gizli anahtar (`PUBLIC_SITE_BRIDGE_KEY`) ister, sabit zamanlı karşılaştırma yapar, 20 KB sınırı uygular ve isteği `POST /api/applications` işleyicisine iletir.
  - `/api/applications` başvuruyu istemcinin ürettiği `id` ile kaydeder: aynı `id` tekrar gelirse yeni kayıt açmaz. Saatte 100 başvuru sınırı ve gizli "website" alanıyla bot filtresi var. Açık rıza (`consent: true`) zorunlu.
  - Zorunlu alanlar: `name, phone, city, education, country, product, specialty, year, comment` (Rusça sabit değerlerle doğrulanıyor). PROJE.md §3'teki 4 alanlı kısa form bu alanlara eşlenmeli; `city`, `product`, `specialty`, `year` için varsayılan değer kararı form görevinde verilecek.
  - Anahtarın canlı ortamda tanımlı olup olmadığı: **doğrulanmadı** (karar 3).
- **Yeniden kullanılabilir içerik:** `lib/university-catalog.ts`, `lib/catalog-*.ts`, `lib/anadolu.ts` içinde 5 Türk üniversitesinin (Sakarya, Bursa Teknik, İstanbul Topkapı, Işık, Anadolu) program ve ücret verisi; `public/universities/` altında görseller. Güncellik ve görsel lisansı doğrulanmalı.
- **Kişisel veri riski:** `lib/initial-students.ts` kaynak kodda başlangıç öğrenci kaydı içeriyor. Depo private kalmalı; ileride ayrı onayla kaldırılması önerilir. Verinin kendisi hiçbir rapora kopyalanmadı.

## 5. Teknik değerlendirme (özet)

Karar verildi: **Astro** (bkz. §1). Değerlendirmenin özü:

- İçerik depoda dosya olarak durduğu için her içerik ve kod değişikliği PR'da görülür ve ChatGPT tarafından denetlenebilir. WordPress'te içerik veritabanında durur ve bu döngünün dışında kalırdı.
- Statik HTML: hız ve SEO için güçlü temel, sunucuda veritabanı ve yönetim paneli olmadığı için düşük bakım ve küçük saldırı yüzeyi.
- Tahmini yıllık maliyet: domain 5–12 bin ₸ + statik barındırma (ücretsiz katman veya yerel hosting). Form sunucusu, yönetim paneli ve CRM gerektirebilecek ek giderler bu tahmine dahil değil; ilgili görevlerde ayrıca hesaplanacak. Fiyatlar bağımsız doğrulanmadı.
- Alternatifler (WordPress, ayrı depo) ve ayrıntılı karşılaştırma PR #1'in ilk teslim raporunda ve bu dosyanın git geçmişinde (`82c7a72`) duruyor.
- **Hukuki risk:** Kazakistan kişisel veri kanunu (PROJE.md §10 bağlantısı), kişisel verilerin Kazakistan'daki bir veritabanında saklanmasını şart koşar (md. 12). Mevcut CRM verileri Cloudflare D1'de, büyük olasılıkla yurt dışında. Verinin gerçekte nerede saklandığı doğrulanmadı. Bu not hukuki görüş değildir (karar 4).

## 6. Yeni site başlangıç iskeleti (`website/`)

- **Astro `7.4.14`** (sürüm sabit; GÖREV 002'de 7.3.8'den yükseltildi, proje sahibi onayı 10.12.2026). Node şartı `>=22.23.4`; önerilen sürüm `website/.node-version` dosyasında (`22.23.5`). Astro 7.4.14, 01.12.2026'da yayımlandı (kurulumdan 9 gün önce). GÖREV 001'de seçilen 7.3.8'in gerekçesi (Node 22.13 uyumu) bu onayla geçersiz oldu.
- **Paket yöneticisi npm.** Kök dizindeki `pnpm-workspace.yaml`, `website/` içinde pnpm kullanılırsa klasörü CRM'nin çalışma alanına bağlayabilirdi; npm bunu yapmaz ve iki proje bağımsız kalır.
- **İçerik:** `/kk/` ve `/ru/` başlangıç sayfaları (Inter Edu adı, kısa tanıtım, "site hazırlanıyor" notu), dil geçişi, `/` adresinden `/kk/`'ye yönlendirme. Metinler geçici taslaktır; içerik sürecine göre (ChatGPT yazar → Miras onaylar) değiştirilecek.
- **Erişilebilirlik:** Dil menüsünün `aria-label` etiketi sayfa dilinde ("Тілді таңдау" / "Выбор языка"); aktif dil rengi WCAG AA kontrastını sağlıyor (ChatGPT 2. denetim düzeltmesi).
- **Yayından önce kapalı:** Her sayfada `noindex`, `robots.txt` içinde `Disallow: /`. Yayın görevinde açılacak.
- **Yok (kapsam dışı):** form, CRM bağlantısı, analitik, istemci JavaScript'i.

### GÖREV 002 — İçerik modeli ve ortak sayfa düzeni

- **İçerik koleksiyonları** (`website/src/content.config.ts`, alanlar ve kurallar `website/src/content/schemas.ts`):
  - `countries` (ülke), `universities` (üniversite), `programs` (program): JSON, **iki dil aynı dosyada** (`{"kk": …, "ru": …}`). Ortak veri (kod, tür, dil, seviye, kaynak, tarih) bir kez yazılır; tekrar yok.
  - `articles` (makale): Markdown, **her dil ayrı dosya** (`articles/kk/`, `articles/ru/`), aynı `translationKey` ile eşleşir. Slug dile göre farklı olabilir.
  - Kayıt kimliği dosya adıdır; ilişkiler kimlikle (`"country": "turkey"`, `"university": "sakarya"`). `slug` yalnız adres içindir.
  - Alanlar Issue #3'teki listeye göre: ülke (kimlik, slug, kod, KK/RU başlık, açıklama, eğitim sistemi, başvuru koşulları, SEO, kaynaklar, doğrulama tarihi, durum + menü sırası `order`), üniversite (… şehir, tür, diller, seviyeler, resmî site, görsel/lisans …), program (… bölüm, seviye, dil, süre, ücret/para birimi, akademik yıl, burs, koşullar, tarihler, kaynak …), makale (… dil, başlık, özet, içerik, kategori, ülke/üniversite ilişkisi, yayın/güncelleme tarihi, SEO, kaynaklar …).
- **Doğrulama:** Şema tek kaydı denetler (eksik çeviri, boş metin, yanlış biçim, tanımsız alan, https olmayan kaynak, ücret varsa akademik yıl, yayındaki kayıtta kaynak zorunlu…). Astro'nun `reference()` alanı başvurulan kaydın varlığını denetlemediği için kayıtlar arası kurallar ayrıca `website/src/lib/integrity.ts` ile denetlenir: olmayan kayda başvuru, yinelenen slug/kod/çeviri anahtarı, ayrılmış adres, dil–klasör uyuşmazlığı, **yayındaki kaydın taslağa bağlanması** (yayında bozuk bağlantı olurdu). Hata varsa derleme durur ve Türkçe açıklar.
- **Taslaklar:** `"status": "draft"`. `npm run build` (yayın) çıktısına girmez; `npm run dev` ve `npm run build:drafts` (`dist-drafts/`) ile yerelde görülür, sayfada "Жоба / Черновик" uyarısıyla. Filtre tek yerde: `website/src/lib/visibility.ts`.
- **Yayın kuralı (denetim düzeltmesi):** `published` yalnız doğrulanmış içerik içindir. Şema, yayındaki her kayıtta (dört türde de) kaynak **ve** doğrulama tarihi (`verifiedAt`) ister; eksikse derleme durur. Makaleye de `verifiedAt` alanı eklendi. Doğrulama ve yayına alma süreci: `website/README.md` → "İçeriği yayına alma".
- **Boş koleksiyon:** Yayında kayıt yoksa liste sayfaları "hazırlanıyor" açıklaması gösterir, menüde ülke bağlantısı çıkmaz, ana sayfada yön butonları gizlenir; sayfalar hata vermez.
- **İki dil:** `/kk/` varsayılan, `/ru/`. Dil geçişi aynı içeriğin çevirisine gider; çeviri yoksa o dilin üst sayfasına (ör. `/ru/articles/`) — boş/yanlış sayfa yok. Arayüz metinleri tek yerde (`website/src/i18n/ui.json`).
- **Ortak bileşenler** (`website/src/components/`): Header, Footer, Navigation, LanguageSwitcher, Container, Breadcrumbs, Button, Card, SEO (+ SourceList, DraftNotice). `Base.astro` artık yalnız bunları birleştiriyor.
- **Tasarım:** Ortak değişkenler `website/src/styles/global.css` (renk, yazı, boşluk, köşe, odak). Palet GÖREV 001'deki koyu mavi / mavi / sıcak vurgu; yeni marka öğesi veya ücretli yazı tipi yok (sistem yazı tipleri, Kazakça ve Rusça karakterler destekli). Mobil öncelikli, JavaScript'siz menü. Görünür odak çerçevesi, içeriğe atlama bağlantısı, konum yolu.
- **SEO altyapısı:** Her sayfada `lang`, başlık, açıklama, tek h1, sıralı başlıklar, okunabilir adresler, Open Graph. Canonical ve hreflang `website/src/components/SEO.astro` içinde hazır; **domain tanımlanınca** otomatik üretilir. Domain yokken sahte canonical/sitemap yok. `noindex` ve `robots.txt` korunuyor.
- **Örnek içerik:** 2 ülke (Türkiye, Çin), 2 üniversite (Sakarya Üniversitesi, Beijing Language and Culture University), 2 program (Uluslararası İlişkiler — Sakarya; Çince dil kursu — BLCU), 2 makale × 2 dil, 1 taslak makale (yalnız kk). Ücret, burs, sıralama veya garanti yazılmadı; ücret/burs "Нақтыланады / Уточняется". Bilgiler resmî sitelerdeki genel bilgilere dayanır ama **Miras tarafından doğrulanmadığı için tümü `draft`** (ChatGPT denetimi, 10.12.2026): yayın derlemesinde (`dist/`) içerik sayfası, bağlantısı veya metni yok; yalnız taslak önizlemesinde (`dist-drafts/`) "Жоба / Черновик" uyarısıyla görünür.
- **Sayfalar:** `/{dil}/`, `/{dil}/{ülke}/`, `/{dil}/universities/`, `/{dil}/universities/{slug}/` (programlarla), `/{dil}/articles/`, `/{dil}/articles/{slug}/`, `404`. Nihai ana sayfa, tam katalog ve filtreler kapsam dışı (sonraki görevler).

### GÖREV 003 — Ana sayfa ve ülke sayfaları

- **Ana sayfa** (`website/src/pages/[lang]/index.astro`), sırayla: giriş (hero), eğitim yönleri (ülke kartları), Neden Inter Edu, nasıl çalışıyoruz (süreç), öne çıkan üniversiteler, öğrenci hikâyeleri (yalnız izinliyse), SSS, son makaleler, başvuru çağrısı (CTA). Header/Footer ortak. **İçeriği olmayan bölüm gösterilmez**; yayın derlemesinde taslak bölüm veya taslağa bağlantı yoktur.
- **Ülke sayfası** (`website/src/pages/[lang]/[country]/index.astro`, Türkiye ve Çin için tek şablon): giriş, sayfa içi gezinme, eğitim sistemi ve seviyeler (üniversitelerden hesaplanır), başvuru şartları, süreç adımları, üniversiteler, burs ve maliyet (doğrulanmış bilgi yoksa "hazırlanıyor"; rakam uydurulmaz), SSS, ilgili makaleler, kaynaklar, CTA.
- **Ortak bölüm bileşenleri** (`website/src/components/`): `Section` (başlık, giriş, taslak işareti, bant), `Steps` (numaralı süreç), `Faq` (`<details>`, JavaScript'siz), `FeatureGrid`, `Cta`. `Button` ilk kez kullanıldı (koyu zemin için iki yeni görünüm). Ana sayfa ve ülke sayfası aynı bileşenleri kullanır.
- **İçerik modeli eklemeleri:** yeni `sections` koleksiyonu (`website/src/content/sections/<bölüm>.json`; izinli adlar `hero`, `why`, `process`, `faq`, `stories`, `cta`). Yayın için proje sahibinin onay tarihi **`approvedAt` zorunlu**; `stories` için ayrıca `consentDocumented: true`. Ülkeye `process`, `faq`, `scholarships`, `costs`; üniversiteye `featured` eklendi. Bilinmeyen bölüm adı veya izinsiz hikâye derlemeyi durdurur.
- **Pazarlama metinleri:** Claude taslağı, hepsi `draft` (ana sayfa 5 bölüm + Türkiye/Çin süreç ve SSS). Şirket hakkında kanıtlanmamış iddia (2020, 500+ öğrenci), kabul/burs garantisi, ücret rakamı yok. Metinler PR'da onaya sunuldu; ana dil kontrolü önerilir.
- **CTA:** gerçek form, girdi alanı, CRM/WhatsApp bağlantısı yok. CTA formun henüz açılmadığını açıkça yazar ve yalnız çalışan sayfalara (üniversiteler, makaleler) bağlantı verir. Sahte başarı mesajı, `href="#"` veya `javascript:` yok (site testi denetler).
- **Tasarım:** mevcut değişkenler (lacivert/mavi/sıcak vurgu), yeni marka öğesi, ücretli araç veya görsel yok. Koyu bantlarda odak çerçevesi sıcak vurgu rengiyle. Kaynak listesi bağlantılarının dokunma alanı büyütüldü (Lighthouse `target-size` bulgusu).
- **Yayın çıktısı bugün:** tüm içerik ve metinler onay beklediği için `dist/` ana sayfası GÖREV 002'deki başlangıç metnini gösterir (8 sayfa). Onaylı senaryo (her şey `published` + `verifiedAt`/`approvedAt`) geçici derlemeyle sınandı: 20 sayfa, site testinin 1772 denetimi geçti; içerik dosyaları sonra geri yüklendi.

### GÖREV 003 — 1. denetim düzeltmesi (15.12.2026)

- **Danışmanlık odağı:** giriş (hero) metni "Түркия мен Қытайда оқуға түсу бойынша кеңес / Консультации по поступлению в вузы Турции и Китая" oldu. Yeni **`services` (Hizmetlerimiz)** bölümü eklendi: program ve üniversite seçimi, belgeler ve başvuru, sınavlar ve burslar, vize ve yola hazırlık. "Nasıl çalışıyoruz" adımları danışmanlık sürecini anlatıyor (ilk görüşme → program seçimi → belgeler → başvuru). "Neden Inter Edu" bölümü kişisel danışmanlık, resmî kaynaklarla karşılaştırma, iki dil ve garanti vermeme ilkesine odaklandı. **Hizmet listesinin Inter Edu'nun gerçekte verdiği hizmetlerle aynı olduğunu proje sahibi doğrulamalı.**
- **Türkiye:** "YÖS" yerine **TR-YÖS (Türkiye Yurt Dışından Öğrenci Kabul Sınavı, ÖSYM)**; ÖSYM takviminde yılda iki oturum (TR-YÖS/1, TR-YÖS/2). Türkiye Bursları: yaş sınırları (lisans <21, yüksek lisans <30, doktora <35), asgari başarı (%70 / %75 / sağlık %90), genel başvuru dönemi 10 Ocak – 20 Şubat, ücretsiz çevrim içi başvuru. Öğrenci ikameti: kayıttan sonra, vize ya da vizesiz kalış süresi bitmeden e-İkamet üzerinden.
- **Çin:** **CSCA** eklendi ve HSK farkı açıklandı (HSK yalnız dil; CSCA, CSC'nin düzenlediği akademik yeterlik sınavı; CGS lisans adayları için matematik ve mesleki Çince zorunlu, fizik/kimya bölüme göre; matematik/fizik/kimya Çince veya İngilizce). CGS 2026/2027 koşulları: lisans <25, yüksek lisans <35, doktora <40; lisans adayları CSCA sonucu yüklemeli; 6 aydan uzun eğitim için sağlık formu. Kabul belgeleri: Admission Notice + JW201/JW202 (burslular JW201'i sistemden indirir). Vize: X1 (>180 gün) / X2 (≤180 gün); X1 sahipleri girişten sonra 30 gün içinde oturma iznine başvurur; Kazakistan–Çin vizesiz rejiminin amaç listesinde eğitim yok. Kazakistan vatandaşları için hükümetlerarası kontenjanla ayrı bir yarışma açılabileceği uyarısı eklendi.
- **Resmî kaynaklarla karşılaştırma (15.12.2026):** ÖSYM TR-YÖS sayfası ve sınav takvimi; turkiyeburslari.gov.tr başvuru koşulları ve takvim; ÇHC'nin Moğolistan ve Estonya büyükelçiliklerinin CGS 2026/2027 duyuruları; Şanghay Eğitim Komisyonu'nun CSCA sayfası; ÇHC'nin Kazakistan büyükelçiliği vize sayfası; Almatı vize merkezinin X1/X2 sayfaları. **Doğrulanamayan:** Göç İdaresi'nin öğrenci ikameti sayfaları erişilemedi (HTTP 500); ikamet bilgisi e-İkamet portalı ve devlet üniversitelerinin (ör. İTÜ) yönergeleriyle karşılaştırıldı. Kazakistan vatandaşlarının Türkiye'ye vizesiz kalış süresi resmî kaynaktan doğrulanamadı; metne süre yazılmadı. csca.cn JavaScript ile açıldığı için okunamadı. Kazakistan'a özel CGS kontenjanı yalnız haber kaynaklarında görüldü; metin bu yüzden yalnız "resmî duyuruyu kontrol edin" diyor.
- **Olgusal iddia kuralı (şema):** her bölüm dosyası `claims` alanını (`none` / `factual`) **zorunlu** olarak bildirir; varsayılan yok. `factual` bölüm taslakta bile en az bir resmî kaynak, yayında ayrıca `verifiedAt` ister; kaynaklar bölüm sonunda listelenir. Ana sayfada SSS `factual` (ÖSYM, CSCA, Campus China kaynaklı); diğerleri yalnız Inter Edu'nun kendi hizmetini anlattığı için `none`. Ülke sayfaları zaten kaynak + `verifiedAt` kuralına tabi.
- **Dil:** Kazakça ve Rusça metinler yeniden yazıldı (tutarlı terimler: стипендия, өтінім/заявка, тұруға рұқсат/вид на жительство). **Ana dili Kazakça ve Rusça olan birinin son okuması hâlâ önerilir.**
- **Yeni ana sayfa sırası:** giriş, eğitim yönleri, Hizmetlerimiz, nasıl çalışıyoruz, Neden Inter Edu, öne çıkan üniversiteler, öğrenci hikâyeleri (yalnız izinliyse), SSS (+ kaynaklar), son makaleler, CTA. İzinli bölüm adları: `hero`, `services`, `why`, `process`, `faq`, `stories`, `cta`.
- Tüm metinler `draft`; yayın derlemesine girmiyor.

### GÖREV 004 — Üniversite kataloğu ve gelişmiş filtreleme (15.12.2026)

- **Katalog** (`/{dil}/universities/`): kartlarda ad, ülke ve şehir, devlet/özel, seviyeler, diller, program sayısı, yıllık ücret (para birimine göre ayrı aralıklar; bilinmiyorsa "Нақтыланады"), burs özeti, varsa lisanslı görsel, detay bağlantısı. Kart listesi ve bağlantılar **JavaScript'siz** çalışır; JS kapalıyken filtre paneli gizli, açıklama görünür.
- **Arama ve filtreler:** üniversite adı, ülke, ülkeye bağlı şehir, tür, seviye, program adı (iki dilde), eğitim dili, burs (mevcut / mevcut değil / bilinmiyor), yıllık ücret aralığı + para birimi. Program düzeyindeki filtreler **aynı program kaydında** birlikte eşleşir; eşleşen programlar kartta listelenir. Sonuç sayısı (`role="status"`), temizleme, "sonuç yok" durumu, mobilde aç/kapa panel. Filtre durumu adreste (`?q=&country=&city=&type=&level=&language=&program=&scholarship=&currency=&min=&max=`); yenilemede ve geri/ileri gezinmede korunur; dil geçişi filtreyi taşır. Geçersiz parametreler atılır ve adres düzeltilir (geçmiş kaydı eklenmez).
- **Uzmanlık alanı (kategori) filtresi henüz yok:** kategori listesi onay bekliyor (karar 2; Issue #9 yorumu). Onaya kadar program adına göre arama çalışır; onaydan sonra kategori kimlikleri ve merkezî KK/RU çevirileriyle aynı PR'a eklenecek.
- **Ücret kuralı (karar 3):** filtreye yalnız `period: "year"` + akademik yıl + para birimi olan ücretler girer; dönemlik/toplam ücret çevrilmez, kur dönüşümü yok, bilinmeyen ücret 0 sayılmaz; doğrulanmış ücretsiz eğitim `amount: 0`. Ücret filtresi kapalıyken diğer programlar listelenir.
- **İstemci JavaScript'i (karar 1):** yalnız katalog sayfasında, bağımlılıksız küçük betik (`src/scripts/catalog.ts`, derlenmiş ~5 KB); mantık saf modülde (`src/lib/catalog-filter.ts`) ve birim testli. Veri, sayfadaki güvenle gömülmüş JSON bloğundan (yalnız görünür kayıtlar) okunur. Kullanıcı girdisi yalnız karşılaştırmada, `input.value` ve `textContent`'te kullanılır; `innerHTML`/`eval` yok (site testi denetler). Diğer sayfalarda istemci JS'i yok (duman ve site testi denetler).
- **Düzen kayması:** filtre paneli `@media (scripting: enabled)` ile ilk boyamadan yerinde; liste adresteki filtre uygulanana kadar görünmez (betik çalışmazsa 1,5 sn sonra kendiliğinden görünür). Lighthouse'ta masaüstü CLS 0,60 → 0.
- **Üniversite sayfası:** tanıtım, ülke/şehir/tür, seviyeler, diller, program sayısı, yıllık ücret ve burs özeti, resmî site, **başvuru koşulları** (üniversiteye özgü yoksa ülkenin genel koşullarına bağlantı), program kartları (program sayfasına bağlantı), ilgili makaleler, kaynaklar ve doğrulama tarihi, CTA (formsuz).
- **Program sayfası** (karar 5): `/{dil}/universities/{üniversite-slug}/{program-slug}/`; ad, üniversite, ülke, şehir, tür, seviye, dil, süre, ücret ve para birimi (yıllık değilse not), akademik yıl, burs durumu ve notu, kabul şartları, tarihler, kaynak, CTA. KK/RU adresleri aynı slug; benzersiz başlık ve açıklama; konum yolu üniversiteyi içerir.
- **Veri modeli:** program `slug` (üniversite içinde benzersiz), `scholarship.status` (zorunlu, varsayılansız; `note` isteğe bağlı), ücret `amount ≥ 0`; üniversite `citySlug` (aynı kimlik = aynı ülke ve şehir adı; bütünlük denetimi), isteğe bağlı `admissionRequirements`. Mevcut iki taslak program `unknown` burs durumuyla güncellendi (uydurma yok). Kategori ve önlisans alanları **eklenmedi** (onay bekliyor).
- **Sentetik test verisi (karar 4):** `website/tests/fixtures/content/` (6 yayında + 1 taslak uydurma üniversite, 10 + 2 program, `FIXTURE` etiketli, kaynaklar `example.com`). Yalnız `npm run build:fixtures` → `dist-fixtures/` (`INTEREDU_FIXTURES=1`, **ayrı Astro önbelleği**: içerik deposu normal derlemeyle paylaşılmaz). Site testi `dist/` ve `dist-drafts/` içinde sentetik veri olmadığını, `dist-fixtures/` içinde olduğunu (pozitif kontrol) denetler.
- **CRM kataloğu (karar 7):** yalnız eşleştirme planı — `docs/gorev-004/crm-eslestirme-plani.md` (5 üniversite, 59 program; alan eşleştirmesi, aktarılmayacaklar, açık sorular). Veri aktarılmadı; CRM kaynak kodu değişmedi; `lib/initial-students.ts` açılmadı.
- Tüm içerik `draft`; onaysız `approvedAt`/`verifiedAt` eklenmedi. Ekran görüntüleri: `docs/gorev-004/` (`taslak-*`: gerçek taslak veri, `sentetik-*`: sentetik derleme).

### CRM izolasyonu — yapılan kontroller

- CRM'nin derleme çıktısı, `website/` varken ve yokken karşılaştırıldı. Dosya yapısı ve CSS birebir aynı. Değişen 48 dosya, `website/` yokken arka arkaya yapılan iki derlemede de aynı sayıda değişiyor; fark derlemenin rastgele `BUILD_ID` değerinden geliyor, `website/` klasöründen değil.
- **Bulunan ve çözülen sorun:** CRM'nin Tailwind 4'ü, depodaki dosyaları otomatik tararken `website/` ve `docs/` klasörlerini de okuyor ve bu dosyalarda Tailwind sınıf adına benzeyen kelimeler görürse CRM CSS'ine ekliyor. `astro.config.mjs` içindeki çıktı türü satırında geçen İngilizce "statik" kelimesi, CRM CSS'ine fazladan bir konumlandırma sınıfı (`position` kuralı) ekliyordu. Satır kaldırıldı (statik çıktı zaten Astro'nun varsayılanı). Aynı kelime bu belgede de geçtiğinde aynı etki görüldü; ifade değiştirildi. CSS yeniden birebir aynı. (Bu yüzden bu bölümde o kelime bilerek yazılmamıştır.)
- **Kalıcı çözüm — uygulandı (proje sahibi onayı: 04.12.2026, bkz. §1):** Yalnız şu iki ayar değişti; CRM'nin kaynak kodu, veritabanı, API'si ve iş mantığı değişmedi.
  1. `app/globals.css` (2. ve 3. satır): `@source not "../website";` ve `@source not "../docs";`. Tailwind bu iki klasörü artık taramıyor. Bu satırlar yalnız derleme aracına talimattır; çıkan CSS'e girmez.
  2. `eslint.config.mjs`: `globalIgnores` listesine `"website/**"`. CRM'nin `pnpm lint` komutu artık yerelde oluşan `website/.astro/` tip dosyalarını taramıyor (önceden 6 hata).
- **Etkinlik kanıtı (Tailwind):** `website/src/` ve `docs/` içine geçici olarak Tailwind sınıf adları içeren iki deneme dosyası konuldu ve CRM derlendi. Ayarlar varken CSS özeti `5fd40222…` (değişmedi); ayarlar geri alındığında `aca79b14…` (deneme sınıfları CSS'e girdi). Deneme dosyaları silindi, depoya girmedi.
- **GÖREV 004'te (15.12.2026):** `main` ile fark yalnız `website/` ve `docs/`. CRM derlemesi başarılı, CSS özeti `5fd40222…` (değişmedi), kaynak lint 31 / 10 (değişmedi). Sentetik derleme ayrı önbellek kullanır; `.gitignore`'a `dist-fixtures/` eklendi.
- **GÖREV 003 düzeltmesinde (15.12.2026):** `main` ile fark yine yalnız `website/` ve `docs/`. CRM derlemesi başarılı, CSS özeti `5fd40222…`, kaynak lint 31 / 10 (değişmedi).
- **GÖREV 003'te:** CRM kaynak kodu, ayarları, veritabanı ve Node şartı değişmedi (`main` ile fark yalnız `website/` ve `docs/`). CRM derlemesi başarılı, CSS özeti `5fd40222…`, kaynak lint 31 / 10 (değişmedi).
- **GÖREV 002'de:** CRM kaynak kodu ve ayarları değişmedi (`main` ile fark: `website/`, `docs/` ve kök `README.md` tablosundaki Node satırı). CRM, Node 22.23.5 ile derlendi; CSS özeti yine `5fd40222…`.
- **Not (yalnız bu bilgisayar):** Depo, adında `İ` harfi geçen bir klasörde olduğu için ESLint'in yok sayma kuralları (`dist/**` dahil hiçbiri) bu yolda çalışmıyor. Bu, Node'un Windows'ta yolları küçük harfe çevirirken `İ` harfini iki karaktere dönüştürmesinden kaynaklanıyor; ayarlardan değil. Lint ölçümleri bu yüzden aynı commit'in ASCII bir yolda açılmış ayrı çalışma kopyasında (`git worktree`) yapıldı. Başka bilgisayarlarda ve GitHub'da bu sorun yoktur.

## 7. Yönetim paneli planı (karar 2 — sonraki görevler için)

Panelin işi: Miras'ın üniversiteleri, fiyatları, kabul tarihlerini ve SEO makalelerini kod yazmadan düzenlemesi.

- **Ön koşul (bir sonraki görevde):** İçerik, Astro "content collections" yapısında dosyalar halinde tutulmalı (üniversiteler: yapılandırılmış veri dosyaları; makaleler: Markdown; her biri Kazakça ve Rusça). Panel bu dosyaları düzenler. İçerik modeli baştan buna göre kurulursa panel sonradan kolay eklenir.
- **Önerilen yaklaşım: Git tabanlı panel (ör. Decap CMS).** Panelde yapılan her değişiklik depoda bir commit veya PR olur. Böylece Miras'ın düzenlemeleri de GitHub'da görünür, istenirse ChatGPT tarafından denetlenir ve geri alınabilir. Ücretsiz ve açık kaynak. Giriş için GitHub hesabı ve küçük bir OAuth yardımcı servisi gerekir (barındırma seçimine bağlı).
- **Alternatifler:** Keystatic (Git tabanlı, sunucu tarafı çalışma ortamı ister), TinaCMS (bulut hizmeti, ücretsiz katman sınırlı). Seçim, barındırma kararıyla birlikte panel görevinde yapılacak.
- **Zamanlama:** Yayından önce (karar 2). 27.12.2026 hedefi için katalog ve makale yapısından hemen sonra planlanması önerilir.

## 8. Önerilen yol haritası (görev değildir; ChatGPT görev yazarken kullanabilir)

1. ~~İçerik modeli ve sayfa düzeni~~ — GÖREV 002 (Issue #3).
2. Ana sayfa, Türkiye ve Çin sayfaları (metinler: ChatGPT taslağı → Miras onayı).
3. Üniversite kataloğu ve 5 filtre (mevcut 5 üniversite verisi taşınabilir).
4. Makaleler ve teknik SEO (sitemap, hreflang, yapılandırılmış veri). Domain gerekir.
5. Yönetim paneli (karar 2).
6. Başvuru formu ve CRM bağlantısı: anahtar kontrolü (karar 3) ve hukuk onayı (karar 4) sonrası. Onaydan önce yalnız test modunda.
7. Barındırma, domain, Search Console / GA4, yayın.

## 9. Yapılan testler

Ortam: Windows 11, Node 22.14.0, pnpm 11.25.0 (corepack), npm 10.9.2, Chrome (headless). Gerçek veritabanına veya Sites ortamına bağlanılmadı.

| Test | Komut | Sonuç |
| --- | --- | --- |
| CRM kurulum (başlangıç) | `pnpm install --frozen-lockfile` | Başarılı |
| CRM derleme (başlangıç) | `pnpm build` | Başarılı |
| CRM lint (başlangıç) | `pnpm lint` | Başarısız: **önceden var olan** hatalar. Kaynak kodda 31 hata, 10 uyarı. |
| CRM derleme (son) | `pnpm build` | Başarılı |
| CRM lint (son, kaynak klasörleri) | `pnpm exec eslint app components hooks lib scripts worker db examples` | 31 hata, 10 uyarı: başlangıçla aynı |
| CRM derleme çıktısı izolasyonu | `website/` varken ve yokken `dist/` dosya karşılaştırması; CSS ayrıca `main` dalındaki orijinal hal (`docs/` ve `website/` yokken) ile karşılaştırıldı | Dosya yapısı aynı; CSS özeti (`5fd40222…`) `main` ile birebir aynı. Diğer farklar derlemenin kendi rastgeleliğinden (bkz. §6) |
| Yeni site tip kontrolü | `npm run check` | 0 hata, 0 uyarı, 0 ipucu |
| Yeni site derleme | `npm run build` | Başarılı, 3 sayfa |
| Yeni site duman testi | `npm run smoke` | 20/20 kontrol geçti |
| Temiz kurulumdan tam test | `npm ci && npm test` | Başarılı |
| Yerel önizleme | `npm run preview` + HTTP istekleri | `/`, `/kk/`, `/ru/`, `/robots.txt`, `/favicon.svg`: 200; olmayan sayfa: 404 |
| Masaüstü / mobil görünüm | Chrome headless ekran görüntüleri (1366 px; 360 ve 390 px) | Taşma yok, dil geçişi görünür (`docs/gorev-001/`) |
| Tarayıcı konsolu | — | Sayfalarda JavaScript yok; konsol hatası kaynağı yok |
| Renk kontrastı (WCAG AA) | Kontrast oranı hesabı | Aktif dil bağlantısı `#0a47c2` / `#e9f2ff`: 6.9:1 (önce `#1e6bff`: 4.0:1, yetersizdi). Diğer metinler: 5.1:1 – 13.1:1 |
| **CRM izolasyon ayarları (onaylı) — derleme** | `pnpm build` (asıl depo ve ASCII yollu çalışma kopyası) | Başarılı. CSS özeti `5fd40222a12105b576c706d5db3c9a02`: ayarlardan önceki ve `main` dalındaki ile aynı |
| **CRM izolasyon ayarları — lint** | `pnpm lint` (ASCII yollu çalışma kopyası, `website/` derlenmiş halde; bkz. §6 not) | Ayarlardan önce 35 hata / 9 uyarı; sonra **29 hata / 9 uyarı**. Eksilen 6 hatanın tamamı `website/.astro/` dosyalarından. CRM kaynak kodundaki hata satırları birebir aynı; yeni hata yok |
| **CRM izolasyon ayarları — Tailwind etkinliği** | Geçici deneme dosyalarıyla derleme (§6) | Ayarlarla CSS değişmedi; ayarlar olmadan değişti. Ayar etkin |
| **Yeni site, ayarlardan sonra** | `npm ci && npm test` | Başarılı: 0 hata / 0 uyarı / 0 ipucu, 3 sayfa, 20/20 kontrol |
| Bağımlılık güvenliği | `npm audit` | 1 orta önemde bildirim (Astro ≤7.4.6). Bu iskelete uygulanmıyor; bkz. §10 |

**GÖREV 002 testleri** (10.12.2026, denetim düzeltmesinden sonra yeniden). Ortam: Windows 11, **Node 22.23.5**, npm 10.9.9, pnpm 11.25.0, Chrome (Playwright). Ham çıktılar PR yorumunda.

| Test | Komut | Sonuç |
| --- | --- | --- |
| Temiz kurulum + tam test | `rm -rf node_modules && npm ci && npm test` | Başarılı (çıkış 0) |
| Tip kontrolü | `astro check` | 37 dosya: 0 hata, 0 uyarı, 0 ipucu |
| Birim testleri | `node --test "tests/*.test.ts"` | 43/43: şemalar (4 tür, hatalı veri, **doğrulanmamış içerik yayına alınamaz**), bütünlük (eksik başvuru, yinelenen slug, taslağa bağlanma), **görünürlük (taslak filtresi, boş koleksiyon)**, dil eşleştirmesi, kontrast |
| Testlerin gerçekten hata yakaladığı | Kurallar geçici olarak bozuldu | Bütünlük kuralı → 3 test düştü. `verifiedAt` kuralı + taslak filtresi → 3 test düştü. Geri alınınca hepsi geçti |
| Yayın derlemesi | `astro build` | **8 sayfa** (iki dilde ana sayfa, üniversite ve makale listeleri + 404 + kök yönlendirme); içerik sayfası yok |
| GÖREV 001 duman testi | `scripts/smoke-test.mjs` | 20/20 |
| Site testi (yayın) | `scripts/site-test.mjs dist` | 369 denetim geçti. Beklentiler içerik dosyalarından okunur: yayınlanmamış hiçbir kaydın sayfası, adresi, başlığı/adı, program adı veya taslak işareti yok; boş listelerde açıklama var; bağlantı, dil, SEO, erişilebilirlik, JS yok |
| Site testi (taslak önizleme) | `build:drafts` + `site-test.mjs dist-drafts` | 21 sayfa, 1461 denetim geçti: tüm örnek içerik görünür ve her sayfada taslak uyarısı; ilişkiler, kaynaklar, dil eşleştirmesi |
| Sızıntı denetiminin hata yakaladığı | `dist-drafts/` kopyası yayın çıktısı gibi denetlendi | 43 denetim başarısız oldu (sayfalar, adresler, başlıklar, program adları, taslak işareti), çıkış 1 |
| Hatalı veriyle gerçek derleme | Geçici bozma, sonra geri alma | Olmayan ülkeye başvuru → "İçerik bütünlük hatası", çıkış 1. Eksik `title.ru` → `InvalidContentEntryDataError`, çıkış 1. **`verifiedAt` olmadan `published`** → `InvalidContentEntryDataError … verifiedAt`, çıkış 1 |
| Ekran genişlikleri | Playwright: 360/390/768/1366 px | Taslak önizleme 10 sayfa × 4 = 40 ölçüm, yayın çıktısı 7 sayfa × 4 = 28 ölçüm: yatay taşma yok. Görüntüler `docs/gorev-002/` (yayın çıktısının boş listesi dahil) |
| Klavye | Playwright: Tab sırası (önizleme ve yayın) | İlk Tab "içeriğe atla"; Enter → odak `main`. Tüm bağlantılarda 3 px görünür odak (kartlarda çerçeve kartın kendisine çizilir) |
| Kontrast (WCAG AA) | `tests/contrast.test.ts` (renkler CSS'ten okunur) | 10 metin çifti: 5.08:1 – 13.11:1 (boş liste kutusu mevcut "koyu mavi / sıcak zemin" çiftini kullanır) |
| CRM derleme | `pnpm build` (Node 22.23.5) | Başarılı; CSS özeti `5fd40222a12105b576c706d5db3c9a02` (değişmedi) |
| CRM lint | `pnpm exec eslint app components hooks lib scripts worker db examples` (GÖREV 001 ile aynı komut) | 31 hata / 10 uyarı: GÖREV 001 ile aynı, yeni hata yok |
| Gizli bilgi / kişisel veri | PR farkı taraması (64 dosya, eklenen tüm satırlar) + derlenmiş çıktı taraması (site testi) | Anahtar kalıbı, `PUBLIC_SITE_BRIDGE_KEY` değeri, `.env`, e-posta, telefon, 12 haneli kimlik no.: 0. `lib/initial-students.ts` değişmedi; içindeki metin değerlerinden hiçbiri değişen dosyalarda yok. Kapsam dışı: depo geçmişinin tamamı ve CRM'nin kendi dosyaları (bu görevde değişmedi) |
| Bağımlılık güvenliği | `npm audit` | Astro'nun iki bildirimi **kapandı**. Açık: `css-what` (svgo üzerinden), 3 bildirim / 4 orta bulgu; bkz. §10 |

**GÖREV 003 testleri** (10.12.2026). Ortam: Windows 11, **Node 22.23.5**, npm 10.9.9, pnpm 11.25.0, Chrome 158 (Playwright), Lighthouse 13.8.0. Ham çıktılar PR yorumunda.

| Test | Komut | Sonuç |
| --- | --- | --- |
| Temiz kurulum + tam test | `rm -rf node_modules && npm ci && npm test` | Başarılı (çıkış 0) |
| Tip kontrolü | `astro check` | 43 dosya: 0 hata, 0 uyarı, 0 ipucu |
| Birim testleri | `node --test "tests/*.test.ts"` | 51/51 (GÖREV 002'nin 43 testi + 8 yeni: bölüm şeması ve onay kuralı, ülke süreç/SSS/burs/maliyet alanları, `featured`, bölüm adı ve hikâye izni bütünlüğü) |
| Testlerin hata yakaladığı | `approvedAt`, bölüm adı ve hikâye izni kuralları geçici olarak kapatıldı | 3 test düştü; geri alınınca 51/51 |
| GÖREV 001 duman testi | `scripts/smoke-test.mjs` | 20/20 |
| Site testi (yayın) | `site-test.mjs dist` | 8 sayfa, 452 denetim geçti: onaysız bölüm ve taslak içerik sızmıyor, CTA/form kuralları, bağlantılar, dil, SEO |
| Site testi (taslak önizleme) | `build:drafts` + `site-test.mjs dist-drafts` | 21 sayfa, 1878 denetim geçti: ana sayfanın her bölümü içerikle eşleşiyor (öğe ve adım/soru sayıları), ülke sayfası bölümleri, burs/maliyet "hazırlanıyor", CTA her sayfada, taslak işaretleri |
| Onaylı senaryo | İçerik geçici olarak `published` + `verifiedAt`/`approvedAt` → `astro build --outDir dist-onayli` + site testi | 20 sayfa, 1772 denetim geçti; içerik geri yüklendi |
| Sızıntı denetiminin negatif kanıtı | `dist-drafts/` kopyası yayın çıktısı gibi denetlendi | 100 denetim başarısız (bölüm başlıkları, öğeler, CTA, sayfalar…), çıkış 1 |
| Hatalı veriyle gerçek derleme | Geçici bozma, sonra geri alma | `approvedAt` olmadan `published` bölüm → `InvalidContentEntryDataError`; bilinmeyen bölüm adı → "İçerik bütünlük hatası"; ikisi de çıkış 1 |
| Ekran genişlikleri | Playwright 360/390/768/1366 px | Önizleme 10 sayfa + yayın 5 sayfa × 4 = 60 ölçüm: yatay taşma yok; 360 px'te 24 px'ten küçük dokunma hedefi yok. Görüntüler `docs/gorev-003/` |
| Klavye | Playwright | Tab sırası doğru, tüm odaklarda 3 px çerçeve (koyu bantta sıcak renk); SSS Enter/Boşluk ile açılıp kapanıyor |
| Lighthouse (mobil + masaüstü) | 6 sayfa × 2 (önizleme: ana sayfa, Türkiye, Çin, üniversite, makale; yayın: ana sayfa) | Performans **100**, erişilebilirlik **100**, en iyi uygulamalar **100**; LCP 0.2–0.8 s, CLS 0, TBT ≤ 40 ms, sayfa 6–8 KiB. SEO **63**: tek düşen denetim `is-crawlable` — yayından önce bilinçli `noindex` |
| Kontrast | `tests/contrast.test.ts` + Lighthouse `color-contrast` | 10 metin çifti 5.08–13.11:1; yeni bileşenler yalnız bu çiftleri kullanır; Lighthouse kontrast denetimi geçti |
| CRM derleme / CSS / lint | `pnpm build`; `md5sum`; `pnpm exec eslint app components hooks lib scripts worker db examples` | Başarılı; `5fd40222a12105b576c706d5db3c9a02` (değişmedi); 31 hata / 10 uyarı (değişmedi) |
| Gizli bilgi / kişisel veri / lisans | PR farkı taraması + derlenmiş çıktı taraması | Bkz. PR kanıt yorumu; görsel ve yeni bağımlılık yok |
| Bağımlılık güvenliği | `npm audit` | Değişmedi: `css-what` 4 orta bulgu (§10); bağımlılık değişikliği yok |

**GÖREV 003 düzeltme testleri** (15.12.2026, Node 22.23.5, Chrome 158, Lighthouse 13.8.0). Ham çıktılar PR yorumunda.

| Test | Sonuç |
| --- | --- |
| `rm -rf node_modules && npm ci && npm test` | Başarılı (çıkış 0); `astro check` 43 dosya 0/0/0 |
| Birim testleri | **55/55** (51 + 4 yeni: `claims` zorunlu, `factual` bölümde taslakta kaynak, yayında `verifiedAt`, `none` bölümde istenmez) |
| Testlerin hata yakaladığı | Olgusal iddia kuralı geçici olarak kapatıldı → 2 test düştü; geri alınınca 55/55 |
| Duman testi | 20/20 |
| Site testi (yayın / önizleme) | `dist/` 8 sayfa, **472** denetim; `dist-drafts/` 21 sayfa, **1946** denetim (yeni: `services` bölümü, olgusal bölümün kaynak bağlantıları) |
| Onaylı senaryo | Geçici `published` + tarih: 20 sayfa, **1828** denetim geçti; içerik geri yüklendi |
| Sızıntı negatif kanıtı | `dist-drafts/` yayın gibi denetlendi: **116** denetim başarısız (yeni `services` bölümü dahil) |
| Hatalı veriyle derleme | `factual` bölümde kaynak yok → hata; `factual` + `published` + `verifiedAt` yok → hata; `claims` yok → hata (üçü de çıkış 1) |
| Ekran genişlikleri ve klavye | 60 ölçüm, taşma yok, küçük hedef yok; SSS Enter/Boşluk ile açılıp kapanıyor; odak çerçevesi 3 px. Görüntüler `docs/gorev-003/` (güncellendi) |
| Lighthouse | 6 sayfa × mobil/masaüstü: performans, erişilebilirlik, en iyi uygulamalar **100**; SEO 63 (yalnız bilinçli `noindex`) |
| CRM | Derleme başarılı; CSS `5fd40222a12105b576c706d5db3c9a02`; lint 31 / 10 (değişmedi) |
| `npm audit` | Değişmedi: 4 orta (`css-what`); bağımlılık değişikliği yok |

**GÖREV 003 birleştirme sonrası `main` doğrulaması** (15.12.2026, merge commit `339418f`, Node 22.23.5):

| Test | Sonuç |
| --- | --- |
| Birleştirme öncesi | PR başı = onaylanan `9b4c148`; çakışma yok (`MERGEABLE`, `CLEAN`); birleştirme `--match-head-commit 9b4c148…` ile |
| İçerik eşitliği | `main` ağacı = `9b4c148` ağacı (`3867ac6e114baa9c23efcd6fd981efaa1d82392b`); `git diff 9b4c148 main` boş |
| `npm ci && npm test` | Başarılı (çıkış 0): `astro check` 43 dosya 0 hata; birim **55/55**; duman **20/20**; `dist/` 8 sayfa **472** denetim; `dist-drafts/` 21 sayfa **1946** denetim |
| İçerik `draft` kanıtı | `website/src/content/` altındaki 17 içerik dosyasının 17'si `draft`, `published` 0; içerik dosyalarında `approvedAt`/`verifiedAt` yok. Yayın derlemesinde görünen içerik: ülke 0/2, üniversite 0/2, program 0/2, makale 0/5, ana sayfa bölümü 0/6 |
| `npm audit` | Değişmedi: 4 orta (`css-what`) |

**GÖREV 004 testleri** (15.12.2026, Node 22.23.5, Chrome (Playwright), Lighthouse 13.8.0). Ham çıktılar PR yorumunda.

| Test | Sonuç |
| --- | --- |
| `rm -rf node_modules && npm ci && npm test` | Başarılı (çıkış 0); `astro check` 49 dosya 0/0/0 |
| Birim testleri | **80/80** (55 + 25 yeni: filtre mantığı 19 — tek/çoklu filtre, aynı programda eşleşme, bilinmeyen ücret/burs, para birimleri, ücretsiz eğitim, boş sonuç, temizleme, adres parametreleri, geçersiz/zararlı parametreler, bağlı şehirler; şema 4; bütünlük 2). İki eski test adı yeni kurala göre güncellendi: burs artık zorunlu durum alanı (karar 6), ücret 0 olabilir (karar 3) |
| Duman testi | 20/20 (JS denetimi: "yalnız katalog sayfasında") |
| Site testi | `dist/` 8 sayfa **512**; `dist-drafts/` 25 sayfa **2523**; `dist-fixtures/` 46 sayfa **4517** denetim. Yeni: katalog verisi = görünür kayıtlar, kart/program bağlantıları, ücret/burs verisi, form kuralları, etiketler, program sayfaları, başlık benzersizliği (dil içinde), JS sınırı ve içeriği, sentetik veri sızıntısı |
| Onaylı senaryo | Geçici `published`: 24 sayfa, **2406** denetim; JS yalnız iki katalog sayfasında; içerik geri yüklendi |
| Tarayıcı testleri (Playwright, `dist-fixtures`) | **101/101**: filtreler, bağlı şehir, aynı programda eşleşme, ücret/para birimi, burs, sonuç yok, temizleme, adresle açma, yenileme, geri/ileri, yazarken tek geçmiş kaydı, geçersiz ve zararlı parametre (enjeksiyon yok), dil geçişi filtreyi taşır, JS kapalı, mobil panel klavyeyle, 4 genişlikte taşma ve 24 px hedef |
| Testlerin hata yakaladığı (mutasyon) | 7/7 yakalandı: programlar arası eşleşme (3 test), bilinmeyen ücret = 0 (2), yanlış ülkenin şehri (1), taslak program kataloğa (8 FAIL), sentetik veri yayında (sızıntı denetimi), katalog dışı `<script>`, filtre formuna `method=post` |
| Lighthouse | 6 sayfa × mobil/masaüstü: performans, erişilebilirlik, en iyi uygulamalar **100**, CLS 0; SEO 63 (yalnız bilinçli `noindex`) |
| CRM | Derleme başarılı; CSS `5fd40222a12105b576c706d5db3c9a02`; lint 31 / 10 (değişmedi) |
| Gizli bilgi / kişisel veri | 71 değişen dosya, 2507 eklenen satır: 0 bulgu; `lib/initial-students.ts` değişmedi ve değerleri geçmiyor |
| `npm audit` | Değişmedi: 4 orta (`css-what`); `package-lock.json` değişmedi |

## 10. Bilinen eksikler ve riskler

- **`css-what` bildirimleri (10.12.2026 yayımlandı):** GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff (orta). Zincir: `astro 7.4.14 → svgo 4.1.0 → css-select 6.0.0 → css-what 7.0.0`. Düzeltilmiş `css-what 8.1.0` var, ama `css-select`'in en yeni sürümü (7.0.0) bile `^8.0.0` istiyor ve `svgo 4.1.0` `css-select ^6` kullanıyor; yani düzeltme henüz Astro zincirine ulaşmadı. `svgo` yalnız derleme sırasında, projenin kendi SVG dosyalarını işlerken çalışır; ziyaretçiye giden koda girmez ve kullanıcı girdisi işlemez. Zorla sürüm değiştirmek (npm `overrides`) onaysız sürüm değişikliği olur ve zinciri bozabilir; yapılmadı. `npm audit fix --force` Astro'yu 5.15.9'a düşürür (kırıcı değişiklik); **çalıştırılmadı**. **Neden derleme ortamıyla sınırlı:** site tamamen statik (sunucu yok); `svgo` yalnız `astro build` sırasında projenin kendi SVG dosyalarını küçültürken çağrılır; ziyaretçi girdisi hiçbir zaman CSS seçici ayrıştırıcısına ulaşmaz; derleme çıktısında istemci JavaScript'i yok (site testi denetliyor). **Karar (ChatGPT denetimi, 10.12.2026):** kayıt altında tut, uyumlu üst sürümü bekle, **canlıya yayından önce yeniden değerlendir**; onaysız bağımlılık değişikliği yapma. **GÖREV 003 kontrolü (10.12.2026):** durum değişmedi — `svgo` en yeni sürümü 4.1.0 hâlâ `css-select ^6` / `css-what ^7` istiyor; `npm audit` 4 orta bulgu. Bağımlılık değiştirilmedi. **15.12.2026 kontrolü:** değişmedi (`svgo` 4.1.0, `css-select ^6`; `npm audit` 4 orta). **GÖREV 004 kontrolü (15.12.2026):** değişmedi (`svgo` 4.1.0 → `css-select ^6`; `css-select` 7.0.0 → `css-what ^8`; `css-what` 8.1.0). GÖREV 004 ile katalog sayfasına küçük bir istemci betiği girdi; bu betik `svgo`/`css-what` kullanmaz ve CSS seçici ayrıştırmaz, risk değerlendirmesi değişmez.
- ~~**Astro güvenlik bildirimleri:**~~ **Kapandı (GÖREV 002, Astro 7.4.14).** GHSA-mh32-jxcr-mh9f (dinamik etiket adlarında XSS; iskelette dinamik etiket yok) ve GHSA-r3h5-4585-7x3w (`@astrojs/node` görsel ucu; bu proje o adaptörü kullanmıyor, çıktı tamamen statik). Düzeltilmiş sürüm Astro ≥7.4.7, o da Node ≥22.23.4 istiyor. Öneri: bir sonraki görevde Node'u ≥22.23.4'e (CRM'nin `>=22.13` şartıyla uyumlu) ve Astro'yu güncel 7.4.x sürümüne yükseltmek.
- ~~CRM izolasyonu kalıcı değil~~ — **çözüldü** (04.12.2026, onaylı iki ayar; bkz. §6).
- CRM `pnpm lint` önceden var olan 29 hata / 9 uyarı veriyor (CRM kaynak kodunda; bu görevde dokunulmadı).
- CRM'nin canlı sürümü (Sites) GitHub'dan bağımsız; CRM değişiklikleri ayrıca Sites'a aktarılmalı.
- `PUBLIC_SITE_BRIDGE_KEY` doğrulanmadı (karar 3).
- Kişisel verilerin yurt dışında saklanması riski (bkz. §5, karar 4).
- `lib/initial-students.ts` içinde kaynak kodda kişisel veri.
- Katalog verisi ve üniversite görsellerinin güncelliği ve lisansı doğrulanmadı.
- **GÖREV 003 pazarlama metinleri onay bekliyor:** ana sayfa bölümleri (`website/src/content/sections/`) ve ülke sayfalarının süreç/SSS metinleri Claude taslağıdır (1. denetimden sonra yeniden yazıldı); ChatGPT incelemesi, Kazakça/Rusça ana dil kontrolü ve proje sahibi onayı olmadan yayınlanmaz (`draft`). Hizmet listesi (`services`) proje sahibince doğrulanmalı.
- **GÖREV 004 açık konuları:** uzmanlık alanı kategori listesi onay bekliyor (Issue #9; onaya kadar kategori filtresi yok, program adına göre arama var). Önlisans ("Колледж — 2 года") seviyesi onay bekliyor; CRM kataloğundaki 32 program buna bağlı. CRM eşleştirme planındaki açık sorular: uzaktan eğitim bilgisi, üniversite adı dili, görsel lisansları (`docs/gorev-004/crm-eslestirme-plani.md` §6). Katalog verisi sayfaya gömülü; yüzlerce programa çıkınca sayfa boyutu yeniden ölçülmeli.
- **Sınav, burs ve vize bilgileri yıllık değişir:** TR-YÖS takvimi, Türkiye Bursları ve CGS koşulları, CSCA zorunluluğu ve vize kuralları her yayından önce resmî kaynaklarla yeniden kontrol edilmeli (`verifiedAt`). Göç İdaresi öğrenci ikameti sayfası ve Kazakistan vatandaşlarının Türkiye'ye vizesiz kalış süresi henüz resmî kaynaktan doğrulanamadı.
- Başlangıç sayfası metinleri geçici taslaktır. GÖREV 002 örnek içerikleri doğrulanmadığı için `draft`; yayına alma süreci README'de.
- **Node 22.23.5 bu bilgisayarda yan kurulum:** Mevcut Node 22.14.0 kurulumu (içinde başka global araçlar var) bozulmasın diye 22.23.5 ayrı klasöre kuruldu (`C:\Users\alper\AppData\Local\Programs\node-22.23.5`, SHA256 resmî listeyle doğrulandı) ve testlerde o kullanıldı. Diğer geliştiriciler `website/.node-version` sürümünü kullanmalı.

## 11. Tamamlanan çalışmalar

- [x] Depo incelemesi (main, son commit, Issue/PR, klasör yapısı, CRM API'si)
- [x] `docs/PROJE.md`: onaylı metin + §13 kararlar
- [x] `docs/DURUM.md`: bu dosya
- [x] Teknik değerlendirme ve mimari karar (Astro)
- [x] `website/` Astro başlangıç iskeleti, testler, önizleme
- [x] `README.md` (kök) ek bölüm + `website/README.md`
- [x] `.gitignore`: yeni kurallar eklendi, mevcutlar korundu; `website/.gitignore`
- [x] CRM izolasyonu: onaylı iki ayar (`app/globals.css`, `eslint.config.mjs`) ve testleri
- [x] ChatGPT nihai denetimi (ONAY), proje sahibi kabulü, PR #1 birleştirmesi (06.12.2026)
- [x] GÖREV 002: Astro 7.4.14 / Node 22.23.5, içerik modeli (4 koleksiyon, şema + bütünlük denetimi), iki dil eşleştirmesi, ortak bileşenler, tasarım değişkenleri, örnek içerik, testler
- [x] GÖREV 002 denetim düzeltmesi (doğrulanmamış içerik taslakta, `verifiedAt` zorunluluğu, yayına alma süreci), ChatGPT ONAY, proje sahibi KABUL, PR #4 birleştirmesi (`4333dc1`), Issue #3 kapatıldı (10.12.2026)
- [x] PR #5 birleştirildi (`c93c0ed`); GÖREV 003 dalı ve Issue #6 kaydı
- [x] GÖREV 003: ana sayfa (9 bölüm), Türkiye/Çin sayfa şablonu, ortak bölüm bileşenleri, `sections` koleksiyonu ve onay kuralı, CTA (formsuz), testler, Lighthouse
- [x] GÖREV 003 1. denetim düzeltmesi: danışmanlık odaklı metinler ve `services` bölümü, TR-YÖS, CSCA/HSK, burs/vize bilgileri resmî kaynaklarla, `claims` şema kuralı, testler (15.12.2026)
- [x] GÖREV 003: ChatGPT 2. denetim ONAY, proje sahibi KABUL, PR #7 birleştirmesi (`339418f`), Issue #6 kapatıldı (15.12.2026)
- [x] GÖREV 004 başlangıcı (Issue #9, dal, 7 teknik karar); katalog ve filtreler, üniversite ve program sayfaları, sentetik test derlemesi, CRM eşleştirme planı, testler (15.12.2026) — denetim bekliyor
- [ ] Yönetim paneli: sonraki görevler (§7)

## 12. Sıradaki çalışma

GÖREV 004 PR #10 ile ChatGPT teknik denetimine sunuldu. Uzmanlık alanı kategori listesi ve önlisans seviyesi onay bekliyor; kategori filtresi onaydan sonra aynı PR'a eklenecek. Tüm içerik `draft`. PR birleştirilmeyecek, Issue #9 kapatılmayacak, GÖREV 005'e başlanmayacak (ChatGPT teknik onayı ve proje sahibi kabulü olmadan).

**Sonraki görevlere devredilen açık konular ve teknik riskler:**

1. **`css-what` güvenlik bildirimleri** (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff; `astro → svgo → css-select → css-what 7.0.0`). Risk derleme ortamıyla sınırlı; `npm audit fix --force` çalıştırılmadı, onaysız bağımlılık değişikliği yok. Uyumlu üst sürüm çıkınca ayrı onayla yükseltilecek; **canlıya yayından önce yeniden değerlendirilmeli** (§10).
2. **Örnek içerikler `draft`:** 2 ülke, 2 üniversite, 2 program, 2 makale × 2 dil + 1 taslak makale doğrulanmadı; yayın derlemesinde içerik sayfası yok. Yayına alma ancak doğrulama sürecine göre.
3. **İçerik doğrulama süreci:** `website/README.md` → "İçeriği yayına alma" (kaynak kontrolü → proje sahibi yazılı onayı → `published` + `verifiedAt` → `npm test` → denetim). `published` kayıtta `verifiedAt` ve kaynak şema ile zorunlu.
4. **Canonical/hreflang ve domain:** Domain yok. `SEO.astro` canonical/hreflang'ı `site` ayarı dolunca üretir; o zamana kadar sahte canonical/sitemap yok, `noindex` + `robots.txt` kapalı. Domain gelince üretilen etiketler test edilmeli.
5. **Lisanslı görseller:** Görsel yok. Şema görselde alt metin ve lisansı zorunlu tutuyor; lisansı belirsiz görsel eklenmeyecek.
6. **Mevcut CRM lint sorunları:** CRM kaynak kodunda önceden var olan hatalar (kaynak klasörleriyle sınırlı komutla 31 hata / 10 uyarı; GÖREV 001 kaydında `pnpm lint` 29 / 9). GÖREV 002 yeni hata eklemedi; CRM'ye dokunulmadı.
7. **Kişisel veri ve hukuki uygunluk** (karar 4): hukukçu onayı olmadan gerçek müşteri verisi toplanmayacak; `lib/initial-students.ts` içinde kaynak kodda kişisel veri var (bilinen, önceden var olan).
8. **CRM bağlantı anahtarı:** `PUBLIC_SITE_BRIDGE_KEY` henüz doğrulanmadı (karar 3); form/CRM entegrasyonu görevinde doğrulanacak. Değeri istenmeyecek ve paylaşılmayacak.
9. **GÖREV 003'ten devredilen içerik konuları** (tüm metinler `draft`; yayın için proje sahibinin yazılı onayı + `approvedAt`, olgusal bölümde ayrıca `verifiedAt` gerekir):
   - Kazakça ve Rusça metinlerin nihai içerik onayı (ana dil kontrolü önerilir).
   - Inter Edu hizmet kapsamının (`services` bölümü) proje sahibince doğrulanması.
   - CSCA ders gereksinimleri (bölüme göre fizik/kimya; sınav dili) resmî CSCA kaynağından (csca.cn okunamadı) doğrulanmalı.
   - Kazakistan'a özgü burs (CGS hükümetlerarası kontenjan) ve vize koşulları (Türkiye'ye vizesiz kalış süresi, Göç İdaresi öğrenci ikameti sayfası) resmî kaynaktan doğrulanmalı.
   - Güncel burs dönemleri (Türkiye Bursları, CGS) ve TR-YÖS takvimi her yayından önce yeniden doğrulanmalı.
10. Diğer: CRM canlı sürümü (Sites) GitHub'dan bağımsız; Node 22.23.5 bu bilgisayarda yan kurulum (§10); ChatGPT testleri kendisi çalıştıramıyor (GitHub Actions önerisi kapsam dışı).

**Önerilen sonraki adımlar (görev değildir):** nihai ana sayfa ve ülke sayfası metinleri (ChatGPT taslağı → Miras onayı); örnek içeriklerin doğrulanıp yayına alınması; mevcut CRM kataloğundaki 5 Türk üniversitesinin yeni modele taşınması; yönetim paneli (§7).
