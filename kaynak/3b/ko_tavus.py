# Kazanım Oyunları'nın kahramanı: Tavus (tavus kuşu). Kitaplıktaki hayvanlarla aynı gövde ölçüsü ve aynı ışık.
#   /tmp/b3/bin/python ko_tavus.py <örnek> <çıktı adı>=<poz>[,seçenek...] ...
#   poz: dur, gurur, bilirim, sevinc, selam, dusun, konus, kare<N> (kare.py'deki N. kare)
#   seçenek: kapali (kuyruk kapalı), kisa (kapalı kuyruk, oyun kareleri için derli toplu), gozluk, menu (tüy gözleri boş: üstüne ders simgesi konur), aci<derece>
#   KAT=2 ile iki kat büyük çizer. menu seçeneğinde tüy gözlerinin resimdeki yerleri <çıktı adı>.json dosyasına yazılır.
import bpy, math, sys, os, json
from math import sin, cos, pi, sqrt, radians
from mathutils import Vector as V
import karakter as K, sahne as S, kare, kisiler as A_, kisiler2 as B_, kisiler3 as C_
from kisiler3 import *
from bpy_extras.object_utils import world_to_camera_view

SEC = {'kuyruk': 'acik', 'gozluk': False, 'menu': False, 'aci': -24}
GOZLER = []     # dış sıradaki tüy gözleri (soldan sağa): menü için resimdeki yerleri hesaplanır
D0 = kare.D
POZ = {
    'dur': (D0, -24),
    'konus': ({**D0, 'ag': .6, 'b': .03}, -24),
    # eller belde, gözler kısık: gururlu
    'gurur': (dict(el=[(-.68, -.36, 1.16), (.68, -.36, 1.16)], dir=[(-1.22, .06, 1.46), (1.22, .06, 1.46)], ay=[(-.40, 0, 0), (.40, 0, 0)], z=0, b=0, goz='mutlu'), -20),
    # bir el belde, öbür el havada: "ben bilirim"
    'bilirim': (dict(el=[(-.66, -.34, 1.16), (1.50, -.26, 2.52)], dir=[(-1.20, .06, 1.44), (1.36, 0, 1.60)], ay=[(-.36, 0, 0), (.36, 0, 0)], eg=[0, .3], z=0, b=.06), -20),
    'selam': (dict(el=[(-.98, -.3, .98), (1.52, -.28, 2.46)], dir=[(-1.05, .05, 1.35), (1.38, 0, 1.58)], ay=[(-.36, 0, 0), (.36, 0, 0)], z=0, b=.08, ag=.5), -22),
    'sevinc': (kare.Z, -22),
    # el çenede: düşünüyor
    'dusun': (dict(el=[(-.60, -.36, 1.12), (.44, -.86, 1.86)], dir=[(-1.18, .06, 1.42), (1.06, -.52, 1.36)], ay=[(-.36, 0, 0), (.36, 0, 0)], z=0, b=-.07), -22),
}


def altin(): return mal('f2c14a', .3, m=.75)


def gogus_y(x, z):
    """Gövdedeki açık renk göğsün ön yüzü (kure((0,-.13,1.22),(.45,.49,.59)))."""
    return -.13 - .49 * sqrt(max(0, 1 - (x / .45) ** 2 - ((z - 1.22) / .59) ** 2))


def gozluk(b, m, x=.36, y=-.93, z=.90, r=.27, kal=.034, ac=.16):
    for s in (-1, 1):
        halka((s * x, y, z), r, kal, m, b, (pi / 2, 0, s * ac))
        boru([(s * (x + r * .96), y + .05, z + .02), (s * .90, -.40, z + .04), (s * .94, .05, z)], kal * .8, m, b)
    boru([(-(x - r * .9), y - .03, z + .03), (0, y - .06, z + .08), (x - r * .9, y - .03, z + .03)], kal * .8, m, b)


