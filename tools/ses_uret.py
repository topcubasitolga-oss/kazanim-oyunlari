# -*- coding: utf-8 -*-
"""Metin listesini (tools/ses_topla.js çıktısı) Piper sesleriyle seslendirir; her sesi MP3 olarak önbelleğe yazar.
Kullanım: python3 tools/ses_uret.py ses_liste.json onbellek_klasoru [--sinir N]
Türkçe: tr_TR-fahrettin-medium (CC0). İngilizce: en_GB-cori-high (kamu malı veri). Modeller k2-fsa/sherpa-onnx sürümlerinden."""
import json, os, re, sys, time, warnings, argparse
import numpy as np
import lameenc
warnings.filterwarnings("ignore")
from piper import PiperVoice
from piper.config import SynthesisConfig
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from okunus import okunus

MODEL = os.environ.get("SES_MODEL", "/home/claude/tts/models")
SES = {
    "tr": (f"{MODEL}/vits-piper-tr_TR-fahrettin-medium/tr_TR-fahrettin-medium.onnx", 1.06),
    "en": (f"{MODEL}/vits-piper-en_GB-cori-high/en_GB-cori-high.onnx", 1.12),
}
SR = 22050
_voices = {}


def voice(l):
    if l not in _voices:
        path, ls = SES[l]
        v = PiperVoice.load(path, config_path=path + ".json")
        # iki işçi aynı anda çalışırken çekirdekleri boşa döndürmemek için tek iş parçacığı, beklemede dönmeden
        import onnxruntime as ort
        so = ort.SessionOptions(); so.intra_op_num_threads = 1; so.inter_op_num_threads = 1
        so.add_session_config_entry("session.intra_op.allow_spinning", "0")
        v.session = ort.InferenceSession(path, sess_options=so, providers=["CPUExecutionProvider"])
        _voices[l] = (v, SynthesisConfig(length_scale=ls))
    return _voices[l]


# espeak Türkçede vurguyu hep son heceye koyar; ilk hecesi vurgulu sık sözcükler düzeltilir.
ILK_VURGU = re.compile(r"(?<![\wçğıöşü])((?:hangi|nasıl|neden|niçin|sonra|önce|şimdi|aşağı|yukarı|yarın|harika|belki|hemen|çünkü|yalnızca|ileri|bravo|haydi|evet|hayır)[a-zçğıöşü]*)(?![\wçğıöşü])", re.I)
SESLI = set("aeiouøyɯɛɪɔʊœæ")


def vurgu(text, v):
    def f(m):
        w = m.group(1)
        if w.lower().startswith(("evet", "hayır")) and len(w) > 5:
            return w
        ph = "".join(sum(v.phonemize(w.lower()), [])).replace("ˈ", "").replace("ˌ", "")
        i = next((k for k, c in enumerate(ph) if c in SESLI), None)
        return w if i is None else "[[ " + ph[:i] + "ˈ" + ph[i:] + " ]]"
    return ILK_VURGU.sub(f, text)


def render(text, l):
    v, cfg = voice(l)
    if l == "tr":
        text = vurgu(text, v)
    parts = []
    gap = np.zeros(int(0.28 * SR), np.int16)
    for ch in v.synthesize(text, syn_config=cfg):
        if parts:
            parts.append(gap)
        parts.append(ch.audio_int16_array.reshape(-1))
    if not parts:
        return None
    x = np.concatenate(parts).astype(np.float32)
    # baştaki ve sondaki sessizliği kırp
    a = np.abs(x)
    win = 220
    env = np.convolve(a, np.ones(win) / win, mode="same")
    idx = np.where(env > 180)[0]
    if len(idx):
        s0 = max(0, idx[0] - int(0.03 * SR)); s1 = min(len(x), idx[-1] + int(0.06 * SR))
        x = x[s0:s1]
    # ses düzeyini eşitle: konuşulan bölümün RMS'i yaklaşık -19 dBFS, tepe en çok -1 dBFS
    voiced = x[np.convolve(np.abs(x), np.ones(win) / win, mode="same") > 300]
    rms = np.sqrt(np.mean(voiced ** 2)) if len(voiced) else 1.0
    g = min(3650.0 / max(rms, 1.0), 29000.0 / max(np.max(np.abs(x)), 1.0))
    x = x * g
    f = int(0.012 * SR)
    if len(x) > 2 * f:
        x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    x = np.concatenate([np.zeros(int(0.05 * SR)), x, np.zeros(int(0.09 * SR))])
    return np.clip(x, -32767, 32767).astype(np.int16)


def mp3(pcm):
    enc = lameenc.Encoder()
    enc.set_bit_rate(32); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2)
    return bytes(enc.encode(pcm.tobytes()) + enc.flush())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("liste"); ap.add_argument("onbellek"); ap.add_argument("--sinir", type=int, default=0); ap.add_argument("--parca", default="0/1")
    a = ap.parse_args()
    L = json.load(open(a.liste, encoding="utf-8"))["items"]
    L.sort(key=lambda x: (x["l"], x["k"]))
    todo = [x for x in L if not os.path.exists(os.path.join(a.onbellek, x["l"], x["k"] + ".mp3"))]
    pi, pn = map(int, a.parca.split("/"))
    todo = todo[pi::pn]
    if a.sinir:
        todo = todo[:a.sinir]
    print(f"toplam {len(L)}, yapılacak {len(todo)}", flush=True)
    os.makedirs(a.onbellek, exist_ok=True)
    log = open(os.path.join(a.onbellek, f"okunus{pi}.tsv"), "a", encoding="utf-8")
    t0 = time.time(); sure = 0.0; bayt = 0
    for i, x in enumerate(todo, 1):
        sp = okunus(x["t"], x["l"])
        d = os.path.join(a.onbellek, x["l"]); os.makedirs(d, exist_ok=True)
        out = os.path.join(d, x["k"] + ".mp3")
        pcm = render(sp, x["l"]) if sp else None
        if pcm is None or len(pcm) < SR * 0.1:
            open(out + ".bos", "w").close(); continue
        b = mp3(pcm)
        with open(out + ".tmp", "wb") as f:
            f.write(b)
        os.replace(out + ".tmp", out)
        sure += len(pcm) / SR; bayt += len(b)
        log.write(f"{x['l']}\t{x['k']}\t{x['t']!r}\t{sp}\n")
        if i % 250 == 0 or i == len(todo):
            el = time.time() - t0
            print(f"{i}/{len(todo)}  {el/60:.1f} dk  ses {sure/60:.1f} dk  {bayt/1e6:.1f} MB  kalan ~{el/i*(len(todo)-i)/60:.0f} dk", flush=True)
            log.flush()


if __name__ == "__main__":
    main()
