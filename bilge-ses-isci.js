/* Bilge'nin sesi: Supertonic 3 ses modelini tarayıcının içinde çalıştıran işçi (Web Worker, modül). Sayfa tarafı asistan.js içindedir (modelSesi).
   Sunucuya metin gitmez, hesap ya da anahtar gerekmez: dosyalar bir kez indirilir, tarayıcının önbelleğinde durur, ses cihazda üretilir.
   Akış resmî örnekle aynıdır (supertone-inc/supertonic, web/helper.js; MIT): süre kestirimi, metin kodlama, gürültüden adım adım arındırma,
   ses üretimi. Model dosyaları (ses/m) k2-fsa/sherpa-onnx'in 8 bitlik dönüşümüdür; ses ve dizin dosyalarının ikili biçimi o projenin
   betiklerindeki gibidir (voice.bin: altı int64 boyut, ardından float32 veriler; unicode_indexer.bin: int32 dizi). Lisanslar: ses/m/BILGI.md.
   Çalıştırıcı: ONNX Runtime Web (ses/ort; MIT), yalnızca WebAssembly. Sayfa yalıtıksa (cross-origin isolated; sitede bunu sw.js sağlar) 2 iş
   parçacığı (çok çekirdekli cihazda 4), değilse tek iş parçacığı kullanılır. Ölçüm (5 adım, üretim süresi / ses süresi): tek iş parçacığında 1-2,
   iki iş parçacığında 0,5-1,1. Adım sayısı 5'in altına inmemeli: 3-4 adımda ses belirgin biçimde hışırtılı çıkıyor (12 adıma göre ölçüldü).

   Gelen iletiler:  { tip: "yukle", kok, sid, is }          kok: sitenin "ses/" klasörünün adresi; sid: ses numarası (5 = M1 genç erkek, 7 = M3 anlatıcı);
                                                            is: iş parçacığı sayısı (yalnızca sayfa yalıtıksa kullanılır; verilmezse 2, çok çekirdekli cihazda 4)
                    { tip: "soyle", no, metin, hiz, adim }  bir cümle üretir
                    { tip: "iptal", no }                    bu numaraya kadarki cümleler atlanır
   Giden iletiler:  { tip: "ilerleme", inen, toplam }  { tip: "hazir", sure, is }  { tip: "ses", no, pcm, hz, sure, hamSn }  { tip: "hata", no, ileti }
                    pcm: başındaki ve sonundaki sessizliği kırpılmış ses; hamSn: kırpılmadan önceki süre (sn); sure: üretim süresi (ms) */
import * as ort from "./ses/ort/ort.wasm.min.js";

// [dosya, bayt]: boyut hem ilerleme çubuğu hem de eksik inen dosyayı yakalamak içindir. Dosya değişirse ONBELLEK adı da değişmelidir.
const DOSYA = [["ort/ort-wasm-simd-threaded.wasm", 14848852], ["m/tts.json", 8253], ["m/unicode_indexer.bin", 262144], ["m/voice.bin", 517168],
  ["m/duration_predictor.int8.onnx", 3700147], ["m/text_encoder.int8.onnx", 36416150], ["m/vector_estimator.int8.onnx", 78400833], ["m/vocoder.int8.onnx", 25991073]];
const ONBELLEK = "bilge-ses-1";
let ayar = null, dizin = null, stilTtl = null, stilDp = null, sure = null, kodla = null, arindir = null, seslendir = null;

// Dosyayı önce önbellekten, yoksa ağdan alır; inen bayt sayısını bildirir. Önbellek yoksa (gizli pencere) her açılışta ağdan gelir.
async function getir(kok, ad, boyut, bildir) {
  const adres = kok + ad;
  let depo = null;
  try { depo = await caches.open(ONBELLEK); const v = await depo.match(adres); if (v) { const b = await v.arrayBuffer(); if (b.byteLength === boyut) { bildir(boyut); return b; } } } catch (e) { depo = null; }
  const y = await fetch(adres);
  if (!y.ok) throw new Error(ad + " alınamadı (" + y.status + ")");
  let b;
  if (y.body && y.body.getReader) {
    const okur = y.body.getReader(), parca = []; let inen = 0;
    for (;;) { const { done, value } = await okur.read(); if (done) break; parca.push(value); inen += value.byteLength; bildir(Math.min(inen, boyut)); }
    const hepsi = new Uint8Array(inen); let k = 0;
    for (const p of parca) { hepsi.set(p, k); k += p.byteLength; }
    b = hepsi.buffer;
  } else { b = await y.arrayBuffer(); bildir(b.byteLength); }
  if (b.byteLength !== boyut) throw new Error(ad + " eksik indi");
  if (depo) { try { await depo.put(adres, new Response(b, { headers: { "content-type": "application/octet-stream" } })); } catch (e) {} }
  return b;
}

