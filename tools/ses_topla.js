// Seslendirilecek bütün metinleri toplar: node tools/ses_topla.js çıktı.json
// Arayüz cümleleri, oyun tanıtımları ve her öğrenme çıktısının (bütün tohumlarla) soru, seçenek, kart metinleri.
// Çıktı: { items: [{k, t, l}], packs: {paket: [k, ...]} }. Paket = ders-sınıf-tema; arayüz cümleleri "ui" paketindedir.
const fs = require('fs');
const load = require('./load.js');
const files = ['ses.js', 'mufredat.js', 'kayit.js', 'data.js', 'data-mat.js', 'data-extra.js', 'icerik/eski.js', 'icerik/mat.js', 'icerik/hb.js', 'icerik/fen.js', 'icerik/sosyal.js', 'icerik/ihvd.js', 'icerik/trafik.js', 'icerik/dkab.js', 'icerik/ing.js', 'icerik/tr.js', 'icerik/sanat.js'];
const X = load(files, ['MUF', 'BANK', 'sesKey', 'sesMetin', 'sesDil']);
const tx = x => Array.isArray(x) ? String(x[0]) : String(x);
const items = new Map(), packs = {};
function add(pack, t, l) {
  t = X.sesMetin(t);
  if (!t || !/[\p{L}\p{N}]/u.test(t)) return;
  const k = X.sesKey(l, t);
  const e = items.get(k);
  if (e && (e.t !== t || e.l !== l)) throw new Error('anahtar çakışması: ' + t + ' / ' + e.t);
  if (!e) items.set(k, { k, t, l });
  (packs[pack] = packs[pack] || new Set()).add(k);
}
// Arayüz (app.js içindeki sabit cümleler)
const app = fs.readFileSync(__dirname + '/../app.js', 'utf8');
for (const m of app.matchAll(/\{ id: "[^"]+", name: "([^"]+)", desc: "([^"]+)"/g)) add('ui', m[1] + '. ' + m[2], 'tr');
for (const m of app.matchAll(/sayUI\("([^"]+)"\)/g)) add('ui', m[1], 'tr');
// ui("...") ile işaretlenen cümleler: bir tabloda durup sonradan sayUI ile okunanlar (karakter sırası, kazanan, takım yönergeleri).
for (const m of app.matchAll(/\bui\("([^"]+)"\)/g)) add('ui', m[1], 'tr');
// Soru görselindeki metin: uzun metin "Metni dinle" ile, işlem soruyla birlikte okunur (app.js qeEl ile aynı kural).
const isText = e => e.length > 24 && /[a-zçğıöşü]{3,}/i.test(e);
let cikti = 0, bozuk = 0;
for (const [cid, name, gs] of X.MUF.c) for (const [g, us] of gs) {
  const seen = {}; us.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
  us.forEach((u, ai) => u[1].forEach(([code]) => {
    const key = seen[code] > 1 ? code + '@' + (ai + 1) : code;
    const inf = X.BANK.info(key);
    if (!inf.ready) return;
    cikti++;
    const P = cid + '-' + g + '-' + (ai + 1);
    const isGen = !!X.BANK.raw[key].gen;
    const seeds = isGen ? [...Array(X.BANK.SEEDS).keys()] : [0];
    for (const s of seeds) {
      const o = X.BANK.get(key, s);
      if (isGen && s === 0) { X.BANK.get('MAT.1.1.1', 5); if (JSON.stringify(X.BANK.get(key, s)) !== JSON.stringify(o)) { bozuk++; console.error('tohum tutarsız:', key); } }
      const C = t => add(P, t, X.sesDil(o.lang || 'tr', X.sesMetin(t)));
      o.quiz.forEach(q => {
        C(q.q); if (q.so !== 0) q.o.forEach(x => C(tx(x)));
        const e = q.e || '';
        if (isText(e)) C(e); else if (/\d/.test(e)) C(e);
      });
      o.pairs.forEach(p => { C(tx(p[0])); C(tx(p[1])); });
      if (o.pairHint) C(o.pairHint);
      o.groups.forEach(gr => { C(gr.t); gr.i.forEach(i => C(i[0])); gr.c.forEach(c => add(P, 'Yalnızca "' + c[0] + '" olanlara dokun.', 'tr')); });
      o.orders.forEach(or => { C(or.t); or.i.forEach(i => C(tx(i))); });
    }
  }));
}
const out = { items: [...items.values()], packs: Object.fromEntries(Object.entries(packs).map(([p, s]) => [p, [...s]])) };
fs.writeFileSync(process.argv[2] || '/tmp/ses_liste.json', JSON.stringify(out));
const by = {}; out.items.forEach(x => { by[x.l] = (by[x.l] || 0) + 1; });
const refs = Object.values(out.packs).reduce((a, s) => a + s.length, 0);
console.log('çıktı', cikti, 'benzersiz ses', out.items.length, JSON.stringify(by), 'paket', Object.keys(out.packs).length, 'paket içi toplam', refs, 'karakter', out.items.reduce((a, x) => a + x.t.length, 0), 'tohum tutarsız', bozuk);
