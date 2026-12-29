# -*- coding: utf-8 -*-
"""Şablon resimlerini (oyun kartı, şablon rafı, oyun içi liste) 3B çizimlerden hazırlar:
    python3 tools/sablon_resmi.py <çizim klasörü> [oyun ...]     (oyun adı verilirse yalnızca onlar yazılır)
Çizim klasöründe kaynak/3b/ko3_ciz.py çıktıları bulunur: k_<oyun>.png, saydam zeminli, 8:5.
Her oyun için img/o/<oyun>.webp (640x400) ve img/o/<oyun>-320.webp (320x200) yazılır.
Zemin tonları resimde değil sayfadadır (app.js içindeki TON)."""
import pathlib
import sys
from PIL import Image

OYUN = ['zirve', 'yarisma', 'test', 'kutu', 'balon', 'esle', 'hafiza', 'grup', 'cark', 'dy', 'bul', 'kart', 'kostebek', 'sirala', 'labirent', 'meyve', 'anlat']
if len(sys.argv) > 2:
    OYUN = [o for o in OYUN if o in sys.argv[2:]]
kaynak = pathlib.Path(sys.argv[1])
hedef = pathlib.Path(__file__).resolve().parent.parent / 'img' / 'o'
hedef.mkdir(parents=True, exist_ok=True)
toplam = 0
for o in OYUN:
    im = Image.open(kaynak / ('k_%s.png' % o)).convert('RGBA')
    assert im.width * 5 == im.height * 8, (o, im.size)
    on = im.convert('RGBa')                      # önce saydamlıkla çarp: küçültürken kenarda koyu saçak kalmasın
    for gen, ek in ((640, ''), (320, '-320')):
        yol = hedef / ('%s%s.webp' % (o, ek))
        # saydamlık kalitesi 70: yumuşak gölgede fark görünmez, dosya yarıya iner
        on.resize((gen, gen * 5 // 8), Image.LANCZOS).convert('RGBA').save(yol, quality=82, method=6, alpha_quality=70)
        toplam += yol.stat().st_size
print(len(OYUN), 'oyun,', 2 * len(OYUN), 'dosya,', round(toplam / 1024), 'KB')
