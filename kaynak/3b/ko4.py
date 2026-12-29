# Kazanım Oyunları: rozetler (sınıf modu). Her rozet kameraya dönük kil bir madalyon ve önünde tek bir nesnedir.
#   python ko4_ciz.py r_ilk,r_yildiz onizleme | son 384
# Saydam zeminle, kare çizilir; zemin gölgesi yoktur (sayfada gölgeyi stil verir). Nesneler şablon resimleriyle aynı
# kil ve oyuncak malzemesindendir (ko3.py); hazır nesneler 3B Sahne Atölyesi araç kutusundan gelir (nesne*.py).
# Çizimden sonra: python3 tools/rozet_resmi.py <cikti klasörü>  (img/r/ altına 256 ve 128 piksellik WebP yazar)
import math, bpy
from math import sin, cos, pi
from ko3 import *
import nesne as N1, nesne2 as N2, nesne3 as N3, nesne4 as N4

ORAN = (1, 1)
MZ = 2.0          # madalyonun merkezi (z); yarıçapı 1.9
KAM = dict(bak=(0, 0, MZ), kam=(.9, -13.5, 2.75), mm=108)


def rkur(ad):
    kur(ad, KAM['bak'], KAM['kam'], KAM['mm'])


def madalyon(renk, kenar, koyu=None):
    """Hafif bombeli yüz ve kalın, yuvarlak kenar. Yüz y = .16'da, kenar biraz önde durur."""
    N2.donen([(.02, -.05), (1.20, -.03), (1.66, .06), (1.72, .16), (1.72, .40), (.02, .40)], (0, .16, MZ), kil(renk, koyu, .62), (pi / 2, 0, 0), 96)
    halka((0, .14, MZ), 1.76, .16, kil(kenar, None, .5), None, (pi / 2, 0, 0))


def onay(x, z, b, m, y=-.5, kal=.11):
    boru([(x - .42 * b, y, z + .02 * b), (x - .10 * b, y, z - .34 * b), (x + .50 * b, y, z + .44 * b)], kal * b, m)


# ------------------------------------------------------------------ İlk Oyun: yeşil bayrak
def r_ilk():
    madalyon('ffe38a', 'f5b82e', 'f8d466')
    al(lambda: N4.yesilbayrak({}), (-.06, -.46, MZ + .02 - 2.08 * .80), .80)


rkur('r_ilk')


# ------------------------------------------------------------------ Üç Yıldız
def r_yildiz():
    madalyon('dccefa', '8e5ae0', 'cbb8f5')
    Y = mal('ffd02e', .25, k=.6, isik=.12, pus=False)
    al(lambda: N2.yildiz({}), (.04, -.48, MZ + .34 - 2 * .64), .64)
    for s in (-1, 1):
        q = [((.46 if j % 2 == 0 else .23) * cos(pi * j / 5 + pi / 2 + s * .25) + s * 1.02, MZ - .48 + (.46 if j % 2 == 0 else .23) * sin(pi * j / 5 + pi / 2 + s * .25)) for j in range(10)]
        o = N1.levha(q, .12, Y, None, .09); o.location = (0, -.40, 0)


rkur('r_yildiz')


# ------------------------------------------------------------------ Tam İsabet: hedef ve ok
def r_isabet():
    madalyon('bce0f6', '3f8cf0', 'a9d4f1')
    K = kil('f2675a', 'e0503f', .5); W = kil('fffdf6', 'f1ead8', .5)
    for i, (r, m) in enumerate(((1.22, K), (.92, W), (.62, K), (.32, W))):
        N2.donen([(.02, 0), (r - .05, 0), (r, .05), (r, .14), (.02, .14)], (0, -.12 - .07 * i, MZ), m, (pi / 2, 0, 0), 72)
    kure((0, -.46, MZ), (.13, .08, .13), kil('ffc93d', 'f0b526'))
    # ok: ucu hedefin ortasında, gövdesi sağ üstten kameraya doğru gelir
    uc, son = (0.02, -.50, MZ + .02), (1.02, -1.75, MZ + 1.02)
    boru([uc, son], .065, kil('8a5a34', '6f4526'))
    yon = [(son[i] - uc[i]) for i in range(3)]
    for a in (-.55, .55):
        N1.levha([(0, 0), (.44, .20), (.58, .02), (.14, -.18)], .05, kil('ffc93d', 'f0b526'), bos(son, (a, -.78, .55)), .03)


