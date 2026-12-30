# -*- coding: utf-8 -*-
"""Paylaşım resmini ve site simgelerini hazırlar: python3 tools/paylasim_resmi.py <çizim klasörü>
img/b/paylasim.jpg   1200x630, bağlantı paylaşılınca görünen resim (index.html: og:image): başlık ve Bilge ile arkadaşları
img/b/simge-180.png, img/b/simge-64.png   site simgeleri: güneş sarısı zeminde Bilge'nin yüzü (çizim klasöründeki bilge_yuz.png)
Sayfa sitenin kendi stiliyle (style.css: yazı tipi ve renkler) kurulur, tarayıcıda çizilip resmi çekilir. Yerel sunucu gerekir:
python3 -m http.server 8765 --bind 127.0.0.1"""
import sys, pathlib, io
from PIL import Image
from playwright.sync_api import sync_playwright

kok = pathlib.Path(__file__).resolve().parent.parent
cizim = pathlib.Path(sys.argv[1]); cikti = kok / 'img' / 'b'
SIRA = [("tilki", 13), ("panda_z", 10.9), ("bilge", 14.3), ("tavsan_z", 10.9), ("penguen", 9.9)]
SAYFA = """<!DOCTYPE html><html lang="tr" class="yeni-ev"><head><meta charset="utf-8"><base href="http://127.0.0.1:8765/"><link rel="stylesheet" href="style.css">
<style>
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: var(--gunes); }
.p { position: relative; width: 1200px; height: 630px; overflow: hidden; background: var(--gunes); color: var(--gunes-yazi); }
.p-daire { position: absolute; right: -150px; top: -170px; width: 900px; height: 900px; border-radius: 50%; background: var(--gunes-acik); }
.p-tepe { position: absolute; right: -120px; bottom: -250px; width: 900px; height: 400px; border-radius: 50%; background: var(--kagit); }
.p-marka { position: absolute; left: 64px; top: 52px; display: flex; align-items: center; gap: 14px; }
.p-marka img { width: 64px; height: 64px; border-radius: 50%; background: var(--beyaz); box-shadow: 0 3px 0 var(--gunes-golge); }
.p-marka b { display: block; font-size: 28px; font-weight: 800; line-height: 1; letter-spacing: -.02em; }
.p-marka small { display: block; font-size: 19px; line-height: 1.1; }
.p h1 { position: absolute; left: 64px; top: 196px; margin: 0; font-size: 84px; font-weight: 800; line-height: 1.02; letter-spacing: -.02em; color: var(--murekkep); }
.p-alt { position: absolute; left: 64px; top: 392px; width: 500px; margin: 0; font-size: 28px; line-height: 1.3; color: var(--gunes-yazi); }
.p-sinif { position: absolute; left: 64px; top: 506px; display: flex; gap: 12px; }
.p-sinif span { display: inline-flex; align-items: center; gap: 9px; height: 54px; padding: 0 18px 0 7px; border-radius: 999px; background: var(--beyaz); box-shadow: 0 4px 0 var(--gunes-golge); font-size: 20px; font-weight: 600; color: var(--murekkep); }
.p-sinif i { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; font-style: normal; font-weight: 700; }
.p-sira { position: absolute; right: 22px; bottom: 34px; width: 548px; display: flex; align-items: flex-end; }
.p-sira span { flex: var(--o) 1 0%; margin: 0 -1%; min-width: 0; }
.p-sira img { display: block; width: 100%; height: auto; }
.p-sira .bilge { z-index: 1; }
</style></head><body><div class="p">
<i class="p-daire"></i><i class="p-tepe"></i>
<div class="p-marka"><img src="img/b/yuz.webp" alt=""><span><b>kazanım</b><small>oyunları</small></span></div>
<h1>Kazanım<br>Oyunları</h1>
<p class="p-alt">İlkokul 1-4. sınıf öğrenme çıktılarına göre sesli ve görselli oyunlar.</p>
<div class="p-sinif">@SINIF@</div>
<div class="p-sira">@SIRA@</div>
</div></body></html>"""
sinif = "".join('<span><i style="background:var(--s%d)">%d</i>sınıf</span>' % (g, g) for g in (1, 2, 3, 4))
sira = "".join('<span class="%s" style="--o:%s"><img src="img/a/%s.webp" alt=""></span>' % ("bilge" if ad == "bilge" else "", pay, ad) for ad, pay in SIRA)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
    pg.set_content(SAYFA.replace("@SINIF@", sinif).replace("@SIRA@", sira), wait_until="networkidle"); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(400)
    kotu = pg.evaluate("[...document.images].filter(i => !i.complete || !i.naturalWidth).length")
    if kotu: raise SystemExit("yüklenmeyen resim var: yerel sunucu açık mı?")
    Image.open(io.BytesIO(pg.screenshot())).convert("RGB").save(cikti / "paylasim.jpg", "JPEG", quality=88, optimize=True, progressive=True)
    b.close()
print("paylasim.jpg", (cikti / "paylasim.jpg").stat().st_size // 1024, "KB")
# Simgeler: bilge_yuz.png (640 px) güneş sarısı zeminde; kep köşeleri kareye sığsın diye biraz küçültülür
y = Image.open(cizim / "bilge_yuz.png").convert("RGBA")
for boy in (180, 64):
    k = Image.new("RGBA", (640, 640), (255, 201, 61, 255)); k.alpha_composite(y.convert("RGBa").resize((600, 600), Image.LANCZOS).convert("RGBA"), (20, 44))
    k = k.convert("RGB").resize((boy, boy), Image.LANCZOS); k.save(cikti / f"simge-{boy}.png", optimize=True)
    print(f"simge-{boy}.png", (cikti / f"simge-{boy}.png").stat().st_size // 1024, "KB")
