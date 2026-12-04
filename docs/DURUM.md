# Inter Edu — Proje Durumu

**Son güncelleme:** 04.12.2026
**Güncelleyen:** Claude Code (GÖREV 001)

## 1. Onay durumu

- Proje sahibi (Miras Sarsembayev), `docs/PROJE.md` içindeki proje özetini **04.12.2026** tarihinde ChatGPT sohbetinde açıkça **"ONAYLIYORUM"** diyerek onaylamıştır.
- `docs/PROJE.md` içindeki "бекітуін күтіп тұрған" (onay bekliyor, 2026-11-27) ifadesi orijinal metnin parçasıdır ve görev gereği değiştirilmemiştir. Güncel onay durumu bu dosyadaki kayıttır.
- Teknik yaklaşım (PROJE.md §9) onaylı gereksinim değil, **öneri** olarak kabul edilmiştir ve aşağıda ayrıca değerlendirilmiştir.

## 2. Aktif görev

| | |
| --- | --- |
| Görev | GÖREV 001 — Proje Belgeleri, Teknik Değerlendirme ve Başlangıç İskeleti |
| Çalışma dalı | `gorev/001-proje-baslangici` |
| Durum | **Teknik karar bekleniyor** (bkz. §6) |

## 3. Depo durumu (görev başında)

- Depo: `sarsembayevmiras-cmyk/interedu-web-site` (private)
- Ana dal: `main`
- Başlangıç commit: `7cc334f4252b9edc022bd685079489aadec3f8e0` (09.11.2026)
- Görev başında açık Issue: yok. Açık Pull Request: yok. Tek dal: `main`.

## 4. Mevcut CRM'nin teknik durumu

- **Ne:** InterEdu CRM (öğrenci takibi, başvuru listesi), herkese açık başvuru anketi (`/apply`), 5 üniversitelik program kataloğu (`/programs`), Anadolu ürün sayfası. Arayüz dili Rusça.
- **Teknoloji:** React 19, TypeScript, Vinext `1.0.0-beta.5` (beta), Vite 8, Cloudflare Workers + D1 (SQLite), Drizzle ORM, Tailwind 4, pnpm 11.25.0, Node >=22.13.
- **Ortam bağımlılığı:** Uygulama ChatGPT Sites ortamında çalışıyor (`.openai/hosting.json`, `app/chatgpt-auth.ts`, `lib/owner.ts`). Kimlik doğrulama ve üretim veritabanı bu ortama bağlı. GitHub'dan otomatik yayın yok; GitHub'daki değişiklik canlı uygulamayı değiştirmez.
- **Arama motorları:** `app/robots.ts` tüm siteyi indekslemeye kapatıyor (`disallow: /`). CRM için doğru; yeni SEO sitesi bu uygulama üzerinde olamaz.
- **Halka açık siteden başvuru alma API'si — VAR:**
  - `POST /api/website-intake`: `X-InterEdu-Bridge` başlığında paylaşılan gizli anahtar (`PUBLIC_SITE_BRIDGE_KEY` ortam değişkeni) ister, sabit zamanlı karşılaştırma yapar, 20 KB sınırı uygular ve isteği `POST /api/applications` işleyicisine iletir.
  - `/api/applications` başvuruyu istemcinin ürettiği `id` ile kaydeder: aynı `id` tekrar gelirse yeni kayıt açmaz (tekrar gönderime dayanıklı). Saatte 100 başvuru sınırı ve gizli "website" alanıyla bot filtresi var. Açık rıza (`consent: true`) zorunlu.
  - Zorunlu alanlar: `name, phone, city, education, country, product, specialty, year, comment` (Rusça sabit değerlerle doğrulanıyor, örn. `country ∈ {Турция, Китай, Нужна консультация}`). PROJE.md §3'teki kısa form (ad, telefon, ülke, eğitim seviyesi) bu alanlara eşlenmeli; `city`, `product`, `specialty`, `year` için varsayılan değer kararı gerekecek.
  - **Doğrulanamadı:** `PUBLIC_SITE_BRIDGE_KEY` üretim (Sites) ortamında tanımlı mı, bilinmiyor. Bu bilgi proje sahibinden veya Sites panelinden alınmalı.
