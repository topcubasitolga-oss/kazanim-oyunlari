# 3B sahnelerin kaynağı

Oyun arka planları, dağ, kürsü ve karakterler Blender'da (Python ile, Cycles) kodla modellenip çizildi; yapay zekâ görseli değildir.
Bu klasördeki betikler sahneleri tanımlar. Çalışmaları için "3B Sahne Atölyesi" araç kutusu (sahne4.py, karakter.py, kisiler*.py,
kare.py, ciz.py) gerekir; araç kutusu bu depoda yoktur.

| Betik | İçerik |
|---|---|
| `ko.py` | Sahneler: `sinif`, `gok`, `bahce`, `masa`, `salon` (arka planlar), `dag` ve `kursu` (saydam zeminli). `NOKTA` basamak ve kürsü yerlerini tutar. |
| `ko_ciz.py` | Çizer: `python ko_ciz.py sinif,gok onizleme` ya da `python ko_ciz.py dag son 900`. `cikti/<ad>.json` noktaların resimdeki yerini verir. |
| `ko_kisi.py` | İbibik karakteri (duruş, konuşma, sevinç kareleri). |
| `ko_tavsan.py` | Tavşanı kulakları kesilmeyecek biçimde daha yüksek karede çizer. |

Çizimden sonra:

1. Arka planlar 1248×832, dağ 900×1200, kürsü 1200×400 WebP olarak `img/s/` altına konur.
2. Karakter kareleri ortak tuvalde hizalanıp 202×300 WebP olarak `img/k/` altına konur (`ad.webp` duruş, `ad_z.webp` sevinç).
3. `cikti/dag.json` ve `cikti/kursu.json` içindeki noktalar `app.js` içindeki `DAG` ve `KURSU` tablolarına, `tools/kart_resmi.py`
   içindeki aynı tablolara yazılır; ardından `python3 tools/kart_resmi.py` yarışma kartlarının resimlerini yeniden derler.
