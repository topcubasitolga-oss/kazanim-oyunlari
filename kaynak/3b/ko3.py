# Kazanım Oyunları: şablon resimleri (oyun kartı, şablon rafı, oyun içi liste). Her oyun bir küçük sahne: iri, yuvarlak, kil gibi nesneler.
#   python ko3_ciz.py k_balon,k_kutu onizleme | orta | son 800
# Sahneler saydam zeminle çizilir (gölge resmin içinde kalır); kartın zemin tonu sayfada verilir (app.js, TON).
# Resim 8:5'tir ve üstteki yüzde 16'sı oyun kartında kartın dışına taşar: sahnenin en yüksek parçası o bölgeye uzanır.
# Çizimden sonra: python3 tools/sablon_resmi.py <cikti klasörü>  (img/o/ altına 640 ve 320 piksellik WebP yazar)
import random, math, bpy
from math import sin, cos, pi, radians, atan2
from mathutils import Vector as V
from sahne4 import *
import nesne as N1, nesne2 as N2, nesne3 as N3

ORAN = (8, 5)
ORANLAR = {}
AY = {}
NOKTA = {}
SAYDAM = set()
ISIK = dict(gok=('f4f7ff', 'ffffff', 'fff4e2'), gunes=(-40, 48), guc=3.3)


def kur(ad, bak, kam, mm=55, **ek):
    AY[ad] = dict(ISIK, bak=bak, kam=kam, mm=mm, **ek); SAYDAM.add(ad)


def zemin():
    """Gölgeyi tutan görünmez zemin; pus kapalı (yakın çekim)."""
    PUS.update(bas=900, son=1000, en=0)
    o = duz(0, mal('ffffff', .9, pus=False), (-40, 40), (-40, 60)); o.is_shadow_catcher = True
    return o


def kil(renk, koyu=None, r=.55, k=.15):          # mat, hafif lekeli oyuncak kili
    return mal(renk, r, koyu, 2.4, .10, k=k, pus=False)


def parlak(renk, r=.14):                           # balon, düğme gibi parlak yüzey
    return mal(renk, r, None, 3, 0, k=.9, pus=False)


def al(fn, yer, olcek=1.0, rot=(0, 0, 0)):
    """Bir nesne işlevinin kurduğu parçaları tek bir kökte toplayıp yerine koyar."""
    once = set(bpy.data.objects); fn()
    kok = [o for o in bpy.data.objects if o not in once and o.parent is None]
    e = bpy.data.objects.new('n', None); bpy.context.scene.collection.objects.link(e)
    e.location = yer; e.rotation_euler = rot; e.scale = (olcek,) * 3
    for o in kok: o.parent = e
    return e


def rakam(ch, yer, boy, m, kal=.07):
    c = bpy.data.curves.new('t', 'FONT'); c.body = ch; c.font = bpy.data.fonts.load('/home/claude/b3is/arac/lexend800.ttf')
    c.size = boy; c.extrude = kal; c.bevel_depth = .006; c.bevel_resolution = 2; c.align_x = 'CENTER'; c.align_y = 'CENTER'
    o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); o.data.materials.append(m)
    o.location = yer; o.rotation_euler = (pi / 2, 0, 0)
    return o


# ------------------------------------------------------------------ Balon Patlat
BALON = [('ff6a5c', (-1.70, .35, 2.62), 1.06, .12), ('ffc93d', (.10, 0, 3.42), 1.20, -.03), ('3f8cf0', (1.74, .45, 2.56), 1.04, -.13)]


def balon1(renk, yer, r, egim, uc, ip=.03):
    M = parlak(renk); e = bos(yer, (0, egim, 0))
    kure((0, 0, 0), (r, r, r * 1.17), M, e)
    kure((0, 0, -r * 1.19), (r * .14, r * .14, r * .10), M, e)
    kure((-r * .40, -r * .80, r * .44), (r * .15, .03, r * .25), mal('ffffff', .2, isik=.55, pus=False), e, (0, -.5, 0))
    x, y, z = yer; dip = (x - sin(egim) * r * 1.27, y, z - cos(egim) * r * 1.27)          # düğümün ucu (balon y ekseninde eğik)
    boru([dip, ((dip[0] + uc[0]) / 2 + (x - uc[0]) * .12, (y + uc[1]) / 2, (dip[2] + uc[2]) / 2), uc], ip, mal('fff8ec', .6, pus=False))


