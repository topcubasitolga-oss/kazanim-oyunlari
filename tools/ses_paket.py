# -*- coding: utf-8 -*-
"""Önbellekteki tek tek MP3'leri paketlere dizer ve her tema için dizin yazar.
Kullanım: python3 tools/ses_paket.py ses_liste.json onbellek_klasoru
Çıktı: ses/p/<paket>.mp3 (sesler art arda), ses/i/<tema>.json ({p: paketler, k: "anahtarlar", d: [paket sırası, bayt başı, uzunluk, ...]}).
Bir temaya özgü ses o temanın paketine; aynı dersin birkaç temasında geçen ses "<ders>-ortak", dersler arası ortak ses "ortak" paketine girer.
Tarayıcı sesi HTTP Range isteğiyle yalnızca gereken bayt aralığını indirerek alır."""
import json, os, sys, collections

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = json.load(open(sys.argv[1], encoding="utf-8"))
CACHE = sys.argv[2]
OUT = os.path.join(KOK, "ses")
item = {x["k"]: x for x in L["items"]}
areas = collections.defaultdict(set)
for pk, ks in L["packs"].items():
    for k in ks:
        areas[k].add(pk)


def depo(k):
    a = areas[k]
    if "ui" in a:
        return "ui"
    if len(a) == 1:
        return next(iter(a))
    dersler = {x.split("-")[0] for x in a}
    return (next(iter(dersler)) + "-ortak") if len(dersler) == 1 else "ortak"


yer = {}
grup = collections.defaultdict(list)
eksik = bos = 0
for k in sorted(item):
    x = item[k]
    f = os.path.join(CACHE, x["l"], k + ".mp3")
    if not os.path.exists(f):
        if os.path.exists(f + ".bos"):
            bos += 1
        else:
            eksik += 1
        continue
    grup[depo(k)].append((k, f))

# Eski paketler ve dizinler silinir. Yeni sesin dosyaları (c-*.mp3, c.json) bu aracın değildir (tools/ses_c.py yazar),
# yeni sesle okunan derslerin eski Piper paketleri de (liste onları içermez) yedek olarak yerinde kalır: ikisine de dokunulmaz.
for d in ("p", "i"):
    kl = os.path.join(OUT, d)
    os.makedirs(kl, exist_ok=True)
    for f in os.listdir(kl):
        if f.startswith("c-") or f == "c.json":
            continue
        os.remove(os.path.join(kl, f))
# Büyük paketler 3 MB'lık parçalara bölünür: sunucu Range desteklemezse yalnızca gereken parça indirilir.
PARCA = 3_000_000
boy = {}
for pk, lst in grup.items():
    n, off, w = 1, 0, None
    for k, f in lst:
        b = open(f, "rb").read()
        if w is None or (off and off + len(b) > PARCA):
            if w:
                w.close(); boy[ad] = off; n += 1
            ad = pk if n == 1 else f"{pk}.{n}"
            w = open(os.path.join(OUT, "p", ad + ".mp3"), "wb"); off = 0
        w.write(b)
        yer[k] = (ad, off, len(b))
        off += len(b)
    w.close(); boy[ad] = off

for area, ks in L["packs"].items():
    ks = sorted(k for k in ks if k in yer)
    ps = sorted({yer[k][0] for k in ks})
    pi = {p: i for i, p in enumerate(ps)}
    d = []
    for k in ks:
        p, o, n = yer[k]
        d += [pi[p], o, n]
    with open(os.path.join(OUT, "i", area + ".json"), "w", encoding="utf-8") as w:
        json.dump({"p": ps, "k": " ".join(ks), "d": d}, w, separators=(",", ":"))

top = sum(boy.values())
buyuk = sorted(boy.items(), key=lambda x: -x[1])[:6]
print(f"paket {len(boy)}, dizin {len(L['packs'])}, ses {len(yer)}, toplam {top/1e6:.1f} MB, eksik {eksik}, boş {bos}")
print("en büyük paketler:", ", ".join(f"{p} {b/1e6:.1f} MB" for p, b in buyuk))
