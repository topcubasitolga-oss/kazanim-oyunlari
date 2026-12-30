# -*- coding: utf-8 -*-
"""Bilge'nin ses modelinde adım sayısının sese etkisini ölçer (ses/m içindeki model, onnxruntime ile).
    python3 tools/ses_adim.py [örnek seslerin yazılacağı klasör]
Aynı başlangıç gürültüsüyle 2, 3, 4, 5, 8 ve 12 adımda ses üretir; her birinin 12 adımlı sese ortalama mel uzaklığını (dB)
ve 6 kHz üstündeki enerjinin payını (hışırtı ölçüsü) yazar. 30 Aralık 2026 sonucu: 5 adımın altında 6 kHz üstü enerji
10-13 dB artıyor; bu yüzden sitede adım sayısı 5'in altına indirilmez (asistan.js: modelSesi, bilge-ses-isci.js)."""
import json, os, sys, unicodedata, wave
import numpy as np, onnxruntime as ort
M = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'ses', 'm') + os.sep
CIKTI = sys.argv[1] if __name__ == "__main__" and len(sys.argv) > 1 else None
ayar = json.load(open(M + 'tts.json'))
dizin = np.fromfile(M + 'unicode_indexer.bin', dtype=np.int32)
ham = open(M + 'voice.bin', 'rb').read()
boy = np.frombuffer(ham, dtype=np.int64, count=6)
n, t1, t2, d1, d2 = int(boy[0]), int(boy[1]), int(boy[2]), int(boy[4]), int(boy[5])
ttl = np.frombuffer(ham, dtype=np.float32, count=n * t1 * t2, offset=48).reshape(n, t1, t2)
dp = np.frombuffer(ham, dtype=np.float32, count=n * d1 * d2, offset=48 + 4 * n * t1 * t2).reshape(n, d1, d2)
so = ort.SessionOptions(); so.intra_op_num_threads = 2
S = {k: ort.InferenceSession(M + k + '.int8.onnx', so, providers=['CPUExecutionProvider']) for k in ('duration_predictor', 'text_encoder', 'vector_estimator', 'vocoder')}
def uret(metin, adim, tohum, sid=5, hiz=0.95):
    t = unicodedata.normalize('NFKD', metin)
    if t[-1] not in '.!?;:,': t += '.'
    t = '<tr>' + t + '</tr>'
    ids = np.array([[dizin[ord(c)] if ord(c) < len(dizin) else -1 for c in t]], dtype=np.int64)
    maske = np.ones((1, 1, ids.shape[1]), dtype=np.float32)
    sn = float(S['duration_predictor'].run(None, {'text_ids': ids, 'style_dp': dp[sid:sid + 1], 'text_mask': maske})[0].reshape(-1)[0]) / hiz
    gomme = S['text_encoder'].run(None, {'text_ids': ids, 'style_ttl': ttl[sid:sid + 1], 'text_mask': maske})[0]
    hz = ayar['ae']['sample_rate']; parca = ayar['ae']['base_chunk_size'] * ayar['ttl']['chunk_compress_factor']; boyut = ayar['ttl']['latent_dim'] * ayar['ttl']['chunk_compress_factor']
    ornek = int(sn * hz); uzun = (ornek + parca - 1) // parca
    x = np.random.default_rng(tohum).standard_normal((1, boyut, uzun)).astype(np.float32)
    gm = np.ones((1, 1, uzun), dtype=np.float32)
    for a in range(adim):
        x = S['vector_estimator'].run(None, {'noisy_latent': x, 'text_emb': gomme, 'style_ttl': ttl[sid:sid + 1], 'latent_mask': gm, 'text_mask': maske,
                                             'current_step': np.array([a], dtype=np.float32), 'total_step': np.array([adim], dtype=np.float32)})[0]
    w = S['vocoder'].run(None, {'latent': x})[0].reshape(-1)[:ornek]
    return w, hz
def mel(w, hz, nfft=1024, hop=256, nm=64):
    pen = np.hanning(nfft); kare = 1 + (len(w) - nfft) // hop
    X = np.abs(np.fft.rfft(np.stack([w[i * hop:i * hop + nfft] * pen for i in range(kare)]), axis=1)) ** 2
    f = np.fft.rfftfreq(nfft, 1 / hz); m = lambda h: 2595 * np.log10(1 + h / 700)
    kenar = 700 * (10 ** (np.linspace(m(60), m(11000), nm + 2) / 2595) - 1)
    B = np.zeros((nm, len(f)))
    for i in range(nm):
        a, b, c = kenar[i], kenar[i + 1], kenar[i + 2]
        B[i] = np.clip(np.minimum((f - a) / (b - a), (c - f) / (c - b)), 0, None)
    return 10 * np.log10(X @ B.T + 1e-9)
def yaz(ad, w, hz):
    with wave.open(ad, 'wb') as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(hz)
        k = min(2.6, 0.9 / max(1e-4, float(np.abs(w).max())))
        f.writeframes((np.clip(w * k, -1, 1) * 32767).astype(np.int16).tobytes())
if __name__ == "__main__":
    C = ["Gökyüzü mavi görünür, çünkü güneş ışığı havada saçılır.", "Sence gün batarken gökyüzü neden kızarır?", "Üç elma ile iki elmayı toplarsak beş elma eder."]
    ADIM = [2, 3, 4, 5, 8, 12]
    son = {a: [] for a in ADIM}; gurultu = {a: [] for a in ADIM}
    for ci, c in enumerate(C):
        for tohum in (11, 23, 37):
            ses = {a: uret(c, a, tohum) for a in ADIM}
            ref = mel(*ses[12])
            for a in ADIM:
                m_ = mel(*ses[a]); k = min(len(m_), len(ref))
                guc = ref[:k].max(axis=1); sesli = guc > guc.max() - 45          # sessiz kareler sayılmaz
                son[a].append(float(np.abs(m_[:k][sesli] - ref[:k][sesli]).mean()))
                # yüksek frekans gürültüsü: 6 kHz üstü enerjinin payı (dB)
                w, hz = ses[a]; X = np.abs(np.fft.rfft(w)) ** 2; f = np.fft.rfftfreq(len(w), 1 / hz)
                gurultu[a].append(float(10 * np.log10(X[f > 6000].sum() / X.sum())))
            if CIKTI and ci == 0 and tohum == 11:
                for a in ADIM: yaz(os.path.join(CIKTI, 'adim_%02d.wav' % a), *ses[a])
    print('adım | 12 adımlı sese ortalama mel uzaklığı (dB) | 6 kHz üstü enerji payı (dB)')
    for a in ADIM: print('%4d | %5.2f ± %.2f | %6.1f' % (a, np.mean(son[a]), np.std(son[a]), np.mean(gurultu[a])))
