# Kazanım Oyunları sitesinin oyun arka planları. Hepsi 3:2; ortası ve altı, üstüne gelecek soru kartları için sakin tutulur.
#   /tmp/b3/bin/python ko_ciz.py <sahne> onizleme | son [genişlik]
import random, math
from math import sin, cos, pi
from sahne4 import *

ORAN = (3, 2)
AY = {}
NOKTA = {}          # sahnedeki adlı noktalar (ör. dağın basamakları); ko_ciz.py bunların resimdeki yerini yazar
SAYDAM = set()      # gökyüzü saydam çizilecek sahneler


def cicek(x, y, z, h, m, YS, orta, tip=0):
    """papatya (tip 0) ya da lale (tip 1)"""
    boru([(x, y, z - .05), (x + .04, y, z + h)], .035, YS)
    if tip:
        [kure((x + .04 + .11 * cos(a), y + .11 * sin(a), z + h + .05), (.12, .12, .19), m) for a in (0, 2.1, 4.2)]
    else:
        [kure((x + .04 + .19 * cos(a), y - .05, z + h + .19 * sin(a)), (.12, .05, .12), m) for a in (i * pi / 3 for i in range(6))]
        kure((x + .04, y - .09, z + h), (.10, .06, .10), orta)
    kure((x + .13, y, z + h * .4), (.15, .05, .06), YS)


