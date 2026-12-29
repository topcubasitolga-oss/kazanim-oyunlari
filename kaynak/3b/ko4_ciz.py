# Rozetleri çizer:  python ko4_ciz.py <rozet[,rozet...] | hepsi> onizleme | orta | son [genişlik]
# onizleme: cikti/<rozet>_on.png (240 px, 6 örnek);  orta: 480 px, 12 örnek;  son: cikti/<rozet>.png ve .webp (40 örnek; site için genişlik 384)
# Rozetler ko4.py içindedir; saydam zeminli çizilir, renk ve karşıtlık son adımda hafifçe artırılır.
import sys, os, json, time
B = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, B)
import bpy
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
import ko4 as ko, sahne as S

adlar, kip = (ko.ROZETLER if sys.argv[1] == 'hepsi' else sys.argv[1].split(',')), sys.argv[2]
gen = int(sys.argv[3]) if len(sys.argv) > 3 else 384
os.makedirs('cikti', exist_ok=True)


def bitir_saydam(g, c, doy=1.04):
    import cv2, numpy as np
    a = cv2.imread(g, cv2.IMREAD_UNCHANGED).astype(np.float32) / 255
    rgb, al = a[..., :3], a[..., 3:]
    y = rgb @ np.float32([.114, .587, .299]); rgb = y[..., None] + (rgb - y[..., None]) * doy; rgb = np.clip(rgb, 0, 1); rgb = rgb + (rgb * rgb * (3 - 2 * rgb) - rgb) * .18
    out = np.clip(np.dstack([rgb, al]) * 255, 0, 255).astype(np.uint8)
    cv2.imwrite(g, out); cv2.imwrite(c, out, [cv2.IMWRITE_WEBP_QUALITY, 88])


for ad in adlar:
    t0 = time.time()
    w, sm, ek = (240, 6, "_on") if kip == "onizleme" else (480, 12, "_orta") if kip == "orta" else (gen, 40, "")
    oran = getattr(ko, 'ORANLAR', {}).get(ad, ko.ORAN)
    yol = f'cikti/{ad}{ek}.png'
    ko.NOKTA.clear()
    S.yeni(); getattr(ko, ad)()
    sc = bpy.context.scene
    if ad in ko.SAYDAM:
        sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'
    S.cek(yol, px=(w, w * oran[1] // oran[0]), sm=sm, **ko.AY.get(ad, {}))
    if ko.NOKTA:
        sc = bpy.context.scene
        P = {k: [round(v, 4) for v in (lambda q: (q.x, 1 - q.y, q.z))(world_to_camera_view(sc, sc.camera, Vector(p)))] for k, p in ko.NOKTA.items()}
        json.dump(P, open(f'cikti/{ad}.json', 'w'), indent=0)
    if kip == 'son':
        if ad in ko.SAYDAM: bitir_saydam(yol, f'cikti/{ad}.webp')
        else: S.bitir(yol, f'cikti/{ad}.webp'); S.bitir(yol, yol)
    print('yazıldı', yol, round(time.time() - t0, 1), 'sn', flush=True)
