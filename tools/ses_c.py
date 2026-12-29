# -*- coding: utf-8 -*-
"""Yeni sesin (C sesi) paketlerini üretir: ses/p/c-*.mp3 ve ses/i/c.json. Öbür paketlere dokunmaz.
Yeni sesle okunan dersler ses.js içindeki SES_C listesindedir; denenen çıktılar (icerik/deneme.js) da bu listeye girer.
Kullanım:
  node tools/ses_topla.js /tmp/ses_c.json --c
  CSESI_MODEL=<model klasörü> python3 tools/ses_c.py /tmp/ses_c.json [önbellek klasörü] [--parca i/n] [--paketleme]
  --parca i/n   listenin yalnızca bu parçasını seslendirir, paket yazmaz (iki işlemi yan yana koşturmak için)
  --paketleme   seslendirmeden yalnızca paketleri ve dizini yazar (eksik ses varsa durur)
  CSESI_IPLIK   modelin iş parçacığı sayısı (varsayılan 2). İki çekirdekte en hızlısı: CSESI_IPLIK=1 ile
                --parca 0/2 ve --parca 1/2 işlemlerini yan yana koşturmak, sonra --paketleme (tek işleme göre 1,4 kat).

Ses: Supertonic 3 (Supertone), hazır erkek sesi M3 (sid 7), 12 adım, dil "tr", hız 0.9 (çocuk dinleyici için).
Model: sherpa-onnx-supertonic-3-tts-int8-2026-05-11 (k2-fsa/sherpa-onnx "tts-models" sürümü; model OpenRAIL-M lisanslı).
Kurulum: pip install "sherpa-onnx==1.13.8" lameenc numpy

Metin önce tools/okunus.py ile okunuşa çevrilir (sayılar, saatler, birimler). Çok satırlı metinlerde (bağlam metni,
çizelge) her satır ayrı cümle sayılır. Cümleler tek tek seslendirilir, aralarına 0,45 sn duraklama konur.
Paketler sitedeki öbür paketlerle aynı biçimdedir (art arda MP3'ler + bayt dizini); yalnızca ses niteliği yüksektir:
44,1 kHz tek kanal, 64 kb/sn. Tek dizin (c.json) bütün paketleri gösterir; birden çok pakette geçen ses yalnızca
ilk pakete yazılır. İstemci yeni sesli derslerde önce bu dizine bakar (app.js: SES.katman)."""
import json, os, re, sys, time
import numpy as np
import lameenc

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from okunus import okunus

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIZIN = "c"
HIZ = float(os.environ.get("CSESI_HIZ", "0.9"))
SID, ADIM, DIL = 7, 12, "tr"
ARA = 0.45          # cümleler arası duraklama (sn)
BIT = 64            # kb/sn
_tts = None


def yukle():
    global _tts
    if _tts is None:
        import sherpa_onnx as so
        d = os.environ.get("CSESI_MODEL", "").rstrip("/") + "/"
        if not os.path.exists(d + "voice.bin"):
            raise SystemExit("CSESI_MODEL model klasörünü göstermeli (voice.bin bulunamadı): " + d)
        m = so.OfflineTtsSupertonicModelConfig(
            duration_predictor=d + "duration_predictor.int8.onnx", text_encoder=d + "text_encoder.int8.onnx",
            vector_estimator=d + "vector_estimator.int8.onnx", vocoder=d + "vocoder.int8.onnx",
            tts_json=d + "tts.json", unicode_indexer=d + "unicode_indexer.bin", voice_style=d + "voice.bin")
        n = int(os.environ.get("CSESI_IPLIK", "2"))
        _tts = (so, so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=n))))
    return _tts


def ham(metin):
    """Tek cümleyi seslendirir: (float32 örnekler, örnekleme hızı)."""
    so, tts = yukle()
    g = so.GenerationConfig()
    g.sid = SID; g.num_steps = ADIM; g.speed = HIZ; g.extra = {"lang": DIL}
    a = tts.generate(metin, g)
    return np.asarray(a.samples, dtype=np.float32), a.sample_rate


SON = ".!?:;,…"


def konusma(x):
    """Listedeki öğeden okunacak metni kurar. Çok satırlı metinde her satır cümle olur."""
    if x.get("r"):
        satirlar = [s.strip() for s in x["r"].split("\n") if s.strip()]
        # Satır tırnakla bitiyorsa noktalamaya tırnağın içinden bakılır ("... buyurun." satırına ikinci nokta eklenmez).
        t = " ".join(s if s.rstrip("\"”’')»")[-1:] in SON else s + "." for s in satirlar)
    else:
        t = x["t"]
    # Ayraç cümle sonundaysa okunuş ",." bırakır ("sırala (ilkbahardan başla)."); virgül atılır.
    return re.sub(r",\s*([.!?])", r"\1", okunus(t, DIL))


def cumleler(t):
    p = [s.strip() for s in re.split(r"(?<=[.!?…])\s+", t) if s.strip()]
    return p or [t]


def kirp(x, sr):
    """Baştaki ve sondaki sessizliği atar."""
    win = max(1, int(0.010 * sr))
    env = np.convolve(np.abs(x), np.ones(win) / win, mode="same")
    idx = np.where(env > 0.006)[0]
    if not len(idx):
        return x[:0]
    return x[max(0, idx[0] - int(0.03 * sr)):min(len(x), idx[-1] + int(0.07 * sr))]


