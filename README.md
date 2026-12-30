# Kazanım Oyunları

Türkiye Yüzyılı Maarif Modeli öğrenme çıktılarına göre hazırlanmış, sesli ve görselli ilkokul oyunları. Öğretmen sınıfı, dersi, temayı ya da öğrenme alanını ve öğrenme çıktısını seçer; ardından o çıktıya uygun oyun şablonlarından birini açar (WordWall mantığı; 16 şablon var, her çıktıda yalnızca uyanlar gösterilir).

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

Yarışmalar: Zirve Yarışması, Bilgi Yarışması. Oyunlar: Bil Bakalım, Kutuyu Aç, Balon Patlat, Eşleştir, Hafıza Kartları, Grupla, Çarkıfelek, Doğru mu Yanlış mı, Eşini Bul, Bilgi Kartları, Köstebek Vur, Sırala, Labirent, Uçan Meyve, Anlat Bakalım (sözlü ve açık uçlu sorular; aşağıda "Soru türleri").

### Yarışmalar

İki yarışma da tek ekranda oynanır (canlı, çok cihazlı oyun değildir) ve en az 10 soru ister. Oyuncu ya da takım dokuz 3B karakterden birini seçer.

- **Zirve Yarışması:** jokerli bilgi yarışması. On basamak vardır; her doğru cevap karakteri dağda bir basamak çıkarır. 3. ve 7. basamak kamptır: yanlış cevapta son kampa (kamp yoksa dağın eteğine) dönülür, yanlış yapılan soru sıranın sonuna eklenir. Üç joker birer kez kullanılır: **Yarı yarıya** (iki seçenek kalır), **Seyirciye sor** (oy çubukları), **İbibik'e sor** (doğru seçeneği gösterir). Süre yoktur; oyun zirvede ya da 16 soru sorulunca biter. Zirve 3, 7. basamak ve üstü 2 yıldızdır.
- **Bilgi Yarışması:** süreli yarışma (soru başına 20 saniye, 1. sınıfta 25). Tek başına ya da 2-4 takım sırayla oynar. Doğru cevap 50 puan, hız 50 puana kadar ek kazandırır; art arda doğrular seri puanı getirir (en çok 30). Her oyuncunun üç jokeri vardır: **Yarı yarıya**, **Süreyi durdur**, **Çift puan**. Sonunda karakterler kürsüye çıkar; tek kişilik oyunda en iyi puan cihazda saklanır.
- **Soru havuzu** (`UYGUN.havuz`): çıktının bütün tohumlardaki soruları ve eşi tartışmasız eşleştirme kümelerinden (sözcük-resim, eş ve zıt anlamlı, işlem-sonuç, deyim-anlam gibi belirli yönergesi olanlar) türetilen sorular. Yönergesiz kavram-açıklama çiftleri soruya çevrilmez; çünkü başka bir çiftin sağı da doğru sayılabilir. Havuz 10'a ulaşmıyorsa aynı temadaki öbür hazır çıktıların sorularıyla 10'a tamamlanır; en az yarısı çıktının kendisinden gelmelidir. Eklenen soru sayısı başlangıç kartında, kaynağı sorunun altında yazar.

### Şablon uygunluğu

Her öğrenme çıktısında yalnızca içeriğine uyan şablonlar açılır (`uygunluk.js`); gizlenenler çıktı sayfasında nedenleriyle listelenir. Karar çıktının bütün tohumlarındaki havuzlara bakılarak verilir, oyunlar da yalnızca kurala uyan soru ve öğeleri kullanır.

