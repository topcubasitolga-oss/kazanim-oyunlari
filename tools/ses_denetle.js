// Hazır seslerin eksiksiz olduğunu denetler: node tools/ses_denetle.js ses_liste.json
// Her temanın dizininde (ses/i/<tema>.json) o temada okunacak bütün metinlerin anahtarı ve paket içindeki yeri bulunmalı.
const fs = require('fs'), path = require('path');
const L = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const dir = path.join(__dirname, '..', 'ses');
const item = new Map(L.items.map(x => [x.k, x]));
let eksik = 0, toplam = 0, bozuk = 0;
const boy = {};
for (const [area, ks] of Object.entries(L.packs)) {
  // Deneme paketleri (deneme-ui, deneme-<ders>-<sınıf>-<tema>) tek dizini paylaşır: ses/i/deneme.json.
  const f = path.join(dir, 'i', (/^deneme(-|$)/.test(area) ? 'deneme' : area) + '.json');
  if (!fs.existsSync(f)) { console.log('dizin yok:', area); eksik += ks.length; continue; }
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const keys = j.k ? j.k.split(' ') : [];
  const m = new Map(keys.map((k, i) => [k, [j.p[j.d[3 * i]], j.d[3 * i + 1], j.d[3 * i + 2]]]));
  for (const k of ks) {
    toplam++;
    const loc = m.get(k);
    if (!loc) { eksik++; if (eksik <= 15) console.log('eksik:', area, item.get(k).l, JSON.stringify(item.get(k).t).slice(0, 80)); continue; }
    const pf = path.join(dir, 'p', loc[0] + '.mp3');
    boy[pf] = boy[pf] || fs.statSync(pf).size;
    if (loc[1] + loc[2] > boy[pf] || loc[2] < 200) bozuk++;
  }
}
// Paketteki her ses bir MP3 çerçevesiyle başlamalı (0xFF 0xE? / 0xF?).
let cerceve = 0;
for (const f of fs.readdirSync(path.join(dir, 'i'))) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, 'i', f), 'utf8'));
  const fds = {};
  for (let i = 0; i < j.d.length; i += 3) {
    const p = j.p[j.d[i]], o = j.d[i + 1];
    fds[p] = fds[p] || fs.openSync(path.join(dir, 'p', p + '.mp3'), 'r');
    const b = Buffer.alloc(2); fs.readSync(fds[p], b, 0, 2, o);
    if (!(b[0] === 0xff && (b[1] & 0xe0) === 0xe0)) cerceve++;
  }
  Object.values(fds).forEach(fd => fs.closeSync(fd));
}
console.log('metin', toplam, 'eksik', eksik, 'bozuk aralık', bozuk, 'çerçeve hatası', cerceve);
process.exit(eksik || bozuk || cerceve ? 1 : 0);
