# Kazanım Oyunları

Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına göre hazırlanmış, sesli ve görselli ilkokul oyunları. Öğretmen sınıfı, dersi, temayı ya da öğrenme alanını ve öğrenme çıktısını seçer; ardından o çıktıya uygun oyun şablonlarından birini açar (WordWall mantığı; 15 şablon var, her çıktıda yalnızca uyanlar gösterilir).

**Durum:** taslak. Sorular öğretim programına göre hazırlandı ya da kurala göre üretiliyor; yayından önce uzman ekip onayından geçecek.

## Kapsam

1-4. sınıf, 12 ders, 1271 öğrenme çıktısı (kaynak: tymm.meb.gov.tr öğretim programları).

| Ders | Sınıf | İçerik |
|---|---|---|
| Türkçe | 1-4 | Çıktının o temadaki süreç bileşenlerine göre bloklardan kurulur: ses-harf, hece, eş/zıt/eş sesli sözcük, deyim, atasözü, noktalama, büyük harf, tema metinleri (konu, ana fikir, 5N1K, olay sırası) |
| Matematik | 1-4 | Kurala dayalı üreteçler; sorular her açılışta yeniden üretilir |
| Hayat Bilgisi | 1-3 | Çıktı başına elle yazılmış soru, eşleştirme, gruplama ve sıralama |
| Fen Bilimleri | 3-4 | Aynı |
| Sosyal Bilgiler, İHVD, Trafik Güvenliği, Din Kültürü | 4 | Aynı |
| İngilizce | 2-4 | Tema sözcük ve kalıplarından beceriye göre (dinleme, okuma, sözcük, dil yapısı, yazma, konuşma) üretilir; İngilizce seslendirilir |
| Görsel Sanatlar, Müzik, Beden Eğitimi ve Oyun | 1-4 | Bilgi boyutu olan çıktılara havuz; üretim, söyleme ve hareket çıktıları "oyuna uygun değil" olarak işaretlidir |

Her çıktının yanında durumu yazar: **Oyun hazır**, **Kısmen uygun** (oyun bilgi boyutunu destekler, uygulama sınıfta yapılır) ya da **Oyuna uygun değil**.

Bağlantılar paylaşılabilir: `#/sınıf/ders/tema/çıktı` (ör. `#/2/matematik/3/MAT.2.2.4`).

## Şablonlar

Bil Bakalım, Kutuyu Aç, Balon Patlat, Eşleştir, Hafıza Kartları, Grupla, Çarkıfelek, Doğru mu Yanlış mı, Yarışma, Eşini Bul, Bilgi Kartları, Köstebek Vur, Sırala, Labirent, Uçan Meyve.

### Şablon uygunluğu

Her öğrenme çıktısında yalnızca içeriğine uyan şablonlar açılır (`uygunluk.js`); gizlenenler çıktı sayfasında nedenleriyle listelenir. Karar çıktının bütün tohumlarındaki havuzlara bakılarak verilir, oyunlar da yalnızca kurala uyan soru ve öğeleri kullanır.

- **İçerik yoksa açılmaz.** Eşleştirme oyunları kavram çifti, Grupla ve Köstebek gruplama, Sırala doğal bir sıralama ister. İçerik üreteçleri ilgisiz dolgu koymaz: Türkçede eş/zıt anlamlı sözcük, sözcük-resim, hece ve cümle kurma içerikleri yalnızca süreç bileşenleri bunu istiyorsa eklenir; İngilizcede sözcük-resim eşleri dinleme, sesletim, okuma ve sözcük çıktılarında, sınıflama L3, R3 ve V1'de, cümle kurma G, W ve S3-S5'te, sıralı sözcükler (günler, aylar) V1'de kullanılır. Tek doğru sırası olmayan sıralamalar (çanta hazırlama, okul sonrası planı, kroki çizimi, levha grupları) kaldırıldı.
- **Balon Patlat, Uçan Meyve, Labirent** kısa cevaplı (24/20 karakter) ve okuma metinsiz sorularla oynanır.
- **Yarışma** süreli olduğu için okuma metinli sorular ve sınıf düzeyine göre uzun sorular (soru ve seçenekler toplamı 1. sınıfta 80, 4. sınıfta 140 karakteri geçen) girmez.
- **Doğru mu Yanlış mı** olumsuz kurulu soruları (…değildir?, yanlış yazılmıştır) kullanmaz.
- **Hafıza Kartları** kısa kartlarla oynanır (1. sınıfta 12, 4. sınıfta 20 karakter; resimli kartta biraz daha uzun); yanlış yazılış içeren eşler hafıza oyununa girmez.
- **Köstebek Vur** üç saniyede tanınacak kısa öğeler ister; işlem gerektiren öğeler (ör. 27 + 15) girmez. Yönergede grubun sorusu da okunur, hedef olumsuz adlı kategori (Yok, Olmaz, … değil) olmaz.
- **Saygı:** Din Kültürü çıktılarında vurma, patlatma, yakalama oyunları (Köstebek, Balon, Uçan Meyve); İstiklâl Marşı, Atatürk ve bayrakla ilgili çıktılarda Köstebek kullanılmaz.

