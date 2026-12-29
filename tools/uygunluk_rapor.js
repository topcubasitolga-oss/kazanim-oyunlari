// Şablon uygunluk raporu: her öğrenme çıktısında hangi şablonların açıldığını ve gizlenenlerin nedenini listeler.
// node tools/uygunluk_rapor.js [rapor.csv]
const fs = require('fs');
const load = require('./load.js');
const files = ['ses.js', 'mufredat.js', 'kayit.js', 'uygunluk.js', 'data.js', 'data-mat.js', 'data-extra.js', 'icerik/eski.js', 'icerik/mat.js', 'icerik/hb.js', 'icerik/fen.js', 'icerik/sosyal.js', 'icerik/ihvd.js', 'icerik/trafik.js', 'icerik/dkab.js', 'icerik/ing.js', 'icerik/tr.js', 'icerik/sanat.js', 'icerik/deneme.js'];
const X = load(files, ['MUF', 'BANK', 'UYGUN']);
// Deneme şablonları (ör. Anlat Bakalım) olağan modda yargılanmaz; rapor olağan modu gösterir.
const IDS = Object.keys(X.UYGUN.RULES).filter(id => !X.UYGUN.RULES[id].deneme);
const NAMES = { test: 'Bil Bakalım', kutu: 'Kutuyu Aç', balon: 'Balon Patlat', esle: 'Eşleştir', hafiza: 'Hafıza Kartları', grup: 'Grupla', cark: 'Çarkıfelek', dy: 'Doğru mu Yanlış mı', zirve: 'Zirve Yarışması', yarisma: 'Bilgi Yarışması', bul: 'Eşini Bul', kart: 'Bilgi Kartları', kostebek: 'Köstebek Vur', sirala: 'Sırala', labirent: 'Labirent', meyve: 'Uçan Meyve' };
const rows = [];
for (const [cid, cname, gs] of X.MUF.c) for (const [g, us] of gs) {
  const seen = {}; us.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
  us.forEach((u, ai) => { const hazir = u[1].map(([c]) => { const k = seen[c] > 1 ? c + '@' + (ai + 1) : c; return X.BANK.info(k).ready ? { code: c, key: k, pool: X.BANK.get(k, 0) } : null; });
   u[1].forEach(([code, text]) => {
    const key = seen[code] > 1 ? code + '@' + (ai + 1) : code;
    const inf = X.BANK.info(key);
    if (!inf.ready) return;
    const gen = !!X.BANK.raw[key].gen;
    const pools = []; for (let s = 0; s < (gen ? X.BANK.SEEDS : 1); s++) pools.push(X.BANK.get(key, s));
    const j = X.UYGUN.judge(pools, { course: cid, grade: g, text, kardes: hazir.filter(r => r && r.key !== key) });
    rows.push({ key, ders: cid, sinif: g, tema: ai + 1, cikti: text, fit: pools[0].fit, j });
  }); });
}
const per = {}; IDS.forEach(id => { per[id] = 0; });
rows.forEach(r => IDS.forEach(id => { if (r.j[id].ok) per[id]++; }));
const main = require.main === module;
if (main) console.log('hazır çıktı', rows.length);
if (main) console.log('şablon başına açık çıktı:', IDS.map(id => id + ' ' + per[id]).join(' · '));
const dist = {}; rows.forEach(r => { const n = IDS.filter(id => r.j[id].ok).length; dist[n] = (dist[n] || 0) + 1; });
if (main) console.log('çıktı başına açık şablon sayısı:', Object.keys(dist).sort((a, b) => a - b).map(n => n + ':' + dist[n]).join(' '));
const byC = {}; rows.forEach(r => { const c = byC[r.ders] = byC[r.ders] || { n: 0, s: 0 }; c.n++; c.s += IDS.filter(id => r.j[id].ok).length; });
if (main) console.log('ders ortalaması:', Object.keys(byC).map(c => c + ' ' + (byC[c].s / byC[c].n).toFixed(1)).join(' · '));
const few = rows.filter(r => IDS.filter(id => r.j[id].ok).length < 4);
if (main && few.length) console.log('4ten az şablonlu çıktı:', few.map(r => r.key).join(', '));
if (main && process.argv[2]) {
  const q = s => '"' + String(s).replace(/"/g, '""') + '"';
  const head = ['Kod', 'Ders', 'Sınıf', 'Tema/Alan', 'Öğrenme çıktısı', 'Uygunluk', 'Açık şablon sayısı', 'Açık şablonlar', 'Gizlenen şablonlar ve nedenleri'];
  const lines = [head.map(q).join(',')].concat(rows.map(r => {
    const on = IDS.filter(id => r.j[id].ok), off = IDS.filter(id => !r.j[id].ok);
    return [r.key, r.ders, r.sinif, r.tema, r.cikti, r.fit === 'kismen' ? 'Kısmen uygun' : 'Uygun', on.length, on.map(id => NAMES[id]).join('; '),
      off.map(id => NAMES[id] + ': ' + r.j[id].why).join(' | ')].map(q).join(',');
  }));
  fs.writeFileSync(process.argv[2], '﻿' + lines.join('\n') + '\n');
  console.log('yazıldı', process.argv[2]);
}
module.exports = rows;
