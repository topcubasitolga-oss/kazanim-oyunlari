# Kullanım: python3 tavus_sprite.py [tavus klasörü]
# Tavus karelerini sitedeki karakter tuvaline (202x300) indirir: diğer karakterlerle aynı ölçek (51,7 px/birim), ayaklar aynı çizgide.
import sys
from PIL import Image
import numpy as np
T = (sys.argv[1].rstrip('/') + '/') if len(sys.argv) > 1 else 'tavus/'      # ko_tavus.py çıktılarının klasörü
S = 51.70 / 74.29          # KAT=1 karesinden site ölçeğine
def bb(im):
    a = np.array(im)[:, :, 3]; ys, xs = np.where(a > 20); return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1
def hazirla(kaynak, W=202, H=300, ayak=289, ref=None, orta=None, kay=0):
    im = Image.open(T + kaynak).convert('RGBA'); kat = im.size[0] / 532; s = S / kat
    k = im.resize((round(im.size[0] * s), round(im.size[1] * s)), Image.LANCZOS)
    b = bb(k)
    if ref is None: ref = b            # yatay ortalama ve ayak çizgisi bu kutuya göre
    ox = round(W / 2 - (ref[0] + ref[2]) / 2) if orta is None else round(orta - k.size[0] / 2)
    ox += kay
    oy = ayak - ref[3]
    t = Image.new('RGBA', (W, H), (0, 0, 0, 0)); t.alpha_composite(k, (ox, oy)) if ox >= 0 and oy >= 0 else t.paste(k, (ox, oy), k)
    return t, b
if __name__ == '__main__':
    # Oyun kareleri derli toplu kuyrukla çizilir: python ko_tavus.py 64 dur_s=dur,kisa sevinc_s=sevinc,kisa   (KAT=2)
    # Gövde tuvalin ortasında durur (öbür karakterler gibi), kahraman kadrodan %6 iri çizilir.
    S *= 1.06
    d, bd = hazirla('dur_s.png', orta=101); z, bz = hazirla('sevinc_s.png', ref=bd, orta=101)
    d.save('tavus.webp', quality=90, method=6); z.save('tavus_z.webp', quality=90, method=6); print(bb(d), bb(z))
