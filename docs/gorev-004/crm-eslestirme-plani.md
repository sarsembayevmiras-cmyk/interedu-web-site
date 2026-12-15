# CRM kataloğu → yeni site: veri eşleştirme planı (GÖREV 004, karar 7)

**Durum:** Yalnız plan. Bu görevde **veri aktarılmadı**, CRM kaynak kodu değiştirilmedi, kişisel veri veya öğrenci kaydı
kopyalanmadı. Aktarım ayrı bir görevde, proje sahibinin onayıyla ve her kayıt resmî kaynaktan yeniden doğrulanarak yapılır.

**İncelenen CRM dosyaları (yalnız okundu):** `lib/university-catalog.ts`, `lib/catalog-programs.ts`, `lib/anadolu.ts`,
`lib/catalog-fees.ts`, `lib/catalog-content.ts`. Bunlar herkese açık katalog verisidir (dosyadaki not: "Public catalogue
only: no student records"). `lib/initial-students.ts` (kişisel veri) **açılmadı ve plana dahil edilmedi**.

## 1. CRM kataloğunun özeti (15.12.2026)

| | Sayı |
| --- | --- |
| Üniversite | 5 (hepsi Türkiye; 3 devlet, 2 özel; 1'i uzaktan eğitim) |
| Program | 59 |
| Seviye | Önlisans ("Колледж — 2 года") 32, lisans 26, yüksek lisans 1 |
| Eğitim dili | Türkçe 50, İngilizce 8, "programa göre değişir" 1 |
| Ücret | Dönemlik USD 51, dönemlik TRY 1, yıllık TRY 1, ücret yok 6 |
| Ücret kontrol tarihi | 04.11.2026 (CRM'deki `checkedDate`) |

## 2. Üniversite alanları

| CRM (`universityCatalog`) | Yeni site (`universities/<id>.json`) | Kural / not |
| --- | --- | --- |
| `id` | dosya adı (kayıt kimliği) ve `slug` | Aynı değer korunur (ör. `sakarya`). Yeni sitede `sakarya` zaten taslak olarak var: birleştirilir, yinelenmez. |
| `name` (İngilizce) | `name` | Resmî adla karşılaştırılır (ör. "Sakarya University" ↔ yeni sitedeki "Sakarya Üniversitesi"); tek ad seçimi proje sahibine sorulur. |
| `city` (yalnız Rusça) | `city.kk`, `city.ru`, `citySlug` | Kazakça ad eklenir; `citySlug` dilden bağımsız (ör. `istanbul`, `eskisehir`). Aynı şehir her yerde aynı kimlik (bütünlük denetimi). |
| `type` ("Государственный"/"Частный") | `type` (`state`/`private`) | Doğrudan eşleşir. |
| `format` ("В кампусе"/"Дистанционно") | — | **Yeni modelde karşılığı yok.** Anadolu uzaktan eğitim; bu bilgi kaybolmamalı. Öneri: ayrı onayla `format` alanı veya program düzeyinde not. **Karar gerekiyor.** |
| `product` (satış ürünü) | — | Ticari/iç bilgi; sitede yayımlanmaz. Aktarılmaz. |
| `image`, `imageAlt` | `image` (`src`, `alt`, `license`, `credit`) | CRM görsellerinde lisans bilgisi yok ("resmî siteden fotoğraf"). Şema lisansı zorunlu tutar → **lisans belgelenmeden aktarılmaz.** |
| `language` (genel metin) | `languages` (kod listesi) | Programların dillerinden hesaplanır (`tr`, `en`); "Турецкий / английский*" gibi metin taşınmaz. |
| `description` (Rusça) | `description.kk`, `description.ru` | Kazakça çeviri ve ana dil kontrolü gerekir; pazarlama dili GÖREV 003 kurallarına göre (garanti yok). |
| — | `website`, `sources`, `verifiedAt`, `seo` | CRM'de yok; resmî siteden eklenir. Yayın için kaynak + `verifiedAt` zorunlu. |
| `admissions[id]` (`catalog-content.ts`: durum, son tarih, kaynak, not) | `admissionRequirements` (iki dil) ve programlarda `dates` | Tarihler yıllık değişir; aktarım anında resmî kaynaktan yeniden doğrulanır. Geçmiş tarihler aktarılmaz. |

## 3. Program alanları

| CRM (`CatalogProgram`) | Yeni site (`programs/<üniversite>-<slug>.json`) | Kural / not |
| --- | --- | --- |
| `id` (ör. `sakarya-ir`, `anadolu-associate-3`) | dosya adı + `slug` | `slug` okunabilir İngilizce olur (ör. `international-relations`); sıra numaralı kimlikler (`anadolu-associate-3`) adres olarak kullanılmaz. Üniversite içinde benzersiz (bütünlük denetimi). |
| `universityId` | `university` | Doğrudan. |
| `name` (yalnız Rusça) | `field.kk`, `field.ru` | Kazakça ad eklenir. |
| `level` | `level` | "Бакалавриат — 4 года" → `bachelor`; "Магистратура" → `master`. **"Колледж — 2 года" (32 program) için yeni sitede seviye yok** → önlisans seviyesi onayı bekleniyor (15.12.2026 sorusu). Onay gelmeden bu 32 program aktarılmaz. |
| `language` | `language` | "Турецкий" → `tr`, "Английский" → `en`. "Уточнить по программе" geçerli bir değer değildir → resmî kaynaktan doğrulanmadan aktarılmaz. |
| `duration` | `duration.kk`, `duration.ru` | Kazakça eklenir. |
| `fee`, `currency`, `period` | `tuition.amount`, `.currency`, `.period` | "год" → `year`, "семестр" → `semester`, "программа" → `total`. **Dönemlik ücret yıllığa çevrilmez** (karar 3): 52 programın ücreti dönemlik olduğundan katalogdaki yıllık ücret filtresine girmez, sayfada "dönemlik" olarak görünür. Ücreti olmayan 6 program `tuition` olmadan aktarılır ("Нақтыланады"); **0 yazılmaz**. |
| `academicYear` ("2026–2027") | `academicYear` ("2026-2027") | Uzun tire kısa tireye çevrilir (şema ikisini de kabul eder). |
| `feeNote` | `requirements` veya ücret notu | İçerik bazında karar; ücret koşulları (ör. "Orta Asya tarifesi") kaybolmamalı. |
| `source` | `source` (`title`, `url`) | Doğrudan; başlık eklenir. |
| — | `scholarship.status` | CRM'de burs bilgisi yok → hepsi `unknown` (karar 6: "bilinmiyor" ≠ "yok"). |
| — | `verifiedAt` | CRM `checkedDate` (04.11.2026) **kullanılmaz**: aktarım günü resmî kaynakla yeniden kontrol edilip o tarih yazılır. |
| — | uzmanlık kategorisi | Kategori listesi onaylanınca her programa atanır (onay talebi: Issue #9). |

## 4. Aktarılmayacaklar

- `lib/initial-students.ts` ve CRM veritabanındaki her türlü öğrenci/başvuru kaydı (kişisel veri).
- `lib/catalog-fees.ts` içindeki döviz kuru ve tenge tahmini (`fx`, `kztEstimate`, `annualKzt`): bu görevde kur dönüşümü yok (karar 3).
- `product` gibi satış/iç süreç alanları, başvuru formu bağlantıları (`programUrl` → CRM `/apply`).
- Lisansı belgelenmemiş görseller.
- `parentFaq`, `admissionSteps`, `anadoluSteps`: pazarlama metni; gerekirse GÖREV 003 süreciyle (taslak → onay) yeniden yazılır.

## 5. Önerilen aktarım adımları (ayrı görev)

1. Önlisans seviyesi, uzaktan eğitim bilgisi ve uzmanlık kategorileri için onaylar.
2. Tek seferlik dönüştürme betiği: CRM dosyalarını **okur**, `website/src/content/` altına **`draft`** kayıtlar yazar. CRM'ye yazmaz.
3. Her kayıt için resmî kaynak kontrolü (ücret, dil, tarih), Kazakça metin ve ana dil kontrolü.
4. Proje sahibinin yazılı onayıyla `published` + `verifiedAt`.
5. `npm test` (şema, bütünlük, site testi) ve sızıntı denetimleri.

## 6. Açık sorular (proje sahibi)

1. Önlisans ("Колледж — 2 года") için yeni seviye eklensin mi? (32 program buna bağlı.)
2. Uzaktan eğitim bilgisi (Anadolu) nasıl gösterilsin: üniversite alanı mı, program notu mu?
3. Üniversite adı: İngilizce mi ("Sakarya University"), resmî Türkçe mi ("Sakarya Üniversitesi")?
4. CRM görsellerinin lisansı var mı? Yoksa görselsiz yayın.
