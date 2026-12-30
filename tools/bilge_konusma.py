# -*- coding: utf-8 -*-
"""Bilge Baykuş'un konuşma karelerini hazırlar (canlı konuşmadaki büst): python3 tools/bilge_konusma.py <kare klasörü>
Girdi (kaynak/3b/bilge_kare.py ile çizilir, 560 px): dur.png, yarim.png, acik.png (gaga), kirp1.png, kirp2.png (göz kapağı).
Çıktı img/b/c/: dur.webp (bütün büst) ve onun üstüne oturan küçük katmanlar: gaga-1, gaga-2 (yarım ve tam açık gaga), goz-1, goz-2
(yarı kapalı ve kapalı göz). Katmanlar yalnızca değişen bölgeyi taşır, kenarı yumuşaktır: tüyler kareden kareye oynamaz.
Katmanların büst içindeki yeri (yüzde) ekrana yazılır; app.js içindeki BILGE_KARE tablosuyla aynı olmalıdır."""
import sys, pathlib
import numpy as np
from PIL import Image, ImageFilter

kok = pathlib.Path(__file__).resolve().parent.parent
giris = pathlib.Path(sys.argv[1]); cikti = kok / 'img' / 'b' / 'c'; cikti.mkdir(parents=True, exist_ok=True)
ac = lambda ad: Image.open(giris / (ad + '.png')).convert('RGBA')
dur = ac('dur'); B = dur.width
# Büst: saydam kenar kırpılır (altı zaten kesiktir: büst sahnenin alt kenarına oturur)
x0, y0, x1, y1 = dur.split()[3].point(lambda v: 255 if v > 12 else 0).getbbox()
x0, y0, x1 = max(0, x0 - 4), max(0, y0 - 4), min(B, x1 + 4); y1 = B
G, Y = x1 - x0, y1 - y0
dur.crop((x0, y0, x1, y1)).save(cikti / 'dur.webp', 'WEBP', quality=88, method=6)
print('dur.webp', (G, Y), (cikti / 'dur.webp').stat().st_size // 1024, 'KB')

def katman(ad, kare, bolgeler, kutu):
    """kare ile duruş arasındaki farkı, verilen elips bölgelerinde (yumuşak kenarlı) saydam katman olarak yazar."""
    k = np.asarray(ac(kare)).astype(np.float32); yy, xx = np.mgrid[0:B, 0:B]
    m = np.zeros((B, B), np.float32)
    for cx, cy, rx, ry in bolgeler:
        m = np.maximum(m, np.clip((1 - np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)) / 0.16, 0, 1))   # kenarda yüzde 16'lık yumuşak geçiş
    k[..., 3] = k[..., 3] * m
    im = Image.fromarray(k.astype(np.uint8), 'RGBA').crop(kutu)
    im.save(cikti / (ad + '.webp'), 'WEBP', quality=88, method=6)
    yer = [round((kutu[0] - x0) / G * 100, 2), round((kutu[1] - y0) / Y * 100, 2), round((kutu[2] - kutu[0]) / G * 100, 2)]
    print(f'{ad}.webp', im.size, (cikti / (ad + '.webp')).stat().st_size // 1024, 'KB', 'yer (sol %, üst %, genişlik %):', yer)
    return yer

GAGA = [(334, 372, 52, 76)]; GAGA_KUTU = (280, 294, 388, 450)
GOZ = [(277, 306, 58, 68), (411, 310, 50, 65)]; GOZ_KUTU = (216, 236, 464, 378)
yer = {'gaga-1': katman('gaga-1', 'yarim', GAGA, GAGA_KUTU), 'gaga-2': katman('gaga-2', 'acik', GAGA, GAGA_KUTU),
       'goz-1': katman('goz-1', 'kirp1', GOZ, GOZ_KUTU), 'goz-2': katman('goz-2', 'kirp2', GOZ, GOZ_KUTU)}
print('BILGE_KARE = { en: %d, boy: %d, gaga: %s, goz: %s }' % (G, Y, yer['gaga-1'], yer['goz-1']))