async function yukle(kok, sid, is) {
  const t0 = performance.now(), toplam = DOSYA.reduce((a, d) => a + d[1], 0), inen = {};
  let son = 0;
  const bildir = ad => n => { inen[ad] = n; const t = performance.now(); if (t - son < 120 && n < toplam) return; son = t; postMessage({ tip: "ilerleme", inen: Object.values(inen).reduce((a, x) => a + x, 0), toplam }); };
  const al = i => getir(kok, DOSYA[i][0], DOSYA[i][1], bildir(DOSYA[i][0]));
  // Çalıştırıcı: WebAssembly dosyası da önbellekten verilir; yükleyici betiği dosya adıyla gösterilir (.js uzantılı modül)
  // Çok iş parçacığı yalnızca sayfa "cross-origin isolated" ise açılabilir (SharedArrayBuffer); değilse tek iş parçacığı.
  // Kaç iş parçacığı: ölçümde en iyisi 2 çıktı (8 mantıksal çekirdekli dizüstünde üretim / ses süresi: 1 iş parçacığı 1,9-2,4; 2: 1,0-1,1;
  // 3: 1,2-1,3; 4: 1,3-1,7; 8: 1,7-1,8). Çok çekirdekli masaüstünde (12 ve üstü) 4 denenir.
  const cekirdek = navigator.hardwareConcurrency || 1;
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.max(1, Math.min(is > 0 ? is : cekirdek >= 12 ? 4 : 2, cekirdek)) : 1;
  ort.env.wasm.wasmBinary = await al(0);
  ort.env.wasm.wasmPaths = { mjs: kok + "ort/ort-wasm-simd-threaded.js" };
  // Küçük dosyalar: ayar, harf dizini, ses
  ayar = JSON.parse(new TextDecoder().decode(await al(1)));
  dizin = new Int32Array(await al(2));
  const ses = await al(3), boy = new BigInt64Array(ses, 0, 6), n = Number(boy[0]), t1 = Number(boy[1]), t2 = Number(boy[2]), d1 = Number(boy[4]), d2 = Number(boy[5]);
  const s = Math.min(Math.max(0, sid | 0), n - 1), ttl = new Float32Array(ses, 48, n * t1 * t2), dp = new Float32Array(ses, 48 + 4 * n * t1 * t2, n * d1 * d2);
  stilTtl = new ort.Tensor("float32", ttl.slice(s * t1 * t2, (s + 1) * t1 * t2), [1, t1, t2]);
  stilDp = new ort.Tensor("float32", dp.slice(s * d1 * d2, (s + 1) * d1 * d2), [1, d1, d2]);
  // Modeller sırayla indirilir ve kurulur (bellekte aynı anda tek ham dosya dursun)
  const kur = async i => ort.InferenceSession.create(new Uint8Array(await al(i)), { executionProviders: ["wasm"], graphOptimizationLevel: "all" });
  sure = await kur(4); kodla = await kur(5); arindir = await kur(6); seslendir = await kur(7);
  postMessage({ tip: "ilerleme", inen: toplam, toplam });
  postMessage({ tip: "hazir", sure: Math.round(performance.now() - t0), is: ort.env.wasm.numThreads });
}

// Metni modelin beklediği biçime getirir (resmî örnekteki ön işleme): harfler ayrıştırılır (ş = s + çengel), dil etiketi eklenir.
function onIsle(metin) {
  let t = String(metin).normalize("NFKD");
  t = t.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]+/gu, "");
  const yer = { "–": "-", "‑": "-", "—": "-", "_": " ", "\u201C": '"', "\u201D": '"', "\u2018": "'", "\u2019": "'", "´": "'", "`": "'", "[": " ", "]": " ", "|": " ", "/": " ", "#": " ", "→": " ", "←": " " };
  for (const k in yer) t = t.split(k).join(yer[k]);
  t = t.replace(/[♥☆♡©\\]/g, "").replace(/ ([,.!?;:'])/g, "$1").replace(/"{2,}/g, '"').replace(/'{2,}/g, "'").replace(/\s+/g, " ").trim();
  if (!t) return "";
  if (!/[.!?;:,'"')\]}…»›]$/.test(t)) t += ".";
  return "<tr>" + t + "</tr>";
}

function gauss(n) {
  const a = new Float32Array(n);
  for (let i = 0; i < n; i += 2) {
    const u = Math.max(1e-7, Math.random()), v = Math.random(), r = Math.sqrt(-2 * Math.log(u));
    a[i] = r * Math.cos(2 * Math.PI * v); if (i + 1 < n) a[i + 1] = r * Math.sin(2 * Math.PI * v);
  }
  return a;
}

/* Parçanın başındaki ve sonundaki sessizliği kırpar. Model her parçanın başına ve sonuna yarım saniye kadar sessizlik koyar (ölçüldü: baş
   0,3-0,6 sn, son 0,35-0,7 sn): kırpılmazsa ilk söz yarım saniye geç duyulur, parçalar arasında bir saniyelik boşluk olur.
   Başta 30 ms, sonda sonPay saniye bırakılır (cümle sonunda kısa bir duraklama, virgülde daha kısası). */
