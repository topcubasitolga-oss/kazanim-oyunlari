# -*- coding: utf-8 -*-
"""Oyunlarda geçen emojileri 3B çizimlerle değiştirmek için görsel seti üretir.
Kaynak: Microsoft Fluent Emoji 3D (MIT) — github.com/microsoft/fluentui-emoji; bayraklar: Twemoji (CC BY 4.0).
Aile ve arkadaş emojileri Fluent'te olmadığı için kişi çizimlerinden birleştirilir.
Kullanım: python3 tools/gorsel_yap.py FLUENT_KLASORU TWEMOJI_KLASORU
Çıktı: img/e/<kod>.webp ve emoji.js (kullanılabilir emoji listesi)."""
import glob, io, json, os, re, subprocess, sys
import regex
from PIL import Image

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FLU, TWE = sys.argv[1], sys.argv[2]
OUT = os.path.join(KOK, "img", "e")
BOY = 192
os.makedirs(OUT, exist_ok=True)

files = [os.path.join(KOK, f) for f in ["app.js", "kayit.js", "data.js", "data-mat.js", "data-extra.js"]] + sorted(glob.glob(os.path.join(KOK, "icerik", "*.js")))
EP = regex.compile(r"\p{Extended_Pictographic}|\p{Regional_Indicator}|⃣")
emo = set()
for f in files:
    for g in regex.findall(r"\X", open(f, encoding="utf-8").read()):
        if EP.search(g):
            emo.add(g)


def kod(g):
    return "-".join(f"{ord(c):x}" for c in g if ord(c) != 0xFE0F)


meta = {}
for p in glob.glob(os.path.join(FLU, "assets", "*", "metadata.json")):
    m = json.load(open(p, encoding="utf-8"))
    d = os.path.dirname(p)
    k = "-".join(f"{int(x, 16):x}" for x in m["unicode"].split() if x.lower() != "fe0f")
    pngs = glob.glob(os.path.join(d, "Default", "3D", "*.png")) + glob.glob(os.path.join(d, "3D", "*.png"))
    if pngs:
        meta[k] = pngs[0]


def kaydet(im, k):
    if os.path.exists(os.path.join(OUT, k + ".webp")) and not os.environ.get("YENIDEN"):
        return
    im = im.convert("RGBA")
    bb = im.getbbox()
    if bb:  # şeffaf kenarları kırpıp kareye ortala, küçük bir pay bırak
        im = im.crop(bb)
        s = int(max(im.size) * 1.06)
        c = Image.new("RGBA", (s, s), (0, 0, 0, 0))
        c.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
        im = c
    im = im.resize((BOY, BOY), Image.LANCZOS)
    im.save(os.path.join(OUT, k + ".webp"), "WEBP", quality=80, method=6)


def kisi(k):
    return Image.open(meta[k]).convert("RGBA")


def birlesik(parcalar):
    """parcalar: [(kod, x, y, ölçek)] 0-1 arası konum; büyükler arkada, küçükler önde."""
    W = 512
    c = Image.new("RGBA", (W, W), (0, 0, 0, 0))
    for k, x, y, s in parcalar:
        im = kisi(k)
        im = im.resize((int(W * s), int(W * s)), Image.LANCZOS)
        c.alpha_composite(im, (int(x * W - im.width / 2), int(y * W - im.height / 2)))
    return c


yok, var = [], []
for g in sorted(emo):
    k = kod(g)
    if k in meta:
        kaydet(Image.open(meta[k]), k); var.append(k)
    elif k.startswith("1f1"):
        svg = os.path.join(TWE, "assets", "svg", k + ".svg")
        if os.path.exists(svg):
            png = subprocess.run(["rsvg-convert", "-w", "512", "-h", "512", svg], capture_output=True, check=True).stdout
            kaydet(Image.open(io.BytesIO(png)), k); var.append(k)
        else:
            yok.append(g)
    else:
        yok.append(g)

# Fluent'te olmayan topluluk emojileri
ozel = {
    "1f468-200d-1f469-200d-1f467": [("1f468", .30, .44, .62), ("1f469", .70, .44, .62), ("1f467", .50, .70, .50)],
    "1f468-200d-1f469-200d-1f467-200d-1f466": [("1f468", .28, .40, .56), ("1f469", .72, .40, .56), ("1f467", .32, .72, .44), ("1f466", .68, .72, .44)],
    "1f46a": [("1f468", .30, .44, .62), ("1f469", .70, .44, .62), ("1f466", .50, .70, .50)],
    "1f46b": [("1f467", .30, .52, .64), ("1f466", .70, .52, .64)],
}
for k, parca in ozel.items():
    if any(kod(g) == k for g in emo):
        kaydet(birlesik(parca), k); var.append(k)
        yok = [g for g in yok if kod(g) != k]

var = sorted(set(var))
with open(os.path.join(KOK, "emoji.js"), "w", encoding="utf-8") as f:
    f.write("/* Oyunlarda emoji yerine gösterilen 3B çizimler (img/e/<kod>.webp).\n"
            "   Microsoft Fluent Emoji 3D (MIT lisansı), bayraklar Twemoji (CC BY 4.0). Bu dosya tools/gorsel_yap.py ile üretilir. */\n")
    f.write('const EMO = new Set("' + " ".join(var) + '".split(" "));\n')
try:
    import shutil
    shutil.copy(os.path.join(FLU, "LICENSE"), os.path.join(OUT, "LICENSE-fluentui-emoji.txt"))
except Exception as e:
    print("lisans kopyalanamadı", e)
open(os.path.join(OUT, "KAYNAK.txt"), "w", encoding="utf-8").write(
    "3B emoji çizimleri: Microsoft Fluent Emoji (https://github.com/microsoft/fluentui-emoji), MIT lisansı (LICENSE-fluentui-emoji.txt).\n"
    "Bayraklar: Twemoji (https://github.com/jdecked/twemoji), CC BY 4.0, © Twitter, Inc ve diğer katkıcılar.\n"
    "Aile ve arkadaş görselleri Fluent kişi çizimlerinden birleştirildi.\n")
tot = sum(os.path.getsize(os.path.join(OUT, k + ".webp")) for k in var)
print("görsel", len(var), "toplam", round(tot / 1e6, 2), "MB", "eksik:", " ".join(yok))