def konfeti(noktalar):
    R = ('ff6a5c', 'ffc93d', '3f8cf0', '2fc8a2', 'f45da5')
    for i, (x, y, z, a) in enumerate(noktalar):
        kutu((x, y, z), (.11, .02, .055), mal(R[i % 5], .4, pus=False), .02, (a, a * 1.7, a * .6))


def k_balon():
    zemin(); uc = (.05, 0, .30)
    for renk, yer, r, eg in BALON: balon1(renk, yer, r, eg, uc)
    kure((.05, 0, .17), (.34, .34, .17), kil('14235e', '0e1a4a'))                      # ağırlık
    konfeti([(-2.9, .2, 1.1, .6), (2.95, .1, 1.3, 1.2), (-2.6, .3, 4.1, 2.0), (2.7, .3, 4.3, .3), (-.95, .2, 4.75, 1.5), (1.2, .2, 4.9, 2.6)])


kur('k_balon', (0, 0, 2.36), (0, -13.5, 3.0), 60)


# ------------------------------------------------------------------ Kutuyu Aç
def hediye1(x, y, w, h, renk, koyu, bant, no, acik=False):
    M = kil(renk, koyu); B = kil(bant); BY = kil('fffdf6', 'f1ead8')
    kutu((x, y, h), (w, w, h), M, .09)
    kutu((x, y - w - .012, h * .98), (w * .56, .035, w * .56), BY, .12)                 # numara plakası
    rakam(no, (x, y - w - .06, h * .98), w * 1.02, kil('14235e'))
    if not acik:
        kutu((x, y, 2 * h + .13), (w * 1.07, w * 1.07, .15), M, .08)
        e = bos((x, y, 2 * h + .30))
        for s in (-1, 1): halka((s * .30, 0, .20), .24, .085, B, e, (pi / 2, 0, 0), (1.25, .8, 1))
        kure((0, 0, .08), (.14, .14, .12), B, e)
    else:
        e = bos((x + w * .95, y + w * .35, 2 * h + .55), (0, -.95, .25))
        kutu((0, 0, 0), (w * 1.07, w * 1.07, .15), M, .08).parent = e


def pirilti(noktalar):
    for x, y, z, r in noktalar: kure((x, y, z), (r, r, r), mal('ffd84a', .3, isik=.9, pus=False))


def k_kutu():
    zemin()
    hediye1(-2.2, .35, .86, .80, '8e5ae0', '6f3fc4', 'ffc93d', '1')
    hediye1(0, 0, .98, .90, 'ff8a3d', 'e06a1e', 'ffc93d', '2', True)
    hediye1(2.25, .40, .84, .76, '22bbe2', '129fc8', 'ff6a5c', '3')
    al(lambda: N2.yildiz({}), (0, .05, 1.62), .62, (0, .12, 0))                          # kutudan çıkan yıldız
    pirilti([(-1.0, 0, 3.30, .10), (1.05, 0, 3.55, .13), (.60, 0, 4.0, .08), (-.62, 0, 3.92, .07)])


kur('k_kutu', (0, 0, 1.95), (0, -13.5, 3.5), 62)


# ------------------------------------------------------------------ Köstebek Vur
def kostebek(x, y, z, b=1.0):
    KH = kil('9a6a42', '7d5231'); AC = kil('e9c9a3', 'd9b48a'); PB = parlak('ff8fa3', .3); SY = parlak('1b1b25', .1)
    e = bos((x, y, z)); e.scale = (b,) * 3
    ust((.62, .56, .98), 2.7, KH, (0, 0, 0), e)
    kure((0, -.40, .26), (.36, .26, .25), AC, e)
    kure((0, -.66, .36), (.12, .09, .10), PB, e)
    for s in (-1, 1):
        kure((s * .23, -.47, .58), (.075, .05, .10), SY, e); kure((s * .25, -.515, .62), (.026, .015, .032), mal('ffffff', .2, isik=.7, pus=False), e)
        kutu((s * .075, -.62, .09), (.065, .02, .085), kil('ffffff'), .02).parent = e
        kure((s * .60, -.30, -.42), (.19, .16, .12), AC, e)


def delik(x, y, b=1.0, z=.40):
    T_ = kil('6b4a2b', '553a20')
    torna([(.50 * b, .0), (.60 * b, .14), (.82 * b, .17), (1.02 * b, .02)], (x, y, z), T_)
    kure((x, y, z + .04), (.56 * b, .56 * b, .05), mal('2a1c12', .9, pus=False))


