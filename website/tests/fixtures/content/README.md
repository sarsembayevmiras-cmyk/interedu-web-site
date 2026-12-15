# Sentetik katalog verisi (yalnız test)

GÖREV 004, karar 4. Bu klasördeki kayıtların **hepsi uydurmadır**: gerçek üniversiteleri, ücretleri, bursları veya
kabul koşullarını temsil etmez. Adlarda `FIXTURE`, adreslerde `fixture-` bulunur; kaynaklar `example.com`.

- Yalnız `npm run build:fixtures` (→ `dist-fixtures/`) ile, `INTEREDU_FIXTURES=1` ortam değişkeniyle kullanılır.
- Normal yayın (`dist/`) ve taslak önizleme (`dist-drafts/`) derlemelerine girmez; site testi bunu her iki derlemede denetler.
- Amaç: katalog filtrelerinin birleşik eşleşme, bilinmeyen ücret/burs, farklı para birimleri, dönemlik/toplam ücret,
  ücretsiz (0) eğitim, programsız üniversite, aynı slug'ın farklı üniversitelerde kullanılması ve taslak gizleme
  durumlarını gerçek derlemede ve tarayıcıda sınamak.