- **İçerik yoksa açılmaz.** Eşleştirme oyunları kavram çifti, Grupla ve Köstebek gruplama, Sırala doğal bir sıralama, Anlat Bakalım sözlü soru ister (sözlü sorusu olmayan çıktıda Anlat Bakalım gizlenenler arasında da anılmaz). İçerik üreteçleri ilgisiz dolgu koymaz: Türkçede eş/zıt anlamlı sözcük, sözcük-resim, hece ve cümle kurma içerikleri yalnızca süreç bileşenleri bunu istiyorsa eklenir; İngilizcede sözcük-resim eşleri dinleme, sesletim, okuma ve sözcük çıktılarında, sınıflama L3, R3 ve V1'de, cümle kurma G, W ve S3-S5'te, sıralı sözcükler (günler, aylar) V1'de kullanılır. Tek doğru sırası olmayan sıralamalar (çanta hazırlama, okul sonrası planı, kroki çizimi, levha grupları) kaldırıldı.
- **Balon Patlat, Uçan Meyve, Labirent** kısa cevaplı (24/20 karakter) ve okuma metinsiz sorularla oynanır.
- **Yarışmalar** en az 10 soru ister (yukarıdaki havuz kuralı). **Bilgi Yarışması** süreli olduğu için okuma metinli sorular ve sınıf düzeyine göre uzun sorular (soru ve seçenekler toplamı 1. sınıfta 80, 4. sınıfta 140 karakteri geçen) girmez; **Zirve Yarışması** süresizdir, bu sorular da sorulur.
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
| `icerik/deneme.js` | Denenen içerik: yalnızca deneme modunda (`?deneme`) havuza katılır; onaylanınca dersin dosyasına taşınır. Şu an boş |
| `data*.js` | 1. sınıf pilot havuzları (Hayat Bilgisi Ben ve Okulum, Matematik 1. ve 4. tema) |
| `app.js`, `style.css` | Uygulama ve görünüm (renk, yazı, hareket belirteçleri `style.css` başında) |
| `sinif.js` | Sınıf modunun verisi ve hesapları: sınıf, öğrenci, gönderilen bölüm, sonuç, puan, rozet, sıralama, raporlar. Ekran çizmez; Node'da denenir |
| `sinif-ekran.js` | Sınıf modunun ekranları: öğretmen paneli, okul paneli, öğrenci girişi ve sayfası, oyun sonu kazanç kartı |
| `asistan.js` | Bilge Baykuş yapay zekâ asistanının kuralları, taşıyıcısı, sitedeki mikrofon ve ses bağlantısı, korumaları (yalnızca deneme adresinde açık). Penceresini `app.js` çizer |
| `bilge-ses-isci.js` | Bilge'nin kendi sesi: Supertonic 3 modelini tarayıcıda çalıştıran işçi (modül Web Worker). Sayfa tarafı `asistan.js` içindeki `modelSesi` |
| `sw.js` | Sayfayı yalıtan service worker: belge ve işçi yanıtlarına iki başlık ekler (COOP, COEP), başka hiçbir isteğe dokunmaz, önbellek tutmaz. Ses modeli ancak yalıtık sayfada birkaç işlemci çekirdeği kullanabilir. Yalnızca asistanın sitede açık olduğu sayfa kaydeder (`asistan.js`: `yalit`) |
| `ses/m/`, `ses/ort/` | Ses modeli (Supertone, OpenRAIL-M; k2-fsa/sherpa-onnx'in 8 bitlik dönüşümü, 145 MB) ve çalıştırıcısı (ONNX Runtime Web, MIT, 15 MB). Kaynak ve lisans notları klasörlerdeki `BILGI.md` dosyalarında; model lisansının tam metni `ses/m/LICENSE-model-OpenRAIL-M.txt` (dosyalar ziyaretçinin tarayıcısına indiği için lisans kopyası ve kullanım kısıtı bildirimi onlarla birlikte durmalıdır) |
| `img/b/c/`, `tools/bilge_konusma.py` | Bilge'nin konuşan büstü (canlı konuşma): duruş resmi ve üstüne oturan gaga, göz katmanları; betik bunları 3B çizimlerden üretir |
| `kaynak/asistan/` | Asistanın sunucu ucu (`index.ts`): Supabase'de yayında. API anahtarı yalnızca o sunucuda durur |
| `kaynak/sinif/tablolar.sql` | Sınıf modunun sunucu sürümü için tablo ve erişim kuralı taslağı (uygulanmadı) |
| `ornek/` | Oyunlaştırılmış yol denemesi (ana sitede bağlantısı yok) |
| `uygunluk.js` | Şablon uygunluğu: hangi çıktıda hangi şablonun açılacağı ve oyunlara giren öğeler |
| `tools/check.js` | Bütün havuzları üretip denetler: `node tools/check.js` |
| `tools/uygunluk_rapor.js` | Çıktı başına açık ve gizli şablonları nedenleriyle listeler (CSV) |
| `tools/tek_dosya.py` | Siteyi Claude artifact'ı için tek sayfaya toplar (çizimler `emo-*.js` demetlerinde). Claude'daki kopya hep deneme modunda açılır |
| `ses.js`, `ses/` | Hazır seslendirme: `ses/p/<paket>.mp3` sesler, `ses/i/<tema>.json` dizinler; yeni sesin paketleri `ses/p/c-*.mp3`, dizini `ses/i/c.json`. Yeni sesle okunan dersler `ses.js` içindeki `SES_C` listesindedir |
| `emoji.js`, `img/e/` | Emojilerin yerine gösterilen 3B çizimler |
| `img/s/`, `img/k/` | Blender ile çizilen 3B sahneler (oyun arka planları, dağ, kürsü, yarışma kartı resimleri) ve karakterler (`ad.webp` duruş, `ad_z.webp` sevinç) |
| `tools/kisi_karesi.py` | Karakter çizimlerini ortak ölçek ve ortak taban hizasıyla `img/k/` karelerine çevirir (sekiz oyuncu karakteri ve Bilge Baykuş; 202×300, `ad.webp` duruş, `ad_z.webp` sevinç) |
| `img/a/` | Kapaktaki sıra: Bilge Baykuş ve sekiz arkadaşı, saydam zeminli, kırpılmış; her biri iki boyda (`<ad>.webp`, `<ad>-k.webp`). `app.js`: `KAPAK_SIRA`, `kapakSira` |
| `tools/kapak_karesi.py` | Karakter çizimlerini kırpıp `img/a/` resimlerine çevirir: `python tools/kapak_karesi.py <çizim klasörü>` |
| `tools/bilge_karesi.py` | Bilge Baykuş çizimlerinden `img/b/bilge.webp` (tam boy) ve `img/b/yuz.webp` (yuvarlak yüz) resimlerini hazırlar |
| `img/b/` | Bilge Baykuş'un resimleri: yuvarlak yüz (`yuz.webp`), tam boy (`bilge.webp`), site simgeleri (`simge-64.png`, `simge-180.png`), paylaşım resmi (`paylasim.jpg`) |
| `tools/paylasim_resmi.py` | Paylaşım resmini ve site simgelerini üretir: `python3 tools/paylasim_resmi.py <çizim klasörü>` (yerel sunucu açıkken) |
| `img/o/` | Şablon resimleri: on yedi şablonun kil nesnelerle kurulmuş 3B resmi (`<oyun>.webp` 640×400, `<oyun>-320.webp` 320×200); oyun kartında, şablon rafında ve oyun içi listede kullanılır |
| `img/r/` | Rozetler: on iki rozetin 3B resmi (`<rozet>.webp` 256 piksel, `<rozet>-128.webp`) |
| `tools/sinif_testi.js` | Sınıf modunun hesaplarını dener: `node tools/sinif_testi.js` |
| `tools/sinif_denet.py` | Sınıf modunu tarayıcıda baştan sona dener: `python3 tools/sinif_denet.py [adres] [--gen 390] [--cek klasör]` |
| `tools/asistan_testi.js`, `tools/asistan_denet.py` | Asistanın kurallarını, korumalarını ve sunucu ucunu sahte bir modelle; penceresini tarayıcıda dener: `node tools/asistan_testi.js`, `python3 tools/asistan_denet.py [genişlik]` |
| `tools/rozet_resmi.py` | Rozet çizimlerini iki boyda `img/r/` altına yazar |
| `tools/css_sadelestir.py` | `style.css` içindeki ölü bildirimleri görünümü değiştirmeden ayıklar |
| `kaynak/3b/` | 3B sahnelerin Blender betikleri |
| `tools/kart_resmi.py` | Yarışma kartlarının resimlerini sahne ve karakter dosyalarından derler |
| `tools/sablon_resmi.py` | Şablon resimlerini 3B çizimlerden iki boyda (`img/o/`) hazırlar; yalnızca bir şablon için: `python3 tools/sablon_resmi.py <çizim klasörü> anlat` |
| `tools/ses_ui.py` | Yalnızca arayüz cümlelerinin ses paketini günceller |
| `tools/bilge_ses_denet.py` | Bilge'nin kendi sesini gerçek modelle, tarayıcıda uçtan uca dener: sayfa yalıtımı, indirme, cümlelerin üretilip çalınması, oynayan gaga (`--tek`: yalıtımsız yol) |
| `ses/b/`, `tools/bilge_dolgu.py` | Bilge'nin hazır kısa sözleri (canlı konuşmada yanıt hazırlanırken söylenir; "bir daha söyler misin"): aynı ses modeliyle önceden üretilmiş WAV dosyaları ve onları üreten betik |
| `tools/yalitik_sunucu.py` | Siteyi yalıtık (COOP, COEP başlıklı) sunan yerel sunucu: sitenin yalıtık hâlini öbür denetimlerle denemek için |
| `tools/ses_adim.py` | Ses modelinde adım sayısının sese etkisini ölçer (12 adımlı sese göre mel uzaklığı ve hışırtı payı) |
| `tools/ses_c.py` | Yeni sesin paketlerini (`ses/p/c-*.mp3`, `ses/i/c.json`) Supertonic 3 sesiyle üretir |
| `tools/ses_topla.js` → `tools/ses_uret.py` → `tools/ses_paket.py` → `tools/ses_denetle.js` | Seslendirme hattı: metinleri topla, seslendir, paketle, denetle |
| `tools/okunus.py` | Sayı, kesir, saat, birim, işlem ve kısaltmaların okunuşu |
| `tools/gorsel_yap.py` | 3B çizim setini üretir |

## Oyun testi

`tools/oyun_testi.py` bütün oyunları gerçek dokunuşlarla baştan sona oynatır (Playwright gerekir; site yerelde bir sunucudan açılır):

```
python3 -m http.server 8765 &
python3 tools/oyun_testi.py --url http://127.0.0.1:8765/index.html --boyut 768x1024 --her 1
```

Her ders-sınıftan öğrenme çıktısı seçer, çıktıda açık olan şablonların (en çok 17) her birini başlatıp `tools/oyun_botu.js` ile oynar. Dokunmadan önce düğmenin
üstünü başka bir öğenin kapatıp kapatmadığına, ekranda olup olmadığına bakar; sayfa hatalarını, yatay taşmayı, kesilen yazıları ve
bitmeyen oyunları listeler. `--boyut 390x844` telefon, `1366x650` dizüstü için. `--parca 0/2` ve `1/2` ile iki parça paralel koşar.
`--sec 1|2|3|b|a` soru türünü seçer, `--anahtar HB.2.2.1` tek çıktıyı sınar, `--sorgu deneme` deneme modunu açar.
Ses de sınanır: hazır sesi olmayan metin ve iki sesin karışması (yeni sesli derste şimdiki sesin paketi ya da tersi) kusur sayılır.
Yarışmalarda bot karakter ve oyun biçimi seçer (çıktıya göre tek ya da 2-4 takım), jokerleri dener, her beş sorudan birini bilerek yanlış cevaplar.

## Seslendirme

Oyunlardaki bütün cümleler (arayüz, oyun tanıtımları, sorular, seçenekler, kartlar) önceden seslendirilir; tarayıcının kendi sesine yalnızca listede olmayan bir metin için başvurulur.

- Türkçe ses: Piper `tr_TR-fahrettin-medium` (veri seti CC0), İngilizce ses: Piper `en_GB-cori-high` (kamu malı LibriVox kayıtları). Modeller k2-fsa/sherpa-onnx sürümlerinden alındı.
- Yeni ses (C sesi): Supertonic 3, hazır erkek sesi M3, hız 0.9 (Supertone; model OpenRAIL-M lisanslı; 44,1 kHz, 64 kb/sn). `ses.js` içindeki `SES_C` listesindeki derslerde (şimdilik 2. sınıf Hayat Bilgisi) sorular, seçenekler, bağlam metinleri, sözlü sorular, kartlar ve arayüz cümleleri bu sesle okunur: tarayıcı o derslerde her sesi önce `ses/i/c.json` dizininde arar. Bu dersler Piper listesine girmez. Sayfanın altında seslerin yapay zekâ ile üretildiği yazar.
- Yeni sesin paketlerini üretmek: `node tools/ses_topla.js /tmp/ses_c.json --c`, ardından `CSESI_MODEL=<model klasörü> python3 tools/ses_c.py /tmp/ses_c.json <önbellek>` (iki çekirdekte hızlı yol aracın başında yazar), sonra `node tools/ses_denetle.js /tmp/ses_c.json`. Bir dersi yeni sese geçirmek: `SES_C` listesine `<ders>-<sınıf>` eklenir, iki liste yeniden toplanır.
- Üretici havuzlar (Matematik, Türkçe, İngilizce) `kayit.js` içindeki 4 sabit tohumla üretilir; böylece her sorunun metni önceden bilinir.
- Her metnin anahtarı `ses.js` içindeki `sesKey(dil, metin)` işlevidir. Tarayıcı, temanın dizininden paketi ve bayt aralığını bulur, sesi HTTP Range isteğiyle indirir.
- İçerik değişince: `node tools/ses_topla.js liste.json`, `python3 tools/ses_uret.py liste.json onbellek/`, `python3 tools/ses_paket.py liste.json onbellek/`, `node tools/ses_denetle.js liste.json`. `ses_paket.py` yeni sesin dosyalarına dokunmaz.
- Yalnızca arayüz cümleleri değiştiyse (`sayUI("...")`, `ui("...")`, oyun tanıtımları): `node tools/ses_topla.js liste.json`, `python3 tools/ses_ui.py liste.json`. Öbür paketlere dokunmaz. Aynı cümleler yeni seste de bulunmalıdır: `--c` listesiyle `tools/ses_c.py` yeniden çalıştırılır (yalnızca eksik sesleri üretir).

## Görseller

Oyun arka planları (sınıf, gökyüzü, bahçe, masa, yarışma sahnesi), dağ, kürsü ve karakterler Blender'da kodla modellenip çizildi (Cycles); kaynak betikler `kaynak/3b/` altındadır. Sitenin kahramanı Bilge Baykuş'tur (gözlüklü, mezuniyet kepli, atkılı baykuş); sekiz arkadaşı (aslan, panda, kurbağa, fil, penguen, tilki, tavşan, baykuş) oyunlardaki oyuncu karakterleridir. Bilge kapakta karşılar, başlangıç ve bitiş kartlarında, Zirve Yarışması'nın "Bilge'ye sor" jokerinde ve Labirent'te görünür. 30 Aralık 2026'ya kadar kahraman Tavus'tu; o tarihte kaldırıldı. Şablonların resmi (oyun kartları, şablon rafı) kil nesneler olarak aynı yolla modellendi (`kaynak/3b/ko3.py`). Yazı ailesi Lexend'dir (SIL OFL; lisans `kaynak/yazi/` altında), Türkçe harfler ve matematik işaretleriyle alt küme olarak `style.css` içine gömülüdür; site dışarıdan yazı tipi yüklemez.

Emojiler oyun içinde 3B çizimlerle gösterilir: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) 3D (MIT lisansı), bayraklar [Twemoji](https://github.com/jdecked/twemoji) (CC BY 4.0). Aile ve arkadaş görselleri Fluent kişi çizimlerinden birleştirildi. Lisans metni: `img/e/LICENSE-fluentui-emoji.txt`.

## Görünüm kuralları

Renk, yazı, köşe, gölge ve hareket değerleri `style.css` başındaki belirteçlerden gelir; kurallar yazılırken renk ya da yazı ailesi elle yazılmaz.

- **Dünya:** 3B kil karakterler ve sahneler; güneş sarısı kapak, krem kâğıt, lacivert yazı, pastel ders kartları. Düğmeler basılınca çöker.
- **Yazı:** tek aile (Lexend). Başlıklarda `text-wrap: balance` ve hafif sıkı harf aralığı; en küçük yazı 12 piksel; küçük etiketlerde büyük harf ve açık harf aralığı kullanılmaz.
- **Yerleşim:** kart içinde kart yok; bölümler boşluk ve zemin tonuyla ayrılır. Sayfa 320-1920 piksel arasında yatayda kaymaz; düğme etiketleri kırılmaz; dokunma hedefleri en az 44 piksel.
- **Şablon resimleri:** saydam zeminli 8:5 3B çizim; zemin tonu ders pastellerinden gelir (`app.js` içinde `TON`) ve yan yana gelen kartlarda yinelenmez. Oyun kartında resim kartın üstünü boydan boya kaplar ve nesnenin tepesi karttan taşar; rafta ve oyun içi listede zemine sığar. Resimlerde iskambil, zar ve para görüntüsü kullanılmaz.
- **Hareket:** yalnızca `translate`, `scale`, `opacity`; giriş ve basış `--yum` eğrisiyle, yaylanma (`--yay`) yalnızca karakterlerde. `transition: all` yazılmaz. Hareket azaltma ayarı açıksa açılış canlandırması oynamaz.
- **Durumlar:** her düğmede basış, klavye odağı (anında beliren halka) ve gerekiyorsa seçili durum bulunur; fareyle gezinmede tek işaret verilir (öğe hafifçe kalkar).
- **Metin:** başlık üstüne küçük etiket konmaz; bilgiler orta noktayla (A · B) zincirlenmez; düğme yaptığı işi söyler; boş durum ne olduğunu ve ne yapılacağını yazar.
- **Erişim:** yazı ve zemin arasında en az 4,5:1 (iri yazı ve simgede 3:1) karşıtlık; süs görsellerinde boş `alt`.

Denetim: `python3 tools/gorunum_denetimi.py` altı pencere genişliğinde taşma, kırık resim, küçük yazı, karşıtlık, dokunma hedefi ve kırılan düğme etiketi arar. `python3 tools/css_sadelestir.py --yaz` ölü bildirimleri ayıklar.

Kurallar derlenirken şu açık kaynak tasarım rehberleri okundu: Impeccable (pbakaus), Hallmark (Nutlope), UI UX Pro Max (nextlevelbuilder), Emil Kowalski'nin tasarım mühendisliği notları ve Taste Skill (Leonxlnx). Rehberlerden kod ya da metin alınmadı; ilkeleri bu siteye göre uygulandı.

## Kısa yazım (icerik/*.js)

```
#KOD u|k|d açıklama
q Soru | görsel | Doğru | Yanlış | Yanlış
p Sol | Sağ
g Başlık | Kategori A | Kategori B | 0:öğe | 1:öğe
s Yönerge | birinci | ikinci | üçüncü
```

Her metne `~görsel` eklenebilir (`Elma~🍎`), alt satır için `¶` kullanılır.

### Soru türleri: düzey etiketi, bağlam, sözlü soru

```
q4 Soru | görsel | Doğru | Yanlış | Yanlış
b Başlık¶Bağlam metni ya da çizelge satırları
q2 Soru | | Doğru | Yanlış | Yanlış
a Sözlü ya da açık uçlu soru | yanıtta aranacak ölçüt | ölçüt | ölçüt
```

- `q` harfine bitişik rakam sorunun bilişsel basamağıdır: 1 hatırlama, 2 anlama, 3 uygulama, 4 çözümleme, 5 değerlendirme, 6 yaratma. Ekranda üç küme gösterilir: hatırlama (1), anlama ve uygulama (2-3), üst düzey düşünme (4-6). Etiketleme ölçütü `kayit.js` başında yazar. Sorunun düzeyi oyunda sorunun üstünde görünür.
- `b` satırı bir bağlam açar; ardından gelen `q` ve `a` satırları o bağlamın sorularıdır (soruda görsel alanı boş bırakılır, bağlam metni oraya yerleşir). Bağlam, `q` ya da `a` olmayan ilk satırda ya da boş bir `b` satırında kapanır. Bir bağlamın soruları basamak basamak ilerler: bilgiyi bul (2), ilişkiyi kur (4), karar ver (5).
- `a` satırı sözlü ve açık uçlu sorudur: yaratma basamağı çoktan seçmeliyle ölçülmediği için öğrenci plan yapar, öneri geliştirir, canlandırır ve kendi cümleleriyle anlatır. Doğru cevap işaretlenmez. Dikey çizgiden sonrakiler öğretmen içindir (yanıtta aranacak ölçütler); seslendirilmez. Bağlamsız `a` satırları bağlamlardan önce yazılır.
- **Anlat Bakalım** bu sorularla oynanır: soru okunur, 20 saniye düşünme ve sınıfa göre 45-90 saniye anlatma süresi tutulur (1. sınıf 45, 2. sınıf 60, 3. sınıf 75, 4. sınıf 90), ölçütler "Öğretmen için ölçütler" başlığı altında açılır. Cevap puanlanmaz; bitişte kaç sorunun anlatıldığı yazar (hepsi anlatıldıysa üç yıldız).
- Soruları etiketli çıktılarda oyunların üstünde "Soru türü" seçici açılır: Tümü, Hatırlama, Anlama ve uygulama, Üst düzey düşünme, Bağlam temelli, Sözlü ve açık uçlu. Her çıktıda her tür bulunmak zorunda değildir: çıktıda olmayan ya da oyun açmaya yetmeyen (dörtten az soru) tür seçicide gösterilmez. Seçim adresin beşinci parçasıdır (`#/2/hayat/2/HB.2.2.1/b`; sözlü sorular için `/a`). Seçim yapılınca yalnızca soru oyunları açılır; bağlam soruları hareketli oyunlara ve süreli yarışmaya girmez; yarışma, seçimdeki sorular 10'a ulaşıyorsa oynanır. Bil Bakalım'da bir bağlamın soruları art arda gelir. "Sözlü ve açık uçlu" seçiliyken yalnızca Anlat Bakalım açılır.

- Kapsam: 2. sınıf Hayat Bilgisi'nin 23 çıktısı (`icerik/hb.js`): 448 çoktan seçmeli soru, 48 bağlam, 52 sözlü soru. `node tools/check.js` etiketli çıktıları ayrıca özetler (çıktı başına her seçimde soru sayısı ve açılan şablon; etiket, bağlam kuruluşu, ölçüt, çizimi olmayan görsel, uzunluk).

## Deneme modu

Yeni bir dersin etiketli soruları ya da yeni bir soru türü herkese açılmadan önce burada denenir. Adrese `?deneme` eklenince açılır (ör. `.../kazanim-oyunlari/?deneme#/2/hayat/2/HB.2.2.1`); öbür ziyaretçiler denenen içeriği görmez.

- `icerik/deneme.js` içine `BANK.deneme(...)` ile yazılan çıktıların soruları deneme modunda deneme deposundakilerle değişir, sözlü sorular havuza katılır; eşleştirme, gruplama ve sıralama aynı kalır. Ana sayfada bir bant, çıktı sayfasında bir not deneme modunu bildirir.
- Denenen çıktılar yeni sesle okunur; `node tools/ses_topla.js liste.json --c` onların metinlerini de toplar.
- Onaylanan içerik dersin kendi dosyasına taşınır: çıktının `q` satırları kalkar, yerine denenen satırlar gelir; taşımadan önce ve sonra havuzlar karşılaştırılır. 2. sınıf Hayat Bilgisi 29 Aralık 2026'da böyle taşındı.
- Denetim ve test: `node tools/check.js` denenen içeriği ayrıca özetler (yeni yazılan sorularda olumsuz kök uyarısı da verir); `python3 tools/oyun_testi.py --sorgu deneme --sec b --anahtar <çıktı>`.

## Sınıf modu

30 Aralık 2026'dan beri herkese açıktır (öncesinde yalnızca `?deneme` ile açılıyordu). Deneme sürümüdür: kayıtlar yalnızca o cihazda durur; ekranlar bunu söyler.

- **Öğretmen** (`#/ogretmen`): sınıf açar, öğrenci adlarını yazar, altı karakterlik sınıf kodunu paylaşır. Bir öğrenme çıktısını bütün sınıfa ya da tek öğrenciye, isterse son günü, şablonu ve soru türüyle gönderir; kapatır, yeniden açar. "Yalnızca gönderdiğim bölümler açık olsun" derse öğrenciler başka bölüme giremez.
- **Rapor**: öğrenme eksikleri (sınıf oranı yüzde 60'ın altında kalan ya da öğrencilerin dörtte biri zorlanan çıktılar), çıktılara ve öğrencilere göre durum, soru türüne göre doğruluk, son 14 gün, çizelge ve CSV. Durum renkleri hep yazıyla birlikte verilir.
- **Öğrenci** (`#/sinif`, `#/ben`): sınıf kodunu yazar, adına dokunur. Gönderilen bölümleri, kendi yolculuğunu (geçen haftalarıyla karşılaştırma, ilk ve son oyun), rozetlerini ve öğretmen kapatmadıysa sınıf sıralamasını görür.
- **Okul** (`#/okul`): kuruma bağlanan sınıfların etkinliği, sınıf sıralaması, okul genelinde zorlanılan çıktılar.
- **Puan ve rozet**: doğru 10, yıldız 5, gönderilen bölümün ilk bitirilişi 20 puan. On iki rozet kayıtlardan türetilir. Hafıza Kartları, Bilgi Kartları ve Anlat Bakalım doğruluk ölçmez, etkinlik sayılır; Bilgi Yarışması'nın takımlı oyunu kaydedilmez.
- **Veri**: bu sürümde kayıtlar yalnızca o cihazda durur (tarayıcı deposu, `ko-sinif`); öğrenciden öğretmenin yazdığı addan başka bilgi alınmaz. Cihazlar arası çalışma için sunucu gerekir; tablo taslağı `kaynak/sinif/tablolar.sql` içindedir.
- "Örnek sınıfı yükle" altı sınıflı uydurma bir okul kurar (raporları dolu görmek için); "Örnek veriyi sil" geri alır.

## Ana sayfa ve tanıtım sayfası

30 Aralık 2026'da yenilendi ve herkese açıldı; eski kapak (Tavus'un tüy yelpazesi) kaldırıldı. Kapakta başlık, arama ve sınıf düğmeleri ortadadır; altında Bilge Baykuş ve sekiz arkadaşı krem tepede yan yana durur. Dersler kapağın altındaki kartlardadır. `#/tanitim` sayfası siteyi tanıtır (üç adım, şablonlar, kimler için, sınıf modu); ilk girişte kendiliğinden açılır. Geniş ekran kuralları `style.css` içinde `.yeni-ev` altındadır (kökte bu sınıf artık hep vardır).

Yapay zekâ asistanı (Bilge'ye sor: kapağın altındaki soru kutusu, üst çubuktaki düğme, soru ekranındaki düğme, tanıtımdaki bölüm) yalnızca deneme adresinde (`?deneme`) görünür: `app.js` içindeki `ASISTAN_ACIK`. Çocukların soruları bir yapay zekâ hizmetine gittiği için, aydınlatma metni ve veli onayı kararı verilince herkese açılacak.

## Bilge Baykuş: yapay zekâ asistanı (deneme)

Asistan gözlüklü, kepli, fularlı bir baykuştur (çizimi: `kaynak/3b/hayvan.py` içinde `bilge` türü; resimler `img/b/`). Adı `asistan.js` içindeki `AD` ve `TAM_AD` ile, sunucuda `kural` içindeki ilk cümleyle verilir. İki işi vardır:

- **Bilge'ye sor (soru yardımı)**: Bil Bakalım, Kutuyu Aç, Çarkıfelek, Balon Patlat ve Uçan Meyve'de sorunun altında bir düğme durur. Öğrenci yanlış cevap verince düğme kendini gösterir ("Takıldın mı? Bilge'ye sor"); pencere yalnızca öğrenci dokununca açılır. Cevabı söylemez; ipucu ve sorularla öğrencinin doğru cevabı kendisinin bulmasını sağlar (Sokratik sorgulama). Süreli yarışmalarda, Labirent'te ve Doğru mu Yanlış mı'da yoktur. Asistanı kullanmak puanı değiştirmez.
- **Merak ettiğini sor (merak modu)**: ana sayfadaki bantta ve tanıtım sayfasında. Çocuğun merak ettiği soruyu kısa ve yaşına uygun yanıtlar, sonra ona bir soru sorar. Çocuklara uygun olmayan konularda, sağlık, din, siyaset ve üreme sorularında yanıt vermez; bir büyüğe yönlendirir.

Ayrıntılar:

- **Pencerenin yeri**: geniş ekranda (1000 pikselden geniş) oyunun yanındaki sütuna, şablon listesinin yerine oturur; soruyu ve seçenekleri örtmez. Dar ekranda alttan açılır. Merak modunda sağ altta durur.
- **Nerede çalışır**: sitenin Claude'daki kopyasında sayfanın kendi yetenekleriyle (anahtar gerekmez, yanıtı doğal sesle okur). Sitede, deneme modunda, sunucu ucu üzerinden (`asistan.js` içindeki `ADRES`).
- **Mikrofon (sitede)**: konuşarak yazma tarayıcının kendi ses tanımasıyla çalışır (Chrome, Edge, Safari; Firefox'ta mikrofon görünmez). Ses, yazıya çevrilmek üzere tarayıcının hizmetine gider; site saklamaz.
- **Bilge'nin sesi (sitede)**: yanıt önceden bilinmediği için hazır ses olamaz; "Sesli oku" ya da "Canlı konuş" ilk açıldığında hangi sesle konuşulacağı sorulur, seçim cihazda saklanır (`ko-bilge-ses`), "Ses ayarı" ile değiştirilir.
  - *Bilge'nin kendi sesi*: sitedeki anlatıcının ses modeli (Supertonic 3; 5 numaralı ses: M1, genç erkek, hız 0,95) tarayıcının içinde çalışır: `bilge-ses-isci.js` (Web Worker), ONNX Runtime Web (`ses/ort/`), model dosyaları `ses/m/`. İlk kullanımda dosyalar bir kez iner (yaklaşık 160 MB), sonra tarayıcının önbelleğinden birkaç saniyede açılır. Metin cihazdan çıkmaz; hesap, anahtar ya da ücret yoktur. Yanıt cümle cümle üretilir (ilk cümle çalarken sıradaki hazırlanır; uzun ilk cümle virgülünden bölünür), sayılar ve işlem işaretleri okunuşa çevrilir (`asistan.js`: `sesMetni`). Ses bir `Audio` öğesiyle çalınır. Hız cihaza bağlıdır: üretim süresi ses süresinden uzunsa cümle araları açılır; yavaş cihazda pencere cihazın sesine geçmeyi önerir. Model ancak sayfa yalıtıksa (cross-origin isolated) birkaç işlemci çekirdeği kullanabilir; GitHub Pages bunun başlıklarını veremediği için `sw.js` belge ve işçi yanıtlarına ekler. Asistan sitede açıkken service worker ilk girişte kaydolur ve sayfa bir kez kendiliğinden yenilenir (`asistan.js`: `yalit`; oturum başına en çok bir yenileme). Yalıtık sayfada 2 iş parçacığı kullanılır (12 ve üstü çekirdekli cihazda 4), kurulamazsa tek iş parçacığına dönülür. Ölçümler (5 adım; üretim süresi / ses süresi; 1'in altı konuşmadan hızlı demektir): çalışma alanında (2 çekirdek) tek iş parçacığı 1,1, iki iş parçacığı 0,5-0,8; 8 mantıksal çekirdekli bir dizüstünde (Chrome) tek iş parçacığı 1,9-2,4, iki 1,0-1,1, üç 1,2-1,3, dört 1,3-1,7, sekiz 1,7-1,8. Adım sayısı 5'in altına indirilmez: aynı başlangıç gürültüsüyle 12 adımlı sese göre ölçüldüğünde 3-4 adımda 6 kHz üstü enerji 10-13 dB artıyor (hışırtı), 5 adımda ses temiz. Siteye başka siteden resim, yazı tipi ya da çerçeve eklenirse yalıtım onları engeller (`sw.js` başındaki not). Eski telefon ve tabletlerde (WebAssembly SIMD yoksa ya da bellek yetmezse) açılmaz; o zaman cihazın sesi kullanılır.
  - *Cihazın sesi*: tarayıcının Türkçe sesi (`speechSynthesis`); hemen başlar, kalitesi cihaza göre değişir. Sözün gelmemesinin bilinen iki nedeni giderildi: ilk söz bir dokunuşun içinde başlatılır (iPhone ve iPad bunu ister), `cancel()` ile `speak()` arasına kısa bir bekleme konur. Söz hiç başlamazsa pencere "Ses çıkmadı" der.
- **Canlı konuşma**: dinler, yanıtı sesli söyler, yeniden dinler. Bilge pencerenin üstündeki sahnede görünür (`img/b/c/`: büst ve gaga, göz katmanları; `tools/bilge_konusma.py`): dinlerken arkasında halka genişler, düşünürken üç nokta zıplar, konuşurken gagası ses düzeyine göre açılır, gözünü kırpar. Yazı kutusu gizlenir; söylenen söz durum şeridinde görünür. İki kez üst üste söz duyulmazsa kapanır.
- **Canlı konuşmada hız** (30 Aralık 2026; gerçek bir konuşmanın sunucu kayıtlarından ve yayındaki siteden ölçüldü): söz kesinleştikten sonra yanıtın yazısı 0,7-1,6 sn'de, Bilge'nin kendi sesiyle ilk söz ondan yaklaşık 3 sn sonra geliyordu. Yapılanlar:
  - *Akışlı yanıt*: site yanıtı akışlı ister (`akis: true`); sunucu modelin yazdıklarını parça parça yollar (ilk parça ilk virgülde, sonrakiler cümle sonunda; her parça cevabı ele veriyor mu diye denetlenir). İlk parça gelir gelmez gösterilir ve söylenmeye başlar (`asistan.js`: `akisOku`, `okuAkis`; iki ses de parçaları geldikçe söyler).
  - *Sessizlik kırpma*: model her ses parçasının başına ve sonuna yarım saniye kadar sessizlik koyar; işçi bunu kırpar (`bilge-ses-isci.js`: `kirp`). İlk söz yarım saniye erken duyulur, parçalar arasındaki bir saniyelik boşluk kalkar.
  - *Hazır kısa sözler*: Bilge'nin kendi sesinde yanıtın ilk sözü 450 ms içinde hazır olmazsa Bilge önce kısa bir söz söyler ("Bir düşüneyim.", "Bakalım." gibi; `ses/b/*.wav`, aynı sesle önceden üretilir: `tools/bilge_dolgu.py`). Aynı söz art arda yinelenmez.
  - *Beklemeden gönderme*: söz kesinleşince dinlemenin kapanması beklenmeden gönderilir; pencere açılınca sunucu ucu ısıtılır (`ASISTAN.isit`: modele soru sormayan bir istek; uç uyanır ve modele giden bağlantıyı önceden kurar, 30 saniyede en çok bir kez) ve tarayıcı ön isteği (CORS) iki saat önbelleğe alır. Yeni yayına alınmış (soğuk) uçta ısıtmadan sonraki ilk soruda yanıtın ilk parçası 0,75 sn'de geldi; sonraki sorularda 0,65-0,85 sn, arada bir 1,2-1,3 sn (ısıtmasız ilk soruda 1,6 sn ölçülmüştü). Sunucu da yanıttan emojiyi atar; yalnız emojiden oluşan kuyruk boş parça olarak gönderilmez.
  - Bilge'nin kendi sesi, üretim konuşma hızına yetişemediği cihazlarda cümle aralarında bekletir; pencere o zaman cihazın sesine geçmeyi önerir (cihazın sesi beklemeden başlar).
- **Ses tanıma (dikte) hataları için**: "Dinliyorum" yazısı mikrofon gerçekten açılınca çıkar (önce "Mikrofon açılıyor…"; erken çıkarsa sözün başı kaçıyordu). Ses tanımanın öbür iki tahmini de sunucuya gider, modele not olarak eklenir; kurallar modele sözün yanlış duyulmuş olabileceğini söyler. Ses tanıma sözden hiç emin değilse (güven 0,3'ün altı) Bilge bir kez "Tam duyamadım. Bir daha söyler misin?" der, ikincisinde söz olduğu gibi gönderilir.
- **Sunucu ucu**: `kaynak/asistan/index.ts`, Supabase'de `blok-atolyesi` projesinin `tavus-asistan` adlı Edge Function'ı olarak yayında (30 Aralık 2026; yayındaki dosya depodakiyle aynı). Anthropic API anahtarı o projenin "Edge Function Secrets" sayfasına `ANTHROPIC_API_KEY` adıyla hesap sahibi tarafından girildi (30 günlük anahtar; süresi dolunca yenisi girilir). Anahtar siteye, depoya ya da bir sohbete yazılmaz: sitenin dosyalarını herkes okur. `asistan.js` içindeki `ACIK_ANAHTAR` Supabase'in herkese açık (publishable) anahtarıdır; gizli değildir.
- **Model ayarı**: Haiku 5.5 kendiliğinden "düşünür" ve düşünme belirteçleri `max_tokens` sınırına sayılır; küçük sınırda yanıt boş döner (30 Aralık 2026'da asistanın hep aynı hazır cümleyi söylemesinin nedeni buydu). Uç düşünmeyi kapatır (`thinking: { type: "disabled" }`), yanıt sınırı 300 belirteçtir.
- **Harcama**: uçta dakikalık ve günlük istek sınırı vardır (sunucu yeniden başlayınca sıfırlanır); asıl harcama sınırı Anthropic Console'dan konur.
- **Korumalar**: kurallar her soruda yeniden gönderilir (sunucu yolunda kuralları sunucu ekler); doğru cevabı anan yanıt gösterilmez, bir kez yeniden istenir, sonra hazır ipucu verilir; konuşma başına 8 mesaj, mesaj 240 karakter; telefon numarası, e-posta, "adım ..." diye yazılan ad ve "... yaşındayım" diye yazılan yaş gönderilmeden silinir; yanıttaki emoji atılır; konuşma saklanmaz ve rapora yazılmaz; ilk açılışta yetişkine bilgi verilir.
- **Yayından önce**: öğrencinin yazdıkları (ve mikrofon açılırsa sesi) yurt dışındaki hizmetlere gider; veli izni ve aydınlatma metni (KVKK) gerekir. Merak modunda çocuk her şeyi sorabilir: kurallar bunu sınırlar ama yetişkin gözetimi ve düzenli denetim şarttır. Anthropic'in reşit olmayanlara hizmet veren kurumlardan beklediği önlemler (yaş ve izin, içerik denetimi, izleme ve bildirim, yapay zekâ olduğunun açıkça söylenmesi, düzenli denetim) için: https://support.claude.com/en/articles/9307344
- Denetim: `node tools/asistan_testi.js` (sahte modelle) ve `python3 tools/asistan_denet.py 1280` (tarayıcıda; ses tanıma ve cihaz sesi taklit edilir). Bilge'nin kendi sesi `python3 tools/bilge_ses_denet.py 1280` ile uçtan uca denenir: sayfanın yalıtıldığına bakılır, gerçek model indirilir, cümleler üretilip çalınır, gaganın oynadığına bakılır (başsız tarayıcıda ses duyulmaz); `--tek` yalıtımsız yolu (tek iş parçacığı) dener. Öbür tarayıcı denetimlerinde service worker kapalıdır (ilk girişteki yenileme adımları bölmesin diye); sitenin yalıtık hâli, başlıkları her yanıta ekleyen bir yerel sunucuyla ayrıca denendi (30 Aralık 2026). Gerçek modelin yanıtları 30 Aralık 2026'da siteden elle denendi; kurallar değişince yeniden denenmelidir.