def tokmak(uc, sap_ucu, b=1.0):
    """Oyuncak tokmak: sap ve iki ucu sarı bantlı kırmızı baş."""
    AH = kil('e0a565', 'c98a4b'); KZ = kil('ff5a4d', 'e2412f'); SR = kil('ffc93d')
    boru([sap_ucu, uc], .10 * b, AH)
    d = (V(uc) - V(sap_ucu)).normalized()
    e = bos(uc, (0, -atan2(d.x, d.z) + pi / 2, 0)); e.scale = (b,) * 3
    ust((.42, .42, .78), 3.2, KZ, (0, 0, 0), e)
    for s in (-1, 1): ust((.44, .44, .10), 3.2, SR, (0, 0, s * .70), e)


def cimen(en=3.9, der=2.0, y=.35):
    G = kil('6fc24a', '57a838', .7); kutu((0, y, .2), (en, der, .2), G, .2)
    for x, yy in ((-en + .7, y - der + .5), (en - .6, y - der + .6), (-1.15, y - der + .45), (1.3, y + der - .5), (en - 1.4, y + der - .6)):
        for a in (-.5, 0, .5): boru([(x, yy, .38), (x + a * .18, yy, .74)], .045, kil('4f9a32'))


def k_kostebek():
    zemin(); cimen(3.5, 1.75)
    for x in (-2.25, 0, 2.25): delik(x, .25, 1.06)
    kostebek(0, .25, 1.18, 1.22)
    tokmak((2.2, .1, 3.0), (3.5, .1, 1.75), 1.05)
    for x, z in ((1.0, 3.55), (1.35, 2.5), (3.15, 3.5)): kure((x, .1, z), (.07, .07, .07), mal('ffd84a', .3, isik=.9, pus=False))


kur('k_kostebek', (0, .2, 1.72), (0, -13.5, 4.6), 62)


# ------------------------------------------------------------------ Bil Bakalım
def soru_tahtasi(x, y, z, b=1.0):
    LC = kil('14235e', '0e1a4a'); e = bos((x, y, z), (-.10, 0, 0)); e.scale = (b,) * 3
    kutu((0, 0, 0), (1.5, .18, 1.02), LC, .30).parent = e
    kutu((0, .0, -1.18), (.22, .12, .22), LC, .1, (0, pi / 4, 0)).parent = e                # konuşma balonu kuyruğu
    o = rakam('?', (0, -.24, .02), 1.75, kil('ffc93d', 'f0b526'), .09); o.parent = e
    return e


def cevaplar(x0, y, b=1.0):
    for x, renk, koyu in ((-1.72, 'fffdf6', 'efe7d2'), (0, '2fc8a2', '1fab88'), (1.72, 'fffdf6', 'efe7d2')):
        kutu((x0 + x * b, y, .56 * b), (.74 * b, .50 * b, .56 * b), kil(renk, koyu), .16 * b)
    boru([(x0 - .30 * b, y - .56 * b, .64 * b), (x0 - .08 * b, y - .58 * b, .36 * b), (x0 + .34 * b, y - .54 * b, .90 * b)], .09 * b, kil('ffffff'))


def k_test():
    zemin(); soru_tahtasi(0, .55, 2.95); cevaplar(0, -.1)
    pirilti([(-2.3, .5, 3.3, .09), (2.35, .5, 2.7, .11), (2.05, .5, 3.75, .07)])


kur('k_test', (0, 0, 1.98), (0, -13.5, 3.6), 62)


RENK = dict(mercan=('ff6a5c', 'e24a3c'), mavi=('3f8cf0', '2a6fd0'), mor=('8e5ae0', '6f3fc4'), turuncu=('ff8a3d', 'e06a1e'), yesil=('2fc8a2', '1fab88'), pembe=('f45da5', 'd93f8a'),
            sari=('ffc93d', 'f0b526'), lacivert=('14235e', '0e1a4a'), krem=('fffdf6', 'f1ead8'), kirmizi=('ff5a4d', 'e2412f'))


def R_(ad): return kil(*RENK[ad])


