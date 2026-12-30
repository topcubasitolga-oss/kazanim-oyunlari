# -*- coding: utf-8 -*-
"""Yarışma kartlarının küçük resimlerini 3B sahnelerden derler: python3 tools/kart_resmi.py
img/s/kart_zirve.webp  : gökyüzü + dağ + basamaktaki karakter
img/s/kart_yarisma.webp: sahne + kürsü + kürsüdeki üç karakter
Noktalar (basamak ve kürsü yerleri) app.js içindeki DAG ve KURSU tablolarıyla aynıdır."""
import pathlib
from PIL import Image

R = pathlib.Path(__file__).resolve().parent.parent / 'img'
W, H = 720, 450
DAG = [[0.2, 93.3], [14.1, 88.0], [34.5, 82.2], [60.0, 74.0], [75.6, 64.7], [62.3, 57.6], [42.9, 49.8], [32.2, 42.1], [42.0, 34.7], [52.4, 27.4], [50.0, 15.3]]
KURSU = [[43.0, 24.4], [17.2, 43.1], [68.7, 54.8]]
TABAN = 0.0434   # karakter resminde ayak altındaki boşluk (yükseklik oranı)


def kisi(ad, h):
    im = Image.open(R / 'k' / (ad + '.webp')).convert('RGBA')
    return im.resize((round(im.width * h / im.height), h), Image.LANCZOS)


def koy(zemin, im, x, y):
    """Karakterin ayak tabanı (x, y) noktasına gelsin."""
    zemin.alpha_composite(im, (round(x - im.width / 2), round(y - im.height * (1 - TABAN))))


def zirve():
    gok = Image.open(R / 's' / 'gok.webp').convert('RGBA')
    z = gok.resize((W, round(W * gok.height / gok.width)), Image.LANCZOS).crop((0, 0, W, H))
    dag = Image.open(R / 's' / 'dag.webp').convert('RGBA')
    dw = 440; dh = round(dw * dag.height / dag.width); dag = dag.resize((dw, dh), Image.LANCZOS)
    ox, oy = (W - dw) // 2 + 6, 6
    z.alpha_composite(dag, (ox, oy))
    for ad, i, hh in (('tavsan_z', 9, 76), ('tilki', 6, 76), ('panda', 4, 78)):
        koy(z, kisi(ad, hh), ox + DAG[i][0] / 100 * dw, oy + DAG[i][1] / 100 * dh + 4)
    z.convert('RGB').save(R / 's' / 'kart_zirve.webp', 'WEBP', quality=84, method=6)


def yarisma():
    s = Image.open(R / 's' / 'salon.webp').convert('RGBA')
    z = s.resize((W, round(W * s.height / s.width)), Image.LANCZOS)
    z = z.crop((0, z.height - H - 6, W, z.height - 6))
    k = Image.open(R / 's' / 'kursu.webp').convert('RGBA')
    kw = 520; kh = round(kw * k.height / k.width); k = k.resize((kw, kh), Image.LANCZOS)
    ox, oy = (W - kw) // 2 + 24, H - kh - 26
    z.alpha_composite(k, (ox, oy))
    for ad, i, hh in (('aslan', 1, 150), ('tilki', 2, 150), ('penguen_z', 0, 154)):
        koy(z, kisi(ad, hh), ox + KURSU[i][0] / 100 * kw, oy + KURSU[i][1] / 100 * kh + 6)
    z.convert('RGB').save(R / 's' / 'kart_yarisma.webp', 'WEBP', quality=84, method=6)


if __name__ == '__main__':
    zirve(); yarisma()
    for n in ('kart_zirve', 'kart_yarisma'):
        print(n, (R / 's' / (n + '.webp')).stat().st_size // 1024, 'KB')