def tavus(p):
    acik = SEC['kuyruk'] == 'acik'; menu = SEC['menu']; a0 = radians(SEC['aci'])
    g, b, F, K2, G, BY, P = kuslu(p, '1f66d6', '7cc6f6', 'ffb52e', '19b0cc', 0)
    YE = [mal('12a383', .58), mal('24bf90', .58)]; IC = mal('129fc8', .58); SAP = mal('0b6f66', .6)
    AL = mal('f6c545', .32, m=.55); TK = mal('22bbe2', .42, k=.3); LC = mal('1c2f7a', .45, k=.3); W = mal('ffffff', .6)
    KR = mal('fff7e6', .55)

    def tuy(e, a, L, m, k=1.0, y=0.0, kayit=False, egri=.10):
        """Bir kuyruk tüyü: e düzleminde a açısına uzanır; ucu öne (kameraya) doğru hafifçe kıvrılır, ucunda 'göz' vardır."""
        dx, dz = cos(a), sin(a)
        nok = lambda t, oy=0.0: V((dx * L * t, y + oy, dz * L * t))
        boru([nok(.06), nok(.42, -.01), nok(.76, -egri * .5)], .036 * k, SAP, e, .02)
        kure(nok(.47), (L * .43, .055, .155 * k), m, e, (0, -a, 0))
        c = nok(.80, -egri)
        kure(c, (.41 * k, .07, .34 * k), m, e, (0, -a, 0))
        kure(c + V((0, -.035, 0)), (.315 * k, .06, .255 * k), AL, e, (0, -a, 0))
        if menu and kayit:
            o = kure(c + V((0, -.062, 0)), (.262 * k, .06, .212 * k), KR, e, (0, -a, 0)); GOZLER.append(o)
        else:
            o = kure(c + V((dx * .012, -.065, dz * .012)), (.222 * k, .06, .178 * k), TK, e, (0, -a, 0))
            kure(c + V((dx * .045, -.095, dz * .045)), (.120 * k, .06, .098 * k), LC, e, (0, -a, 0))
            kure(c + V((dx * .045 - .035 * k, -.150, dz * .045 + .030 * k)), (.028 * k, .012, .028 * k), W, e)
            if kayit: GOZLER.append(o)

    if acik:
        # yelpaze: gövdenin tam arkasında, kameraya dönük; içte kısa mavi sıra, dışta on iki uzun tüy (on iki ders)
        e = bos((-sin(a0) * .60, cos(a0) * .60, 1.34), (-.08, 0, a0), g)
        N = 12
        uz = lambda a: .55 * max(0, sin(a)) ** 3        # tepeye doğru tüyler uzar: gözler başın ve sorgucun üstünde kalır
        for i in range(N - 1):
            a = radians(-9 + 198 * (i + .5) / (N - 1)); tuy(e, a, 2.22 + uz(a) * .7, IC, .80, .06)
        for i in range(N):
            a = radians(189 - 198 * i / (N - 1)); tuy(e, a, 3.05 + uz(a), YE[i % 2], 1.06, 0, True)
    else:
        # kapalı kuyruk: arkadan yana doğru süzülen beş tüy; resim düzleminde, gözleri görünür
        # 'kisa': oyun karelerinde gövde tuvalin ortasında kalsın diye tüyler gövdenin arkasından başlar ve biraz kısadır
        kisa = SEC['kuyruk'] == 'kisa'; d = .55 if kisa else 0; ol = .9 if kisa else 1
        e = bos((-sin(a0) * .42 - cos(a0) * d, cos(a0) * .42 - sin(a0) * d, 1.08), (-.04, 0, a0), g)
        for i, (a, L) in enumerate(((-44, 1.95), (-35, 2.45), (-25, 2.75), (-15, 2.60), (-5, 2.20))):
            tuy(e, radians(a - (2 if kisa else 0)), L * ol, (IC if i % 2 else YE[i // 2 % 2]), .82, .05 * (i % 2), False, .04)
    # göğüs tüyleri: üç sıra küçük yay
    GT = mal('5fa9f0', .6)
    for z, xs in ((1.44, (-.2, 0, .2)), (1.25, (-.1, .1)), (1.06, (-.2, 0, .2))):
        for x in xs:
            boru([(x - .085, gogus_y(x - .085, z + .05) - .012, z + .05), (x, gogus_y(x, z - .035) - .02, z - .035), (x + .085, gogus_y(x + .085, z + .05) - .012, z + .05)], .026, GT, g)
    # sorguç: beş ince sap, uçlarında toplar (taç gibi)
    for i in range(5):
        x = (i - 2) * .15
        boru([(x * .6, .0, 1.50), (x * 1.3, .02, 1.84)], .026, LC, b); kure((x * 1.3, .02, 1.90), (.09, .09, .09), TK if i % 2 else AL, b)
    for s in (-1, 1): kure((s * .37, -.50, .88), (.34, .36, .37), W, b)
    ag = AG[0]; AG[0] = ag * .38
    gaga(b, mal('ffb52e', .4, k=.3), .13, .185, .60, mal('f29a1c', .4, k=.3), .12)
    AG[0] = ag
    KS = mal('143a96', .6); x, y, z, ol = .37, -.845, .90, 1.34
    for s in (-1, 1):
        if GOZ[0] == 'acik': goz(b, s, x, y, z, G, BY, ol)
        else:       # kapalı gözler: beyaz göz lekesinin üstünde kalın bir yay (mutluysa yukarı kavisli)
            q = 1 if GOZ[0] == 'mutlu' else -.6; w = .16 * ol
            boru([(s * x - w, y - .03, z - .06 * q), (s * x - w * .55, y - .05, z + .09 * q), (s * x + w * .55, y - .05, z + .09 * q), (s * x + w, y - .03, z - .06 * q)], .042, G, b)
        kure((s * .74, y + .10, z - .30), (.11, .05, .07), P, b, (0, 0, s * .75))
        boru([(s * (x - .15), y - .005, z + .30), (s * x, y, z + .365), (s * (x + .15), y + .05, z + .29)], .03, KS, b)
    if SEC['gozluk']: gozluk(b, altin(), .37, -.955, .90, .335, .036, .14)


K.tavus = tavus
CERCEVE = (532, 476, 4.9 * 532 / 364, 2.80)     # px, px, ortho, bakış yüksekliği: 74,3 px = 1 birim (kitaplıkla aynı ölçek)

if __name__ == '__main__':
    import hizli, kiyafet, nesne2
    hizli.takin(K, S, A_, B_, C_, kiyafet, nesne2, sys.modules['__main__'])
    os.makedirs('tavus', exist_ok=True)
    kat = int(os.environ.get('KAT', '1'))
    for z in sys.argv[2:]:
        ad, tarif = z.split('=')
        poz, *sec = tarif.split(',')
        p, ac = POZ[poz] if poz in POZ else kare.KR[int(poz[4:])]
        SEC.update(kuyruk='kisa' if 'kisa' in sec else 'kapali' if 'kapali' in sec else 'acik', gozluk='gozluk' in sec, menu='menu' in sec, aci=ac)
        for q in sec:
            if q.startswith('aci'): ac = float(q[3:]); SEC['aci'] = ac
            if q.startswith('ag'): p = dict(p, ag=float(q[2:]))
        GOZLER.clear()
        w, h, ort, hz = CERCEVE
        K.cek('tavus', '', f'tavus/{ad}.png', aci=ac, px=w * kat, py=h * kat, sm=int(sys.argv[1]), ort=ort, poz_=p, hz=hz)
        if SEC['menu']:
            bpy.context.view_layer.update(); sc = bpy.context.scene
            yer = []
            for o in GOZLER:
                v = world_to_camera_view(sc, sc.camera, o.matrix_world.translation)
                yer.append([round(v.x * w * kat, 1), round((1 - v.y) * h * kat, 1)])
            json.dump({'w': w * kat, 'h': h * kat, 'goz': yer}, open(f'tavus/{ad}.json', 'w'))
