# -*- coding: utf-8 -*-
"""Yalnızca arayüz cümlelerinin sesini günceller (ses/p/ui.mp3 ve ses/i/ui.json); öbür paketlere dokunmaz.
Kullanım: python3 tools/ses_ui.py ses_liste.json [onbellek_klasoru]
app.js içindeki sabit cümleler (sayUI("..."), ui("...") ve oyun tanıtımları) değişince çalıştırılır:
  node tools/ses_topla.js /tmp/ses_liste.json && python3 tools/ses_ui.py /tmp/ses_liste.json
Paketteki mevcut sesler olduğu gibi korunur; yalnızca yeni cümleler Piper ile seslendirilir (tools/ses_uret.py ile aynı ayarlar).
Soru ve kart metinleri değiştiyse bütün paketler için ses_uret.py ve ses_paket.py kullanılır.
Arayüz cümleleri yeni seste (C sesi) de bulunmalıdır: node tools/ses_topla.js liste_c.json --c, ardından tools/ses_c.py."""
import json, os, sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = json.load(open(sys.argv[1], encoding="utf-8"))
CACHE = sys.argv[2] if len(sys.argv) > 2 else "/tmp/ses_ui_onbellek"
item = {x["k"]: x for x in L["items"]}
keys = sorted(L["packs"]["ui"])
os.makedirs(os.path.join(CACHE, "tr"), exist_ok=True)

# 1) Paketteki mevcut sesleri önbelleğe çıkar
ix = os.path.join(KOK, "ses", "i", "ui.json")
eski = 0
if os.path.exists(ix):
    j = json.load(open(ix, encoding="utf-8"))
    ks = j["k"].split(" ") if j["k"] else []
    for i, k in enumerate(ks):
        f = os.path.join(CACHE, "tr", k + ".mp3")
        if k in item and not os.path.exists(f):
            with open(os.path.join(KOK, "ses", "p", j["p"][j["d"][3 * i]] + ".mp3"), "rb") as r:
                r.seek(j["d"][3 * i + 1]); b = r.read(j["d"][3 * i + 2])
            open(f, "wb").write(b); eski += 1

# 2) Eksik cümleleri seslendir
eksik = [item[k] for k in keys if not os.path.exists(os.path.join(CACHE, "tr", k + ".mp3"))]
if eksik:
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import ses_uret
    from okunus import okunus
    for x in eksik:
        sp = okunus(x["t"], "tr")
        pcm = ses_uret.render(sp, "tr")
        if pcm is None or len(pcm) < ses_uret.SR * 0.1:
            raise SystemExit("seslendirilemedi: " + x["t"])
        open(os.path.join(CACHE, "tr", x["k"] + ".mp3"), "wb").write(ses_uret.mp3(pcm))
        print(f"  + {len(pcm) / ses_uret.SR:4.1f} sn  {x['t']}   [{sp}]", flush=True)

# 3) Paketi ve dizini yaz
d, off = [], 0
with open(os.path.join(KOK, "ses", "p", "ui.mp3"), "wb") as w:
    for k in keys:
        b = open(os.path.join(CACHE, "tr", k + ".mp3"), "rb").read()
        w.write(b); d += [0, off, len(b)]; off += len(b)
json.dump({"p": ["ui"], "k": " ".join(keys), "d": d}, open(ix, "w", encoding="utf-8"), separators=(",", ":"))
print(f"arayüz cümlesi {len(keys)}: korunan {len(keys) - len(eksik)}, yeni seslendirilen {len(eksik)}, paket {off / 1024:.0f} KB")