- **Yeniden kullanılabilir içerik:** `lib/university-catalog.ts`, `lib/catalog-programs.ts`, `lib/catalog-content.ts`, `lib/catalog-fees.ts`, `lib/anadolu.ts` dosyalarında 5 Türk üniversitesinin (Sakarya, Bursa Teknik, İstanbul Topkapı, Işık, Anadolu) program ve ücret verisi var; `public/universities/` altında görseller. Yeni sitenin ilk kataloğu için başlangıç verisi olabilir. Verilerin güncelliği ve görsellerin lisansı doğrulanmalı.
- **Kişisel veri riski:** `lib/initial-students.ts` kaynak kodda başlangıç öğrenci kaydı içeriyor (kişisel veri). Depo private kalmalı; ileride bu kaydın kaynak koddan çıkarılması önerilir (ayrı onayla, CRM'yi bozmayacak şekilde). Verinin kendisi hiçbir rapora kopyalanmadı.

## 5. Teknik değerlendirme

### 5.1 Temel tespitler

1. **Çalışma düzenimiz GitHub üzerinden işliyor.** ChatGPT her değişikliği PR'da denetliyor. Bu nedenle sitenin içeriğinin (sayfa metinleri, üniversite kartları, makaleler) depoda dosya olarak durması denetimi mümkün kılar. WordPress'te içerik depoda değil, hosting'deki MySQL veritabanında durur; içerik değişiklikleri GitHub'a ve ChatGPT denetimine hiç uğramaz.
2. **Mevcut CRM yeni SEO sitesine temel olamaz.** Vinext beta sürümde, Sites ortamına ve ChatGPT girişine bağlı, ve tamamen indekslemeye kapalı. Yeni site ayrı, bağımsız bir uygulama olmalı.
3. **Form → CRM bağlantısı için API zaten mevcut** (`/api/website-intake`). Yeni site, sunucu tarafında bu anahtarı tutan küçük bir uç (endpoint) ile başvuruyu CRM'ye iletebilir. Anahtar asla tarayıcıya gönderilmemeli.
4. **Kişisel verinin Kazakistan'da saklanması — önemli hukuki risk.** Kazakistan'ın kişisel veriler kanunu (PROJE.md §10'daki adilet.zan.kz bağlantısı), kişisel verilerin Kazakistan topraklarındaki bir veritabanında saklanmasını şart koşar (md. 12). Mevcut CRM verileri Cloudflare D1'de (ChatGPT Sites), büyük olasılıkla Kazakistan dışında tutuluyor. Bu, hangi web sitesi teknolojisi seçilirse seçilsin geçerli olan, CRM düzeyinde bir risktir ve **yerel bir hukukçu tarafından değerlendirilmelidir**. Bu değerlendirme hukuki görüş değildir.
5. **Ölçek küçük:** İlk sürümde 10–15 üniversite ve 5 makale var. Beş parametreli filtre (ülke, şehir, bölüm, eğitim dili, ücret) bu ölçekte tarayıcıda, sunucu gerektirmeden çalışabilir.

### 5.2 Seçenekler

| | A. WordPress (aynı depoda, bağımsız) | B. Statik SEO sitesi (Astro), aynı depoda `website/` klasörü | C. Ayrı GitHub deposu |
| --- | --- | --- | --- |
| **Özet** | PHP + MySQL; depoda yalnız özel tema/eklenti kodu tutulur | İçerik Markdown/JSON dosyaları olarak depoda; her sayfa önceden HTML'e derlenir | A veya B, ama CRM'den ayrı bir depoda |
| **SEO uygunluğu** | İyi (Yoast/Rank Math gibi eklentilerle) | Çok iyi: hazır HTML, çok hızlı açılış, sitemap ve hreflang dahili | Teknolojiye bağlı (A veya B ile aynı) |
| **Kazakça + Rusça** | Polylang (ücretsiz) veya WPML (ücretli) eklentisi | Astro'nun dahili çok dilli yönlendirmesi, eklenti gerekmez | — |
| **Katalog + 5 filtre** | Özel içerik türü + alan eklentisi (ACF) + filtre eklentisi (bazıları ücretli) | Üniversite verisi JSON dosyalarında; filtre küçük bir tarayıcı betiği | — |
| **Makale yönetimi** | WordPress yönetim paneli; Miras kendisi düzenleyebilir | Markdown dosyaları; ChatGPT yazar, Claude ekler, PR'da denetlenir. Miras'ın doğrudan düzenlemesi için ileride Git tabanlı bir panel (ör. Decap CMS) eklenebilir | — |
| **Çalışma düzenimize uyum** | Zayıf: içerik ve eklenti güncellemeleri GitHub dışında kalır, yerelde test için PHP + MySQL (Docker) gerekir | Güçlü: her metin ve kod değişikliği PR'da görülür, yerelde tek komutla çalışır | B ile aynı, ama iki depo yönetimi |
| **Form → CRM** | Özel eklenti, sunucuda kuyruk (WP-Cron) | Küçük sunucu fonksiyonu (Cloudflare Pages Function veya yerel hosting'de küçük bir uç) | — |
| **Kişisel veri / KZ saklama** | Kazakistan'daki bir hosting'de kuyruğu yerelde tutmak kolay | Statik sayfalar her yerde barındırılabilir; form ucu gerekirse Kazakistan'daki bir hosting'e konabilir | — |
| **Güvenlik ve bakım** | En yüksek yük: çekirdek, tema ve eklenti güncellemeleri, yönetici girişi koruması, MySQL yedekleri | En düşük: sunucuda veritabanı ve yönetim paneli yok, saldırı yüzeyi çok küçük | — |
| **Tahmini yıllık maliyet** | PROJE.md §10 tahmini: 40–132 bin ₸ (domain + hosting + yedek + eklentiler) | Domain 5–12 bin ₸ + statik barındırma: Cloudflare Pages ücretsiz katmanı 0 ₸ (veya yerel hosting). Bütçenin çok altında | +0 ₸, ama yönetim yükü artar |
| **Mevcut CRM'ye risk** | Düşük (ayrı klasör, ayrı teknoloji) | Düşük (ayrı klasör, kendi `package.json`'ı, CRM dosyalarına dokunulmaz) | En düşük |
| **27.12.2026'ya uygunluk** | Mümkün, ama eklenti seçimi, tema ve iki dil kurulumu zaman alır | Gerçekçi: iskelet hızlı kurulur, zaman içeriğe kalır. CRM bağlantısı Sites tarafındaki anahtara bağlı | Ek depo kurulumu dışında aynı |

**Mevcut React/Vinext yapısını yeniden kullanmak:** Bileşenler ve katalog verisi faydalı. Ancak Vinext beta sürümde ve Sites ortamına bağlı olduğundan, yeni halka açık site için temel olarak önerilmez. Katalog verisi (`lib/*catalog*.ts`) B seçeneğinde JSON'a dönüştürülerek yeniden kullanılabilir. Astro, ihtiyaç halinde React bileşenlerini de çalıştırabilir.

### 5.3 Öneri

**B seçeneğini öneriyorum:** Aynı depoda, `website/` klasöründe, CRM'den tamamen bağımsız, statik çıktı üreten bir Astro sitesi.

Gerekçeler:

1. Her içerik ve kod değişikliği PR'dan geçer, ChatGPT denetleyebilir. WordPress'te içerik bu döngünün dışında kalır.
2. SEO için en güçlü temel: hazır HTML, yüksek hız (Core Web Vitals), dahili çok dil ve sitemap desteği.
3. Bakım ve güvenlik yükü en düşük; veritabanı ve yönetim paneli yok.
4. Maliyet bütçenin çok altında (yalnız domain zorunlu).
5. Form → CRM için hazır API kullanılabilir.

WordPress'in gerçek avantajı: Miras'ın içerikleri geliştiriciye ihtiyaç duymadan panelden düzenleyebilmesi. Bu ihtiyaç kritikse A seçeneği de uygulanabilir; o durumda depo yalnız tema/eklenti kodunu tutar ve içerik denetimi GitHub dışında kalır.

**C (ayrı depo) önerilmiyor:** Kendi `package.json`'ı olan bir `website/` klasörü yeterli izolasyon sağlıyor ve proje sahibinin aynı depo tercihine uyuyor. Ayrı depo oluşturulmadı.

## 6. Açık kararlar (proje sahibinden beklenen)

1. **Mimari:** B (Astro, aynı depo, `website/`) mi, PROJE.md'deki A (WordPress) mı? Bu karar verilmeden iskelet kurulmayacak (GÖREV 001, K05 kuralı).
2. **İçerik düzenleme:** Miras'ın içerikleri kendisinin panelden düzenlemesi ilk sürümde zorunlu mu? (Zorunluysa A'nın lehine bir gerekçe.)
3. **CRM anahtarı:** `PUBLIC_SITE_BRIDGE_KEY` Sites üretim ortamında tanımlı mı? (Form entegrasyonu görevinde gerekecek; anahtarın kendisi sohbete veya depoya yazılmamalı.)
4. **Hukuk:** Kişisel verilerin Kazakistan'da saklanması şartının mevcut CRM (Cloudflare D1) için değerlendirilmesi; yerel hukukçu kim olacak?

## 7. Yapılan testler

Ortam: Windows 11, Node 22.14.0, pnpm 11.25.0 (corepack). Gerçek veritabanına veya Sites ortamına bağlanılmadı.

| Test | Komut | Sonuç |
| --- | --- | --- |
| CRM bağımlılık kurulumu (başlangıç) | `pnpm install --frozen-lockfile` | Başarılı |
| CRM derleme (başlangıç) | `pnpm build` | Başarılı |
| CRM lint (başlangıç) | `pnpm lint` | Başarısız: **önceden var olan** hatalar. Kaynak kodda 31 hata, 10 uyarı (13 `no-explicit-any`, 7 `no-require-imports`, 5 `no-html-link-for-pages` vb.). `pnpm lint`, derlemeden sonra oluşan `dist/` ve `.next/` çıktılarını da taradığı için toplam sayı daha yüksek görünüyor. |
| CRM derleme (değişiklikten sonra) | `pnpm build` | Başarılı |
| CRM lint (değişiklikten sonra) | `pnpm exec eslint app components hooks lib scripts worker db examples` | Başlangıçla aynı: 31 hata, 10 uyarı. Bu görev yalnız `docs/` altına Markdown ekledi; yeni lint hatası yok. |
| Yeni site testleri | — | Yapılmadı: teknik karar bekleniyor |

## 8. Tamamlanan çalışmalar

- [x] Depo incelemesi (main, son commit, Issue/PR, klasör yapısı, CRM API'si)
- [x] `docs/PROJE.md` (onaylı metin, değiştirilmeden)
- [x] `docs/DURUM.md` (bu dosya)
- [x] Teknik değerlendirme ve öneri
- [ ] Yeni site başlangıç iskeleti: **karar bekliyor**
- [ ] README güncellemesi (iki sistemin çalıştırılması): **iskeletle birlikte yapılacak**
- [ ] `.gitignore` yeni site kuralları: **iskeletle birlikte yapılacak** (mevcut kurallar `.env*`, `.dev.vars*`, `*.pem` gizli dosyaları zaten kapsıyor)

## 9. Bilinen eksikler ve riskler

- CRM'nin üretim ortamı (Sites) GitHub'dan bağımsız; CRM tarafında yapılacak değişiklikler ayrıca Sites'a aktarılmalı.
- `PUBLIC_SITE_BRIDGE_KEY` tanımlı değilse form entegrasyonu için Sites tarafında ayar gerekecek.
- Kişisel verilerin Kazakistan dışında saklanması riski (§5.1-4).
- `lib/initial-students.ts` içinde kaynak kodda kişisel veri.
- Katalog verisinin ve üniversite görsellerinin güncelliği ve lisansı doğrulanmadı.

## 10. Sıradaki çalışma

Mimari karardan sonra aynı görev ve aynı PR'da:
seçilen teknolojiyle `website/` başlangıç iskeleti, README bölümleri, `.gitignore` eklemeleri, yeni site derleme testi ve yerel önizleme.
