// Tüm havuzları üretip denetler: node tools/check.js [önek]
const load = require('./load.js');
const files = ['mufredat.js', 'kayit.js', 'uygunluk.js', 'data.js', 'data-mat.js', 'data-extra.js', 'icerik/eski.js', 'icerik/mat.js', 'icerik/hb.js', 'icerik/fen.js', 'icerik/sosyal.js', 'icerik/ihvd.js', 'icerik/trafik.js', 'icerik/dkab.js', 'icerik/ing.js', 'icerik/tr.js', 'icerik/sanat.js'];
const X = load(files, ['MUF', 'BANK', 'UYGUN']);
const pref = process.argv[2] || '';
const tx = x => Array.isArray(x) ? String(x[0]) : String(x);
let tot = 0, ready = 0, kis = 0, deg = 0, prob = [];
const yaris = { zirve: 0, yarisma: 0, ek: { zirve: 0, yarisma: 0 } };
const byc = {};
for (const [cid, name, gs] of X.MUF.c) for (const [g, us] of gs) {
  const seen = {}; us.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
  us.forEach((u, ai) => { const hazir = u[1].map(([c]) => { const k = seen[c] > 1 ? c + '@' + (ai + 1) : c; return X.BANK.info(k).ready ? { code: c, key: k, pool: X.BANK.get(k, 0) } : null; });
   u[1].forEach(([code, text]) => {
    const key = seen[code] > 1 ? code + '@' + (ai + 1) : code;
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