def sekil(tur, yer, r, m, kal=.06):
    """Yüzü kameraya bakan kabartma şekil: yildiz, daire, ucgen, kare."""
    e = bos(yer)
    if tur == 'daire': p = [(r * .92 * cos(2 * pi * i / 40), r * .92 * sin(2 * pi * i / 40)) for i in range(40)]
    elif tur == 'ucgen': p = [(0, r * 1.05), (-r * .98, -r * .72), (r * .98, -r * .72)]
    elif tur == 'kare': p = [(-r * .82, -r * .82), (r * .82, -r * .82), (r * .82, r * .82), (-r * .82, r * .82)]
    else: p = [((r * 1.12 if j % 2 == 0 else r * .52) * cos(pi * j / 5 + pi / 2), (r * 1.12 if j % 2 == 0 else r * .52) * sin(pi * j / 5 + pi / 2)) for j in range(10)]
    N1.levha(p, kal, m, e, .035 if tur != 'daire' else .03)
    return e


def tugla(yer, b, renk, tur=None, sr=None, y=.14):
    """Yumuşak köşeli blok; ön yüzünde beyaz kabartma şekil."""
    o = kutu(yer, b, R_(renk), y)
    if tur: sekil(tur, (yer[0], yer[1] - b[1] - .04, yer[2]), min(b[0], b[2]) * .56, kil(sr or 'ffffff'))
    return o


def cerceveli(e, b, y0=0, kose=.22):
    """Lacivert kenarlı krem kart; e köküne bağlanır."""
    kutu((0, y0 + .05, 0), (b[0] + .12, .09, b[1] + .12), R_('lacivert'), kose + .04).parent = e
    kutu((0, y0 - .04, 0), (b[0], .09, b[1]), R_('krem'), kose).parent = e


# ------------------------------------------------------------------ Eşleştir
def k_esle():
    zemin()
    SOL = [('mercan', 'yildiz'), ('mavi', 'daire'), ('mor', 'ucgen')]; SAG = [1, 2, 0]
    W, H, ARA = 1.0, .60, .09; zs = [H + i * (2 * H + ARA) for i in (2, 1, 0)]
    for i, (renk, tur) in enumerate(SOL): tugla((-2.55, 0, zs[i]), (W, .5, H), renk, tur)
    for j, i in enumerate(SAG): tugla((2.55, 0, zs[j]), (W, .5, H), SOL[i][0], SOL[i][1])
    for i, (renk, tur) in enumerate(SOL):
        j = SAG.index(i); M = kil(RENK[renk][0]); y = -.18 - .10 * i
        boru([(-1.50, y, zs[i]), (-.60, y - .05, zs[i]), (.60, y - .05, zs[j]), (1.50, y, zs[j])], .085, M)
        for x, z in ((-1.50, zs[i]), (1.50, zs[j])): kure((x, y, z), (.17, .17, .17), M)
    pirilti([(0, .3, 4.05, .10), (-.55, .3, 3.72, .06), (.62, .3, 3.60, .07)])


kur('k_esle', (0, 0, 1.92), (0, -13.5, 3.3), 56)


# ------------------------------------------------------------------ Hafıza Kartları
def k_hafiza():
    zemin()
    T, K, G = .84, .13, .22; xs = [-(2 * T + G), 0, 2 * T + G]; bh = T + .08          # bh: basamağın yarı yüksekliği
    kutu((0, .66, bh), (xs[2] + T + .10, .44, bh), R_('lacivert'), .12)
    satir = [(.22 - K - .03, T + .02), (.66, 2 * bh + T + .02)]
    for r, (y, z) in enumerate(satir):
        for c, x in enumerate(xs):
            if (r, c) in ((0, 0), (1, 2)):
                kutu((x, y, z), (T, K, T), R_('krem'), .12)
                al(lambda: N2.yildiz({}), (x, y - K - .09, z - 2 * .37), .37)
            else:
                kutu((x, y, z), (T, K, T), R_('mor'), .12)
                kure((x, y - K, z), (.24, .05, .24), kil('b79af0', 'a586e8'))
    pirilti([(xs[2] + .95, .5, 3.95, .10), (xs[2] - .55, .5, 4.02, .07), (xs[0] - 1.05, .1, 1.95, .08)])


kur('k_hafiza', (0, .2, 1.80), (0, -13.5, 3.9), 66)


