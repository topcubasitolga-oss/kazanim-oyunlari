// Tüm havuzları üretip denetler: node tools/check.js [önek]
const load = require('./load.js');
const files = ['emoji.js', 'mufredat.js', 'kayit.js', 'uygunluk.js', 'data.js', 'data-mat.js', 'data-extra.js', 'icerik/eski.js', 'icerik/mat.js', 'icerik/hb.js', 'icerik/fen.js', 'icerik/sosyal.js', 'icerik/ihvd.js', 'icerik/trafik.js', 'icerik/dkab.js', 'icerik/ing.js', 'icerik/tr.js', 'icerik/sanat.js', 'icerik/deneme.js'];
const X = load(files, ['MUF', 'BANK', 'UYGUN', 'EMO']);
const pref = process.argv[2] || '';
const tx = x => Array.isArray(x) ? String(x[0]) : String(x);
let tot = 0, ready = 0, kis = 0, deg = 0, prob = [];
const yaris = { zirve: 0, yarisma: 0, ek: { zirve: 0, yarisma: 0 } };
const byc = {}, bilgi = {};
for (const [cid, name, gs] of X.MUF.c) for (const [g, us] of gs) {
  const seen = {}; us.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
  us.forEach((u, ai) => { const hazir = u[1].map(([c]) => { const k = seen[c] > 1 ? c + '@' + (ai + 1) : c; return X.BANK.info(k).ready ? { code: c, key: k, pool: X.BANK.get(k, 0) } : null; });
   u[1].forEach(([code, text]) => {
    const key = seen[code] > 1 ? code + '@' + (ai + 1) : code;
    bilgi[key] = { cid, g, text, kardes: hazir.filter(r => r && r.key !== key) };
    tot++; const k = cid + ' ' + g; byc[k] = byc[k] || [0, 0, 0];
    byc[k][0]++;
    const inf = X.BANK.info(key);
    if (inf.fit === 'degil') { deg++; byc[k][2]++; return; }
    if (!inf.ready) return;
    ready++; byc[k][1]++; if (inf.fit === 'kismen') kis++;
    if (pref && !key.startsWith(pref)) return;
    // Açık şablon sayısı (uygunluk.js): bütün tohumlara göre. Dört şablondan azı ya da hiç soru olmaması sorun sayılır.
    const gen = !!X.BANK.raw[key].gen, pools = [];
    for (let s = 0; s < (gen ? X.BANK.SEEDS : 1); s++) pools.push(X.BANK.get(key, s));
    // Yarışmalar (uygunluk.js): havuz aynı temadaki öbür hazır çıktılarla 10 soruya tamamlanabilir.
    const kardes = hazir.filter(r => r && r.key !== key);
    const j = X.UYGUN.judge(pools, { course: cid, grade: g, text, kardes });
    const acik = Object.keys(j).filter(id => j[id].ok).length;
    if (acik < 4) prob.push(key + ' az şablon: ' + acik);
    ['zirve', 'yarisma'].forEach(id => { if (!j[id].ok) return; yaris[id]++;
      const h = X.UYGUN.havuz(id, pools, g, kardes); if (h.ek) yaris.ek[id]++;
      h.qs.forEach(q => { if (q.o.length < 2 || q.o.some(x => /undefined|NaN|null/.test(tx(x))) || !q.q) prob.push(key + ' yarışma sorusu bozuk: ' + String(q.q).slice(0, 40));
        if (new Set(q.o.map(x => tx(x) + '|' + (Array.isArray(x) ? x[1] || '' : ''))).size !== q.o.length) prob.push(key + ' yarışma sorusunda aynı seçenek iki kez: ' + String(q.q).slice(0, 40)); }); });
    for (let rep = 0; rep < 3; rep++) {
      const o = X.BANK.get(key);
      o.quiz.forEach(q => { if (q.o.length < 3) prob.push(key + ' 2 seçenek: ' + q.q.slice(0, 50)); if (q.o.some(x => /undefined|NaN|null/.test(tx(x)))) prob.push(key + ' bozuk: ' + q.q.slice(0, 50) + ' ' + q.o.map(tx).join('/')); if (/undefined|NaN/.test(q.q + q.e)) prob.push(key + ' bozuk soru: ' + q.q); });
      o.groups.forEach(gr => { if (gr.i.some(i => i[2] >= gr.c.length || i[2] < 0)) prob.push(key + ' grup dizini'); const cats = new Set(gr.i.map(i => i[2])); if (cats.size < 2) prob.push(key + ' grup tek kategori'); });
      o.orders.forEach(or => { if (or.i.some(i => /undefined|NaN/.test(tx(i)))) prob.push(key + ' sıra bozuk'); });
    }
  }); });
}
console.log('toplam', tot, 'hazır', ready, '(kısmen', kis + ')', 'uygun değil', deg);
console.log(Object.entries(byc).map(([k, v]) => k + ':' + v[1] + '/' + v[0] + (v[2] ? ' d' + v[2] : '')).join('  '));
console.log('yarışmalar: Zirve', yaris.zirve, '(temadan tamamlanan', yaris.ek.zirve + ')', 'Bilgi Yarışması', yaris.yarisma, '(temadan tamamlanan', yaris.ek.yarisma + ')');
console.log([...new Set(prob)].slice(0, 40).join('\n') || 'sorun yok');
// Soru türleri: düzey etiketli ya da sözlü sorusu olan çıktılar (yayındaki içerik) ve denenen içerik (icerik/deneme.js).
// Her sorunun etiketi, bağlamların kuruluşu, sözlü soruların ölçütleri ve biçim (çizimi olmayan görsel, uzunluk) denetlenir;
// çıktı başına her seçimde kaç soru kaldığı ve kaç şablon açıldığı yazılır (app.js'teki süzmenin aynısı).
const len = s => Array.from(s).length, d2 = n => String(n).padStart(2);
const NEG = /(değil|yanlış|olamaz|olmaz|yapılmaz|yapmamalı|yapmayız|etmeyiz|etmemeli|bulunmaz|yoktur|hariç)/i;
const emoKey = e => Array.from(e).map(c => c.codePointAt(0).toString(16)).filter(x => x !== 'fe0f').join('-');
// eskiSoru verilirse (denenen içerik) yalnızca yeni yazılan sorular biçim denetiminden geçer ve olumsuz kök uyarı sayılır.
function turDenet(baslik, keys, havuz, eskiSoru) {
  const dprob = [], dt = { q: 0, yeni: 0, neg: 0, uzun: 0, ctx: 0, ctxq: 0, a: 0, lv: [0, 0, 0, 0, 0, 0, 0] }, dsat = [];
  keys.forEach(key => {
    const b = bilgi[key], o = havuz(key), eski = eskiSoru ? eskiSoru(key) : null;
    if (!o || !b) { dprob.push(key + ' öğretim programında ya da havuzda yok'); return; }
    const ctx = {}, gor = new Set();
    o.quiz.forEach(q => {
      const ad = q.q.slice(0, 50); dt.q++; dt.lv[q.lv || 0]++;
      if (!q.lv) dprob.push(key + ' etiketsiz soru: ' + ad);
      if (q.o.length !== 3) dprob.push(key + ' seçenek sayısı ' + q.o.length + ': ' + ad);
      if (gor.has(q.q + '|' + (q.ctx || ''))) dprob.push(key + ' aynı soru iki kez: ' + ad); gor.add(q.q + '|' + (q.ctx || ''));
      if (q.ctx) { dt.ctxq++; (ctx[q.ctx] = ctx[q.ctx] || []).push(q); if (q.lv < 2) dprob.push(key + ' bağlam sorusu hatırlama düzeyinde: ' + ad); }
      if (NEG.test(q.q)) { dt.neg++; if (eski && !eski.has(q.q)) dprob.push(key + ' olumsuz kök olabilir: ' + ad); }
      if (eski && eski.has(q.q)) return;
      dt.yeni++;
      if (len(q.q) > 150) dprob.push(key + ' uzun soru (' + len(q.q) + '): ' + ad);
      const L = q.o.map(x => len(tx(x))); if (L[0] > L[1] && L[0] > L[2]) dt.uzun++;
      q.o.forEach(x => { if (len(tx(x)) > 62) dprob.push(key + ' uzun seçenek (' + len(tx(x)) + '): ' + tx(x).slice(0, 40)); });
      if (!q.ctx) { if (!q.e) dprob.push(key + ' görselsiz soru: ' + ad); else if (!X.EMO.has(emoKey(q.e))) dprob.push(key + ' çizimi olmayan görsel ' + q.e + ': ' + ad); }
    });
    Object.entries(ctx).forEach(([n, qs]) => { dt.ctx++; const e = qs[0].e;
      if (qs.length < 2) dprob.push(key + ' ' + n + '. bağlamda tek soru');
      if (new Set(qs.map(q => q.e)).size !== 1) dprob.push(key + ' ' + n + '. bağlamın metni sorular arasında farklı');
      if (qs.some((q, i) => i && q.lv < qs[i - 1].lv)) dprob.push(key + ' ' + n + '. bağlamda sorular düzeye göre sıralı değil');
      if (len(e) > 330) dprob.push(key + ' ' + n + '. bağlam uzun (' + len(e) + ')'); });
    o.acik.forEach(a => { dt.a++; const ad = a.q.slice(0, 50);
      if (a.k.length < 2) dprob.push(key + ' sözlü soruda ölçüt az: ' + ad);
      if (len(a.q) > 130) dprob.push(key + ' uzun sözlü soru (' + len(a.q) + '): ' + ad);
      if (a.ctx && !ctx[a.ctx]) dprob.push(key + ' sözlü sorunun bağlamında çoktan seçmeli soru yok: ' + ad); });
    const sat = [['', 'tümü'], ['1', 'H'], ['2', 'A'], ['3', 'Ü'], ['b', 'B'], ['a', 'S']].map(([sec, ad]) => {
      const p = sec ? { quiz: o.quiz.filter(q => X.BANK.uyar(q, sec)), pairs: [], groups: [], orders: [], acik: sec === 'a' ? o.acik : [] } : o;
      const j = X.UYGUN.judge([p], { course: b.cid, grade: b.g, text: b.text, kardes: sec ? [] : b.kardes, secim: sec || false });
      const n = sec === 'a' ? p.acik.length : p.quiz.length + (sec ? 0 : o.acik.length), ac = Object.keys(j).filter(id => j[id].ok).length;
      if (n && !ac) dprob.push(key + ' "' + ad + '" türünde ' + n + ' soru var ama şablon açmaya yetmiyor; seçicide gösterilmez');
      return ad + ' ' + d2(n) + '/' + d2(ac); });
    dsat.push(key.padEnd(9) + ' ' + sat.join('  ') + '  bağlam ' + Object.keys(ctx).length);
  });
  if (!dsat.length) return;
  console.log('\n' + baslik + ': ' + dsat.length + ' çıktı, ' + dt.q + ' soru' + (eskiSoru ? ' (yeni ' + dt.yeni + ')' : '') + ', düzey 1-5: ' + dt.lv.slice(1, 6).join(' ') + ', bağlam ' + dt.ctx + ' (' + dt.ctxq + ' soru), sözlü ' + dt.a
    + '; olumsuz köklü soru ' + dt.neg + '; doğru seçeneğin en uzun olduğu oran %' + Math.round(100 * dt.uzun / Math.max(1, dt.yeni)));
  console.log('seçim: soru sayısı/açılan şablon (H hatırlama, A anlama ve uygulama, Ü üst düzey, B bağlam temelli, S sözlü ve açık uçlu)');
  console.log(dsat.join('\n'));
  console.log(dprob.length ? [...new Set(dprob)].join('\n') : baslik + ': sorun yok');
}
const etiketli = Object.keys(bilgi).filter(k => { const o = X.BANK.info(k).ready && X.BANK.get(k, 0); return o && (o.quiz.some(q => q.lv || q.ctx) || o.acik.length); });
turDenet('soru türleri (yayında)', etiketli, k => X.BANK.get(k, 0), null);
const dnm = X.BANK.denemeler();
if (dnm.length) turDenet('denenen içerik (icerik/deneme.js)', dnm,
  k => { X.BANK.DENEME = true; const o = X.BANK.get(k, 0); X.BANK.DENEME = false; return o; },
  k => new Set((X.BANK.get(k, 0) || { quiz: [] }).quiz.map(q => q.q)));
