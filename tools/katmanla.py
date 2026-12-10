# -*- coding: utf-8 -*-
"""Ana sayfa çizimini (kaynak/ana_sayfa_cizim.png, Gemini ile üretildi) nesne nesne saydam katmanlara ayırır.
Her nesne (ibibik ve kitaplar, tablet, saksı, abaküs, küre, küp, silindir, yapboz, cetvel, kalem, yıldız, küçük parıltılar)
ayrı bir WebP olur; zemin elipsi sayfada CSS ile çizilir. Sonuç assets.js içine yazılır:
  ART.k_<ad>  katman görselleri,  ART.logo  ibibik başından kırpılmış logo,
  SAHNE       çizim alanı ölçüsü, zemin elipsi ve katmanların konumu ile derinliği.
Kullanım: python3 tools/katmanla.py"""
import base64, io, json, os, re
import cv2
import numpy as np
from PIL import Image

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(KOK, "kaynak", "ana_sayfa_cizim.png")
im = cv2.imread(SRC, cv2.IMREAD_UNCHANGED)[:, :, :3]
H, W = im.shape[:2]
C = im.astype(np.float32)
B = np.array([0xF8, 0xF5, 0xEA], np.float32)  # gökyüzü #EAF5F8 (BGR)
E = np.array([0xE8, 0xE1, 0xCE], np.float32)  # zemin elipsi #CEE1E8 (BGR)

