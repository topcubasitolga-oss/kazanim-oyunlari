# Kazanım Oyunları'nın maskotu: ibibik (çavuş kuşu). Kitaplıktaki hayvanlarla aynı gövde ölçüsü ve aynı ışık.
#   /tmp/b3/bin/python ko_kisi.py <örnek> ibibik[:kare...]      kareler: 0 duruş, 2-3 konuşma, 12 zıplama, 13-16 dans (kare.py)
import bpy, math, random, sys, os
from math import sin, cos, pi
from mathutils import Vector as V
import karakter as K, sahne as S, kare, kisiler as A_, kisiler2 as B_
from kisiler3 import *


def ibibik(p):
    F = mal('f4a25e', .62); W = mal('fff0dc', .62); SY = mal('2b2b33', .55); BE = mal('ffffff', .6); GA = mal('4b4654', .4, k=.3)
    G = mal('20130f', .15, k=.9); BY = mal('ffffff', .4, isik=.7); P = mal('ff8f7a', .55); AYK = mal('8f8798', .55); TB = mal('6d6676', .55)
    g = bos((0, 0, p['z'])); b = bos((0, 0, 1.98), (0, p['b'], .34), g)      # baş hafif yana dönük: uzun gaga yandan görünsün
    kure((0, .02, 1.30), (.64, .60, .72), F, g); kure((0, -.14, 1.20), (.46, .50, .56), W, g)
    # kuyruk: kısa, siyah beyaz üç tüy
    for i in range(3):
        a = (i - 1) * .34; boru([(a * .4, .44, 1.0), (a * .9, .72, .92), (a * 1.25, .90, 1.02)], .15, BE if i == 1 else SY, g, .08)
    # kanatlar: siyah, bilekte ve ön kolda beyaz bant
    uzuv(p, SY, BE, SY, AYK, AYK, AYK, TB, g, omuz=.53, oz=1.66, rk=.15, rb=.10)
    for i in (0, 1):
        d = V(p['dir'][i]); e = V(p['el'][i]); yn = (e - d).normalized()
        halka(e - yn * .30, .155, .05, BE, g, yon(yn))
    kure((0, 0, .76), (.98, .86, .80), F, b); kure((0, -.24, .58), (.72, .60, .46), W, b)
    for s in (-1, 1):
        goz(b, s, .36, -.86, .84, G, BY, 1.18); kure((s * .60, -.74, .56), (.13, .05, .08), P, b, (0, 0, s * .7))
    # sorguç: yelpaze gibi açılan, uçları siyah yedi tüy
    for i in range(7):
        a = (i - 3) * .31; L = 1.0 - .06 * abs(i - 3)
        k0 = (sin(a) * .30, .02, 1.40 + cos(a) * .06); k1 = (sin(a) * .64 * L, .10, 1.40 + cos(a) * .50 * L); k2 = (sin(a) * 1.0 * L, .22, 1.40 + cos(a) * .92 * L)
        boru([k0, k1, k2], .135, F, b, .09); kure(k2, (.11, .09, .15), SY, b, (0, a, 0))
        kure((sin(a) * .86 * L, .19, 1.40 + cos(a) * .79 * L), (.105, .09, .05), BE, b, (0, a, 0))
    # gaga: uzun, ince, hafif aşağı kıvrık; kapalıyken iki parça uçta birleşir
    a = AG[0] * .12
    boru([(0, -.80, .64), (0, -1.28, .63 + a * .3), (0, -1.86, .42 + a * .6)], .09, GA, b, .028)
    boru([(0, -.78, .55), (0, -1.22, .53 - a * .7), (0, -1.80, .40 - a * 1.9)], .06, GA, b, .022)


K.ibibik = ibibik
if __name__ == '__main__':
    import hizli, kiyafet, nesne2
    hizli.takin(K, S, A_, B_, kiyafet, nesne2, sys.modules['__main__'])
    os.makedirs('kare', exist_ok=True)
    for a in sys.argv[2:]:
        a, *sec = a.split(':')
        for i, (p, ac) in enumerate(kare.KR):
            if not sec or str(i) in sec:
                K.cek(a, '', f'kare/{a}_{i:02}.png', aci=ac, px=336, py=364, sm=int(sys.argv[1]), ort=5.75, poz_=p, hz=2.5)