rkur('r_isabet')


# ------------------------------------------------------------------ Görev Tamam: pano ve onay
def r_gorev():
    madalyon('bdebdd', '2fc8a2', 'a6e2d1')
    e = bos((0, 0, 0), (0, 0, 0))
    kutu((0, -.34, MZ - .08), (.98, .09, 1.22), kil('d99a5b', 'c2813f', .6), .14)
    kutu((0, -.46, MZ - .16), (.80, .04, 1.00), kil('fffdf6', 'f3eddc', .6), .07)
    kutu((0, -.50, MZ + 1.06), (.44, .10, .17), mal('aab3c2', .3, m=.6, pus=False), .09)
    kure((0, -.58, MZ + 1.16), (.13, .08, .13), mal('8a93a3', .3, m=.6, pus=False))
    onay(-.04, MZ - .06, 1.38, kil('17a673', '0e8263', .45), -.58, .125)


rkur('r_gorev')


# ------------------------------------------------------------------ Azimli: yükselen basamaklar ve ok
def r_azim():
    madalyon('ffd5ab', 'ff9a2e', 'ffc58a')
    for i, renk in enumerate(('mavi', 'mor', 'mercan')):
        h = .30 + i * .34
        kutu((-.86 + i * .70, -.42, MZ - .98 + h), (.31, .26, h), R_(renk), .10)
    al(lambda: N3.ok({'i': 1}), (-.58, -.46, MZ + .58 - 2 * .40), .40, (0, -pi / 4, 0))


rkur('r_azim')


# ------------------------------------------------------------------ Düzenli: takvim, üç gün işaretli
def r_duzenli():
    madalyon('fbc6d8', 'f45da5', 'f7b0c9')
    kutu((0, -.36, MZ - .12), (1.02, .09, 1.02), kil('fffdf6', 'f3eddc', .6), .14)
    kutu((0, -.40, MZ + .68), (1.02, .10, .26), kil('f2675a', 'e0503f', .5), .12)
    for x in (-.50, .50): boru([(x, -.52, MZ + .62), (x, -.52, MZ + 1.08)], .075, mal('8a93a3', .3, m=.6, pus=False))
    Y = kil('17a673', '0e8263', .45); G = kil('d9deea', 'c9cfde', .6)
    for r in range(2):
        for c in range(3):
            kure((-.60 + c * .60, -.47, MZ + .12 - r * .62), (.20, .07, .20), Y if r == 0 else G)


rkur('r_duzenli')


# ------------------------------------------------------------------ Çalışkan: arı
def r_caliskan():
    madalyon('d3eeb2', '7bc043', 'c2e69a')
    al(lambda: N3.ari({'i': 0}), (.12, -.62, MZ + .10 - 1.95 * .84), .84)


rkur('r_caliskan')


# ------------------------------------------------------------------ Ders Gezgini: okul çantası
def r_gezgin():
    madalyon('ffd0b8', 'ff8d76', 'ffbfa2')
    al(lambda: N3.canta({}), (0, -.62, MZ + .22 - 2.05 * .80), .80)


rkur('r_gezgin')