# ------------------------------------------------------------------ sınıf
def sinif():
    TZ = ahsap(); BY = D('fffaf0')
    oda(mal('ffeccb', .9, 'fbe2b6', .6, .05), [mal('dcab72', .5, 'c8935a', 2, .1, k=.3), mal('d3a067', .5, 'bf8a50', 2, .1, k=.3)], BY)
    TH = mal('2f7a5c', .8, '2a6e53', 2, .05); W = D('fbfbf6', .9, 0)
    RK = [D(c) for c in ('e8574a', '3f7fe0', 'ffbf3a', '45b06a', '9468e0')]
    # yazı tahtası: ortada, sade; üstüne soru kartı gelir
    kutu((0, 8.05, 5.5), (4.5, .12, 1.75), TZ, .06); kutu((0, 7.95, 5.5), (4.3, .08, 1.55), TH, 0); kutu((0, 7.7, 3.7), (4.3, .25, .07), TZ, .03)
    [boru([(-1.4 + i * .5, 7.6, 3.83), (-1.15 + i * .5, 7.6, 3.83)], .05, (W, RK[2], RK[0])[i]) for i in range(3)]
    kutu((2.6, 7.58, 3.86), (.36, .16, .09), mal('5a6a8a', .9, None, 2, .2), .04)
    for i in range(3): halka((-3.2 + i * 1.1, 7.85, 6.15), .34, .035, W, None, (pi / 2, 0, 0))
    T3 = ((.4, 5.85), (.9, 6.55), (1.4, 5.85))
    [boru([(*T3[i][:1], 7.85, T3[i][1]), (*T3[(i + 1) % 3][:1], 7.85, T3[(i + 1) % 3][1])], .035, W) for i in range(3)]
    K4 = ((2.3, 5.85), (3.0, 5.85), (3.0, 6.5), (2.3, 6.5))
    [boru([(K4[i][0], 7.85, K4[i][1]), (K4[(i + 1) % 4][0], 7.85, K4[(i + 1) % 4][1])], .035, W) for i in range(4)]
    boru([(-3.6, 7.85, 5.0), (-2.4, 7.85, 4.6), (-1.0, 7.85, 5.05), (.6, 7.85, 4.6), (2.0, 7.85, 5.0), (3.4, 7.85, 4.65)], .035, D('ffd23c', .9, 0))
    # pencere (sağ), kitaplık (sol), duvar saati
    pen(8.6, 5.9, 1.7, 1.7, BY, D('a7dcf5', .2, 0, .9), (RK[1], BY)); kitaplik(-9.0, 7.6, 0, 1.9, 3, TZ, random.Random(3))
    kure((8.6, 7.8, 5.9), (.13, .06, .13), BY)   # çıtaların kesişimindeki çakışmayı örter
    kure((-8.9, 8.1, 7.1), (.95, .12, .95), RK[0]); kure((-8.9, 7.98, 7.1), (.8, .08, .8), BY)
    boru([(-8.9, 7.88, 7.1), (-8.9, 7.88, 7.62)], .05, D('22304a')); boru([(-8.9, 7.88, 7.1), (-8.52, 7.88, 6.95)], .05, D('22304a')); kure((-8.9, 7.86, 7.1), (.08, .05, .08), RK[0])
    [kure((-8.9 + .66 * sin(a), 7.9, 7.1 + .66 * cos(a)), (.045, .03, .045), D('22304a')) for a in (i * pi / 6 for i in range(12))]
    # öğretmen masası: sağda, küre ve kitaplar
    x = 5.0
    kutu((x, 5.4, 1.75), (1.9, .85, .10), TZ, .04); kutu((x, 4.75, .95), (1.7, .08, .75), TZ, .04)
    [boru([(x + s * 1.75, y, 0), (x + s * 1.75, y, 1.7)], .09, TZ) for s in (-1, 1) for y in (4.7, 6.1)]
    torna([(.40, 0), (.36, .06), (.05, .12), (.05, .35)], (x + 1.1, 5.3, 1.85), D('b98a4a'), 0, 0, 1, 32)
    kure((x + 1.1, 5.3, 2.65), (.52, .52, .52), mal('4a9fe8', .4, '5fb35a', .9, 0, k=.5))
    [kutu((x - 1.1 + i * .02, 5.2, 1.93 + i * .13), (.42, .32, .055), RK[i], .02) for i in range(3)]; kure((x - .1, 5.1, 2.05), (.18, .18, .17), RK[0])
    # saksı: sol ön
    px, py = -6.4, 6.6
    torna([(.42, 0), (.5, .1), (.62, .95), (.66, 1.0), (.56, 1.0)], (px, py, 0), mal('d8754a', .7, 'c06038', 3, .2), 0, 0, 1, 40)
    YP = mal('4aa04c', .8, '36843a', 2.4, .3)
    for i in range(7):
        a = i * .9; h = 1.5 + .5 * (i % 3)
        boru([(px, py, .9), (px + cos(a) * .35, py + sin(a) * .25, .9 + h * .6), (px + cos(a) * .8, py + sin(a) * .5, .9 + h)], .05, YP)
        kure((px + cos(a) * .82, py + sin(a) * .5, .95 + h), (.34, .12, .2), YP, None, (0, .6 * cos(a), a))
    # sıralar: alt köşelerde
    for x in (-10.4, 10.2):
        y = 1.9
        kutu((x, y, 1.35), (1.35, .62, .08), TZ, .03); [boru([(x + s * 1.2, y + q, 0), (x + s * 1.2, y + q, 1.3)], .06, RK[1]) for s in (-1, 1) for q in (-.45, .45)]
        kutu((x - .4 * (1 if x < 0 else -1), y - .1, 1.46), (.38, .28, .04), RK[3 if x < 0 else 0], .02); boru([(x + .3, y - .2, 1.47), (x + .85, y + .05, 1.47)], .045, RK[2])
    # bayraklar: üstte, tek sıra
    [levha3([(-13.2 + i * 1.1, 9.15), (-12.3 + i * 1.1, 9.15), (-12.75 + i * 1.1, 8.3)], 7.9, .02, RK[i % 5], .01) for i in range(25)]
    boru([(-13.4, 7.9, 9.15), (14.4, 7.9, 9.15)], .03, BY)
    lamba((-4, -5, 9), 1500, (1, .93, .80), 2.4); lamba((6, -3, 8), 800, (1, .95, .88), 2); lamba((8.4, 6, 6.4), 200, (.8, .93, 1), .8)


AY['sinif'] = dict(gunes=(-30, 50), gok=('cfe3ee', 'e8eef0', 'f5ead8'), guc=1.2, gren='fff0d8', cev=.62, bak=(0, 20, 3.1), kam=(0, -14.5, 4.2))


