// Tüm havuzları üretip denetler: node tools/check.js [önek]
const load = require('./load.js');
const files = ['mufredat.js', 'kayit.js', 'data.js', 'data-mat.js', 'data-extra.js', 'icerik/eski.js', 'icerik/mat.js', 'icerik/hb.js', 'icerik/fen.js', 'icerik/sosyal.js', 'icerik/ihvd.js', 'icerik/trafik.js', 'icerik/dkab.js', 'icerik/ing.js', 'icerik/tr.js', 'icerik/sanat.js'];
const X = load(files, ['MUF', 'BANK']);
const pref = process.argv[2] || '';
const tx = x => Array.isArray(x) ? String(x[0]) : String(x);
let tot = 0, ready = 0, kis = 0, deg = 0, prob = [];
const byc = {};
for (const [cid, name, gs] of X.MUF.c) for (const [g, us] of gs) {
  const seen = {}; us.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
  us.forEach((u, ai) => u[1].forEach(([code]) => {
    const key = seen[code] > 1 ? code + '@' + (ai + 1) : code;
    tot++; const k = cid + ' ' + g; byc[k] = byc[k] || [0, 0, 0];
    byc[k][0]++;
    const inf = X.BANK.info(key);
    if (inf.fit === 'degil') { deg++; byc[k][2]++; return; }
    if (!inf.ready) return;
    ready++; byc[k][1]++; if (inf.fit === 'kismen') kis++;
    if (pref && !key.startsWith(pref)) return;
    for (let rep = 0; rep < 3; rep++) {
      const o = X.BANK.get(key);
      const n = [o.quiz.length, o.pairs.length, o.groups.length, o.orders.length];
      const games = (o.quiz.length ? 10 : 0) + (o.pairs.length ? 4 : 0) + (o.groups.length ? 2 : 0) + (o.orders.length ? 1 : 0);
      if (rep === 0 && (o.quiz.length < 6 || games < 14)) prob.push(key + ' az: q' + n[0] + ' p' + n[1] + ' g' + n[2] + ' s' + n[3]);
      o.quiz.forEach(q => { if (q.o.length < 3) prob.push(key + ' 2 seçenek: ' + q.q.slice(0, 50)); if (q.o.some(x => /undefined|NaN|null/.test(tx(x)))) prob.push(key + ' bozuk: ' + q.q.slice(0, 50) + ' ' + q.o.map(tx).join('/')); if (/undefined|NaN/.test(q.q + q.e)) prob.push(key + ' bozuk soru: ' + q.q); });
      o.groups.forEach(gr => { if (gr.i.some(i => i[2] >= gr.c.length || i[2] < 0)) prob.push(key + ' grup dizini'); const cats = new Set(gr.i.map(i => i[2])); if (cats.size < 2) prob.push(key + ' grup tek kategori'); });
      o.orders.forEach(or => { if (or.i.some(i => /undefined|NaN/.test(tx(i)))) prob.push(key + ' sıra bozuk'); });
    }
  }));
}
console.log('toplam', tot, 'hazır', ready, '(kısmen', kis + ')', 'uygun değil', deg);
console.log(Object.entries(byc).map(([k, v]) => k + ':' + v[1] + '/' + v[0] + (v[2] ? ' d' + v[2] : '')).join('  '));
console.log([...new Set(prob)].slice(0, 40).join('\n') || 'sorun yok');
