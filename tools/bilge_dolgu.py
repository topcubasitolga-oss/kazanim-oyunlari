# -*- coding: utf-8 -*-
"""Bilge'nin hazır kısa sözlerini üretir (ses/b/*.wav): canlı konuşmada yanıt hazırlanırken söylenen sözler ve "bir daha söyler misin".
    python3 tools/bilge_dolgu.py
Sitedeki ses modeli (ses/m), Bilge'nin sesi (5 numara, M1), hız 0,95, 12 adım (hazır ses olduğu için en temiz ayar). Sözün başındaki ve
sonundaki sessizlik kırpılır. Sayfa tarafı: asistan.js (modelSesi: DOLGU, hazirSoz). Sesler yapay zekâ ile üretilir."""
import os, sys, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ses_adim import uret

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOZ = {"dusuneyim": "Bir düşüneyim.", "bakalim": "Bakalım.", "saniye": "Bir saniye.", "soyle": "Şöyle düşünelim.", "dusunuyorum": "Düşünüyorum.",
       "tekrar": "Tam duyamadım. Bir daha söyler misin?"}


def kirp(w, hz):
    """Baştaki ve sondaki sessizliği atar (tepeye göre -42 dB altı), 25 ms pay bırakır; uçları 8 ms yumuşatır."""
    n = int(hz * 0.01); guc = np.array([np.sqrt(np.mean(w[i:i + n] ** 2)) for i in range(0, len(w) - n, n)])
    esik = guc.max() * 10 ** (-42 / 20); sesli = np.where(guc > esik)[0]
    a, b = max(0, sesli[0] * n - int(hz * 0.025)), min(len(w), (sesli[-1] + 1) * n + int(hz * 0.04))
    w = w[a:b].copy(); k = int(hz * 0.008)
    w[:k] *= np.linspace(0, 1, k); w[-k:] *= np.linspace(1, 0, k)
    return w


if __name__ == "__main__":
    os.makedirs(os.path.join(KOK, "ses", "b"), exist_ok=True)
    for ad, metin in SOZ.items():
        # Birkaç deneme üretilir; süresi ortanca olan seçilir (aşırı uzun ya da kısa çıkan deneme elenir).
        aday = [uret(metin, 12, tohum) for tohum in (3, 17, 41)]
        aday.sort(key=lambda x: len(x[0])); w, hz = aday[1]
        w = kirp(w, hz); w = w * (0.7 / max(1e-4, float(np.abs(w).max())))
        with wave.open(os.path.join(KOK, "ses", "b", ad + ".wav"), "wb") as f:
            f.setnchannels(1); f.setsampwidth(2); f.setframerate(hz); f.writeframes((np.clip(w, -1, 1) * 32767).astype(np.int16).tobytes())
        X = np.abs(np.fft.rfft(w)) ** 2; fr = np.fft.rfftfreq(len(w), 1 / hz)
        print("%-12s %-40s %.2f sn, %3d KB, 6 kHz üstü %.1f dB" % (ad, metin, len(w) / hz, (44 + 2 * len(w)) // 1024, 10 * np.log10(X[fr > 6000].sum() / X.sum())))