# ------------------------------------------------------------------ Grupla
def kova(x, y, renk, tur):
    M = R_(renk)
    torna([(.02, 0), (.78, 0), (.86, .10), (1.08, 1.42), (1.00, 1.50), (.92, 1.42), (.74, .16), (.02, .14)], (x, y, 0), M, 0, 0, 1, 64)
    halka((x, y, 1.46), 1.04, .085, M)
    e = bos((x, y - .985, .80), (.165, 0, 0))
    N1.levha([(.40 * cos(2 * pi * i / 40), .40 * sin(2 * pi * i / 40)) for i in range(40)], .05, R_('krem'), e, .03)
    sekil(tur, (0, -.07, 0), .26, kil(RENK[renk][0])).parent = e


def k_grup():
    zemin()
    kova(-1.9, 0, 'mavi', 'daire'); kova(1.9, 0, 'turuncu', 'kare')
    MV = parlak('3f8cf0', .28); TR = kil('ff8a3d', 'e06a1e')
    for dx, dy, z, r in ((-.34, .05, 1.56, .46), (.40, .20, 1.50, .44), (.02, -.42, 1.40, .40)): kure((-1.9 + dx, dy, z), (r, r, r), MV)
    kure((-1.62, 0, 3.32), (.46, .46, .46), MV)
    for dx, dy, z, a in ((-.36, .10, 1.52, .3), (.38, .22, 1.50, -.4), (.0, -.42, 1.36, .8)): kutu((1.9 + dx, dy, z), (.36, .36, .36), TR, .11, (.2, .3, a))
    kutu((1.66, 0, 3.62), (.38, .38, .38), TR, .11, (.5, .4, .3))
    pirilti([(0, .2, 3.55, .09), (-.35, .2, 2.75, .06), (.42, .2, 2.95, .07)])


kur('k_grup', (0, 0, 1.92), (0, -13.5, 3.6), 67)


# ------------------------------------------------------------------ Çarkıfelek (oyuncak çark)
def k_cark():
    zemin()
    R = ('mercan', 'sari', 'yesil', 'mavi', 'mor', 'pembe'); zc = 2.30; e = bos((0, 0, zc), (0, .26, 0)); LC = R_('lacivert')
    for i in range(6):
        a0 = i * pi / 3; n = 12
        p = [(.20 * cos(a0), .20 * sin(a0))] + [(1.70 * cos(a0 + pi / 3 * t / n), 1.70 * sin(a0 + pi / 3 * t / n)) for t in range(n + 1)] + [(.20 * cos(a0 + pi / 3), .20 * sin(a0 + pi / 3))]
        N1.levha(p, .14, R_(R[i]), e, .03)
    halka((0, 0, 0), 1.76, .14, LC, e, (pi / 2, 0, 0))
    for i in range(6): kure((1.76 * cos(i * pi / 3), -.10, 1.76 * sin(i * pi / 3)), (.11, .11, .11), R_('krem'), e)
    kure((0, -.16, 0), (.36, .14, .36), R_('krem'), e); kure((0, -.28, 0), (.16, .08, .16), LC, e)
    kutu((0, .34, 1.15), (.20, .12, 1.15), LC, .08); kutu((0, .30, .17), (1.20, .58, .17), LC, .14)
    kutu((0, .30, 4.36), (.16, .16, .16), LC, .07)
    g = bos((0, -.20, 0)); N1.levha([(-.32, 4.58), (.32, 4.58), (0, 3.96)], .10, R_('kirmizi'), g, .06)
    konfeti([(-2.75, .2, 3.55, .6), (-3.10, .2, 2.45, 1.4), (2.80, .2, 3.40, 1.1), (3.12, .2, 2.30, .3)])


kur('k_cark', (0, 0, 2.22), (0, -13.5, 3.4), 62)


# ------------------------------------------------------------------ Doğru mu Yanlış mı
def k_dy():
    zemin()
    e = bos((0, .55, 3.28), (-.10, 0, 0)); cerceveli(e, (1.62, .66))
    for z, x1 in ((.20, .95), (-.22, .30)): boru([(-1.10, -.17, z), (x1, -.17, z)], .085, R_('lacivert'), e)
    W = kil('ffffff')
    kutu((-1.55, 0, 1.06), (1.12, .52, 1.06), R_('yesil'), .34)
    for a, b in (((-2.10, 1.14), (-1.72, .70)), ((-1.72, .70), (-.98, 1.58))): boru([(a[0], -.62, a[1]), (b[0], -.62, b[1])], .15, W)
    kure((-1.72, -.62, .70), (.15, .15, .15), W)
    kutu((1.55, 0, 1.06), (1.12, .52, 1.06), R_('kirmizi'), .34)
    for s in (-1, 1): boru([(1.55 - .46, -.62, 1.08 - s * .46), (1.55 + .46, -.62, 1.08 + s * .46)], .15, W)


