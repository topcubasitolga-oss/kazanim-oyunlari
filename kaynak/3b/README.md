# 3B sahnelerin kaynağı

Oyun arka planları, dağ, kürsü ve karakterler Blender'da (Python ile, Cycles) kodla modellenip çizildi; yapay zekâ görseli değildir.
Bu klasördeki betikler sahneleri tanımlar. Çalışmaları için "3B Sahne Atölyesi" araç kutusu (sahne4.py, karakter.py, kisiler*.py,
kare.py, ciz.py) gerekir; araç kutusu bu depoda yoktur.

| Betik | İçerik |
|---|---|
| `ko.py` | Sahneler: `sinif`, `gok`, `bahce`, `masa`, `salon` (arka planlar), `dag` ve `kursu` (saydam zeminli). `NOKTA` basamak ve kürsü yerlerini tutar. |
| `ko_ciz.py` | Çizer: `python ko_ciz.py sinif,gok onizleme` ya da `python ko_ciz.py dag son 900`. `cikti/<ad>.json` noktaların resimdeki yerini verir. |
| `ko_tavus.py` | Tavus, sitenin eski kahramanı (30 Aralık 2026'da kaldırıldı; yerini Bilge Baykuş aldı, betik arşiv olarak duruyor): `python ko_tavus.py 64 dur_s=dur,kisa sevinc_s=sevinc,kisa selam=selam menu=selam,menu`. `kisa` oyun kareleri için derli toplu kuyruk, `menu` ana sayfadaki boş gözlü yelpaze (`tavus/menu.json` on iki gözün yerini verir). |
| `tavus_sprite.py` | (Arşiv) Tavus karelerini öbür karakterlerle aynı ölçekte 202×300 tuvale indirir (`img/k/tavus.webp`, `tavus_z.webp`). |
| `ko3.py` | Şablon resimleri: her oyun için kil nesnelerle kurulmuş, saydam zeminli küçük bir sahne (`k_test`, `k_kutu`, `k_balon` …, `k_anlat`; on yedi tane). Araç kutusundaki hazır nesneleri de (`nesne.py`, `nesne2.py`, `nesne3.py`) kullanır. |
| `ko3_ciz.py` | Şablon resimlerini çizer: `python ko3_ciz.py k_balon,k_kutu onizleme` ya da `python ko3_ciz.py k_balon son 800`. |
| `ko4.py` | Rozetler (`r_ilk` … `r_okur`, on iki tane: kil bir madalyon ve önünde tek nesne) ve tanıtım sayfasının sahnesi (`k_tanitim`: Tavus, panda, tilki, soru tahtası, kupa). `ko3.py` üstüne kuruludur; araç kutusundan `ko2.py`, `kare.py`, `nesne*.py` gerekir. |
| `ko4_ciz.py` | Bunları çizer: `python ko4_ciz.py r_ilk,r_yildiz onizleme`, `python ko4_ciz.py hepsi son 384`, `python ko4_ciz.py k_tanitim son 1200`. |
| `hayvan.py` | Sitedeki karakterler: aslan, panda, tilki, tavşan, fil, baykuş, penguen, kurbağa ve Bilge Baykuş. Tek betik, tür başına renk, kulak, kuyruk ve yüz farkları `TUR` tablosunda. "Canlı Karakter" yöntemi (yumuşak birleşen biçimler, konuma göre boya, taranmış tüy, gerçek göz); o yeteneğin `yogur.py` dosyası gerekir. `python hayvan.py tilki 732 40 -24 tilki_selam.png selam` (poz: `selam` duruş karesi, `sevinc` sevinç karesi). Baykuşta gaga ve göz kapağı ortam değişkeniyle oynatılır: `GAGA_AC` (0-1), `KIRP` (0-1). |
| `bilge_yuz.py` | Bilge Baykuş'un (sitenin kahramanı ve asistanı; `hayvan.py` içinde `bilge` türü: baykuş + gözlük, mezuniyet kepi, atkı) baş yakın çekimi. Tam boy: `python hayvan.py bilge 732 40 -24 bilge_selam.png selam`; resimler `tools/bilge_karesi.py` ile `img/b/` altına yazılır |
| `bilge_kare.py` | Bilge'nin konuşma kareleri (canlı konuşmadaki büst, 560 px): `GAGA_AC=1 python bilge_kare.py acik.png 560 40`. Beş kare çizilir: `dur` (0, 0), `yarim` (GAGA_AC=0.5), `acik` (GAGA_AC=1), `kirp1` (KIRP=0.55), `kirp2` (KIRP=1); `tools/bilge_konusma.py` bunlardan `img/b/c/` altındaki büstü ve gaga, göz katmanlarını üretir |
| `ko_kisi.py` | İbibik karakteri (eski maskot; sitede artık kullanılmıyor). |
| `ko_tavsan.py` | Tavşanı kulakları kesilmeyecek biçimde daha yüksek karede çizer. |

Çizimden sonra:

1. Arka planlar 1248×832, dağ 900×1200, kürsü 1200×400 WebP olarak `img/s/` altına konur.
2. Karakter kareleri ortak tuvalde hizalanıp 202×300 WebP olarak `img/k/` altına konur (`ad.webp` duruş, `ad_z.webp` sevinç).
3. `cikti/dag.json` ve `cikti/kursu.json` içindeki noktalar `app.js` içindeki `DAG` ve `KURSU` tablolarına, `tools/kart_resmi.py`
   içindeki aynı tablolara yazılır; ardından `python3 tools/kart_resmi.py` yarışma kartlarının resimlerini yeniden derler.
4. Şablon resimleri 800×500 çizilir; `python3 tools/sablon_resmi.py <cikti klasörü>` bunları 640 ve 320 piksel genişliğinde WebP olarak `img/o/` altına yazar.
   Resmin üstteki yüzde 16'sı oyun kartında kartın dışına taşar; zemin tonları `app.js` içindeki `TON` tablosundadır.
5. Rozetler 384×384 çizilir; `python3 tools/rozet_resmi.py <cikti klasörü>` bunları 256 ve 128 piksellik WebP olarak `img/r/` altına yazar.
   Tanıtım sahnesi 1200×900 çizilir, `img/t/tanitim.webp` ve 720 piksel genişliğindeki `tanitim-720.webp` olarak konur.
6. Yeni karakterler 732×732 çizilir (bütün türler aynı kamerayla); `python3 tools/kisi_karesi.py <çizim klasörü>` bunları 202×300 karelere çevirip `img/k2/` altına yazar.
