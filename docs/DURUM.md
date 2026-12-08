# Inter Edu — Proje Durumu

**Son güncelleme:** 08.12.2026
**Güncelleyen:** Claude Code (GÖREV 001 kapanışı)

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

## 2. Görev durumu

| | |
| --- | --- |
| Görev | GÖREV 001 — Proje Belgeleri, Teknik Değerlendirme ve Başlangıç İskeleti |
| Çalışma dalı | `gorev/001-proje-baslangici` |
| PR | #1 |
| Durum | **Tamamlandı** — teknik onay + proje sahibi kabulü |
| Birleştirme | 06.12.2026, proje sahibi; merge commit `88d239939e485b919e340e2af82daeafecad9f71` (ebeveynler: `7cc334f` ve onaylanan `558628e`). `main` içeriği `558628e` ile birebir aynı. |
| Issue | GÖREV 001 için GitHub Issue açılmamıştı; kapatılacak Issue yok. |
| Sonraki görev | GÖREV 002 — İçerik modeli ve ortak sayfa düzeni (ChatGPT talimatı bekleniyor; başlanmadı) |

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

- **Astro `7.3.8`** (sürüm sabit). Neden 7.3.8: Astro 7.4.x, Node `>=22.22`–`>=22.23.4` istiyor. Proje Node `>=22.13` ile çalışıyor; iki projenin aynı Node sürümüyle çalışması için Node 22.12'yi destekleyen son sürüm seçildi. Bağımlılıklar, CRM'nin tedarik zinciri kuralına benzer biçimde yalnız en az 7 gün önce yayımlanmış sürümlerden kuruldu (`npm install --before=2026-11-27`).
- **Paket yöneticisi npm.** Kök dizindeki `pnpm-workspace.yaml`, `website/` içinde pnpm kullanılırsa klasörü CRM'nin çalışma alanına bağlayabilirdi; npm bunu yapmaz ve iki proje bağımsız kalır.
- **İçerik:** `/kk/` ve `/ru/` başlangıç sayfaları (Inter Edu adı, kısa tanıtım, "site hazırlanıyor" notu), dil geçişi, `/` adresinden `/kk/`'ye yönlendirme. Metinler geçici taslaktır; içerik sürecine göre (ChatGPT yazar → Miras onaylar) değiştirilecek.
- **Erişilebilirlik:** Dil menüsünün `aria-label` etiketi sayfa dilinde ("Тілді таңдау" / "Выбор языка"); aktif dil rengi WCAG AA kontrastını sağlıyor (ChatGPT 2. denetim düzeltmesi).
- **Yayından önce kapalı:** Her sayfada `noindex`, `robots.txt` içinde `Disallow: /`. Yayın görevinde açılacak.
- **Yok (kapsam dışı):** katalog, tasarım sistemi, form, CRM bağlantısı, analitik, istemci JavaScript'i.

### CRM izolasyonu — yapılan kontroller