function kirp(pcm, hz, sonPay) {
  const n = Math.max(1, Math.round(hz * 0.005)), kare = Math.floor(pcm.length / n);
  if (kare < 8) return pcm;
  const guc = new Float32Array(kare); let tepe = 0;
  for (let k = 0; k < kare; k++) { let t = 0; for (let i = k * n, s = i + n; i < s; i++) t += pcm[i] * pcm[i]; guc[k] = Math.sqrt(t / n); if (guc[k] > tepe) tepe = guc[k]; }
  if (tepe < 1e-4) return pcm;
  const esik = tepe * 0.01;   // tepenin 40 dB altı
  let a = 0, b = kare - 1;
  while (a < kare && guc[a] < esik) a++;
  while (b > a && guc[b] < esik) b--;
  return pcm.subarray(Math.max(0, a * n - Math.round(hz * 0.03)), Math.min(pcm.length, (b + 1) * n + Math.round(hz * sonPay)));
}

async function soyle(metin, hiz, adim) {
  const t0 = performance.now(), yazi = onIsle(metin);
  if (!yazi) return { pcm: new Float32Array(0), hz: ayar.ae.sample_rate, sure: 0, hamSn: 0 };
  const L = yazi.length, kimlik = new BigInt64Array(L);
  for (let i = 0; i < L; i++) { const c = yazi.charCodeAt(i); kimlik[i] = BigInt(c < dizin.length ? dizin[c] : -1); }
  const yaziT = new ort.Tensor("int64", kimlik, [1, L]), maskeT = new ort.Tensor("float32", new Float32Array(L).fill(1), [1, 1, L]);
  const asama = [];
  let sn = Number((await sure.run({ text_ids: yaziT, style_dp: stilDp, text_mask: maskeT })).duration.data[0]);
  asama.push(Math.round(performance.now() - t0));
  if (!(sn > 0) || !isFinite(sn)) throw new Error("süre kestirilemedi");
  sn = Math.min(40, Math.max(0.1, sn / (hiz > 0 ? hiz : 1)));
  const gomme = (await kodla.run({ text_ids: yaziT, style_ttl: stilTtl, text_mask: maskeT })).text_emb;
  asama.push(Math.round(performance.now() - t0));
  const hz = ayar.ae.sample_rate, parca = ayar.ae.base_chunk_size * ayar.ttl.chunk_compress_factor, boyut = ayar.ttl.latent_dim * ayar.ttl.chunk_compress_factor;
  const ornek = Math.max(1, Math.floor(sn * hz)), uzun = Math.floor((ornek + parca - 1) / parca);
  let x = gauss(boyut * uzun);
  const gMaske = new ort.Tensor("float32", new Float32Array(uzun).fill(1), [1, 1, uzun]), toplamT = new ort.Tensor("float32", new Float32Array([adim]), [1]);
  for (let a = 0; a < adim; a++) {
    const c = await arindir.run({ noisy_latent: new ort.Tensor("float32", x, [1, boyut, uzun]), text_emb: gomme, style_ttl: stilTtl, latent_mask: gMaske, text_mask: maskeT,
      current_step: new ort.Tensor("float32", new Float32Array([a]), [1]), total_step: toplamT });
    x = new Float32Array(c.denoised_latent.data);
  }
  asama.push(Math.round(performance.now() - t0));
  const dalga = (await seslendir.run({ latent: new ort.Tensor("float32", x, [1, boyut, uzun]) })).wav_tts.data;
  const ham = dalga.subarray(0, Math.min(ornek, dalga.length));
  const pcm = new Float32Array(kirp(ham, hz, /[,;:]["”’')\]]*$/.test(String(metin).trim()) ? 0.1 : 0.24));   // kopya: işçiden sayfaya aktarılır
  asama.push(Math.round(performance.now() - t0));
  // hamSn: modelin ürettiği sesin süresi (kırpılmadan önce); hız ölçüsü buna göre hesaplanır. asama: süre kestirimi, metin kodlama, arındırma, ses üretimi bittiğinde geçen ms
  return { pcm, hz, sure: Math.round(performance.now() - t0), hamSn: ham.length / hz, asama };
}

// İletiler sırayla işlenir: yükleme bitmeden gelen cümle bekler. { tip: "iptal", no }: bu numaraya kadar istenen cümleler artık gerekmiyor
// (çocuk Bilge'nin sözünü kesti); sıradakiler üretilmeden atlanır.
let kuyruk = Promise.resolve(), iptal = 0;
onmessage = e => {
  const m = e.data || {};
  if (m.tip === "iptal") { iptal = Math.max(iptal, m.no | 0); return; }
  kuyruk = kuyruk.then(async () => {
    await new Promise(r => setTimeout(r, 0));   // sırada bekleyen iletiler (iptal) önce gelsin
    try {
      if (m.tip === "yukle") await yukle(m.kok, m.sid, m.is | 0);
      else if (m.tip === "soyle") {
        if (m.no <= iptal) return postMessage({ tip: "hata", no: m.no, ileti: "iptal" });
        const s = await soyle(m.metin, m.hiz, m.adim || 5);
        postMessage({ tip: "ses", no: m.no, pcm: s.pcm, hz: s.hz, sure: s.sure, hamSn: s.hamSn, asama: s.asama }, [s.pcm.buffer]);
      }
    } catch (err) { postMessage({ tip: "hata", no: m.no, ileti: String(err && err.message || err) }); }
  });
};