# 1. Ön plan: gökyüzünden ayrılan pikseller; gökyüzü-zemin karışımı (elipsin kenarı dahil) zemin sayılır
d = np.abs(C - B).sum(axis=2)
v = E - B
t = np.clip(((C - B) @ v) / (v @ v), 0, 1)
dl = np.sqrt(((C - (B + t[..., None] * v)) ** 2).sum(axis=2))
yy = np.arange(H)[:, None].repeat(W, 1)
ground = (dl < 9) & (yy > 465) & (t > 0.08)
obj = ((d > 18) & ~ground).astype(np.uint8)
k3 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
obj = cv2.morphologyEx(cv2.morphologyEx(obj, cv2.MORPH_OPEN, k3), cv2.MORPH_CLOSE, k3)
cnts, _ = cv2.findContours(obj, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
filled = np.zeros_like(obj)
cv2.drawContours(filled, cnts, -1, 1, thickness=cv2.FILLED)
n, lab, st, cen = cv2.connectedComponentsWithStats(filled, 8)

# 2. Nesneler: her ad, merkezi en yakın bileşeni alır. Derinlik (px): büyük sayı öne, ekrana yakın.
#    Süzülen nesneler havada durur; zemindekiler (kitap, tablet, saksı) yalnızca kayar.
ADLAR = [  # ad, yaklaşık merkez, derinlik, süzülür mü
    ("kitap", (912, 390), 20, 0), ("tablet", (1196, 415), 14, 0), ("bitki", (1364, 464), 24, 0),
    ("yildiz", (1063, 305), 70, 1), ("abakus", (1097, 137), 80, 1), ("kure", (1338, 183), 95, 1), ("cetvel", (1222, 203), 100, 1),
    ("yapboz", (1375, 311), 115, 1), ("kalem", (1224, 143), 120, 1), ("kup", (809, 206), 130, 1), ("silindir", (758, 302), 145, 1)]
grup, used = {}, set()
for ad, (ax, ay), z, f in ADLAR:
    i = min((i for i in range(1, n) if i not in used), key=lambda i: (cen[i][0] - ax) ** 2 + (cen[i][1] - ay) ** 2)
    used.add(i); grup[ad] = ([i], z, f)
grup["parilti"] = ([i for i in range(1, n) if i not in used], 55, 0)  # küçük yıldızlar ve noktalar tek katman

# 3. Zemin elipsi: yalnızca gökyüzüne bakan kenarından uydurulur (nesnelerin arkası görünmez)
core = (np.abs(C - E).sum(axis=2) < 18) & (yy > 455)
core = cv2.morphologyEx(core.astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
m2, l2, s2, _ = cv2.connectedComponentsWithStats(core, 8)
big = np.isin(l2, [i for i in range(1, m2) if s2[i][4] > 200]).astype(np.uint8)
objd = cv2.dilate((lab > 0).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
gc, _ = cv2.findContours(big, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
pts = np.vstack([c.reshape(-1, 2) for c in gc])
pts = pts[objd[pts[:, 1], pts[:, 0]] == 0].astype(np.float32)
(ecx, ecy), (ea, eb), eang = cv2.fitEllipse(pts)
erx, ery = (eb / 2, ea / 2) if abs(eang - 90) < 45 else (ea / 2, eb / 2)
inside = np.zeros((H, W), np.uint8)
cv2.ellipse(inside, (int(round(ecx)), int(round(ecy))), (int(erx) + 3, int(ery) + 3), 0, 0, 360, 1, -1)


def c2a(Cp, Bp):
    """Renkten saydamlığa: pikseli arka plan ile bir ön rengin karışımı sayıp en küçük alfayı bulur."""
    lo = np.where(Cp < Bp, (Bp - Cp) / np.maximum(Bp, 1), 0)
    hi = np.where(Cp > Bp, (Cp - Bp) / np.maximum(255 - Bp, 1), 0)
    return np.clip(np.maximum(lo, hi).max(axis=-1), 0, 1)


def webp_url(img, q=88):
    b = io.BytesIO(); img.save(b, "WEBP", quality=q, method=6, alpha_quality=100)
    return "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()


k5 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
bgimg = np.where(inside[..., None] > 0, E, B)  # zemin üstündeki kenarlarda arka plan zemin rengidir
art, katman = {}, []
for ad, (ids, z, f) in grup.items():
    M = np.isin(lab, ids).astype(np.uint8)
    inner = cv2.erode(M, k3)
    ring = (cv2.dilate(M, k5) > 0) & (inner == 0)
    a = np.zeros((H, W), np.float32); a[inner > 0] = 1
    a[ring] = c2a(C[ring], bgimg[ring])
    F = C.copy()
    rr = ring & (a > 0.02)
    F[rr] = np.clip(bgimg[rr] + (C[rr] - bgimg[rr]) / a[rr][:, None], 0, 255)
    ys, xs = np.where(a > 0.01)
    x0, x1, y0, y1 = max(xs.min() - 2, 0), min(xs.max() + 3, W), max(ys.min() - 2, 0), min(ys.max() + 3, H)
    rgba = np.dstack([F[..., ::-1], a * 255]).round().clip(0, 255).astype(np.uint8)[y0:y1, x0:x1]
    art["k_" + ad] = webp_url(Image.fromarray(rgba, "RGBA"))
    katman.append([ad, int(x0), int(y0), int(x1 - x0), int(y1 - y0), z, f])
    print(f"{ad:9s} {x1 - x0:4d}x{y1 - y0:<4d} derinlik {z:3d}  {len(art['k_' + ad]) // 1024} KB")

# arkadan öne: önce parıltılar ve zemindekiler, sonra derinliğe göre havadakiler
katman.sort(key=lambda k: (k[6], k[5]))
logo = Image.fromarray(im[100:300, 870:1070, ::-1]).resize((128, 128), Image.LANCZOS)
art["logo"] = webp_url(logo, 90)
sahne = {"w": W, "h": H, "zemin": {"x": round(ecx - erx, 1), "y": round(ecy - ery, 1), "w": round(2 * erx, 1), "h": round(2 * ery, 1), "renk": "#CDE0E7"},
         "katman": katman}

path = os.path.join(KOK, "assets.js")
s = open(path, encoding="utf-8").read()
m = re.match(r"\s*const ART = (\{.*?\});\s*(?:const SAHNE = .*?;\s*)?$", s, re.S)
d0 = json.loads(m.group(1))
d0.pop("hero", None)
d0 = {k: v for k, v in d0.items() if not k.startswith("k_")}
d0.update(art)
open(path, "w", encoding="utf-8").write("const ART = " + json.dumps(d0, ensure_ascii=False) + ";\nconst SAHNE = " + json.dumps(sahne, ensure_ascii=False) + ";\n")
print("zemin", sahne["zemin"])
print("assets.js", os.path.getsize(path) // 1024, "KB")