- CRM'nin derleme çıktısı, `website/` varken ve yokken karşılaştırıldı. Dosya yapısı ve CSS birebir aynı. Değişen 48 dosya, `website/` yokken arka arkaya yapılan iki derlemede de aynı sayıda değişiyor; fark derlemenin rastgele `BUILD_ID` değerinden geliyor, `website/` klasöründen değil.
- **Bulunan ve çözülen sorun:** CRM'nin Tailwind 4'ü, depodaki dosyaları otomatik tararken `website/` ve `docs/` klasörlerini de okuyor ve bu dosyalarda Tailwind sınıf adına benzeyen kelimeler görürse CRM CSS'ine ekliyor. `astro.config.mjs` içindeki çıktı türü satırında geçen İngilizce "statik" kelimesi, CRM CSS'ine fazladan bir konumlandırma sınıfı (`position` kuralı) ekliyordu. Satır kaldırıldı (statik çıktı zaten Astro'nun varsayılanı). Aynı kelime bu belgede de geçtiğinde aynı etki görüldü; ifade değiştirildi. CSS yeniden birebir aynı. (Bu yüzden bu bölümde o kelime bilerek yazılmamıştır.)
- **Kalıcı çözüm — uygulandı (proje sahibi onayı: 04.12.2026, bkz. §1):** Yalnız şu iki ayar değişti; CRM'nin kaynak kodu, veritabanı, API'si ve iş mantığı değişmedi.
  1. `app/globals.css` (2. ve 3. satır): `@source not "../website";` ve `@source not "../docs";`. Tailwind bu iki klasörü artık taramıyor. Bu satırlar yalnız derleme aracına talimattır; çıkan CSS'e girmez.
  2. `eslint.config.mjs`: `globalIgnores` listesine `"website/**"`. CRM'nin `pnpm lint` komutu artık yerelde oluşan `website/.astro/` tip dosyalarını taramıyor (önceden 6 hata).
- **Etkinlik kanıtı (Tailwind):** `website/src/` ve `docs/` içine geçici olarak Tailwind sınıf adları içeren iki deneme dosyası konuldu ve CRM derlendi. Ayarlar varken CSS özeti `5fd40222…` (değişmedi); ayarlar geri alındığında `aca79b14…` (deneme sınıfları CSS'e girdi). Deneme dosyaları silindi, depoya girmedi.
- **Not (yalnız bu bilgisayar):** Depo, adında `İ` harfi geçen bir klasörde olduğu için ESLint'in yok sayma kuralları (`dist/**` dahil hiçbiri) bu yolda çalışmıyor. Bu, Node'un Windows'ta yolları küçük harfe çevirirken `İ` harfini iki karaktere dönüştürmesinden kaynaklanıyor; ayarlardan değil. Lint ölçümleri bu yüzden aynı commit'in ASCII bir yolda açılmış ayrı çalışma kopyasında (`git worktree`) yapıldı. Başka bilgisayarlarda ve GitHub'da bu sorun yoktur.

## 7. Yönetim paneli planı (karar 2 — sonraki görevler için)

Panelin işi: Miras'ın üniversiteleri, fiyatları, kabul tarihlerini ve SEO makalelerini kod yazmadan düzenlemesi.

- **Ön koşul (bir sonraki görevde):** İçerik, Astro "content collections" yapısında dosyalar halinde tutulmalı (üniversiteler: yapılandırılmış veri dosyaları; makaleler: Markdown; her biri Kazakça ve Rusça). Panel bu dosyaları düzenler. İçerik modeli baştan buna göre kurulursa panel sonradan kolay eklenir.
- **Önerilen yaklaşım: Git tabanlı panel (ör. Decap CMS).** Panelde yapılan her değişiklik depoda bir commit veya PR olur. Böylece Miras'ın düzenlemeleri de GitHub'da görünür, istenirse ChatGPT tarafından denetlenir ve geri alınabilir. Ücretsiz ve açık kaynak. Giriş için GitHub hesabı ve küçük bir OAuth yardımcı servisi gerekir (barındırma seçimine bağlı).
- **Alternatifler:** Keystatic (Git tabanlı, sunucu tarafı çalışma ortamı ister), TinaCMS (bulut hizmeti, ücretsiz katman sınırlı). Seçim, barındırma kararıyla birlikte panel görevinde yapılacak.
- **Zamanlama:** Yayından önce (karar 2). 27.12.2026 hedefi için katalog ve makale yapısından hemen sonra planlanması önerilir.

## 8. Önerilen yol haritası (görev değildir; ChatGPT görev yazarken kullanabilir)

1. İçerik modeli ve sayfa düzeni: content collections (üniversite, makale, iki dil), ana menü, alt bilgi. Node `>=22.23.4` + Astro'nun güncel 7.4.x sürümüne yükseltme (bkz. §10).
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

## 10. Bilinen eksikler ve riskler

- **Astro güvenlik bildirimleri:** GHSA-mh32-jxcr-mh9f (dinamik etiket adlarında XSS; iskelette dinamik etiket yok) ve GHSA-r3h5-4585-7x3w (`@astrojs/node` görsel ucu; bu proje o adaptörü kullanmıyor, çıktı tamamen statik). Düzeltilmiş sürüm Astro ≥7.4.7, o da Node ≥22.23.4 istiyor. Öneri: bir sonraki görevde Node'u ≥22.23.4'e (CRM'nin `>=22.13` şartıyla uyumlu) ve Astro'yu güncel 7.4.x sürümüne yükseltmek.
- ~~CRM izolasyonu kalıcı değil~~ — **çözüldü** (04.12.2026, onaylı iki ayar; bkz. §6).
- CRM `pnpm lint` önceden var olan 29 hata / 9 uyarı veriyor (CRM kaynak kodunda; bu görevde dokunulmadı).
- CRM'nin canlı sürümü (Sites) GitHub'dan bağımsız; CRM değişiklikleri ayrıca Sites'a aktarılmalı.
- `PUBLIC_SITE_BRIDGE_KEY` doğrulanmadı (karar 3).
- Kişisel verilerin yurt dışında saklanması riski (bkz. §5, karar 4).
- `lib/initial-students.ts` içinde kaynak kodda kişisel veri.
- Katalog verisi ve üniversite görsellerinin güncelliği ve lisansı doğrulanmadı.
- Başlangıç sayfası metinleri geçici taslaktır; Miras onaylamadı.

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
- [ ] Yönetim paneli: sonraki görevler (§7)

## 12. Sıradaki çalışma

GÖREV 001 tamamlandı. ChatGPT GÖREV 002'yi (İçerik modeli ve ortak sayfa düzeni; §8 madde 1) yazacak; talimat gelmeden başlanmaz.

**GÖREV 002 ve sonrasına devredilen teknik riskler:**
1. **Astro güvenlik bildirimleri** (§10): düzeltilmiş Astro sürümü Node `>=22.23.4` istiyor. GÖREV 002'de Node + Astro 7.4.x yükseltmesi önerilir.
2. **Önceden var olan CRM lint hataları:** 29 hata / 9 uyarı (CRM kaynak kodunda; GÖREV 001'de dokunulmadı).
3. **CRM canlı sürümü (Sites) GitHub'dan bağımsız:** `main`'e giren CRM ayar değişiklikleri Sites'a ayrıca aktarılmalı (yalnız geliştirme aracı ayarları; çalışmayı etkilemez).
4. **`PUBLIC_SITE_BRIDGE_KEY` doğrulanmadı** (karar 3, form görevinde).
5. **Kişisel veri / hukuk** (karar 4): hukukçu onayı olmadan gerçek müşteri verisi toplanmaz; `lib/initial-students.ts` kaynak kodda kişisel veri içeriyor.
6. **İçerik:** başlangıç metinleri geçici taslak; katalog verisi ve görsel lisansları doğrulanmadı. Domain yok (sitemap, hreflang, `site` ayarı).
7. **Doğrulama sınırı:** ChatGPT testleri kendisi çalıştıramıyor; GitHub Actions ile otomatik test önerisi ayrı görev olarak bekliyor.
