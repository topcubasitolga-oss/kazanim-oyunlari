# Kazanım Oyunları

Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına göre hazırlanmış, sesli ve görselli ilkokul oyunları. Öğretmen sınıfı, dersi, temayı ya da öğrenme alanını ve öğrenme çıktısını seçer; ardından 15 oyun şablonundan birini açar (WordWall mantığı).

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

## Dosyalar

| Dosya | İçerik |
|---|---|
| `mufredat.js` | Öğretim programı: dersler, temalar, öğrenme çıktıları, süreç bileşenleri (`tools/build_muf.py` ile `kaynak/` klasöründen üretilir) |
| `kayit.js` | İçerik kaydı (BANK) ve kısa yazım ayrıştırıcısı |
| `icerik/*.js` | Ders havuzları: `tr`, `mat`, `hb`, `fen`, `sosyal`, `ihvd`, `trafik`, `dkab`, `ing`, `sanat`; `eski.js` 1. sınıf pilot havuzlarını bağlar |
| `data*.js` | 1. sınıf pilot havuzları (Hayat Bilgisi Ben ve Okulum, Matematik 1. ve 4. tema) |
| `app.js`, `style.css`, `assets.js` | Uygulama, görünüm, görseller |
| `ornek/` | Oyunlaştırılmış yol denemesi (ana sitede bağlantısı yok) |
| `tools/check.js` | Bütün havuzları üretip denetler: `node tools/check.js` |
| `tools/tek_dosya.py` | Siteyi tek HTML dosyasına toplar |

## Kısa yazım (icerik/*.js)

```
#KOD u|k|d açıklama
q Soru | görsel | Doğru | Yanlış | Yanlış
p Sol | Sağ
g Başlık | Kategori A | Kategori B | 0:öğe | 1:öğe
s Yönerge | birinci | ikinci | üçüncü
```

Her metne `~görsel` eklenebilir (`Elma~🍎`), alt satır için `¶` kullanılır.