# ------------------------------------------------------------------ gökyüzü (Balon Patlat, Uçan Meyve)
def gok():
    BU = doga(gok_pus='e2f2f7')
    CM = mal('86c95a', .95, '6cb244', 1.2, .4); G = mal('75502f', .9, None, 3, .2); UZ = mal('8fc978', .95, '7dbb68', .6, .2)
    Y = [mal(a, .95, b, 2.4, .4) for a, b in (('4f9f48', '3a8038'), ('66b34e', '4f9a3c'))]
    RK = [mal(c, .55, None, 2, 0) for c in ('ff7a6a', 'ffc93a', 'ffffff', 'b48cf0', 'ff9ac4')]; YS = mal('4a9a3c', .95, None, 2, .2)

    def f(x, y):   # yumuşak tepeler; kameraya doğru alçalır ki gökyüzü geniş kalsın
        return 1.4 * sin(x * .17 + 1.3) * min(1, max(0, (y + 4) / 12)) + .8 * sin(x * .08 - .5) + .12 * fb(x * .3, y * .3) + max(0, y - 10) * .04 - .2
    arazi(f, CM)
    # uzak plan: pusun içinde üç yayvan tepe
    for x, y, bx, bz, s in ((-58, 150, 46, 15, 1), (14, 170, 52, 19, 2), (74, 150, 44, 14, 3)): kure((x, y, f(0, 60) - 2), (bx, 20, bz), UZ)
    for i, (x, y, h) in enumerate(((-11.6, 7, 4.4), (-8.4, 12, 3.8), (10.6, 6, 4.2), (13.4, 13, 4.8), (2.5, 24, 4.6), (-19, 20, 5.2), (21, 24, 5.4), (-5, 32, 5))):
        agac(x, y, f(x, y), h, G, Y[i % 2], i * 7 + 3)
    for x, y, r, s in ((-6.8, 5, .6, 1), (7.4, 4, .7, 2), (-13.6, 8, .8, 3), (15.2, 9, .7, 4), (1.2, 12, .55, 5)): cali(x, y, f(x, y), r, Y[1], s)
    rr = random.Random(11)
    for i in range(34):
        x = rr.uniform(-9, 9); y = rr.uniform(-3, 5)
        cicek(x, y, f(x, y), rr.uniform(.4, .7), RK[i % 5], YS, RK[1] if i % 5 != 1 else RK[0], i % 3 == 0)
    cim(f, 240, mal('9cd45e', .9, None, 3, 0), x=(-11, 11), y=(-5, 4), b=(.1, .26))
    # bulutlar: üç derinlikte; ortası balonlar için açık
    for i, (x, y, z, b) in enumerate(((-34, 80, 40, 7), (30, 85, 46, 7), (-12, 110, 64, 7), (52, 110, 36, 8), (-58, 115, 52, 9), (16, 70, 24, 4.5), (-30, 130, 30, 6), (44, 140, 72, 9), (-4, 150, 40, 6))):
        bulut(x, y, z, b, BU, i + 2)


AY['gok'] = dict(gunes=(-46, 44), gok=('62b4ee', 'b4dff6', 'e8f6f8'), guc=3.5, gren='fff0d0', bak=(0, 20, 11.5), kam=(0, -15, 3.1))