kur('k_dy', (0, 0, 2.05), (0, -13.5, 3.5), 60)


# ------------------------------------------------------------------ Eşini Bul
def k_bul():
    zemin()
    LC = R_('lacivert')
    kutu((0, .78, 1.45), (.13, .10, 1.45), LC, .06); kutu((0, .74, .13), (.80, .42, .13), LC, .10)
    tugla((0, .50, 3.02), (.92, .16, .92), 'mavi', 'yildiz')
    for x, renk, tur in ((-2.0, 'mercan', 'daire'), (0, 'mor', 'ucgen'), (2.0, 'mavi', 'yildiz')): tugla((x, -.10, .78), (.76, .16, .76), renk, tur)
    x, y, z = 2.0, -.62, .80
    halka((x, y, z), .60, .10, LC, None, (pi / 2, 0, 0)); kure((x, y, z), (.53, .02, .53), N1.seffaf('e4f5ff', .14))
    boru([(x + .46, y, z + .46), (x + 1.16, y, z + 1.16)], .14, R_('sari'))
    pirilti([(-1.25, .3, 3.55, .08), (1.30, .3, 3.20, .10), (-1.02, .3, 2.55, .06)])


kur('k_bul', (0, 0, 1.92), (0, -13.5, 3.5), 60)


# ------------------------------------------------------------------ Bilgi Kartları
def k_kart():
    zemin()
    bx, bz = 1.95, 1.22; px, pz = -1.35, 1.90                                            # kartın yarı ölçüsü; halkanın (dönme noktasının) yeri
    for i, (renk, aci) in enumerate((('mercan', -.34), ('mavi', -.17))):
        e = bos((px, .30 - .15 * i, pz), (0, aci, 0)); kutu((bx - .42, 0, -(bz - .42)), (bx, .08, bz), R_(renk), .22).parent = e
    e = bos((px, 0, pz)); k = bos((bx - .42, 0, -(bz - .42)), (0, 0, 0), e); cerceveli(k, (bx - .12, bz - .12))
    o = rakam('?', (-.95, -.18, .02), 1.70, R_('kirmizi'), .08); o.parent = k
    for z, x1 in ((.38, 1.38), (-.06, 1.38), (-.50, .80)): boru([(.10, -.17, z), (x1, -.17, z)], .085, R_('lacivert'), k)
    halka((px, -.20, pz + .10), .30, .07, mal('c9d2e3', .25, m=.85, pus=False), None, (pi / 2, 0, 0))


kur('k_kart', (.15, 0, 1.74), (.15, -13.5, 3.3), 70)


# ------------------------------------------------------------------ Sırala
def k_sirala():
    zemin()
    for i, renk in enumerate(('mavi', 'mor', 'pembe', 'turuncu')):
        x = -2.64 + i * 1.76; h = .64 + i * .40
        kutu((x, 0, h), (.74, .62, h), R_(renk), .17)
        kutu((x, -.63, 2 * h - .66), (.42, .035, .42), R_('krem'), .11)
        rakam(str(i + 1), (x, -.68, 2 * h - .66), .80, R_('lacivert'))
    pirilti([(2.64, 0, 4.12, .10), (1.95, 0, 3.86, .06), (3.28, 0, 3.90, .07)])


kur('k_sirala', (0, 0, 1.80), (0, -13.5, 3.4), 60)


# ------------------------------------------------------------------ Labirent
def hayalet1(par, x, y, z, b=1.0):
    """Küçük hayalet: açık lila gövde, dalgalı etek, iki göz."""
    W = mal('efeaff', .5, 'd9cffa', 2.2, .06, pus=False); D = parlak('23202e', .2)
    e = bos((x, y, z), (0, 0, 0), par); e.scale = (b,) * 3
    ust((.50, .40, .58), 2.3, W, (0, 0, .62), e)
    for dx in (-.32, 0, .32): kure((dx, 0, .14), (.19, .36, .16), W, e)
    for s in (-1, 1): kure((s * .17, -.37, .72), (.075, .04, .11), D, e)
    return e


