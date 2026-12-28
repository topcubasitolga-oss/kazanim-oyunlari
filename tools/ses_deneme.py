# -*- coding: utf-8 -*-
"""Deneme paketini yeni sesle üretir: ses/p/deneme.mp3 ve ses/i/deneme.json. Öbür paketlere dokunmaz.
Kullanım:
  node tools/ses_topla.js /tmp/ses_deneme.json --deneme
  CSESI_MODEL=<model klasörü> python3 tools/ses_deneme.py /tmp/ses_deneme.json [önbellek klasörü]

Ses: Supertonic 3 (Supertone), hazır erkek sesi M3 (sid 7), 12 adım, dil "tr", hız 0.9 (çocuk dinleyici için).
Model: sherpa-onnx-supertonic-3-tts-int8-2026-05-11 (k2-fsa/sherpa-onnx "tts-models" sürümü; model OpenRAIL-M lisanslı).
Kurulum: pip install "sherpa-onnx==1.13.8" lameenc numpy

Metin önce tools/okunus.py ile okunuşa çevrilir (sayılar, saatler, birimler). Çok satırlı metinlerde (bağlam metni,
çizelge) her satır ayrı cümle sayılır. Cümleler tek tek seslendirilir, aralarına kısa duraklama konur.
Deneme paketi sitedeki öbür paketlerle aynı biçimdedir (art arda MP3'ler + bayt dizini); yalnızca ses niteliği
yüksektir: 44,1 kHz tek kanal, 64 kb/sn. İstemci deneme çıktısında önce bu dizine bakar (app.js: SES.deneme)."""
import json, os, re, sys, time
import numpy as np
import lameenc

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from okunus import okunus

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAKET = "deneme"
HIZ = float(os.environ.get("CSESI_HIZ", "0.9"))
SID, ADIM, DIL = 7, 12, "tr"
ARA = 0.34          # cümleler arası duraklama (sn)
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
        _tts = (so, so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=2))))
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
        t = " ".join(s if s[-1] in SON else s + "." for s in satirlar)
    else:
        t = x["t"]
    return okunus(t, DIL)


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
    L = json.load(open(sys.argv[1], encoding="utf-8"))
    cache = sys.argv[2] if len(sys.argv) > 2 else "/tmp/ses_deneme_onbellek"
    os.makedirs(cache, exist_ok=True)
    item = {x["k"]: x for x in L["items"]}
    keys = sorted(L["packs"][PAKET])
    log = open(os.path.join(cache, "okunus.tsv"), "a", encoding="utf-8")
    t0 = time.time(); yeni = 0; sure = 0.0
    for i, k in enumerate(keys, 1):
        f = os.path.join(cache, k + ".mp3")
        if os.path.exists(f):
            continue
        x = item[k]
        sp = konusma(x)
        pcm, sr, nc = uret(sp)
        if pcm is None or len(pcm) < sr * 0.15:
            raise SystemExit("seslendirilemedi: " + x["t"])
        b = mp3(pcm, sr)
        with open(f + ".tmp", "wb") as w:
            w.write(b)
        os.replace(f + ".tmp", f)
        d = len(pcm) / sr; sure += d; yeni += 1
        log.write(f"{k}\t{d:.2f}\t{nc}\t{len(sp)}\t{x['t']!r}\t{sp}\n"); log.flush()
        if yeni % 20 == 0:
            print(f"  {i}/{len(keys)}  {time.time() - t0:.0f} sn  ses {sure:.0f} sn", flush=True)
    d, off = [], 0
    os.makedirs(os.path.join(KOK, "ses", "p"), exist_ok=True)
    with open(os.path.join(KOK, "ses", "p", PAKET + ".mp3"), "wb") as w:
        for k in keys:
            b = open(os.path.join(cache, k + ".mp3"), "rb").read()
            w.write(b); d += [0, off, len(b)]; off += len(b)
    json.dump({"p": [PAKET], "k": " ".join(keys), "d": d}, open(os.path.join(KOK, "ses", "i", PAKET + ".json"), "w", encoding="utf-8"), separators=(",", ":"))
    print(f"deneme paketi: {len(keys)} ses, yeni seslendirilen {yeni} ({sure:.0f} sn ses, {time.time() - t0:.0f} sn işlem), paket {off / 1024:.0f} KB, hız {HIZ}")


if __name__ == "__main__":
    main()