Rapor: `node tools/uygunluk_rapor.js rapor.csv` her çıktının açık ve gizli şablonlarını nedenleriyle yazar.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `mufredat.js` | Öğretim programı: dersler, temalar, öğrenme çıktıları, süreç bileşenleri (`tools/build_muf.py` ile `kaynak/` klasöründen üretilir) |
| `kayit.js` | İçerik kaydı (BANK) ve kısa yazım ayrıştırıcısı |
| `icerik/*.js` | Ders havuzları: `tr`, `mat`, `hb`, `fen`, `sosyal`, `ihvd`, `trafik`, `dkab`, `ing`, `sanat`; `eski.js` 1. sınıf pilot havuzlarını bağlar |
| `data*.js` | 1. sınıf pilot havuzları (Hayat Bilgisi Ben ve Okulum, Matematik 1. ve 4. tema) |
| `app.js`, `style.css`, `assets.js` | Uygulama, görünüm, görseller |
| `ornek/` | Oyunlaştırılmış yol denemesi (ana sitede bağlantısı yok) |
| `uygunluk.js` | Şablon uygunluğu: hangi çıktıda hangi şablonun açılacağı ve oyunlara giren öğeler |
| `tools/check.js` | Bütün havuzları üretip denetler: `node tools/check.js` |
| `tools/uygunluk_rapor.js` | Çıktı başına açık ve gizli şablonları nedenleriyle listeler (CSV) |
| `tools/tek_dosya.py` | Siteyi Claude artifact'ı için tek sayfaya toplar (çizimler `emo-*.js` demetlerinde) |
| `ses.js`, `ses/` | Hazır seslendirme: `ses/p/<paket>.mp3` sesler, `ses/i/<tema>.json` dizinler |
| `emoji.js`, `img/e/` | Emojilerin yerine gösterilen 3B çizimler |
| `tools/ses_topla.js` → `tools/ses_uret.py` → `tools/ses_paket.py` → `tools/ses_denetle.js` | Seslendirme hattı: metinleri topla, seslendir, paketle, denetle |
| `tools/okunus.py` | Sayı, kesir, saat, birim, işlem ve kısaltmaların okunuşu |
| `tools/gorsel_yap.py` | 3B çizim setini üretir |

## Oyun testi

`tools/oyun_testi.py` bütün oyunları gerçek dokunuşlarla baştan sona oynatır (Playwright gerekir; site yerelde bir sunucudan açılır):

```
python3 -m http.server 8765 &
python3 tools/oyun_testi.py --url http://127.0.0.1:8765/index.html --boyut 768x1024 --her 1
```

Her ders-sınıftan öğrenme çıktısı seçer, 15 oyunun her birini başlatıp `tools/oyun_botu.js` ile oynar. Dokunmadan önce düğmenin
üstünü başka bir öğenin kapatıp kapatmadığına, ekranda olup olmadığına bakar; sayfa hatalarını, yatay taşmayı, kesilen yazıları ve
bitmeyen oyunları listeler. `--boyut 390x844` telefon, `1366x650` dizüstü için. `--parca 0/2` ve `1/2` ile iki parça paralel koşar.

## Seslendirme

Oyunlardaki bütün cümleler (arayüz, oyun tanıtımları, sorular, seçenekler, kartlar) önceden seslendirilir; tarayıcının kendi sesine yalnızca listede olmayan bir metin için başvurulur.

- Türkçe ses: Piper `tr_TR-fahrettin-medium` (veri seti CC0), İngilizce ses: Piper `en_GB-cori-high` (kamu malı LibriVox kayıtları). Modeller k2-fsa/sherpa-onnx sürümlerinden alındı.
- Üretici havuzlar (Matematik, Türkçe, İngilizce) `kayit.js` içindeki 4 sabit tohumla üretilir; böylece her sorunun metni önceden bilinir.
- Her metnin anahtarı `ses.js` içindeki `sesKey(dil, metin)` işlevidir. Tarayıcı, temanın dizininden paketi ve bayt aralığını bulur, sesi HTTP Range isteğiyle indirir.
- İçerik değişince: `node tools/ses_topla.js liste.json`, `python3 tools/ses_uret.py liste.json onbellek/`, `python3 tools/ses_paket.py liste.json onbellek/`, `node tools/ses_denetle.js liste.json`.

## Görseller

Emojiler oyun içinde 3B çizimlerle gösterilir: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) 3D (MIT lisansı), bayraklar [Twemoji](https://github.com/jdecked/twemoji) (CC BY 4.0). Aile ve arkadaş görselleri Fluent kişi çizimlerinden birleştirildi. Lisans metni: `img/e/LICENSE-fluentui-emoji.txt`.

## Kısa yazım (icerik/*.js)

```
#KOD u|k|d açıklama
q Soru | görsel | Doğru | Yanlış | Yanlış
p Sol | Sağ
g Başlık | Kategori A | Kategori B | 0:öğe | 1:öğe
s Yönerge | birinci | ikinci | üçüncü
```

Her metne `~görsel` eklenebilir (`Elma~🍎`), alt satır için `¶` kullanılır.