def k_labirent():
    zemin()
    e = bos((0, .1, 0), (-.45, 0, 0)); YS = kil('3fb56a', '2f9d57'); u0, v0, v1 = 2.75, .22, 3.72
    def duvar(k, b): kutu((k[0], -.26, k[1]), (b[0], .15, b[1]), YS, .07).parent = e
    kutu((0, 0, (v0 + v1) / 2), (u0 + .12, .12, (v1 - v0) / 2 + .12), kil('fff6e0', 'f3e6c4'), .10).parent = e
    duvar((0, v0), (u0 + .10, .10)); duvar((0, v1), (u0 + .10, .10)); duvar((-u0, (v0 + v1) / 2), (.10, (v1 - v0) / 2)); duvar((u0, (v0 + v1) / 2), (.10, (v1 - v0) / 2))
    duvar((-.70, 1.38), (2.05, .10)); duvar((.70, 2.56), (2.05, .10)); duvar((.35, .80), (.10, .58)); duvar((-.35, 3.14), (.10, .58))
    kure((-2.05, -.52, .80), (.40, .40, .40), parlak('3f8cf0', .25), e)
    boru([(2.10, -.30, 2.72), (2.10, -.30, 4.42)], .05, R_('lacivert'), e)
    g = bos((0, -.30, 0), (0, 0, 0), e); N1.levha([(2.10, 4.42), (2.10, 3.86), (2.84, 4.14)], .035, R_('kirmizi'), g, .03)
    hayalet1(e, 1.25, -.46, 1.50, .74)


kur('k_labirent', (0, .9, 1.72), (0, -13.5, 5.2), 60)


# ------------------------------------------------------------------ Uçan Meyve
def meyve1(fn, merkez, olcek, egim, z0):
    e = bos(merkez, (0, egim, 0)); e.scale = (olcek,) * 3
    a = al(fn, (0, 0, -z0)); a.parent = e
    return e


def hiz(merkez, r, n=3):
    W = kil('ffffff')
    for i in range(n):
        dz = (i - (n - 1) / 2) * .36; u = .42 + .26 * (i % 2 == 1)
        boru([(merkez[0] - r - .20, merkez[1], merkez[2] + dz - .12), (merkez[0] - r - .20 - u, merkez[1], merkez[2] + dz - .12 - u * .30)], .065, W)


def k_meyve():
    zemin()
    for fn, mrk, olcek, eg, z0, r in ((lambda: N1.elma({}), (-1.80, .2, 1.50), .78, -.25, 1.85, 1.00), (lambda: N3.portakal({}), (.62, 0, 3.05), .72, .22, 1.95, .80), (lambda: N1.armut({}), (2.72, .3, 1.80), .64, .30, 1.80, .78)):
        meyve1(fn, mrk, olcek, eg, z0); hiz(mrk, r)


kur('k_meyve', (0, 0, 1.95), (0, -13.5, 3.2), 60)


# ------------------------------------------------------------------ Zirve Yarışması (raf için)
def bulut1(x, y, z, b=1.0):
    W = mal('ffffff', .8, 'eef4fb', 2, .05, pus=False)
    for dx, dz, r in ((-.62, 0, .40), (0, .16, .56), (.66, -.02, .42), (.05, -.16, .50)): kure((x + dx * b, y, z + dz * b), (r * b, r * b * .7, r * b * .78), W)


def k_zirve():
    zemin()
    DG = kil('7fa3d9', '5f86c2', .7); pr = [(2.60, 0), (2.25, .55), (1.62, 1.50), (1.02, 2.45), (.52, 3.15), (.06, 3.62)]
    torna(pr, (0, .5, 0), DG, 2, .06, 1.3, 72)
    torna([(1.02, 2.40), (.82, 2.50), (.56, 3.16), (.07, 3.68)], (0, .5, 0), mal('ffffff', .7, 'e6eefb', 2, .1, pus=False), 2, .07, 2.4, 72)
    def yaricap(z):
        for (r0, z0), (r1, z1) in zip(pr, pr[1:]):
            if z0 <= z <= z1: return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
        return .1
    for i in range(5):
        z = .30 + i * .50; x = -1.30 + i * .40; r = yaricap(z)
        kutu((x, .5 - math.sqrt(max(.01, r * r - x * x)) - .08, z), (.30, .20, .085), R_('sari'), .06)
    boru([(0, .5, 3.55), (0, .5, 4.50)], .05, R_('lacivert'))
    g = bos((0, .5, 0)); N1.levha([(0, 4.50), (0, 3.92), (.74, 4.21)], .035, R_('kirmizi'), g, .03)
    bulut1(-2.75, .3, 3.30, .9); bulut1(2.85, .6, 2.35, .8)