def uret(t):
    """Metni cümle cümle seslendirir, düzeyi eşitler. Dönüş: (int16 örnekler, hız, cümle sayısı)."""
    parca, sr = [], 44100
    cs = cumleler(t)
    for c in cs:
        y, sr = ham(c)
        y = kirp(y, sr)
        if len(y) < sr * 0.08:
            continue
        if parca:
            parca.append(np.zeros(int(ARA * sr), np.float32))
        parca.append(y)
    if not parca:
        return None, sr, len(cs)
    x = np.concatenate(parca)
    # Düzey: konuşulan bölümün RMS'i yaklaşık -19 dBFS, tepe en çok -1 dBFS (öbür paketlerle aynı hedef).
    win = max(1, int(0.010 * sr))
    env = np.convolve(np.abs(x), np.ones(win) / win, mode="same")
    v = x[env > 0.01]
    rms = float(np.sqrt(np.mean(v ** 2))) if len(v) else 1.0
    x = x * min(0.1114 / max(rms, 1e-4), 0.885 / max(float(np.max(np.abs(x))), 1e-4))
    f = int(0.012 * sr)
    if len(x) > 2 * f:
        x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    x = np.concatenate([np.zeros(int(0.05 * sr), np.float32), x, np.zeros(int(0.09 * sr), np.float32)])
    return np.clip(x * 32767.0, -32767, 32767).astype(np.int16), sr, len(cs)


def mp3(pcm, sr):
    enc = lameenc.Encoder()
    enc.set_bit_rate(BIT); enc.set_in_sample_rate(sr); enc.set_channels(1); enc.set_quality(2)
    return bytes(enc.encode(pcm.tobytes()) + enc.flush())


def main():
    arg = [a for a in sys.argv[1:] if not a.startswith("--")]
    L = json.load(open(arg[0], encoding="utf-8"))
    cache = arg[1] if len(arg) > 1 else "/tmp/ses_c_onbellek"
    os.makedirs(cache, exist_ok=True)
    parca = next((sys.argv[k + 1] for k, a in enumerate(sys.argv) if a == "--parca"), "")
    paketleme = "--paketleme" in sys.argv
    item = {x["k"]: x for x in L["items"]}
    paketler = sorted(L["packs"])
    keys = sorted({k for p in paketler for k in L["packs"][p]})
    yap = keys
    if parca:
        pi, pn = map(int, parca.split("/")); yap = keys[pi::pn]
    t0 = time.time(); yeni = 0; sure = 0.0
    if not paketleme:
        log = open(os.path.join(cache, "okunus%s.tsv" % (parca.split("/")[0] if parca else "")), "a", encoding="utf-8")
        for i, k in enumerate(yap, 1):
            f = os.path.join(cache, k + ".mp3")
            if os.path.exists(f):
                continue
            x = item[k]
            sp = konusma(x)
            pcm, sr, nc = uret(sp)
            if pcm is None or len(pcm) < sr * 0.15:
                raise SystemExit("seslendirilemedi: " + x["t"])
            b = mp3(pcm, sr)
            with open(f + ".tmp" + parca.replace("/", "_"), "wb") as w:
                w.write(b)
            os.replace(f + ".tmp" + parca.replace("/", "_"), f)
            d = len(pcm) / sr; sure += d; yeni += 1
            log.write(f"{k}\t{d:.2f}\t{nc}\t{len(sp)}\t{x['t']!r}\t{sp}\n"); log.flush()
            if yeni % 50 == 0:
                print(f"  {i}/{len(yap)}  {time.time() - t0:.0f} sn  ses {sure:.0f} sn", flush=True)
        print(f"seslendirme: {len(yap)} metinden yeni {yeni} ({sure:.0f} sn ses, {time.time() - t0:.0f} sn işlem), hız {HIZ}", flush=True)
        if parca:
            return
    eksik = [k for k in keys if not os.path.exists(os.path.join(cache, k + ".mp3"))]
    if eksik:
        raise SystemExit(f"paket yazılmadı: {len(eksik)} ses eksik (ör. {item[eksik[0]]['t'][:40]!r})")
    # Paketler ve tek dizin: her ses, geçtiği ilk pakete yazılır.
    pdir = os.path.join(KOK, "ses", "p"); os.makedirs(pdir, exist_ok=True)
    # Listede kalmayan eski paketler silinir; deneme döneminin dosyaları (deneme*.mp3, deneme.json) da.
    for f in os.listdir(pdir):
        if (f.startswith(DIZIN + "-") and f[:-4] not in paketler) or f == "deneme.mp3" or f.startswith("deneme-"):
            os.remove(os.path.join(pdir, f))
    eski = os.path.join(KOK, "ses", "i", "deneme.json")
    if os.path.exists(eski):
        os.remove(eski)
    yer, toplam = {}, 0
    for pi, p in enumerate(paketler):
        off = 0
        with open(os.path.join(pdir, p + ".mp3"), "wb") as w:
            for k in sorted(L["packs"][p]):
                if k in yer:
                    continue
                b = open(os.path.join(cache, k + ".mp3"), "rb").read()
                w.write(b); yer[k] = (pi, off, len(b)); off += len(b)
        toplam += off
        print(f"  {p}: {off / 1024:.0f} KB")
    d = [v for k in keys for v in yer[k]]
    json.dump({"p": paketler, "k": " ".join(keys), "d": d}, open(os.path.join(KOK, "ses", "i", DIZIN + ".json"), "w", encoding="utf-8"), separators=(",", ":"))
    print(f"yeni ses paketleri: {len(paketler)} paket, {len(keys)} ses, toplam {toplam / 1024:.0f} KB")


if __name__ == "__main__":
    main()