# ------------------------------------------------------------------ Zirve: dağ ve bayrak
def r_zirve():
    madalyon('b6f0e9', '12b5a6', 'a0e8df')
    b = .45; z0 = MZ - .78; y = -.58
    pr = [(2.30, 0), (2.02, .55), (1.50, 1.50), (.98, 2.45), (.50, 3.15), (.06, 3.62)]
    torna([(r * b, z * b) for r, z in pr], (0, y, z0), kil('7fa3d9', '5f86c2', .7), 2, .06, 1.3, 72)
    torna([(r * b, z * b) for r, z in [(.98, 2.40), (.80, 2.50), (.54, 3.16), (.07, 3.68)]], (0, y, z0), mal('ffffff', .7, 'e6eefb', 2, .1, pus=False), 2, .07, 2.4, 72)
    boru([(0, y, z0 + 3.55 * b), (0, y, z0 + 4.75 * b)], .045, R_('lacivert'))
    g = bos((0, y, z0)); N1.levha([(0, 4.75 * b), (0, 3.95 * b), (.98 * b, 4.35 * b)], .04, R_('kirmizi'), g, .03)


rkur('r_zirve')


# ------------------------------------------------------------------ Söz Ustası: mikrofon
def r_soz():
    madalyon('f9c1bf', 'f2675a', 'f5adaa')
    al(lambda: N3.mikrofon({}), (.22, -.62, MZ - .08 - 2 * .70), .70)


rkur('r_soz')


# ------------------------------------------------------------------ Derin Düşünür: yanan ampul
def r_dusunur():
    madalyon('cdd4ff', '3b4be8', 'b9c2fb')
    al(lambda: N3.ampul({'i': 1}), (0, -.70, MZ + .06 - 2.42 * .66), .66)


rkur('r_dusunur')


# ------------------------------------------------------------------ Dikkatli Okur: açık kitap ve büyüteç
def r_okur():
    madalyon('f3e3c3', 'c99a4b', 'ead5aa')
    al(lambda: N3.kitap({}), (-.12, -.50, MZ - .26 - 1.45 * .62), .62)
    c = (.66, -1.10, MZ + .36)
    halka(c, .46, .085, kil('2e3a75', '232d5f', .45), None, (pi / 2, 0, 0))
    kure(c, (.42, .03, .42), N1.seffaf('dff1ff', .35))
    boru([(c[0] + .34, c[1], c[2] - .34), (c[0] + .86, c[1], c[2] - .86)], .09, kil('2e3a75', '232d5f', .45))


rkur('r_okur')

ROZETLER = ['r_ilk', 'r_yildiz', 'r_isabet', 'r_gorev', 'r_azim', 'r_duzenli', 'r_caliskan', 'r_gezgin', 'r_zirve', 'r_soz', 'r_dusunur', 'r_okur']


# ================================================================== tanıtım sayfasının kapak resmi
# Tavus kuyruğunu açmış selam veriyor; yanında soru tahtası, önünde sevinen iki oyuncu, havada balonlar. Saydam zeminli, 4:3.
import ko2
from ko2 import koy, KISI
import kare
import ko_tavus as T
ORANLAR['k_tanitim'] = (4, 3)


def k_tanitim():
    zemin(); kam = AY['k_tanitim']['kam']; p, yan = T.POZ['selam']
    koy(T.tavus, dict(p, ag=.6, goz='mutlu'), (-.75, .9, 0), kam, 1.26, 14, 'acik')
    soru_tahtasi(3.45, 1.5, 3.35, .80); cevaplar(3.45, .85, .74)
    koy(KISI['panda'], kare.Z, (-3.75, -1.1, 0), kam, .84, -18)
    koy(KISI['tilki'], kare.Z, (1.75, -1.9, 0), kam, .82, 20)
    uc = (-4.25, -1.0, 2.2)
    for renk, yr, r, eg in (('ff6a5c', (-4.55, .4, 4.70), .60, .10), ('ffc93d', (-3.80, .2, 5.30), .68, -.04), ('3f8cf0', (-3.05, .5, 4.55), .58, -.14)):
        balon1(renk, yr, r, eg, uc, .022)
    al(lambda: N3.kupa({}), (3.75, -2.3, 0), .50)
    konfeti([(4.6, .1, 4.9, 1.2), (-2.3, .3, 5.8, 2.0), (2.4, .3, 5.6, .3), (-5.0, .2, 3.0, 1.5), (4.9, .2, 1.4, .8)])


kur('k_tanitim', (-.30, 0, 2.72), (-.30, -19, 3.5), 57)