kur('k_zirve', (0, .3, 2.02), (0, -13.5, 3.4), 54)


# ------------------------------------------------------------------ Bilgi Yarışması (raf için)
def k_yarisma():
    zemin()
    for x, h, renk, no in ((-1.78, .58, 'turuncu', '2'), (0, .88, 'mor', '1'), (1.78, .42, 'yesil', '3')):
        kutu((x, 0, h), (.88, .72, h), R_(renk), .13)
        kutu((x, -.73, h), (.36, .035, .36), R_('krem'), .10); rakam(no, (x, -.78, h), .68, R_('lacivert'))
    al(lambda: N3.kupa({}), (0, 0, 1.76 - .48 * .66), .66)
    pirilti([(-1.25, 0, 3.70, .10), (1.30, 0, 3.45, .08), (-.85, 0, 2.60, .06), (1.05, 0, 4.05, .06)])


kur('k_yarisma', (0, 0, 1.95), (0, -13.5, 3.4), 64)


# ------------------------------------------------------------------ Anlat Bakalım (sözlü ve açık uçlu sorular)
def konusma_balonu(yer, b, renk, yan=-1, egim=-.10):
    """Kalın, yuvarlak köşeli konuşma balonu; kuyruğu alt köşeden sarkar (yan: -1 sol, 1 sağ). Kökü döndürür."""
    e = bos(yer, (egim, 0, 0)); bx, by, bz = b
    kutu((0, 0, 0), b, R_(renk), min(bx, bz) * .44).parent = e
    kutu((yan * bx * .50, 0, -bz * 1.02), (bz * .27, by * .9, bz * .27), R_(renk), .08, (0, pi / 4 + yan * .30, 0)).parent = e
    return e


def kum_saati(x, y, b=1.0):
    """Kum saati: iki lacivert tabla, üstte krem, altta kumla dolu sarı hazne, boyunda ince kum akışı; üç ince direk."""
    LC = R_('lacivert'); KREM = kil('fffdf6', 'f1ead8'); KUM = kil('ffc93d', 'f0b526')
    for z in (0, 1.52 * b): torna([(.02, 0), (.52 * b, 0), (.56 * b, .06 * b), (.52 * b, .14 * b), (.02, .14 * b)], (x, y, z), LC, 0, 0, 1, 48)
    torna([(.02, .14 * b), (.40 * b, .14 * b), (.43 * b, .36 * b), (.30 * b, .58 * b), (.09 * b, .80 * b), (.02, .82 * b)], (x, y, 0), KUM, 0, 0, 1, 48)       # alt hazne: kum doldu
    torna([(.02, .86 * b), (.09 * b, .86 * b), (.30 * b, 1.08 * b), (.43 * b, 1.30 * b), (.40 * b, 1.52 * b), (.02, 1.52 * b)], (x, y, 0), KREM, 0, 0, 1, 48)    # üst hazne
    boru([(x, y, .78 * b), (x, y, .90 * b)], .05 * b, KUM)                                                                                   # boyundan akan kum
    for a in (pi / 2, pi * 7 / 6, pi * 11 / 6):
        px, py = x + .48 * b * cos(a), y + .48 * b * sin(a)
        boru([(px, py, .10 * b), (px, py, 1.56 * b)], .035 * b, LC)


def k_anlat():
    zemin()
    W = kil('ffffff')
    e = konusma_balonu((-.55, .55, 2.78), (1.92, .22, 1.12), 'mercan', -1)
    for x in (-.92, 0, .92): kure((x, -.27, 0), (.24, .15, .24), W, e)                                                                       # üç iri nokta: konuşuyor
    k = konusma_balonu((1.62, -.10, 1.12), (1.18, .20, .70), 'mavi', 1, -.06)
    for z, x0, x1 in ((.20, -.66, .66), (-.20, -.66, .22)): boru([(x0, -.24, z), (x1, -.24, z)], .085, W, k)                                # iki satır: cevabı
    kum_saati(-2.38, -.45, 1.12)
    pirilti([(2.55, .5, 2.75, .10), (2.05, .5, 3.45, .07), (-2.75, .5, 3.35, .08)])


kur('k_anlat', (0, 0, 1.98), (0, -13.5, 3.5), 60)