# ------------------------------------------------------------------ bahçe (Köstebek Vur, Grupla, Sırala, Labirent)
def bahce():
    BU = doga(gok_pus='d8ecf2')
    CM = mal('84c858', .95, '70b848', .8, .3); G = mal('75502f', .9, None, 3, .2); W = mal('fffaf2', .6, 'f1ece0', 3, .08)
    Y = [mal(a, .95, b, 2.4, .4) for a, b in (('4f9f48', '3a8038'), ('66b34e', '4f9a3c'), ('3f8f58', '2e7446'))]
    RK = [mal(c, .55, None, 2, 0) for c in ('ff6f61', 'ffc93a', 'ffffff', 'b48cf0', 'ff9ac4', 'ff9a3c')]; YS = mal('4a9a3c', .95, None, 2, .2)
    f = lambda x, y: .04 * fb(x * .3, y * .3) + max(0, y - 12) * .05
    arazi(f, CM)
    # beyaz çit: arkada boydan boya
    yc = 10.0
    for i in range(41):
        x = -20 + i * 1.0
        kutu((x, yc, 1.0), (.32, .07, 1.0), W, .03); levha3([(x - .32, 1.95), (x + .32, 1.95), (x, 2.45)], yc, .07, W, .02)
    [boru([(-21, yc + .1, q), (21, yc + .1, q)], .08, W) for q in (.65, 1.55)]
    # çitin arkası: çalılar, çiçekli çalılar ve ağaçlar
    for i, (x, r) in enumerate(((-15.5, 1.6), (-11.2, 1.3), (-6.4, 1.5), (-1.5, 1.2), (3.4, 1.5), (8.2, 1.3), (12.8, 1.6), (17, 1.4))):
        cali(x, yc + 2.0, 0, r, Y[i % 3], i + 3)
        if i % 2 == 0: [kure((x + r * .6 * cos(a * 2.3), yc + 1.2, r * (.7 + .5 * sin(a * 1.7)) + .5), (.16, .12, .16), RK[(i // 2 + a) % 6]) for a in range(7)]
    for i, (x, y, h) in enumerate(((-13.5, 16, 6.4), (-3.5, 18, 7.0), (6.5, 17, 6.6), (15.5, 19, 7.2), (-22, 21, 7.4), (24, 22, 7.6))): agac(x, y, f(x, y), h, G, Y[i % 3], i * 5 + 2)
    # sol: sulama kabı; alt köşeler: çiçek öbekleri
    wx, wy = -9.3, 3.0; MOR = mal('9a7ad8', .5, '8466c4', 2, .1, k=.3)
    torna([(.02, 0), (.78, .02), (.86, .12), (.8, 1.25), (.84, 1.3), (.7, 1.3), (.02, 1.28)], (wx, wy, f(wx, wy)), MOR, 0, 0, 1, 40)
    boru([(wx + .7, wy - .1, .5), (wx + 1.5, wy - .2, 1.1), (wx + 1.9, wy - .25, 1.55)], .12, MOR, None, .09); kure((wx + 2.0, wy - .26, 1.62), (.26, .26, .12), MOR, None, (0, -.9, 0))
    halka((wx - .75, wy, .8), .42, .07, MOR, None, (pi / 2, 0, 0), (1, 1.15, 1))
    rr = random.Random(21)
    for kx, ky, n, sx in ((-5.6, -5.6, 12, .8), (5.8, -5.8, 13, .8), (9.6, .4, 8, .5), (-10.4, .2, 6, .4), (11.6, 5.4, 7, .6), (-11.8, 6.4, 6, .6)):
        for i in range(n):
            x = kx + rr.gauss(0, sx); y = ky + rr.gauss(0, .5)
            cicek(x, y, f(x, y), rr.uniform(.4, .75), RK[rr.randrange(6)], YS, RK[1], i % 3 == 1)
    for x, y in ((-7.2, -3.6), (7.4, -3.2), (-10.6, 4.6), (10.8, 3.2), (-4.2, -7.2), (4.4, -7.4)): ot(x, y, f(x, y), .55, YS, int(x * 7))
    cim(f, 200, mal('a0d866', .9, None, 3, 0), x=(-13, 13), y=(-8, 9), b=(.08, .2), bos=lambda x, y: abs(x) < 4 + (y + 8) * .34 and y > -7)
    bulutlar(BU, ((-30, 110, 26, 7), (4, 115, 31, 6), (36, 120, 24, 7)))


AY['bahce'] = dict(gunes=(-44, 46), gok=('58aeea', 'b6def4', 'eaf5f2'), guc=3.5, gren='fff2d4', bak=(0, 14, -3.6), kam=(0, -15, 5.04))


# ------------------------------------------------------------------ masa (Eşleştir, Hafıza Kartları, Bilgi Kartları): üstten bakış
def masa():
    PUS.update(renk='f3e6d2', bas=900, son=1000, en=0)
    ZM = [mal(a, .75, b, 5.5, .06, k=.06) for a, b in (('ecd0aa', 'e3c49b'), ('e7c9a0', 'debd92'), ('f0d6b2', 'e7caa3'))]
    [kutu((0, -15 + i * 2.5, -.12), (26, 1.235, .12), ZM[(i * 2) % 3], .035) for i in range(13)]
    MT = mal('c9d0da', .28, None, 2, 0, m=.85); RK = {k: mal(c, .45, None, 2, .05, k=.35) for k, c in dict(k='ff7466', s='ffc93a', m='4f8fe6', y='4fb873', l='22304a', b='fffaf2', p='ff9ac4', mor='9a7ad8').items()}
    AH = mal('e9c08c', .6, 'ddb078', 6, .1)

    def kalem(x, y, a, m, L=7.0):
        d = (cos(a), sin(a)); P = lambda t, z=.3: (x + d[0] * t, y + d[1] * t, z)
        boru([P(0), P(L)], .3, m); boru([P(L), P(L + .9)], .3, AH, None, .06); boru([P(L + .8), P(L + 1.0)], .09, RK['l'], None, .03)
        boru([P(-.5), P(0)], .31, MT); boru([P(-1.1), P(-.5)], .29, RK['p'])

    def silgi(x, y, a, m1, m2):
        d = (cos(a), sin(a))
        kutu((x - d[0] * .55, y - d[1] * .55, .32), (.95, .62, .32), m1, .12, (0, 0, a)); kutu((x + d[0] * 1.0, y + d[1] * 1.0, .32), (.62, .63, .33), m2, .12, (0, 0, a))

    def atac(x, y, a, m, s=1.0):
        c, q = cos(a), sin(a); T = lambda u, v: (x + (u * c - v * q) * s, y + (u * q + v * c) * s, .12)
        boru([T(-1.0, .32), T(.9, .32), T(1.25, 0), T(.9, -.32), T(-1.3, -.32), T(-1.6, -.02), T(-1.3, .2), T(.5, .2), T(.72, 0), T(.5, -.16), T(-.8, -.16)], .07, m)
    # sağ alt: iki kalem ve iki silgi
    kalem(13.2, -11.5, 2.35, RK['m']); kalem(15.4, -9.8, 2.2, RK['y'], 6.2)
    silgi(15.4, -2.6, -.5, RK['b'], RK['l']); silgi(7.4, -10.6, .45, RK['p'], RK['m'])
    # sol alt: makas
    sx, sy, sa = -12.6, -8.4, -.42
    for s in (-1, 1):
        b = sa + s * .2; c, q = cos(b), sin(b)
        halka((sx - c * 2.0 + q * s * .75, sy - q * 2.0 - c * s * .75, .22), .95, .26, RK['k'], None, (0, 0, b), (1.25, .9, 1))
        o = levha3([(-.9, -.28), (4.6, -.05), (4.6, .05), (-.9, .28)], 0, .05, MT, .02); o.rotation_euler = (pi / 2, 0, b - s * .0); o.location = (sx + c * .4, sy + q * .4, .2 + .06 * s)
    kure((sx + cos(sa) * .2, sy + sin(sa) * .2, .32), (.22, .22, .1), RK['s'])
    # sol üst: ataşlar; sağ üst: cetvel
    atac(-15.2, 9.4, .5, RK['mor']); atac(-12.4, 10.6, 1.9, RK['m'], .9); atac(-15.6, 6.2, 2.6, RK['y'], .95); atac(-10.6, 8.4, -.3, RK['k'], .8)
    rx, ry, ra = 14.2, 9.6, -.28; c, q = cos(ra), sin(ra)
    kutu((rx, ry, .1), (5.4, 1.0, .1), mal('ffd257', .45, 'f7c23c', 3, .05, k=.4), .05, (0, 0, ra))
    for i in range(21):
        t = -5 + i * .5; L = .42 if i % 2 == 0 else .24
        kutu((rx + c * t - q * (.98 - L), ry + q * t + c * (.98 - L), .21), (.035, L, .012), RK['l'], 0, (0, 0, ra))
    # kenarlarda küçük ayrıntılar: yapışkan notlar, kalemtıraş, yıldız çıkartmalar
    for i, (dx, dy, m, r) in enumerate(((0, 0, RK['s'], .12), (.5, -.5, RK['p'], -.1), (-.3, .6, RK['y'], .3))):
        kutu((-16.6 + dx, 1.0 + dy, .06 + i * .07), (1.5, 1.5, .035), m, .02, (0, 0, r))
    kutu((3.4, 10.9, .45), (.95, .6, .45), RK['m'], .14, (0, 0, .35)); kutu((3.6, 10.95, .9), (.5, .34, .04), MT, .02, (0, 0, .35)); kure((3.05, 10.75, .92), (.16, .16, .05), MT)
    for x, y, r, m, a in ((-5.4, 11.3, .62, RK['s'], .3), (-2.9, 10.6, .45, RK['k'], .9), (9.6, -11.2, .5, RK['s'], .1), (-7.2, -10.9, .42, RK['mor'], .6)):
        o = levha3([((r if j % 2 == 0 else r * .5) * cos(pi * j / 5 + a), (r if j % 2 == 0 else r * .5) * sin(pi * j / 5 + a)) for j in range(10)], 0, .035, m, .02)
        o.rotation_euler = (pi / 2, 0, 0); o.location = (x, y, .04)
    lamba((-12, -9, 18), 2600, (1, .95, .86), 6); lamba((14, 10, 16), 900, (.9, .95, 1), 5)


AY['masa'] = dict(gunes=(-52, 46), gok=('f4efe6', 'f4efe6', 'f4efe6'), guc=2.6, gren='fff2dc', cev=.62, bak=(0, 0, 0), kam=(0, -.02, 30))


# ------------------------------------------------------------------ yarışma sahnesi (Yarışma)
def salon():
    PUS.update(renk='1c2a5a', bas=900, son=1000, en=0)
    TZ = [mal('c98f58', .38, 'b57a44', 2, .1, k=.45), mal('c0864f', .38, 'ab713c', 2, .1, k=.45)]
    [kutu((0, -9 + i * .95, -.06), (17, .465, .06), TZ[i % 2], .02) for i in range(20)]
    AR = mal('27408f', .9, '203676', .5, .04); kutu((0, 9.3, 6), (19, .2, 8), AR, 0)
    K1 = D('d8344a', .75, 0); K2 = D('b9263c', .75, 0); A = D('ffc94a', .3, .4); KR = D('fff5df', .5, .1)
    # yan perdeler: dalgalı, altın bağlı
    for s in (-1, 1):
        [boru([(s * (13.4 - i * .46), 6.6 - (i % 2) * .22, 11.4), (s * (13.2 - i * .44), 6.5 - (i % 2) * .22, 5.4), (s * (13.6 - i * .36), 6.6 - (i % 2) * .22, -.1)], .33, K1 if i % 2 else K2) for i in range(8)]
        halka((s * 11.9, 6.3, 3.5), 1.6, .13, A, None, (.2, 0, 0), (1, .25, 1))
    # üst saçak: yarım daire sarkıtlar ve altın şerit
    [boru([(-13.4 + i * 3.35, 6.2, 11.6), (-11.72 + i * 3.35, 6.0, 9.75), (-10.05 + i * 3.35, 6.2, 11.6)], .5, K1 if i % 2 else K2) for i in range(8)]
    [boru([(-13.4 + i * 3.35, 5.6, 11.1), (-11.72 + i * 3.35, 5.4, 9.3), (-10.05 + i * 3.35, 5.6, 11.1)], .09, A) for i in range(8)]
    # arka duvarda yumuşak ışık halkaları ve yıldızlar (ortası sakin)
    for x, z, r in ((-7.4, 7.3, .5), (7.6, 7.0, .42), (-9.0, 4.2, .3), (9.2, 3.9, .34), (-5.4, 8.9, .26), (5.2, 8.8, .3)):
        o = levha3([((r if j % 2 == 0 else r * .45) * cos(pi * j / 5 + pi / 2) + x, (r if j % 2 == 0 else r * .45) * sin(pi * j / 5 + pi / 2) + z) for j in range(10)], 9.0, .05, D('ffe08a', .4, 0, 1.6), .02)
    # sahne önü ışıkları ve üst ampuller
    [kure((-12 + i * 2.0, 8.9, 9.0), (.2, .12, .2), D('fff2c8', .4, 0, 5)) for i in range(13)]
    [(kutu((x, -6.4, .22), (.42, .3, .22), D('22304a', .5), .08), kure((x, -6.2, .5), (.26, .2, .22), D('fff2c8', .4, 0, 4))) for x in (-10.5, -5.2, 0, 5.2, 10.5)]
    # iki yanda kürsüler: üstlerinde yıldızlı kupa ve soru küpleri
    for s in (-1, 1):
        x = s * 8.9
        kutu((x, 4.6, .55), (1.25, 1.0, .55), mal('3f7fe0' if s < 0 else '45b06a', .5, None, 2, .05, k=.3), .12)
        kutu((x, 4.6, 1.18), (1.4, 1.12, .09), KR, .05)
    torna([(.05, 0), (.5, .02), (.52, .12), (.14, .2), (.1, .62), (.3, .78), (.62, 1.5), (.66, 1.56), (.52, 1.56), (.02, 1.0)], (-8.9, 4.6, 1.27), D('ffc94a', .25, .6), 0, 0, 1, 48)
    [halka((-8.9 + s * .7, 4.6, 2.35), .26, .06, D('ffc94a', .25, .6), None, (pi / 2, 0, 0)) for s in (-1, 1)]
    for i, (dx, dz, c, r) in enumerate(((-.35, 0, 'ff7466', .0), (.42, 0, 'ffc93a', .5), (.02, .72, '9468e0', .25))):
        kutu((8.9 + dx, 4.5, 1.63 + dz), (.36, .36, .36), mal(c, .45, None, 2, .05, k=.35), .08, (0, 0, r))
    # ışıklar: sıcak genel ışık, iki renkli yan ışık, zeminde ışık havuzu
    lamba((0, -6, 11), 1500, (1, .93, .84), 2.2); lamba((-8, -4, 8), 520, (.75, .8, 1), 1.5); lamba((8, -4, 8), 520, (1, .78, .7), 1.5); lamba((0, 5, 9), 500, (.85, .9, 1), 2.5)


AY["salon"] = dict(gunes=(-30, 60), gok=('1c2a5a', '1c2a5a', '1c2a5a'), guc=.2, gren='ffffff', cev=.55, bak=(0, 20, 3.4), kam=(0, -14.5, 4.4))


# ------------------------------------------------------------------ zirve dağı (Zirve Yarışması): saydam zeminli, dik
ORANLAR = {'dag': (3, 4), 'kursu': (3, 1)}
SAYDAM.update(('dag', 'kursu'))
DAG_PR = [(10.5, -3), (9.6, -1), (8.6, 1), (7.5, 4), (6.3, 7.5), (5.1, 11), (3.9, 14.5), (2.7, 17.6), (1.5, 20), (.6, 21.4), (.05, 22)]
DAG_ACI = (-50, -20, 14, 46, 22, -14, -46, -22, 8, 0)     # basamakların dağın önündeki açısı: yılankavi patika


def dag_r(z):
    for a in range(len(DAG_PR) - 1):
        (r0, z0), (r1, z1) = DAG_PR[a], DAG_PR[a + 1]
        if z0 <= z <= z1: return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
    return DAG_PR[-1][0]


def dag_yer(i):
    """i. basamağın (1-10) üst orta noktası"""
    z = 1.5 + (i - 1) * 2.0 if i < 10 else 21.2
    a = math.radians(DAG_ACI[i - 1]); r = dag_r(z) + (.55 if i < 10 else -.4)
    return (r * sin(a), -r * cos(a), z)


def dag():
    PUS.update(renk='e2f2f7', bas=300, son=900, en=.3); BU = GOKB()
    CM = mal('86c95a', .95, '6cb244', 1.0, .4); KY = mal('aaa6b6', .9, '918ca2', 1.1, .45); KR = mal('fbfdff', .8, 'e9f2fa', 1.2, .2)
    TZ = ahsap('dcaa6e', 'c48f52'); TZ2 = ahsap('b98350', '96652f'); G = mal('6b4d34', .9, None, 3, .2); YS = mal('2f8a50', .9, '22703e', 2.4, .4)
    Y = [mal(a, .95, b, 2.4, .4) for a, b in (('4f9f48', '3a8038'), ('66b34e', '4f9a3c'))]; TS = mal('efe6d6', .9, 'dccfba', 3, .3)
    RK = [mal(c, .55, None, 2, 0) for c in ('ff6f61', 'ffc93a', 'ffffff', 'b48cf0', 'ff9ac4')]; AL = mal('e8443c', .6, None, 2, .05); SR = mal('ffc93a', .45, None, 2, .05, k=.3)
    # dağ: kaya gövde; çimen ve kar ayrı kabuklar. Kabuk altta kayanın dışında, sınırında içine girer: sınır çizgisi kendiliğinden dalgalı olur
    torna(DAG_PR, (0, 0, 0), KY, 3, .10, 1.3, 96, .05)
    kat = lambda z, z0, z1, d0, d1: d0 + (d1 - d0) * min(1, max(0, (z - z0) / (z1 - z0)))
    ZC = [-3, -1, 1, 3, 5, 6.5, 7.6, 8.6, 9.6]
    torna([(dag_r(z) * kat(z, 6.2, 9.6, 1.10, .90), z) for z in ZC], (0, 0, 0), CM, 5, .12, 1.3, 96, .04)
    ZK = [15.6, 16.6, 17.6, 18.8, 20, 21.4, 22]
    torna([(dag_r(z) * kat(z, 15.6, 17.8, .88, 1.12) + (.06 if z > 17 else 0), z) for z in ZK], (0, 0, 0), KR, 7, .14, 1.6, 96, .05)
    # taban: çimenli geniş tepe, alttan resmin kenarına taşar
    tas((0, 1.5, -6.2), (18.5, 13, 6.4), CM, 4, (0, 0, 0), .06, 2)
    # basamaklar: tahta sahanlıklar, kamp basamaklarında (3 ve 7) çadır ve bayrak
    for i in range(1, 11):
        x, y, z = dag_yer(i); a = math.radians(DAG_ACI[i - 1]); kamp = i in (3, 7)
        w = 1.95 if kamp else 1.6; c, q = cos(a), sin(a)
        if i < 10:
            kutu((x, y, z - .18), (w, 1.1, .18), TZ2 if kamp else TZ, .07, (0, 0, a))
            [boru([(x + s * (w - .3) * c + .7 * q, y + s * (w - .3) * q - .7 * c, z - .25), (x + s * (w - .5) * c - 1.3 * q, y + s * (w - .5) * q + 1.3 * c, z - 2.3)], .11, TZ2) for s in (-1, 1)]
        NOKTA['b%d' % i] = (x + .25 * q, y - .25 * c, z)
        if kamp:
            yon = 1 if a < 0 else -1          # çadır dağın ortasına bakan yanda, bayrak dış yanda
            cx, cy = x + yon * (w + .75) * c, y + yon * (w + .75) * q + .55
            torna([(.95, 0), (.52, .8), (.03, 1.55)], (cx, cy, z - .1), mal('ffa53c' if i == 3 else '4f8fe6', .6, None, 2, .08), 0, 0, 1, 5)
            bx, by = x - yon * (w - .15) * c, y - yon * (w - .15) * q + .5
            boru([(bx, by, z - .2), (bx, by, z + 2.3)], .06, TZ2); levha3([(bx, z + 2.25), (bx - yon * 1.0, z + 1.9), (bx, z + 1.55)], by, .035, SR, .01)
    a0 = math.radians(-74); r0 = dag_r(-.6) * 1.10 + .5; NOKTA['b0'] = (r0 * sin(a0), -r0 * cos(a0), -.75)      # başlangıç: dağın eteği
    # basamak arası patika taşları
    for i in range(1, 10):
        for t in (.26, .42, .58, .74):
            a = math.radians(DAG_ACI[i - 1] + (DAG_ACI[i] - DAG_ACI[i - 1]) * t); z = 1.5 + (i - 1 + t) * 2.0; r = dag_r(z) * (1.10 if z < 6.5 else 1.0) + .12
            kure((r * sin(a), -r * cos(a), z - .1), (.42, .36, .16), TS)
    # zirve: bayrak
    x, y, z = dag_yer(10)
    boru([(x + .9, y + .6, z - .8), (x + .9, y + .6, z + 2.9)], .08, TZ2); levha3([(x + .9, z + 2.85), (x + 2.6, z + 2.3), (x + .9, z + 1.75)], y + .6, .045, AL, .01)
    kure((x + .9, y + .6, z + 2.98), (.15, .15, .15), SR)
    # çamlar, kayalar, çiçekler
    for i, (deg, z, h) in enumerate(((-80, 1.0, 2.8), (-38, 3.6, 2.3), (34, 1.2, 2.7), (74, 2.8, 2.5), (-72, 5.0, 2.1), (64, 5.8, 2.1), (-2, 5.0, 2.0), (86, .2, 3.0), (-90, -1, 3.2), (-16, .4, 2.6))):
        a = math.radians(deg); r = dag_r(z) * 1.09; cam_(r * sin(a), -r * cos(a), z - .15, h, YS, G)
    for i, (deg, z, s) in enumerate(((-30, 10.0, .55), (36, 11.0, .6), (-64, 12.0, .5), (2, 13.4, .45), (54, 14.6, .42), (-24, 16, .4), (72, 9.8, .55))):
        a = math.radians(deg); r = dag_r(z); kaya(r * sin(a), -r * cos(a), z, (s * 1.2, s, s * .8), KY, i + 3)
    rr = random.Random(9)
    for i in range(30):
        a = math.radians(rr.uniform(-82, 82)); z = rr.uniform(-.8, 5.8); r = dag_r(z) * 1.10 + .02
        if i % 2: cicek(r * sin(a), -r * cos(a), z - .05, rr.uniform(.32, .52), RK[i % 5], YS, RK[1], i % 3 == 0)
        else: ot(r * sin(a), -r * cos(a), z - .05, .45, Y[1], i)
    # yakın bulutlar: dağın belinde ve tepesinin yanında
    for i, (x, y, z, b) in enumerate(((-8.8, 2, 13.6, 2.0), (8.6, 3, 17.6, 1.7), (-6.6, 5, 20.2, 1.3))): bulut(x, y, z, b, BU, i + 4)


AY['dag'] = dict(gunes=(-46, 40), gok=('62b4ee', 'b4dff6', 'e8f6f8'), guc=3.6, gren='fff0d4', bak=(0, 0, 11.2), kam=(0, -52, 13.5), mm=64)


# ------------------------------------------------------------------ kürsü (Yarışma sonucu): saydam zeminli
def kursu():
    PUS.update(renk='1c2a5a', bas=900, son=1000, en=0)
    M = [mal(c, .45, d, 2, .06, k=.4) for c, d in (('ffc93a', 'f5b522'), ('b9cde6', 'a3bbd8'), ('f0a27a', 'e08a5e'))]; BY = D('fffaf0', .5, .2)
    for (x, h, m, ad) in ((0, 2.4, M[0], 'k1'), (-3.3, 1.6, M[1], 'k2'), (3.3, 1.1, M[2], 'k3')):
        kutu((x, 0, h / 2), (1.6, 1.3, h / 2), m, .16); kutu((x, 0, h + .07), (1.72, 1.4, .09), BY, .06)
        NOKTA[ad] = (x, -.2, h + .16)
    NOKTA['k4'] = (6.6, -.2, 0)
    lamba((-6, -8, 9), 1600, (1, .95, .86), 3); lamba((7, -6, 6), 700, (.85, .92, 1), 3)


AY['kursu'] = dict(gunes=(-40, 55), gok=('fff6e8', 'fff6e8', 'fff6e8'), guc=1.6, gren='fff2dc', cev=.7, bak=(.9, 0, 1.45), kam=(.9, -40, 4.6), mm=112)
