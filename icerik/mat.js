/* Matematik 1-4. sınıf. Sorular her açılışta kurala göre yeniden üretilir.
   Sayı sınırları öğretim programındaki öğrenme çıktılarından alınmıştır (2. sınıf 100, 3. sınıf 1000, 4. sınıf altı basamak). */
(function () {
  const R = n => Math.floor(Math.random() * n), ri = (a, b) => a + R(b - a + 1);
  const pick = a => a[R(a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const F = n => Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(n);
  function many(n, fn) {
    const out = [], seen = new Set();
    for (let t = 0; out.length < n && t < n * 40; t++) {
      const x = fn(); if (!x) continue;
      const k = JSON.stringify(x.q !== undefined ? [x.q, x.e, x.o && x.o[0]] : x);
      if (seen.has(k)) continue; seen.add(k); out.push(x);
    }
    return out;
  }
  // doğru cevap + iki yakın çeldirici (doğru cevap ilk sırada)
  function near(ans, lo, hi, sp) {
    sp = sp || 1;
    const c = shuf([ans + sp, ans - sp, ans + 2 * sp, ans - 2 * sp, ans + 1, ans - 1, ans + 10, ans - 10]).filter(x => x >= lo && x <= hi && x !== ans);
    const w = [...new Set(c)].slice(0, 2);
    while (w.length < 2) { const x = ri(lo, hi); if (x !== ans && !w.includes(x)) w.push(x); }
    return [ans].concat(w);
  }
  const N = (q, e, ans, lo, hi, sp, unit) => ({ q, e, o: near(ans, lo, hi, sp).map(x => F(x) + (unit || "")) });
  const Q = (q, e, ans, wrong) => { const w = [...new Set(wrong.map(String))].filter(x => x !== String(ans)); return { q, e, o: [ans].concat(shuf(w).slice(0, 2)) }; };
  const P = (a, b) => [a, b];
  const rep = (e, n, row) => { row = row || 10; let s = ""; for (let i = 0; i < n; i++) s += e + ((i + 1) % row === 0 && i + 1 < n ? "\n" : ""); return s; };
  const BIR = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"];
  const ON = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"];
  const yuz = n => { const y = Math.floor(n / 100), o = Math.floor(n % 100 / 10), b = n % 10; return [y ? (y > 1 ? BIR[y] + " " : "") + "yüz" : "", ON[o], BIR[b]].filter(Boolean).join(" "); };
  const yaz = n => { if (!n) return "sıfır"; const b = Math.floor(n / 1000), k = n % 1000; return [b ? (b > 1 ? yuz(b) + " " : "") + "bin" : "", yuz(k)].filter(Boolean).join(" "); };
  const blocks = n => [rep("💯", Math.floor(n / 100), 5), rep("🔟", Math.floor(n % 100 / 10), 5), rep("🟡", n % 10, 5)].filter(Boolean).join("\n");
  const distinct = (k, lo, hi) => { const s = new Set(); while (s.size < k) s.add(ri(lo, hi)); return [...s]; };
  const asc = a => a.slice().sort((x, y) => x - y);
  // iki kategoriden eşit sayıda grup kartı: gen() -> [metin, görsel, kategori]
  function bal(n, gen) {
    const out = [], c = [0, 0], seen = new Set();
    for (let t = 0; out.length < n && t < 400; t++) { const x = gen(); if (!x || seen.has(x[0]) || c[x[2]] >= n / 2) continue; seen.add(x[0]); c[x[2]]++; out.push(x); }
    return shuf(out);
  }
  const NAMES = [["Ali", "Ali'nin"], ["Elif", "Elif'in"], ["Mert", "Mert'in"], ["Zeynep", "Zeynep'in"], ["Can", "Can'ın"], ["Ece", "Ece'nin"], ["Deniz", "Deniz'in"], ["Ayşe", "Ayşe'nin"], ["Emir", "Emir'in"], ["Defne", "Defne'nin"], ["Yusuf", "Yusuf'un"], ["Ela", "Ela'nın"], ["Kerem", "Kerem'in"], ["Arda", "Arda'nın"], ["Nil", "Nil'in"], ["Ömer", "Ömer'in"]];
  const ITEMS = [["bilye", "bilyesi", "🔵"], ["kalem", "kalemi", "✏️"], ["kitap", "kitabı", "📘"], ["elma", "elması", "🍎"], ["çıkartma", "çıkartması", "⭐"], ["balon", "balonu", "🎈"], ["ceviz", "cevizi", "🌰"], ["kart", "kartı", "🃏"], ["kurabiye", "kurabiyesi", "🍪"], ["misket", "misketi", "🟢"]];
  const OPS = [["Toplama", "➕"], ["Çıkarma", "➖"], ["Çarpma", "✖️"], ["Bölme", "➗"]];
  const opQ = (q, k) => ({ q: q + " Hangi işlemle çözülür?", e: "🤔", o: [OPS[k]].concat(shuf(OPS.filter((_, i) => i !== k)).slice(0, 2)) });

  /* ----- sayılar ----- */
  function represent(max) {
    const lo = max <= 100 ? 10 : max <= 1000 ? 100 : 1000;
    const quiz = many(6, () => { const n = ri(lo, max); return { q: "Hangisi \"" + yaz(n) + "\" sayısıdır?", e: "🔢", o: near(n, lo, max, n > 999 ? 1000 : n > 99 ? 100 : 10).map(F) }; })
      .concat(many(6, () => { const n = ri(lo, max); const w = near(n, lo, max, n > 99 ? 10 : 1).slice(1); return { q: F(n) + " sayısı nasıl okunur?", e: "🗣️", o: [yaz(n)].concat(w.map(yaz)) }; }));
    if (max <= 1000) quiz.push(...many(6, () => { const n = ri(lo, Math.min(max, 999)); return { q: "Blokların gösterdiği sayı kaç?", e: blocks(n), o: near(n, lo, max, n > 99 ? 10 : 1).map(F) }; }));
    const ps = distinct(6, lo, max).map(n => P(F(n), yaz(n)));
    const mid = max <= 100 ? 50 : max <= 1000 ? 500 : 50000;
    return { quiz, pairs: ps, pairHint: "Sayıyı okunuşuyla eşleştir.",
      groups: [{ t: F(mid) + "'den küçük mü, büyük mü?", c: [[F(mid) + "'den küçük", "⬇️"], [F(mid) + "'den büyük", "⬆️"]], i: bal(8, () => { const n = ri(lo, max); return n === mid ? null : [F(n), "", n < mid ? 0 : 1]; }) }],
      orders: [1, 2, 3].map(() => ({ t: "Küçükten büyüğe sırala.", i: asc(distinct(4, lo, max)).map(n => [F(n), ""]) })) };
  }
  function place(max) {
    const lo = max <= 100 ? 10 : max <= 1000 ? 100 : 1000;
    const names = ["birler", "onlar", "yüzler", "binler", "on binler", "yüz binler"];
    const digits = n => String(n).split("").reverse().map(Number);
    const quiz = many(7, () => { const n = ri(lo, max); const d = digits(n); const k = R(d.length); return { q: F(n) + " sayısının " + names[k] + " basamağındaki rakam kaç?", e: "🔍", o: [String(d[k])].concat(shuf([...new Set(d.filter(x => x !== d[k]).concat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== d[k])))]).slice(0, 2).map(String)) }; })
      .concat(many(6, () => { const n = ri(lo, max); const d = digits(n); const k = ri(1, d.length - 1); const val = d[k] * Math.pow(10, k); if (!d[k] || d.filter(x => x === d[k]).length > 1) return null; return { q: F(n) + " sayısında " + d[k] + " rakamının basamak değeri kaç?", e: "💡", o: [F(val), F(d[k]), F(d[k] * Math.pow(10, k === 1 ? 2 : k - 1))] }; }))
      .concat(many(6, () => { const n = ri(lo, max); const d = digits(n); const parts = d.map((x, i) => x * Math.pow(10, i)).reverse().filter(Boolean); const w1 = n + Math.pow(10, R(d.length)); return { q: "Hangi sayı " + parts.map(F).join(" + ") + " biçiminde çözümlenir?", e: "🧩", o: [F(n), F(w1 > max ? n - Math.pow(10, R(d.length)) : w1), F(Number(String(n).split("").reverse().join("")) === n ? n + 1 : Number(String(n).split("").reverse().join("")))] }; }));
    const pairs = distinct(6, lo, max).map(n => { const d = digits(n); return P(F(n), d.map((x, i) => x * Math.pow(10, i)).reverse().filter(Boolean).map(F).join(" + ")); });
    const k = max <= 100 ? 1 : 2;
    const tgt = ri(1, 9);
    const gi = bal(8, () => { let n = ri(lo, max); if (R(2)) { const d = digits(n); n = n - d[k] * Math.pow(10, k) + tgt * Math.pow(10, k); } return n >= lo && n <= max ? [F(n), "", digits(n)[k] === tgt ? 0 : 1] : null; });
    return { quiz, pairs, pairHint: "Sayıyı çözümlenmiş biçimiyle eşleştir.",
      groups: [{ t: names[k][0].toLocaleUpperCase("tr") + names[k].slice(1) + " basamağında " + tgt + " var mı?", c: [["Var", "✅"], ["Yok", "❌"]], i: gi }],
      orders: [1, 2].map(() => ({ t: "Büyükten küçüğe sırala.", i: asc(distinct(4, lo, max)).reverse().map(n => [F(n), ""]) })) };
  }
  function ordering(max) {
    const lo = max <= 100 ? 0 : max <= 1000 ? 100 : 1000;
    const quiz = many(5, () => { const s = distinct(3, lo, max); const big = R(2); const a = asc(s); const ans = big ? a[2] : a[0]; return { q: big ? "Hangisi en büyük?" : "Hangisi en küçük?", e: big ? "⬆️" : "⬇️", o: [F(ans)].concat(s.filter(x => x !== ans).map(F)) }; })
      .concat(many(5, () => { const n = ri(lo + 1, max - 1); const b = R(2); return { q: F(n) + " sayısından hemen " + (b ? "sonra" : "önce") + " gelen sayı hangisi?", e: b ? "➡️" : "⬅️", o: [F(b ? n + 1 : n - 1), F(b ? n - 1 : n + 1), F(b ? n + 10 : n - 10)] }; }))
      .concat(many(5, () => { const a = ri(lo, max), b = ri(lo, max); const s = a < b ? "<" : a > b ? ">" : "="; return { q: "Doğru sembol hangisi?", e: F(a) + "  ?  " + F(b), o: [s].concat(["<", ">", "="].filter(x => x !== s)) }; }))
      .concat(many(4, () => { const a = ri(lo, max - 20), b = a + ri(4, 15); const n = ri(a + 1, b - 1); return { q: F(a) + " ile " + F(b) + " arasında olan sayı hangisi?", e: "↔️", o: [F(n), F(b + ri(1, 9)), F(Math.max(lo, a - ri(1, 9)))] }; }));
    return { quiz,
      pairs: many(6, () => { const n = ri(lo + 1, max - 1); return P(F(n) + " sayısından önce", F(n - 1)); }),
      pairHint: "Sayıdan hemen önce gelen sayıyı bul.",
      groups: [(() => { const m = max <= 100 ? 50 : max <= 1000 ? 500 : 500000; return { t: F(m) + " sayısından küçük mü, büyük mü?", c: [["Küçük", "⬇️"], ["Büyük", "⬆️"]], i: bal(8, () => { const n = ri(lo, max); return n === m ? null : [F(n), "", n < m ? 0 : 1]; }) }; })()],
      orders: [0, 1, 2].map(k => { const a = asc(distinct(4, lo, max)); return k === 1 ? { t: "Büyükten küçüğe sırala.", i: a.reverse().map(n => [F(n), ""]) } : { t: "Küçükten büyüğe sırala.", i: a.map(n => [F(n), ""]) }; }) };
  }
  function rhythm(steps, max, word) {
    const W = { 2: "İkişer", 3: "Üçer", 4: "Dörder", 5: "Beşer", 6: "Altışar", 7: "Yedişer", 8: "Sekizer", 9: "Dokuzar", 10: "Onar", 25: "Yirmi beşer", 50: "Ellişer", 100: "Yüzer", 1000: "Biner" };
    const seq = (s, up) => { const len = 4; const a = s * ri(0, Math.floor(max / s) - len); const v = Array.from({ length: len }, (_, i) => a + i * s); return up ? v : v.reverse(); };
    const quiz = many(12, () => { const s = pick(steps), up = R(3) > 0; const v = seq(s, up); const nx = up ? v[3] + s : v[3] - s; if (nx < 0 || nx > max) return null;
      return { q: W[s] + (up ? " ileri" : " geri") + " sayıyoruz. Sıradaki sayı kaç?", e: v.map(F).join(" · ") + " · ?", o: [F(nx), F(up ? nx + 1 : nx - 1), F(up ? v[3] + s + s : v[3])] }; })
      .concat(many(4, () => { const s = pick(steps); const v = seq(s, true); return { q: "Bu sayılar kaçar kaçar artıyor?", e: v.map(F).join(" · "), o: [String(s)].concat(shuf(steps.concat([1, 2, 5, 10]).filter(x => x !== s)).slice(0, 2).map(String)) }; }));
    return { quiz,
      pairs: shuf(steps).slice(0, 6).map(s => { const a = s * ri(1, 6); return P(F(a) + " → " + F(a + s) + " → ?", F(a + 2 * s)); }).filter((p, i, A) => A.findIndex(x => x[1] === p[1]) === i),
      pairHint: "Ritmik saymada sıradaki sayıyı bul.",
      groups: [(() => { const s = pick(steps.filter(x => x <= 10)); return { t: W[s].toLocaleLowerCase("tr") + " sayarken söylenir mi?", c: [["Söylenir", "🗣️"], ["Söylenmez", "🤐"]], i: bal(8, () => { const n = R(2) ? s * ri(1, 12) : ri(1, s * 12); return [F(n), "", n % s === 0 ? 0 : 1]; }) }; })()],
      orders: [1, 2, 3].map(() => { const s = pick(steps), up = R(2) > 0; return { t: W[s] + (up ? " ileri" : " geri") + " sayarak sırala.", i: seq(s, up).map(n => [F(n), ""]) }; }) };
  }
  function patterns(level) {
    const SH = [["🔺", "🟦", "⚪"], ["🍎", "🍐", "🍊"], ["⭐", "🌙", "☀️"], ["🐱", "🐶", "🐭"], ["🟥", "🟩", "🟨"]];
    const KIND = [[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 2], [0, 0, 1, 1]];
    const quiz = many(6, () => { const s = pick(SH), k = pick(KIND); const n = k.length * 2 + R(k.length); const v = Array.from({ length: n }, (_, i) => s[k[i % k.length]]); const ans = s[k[n % k.length]];
      return { q: "Örüntüde sıradaki hangisi?", e: v.join("") + "❓", o: [ans].concat(s.filter(x => x !== ans)).slice(0, 3) }; })
      .concat(many(6, () => { const d = pick(level < 3 ? [2, 3, 5, 10] : level < 4 ? [3, 4, 5, 6, 25, 50] : [6, 7, 8, 9, 12, 15, 25, 125]); const up = R(2) > 0; const top = level < 3 ? 100 : level < 4 ? 1000 : 10000; const a = up ? ri(0, top - 5 * d) : ri(5 * d, top); const v = [0, 1, 2, 3].map(i => up ? a + i * d : a - i * d);
        return { q: "Örüntüde sıradaki sayı kaç?", e: v.map(F).join(" · ") + " · ?", o: near(up ? v[3] + d : v[3] - d, 0, top + d, d === 1 ? 2 : 1).map(F) }; }))
      .concat(many(5, () => { const d = pick([2, 3, 4, 5, 10]); const up = R(2) > 0; const a = up ? ri(1, 30) : ri(40, 90); const v = [0, 1, 2, 3].map(i => up ? a + i * d : a - i * d);
        return { q: "Örüntünün kuralı nedir?", e: v.join(" · "), o: [dagit(d) + " " + (up ? "artıyor" : "azalıyor"), dagit(d) + " " + (up ? "azalıyor" : "artıyor"), dagit(d + 1) + " " + (up ? "artıyor" : "azalıyor")] }; }));
    if (level >= 2) quiz.push(...many(4, () => { const k = ri(2, 5), step = ri(2, 4); const v = [0, 1, 2].map(i => k + i * step); return { q: "Şekil örüntüsünde her adımda kare sayısı artıyor. 4. adımda kaç kare olur?", e: v.map(n => rep("🟦", n, 20)).join("  |  "), o: near(k + 3 * step, 1, 40, step).map(String) }; }));
    const gi = [];
    while (gi.length < 8) { const d = ri(2, 9), up = R(2) > 0, a = up ? ri(1, 20) : ri(40, 80); const v = [0, 1, 2, 3].map(i => up ? a + i * d : a - i * d).join("-"); if (!gi.some(x => x[0] === v)) gi.push([v, "", up ? 0 : 1]); }
    return { quiz,
      pairs: many(6, () => { const d = ri(2, 10), a = ri(1, 40); return P([a, a + d, a + 2 * d].join(", ") + ", ?", String(a + 3 * d)); }),
      pairHint: "Örüntüyü sıradaki sayıyla eşleştir.",
      groups: [{ t: "Artan mı, azalan mı?", c: [["Artan örüntü", "📈"], ["Azalan örüntü", "📉"]], i: gi }],
      orders: [1, 2].map(() => { const d = ri(2, 9), a = ri(1, 30); return { t: "Artan örüntüyü sırala.", i: [0, 1, 2, 3].map(i => [String(a + i * d), ""]) }; }) };
  }
  // dağıtma eki: 2'şer, 3'er, 6'şar, 9'ar ...
  function dagit(n) { const w = yaz(n).split(" ").pop(); const v = (w.match(/[aeıioöuü]/g) || ["e"]).pop(); const back = /[aıou]/.test(v); return n + "'" + (/[aeıioöuü]$/.test(w) ? "ş" : "") + (back ? "ar" : "er"); }
  function estimate(max) {
    const E = ["⭐", "🍓", "🐞", "🔵", "🌼", "🍪"];
    const quiz = many(10, () => { const n = ri(max <= 50 ? 12 : 25, max); const t = Math.round(n / 10) * 10; return { q: "Saymadan tahmin et. Yaklaşık kaç tane var?", e: rep(pick(E), n, 10), o: [String(t)].concat(shuf([t - 20, t + 20, t - 10, t + 10, t + 30].filter(x => x > 0 && x !== t && x <= max + 20)).slice(0, 2).map(String)) }; })
      .concat(many(6, () => { const n = ri(11, max - 1); if (n % 10 === 5) return null; const t = Math.round(n / 10) * 10; return { q: n + " sayısı hangi onluğa daha yakın?", e: "🎯", o: [String(t), String(t === Math.floor(n / 10) * 10 ? t + 10 : t - 10), String(t + 20 > max + 10 ? t - 20 : t + 20)] }; }));
    return { quiz,
      pairs: shuf(Array.from({ length: Math.floor(max / 10) - 1 }, (_, i) => (i + 1) * 10)).slice(0, 6).map(t => { const n = t + pick([-4, -3, -2, -1, 1, 2, 3, 4]); return P(String(n), "yaklaşık " + t); }),
      pairHint: "Sayıyı en yakın onluğuyla eşleştir.",
      groups: [{ t: "Hangi onluğa daha yakın?", c: [["20'ye yakın", "2️⃣"], ["40'a yakın", "4️⃣"]], i: shuf([16, 18, 19, 21, 23, 24, 36, 37, 39, 41, 42, 44]).slice(0, 8).map(n => [String(n), "", n < 30 ? 0 : 1]) }] };
  }

  /* ----- kesirler ----- */
  const BOX = (n, k) => rep("🟦", k, 20) + rep("⬜", n - k, 20);
  function halves() {
    const quiz = [
      Q("Bir bütünde kaç yarım vardır?", "🍕", "2", ["4", "1"]),
      Q("Bir bütünde kaç çeyrek vardır?", "🍕", "4", ["2", "3"]),
      Q("İki çeyrek kaç yarım eder?", "◐", "1 yarım", ["2 yarım", "1 bütün"]),
      Q("Dört çeyrek ne eder?", "🍰", "1 bütün", ["1 yarım", "2 bütün"]),
      Q("Bir elmayı iki eş parçaya böldük. Her parça nedir?", "🍎", "Yarım", ["Çeyrek", "Bütün"]),
      Q("Bir pastayı dört eş parçaya böldük. Bir parça nedir?", "🎂", "Çeyrek", ["Yarım", "Bütün"]),
      Q("Hangisi daha büyük?", "⚖️", "Yarım", ["Çeyrek", "İkisi eşit"]),
      Q("Hangisi en büyük?", "⚖️", "Bütün", ["Yarım", "Çeyrek"]),
      Q("Bölünen parçalar nasıl olmalı?", "✂️", "Eş büyüklükte", ["Farklı büyüklükte", "Rastgele"])
    ].concat(many(6, () => { const k = pick([2, 4]); const n = k * ri(1, 5); return { q: n + " cevizin " + (k === 2 ? "yarısı" : "çeyreği") + " kaç tanedir?", e: rep("🌰", n, 10), o: near(n / k, 1, 20, 1).map(String) }; }));
    return { quiz,
      pairs: [P("Bütün", "4 çeyrek"), P("Yarım", "2 çeyrek"), P("1 bütün", "2 yarım"), P("8'in yarısı", "4"), P("8'in çeyreği", "2"), P("12'nin yarısı", "6"), P("20'nin çeyreği", "5")],
      groups: [{ t: "Kaç eş parçaya bölündü?", c: [["Yarım (2 parça)", "◐"], ["Çeyrek (4 parça)", "◔"]], i: [["Elmayı ikiye böldüm", "🍎", 0], ["Pizzayı dörde böldüm", "🍕", 1], ["Ekmeği ikiye böldüm", "🍞", 0], ["Kâğıdı dörde katladım", "📄", 1], ["Portakalı ikiye kestim", "🍊", 0], ["Pastayı dörde böldüm", "🎂", 1], ["Simidi ikiye böldüm", "🥯", 0], ["Karpuzu dörde kestim", "🍉", 1]] }],
      orders: [{ t: "Küçükten büyüğe sırala.", i: [["Çeyrek", "◔"], ["Yarım", "◐"], ["Bütün", "⚫"]] }, { t: "Büyükten küçüğe sırala.", i: [["Bütün", "⚫"], ["Yarım", "◐"], ["Çeyrek", "◔"]] }] };
  }
  function fracModels(mode) {
    const quiz = [];
    if (mode === "yarim") {
      quiz.push(...many(8, () => { const n = pick([2, 4]); const k = ri(1, n); const ans = k + "/" + n; const w = [(n - k) + "/" + n, k + "/" + (2 * n), n + "/" + k, (k % n + 1) + "/" + n].filter((x, i, A) => x !== ans && !/^0\//.test(x) && A.indexOf(x) === i); return { q: "Boyalı kısmı gösteren kesir hangisi?", e: BOX(n, k), o: [ans].concat(w.slice(0, 2)) }; }));
      quiz.push(Q("Yarım kesirle nasıl gösterilir?", "◐", "1/2", ["1/4", "2/1"]), Q("Çeyrek kesirle nasıl gösterilir?", "◔", "1/4", ["1/2", "4/1"]), Q("Bütün kaç çeyrektir?", "⚫", "4/4", ["1/4", "2/4"]), Q("2/4 kaç yarıma eşittir?", "◐", "1 yarım", ["2 yarım", "1 çeyrek"]));
    } else if (mode === "birim") {
      quiz.push(...many(10, () => { const n = ri(2, 10); return { q: "Bir bütün " + n + " eş parçaya bölündü. Bir parça kaçta kaçtır?", e: BOX(n, 1), o: ["1/" + n, "1/" + (n + 1), n + "/1"] }; }));
      quiz.push(Q("Birim kesrin payı kaçtır?", "🧩", "1", ["2", "Paydası kadar"]), Q("Hangisi birim kesirdir?", "🧩", "1/6", ["2/6", "6/1"]), Q("1/5 kesrinde bütün kaç eş parçaya bölünmüştür?", "🍫", "5", ["1", "6"]));
    } else {
      quiz.push(...many(8, () => { const n = ri(3, 10), k = ri(1, n - 1); const t = R(2); return { q: k + "/" + n + " kesrinde " + (t ? "pay" : "payda") + " kaçtır?", e: k + "/" + n, o: t ? [String(k), String(n), String(k + n)] : [String(n), String(k), String(n - k === n ? n + 1 : n + 1)] }; }));
      quiz.push(...many(6, () => { const n = ri(3, 8), k = ri(1, n - 1); return { q: "Boyalı parçaları gösteren kesir hangisi?", e: BOX(n, k), o: [k + "/" + n, (n - k) + "/" + n === k + "/" + n ? (k + 1) + "/" + n : (n - k) + "/" + n, n + "/" + k] }; }));
      quiz.push(Q("Payda neyi gösterir?", "🍫", "Bütünün kaç eş parçaya bölündüğünü", ["Alınan parça sayısını", "Bütünün rengini"]), Q("Pay neyi gösterir?", "🍫", "Kaç parçanın alındığını", ["Toplam parça sayısını", "Bütünün büyüklüğünü"]));
    }
    return { quiz,
      pairs: shuf([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [2, 5], [3, 5], [1, 6]]).slice(0, 6).map(([k, n]) => P(BOX(n, k), k + "/" + n)),
      pairHint: "Modeli kesriyle eşleştir.",
      groups: [{ t: "Birim kesir mi?", c: [["Birim kesir", "1️⃣"], ["Birim kesir değil", "🔢"]], i: shuf(["1/2", "1/3", "1/5", "1/8", "1/10", "2/3", "3/4", "2/5", "5/8", "4/9"]).slice(0, 8).map(f => [f, "", f[0] === "1" && f[1] === "/" ? 0 : 1]) }],
      orders: [{ t: "Küçükten büyüğe sırala.", i: [["1/8", ""], ["1/4", ""], ["1/2", ""], ["1", ""]] }, { t: "Bütün 6 eş parça. Küçükten büyüğe sırala.", i: [["1/6", ""], ["2/6", ""], ["4/6", ""], ["6/6", ""]] }] };
  }
  function frac4(mode) {
    const quiz = [];
    let groups = [], pairs = [], orders = [];
    if (mode === "tur") {
      quiz.push(...many(10, () => { const n = ri(2, 9); const t = R(3); const k = t === 0 ? ri(1, n - 1) : t === 1 ? ri(n + 1, 3 * n) : 0;
        if (t === 2) { const w = ri(1, 3), r = ri(1, n - 1); return { q: w + " tam " + r + "/" + n + " hangi kesre eşittir?", e: w + " " + r + "/" + n, o: [(w * n + r) + "/" + n, (w + r) + "/" + n, (w * r + n) + "/" + n] }; }
        return { q: k + "/" + n + " hangi tür kesirdir?", e: k + "/" + n, o: t === 0 ? ["Basit kesir", "Bileşik kesir", "Tam sayılı kesir"] : ["Bileşik kesir", "Basit kesir", "Birim kesir"] }; }));
      groups = [{ t: "Basit mi, bileşik mi?", c: [["Basit kesir", "🔹"], ["Bileşik kesir", "🔷"]], i: shuf(["2/5", "3/7", "1/4", "5/8", "7/4", "9/5", "6/6", "11/3", "4/9", "8/3"]).slice(0, 8).map(f => { const [a, b] = f.split("/").map(Number); return [f, "", a < b ? 0 : 1]; }) }];
      pairs = shuf([[1, 1, 2], [1, 2, 3], [2, 1, 4], [1, 3, 5], [2, 2, 3], [3, 1, 2], [1, 1, 6]]).slice(0, 6).map(([w, r, n]) => P(w + " tam " + r + "/" + n, (w * n + r) + "/" + n));
      orders = [{ t: "Küçükten büyüğe sırala.", i: [["1/4", ""], ["3/4", ""], ["5/4", ""], ["2 tam 1/4", ""]] }];
    } else if (mode === "denk") {
      quiz.push(...many(12, () => { const n = ri(2, 6), k = ri(1, n - 1), m = ri(2, 4); return { q: k + "/" + n + " kesrine denk olan hangisi?", e: "🟰", o: [(k * m) + "/" + (n * m), (k * m) + "/" + (n * m + 1), (k + m) + "/" + (n + m)] }; }));
      quiz.push(Q("Denk kesirler için ne söylenebilir?", "⚖️", "Aynı büyüklüğü gösterir", ["Payları hep eşittir", "Paydaları hep eşittir"]));
      pairs = shuf([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5]]).slice(0, 6).map(([k, n]) => P(k + "/" + n, (2 * k) + "/" + (2 * n)));
      groups = [{ t: "1/2 kesrine denk mi?", c: [["Denk", "✅"], ["Denk değil", "❌"]], i: [["2/4", "", 0], ["3/6", "", 0], ["4/8", "", 0], ["5/10", "", 0], ["2/3", "", 1], ["3/4", "", 1], ["1/3", "", 1], ["4/6", "", 1]] }];
      orders = [{ t: "Payı ve paydası 2 ile genişlet: sırala.", i: [["1/3", ""], ["2/6", ""], ["4/12", ""], ["8/24", ""]] }];
    } else if (mode === "birimkars") {
      quiz.push(...many(12, () => { const s = asc(distinct(3, 2, 12)); const big = R(2) > 0; return { q: big ? "Hangisi en büyük?" : "Hangisi en küçük?", e: big ? "⬆️" : "⬇️", o: (big ? [s[0], s[1], s[2]] : [s[2], s[1], s[0]]).map(n => "1/" + n) }; }));
      quiz.push(Q("Payda büyüdükçe birim kesir nasıl değişir?", "🍫", "Küçülür", ["Büyür", "Değişmez"]));
      pairs = shuf([2, 3, 4, 5, 6, 8, 10]).slice(0, 6).map(n => P("1/" + n, n + " eş parçadan biri"));
      groups = [{ t: "1/4'ten büyük mü, küçük mü?", c: [["1/4'ten büyük", "⬆️"], ["1/4'ten küçük", "⬇️"]], i: [["1/2", "", 0], ["1/3", "", 0], ["1/5", "", 1], ["1/6", "", 1], ["1/8", "", 1], ["1/10", "", 1], ["1/9", "", 1], ["1/7", "", 1]] }];
      orders = [{ t: "Küçükten büyüğe sırala.", i: [["1/9", ""], ["1/6", ""], ["1/4", ""], ["1/2", ""]] }, { t: "Büyükten küçüğe sırala.", i: [["1/3", ""], ["1/5", ""], ["1/7", ""], ["1/10", ""]] }];
    } else if (mode === "esitpayda") {
      quiz.push(...many(12, () => { const n = ri(5, 12); const s = asc(distinct(3, 1, n - 1)); const big = R(2) > 0; return { q: big ? "Hangisi en büyük?" : "Hangisi en küçük?", e: big ? "⬆️" : "⬇️", o: (big ? [s[2], s[1], s[0]] : [s[0], s[1], s[2]]).map(k => k + "/" + n) }; }));
      quiz.push(Q("Paydaları eşit kesirlerde hangisi büyüktür?", "⚖️", "Payı büyük olan", ["Payı küçük olan", "Paydası küçük olan"]));
      pairs = many(6, () => { const n = ri(5, 9), a = ri(1, n - 2); return P(a + "/" + n + " ile " + (a + 1) + "/" + n, (a + 1) + "/" + n + " daha büyük"); });
      groups = [{ t: "4/8'den büyük mü, küçük mü?", c: [["4/8'den büyük", "⬆️"], ["4/8'den küçük", "⬇️"]], i: [["5/8", "", 0], ["7/8", "", 0], ["6/8", "", 0], ["8/8", "", 0], ["1/8", "", 1], ["3/8", "", 1], ["2/8", "", 1], ["0/8", "", 1]] }];
      orders = [{ t: "Küçükten büyüğe sırala.", i: [["1/7", ""], ["3/7", ""], ["4/7", ""], ["6/7", ""]] }];
    } else if (mode === "cokluk") {
      quiz.push(...many(8, () => { const n = ri(2, 8), m = ri(2, 9); return { q: (n * m) + " sayısının 1/" + n + " kadarı kaçtır?", e: rep("🍬", Math.min(n * m, 40), 10), o: near(m, 1, 80, 1).map(String) }; }));
      quiz.push(...many(6, () => { const n = ri(2, 6), m = ri(2, 9); return { q: "Bir sayının 1/" + n + " kadarı " + m + " ise sayı kaçtır?", e: "❓", o: near(n * m, 2, 80, m).map(String) }; }));
      pairs = shuf([[2, 10], [3, 12], [4, 20], [5, 15], [2, 16], [3, 21], [4, 8]]).slice(0, 6).map(([n, x]) => P(x + " sayısının 1/" + n + " kadarı", String(x / n)));
      groups = [{ t: "Sonuç 5'ten büyük mü?", c: [["5'ten büyük", "⬆️"], ["5 ya da küçük", "⬇️"]], i: [["12'nin yarısı", "", 0], ["20'nin yarısı", "", 0], ["30'un üçte biri", "", 0], ["24'ün üçte biri", "", 0], ["8'in çeyreği", "", 1], ["10'un yarısı", "", 1], ["15'in beşte biri", "", 1], ["9'un üçte biri", "", 1]] }];
      orders = [{ t: "Sonuçları küçükten büyüğe sırala.", i: [["8'in çeyreği", ""], ["12'nin üçte biri", ""], ["20'nin çeyreği", ""], ["18'in yarısı", ""]] }];
    } else {
      const prob = mode === "problem";
      quiz.push(...many(12, () => { const n = ri(4, 12), a = ri(1, n - 1), b = ri(1, n - 1); const add = R(2) > 0 && a + b <= n; const x = add ? a : Math.max(a, b), y = add ? b : Math.min(a, b); const r = add ? x + y : x - y;
        if (!prob) return { q: "İşlemin sonucu kaçtır?", e: x + "/" + n + (add ? " + " : " − ") + y + "/" + n, o: [r + "/" + n, (add ? x + y : x - y) + "/" + (2 * n), (add ? Math.max(0, x - y) : x + y) + "/" + n] };
        const [nm, g] = pick(NAMES);
        return { q: add ? nm + " bir pastanın " + x + "/" + n + " kadarını, kardeşi " + y + "/" + n + " kadarını yedi. Pastanın ne kadarı yenildi?" : "Bir pastanın " + x + "/" + n + " kadarı tabakta duruyordu. " + nm + " bu pastanın " + y + "/" + n + " kadarını arkadaşına verdi. Pastanın ne kadarı kaldı?", e: "🍰", o: [r + "/" + n, (add ? x + y : x - y) + "/" + (2 * n), (add ? Math.max(0, x - y) : x + y) + "/" + n] }; }));
      pairs = many(6, () => { const n = ri(5, 10), a = ri(1, 3), b = ri(1, 3); return P(a + "/" + n + " + " + b + "/" + n, (a + b) + "/" + n); });
      groups = [{ t: "Sonuç 1 bütünden büyük mü?", c: [["Bütünden küçük", "◔"], ["Bütünden büyük", "🔷"]], i: [["2/5 + 1/5", "", 0], ["3/8 + 4/8", "", 0], ["1/6 + 2/6", "", 0], ["4/9 + 2/9", "", 0], ["3/4 + 2/4", "", 1], ["5/6 + 4/6", "", 1], ["4/5 + 3/5", "", 1], ["7/8 + 2/8", "", 1]] }];
      orders = [{ t: "Sonuçları küçükten büyüğe sırala.", i: [["1/7 + 1/7", ""], ["2/7 + 1/7", ""], ["3/7 + 2/7", ""], ["4/7 + 3/7", ""]] }];
    }
    return { quiz, pairs, groups, orders, pairHint: "Birbirine eşit olanları eşleştir." };
  }

  /* ----- ölçme ----- */
  function money(level) {
    const NOTES = [5, 10, 20, 50, 100, 200];
    const quiz = [];
    if (level === 1) {
      quiz.push(...many(8, () => { const s = distinct(3, 0, 6).map(i => [1, 5, 10, 20, 50, 100, 200][i]); const big = R(2) > 0; const a = asc(s); return { q: big ? "Hangisi daha çok değerlidir?" : "Hangisi daha az değerlidir?", e: "💵", o: (big ? [a[2], a[1], a[0]] : [a[0], a[1], a[2]]).map(x => x + " TL") }; }));
      quiz.push(...many(6, () => { const a = pick([1, 5, 10]), b = pick([1, 5, 10]); return { q: a + " TL ile " + b + " TL kaç TL eder?", e: "🪙", o: near(a + b, 1, 30, 1).map(x => x + " TL") }; }));
    } else if (level === 2) {
      quiz.push(...many(8, () => { const big = pick([10, 20, 50, 100]); const small = pick([5, 10, 20].filter(x => x < big && big % x === 0)); return { q: "1 tane " + big + " TL kaç tane " + small + " TL eder?", e: "💵", o: near(big / small, 1, 20, 1).map(String) }; }));
      quiz.push(...many(8, () => { const a = pick(NOTES.slice(0, 4)), b = pick(NOTES.slice(0, 4)), c = pick([1, 5, 10]); return { q: "Cüzdanda " + a + " TL, " + b + " TL ve " + c + " TL var. Toplam kaç TL?", e: "👛", o: near(a + b + c, 1, 200, 5).map(x => x + " TL") }; }));
    } else {
      quiz.push(Q("1 TL kaç kuruştur?", "🪙", "100 kuruş", ["10 kuruş", "1000 kuruş"]), Q("2 tane 50 kuruş kaç TL eder?", "🪙", "1 TL", ["2 TL", "50 kuruş"]), Q("4 tane 25 kuruş kaç TL eder?", "🪙", "1 TL", ["4 TL", "25 kuruş"]), Q("Yarım lira kaç kuruştur?", "🪙", "50 kuruş", ["25 kuruş", "5 kuruş"]));
      quiz.push(...many(8, () => { const tl = ri(1, 9), k = pick([25, 50, 75]); return { q: tl + " TL " + k + " kuruş kaç kuruştur?", e: "🪙", o: [String(tl * 100 + k), String(tl * 10 + k), String(tl * 100 + k + 100)].map(x => x + " kuruş") }; }));
      quiz.push(...many(6, () => { const p = pick([15, 25, 35, 45, 60, 75]); const pay = p < 50 ? 50 : 100; return { q: "Bir silgi " + p + " TL. " + pay + " TL verirsen kaç TL para üstü alırsın?", e: "🧾", o: near(pay - p, 1, 100, 5).map(x => x + " TL") }; }));
    }
    return { quiz,
      pairs: level === 3 ? [P("1 TL", "100 kuruş"), P("50 kuruş", "Yarım lira"), P("2 tane 50 kuruş", "1 TL"), P("4 tane 25 kuruş", "1 TL"), P("10 tane 10 kuruş", "1 TL"), P("5 TL", "500 kuruş")]
        : level === 2 ? [P("10 TL", "2 tane 5 TL"), P("20 TL", "2 tane 10 TL"), P("50 TL", "5 tane 10 TL"), P("100 TL", "2 tane 50 TL"), P("200 TL", "2 tane 100 TL"), P("20 TL", "4 tane 5 TL")]
          : [P("1 TL", "🪙 Bir lira"), P("5 TL", "Beş lira"), P("10 TL", "On lira"), P("20 TL", "Yirmi lira"), P("50 TL", "Elli lira"), P("100 TL", "Yüz lira"), P("200 TL", "İki yüz lira")],
      pairHint: "Eş değer olanları eşleştir.",
      groups: [{ t: "Madenî mi, kâğıt mı?", c: [["Madenî para", "🪙"], ["Kâğıt para", "💵"]], i: [["1 TL", "", 0], ["50 kuruş", "", 0], ["25 kuruş", "", 0], ["10 kuruş", "", 0], ["10 TL", "", 1], ["20 TL", "", 1], ["50 TL", "", 1], ["100 TL", "", 1], ["200 TL", "", 1]] }],
      orders: [{ t: "Değeri azdan çoğa sırala.", i: (level === 3 ? ["10 kuruş", "25 kuruş", "50 kuruş", "1 TL"] : ["5 TL", "20 TL", "50 TL", "200 TL"]).map(x => [x, ""]) }, { t: "Değeri azdan çoğa sırala.", i: ["1 TL", "10 TL", "100 TL", "200 TL"].map(x => [x, ""]) }] };
  }
  const CLOCK = ["🕛", "🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚"], CLOCKH = ["🕧", "🕜", "🕝", "🕞", "🕟", "🕠", "🕡", "🕢", "🕣", "🕤", "🕥", "🕦"];
  const DAYS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
  const MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  function time(level) {
    const hh = h => (h === 0 ? 12 : h);
    const quiz = many(8, () => { const h = R(12), half = R(2) > 0; return { q: "Saat kaçı gösteriyor?", e: (half ? CLOCKH : CLOCK)[h], o: half ? ["Saat " + hh(h) + " buçuk", "Saat " + hh(h), "Saat " + hh((h + 1) % 12) + " buçuk"] : ["Saat " + hh(h), "Saat " + hh(h) + " buçuk", "Saat " + hh((h + 1) % 12)] }; })
      .concat([Q("1 hafta kaç gündür?", "📅", "7 gün", ["5 gün", "10 gün"]), Q("1 gün kaç saattir?", "🌗", "24 saat", ["12 saat", "60 saat"]), Q("1 saat kaç dakikadır?", "⏰", "60 dakika", ["30 dakika", "100 dakika"]), Q("1 yıl kaç aydır?", "🗓️", "12 ay", ["10 ay", "7 ay"]),
        Q("Yarım saat kaç dakikadır?", "⏱️", "30 dakika", ["15 dakika", "50 dakika"]), Q("Pazartesiden sonra hangi gün gelir?", "📅", "Salı", ["Pazar", "Perşembe"]), Q("Haftanın son günü hangisidir?", "📅", "Pazar", ["Cumartesi", "Pazartesi"])]);
    if (level === 3) {
      const ACC = ["", "1'i", "2'yi", "3'ü", "4'ü", "5'i", "6'yı", "7'yi", "8'i", "9'u", "10'u", "11'i", "12'yi"], DAT = ["", "1'e", "2'ye", "3'e", "4'e", "5'e", "6'ya", "7'ye", "8'e", "9'a", "10'a", "11'e", "12'ye"];
      const word = (h, m) => { const a = h % 12 || 12, b = (h + 1) % 12 || 12; return m === 0 ? "Saat " + a : m === 30 ? "Saat " + a + " buçuk" : m === 15 ? "Saat " + ACC[a] + " çeyrek geçiyor" : "Saat " + DAT[b] + " çeyrek var"; };
      quiz.push(...many(10, () => { const h = ri(13, 22), m = pick([0, 15, 30, 45]); const t = h + "." + String(m).padStart(2, "0");
        return { q: "Dijital saat " + t + " gösteriyor. Analog saatte nasıl okunur?", e: "⌚ " + t, o: [word(h, m), word(h + 1, m), word(h, (m + 30) % 60)] }; }));
      quiz.push(Q("Öğleden sonra 3 hangi dijital saattir?", "🕒", "15.00", ["13.00", "3.15"]), Q("Gece yarısı dijital saat ne gösterir?", "🌙", "00.00", ["12.30", "06.00"]), Q("Bir günde akrep kaç tur döner?", "🕰️", "2 tur", ["1 tur", "24 tur"]));
    }
    return { quiz,
      pairs: [P("1 hafta", "7 gün"), P("1 gün", "24 saat"), P("1 saat", "60 dakika"), P("1 yıl", "12 ay"), P("Yarım saat", "30 dakika"), P("1 dakika", "60 saniye")],
      pairHint: "Eşit olan süreleri eşleştir.",
      groups: [{ t: "Hafta içi mi, hafta sonu mu?", c: [["Hafta içi", "🏫"], ["Hafta sonu", "🏡"]], i: DAYS.map((d, i) => [d, "", i < 5 ? 0 : 1]) }],
      orders: [{ t: "Günleri sırala.", i: (k => DAYS.slice(k, k + 4))(R(4)).map(d => [d, ""]) }, { t: "Ayları sırala.", i: (k => MONTHS.slice(k, k + 4))(R(9)).map(m => [m, ""]) }, { t: "Kısadan uzuna sırala.", i: [["Dakika", ""], ["Saat", ""], ["Gün", ""], ["Hafta", ""], ["Yıl", ""]] }] };
  }
  function timeUnits() {
    const quiz = many(6, () => { const h = ri(2, 5); return { q: h + " saat kaç dakikadır?", e: "⏰", o: near(h * 60, 60, 400, 30).map(x => x + " dakika") }; })
      .concat(many(4, () => { const w = ri(2, 4); return { q: w + " hafta kaç gündür?", e: "📅", o: near(w * 7, 7, 40, 7).map(x => x + " gün") }; }))
      .concat(many(4, () => { const m = pick([120, 180, 240]); return { q: m + " dakika kaç saattir?", e: "⏱️", o: near(m / 60, 1, 6, 1).map(x => x + " saat") }; }))
      .concat([Q("1 dakika kaç saniyedir?", "⏱️", "60 saniye", ["100 saniye", "30 saniye"]), Q("2 yıl kaç aydır?", "🗓️", "24 ay", ["12 ay", "20 ay"]), Q("Çeyrek saat kaç dakikadır?", "🕒", "15 dakika", ["25 dakika", "45 dakika"]), Q("1 gün ve 2 saat kaç saattir?", "🌗", "26 saat", ["12 saat", "24 saat"])]);
    return { quiz, pairs: [P("2 saat", "120 dakika"), P("3 hafta", "21 gün"), P("Çeyrek saat", "15 dakika"), P("2 gün", "48 saat"), P("1 yıl", "12 ay"), P("2 dakika", "120 saniye")], pairHint: "Eşit olan süreleri eşleştir.",
      groups: [{ t: "1 saatten kısa mı, uzun mu?", c: [["1 saatten kısa", "⏱️"], ["1 saatten uzun", "⏳"]], i: [["45 dakika", "", 0], ["30 dakika", "", 0], ["50 dakika", "", 0], ["120 saniye", "", 0], ["90 dakika", "", 1], ["2 saat", "", 1], ["1 gün", "", 1], ["100 dakika", "", 1]] }],
      orders: [{ t: "Kısadan uzuna sırala.", i: [["Saniye", ""], ["Dakika", ""], ["Saat", ""], ["Gün", ""], ["Hafta", ""], ["Ay", ""]] }, { t: "Kısadan uzuna sırala.", i: [["40 dakika", ""], ["1 saat", ""], ["90 dakika", ""], ["2 saat", ""]] }] };
  }
  function durations() {
    const ACT = [["Dişlerini fırçalamak", "🪥", "2 dakika", ["2 saat", "2 gün"]], ["Bir ders", "📚", "40 dakika", ["40 saniye", "40 gün"]], ["Bir gece uyumak", "😴", "9 saat", ["9 dakika", "9 hafta"]], ["Ellerini yıkamak", "🧼", "30 saniye", ["30 saat", "30 gün"]],
      ["Yaz tatili", "🏖️", "Yaklaşık 3 ay", ["3 dakika", "3 saat"]], ["Bir fidenin ağaç olması", "🌳", "Birkaç yıl", ["Birkaç dakika", "Birkaç saat"]], ["Okul yolunu yürümek", "🚶", "15 dakika", ["15 saniye", "15 gün"]], ["Bir film izlemek", "🎬", "2 saat", ["2 dakika", "2 hafta"]], ["Bir bardak su içmek", "🥛", "10 saniye", ["10 saat", "10 gün"]], ["Ayın bir tur dönmesi", "🌙", "Yaklaşık 1 ay", ["1 dakika", "1 saat"]]];
    const quiz = ACT.map(([a, e, ok, w]) => ({ q: a + " yaklaşık ne kadar sürer?", e, o: [ok].concat(w) }));
    return { quiz, pairs: ACT.slice(0, 6).map(([a, e, ok]) => P([a, e], ok)), pairHint: "Etkinliği yaklaşık süresiyle eşleştir.",
      groups: [{ t: "Dakikalar mı, saatler mi sürer?", c: [["Dakikalar sürer", "⏱️"], ["Saatler sürer", "⏳"]], i: [["El yıkamak", "🧼", 0], ["Diş fırçalamak", "🪥", 0], ["Ayakkabı bağlamak", "👟", 0], ["Bir bardak süt içmek", "🥛", 0], ["Gece uykusu", "😴", 1], ["Okulda bir gün", "🏫", 1], ["Uzun bir otobüs yolculuğu", "🚌", 1], ["Bir maç ve uzatmaları", "⚽", 1]] }],
      orders: [{ t: "Kısa sürenden uzun sürene sırala.", i: [["Göz kırpmak", "😉"], ["Diş fırçalamak", "🪥"], ["Bir ders", "📚"], ["Gece uykusu", "😴"]] }] };
  }
  function measure(level) {
    let quiz = [], pairs = [], groups = [], orders = [];
    const TOOLS = { g: [["Cetvel", "📏", 0], ["Metre", "📐", 0], ["Şerit metre", "📏", 0], ["Terazi", "⚖️", 1], ["Baskül", "⚖️", 1], ["Mutfak tartısı", "⚖️", 1]] };
    if (level === 1) {
      quiz = [Q("Masanın boyunu ölçmek için hangisi uygundur?", "📏", "Karış", ["Kova", "Saat"]), Q("Sınıfın uzunluğunu ölçmek için hangisi uygundur?", "👣", "Adım", ["Parmak", "Bardak"]), Q("Kalemin boyunu ölçmek için hangisi uygundur?", "✏️", "Ataş", ["Adım", "Kulaç"]),
        Q("Hangisi daha ağırdır?", "⚖️", ["Karpuz", "🍉"], [["Kiraz", "🍒"], ["Yaprak", "🍃"]]), Q("Hangisi daha hafiftir?", "⚖️", ["Tüy", "🪶"], [["Taş", "🪨"], ["Kitap", "📘"]]), Q("Hangisi daha uzundur?", "📏", ["Zürafa", "🦒"], [["Kedi", "🐈"], ["Tavşan", "🐇"]]),
        Q("Kalem kaç ataş boyunda?", "✏️\n📎📎📎📎", "4 ataş", ["2 ataş", "8 ataş"]), Q("Kitap kaç silgi boyunda?", "📘\n🧽🧽🧽🧽🧽🧽", "6 silgi", ["3 silgi", "10 silgi"]), Q("Eşit kollu terazide ağır olan taraf ne olur?", "⚖️", "Aşağı iner", ["Yukarı çıkar", "Değişmez"]),
        Q("Adımlarla ölçerken ne dikkat edilir?", "👣", "Adımlar eşit olmalı", ["Zıplanmalı", "Koşulmalı"])];
      pairs = [P("Karış", "✋"), P("Adım", "👣"), P("Kulaç", "🙆"), P("Ataş", "📎"), P("Terazi", "⚖️"), P("Parmak", "☝️")];
      groups = [{ t: "Ağır mı, hafif mi?", c: [["Ağır", "🏋️"], ["Hafif", "🪶"]], i: [["Karpuz", "🍉", 0], ["Taş", "🪨", 0], ["Masa", "🪑", 0], ["Kitap çantası", "🎒", 0], ["Tüy", "🪶", 1], ["Yaprak", "🍃", 1], ["Balon", "🎈", 1], ["Kâğıt", "📄", 1]] }];
      orders = [{ t: "Kısadan uzuna sırala.", i: [["Ataş", "📎"], ["Kalem", "✏️"], ["Masa", "🪑"], ["Sınıf", "🏫"]] }, { t: "Hafiften ağıra sırala.", i: [["Tüy", "🪶"], ["Elma", "🍎"], ["Karpuz", "🍉"], ["Fil", "🐘"]] }];
    } else if (level === 2) {
      quiz = [Q("Herkes farklı karışla ölçerse ne olur?", "✋", "Sonuçlar farklı çıkar", ["Hep aynı sonuç çıkar", "Ölçme yapılamaz"]), Q("Kalemin uzunluğunu ölçmek için hangisi kullanılır?", "✏️", "Cetvel", ["Terazi", "Saat"]), Q("Kumaş, halı gibi uzun şeyler ne ile ölçülür?", "🧵", "Metre", ["Terazi", "Termometre"]),
        Q("Bir karpuzun kütlesi ne ile ölçülür?", "🍉", "Terazi", ["Cetvel", "Metre"]), Q("Bir kalemin uzunluğu yaklaşık ne kadardır?", "✏️", "15 cm", ["15 m", "150 m"]), Q("Kapının yüksekliği yaklaşık ne kadardır?", "🚪", "2 m", ["2 cm", "20 m"]), Q("Bir elmanın kütlesi yaklaşık ne kadardır?", "🍎", "200 gram", ["20 kg", "2 ton"]),
        Q("Bir çuval unun kütlesi yaklaşık ne kadardır?", "🌾", "25 kg", ["25 gram", "2 gram"]), Q("Uzunluk ölçü birimi hangisidir?", "📏", "Metre", ["Kilogram", "Litre"]), Q("Kütle ölçü birimi hangisidir?", "⚖️", "Kilogram", ["Santimetre", "Saat"]), Q("1 metre kaç santimetredir?", "📐", "100 cm", ["10 cm", "1000 cm"]),
        Q("Bir sınıfın uzunluğu yaklaşık ne kadardır?", "🏫", "8 m", ["8 cm", "80 m"]), Q("Bir silginin uzunluğu yaklaşık ne kadardır?", "🧽", "4 cm", ["4 m", "40 m"])];
      pairs = [P("Cetvel", "Santimetre"), P("Şerit metre", "Metre"), P("Terazi", "Kilogram"), P("Kalem", "Yaklaşık 15 cm"), P("Kapı", "Yaklaşık 2 m"), P("Elma", "Yaklaşık 200 g")];
      groups = [{ t: "Uzunluk mu ölçer, kütle mi?", c: [["Uzunluk", "📏"], ["Kütle", "⚖️"]], i: TOOLS.g.map(([t, e, c]) => [t, e, c]).concat([["Metre", "📐", 0], ["Kilogram", "🏋️", 1]]) }];
      orders = [{ t: "Kısadan uzuna sırala.", i: [["Silgi", "🧽"], ["Kalem", "✏️"], ["Kapı", "🚪"], ["Okul binası", "🏫"]] }];
    } else if (level === 3) {
      quiz = many(5, () => { const m = ri(2, 9); return { q: m + " metre kaç santimetredir?", e: "📐", o: near(m * 100, 100, 1000, 100).map(x => x + " cm") }; })
        .concat(many(4, () => { const k = ri(2, 6); return { q: k + " kilogram kaç gramdır?", e: "⚖️", o: [k * 1000, k * 100, k * 10].map(x => F(x) + " g") }; }))
        .concat(many(4, () => { const m = ri(1, 4), c = pick([20, 40, 50, 75]); return { q: m + " m " + c + " cm kaç santimetredir?", e: "📏", o: [m * 100 + c, m * 10 + c, m + c].map(x => x + " cm") }; }))
        .concat([Q("Yarım kilogram kaç gramdır?", "⚖️", "500 g", ["50 g", "5000 g"]), Q("Yarım metre kaç santimetredir?", "📏", "50 cm", ["5 cm", "500 cm"]), Q("Hangisi daha uzundur?", "📏", "2 m", ["150 cm", "99 cm"]), Q("Hangisi daha ağırdır?", "⚖️", "2 kg", ["1500 g", "900 g"])]);
      pairs = [P("1 m", "100 cm"), P("1 kg", "1000 g"), P("Yarım kg", "500 g"), P("2 m", "200 cm"), P("Yarım m", "50 cm"), P("3 kg", "3000 g")];
      groups = [{ t: "1 metreden kısa mı, uzun mu?", c: [["1 m'den kısa", "⬇️"], ["1 m'den uzun", "⬆️"]], i: [["90 cm", "", 0], ["50 cm", "", 0], ["99 cm", "", 0], ["75 cm", "", 0], ["120 cm", "", 1], ["2 m", "", 1], ["150 cm", "", 1], ["1 m 10 cm", "", 1]] }];
      orders = [{ t: "Kısadan uzuna sırala.", i: [["50 cm", ""], ["90 cm", ""], ["1 m 20 cm", ""], ["2 m", ""]] }, { t: "Hafiften ağıra sırala.", i: [["300 g", ""], ["900 g", ""], ["1 kg 200 g", ""], ["2 kg", ""]] }];
    } else {
      quiz = many(4, () => { const k = ri(2, 9); return { q: k + " kilometre kaç metredir?", e: "🛣️", o: [k * 1000, k * 100, k * 10].map(x => F(x) + " m") }; })
        .concat(many(4, () => { const c = ri(2, 9); return { q: c + " santimetre kaç milimetredir?", e: "📏", o: [c * 10, c * 100, c].map(x => x + " mm") }; }))
        .concat(many(4, () => { const g = pick([2000, 3000, 4000, 5000, 7000]); return { q: F(g) + " gram kaç kilogramdır?", e: "⚖️", o: [g / 1000, g / 100, g / 10].map(x => F(x) + " kg") }; }))
        .concat(many(3, () => { const k = ri(1, 4), m = pick([250, 500, 750]); return { q: k + " km " + m + " m kaç metredir?", e: "🚶", o: [k * 1000 + m, k * 100 + m, k + m].map(x => F(x) + " m") }; }))
        .concat([Q("1 ton kaç kilogramdır?", "🚛", "1000 kg", ["100 kg", "10 kg"]), Q("Okul ile ev arası uzaklık hangi birimle ölçülür?", "🏫", "Kilometre", ["Milimetre", "Gram"]), Q("Bir karıncanın boyu hangi birimle ölçülür?", "🐜", "Milimetre", ["Kilometre", "Metre"])]);
      pairs = [P("1 km", "1000 m"), P("1 m", "100 cm"), P("1 cm", "10 mm"), P("1 kg", "1000 g"), P("1 ton", "1000 kg"), P("Yarım km", "500 m")];
      groups = [{ t: "Uzunluk birimi mi, kütle birimi mi?", c: [["Uzunluk", "📏"], ["Kütle", "⚖️"]], i: [["Kilometre", "", 0], ["Metre", "", 0], ["Santimetre", "", 0], ["Milimetre", "", 0], ["Kilogram", "", 1], ["Gram", "", 1], ["Ton", "", 1]] }];
      orders = [{ t: "Küçükten büyüğe sırala.", i: [["Milimetre", ""], ["Santimetre", ""], ["Metre", ""], ["Kilometre", ""]] }, { t: "Küçükten büyüğe sırala.", i: [["Gram", ""], ["Kilogram", ""], ["Ton", ""]] }];
    }
    return { quiz, pairs, groups, orders, pairHint: "Birbirine uyanları eşleştir." };
  }
  function liquid(level) {
    const quiz = level === 2
      ? [Q("Hangisi daha çok su alır?", "💧", ["Kova", "🪣"], [["Bardak", "🥛"], ["Kaşık", "🥄"]]), Q("Hangisi daha az su alır?", "💧", ["Çay kaşığı", "🥄"], [["Sürahi", "🫗"], ["Kova", "🪣"]]), Q("Sürahiyi doldurmak için 5 bardak su gerekti. Sürahi kaç bardak su alır?", "🫗", "5 bardak", ["2 bardak", "10 bardak"]),
        Q("Küçük bardakla ölçersek sayı nasıl olur?", "🥛", "Daha çok bardak gerekir", ["Daha az bardak gerekir", "Değişmez"]), Q("Bir kovayı kaç bardakla doldurabiliriz? En uygun tahmin hangisi?", "🪣", "Yaklaşık 40 bardak", ["2 bardak", "1 bardak"]), Q("Sıvıyı ölçerken kaplar nasıl doldurulmalı?", "🫙", "Tam ağzına kadar ve hep aynı biçimde", ["Bazen yarım", "Rastgele"]),
        Q("Hangisi sıvıdır?", "💧", ["Süt", "🥛"], [["Ekmek", "🍞"], ["Taş", "🪨"]]), Q("Bir kase çorba kaç kaşık alır? En uygun tahmin hangisi?", "🥣", "Yaklaşık 20 kaşık", ["1 kaşık", "500 kaşık"])]
      : [Q("1 litre kaç mililitredir?", "🧴", "1000 mL", ["100 mL", "10 mL"]), Q("Bir su bardağı yaklaşık ne kadar su alır?", "🥛", "200 mL", ["2 L", "20 L"]), Q("Bir kova yaklaşık ne kadar su alır?", "🪣", "10 L", ["10 mL", "100 mL"]), Q("Yarım litre kaç mililitredir?", "🧴", "500 mL", ["50 mL", "5 mL"]),
        Q("Bir çay kaşığı yaklaşık ne kadar sıvı alır?", "🥄", "5 mL", ["5 L", "50 L"]), Q("Bir küvet yaklaşık ne kadar su alır?", "🛁", "150 L", ["150 mL", "15 mL"]), Q("Hangisi daha fazladır?", "⚖️", "2 L", ["1500 mL", "900 mL"]), Q("4 tane 250 mL'lik şişe kaç litre eder?", "🧃", "1 L", ["4 L", "250 L"])].concat(many(4, () => { const l = ri(2, 6); return { q: l + " litre kaç mililitredir?", e: "🫙", o: [l * 1000, l * 100, l * 10].map(x => F(x) + " mL") }; }));
    return { quiz,
      pairs: level === 2 ? [P("Kova", "🪣"), P("Bardak", "🥛"), P("Sürahi", "🫗"), P("Kaşık", "🥄"), P("Kase", "🥣"), P("Şişe", "🍼")] : [P("1 L", "1000 mL"), P("Yarım L", "500 mL"), P("2 L", "2000 mL"), P("Su bardağı", "Yaklaşık 200 mL"), P("Kova", "Yaklaşık 10 L"), P("Çay kaşığı", "Yaklaşık 5 mL")],
      pairHint: "Birbirine uyanları eşleştir.",
      groups: [{ t: "Sıvı mı, katı mı?", c: [["Sıvı", "💧"], ["Katı", "🧊"]], i: [["Su", "💧", 0], ["Süt", "🥛", 0], ["Meyve suyu", "🧃", 0], ["Ayran", "🥛", 0], ["Taş", "🪨", 1], ["Kalem", "✏️", 1], ["Elma", "🍎", 1], ["Kaşık", "🥄", 1]] }],
      orders: [{ t: "Azdan çoğa sırala.", i: [["Kaşık", "🥄"], ["Bardak", "🥛"], ["Sürahi", "🫗"], ["Kova", "🪣"]] }] };
  }
  function nonstd() { return measure(1); }

  /* ----- işlemler ----- */
  function addsub(level, mode) {
    const max = level === 2 ? 100 : level === 3 ? 1000 : 9999;
    const two = () => { let a = ri(Math.floor(max / 10), Math.floor(max * 0.6)), b = ri(Math.floor(max / 20), max - a); if (level === 2) { a = ri(10, 80); b = ri(5, 99 - a); } return [a, b]; };
    let quiz = [];
    const sp = level === 2 ? 1 : 10;
    if (mode === "islem") {
      quiz = many(7, () => { const [a, b] = two(); return { q: "Toplamı kaç eder?", e: F(a) + " + " + F(b), o: near(a + b, 0, max * 2, sp).map(F) }; })
        .concat(many(7, () => { const [a, b] = two(); const s = a + b; return { q: "Farkı kaç eder?", e: F(s) + " − " + F(b), o: near(a, 0, max, sp).map(F) }; }));
    } else if (mode === "tahmin") {
      quiz = many(7, () => { const [a, b] = two(); const r = level === 4 ? 100 : 10; const ra = Math.round(a / r) * r, rb = Math.round(b / r) * r; return { q: "En yakın " + (r === 10 ? "onluğa" : "yüzlüğe") + " yuvarlayarak tahmin et. Toplam yaklaşık kaçtır?", e: F(a) + " + " + F(b), o: [F(ra + rb), F(ra + rb + 2 * r), F(Math.max(0, ra + rb - 2 * r))] }; })
        .concat(many(7, () => { const r = level === 2 ? 10 : 100; const a = r * ri(2, 9), b = r * ri(1, 9); const add = R(2) > 0 || a <= b; return { q: "Zihinden hesapla.", e: F(add ? a : a) + (add ? " + " : " − ") + F(b), o: near(add ? a + b : a - b, 0, max * 2, r).map(F) }; }));
    } else if (mode === "iliski") {
      quiz = many(14, () => { const [a, b] = two(); const s = a + b; const t = R(3);
        if (t === 0) return { q: F(a) + " + " + F(b) + " = " + F(s) + " ise " + F(s) + " − " + F(b) + " kaçtır?", e: "🔁", o: [F(a), F(s + b), F(b)] };
        if (t === 1) return { q: "Hangi işlem " + F(a) + " + " + F(b) + " = " + F(s) + " işleminin tersidir?", e: "🔁", o: [F(s) + " − " + F(b) + " = " + F(a), F(s) + " + " + F(b) + " = " + F(s + b), F(a) + " − " + F(b) + " = " + F(Math.abs(a - b))] };
        return { q: "Soru işaretinin yerine hangi sayı gelir?", e: "? + " + F(b) + " = " + F(s), o: near(a, 0, max, sp).map(F) }; });
    } else {
      const small = level === 2;
      const T = [
        () => { const [x] = pick(NAMES), [y] = pick(NAMES.filter(z => z[0] !== x)); const [a, b] = two(); return [{ q: x + " " + F(a + b) + " sayfa, " + y + " " + F(a) + " sayfa kitap okudu. " + x + " kaç sayfa fazla okudu?", e: "📚", o: near(b, 0, max, sp).map(F) }, 1]; },
        () => { const [a, b] = two(); return [{ q: "Bir fidanlıkta " + F(a) + " çam, " + F(b) + " meşe fidanı var. Toplam kaç fidan var?", e: "🌲", o: near(a + b, 0, max * 2, sp).map(F) }, 0]; },
        () => { const [a, b] = two(); return [{ q: "Bir okulda " + F(a) + " kız, " + F(b) + " erkek öğrenci var. Okulda toplam kaç öğrenci var?", e: "🏫", o: near(a + b, 0, max * 2, sp).map(F) }, 0]; }
      ].concat(small ? [
        () => { const [n, g] = pick(NAMES), it = pick(ITEMS); const [a, b] = two(); return [{ q: g + " " + F(a) + " " + it[1] + " vardı. " + F(b) + " tane daha aldı. Şimdi kaç " + it[1] + " var?", e: it[2], o: near(a + b, 0, max * 2, sp).map(F) }, 0]; },
        () => { const [n, g] = pick(NAMES), it = pick(ITEMS); const [a, b] = two(); return [{ q: g + " " + F(a + b) + " " + it[1] + " vardı. " + F(b) + " tanesini arkadaşına verdi. Kaç " + it[1] + " kaldı?", e: it[2], o: near(a, 0, max, sp).map(F) }, 1]; },
        () => { const [a, b] = two(); return [{ q: "Bir otobüste " + F(a + b) + " yolcu vardı. Durakta bazı yolcular indi ve " + F(a) + " yolcu kaldı. Kaç yolcu indi?", e: "🚌", o: near(b, 0, max, sp).map(F) }, 1]; }
      ] : [
        () => { const [a, b] = two(); return [{ q: "Bir kütüphanede " + F(a) + " kitap vardı. " + F(b) + " kitap daha geldi. Kütüphanede kaç kitap oldu?", e: "📚", o: near(a + b, 0, max * 2, sp).map(F) }, 0]; },
        () => { const [a, b] = two(); return [{ q: "Bir çiftlikte " + F(a + b) + " yumurta toplandı. " + F(b) + " tanesi satıldı. Kaç yumurta kaldı?", e: "🥚", o: near(a, 0, max, sp).map(F) }, 1]; },
        () => { const [a, b] = two(); return [{ q: "Bir trende " + F(a + b) + " yolcu vardı. İstasyonda bazı yolcular indi ve " + F(a) + " yolcu kaldı. Kaç yolcu indi?", e: "🚆", o: near(b, 0, max, sp).map(F) }, 1]; },
        () => { const [a, b] = two(); return [{ q: "Bir maçı " + F(a) + " kişi tribünden, " + F(b) + " kişi ayakta izledi. Maçı toplam kaç kişi izledi?", e: "🏟️", o: near(a + b, 0, max * 2, sp).map(F) }, 0]; }
      ]);
      quiz = many(10, () => pick(T)()[0]);
      quiz.push(...many(4, () => { const [x, k] = pick(T)(); const q = opQ(x.q.replace(/ (Şimdi kaç|Kaç|Okulda toplam kaç|Toplam kaç|Kütüphanede kaç|Maçı toplam kaç).*$/, ""), k); q.o = [OPS[k], OPS[1 - k], OPS[2]]; return q; }));
    }
    const pa = many(6, () => { const [a, b] = two(); return P(F(a) + " + " + F(b), F(a + b)); });
    const lim = level === 2 ? 50 : level === 3 ? 500 : 5000;
    const gi = bal(8, () => { const [a, b] = two(); return [F(a) + " + " + F(b), "", a + b < lim ? 0 : 1]; });
    return { quiz, pairs: pa, pairHint: "İşlemi sonucuyla eşleştir.",
      groups: [{ t: "Sonuç " + F(lim) + "'den küçük mü, büyük mü?", c: [["Küçük", "⬇️"], ["Büyük ya da eşit", "⬆️"]], i: gi }],
      orders: [1, 2].map(() => ({ t: "Sonucu küçük olandan büyüğe sırala.", i: (() => { const xs = many(4, () => { const [a, b] = two(); return { s: a + b, t: F(a) + " + " + F(b) }; }); return xs.sort((p, q) => p.s - q.s).filter((x, i, A) => !i || A[i - 1].s !== x.s).map(x => [x.t, ""]); })() })).filter(o => o.i.length >= 3) };
  }
  function muldiv(level, mode) {
    let quiz = [];
    const tab = level === 2 ? [2, 3, 4, 5] : level === 3 ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : [2, 3, 4, 5, 6, 7, 8, 9, 10];
    const mx = level === 2 ? 5 : 10;
    if (mode === "model") {
      quiz = many(6, () => { const a = pick(tab), b = ri(2, mx); return { q: "Tekrarlı toplama hangi çarpma işlemine eşittir?", e: Array(b).fill(a).join(" + "), o: [b + " × " + a, (b + 1) + " × " + a, a + " + " + b] }; })
        .concat(many(6, () => { const a = ri(2, 5), b = ri(2, 5); const it = pick(["🍎", "🍓", "⭐", "🐟"]); return { q: b + " tabağın her birinde " + a + " tane var. Toplam kaç tane?", e: Array(b).fill(rep(it, a)).join("  "), o: near(a * b, 1, 30, 1).map(String) }; }))
        .concat(many(6, () => { const a = ri(2, 5), b = ri(2, 5); const it = pick(["🍪", "🍬", "🧸", "🎈"]); return { q: (a * b) + " tane " + b + " arkadaşa eşit paylaştırılıyor. Her biri kaç tane alır?", e: rep(it, a * b, 10), o: near(a, 1, 15, 1).map(String) }; }))
        .concat(many(4, () => { const a = ri(2, 5), b = ri(2, 5); return { q: (a * b) + " sayısından art arda kaç kez " + a + " çıkarılırsa 0 olur?", e: (a * b) + " − " + a + " − " + a + " − …", o: near(b, 1, 12, 1).map(String) }; }));
    } else if (mode === "tahmin") {
      quiz = many(7, () => { const a = level === 4 ? ri(11, 99) : ri(11, 49), b = ri(2, 9); const r = Math.round(a / 10) * 10; return { q: "En yakın onluğa yuvarla, sonucu tahmin et.", e: a + " × " + b, o: [F(r * b), F((r + 10) * b), F(Math.max(10, r - 10) * b === r * b ? (r + 20) * b : Math.max(10, r - 10) * b)] }; })
        .concat(many(7, () => { const a = pick(tab), b = ri(2, 10); const k = level === 2 ? 1 : pick([1, 10]); return { q: "Zihinden hesapla.", e: (a * k) + " × " + b, o: near(a * b * k, 1, 10000, a * k).map(F) }; }))
        .concat(many(4, () => { const a = pick(tab), b = ri(2, 10); return { q: "Zihinden hesapla.", e: (a * b) + " ÷ " + a, o: near(b, 1, 20, 1).map(String) }; }));
    } else if (mode === "kisayol") {
      quiz = many(6, () => { const a = ri(2, 99), k = pick([10, 100, 1000]); return { q: "Kısa yoldan hesapla.", e: a + " × " + F(k), o: [F(a * k), F(a * k / 10), F(a * k * 10)] }; })
        .concat(many(5, () => { const a = ri(2, 99), k = pick([10, 100]); return { q: "Kısa yoldan hesapla.", e: F(a * k) + " ÷ " + k, o: [F(a), F(a * 10), F(a + k)] }; }))
        .concat(many(5, () => { const a = ri(11, 49); return { q: "5 ile çarpmanın kısa yolu: 10 ile çarp, 2'ye böl.", e: a + " × 5", o: near(a * 5, 10, 500, 5).map(String) }; }))
        .concat([Q("Bir sayıyı 10 ile çarpınca ne olur?", "🔟", "Sağına bir sıfır eklenir", ["Bir basamak küçülür", "Değişmez"]), Q("Bir sayıyı 100 ile çarpınca sağına kaç sıfır eklenir?", "💯", "2", ["1", "3"])]);
    } else if (mode === "islem") {
      if (level === 3) quiz = many(8, () => { const a = ri(2, 10), b = ri(2, 10); return { q: "Çarpımı kaçtır?", e: a + " × " + b, o: near(a * b, 1, 100, a).map(String) }; })
        .concat(many(6, () => { const a = ri(12, 49), b = ri(2, 5); return { q: "Çarpımı kaçtır?", e: a + " × " + b, o: near(a * b, 10, 300, 10).map(String) }; }))
        .concat(many(6, () => { const a = ri(2, 9), b = ri(2, 10); return { q: "Bölümü kaçtır?", e: (a * b) + " ÷ " + a, o: near(b, 1, 20, 1).map(String) }; }));
      else quiz = many(7, () => { const a = ri(102, 999), b = ri(2, 9); return { q: "Çarpımı kaçtır?", e: a + " × " + b, o: near(a * b, 100, 9999, 10).map(F) }; })
        .concat(many(5, () => { const a = ri(12, 99), b = ri(11, 40); return { q: "Çarpımı kaçtır?", e: a + " × " + b, o: near(a * b, 100, 9999, a).map(F) }; }))
        .concat(many(7, () => { const b = ri(2, 9), q_ = ri(12, 120); return { q: "Bölümü kaçtır?", e: F(b * q_) + " ÷ " + b, o: near(q_, 1, 999, 1 + R(2) * 9).map(F) }; }))
        .concat(many(4, () => { const b = ri(2, 9), q_ = ri(5, 40), r = ri(1, b - 1); return { q: (b * q_ + r) + " ÷ " + b + " işleminde kalan kaçtır?", e: "➗", o: [String(r)].concat(shuf([0, 1, 2, 3, 4, 5, 6, 7, 8].filter(x => x !== r && x < b + 1)).slice(0, 2).map(String)) }; }));
    } else {
      const T = [
        () => { const a = pick(tab), b = ri(2, mx), it = pick(ITEMS); return [{ q: b + " kutunun her birinde " + a + " " + it[0] + " var. Toplam kaç " + it[0] + " var?", e: it[2], o: near(a * b, 1, 200, a).map(String) }, 2]; },
        () => { const a = pick(tab), b = ri(2, mx), it = pick(ITEMS); return [{ q: (a * b) + " " + it[0] + " " + a + " arkadaşa eşit paylaştırıldı. Her biri kaç " + it[0] + " aldı?", e: it[2], o: near(b, 1, 50, 1).map(String) }, 3]; },
        () => { const a = pick(tab), b = ri(2, mx); return [{ q: (a * b) + " öğrenci " + a + " kişilik gruplara ayrıldı. Kaç grup oluştu?", e: "👧👦", o: near(b, 1, 50, 1).map(String) }, 3]; },
        () => { const a = pick([5, 10, 15, 20, 25]), b = ri(2, 9); return [{ q: "Tanesi " + a + " TL olan defterden " + b + " tane alındı. Kaç TL ödendi?", e: "📒", o: near(a * b, 5, 300, 5).map(x => x + " TL") }, 2]; }
      ];
      quiz = many(10, () => pick(T)()[0]);
      quiz.push(...many(4, () => { const [x, k] = pick(T)(); return opQ(x.q.replace(/ (Toplam kaç|Her biri kaç|Kaç grup|Kaç TL).*$/, ""), k); }));
    }
    const pa = many(6, () => { const a = pick(tab), b = ri(2, mx); return P(a + " × " + b, String(a * b)); }).filter((p, i, A) => A.findIndex(x => x[1] === p[1]) === i);
    return { quiz, pairs: pa.length >= 4 ? pa : pa.concat([P("2 × 5", "10"), P("3 × 3", "9"), P("4 × 4", "16"), P("5 × 5", "25")]).slice(0, 6), pairHint: "İşlemi sonucuyla eşleştir.",
      groups: [{ t: "Sonuç 20'den küçük mü, büyük mü?", c: [["20'den küçük", "⬇️"], ["20 ya da büyük", "⬆️"]], i: bal(8, () => { const a = pick(tab), b = ri(2, mx); return [a + " × " + b, "", a * b < 20 ? 0 : 1]; }) }],
      orders: [{ t: "Çarpımı küçükten büyüğe sırala.", i: [["2 × 3", ""], ["3 × 3", ""], ["2 × 5", ""], ["4 × 4", ""]] }, { t: pick(tab) === 2 ? "İkişer sayarak sırala." : "Beşer sayarak sırala.", i: [] }].filter(o => o.i.length) };
  }
  function equality(level) {
    const max = level <= 2 ? 20 : level === 3 ? 100 : 1000;
    const quiz = many(6, () => { const a = ri(1, max / 2), b = ri(1, max / 2), c = ri(1, a + b - 1); const d = a + b - c; return { q: "Terazi dengede. Soru işaretinin yerine hangi sayı gelir?", e: a + " + " + b + " = " + c + " + ?", o: near(d, 0, max, 1).map(String) }; })
      .concat(many(5, () => { const a = ri(2, 9), b = ri(2, 9); const s = level <= 2 ? a + b : a * b; const op = level <= 2 ? " + " : " × "; return { q: "Hangi eşitlik doğrudur?", e: "🟰", o: [a + op + b + " = " + s, a + op + b + " = " + (s + 1), a + op + b + " = " + (s - 1)] }; }))
      .concat(level >= 3 ? many(5, () => { const a = ri(2, 6), b = ri(2, 6) * 2; return { q: "Soru işaretinin yerine hangi sayı gelir?", e: a + " × " + b + " = " + (a * 2) + " × ?", o: near(b / 2, 1, 20, 1).map(String) }; }) : many(5, () => { const a = ri(5, 20), b = ri(1, a - 1); return { q: "Soru işaretinin yerine hangi sayı gelir?", e: a + " − " + b + " = ? + 1", o: near(a - b - 1, 0, 30, 1).map(String) }; }))
      .concat([Q("\"=\" işareti ne anlama gelir?", "🟰", "İki tarafın değeri aynıdır", ["Sonuç sağdadır", "Toplama yap"]), Q("Hangisi \"eşit değildir\" işaretidir?", "≠", "≠", ["=", "+"])]);
    const gi = bal(8, () => { const a = ri(1, 9), b = ri(1, 9); const ok = R(2) > 0; const r = a + b + (ok ? 0 : pick([1, -1])); return [a + " + " + b + " = " + r, "", ok ? 0 : 1]; });
    return { quiz, pairs: many(6, () => { const a = ri(2, 9), b = ri(1, 9); return P(a + " + " + b, (a + b - 1) + " + 1"); }), pairHint: "Değeri eşit olan ifadeleri eşleştir.",
      groups: [{ t: "Eşitlik doğru mu?", c: [["Doğru", "✅"], ["Yanlış", "❌"]], i: gi }] };
  }
  function steps(level) {
    const DAT = ["", "1'e", "2'ye", "3'e", "4'e", "5'e", "6'ya", "7'ye", "8'e", "9'a"];
    const quiz = many(14, () => { const a = ri(2, level === 3 ? 20 : 60), b = ri(2, 9), c = ri(2, 5); const t = R(3);
      if (t === 0) return { q: a + " sayısına " + b + " ekle, sonucu " + c + " ile çarp. Kaç buldun?", e: "📝", o: near((a + b) * c, 1, 1000, c).map(String) };
      if (t === 1) { const s = (a + b) * c; return { q: s + " sayısını " + DAT[c] + " böl, sonuçtan " + b + " çıkar. Kaç buldun?", e: "📝", o: near(a, 0, 500, 1).map(String) }; }
      return { q: "Bir sayı tuttum. " + c + " ile çarptım, " + b + " ekledim: " + (a * c + b) + " buldum. Tuttuğum sayı kaç?", e: "🤔", o: near(a, 0, 200, 1).map(String) }; });
    return { quiz, pairs: [P("Önce parantez içi", "(3 + 2) × 4 = 20"), P("Önce çarpma", "3 + 2 × 4 = 11"), P("Toplamanın tersi", "Çıkarma"), P("Çarpmanın tersi", "Bölme"), P("Bölmenin tersi", "Çarpma"), P("Çıkarmanın tersi", "Toplama")], pairHint: "Birbirine uyanları eşleştir.",
      orders: [{ t: "\"12'ye 8 ekle, 4'e böl\" yönergesini sırala.", i: [["12", ""], ["12 + 8 = 20", ""], ["20 ÷ 4 = 5", ""]] }, { t: "\"5'i 3 ile çarp, 10 çıkar\" yönergesini sırala.", i: [["5", ""], ["5 × 3 = 15", ""], ["15 − 10 = 5", ""]] }] };
  }

  /* ----- sayı özellikleri ----- */
  function oddEven(mode) {
    const quiz = mode === "toplam"
      ? [Q("Tek + tek = ?", "➕", "Çift", ["Tek", "Bazen tek"]), Q("Çift + çift = ?", "➕", "Çift", ["Tek", "Bazen tek"]), Q("Tek + çift = ?", "➕", "Tek", ["Çift", "Bazen çift"]), Q("Çift + tek = ?", "➕", "Tek", ["Çift", "Sıfır"])]
        .concat(many(10, () => { const a = ri(11, 99), b = ri(11, 99); const s = (a + b) % 2 ? "Tek" : "Çift"; return { q: a + " + " + b + " toplamı tek mi, çift mi?", e: "🤔", o: [s, s === "Tek" ? "Çift" : "Tek", "Hesaplamadan bilinmez"] }; }))
      : many(14, () => { const s = distinct(3, 1, 999); const want = R(2); const ok = s.find(x => x % 2 === want); const bad = s.filter(x => x % 2 !== want); if (ok === undefined || bad.length < 2) return null; return { q: "Hangisi " + (want ? "tek" : "çift") + " sayıdır?", e: want ? "1️⃣" : "2️⃣", o: [String(ok)].concat(bad.slice(0, 2).map(String)) }; })
        .concat([Q("Bir sayının tek ya da çift olduğunu hangi basamağa bakarak anlarız?", "🔍", "Birler basamağı", ["Onlar basamağı", "Yüzler basamağı"]), Q("Çift sayıların birler basamağında hangi rakamlar olur?", "2️⃣", "0, 2, 4, 6, 8", ["1, 3, 5, 7, 9", "0, 1, 2, 3, 4"])]);
    return { quiz, pairs: [P("2, 4, 6, 8", "Çift sayılar"), P("1, 3, 5, 7", "Tek sayılar"), P("Tek + tek", "Çift"), P("Tek + çift", "Tek"), P("Çift + çift", "Çift"), P("0", "Çift sayı")], pairHint: "Birbirine uyanları eşleştir.",
      groups: [{ t: "Tek mi, çift mi?", c: [["Tek", "1️⃣"], ["Çift", "2️⃣"]], i: bal(8, () => { const n = ri(1, 999); return [String(n), "", n % 2 ? 0 : 1]; }) }],
      orders: [{ t: "Çift sayıları küçükten büyüğe sırala.", i: asc(distinct(4, 1, 50)).map(n => [String(n * 2), ""]) }] };
  }

  /* ----- geometri ----- */
  const SHP = { ucgen: ["Üçgen", "🔺", 3], kare: ["Kare", "🟥", 4], dikdortgen: ["Dikdörtgen", "▬", 4], daire: ["Daire", "⚪", 0], besgen: ["Beşgen", "⬠", 5], altigen: ["Altıgen", "⬡", 6] };
  const OBJ2 = [["Pizza dilimi", "🍕", "ucgen"], ["Yol uyarı levhası", "⚠️", "ucgen"], ["Pencere camı", "🪟", "kare"], ["Satranç tahtası", "♟️", "kare"], ["Kapı", "🚪", "dikdortgen"], ["Kitap kapağı", "📘", "dikdortgen"], ["Telefon ekranı", "📱", "dikdortgen"], ["Saat", "🕰️", "daire"], ["Madenî para", "🪙", "daire"], ["Tabak", "🍽️", "daire"], ["Bal peteği gözü", "🐝", "altigen"], ["Simit", "🥯", "daire"]];
  function shapes(level) {
    const S = level <= 2 ? ["ucgen", "kare", "dikdortgen", "daire"] : ["ucgen", "kare", "dikdortgen", "daire", "besgen", "altigen"];
    const objs = OBJ2.filter(o => S.includes(o[2]));
    const quiz = many(8, () => { const o = pick(objs); const ok = SHP[o[2]]; return { q: o[0] + " hangi şekle benzer?", e: o[1], o: [[ok[0], ok[1]]].concat(shuf(S.filter(s => s !== o[2])).slice(0, 2).map(s => [SHP[s][0], SHP[s][1]])) }; })
      .concat(S.filter(s => s !== "daire").map(s => ({ q: SHP[s][0] + " kaç kenarlıdır?", e: SHP[s][1], o: near(SHP[s][2], 3, 8, 1).map(String) })))
      .concat(S.filter(s => s !== "daire").map(s => ({ q: SHP[s][0] + " kaç köşelidir?", e: SHP[s][1], o: near(SHP[s][2], 3, 8, 1).map(String) })))
      .concat([Q("Hangi şeklin köşesi yoktur?", "🤔", ["Daire", "⚪"], [["Kare", "🟥"], ["Üçgen", "🔺"]]), Q("Karenin kenarları nasıldır?", "🟥", "Dördü de eşit uzunlukta", ["Hepsi farklı", "İkisi kısa ikisi uzun"]), Q("Dikdörtgenin karşılıklı kenarları nasıldır?", "▬", "Eşit uzunlukta", ["Farklı uzunlukta", "Eğri"])]);
    return { quiz, pairs: objs.slice(0).sort(() => Math.random() - .5).filter((o, i, A) => A.findIndex(x => x[2] === o[2]) === i).slice(0, 6).map(o => P([o[0], o[1]], [SHP[o[2]][0], SHP[o[2]][1]])), pairHint: "Nesneyi benzediği şekille eşleştir.",
      groups: [level >= 3 ? { t: "Kenar sayısı 4'ten az mı, çok mu?", c: [["4 ya da daha az", "⬇️"], ["4'ten çok", "⬆️"]], i: [["Üçgen", "🔺", 0], ["Kare", "🟥", 0], ["Dikdörtgen", "▬", 0], ["Yol levhası", "⚠️", 0], ["Beşgen", "⬠", 1], ["Altıgen", "⬡", 1], ["Bal peteği gözü", "🐝", 1], ["Dur levhası (sekizgen)", "🛑", 1]] }
        : { t: "Köşesi var mı?", c: [["Köşeli", "📐"], ["Köşesiz", "⚪"]], i: [["Üçgen", "🔺", 0], ["Kare", "🟥", 0], ["Kapı", "🚪", 0], ["Kitap", "📘", 0], ["Daire", "⚪", 1], ["Madenî para", "🪙", 1], ["Tabak", "🍽️", 1], ["Saat", "🕰️", 1]] }],
      orders: [{ t: "Kenar sayısı azdan çoğa sırala.", i: (level >= 3 ? [["Üçgen", "🔺"], ["Kare", "🟥"], ["Beşgen", "⬠"], ["Altıgen", "⬡"]] : [["Daire", "⚪"], ["Üçgen", "🔺"], ["Kare", "🟥"]]) }] };
  }
  const SOL = { kup: ["Küp", "🎲", 6], dik: ["Dikdörtgenler prizması", "📦", 6], kare: ["Kare prizma", "🧊", 6], silindir: ["Silindir", "🥫", 2], koni: ["Koni", "🍦", 1], kure: ["Küre", "⚽", 0], piramit: ["Kare piramit", "🔺", 5] };
  const OBJ3 = [["Zar", "🎲", "kup"], ["Koli", "📦", "dik"], ["Kibrit kutusu", "🧰", "dik"], ["Konserve kutusu", "🥫", "silindir"], ["Pil", "🔋", "silindir"], ["Mum", "🕯️", "silindir"], ["Dondurma külahı", "🍦", "koni"], ["Trafik konisi", "🚧", "koni"], ["Top", "⚽", "kure"], ["Portakal", "🍊", "kure"], ["Dünya modeli", "🌍", "kure"], ["Buz küpü", "🧊", "kup"]];
  function solids(level, mode) {
    const S = level <= 2 ? ["kup", "dik", "silindir", "koni", "kure"] : ["kup", "dik", "kare", "silindir", "koni", "kure", "piramit"];
    const objs = OBJ3.filter(o => S.includes(o[2]));
    let quiz = many(8, () => { const o = pick(objs); const ok = SOL[o[2]]; return { q: o[0] + " hangi geometrik cisme benzer?", e: o[1], o: [[ok[0], ok[1]]].concat(shuf(S.filter(s => s !== o[2] && !(o[2] === "kup" && s === "kare") && !(o[2] === "kare" && s === "kup"))).slice(0, 2).map(s => [SOL[s][0], SOL[s][1]])) }; });
    quiz = quiz.concat([Q("Hangisi yuvarlanabilir?", "🎳", ["Küre", "⚽"], [["Küp", "🎲"], ["Dikdörtgenler prizması", "📦"]]), Q("Küpün kaç yüzü vardır?", "🎲", "6", ["4", "8"]), Q("Silindirin kaç tabanı vardır?", "🥫", "2", ["1", "4"]), Q("Koninin kaç tabanı vardır?", "🍦", "1", ["2", "0"]), Q("Kürenin köşesi var mıdır?", "⚽", "Yoktur", ["4 köşesi vardır", "8 köşesi vardır"])]);
    if (level >= 3) quiz = quiz.concat([Q("Küpün kaç köşesi vardır?", "🎲", "8", ["6", "12"]), Q("Küpün kaç ayrıtı vardır?", "🎲", "12", ["8", "6"]), Q("Kare piramidin tabanı hangi şekildir?", "🔺", "Kare", ["Üçgen", "Daire"]), Q("Kare piramidin yan yüzleri hangi şekildir?", "🔺", "Üçgen", ["Kare", "Daire"]), Q("Dikdörtgenler prizmasının kaç yüzü vardır?", "📦", "6", ["4", "5"])]);
    if (mode === "acinim") quiz = [Q("Küpün açınımında kaç kare vardır?", "🎲", "6", ["4", "8"]), Q("Silindirin açınımında hangi şekiller vardır?", "🥫", "2 daire, 1 dikdörtgen", ["3 daire", "4 üçgen"]), Q("Kare piramidin açınımında hangi şekiller vardır?", "🔺", "1 kare, 4 üçgen", ["6 kare", "2 daire"]),
      Q("Koninin açınımında hangi şekiller vardır?", "🍦", "1 daire ve bir daire dilimi", ["2 kare", "6 üçgen"]), Q("Dikdörtgenler prizmasının açınımında kaç dikdörtgen vardır?", "📦", "6", ["4", "2"]), Q("Açınımı katladığımızda ne elde ederiz?", "📦", "Geometrik cismi", ["Bir doğru", "Bir nokta"]), Q("6 eş kareden oluşan açınım hangi cismindir?", "🧊", ["Küp", "🎲"], [["Silindir", "🥫"], ["Koni", "🍦"]]), Q("Üçgen yüzleri olan cisim hangisidir?", "🔺", "Kare piramit", ["Küp", "Silindir"])].concat(quiz.slice(0, 4));
    return { quiz, pairs: shuf(objs).filter((o, i, A) => A.findIndex(x => x[2] === o[2]) === i).slice(0, 6).map(o => P([o[0], o[1]], [SOL[o[2]][0], SOL[o[2]][1]])), pairHint: "Nesneyi benzediği cisimle eşleştir.",
      groups: [{ t: "Yuvarlanır mı?", c: [["Yuvarlanır", "🔄"], ["Yuvarlanmaz", "🧱"]], i: [["Top", "⚽", 0], ["Portakal", "🍊", 0], ["Konserve kutusu", "🥫", 0], ["Pil", "🔋", 0], ["Zar", "🎲", 1], ["Koli", "📦", 1], ["Buz küpü", "🧊", 1], ["Kitap", "📘", 1]] }],
      orders: [{ t: "Yüz sayısı azdan çoğa sırala.", i: [["Küre", "⚽"], ["Silindir (3 yüz)", "🥫"], ["Kare piramit (5 yüz)", "🔺"], ["Küp (6 yüz)", "🎲"]] }] };
  }
  function eslik() {
    const PAIRS = [["🔶", "🔶", 1], ["🔸", "🔶", 0], ["🔺", "🔺", 1], ["⬛", "▪️", 0], ["🟦", "🟦", 1], ["⚪", "🔺", 0], ["🔷", "🔹", 0], ["⭐", "⭐", 1], ["🟢", "🟢", 1], ["🟩", "🔺", 0]];
    const quiz = many(10, () => { const ok = pick(PAIRS.filter(p => p[2])); const bad = shuf(PAIRS.filter(p => !p[2])).slice(0, 2); return { q: "Hangi ikili eştir (biçimi ve büyüklüğü aynı)?", e: "🔍", o: [ok[0] + " " + ok[1]].concat(bad.map(b => b[0] + " " + b[1])) }; });
    quiz.push(Q("Eş nesneler için ne söylenir?", "🧩", "Biçimleri ve büyüklükleri aynıdır", ["Renkleri farklıdır", "Biri büyük biri küçüktür"]), Q("Bir kareyi döndürünce ne olur?", "🔄", "Yine aynı karedir", ["Üçgen olur", "Küçülür"]));
    return { quiz, pairs: [P("🔶", "🔶"), P("🔺", "🔺"), P("⚪", "⚪"), P("🟦", "🟦"), P("⭐", "⭐"), P("❤️", "❤️")], pairHint: "Eş olan şekilleri eşleştir.",
      groups: [{ t: "Eş mi?", c: [["Eş", "✅"], ["Eş değil", "❌"]], i: PAIRS.slice(0, 8).map(p => [p[0] + " " + p[1], "", p[2] ? 0 : 1]) }] };
  }
  function invariance() {
    const quiz = [Q("Bir üçgeni döndürürsek hangi şekil olur?", "🔺", "Yine üçgen", ["Kare", "Daire"]), Q("Bir kareyi büyütürsek hangi şekil olur?", "🟥", "Yine kare", ["Dikdörtgen", "Üçgen"]), Q("Ters çevrilen silindir hangi cisimdir?", "🥫", "Yine silindir", ["Koni", "Küre"]), Q("Yan yatırılan koni hangi cisimdir?", "🍦", "Yine koni", ["Küp", "Silindir"]),
      Q("Şeklin yeri değişince kenar sayısı ne olur?", "🔁", "Değişmez", ["Artar", "Azalır"]), Q("Büyük ve küçük iki üçgenin ortak özelliği nedir?", "🔺", "İkisinin de 3 kenarı vardır", ["Aynı büyüklüktedir", "İkisi de yuvarlaktır"]), Q("🔻 hangi şekildir?", "🔻", "Üçgen", ["Kare", "Beşgen"]), Q("🔷 kaç kenarlıdır?", "🔷", "4", ["3", "5"])];
    return { quiz, pairs: [P("🔺", "🔻"), P("🟥", "🔲"), P("⚪", "⭕"), P("📦", "Yan yatmış koli"), P("🥫", "Ters konserve"), P("🍦", "Ters külah")], pairHint: "Konumu değişse de aynı şekil olanları eşleştir.",
      groups: [{ t: "Kaç kenarlı?", c: [["3 kenarlı", "🔺"], ["4 kenarlı", "🟥"]], i: [["🔺", "", 0], ["🔻", "", 0], ["◀️", "", 0], ["⚠️", "", 0], ["🟥", "", 1], ["🔷", "", 1], ["🔶", "", 1], ["▬", "", 1]] }] };
  }
  function directions(level) {
    const AR = { r: "➡️", l: "⬅️", u: "⬆️", d: "⬇️" }, WD = { r: "sağa", l: "sola", u: "yukarı", d: "aşağı" };
    const path = () => { const dx = ri(1, 3) * (R(2) ? 1 : -1), dy = ri(1, 3) * (R(2) ? 1 : -1); return { dx, dy }; };
    const seq = (dx, dy) => (dx > 0 ? AR.r : AR.l).repeat(Math.abs(dx)) + (dy > 0 ? AR.u : AR.d).repeat(Math.abs(dy));
    const quiz = many(9, () => { const { dx, dy } = path(); const t = (dx > 0 ? "r" : "l"), v = (dy > 0 ? "u" : "d");
      return { q: "🐰 havuca gitmeli: " + Math.abs(dx) + " adım " + WD[t] + ", " + Math.abs(dy) + " adım " + WD[v] + ". Hangi ok dizisi doğru?", e: "🐰 ➜ 🥕", o: [seq(dx, dy), seq(-dx, dy), seq(dx + (dx > 0 ? 1 : -1), -dy)] }; })
      .concat([Q("➡️ oku hangi yönü gösterir?", "➡️", "Sağ", ["Sol", "Yukarı"]), Q("⬅️ oku hangi yönü gösterir?", "⬅️", "Sol", ["Sağ", "Aşağı"]), Q("Sağa dönüp 2 adım gitmenin kodu hangisi?", "🤖", "↪️ ⬆️⬆️", ["↩️ ⬆️⬆️", "⬇️⬇️"])]);
    if (level >= 2) quiz.push(...many(5, () => { const { dx, dy } = path(); const n = Math.abs(dx) + Math.abs(dy); return { q: "Robot " + Math.abs(dx) + " kare " + (dx > 0 ? "sağa" : "sola") + ", " + Math.abs(dy) + " kare " + (dy > 0 ? "yukarı" : "aşağı") + " gidecek. En kısa yol kaç adımdır?", e: "🤖", o: near(n, 2, 10, 1).map(String) }; }));
    return { quiz, pairs: [P("➡️", "Sağ"), P("⬅️", "Sol"), P("⬆️", "Yukarı"), P("⬇️", "Aşağı"), P("↪️", "Sağa dön"), P("↩️", "Sola dön")], pairHint: "Oku gösterdiği yönle eşleştir.",
      groups: [{ t: "Yatay mı, dikey mi?", c: [["Sağ ya da sol", "↔️"], ["Yukarı ya da aşağı", "↕️"]], i: [["➡️", "", 0], ["⬅️", "", 0], ["➡️➡️", "", 0], ["⬅️⬅️⬅️", "", 0], ["⬆️", "", 1], ["⬇️", "", 1], ["⬆️⬆️", "", 1], ["⬇️⬇️⬇️", "", 1]] }],
      orders: [{ t: "Okula gitme yönergesini sırala.", i: [["Evden çık", "🏠"], ["2 sokak ileri yürü", "⬆️"], ["Sağa dön", "↪️"], ["Okula var", "🏫"]] }, { t: "Robotun kodunu sırala: önce 2 ileri, sonra sağa dön, sonra 1 ileri.", i: [["⬆️", ""], ["⬆️", ""], ["↪️", ""], ["⬆️", ""]] }].slice(0, 1) };
  }
  function symmetry(level) {
    const SYM = ["A", "H", "M", "O", "T", "U", "V", "W", "X", "Y", "İ"], NON = ["F", "G", "J", "L", "N", "P", "R", "S", "Z", "Ğ"];
    const quiz = many(8, () => { const a = pick(SYM), b = shuf(NON).slice(0, 2); return { q: "Hangi harf dikey bir doğruya göre simetriktir?", e: "🪞", o: [a].concat(b) }; })
      .concat([Q("Simetri doğrusu şekli nasıl ayırır?", "🦋", "İki eş parçaya", ["İki farklı parçaya", "Üç parçaya"]), Q("Hangisi simetriktir?", "🪞", ["Kelebek", "🦋"], [["Ayakkabı teki", "👟"], ["Anahtar", "🔑"]]), Q("Aynada görüntü nasıldır?", "🪞", "Sağ ve sol yer değiştirir", ["Baş aşağı olur", "Küçülür"])]);
    if (level >= 3) quiz.push(Q("Karenin kaç simetri doğrusu vardır?", "🟥", "4", ["2", "1"]), Q("Dikdörtgenin kaç simetri doğrusu vardır?", "▬", "2", ["4", "1"]), Q("Eşkenar üçgenin kaç simetri doğrusu vardır?", "🔺", "3", ["1", "2"]), Q("Dairenin kaç simetri doğrusu vardır?", "⚪", "Sayısız", ["1", "4"]),
      Q("Bir şeklin yarısı ◖ ise simetrisiyle tamamlanmış hali hangisi olur?", "◖", "⚫", ["◗◗", "◖◖"]), Q("Simetri doğrusunun bir yanında 3 kare varsa diğer yanında kaç kare olur?", "🟦🟦🟦 | ?", "3", ["1", "6"]));
    return { quiz, pairs: level >= 3 ? [P("Kare", "4 simetri doğrusu"), P("Dikdörtgen", "2 simetri doğrusu"), P("Eşkenar üçgen", "3 simetri doğrusu"), P("Daire", "Sayısız simetri doğrusu"), P("◖", "◗"), P("🫲", "🫱")] : [P("◖", "◗"), P("🫲", "🫱"), P("⬅️", "➡️"), P("◀️", "▶️"), P("↩️", "↪️"), P("👈", "👉")], pairHint: "Simetrik eşini bul.",
      groups: [{ t: "Dikey simetri doğrusu var mı?", c: [["Simetrik", "🦋"], ["Simetrik değil", "🚫"]], i: shuf(SYM).slice(0, 4).map(x => [x, "", 0]).concat(shuf(NON).slice(0, 4).map(x => [x, "", 1])) }] };
  }
  function angles(mode) {
    let quiz = [];
    if (mode === "donme") quiz = [Q("Çeyrek dönüş hangi açıyı oluşturur?", "↪️", "Dik açı", ["Dar açı", "Doğru açı"]), Q("Yarım dönüş yapan kişi nereye bakar?", "🔄", "Arkasına", ["Sağına", "Hiç dönmemiş olur"]), Q("Tam dönüş yapan kişi nereye bakar?", "🔁", "Başladığı yöne", ["Arkasına", "Sağına"]), Q("Saat 3'te akrep ile yelkovan nasıl bir açı yapar?", "🕒", "Dik açı", ["Dar açı", "Geniş açı"]),
      Q("Açıyı oluşturan iki ışının ortak noktasına ne denir?", "📐", "Köşe", ["Kenar", "Yüz"]), Q("Hangisinde dönme hareketi vardır?", "🚪", "Açılan kapı", ["Duran taş", "Düz çizgi"]), Q("Makas ağzını açtıkça açı ne olur?", "✂️", "Büyür", ["Küçülür", "Değişmez"]), Q("Dört çeyrek dönüş ne eder?", "🔁", "Tam dönüş", ["Yarım dönüş", "Dik açı"])];
    else if (mode === "olcme") quiz = [Q("Açıyı ölçmek için hangi araç kullanılır?", "📐", "Açıölçer", ["Cetvel", "Terazi"]), Q("Açı ölçüsünün birimi nedir?", "📐", "Derece", ["Metre", "Kilogram"]), Q("Dik açı kaç derecedir?", "📐", "90 derece", ["45 derece", "180 derece"]), Q("Herkes farklı bir ölçüt kullanırsa ne olur?", "🤔", "Sonuçlar birbirini tutmaz", ["Hep aynı sonuç çıkar", "Açı büyür"]),
      Q("Kâğıt köşesi hangi açıya örnektir?", "📄", "Dik açı", ["Geniş açı", "Dar açı"]), Q("Standart ölçme aracı neden gereklidir?", "📏", "Herkes aynı sonucu bulsun diye", ["Daha renkli olsun diye", "Açı büyüsün diye"]), Q("Yarım dönüş kaç derecedir?", "🔄", "180 derece", ["90 derece", "360 derece"]), Q("Tam dönüş kaç derecedir?", "🔁", "360 derece", ["180 derece", "100 derece"])];
    else quiz = [Q("Saat 1'de akrep ile yelkovan arasındaki açı nasıldır?", "🕐", "Dar açı", ["Dik açı", "Geniş açı"]), Q("Saat 3'te akrep ile yelkovan arasındaki açı nasıldır?", "🕒", "Dik açı", ["Dar açı", "Geniş açı"]), Q("Saat 5'te akrep ile yelkovan arasındaki açı nasıldır?", "🕔", "Geniş açı", ["Dar açı", "Dik açı"]), Q("Saat 2'de akrep ile yelkovan arasındaki açı nasıldır?", "🕑", "Dar açı", ["Geniş açı", "Dik açı"]),
      Q("Saat 4'te akrep ile yelkovan arasındaki açı nasıldır?", "🕓", "Geniş açı", ["Dik açı", "Dar açı"]), Q("Dik açıdan küçük açıya ne denir?", "📐", "Dar açı", ["Geniş açı", "Tam açı"]), Q("Dik açıdan büyük açıya ne denir?", "📐", "Geniş açı", ["Dar açı", "Sıfır açı"]), Q("Kitabın köşesi hangi açıya örnektir?", "📘", "Dik açı", ["Dar açı", "Geniş açı"]), Q("Pizza diliminin sivri ucu hangi açıya örnektir?", "🍕", "Dar açı", ["Geniş açı", "Dik açı"])];
    return { quiz, pairs: [P("🕐 Saat 1", "Dar açı"), P("🕒 Saat 3", "Dik açı"), P("🕔 Saat 5", "Geniş açı"), P("Çeyrek dönüş", "90 derece"), P("Yarım dönüş", "180 derece"), P("Tam dönüş", "360 derece")], pairHint: "Birbirine uyanları eşleştir.",
      groups: [{ t: "Dar açı mı, geniş açı mı?", c: [["Dar açı", "🔻"], ["Geniş açı", "📖"]], i: [["Saat 1", "🕐", 0], ["Saat 2", "🕑", 0], ["Pizza dilimi ucu", "🍕", 0], ["Az açılmış makas", "✂️", 0], ["Saat 4", "🕓", 1], ["Saat 5", "🕔", 1], ["Çok açılmış yelpaze", "🪭", 1], ["Arkaya yaslanmış sandalye", "🪑", 1]] }],
      orders: [{ t: "Küçükten büyüğe sırala.", i: [["Dar açı", ""], ["Dik açı", ""], ["Geniş açı", ""], ["Tam dönüş", ""]] }] };
  }
  function perimeter(level) {
    const quiz = many(5, () => { const a = ri(2, 12); return { q: "Bir kenarı " + a + " cm olan karenin çevresi kaç cm?", e: "🟥", o: near(4 * a, 4, 60, 2).map(x => x + " cm") }; })
      .concat(many(5, () => { const a = ri(2, 9), b = a + ri(1, 6); return { q: "Kısa kenarı " + a + " cm, uzun kenarı " + b + " cm olan dikdörtgenin çevresi kaç cm?", e: "▬", o: [2 * (a + b), a + b, a * b === 2 * (a + b) ? a * b + 2 : a * b].map(x => x + " cm") }; }))
      .concat(many(5, () => { const s = [ri(2, 9), ri(2, 9), ri(2, 9)]; return { q: "Kenarları " + s.join(" cm, ") + " cm olan üçgenin çevresi kaç cm?", e: "🔺", o: near(s[0] + s[1] + s[2], 3, 40, 1).map(x => x + " cm") }; }))
      .concat([Q("Çevre uzunluğu nedir?", "📏", "Kenar uzunluklarının toplamı", ["İçindeki karelerin sayısı", "En uzun kenar"]), Q("Çevreyi ölçmek için hangisi kullanılır?", "📏", "Cetvel", ["Terazi", "Termometre"])]);
    if (level === 3) quiz.push(Q("Bahçenin çevresini adımla ölçtük: 24 adım. Bu ölçme nasıldır?", "👣", "Standart olmayan ölçme", ["Standart ölçme", "Kütle ölçme"]));
    return { quiz, pairs: [P("Kenarı 3 cm olan kare", "12 cm"), P("Kenarı 5 cm olan kare", "20 cm"), P("3 cm ve 5 cm'lik dikdörtgen", "16 cm"), P("Kenarları 3, 4, 5 cm olan üçgen", "12 cm"), P("Kenarı 2 cm olan kare", "8 cm"), P("2 cm ve 7 cm'lik dikdörtgen", "18 cm")], pairHint: "Şekli çevre uzunluğuyla eşleştir.",
      groups: [{ t: "Çevresi 20 cm'den kısa mı, uzun mu?", c: [["20 cm'den kısa", "⬇️"], ["20 cm'den uzun", "⬆️"]], i: [["Kenarı 3 cm olan kare", "", 0], ["2 ve 6 cm'lik dikdörtgen", "", 0], ["Kenarları 4 cm olan üçgen", "", 0], ["Kenarı 4 cm olan kare", "", 0], ["Kenarı 6 cm olan kare", "", 1], ["5 ve 8 cm'lik dikdörtgen", "", 1], ["Kenarları 9 cm olan üçgen", "", 1], ["Kenarı 7 cm olan kare", "", 1]] }],
      orders: [{ t: "Çevresi küçükten büyüğe sırala.", i: [["Kenarı 2 cm kare", ""], ["Kenarı 3 cm kare", ""], ["Kenarı 5 cm kare", ""], ["Kenarı 8 cm kare", ""]] }] };
  }
  function area() {
    const grid = (w, hh) => Array.from({ length: hh }, () => "🟩".repeat(w)).join("\n");
    const quiz = many(10, () => { const w = ri(2, 6), hh = ri(2, 4); return { q: "Şekil kaç birim kareden oluşuyor?", e: grid(w, hh), o: near(w * hh, 2, 30, 1).map(String) }; })
      .concat([Q("Alan neyi gösterir?", "🟩", "Bir yüzeyin kapladığı yeri", ["Kenarların toplamını", "Bir nesnenin ağırlığını"]), Q("Masanın üstünü defterlerle kapladık: 8 defter. Bu ölçme nasıldır?", "📒", "Standart olmayan birimle ölçme", ["Uzunluk ölçme", "Sıvı ölçme"]), Q("Hangi yüzeyin alanı daha büyüktür?", "📏", "Sınıf tahtası", ["Silgi", "Pul"])]);
    return { quiz, pairs: [[2, 2], [2, 3], [3, 3], [2, 4], [3, 4], [2, 5]].map(([w, hh]) => P(grid(w, hh), w * hh + " birim kare")), pairHint: "Şekli birim kare sayısıyla eşleştir.",
      groups: [{ t: "Alanı küçük mü, büyük mü?", c: [["Küçük yüzey", "🔹"], ["Büyük yüzey", "🟦"]], i: [["Pul", "📮", 0], ["Silgi", "🧽", 0], ["Madenî para", "🪙", 0], ["Kibrit kutusu", "🧰", 0], ["Sınıf tabanı", "🏫", 1], ["Futbol sahası", "🏟️", 1], ["Halı", "🟥", 1], ["Yatak", "🛏️", 1]] }],
      orders: [{ t: "Alanı küçükten büyüğe sırala.", i: [["Pul", "📮"], ["Defter", "📒"], ["Masa", "🪑"], ["Sınıf", "🏫"]] }] };
  }

  /* ----- veri ve olasılık ----- */
  const CATS = [["Elma", "🍎"], ["Muz", "🍌"], ["Çilek", "🍓"], ["Portakal", "🍊"], ["Kedi", "🐱"], ["Köpek", "🐶"], ["Kuş", "🐦"], ["Futbol", "⚽"], ["Basketbol", "🏀"], ["Yüzme", "🏊"]];
  function data(level) {
    const make = () => { const g = shuf([[0, 1, 2, 3], [4, 5, 6], [7, 8, 9]][R(3)]).slice(0, 3).map(i => CATS[i]); const c = distinct(3, 2, level === 1 ? 6 : 9); return g.map((x, i) => [x[0], x[1], c[i]]); };
    const show = d => d.map(([n, e, c]) => e + " " + "▮".repeat(c)).join("\n");
    const quiz = many(14, () => { const d = make(); const s = d.slice().sort((a, b) => b[2] - a[2]); const t = R(level === 1 ? 2 : 4);
      if (t === 0) return { q: "Grafikte en çok hangisi seçilmiş?", e: show(d), o: [[s[0][0], s[0][1]], [s[1][0], s[1][1]], [s[2][0], s[2][1]]] };
      if (t === 1) return { q: "Grafikte en az hangisi seçilmiş?", e: show(d), o: [[s[2][0], s[2][1]], [s[1][0], s[1][1]], [s[0][0], s[0][1]]] };
      if (t === 2) return { q: s[0][0] + ", " + s[2][0] + " seçeneğinden kaç fazla?", e: show(d), o: near(s[0][2] - s[2][2], 0, 12, 1).map(String) };
      const tot = d.reduce((x, y) => x + y[2], 0); return { q: "Toplam kaç kişi seçim yapmış?", e: show(d), o: near(tot, 3, 40, 1).map(String) }; });
    quiz.push(Q("Verileri düzenli göstermek için ne kullanırız?", "📊", "Tablo ya da grafik", ["Sadece hafıza", "Rastgele çizim"]), Q("Çetele tablosunda ‖‖‖‖ kaç sayılır?", "✏️", "4", ["5", "1"]));
    if (level >= 3) quiz.push(Q("Hangisi sayma ile elde edilen nicel veridir?", "🔢", "Sınıftaki kitap sayısı", ["En sevilen renk", "Göz rengi"]), Q("Hangisi kategorik veridir?", "🏷️", "En sevilen meyve", ["Boy uzunluğu", "Kardeş sayısı"]));
    const d = make();
    return { quiz, pairs: [P("▮▮▮", "3"), P("▮▮▮▮▮", "5"), P("▮▮", "2"), P("▮▮▮▮▮▮▮", "7"), P("▮▮▮▮", "4"), P("▮▮▮▮▮▮", "6")], pairHint: "Çubuğu gösterdiği sayıyla eşleştir.",
      groups: [level >= 3 ? { t: "Kategorik mi, nicel mi?", c: [["Kategorik veri", "🏷️"], ["Nicel veri", "🔢"]], i: [["En sevilen renk", "🎨", 0], ["Doğduğu ay", "📅", 0], ["Evcil hayvan türü", "🐾", 0], ["Tercih edilen spor", "⚽", 0], ["Kardeş sayısı", "👫", 1], ["Okunan kitap sayısı", "📚", 1], ["Boy uzunluğu", "📏", 1], ["Günlük su bardağı", "🥛", 1]] }
        : { t: "Meyve mi, hayvan mı?", c: [["Meyve", "🍎"], ["Hayvan", "🐾"]], i: [["Elma", "🍎", 0], ["Muz", "🍌", 0], ["Çilek", "🍓", 0], ["Portakal", "🍊", 0], ["Kedi", "🐱", 1], ["Köpek", "🐶", 1], ["Kuş", "🐦", 1], ["Balık", "🐟", 1]] }],
      orders: [{ t: "Çok seçilenden az seçilene sırala.", i: d.slice().sort((a, b) => b[2] - a[2]).map(([n, e, c]) => [n + " (" + c + ")", e]) }] };
  }
  function chance() {
    const L = [["Yarın güneşin doğması", "☀️", 2], ["Zar atınca 7 gelmesi", "🎲", 0], ["Yazı tura atınca yazı gelmesi", "🪙", 1], ["Kışın kar yağması", "❄️", 1], ["Bir haftanın 8 gün olması", "📅", 0], ["Suyun yokuş yukarı kendi kendine akması", "💧", 0], ["Zar atınca 6 gelmesi", "🎲", 1], ["Pazartesiden sonra salı gelmesi", "📅", 2],
      ["Torbadaki tek renk kırmızı bilyeden kırmızı çekilmesi", "🔴", 2], ["Kırmızı ve mavi bilyeli torbadan mavi çekilmesi", "🔵", 1], ["Bir kedinin uçması", "🐱", 0], ["Yağmur yağınca yerin ıslanması", "🌧️", 2], ["Bugün okulda arkadaşımla karşılaşmam", "🧒", 1], ["Yılın 13. ayının gelmesi", "🗓️", 0]];
    const W = [["İmkânsız", "🚫"], ["Olabilir", "🤔"], ["Kesin", "✅"]];
    const quiz = L.map(([t, e, k]) => ({ q: t + " nasıl bir olaydır?", e, o: [W[k]].concat(W.filter((_, i) => i !== k)) }));
    return { quiz, pairs: [P("Zar atınca 7 gelmesi", "Zarda 7 yoktur"), P("Yazı tura atınca tura gelmesi", "Yazı da gelebilir"), P("Yarın güneşin doğması", "Her gün olur"), P("Bir haftanın 8 gün olması", "Hafta 7 gündür"), P("Kırmızı bilyeli torbadan kırmızı çekmek", "Başka renk yoktur"), P("Kışın kar yağması", "Her kış yağmayabilir")], pairHint: "Olayı nedeniyle eşleştir.",
      groups: [{ t: "Olabilir mi, imkânsız mı?", c: [["Olabilir", "🤔"], ["İmkânsız", "🚫"]], i: L.filter(x => x[2] < 2).slice(0, 8).map(([t, e, k]) => [t, e, k === 1 ? 0 : 1]) }],
      orders: [{ t: "İmkânsızdan kesine sırala.", i: [["Bir kedinin uçması", "🐱"], ["Zar atınca 6 gelmesi", "🎲"], ["Yarın güneşin doğması", "☀️"]] }] };
  }
  function coding() {
    const quiz = [Q("Kare çizmek için robot kaç kez \"ileri git, sağa dön\" yapmalı?", "🤖", "4 kez", ["3 kez", "6 kez"]), Q("Üçgen çizmek için kaç kenar çizilir?", "🔺", "3", ["4", "5"]), Q("Bir kodu tekrar tekrar çalıştırmaya ne denir?", "🔁", "Döngü", ["Hata", "Silme"]), Q("Koddaki yanlışı bulup düzeltmeye ne denir?", "🐞", "Hata ayıklama", ["Kopyalama", "Çizme"]),
      Q("\"⬆️⬆️↪️⬆️⬆️↪️⬆️⬆️↪️⬆️⬆️↪️\" kodu hangi şekli çizer?", "🤖", "Kare", ["Üçgen", "Daire"]), Q("Dikdörtgen çizen kodda kaç kez dönülür?", "▬", "4", ["2", "3"]), Q("Algoritma nedir?", "📝", "Bir işi yapmak için sıralı adımlar", ["Bir şekil adı", "Bir ölçü birimi"]), Q("Kare çizerken her dönüş kaç derecedir?", "↪️", "90 derece", ["45 derece", "180 derece"])];
    return { quiz, pairs: [P("⬆️", "İleri git"), P("↪️", "Sağa dön"), P("↩️", "Sola dön"), P("🔁", "Tekrarla"), P("🐞", "Hata"), P("🏁", "Bitiş")], pairHint: "Kodu anlamıyla eşleştir.",
      orders: [{ t: "Kare çizen kodu sırala.", i: [["Başla", "🏁"], ["Kalemi indir", "✏️"], ["4 kez tekrarla: ileri git, sağa dön", "🔁"], ["Kalemi kaldır", "⬆️"]] }] };
  }
  function models() {
    const quiz = [Q("Ev çizerken çatı için hangi şekli kullanırız?", "🏠", ["Üçgen", "🔺"], [["Daire", "⚪"], ["Altıgen", "⬡"]]), Q("Güneş çizmek için hangi şekil uygundur?", "☀️", ["Daire", "⚪"], [["Kare", "🟥"], ["Üçgen", "🔺"]]), Q("Kule yapmak için hangi cisimleri üst üste koyarız?", "🏰", "Küp ve silindir", ["Küre ve küre", "Koni ve koni"]),
      Q("Hangi cisim üst üste dengeli durmaz?", "⚽", ["Küre", "⚽"], [["Küp", "🎲"], ["Dikdörtgenler prizması", "📦"]]), Q("Bir arabanın tekerleği için hangi şekil uygundur?", "🚗", ["Daire", "⚪"], [["Kare", "🟥"], ["Üçgen", "🔺"]]), Q("Pencere çizmek için hangi şekil uygundur?", "🪟", ["Kare", "🟥"], [["Daire", "⚪"], ["Üçgen", "🔺"]]),
      Q("Roket modelinin ucunda hangi cisim olur?", "🚀", ["Koni", "🍦"], [["Küp", "🎲"], ["Küre", "⚽"]]), Q("İki üçgeni yan yana koyarak hangi şekli oluşturabiliriz?", "🔺🔻", "Kare ya da dörtgen", ["Daire", "Altıgen değil, beşgen"])];
    return { quiz, pairs: [P("Çatı", "🔺 Üçgen"), P("Tekerlek", "⚪ Daire"), P("Kapı", "▬ Dikdörtgen"), P("Pencere", "🟥 Kare"), P("Roket ucu", "🍦 Koni"), P("Kule gövdesi", "🥫 Silindir")], pairHint: "Model parçasını şekliyle eşleştir.",
      groups: [{ t: "Şekil mi, cisim mi?", c: [["Düzlem şekli", "🔺"], ["Geometrik cisim", "🎲"]], i: [["Üçgen", "🔺", 0], ["Kare", "🟥", 0], ["Daire", "⚪", 0], ["Dikdörtgen", "▬", 0], ["Küp", "🎲", 1], ["Küre", "⚽", 1], ["Silindir", "🥫", 1], ["Koni", "🍦", 1]] }],
      orders: [{ t: "Kule yap: alttan üste sırala.", i: [["Büyük küp", "🟫"], ["Silindir", "🥫"], ["Koni", "🍦"]] }] };
  }

  /* ----- eşleştirme tablosu ----- */
  const K = "Oyun bilgi ve işlem boyutunu destekler; ölçme, çizme ve modelleme sınıfta somut araçlarla yapılmalıdır.";
  const DEF = {
    "MAT.1.1.8": ["k", "Ölçme sınıfta karış, adım ve ataşla yapılmalı; oyun tahmin ve karşılaştırmayı destekler.", () => nonstd()],
    "MAT.1.1.9": ["u", "Paraları tanıma ve değerlerini karşılaştırma oyunla çalışılır.", () => money(1)],
    "MAT.1.3.1": ["k", "Yönergeyi bedenle uygulamak sınıfta yapılmalı; oyun yön oklarını çözümlemeyi destekler.", () => directions(1)],
    "MAT.1.3.2": ["k", "Eşliği somut nesnelerle üst üste koyarak denemek gerekir; oyun görsel karşılaştırmayı destekler.", () => eslik()],
    "MAT.1.3.3": ["u", "", () => solids(1)],
    "MAT.1.3.4": ["u", "", () => shapes(1)],
    "MAT.1.3.5": ["u", "", () => shapes(2)],
    "MAT.1.4.1": ["u", "Veri toplama sınıfta yapılır; oyun grafiği okuma ve karar vermeyi destekler.", () => data(1)],
    "MAT.2.1.1": ["u", "", () => represent(100)],
    "MAT.2.1.2": ["u", "", () => place(99)],
    "MAT.2.1.3": ["u", "", () => ordering(100)],
    "MAT.2.1.4": ["u", "", () => rhythm([2, 3, 4, 5, 10], 100)],
    "MAT.2.1.5": ["u", "", () => patterns(2)],
    "MAT.2.1.6": ["u", "", () => estimate(50)],
    "MAT.2.1.7": ["u", "Bütünü yarıma ve çeyreğe bölmeyi kâğıt katlayarak da deneyin.", () => halves()],
    "MAT.2.1.8": ["u", "", () => money(2)],
    "MAT.2.1.9": ["u", "", () => time(2)],
    "MAT.2.1.10": ["k", K, () => measure(2)],
    "MAT.2.1.11": ["u", "", () => measure(2)],
    "MAT.2.2.1": ["u", "", () => addsub(2, "problem")],
    "MAT.2.2.2": ["u", "", () => addsub(2, "tahmin")],
    "MAT.2.2.3": ["u", "", () => addsub(2, "iliski")],
    "MAT.2.2.4": ["u", "", () => muldiv(2, "model")],
    "MAT.2.2.5": ["u", "", () => muldiv(2, "tahmin")],
    "MAT.2.2.6": ["u", "", () => equality(2)],
    "MAT.2.3.1": ["u", "", () => solids(2)],
    "MAT.2.3.2": ["k", "Yapı kurma somut cisim modelleriyle yapılmalı; oyun parça seçimini destekler.", () => models()],
    "MAT.2.3.3": ["k", "Model oluşturma sınıfta yapılmalı; oyun şekil seçimini destekler.", () => models()],
    "MAT.2.3.4": ["u", "", () => invariance()],
    "MAT.2.3.5": ["k", "Sıvı ölçme sınıfta kaplarla denenmeli; oyun tahmin ve karşılaştırmayı destekler.", () => liquid(2)],
    "MAT.2.3.6": ["k", "Yönergeyi bedenle uygulamak sınıfta yapılmalı; oyun yol ve strateji seçimini destekler.", () => directions(2)],
    "MAT.2.3.7": ["u", "", () => symmetry(2)],
    "MAT.2.4.1": ["u", "Veri toplama sınıfta yapılır; oyun grafiği okuma ve karar vermeyi destekler.", () => data(2)],
    "MAT.3.1.1": ["u", "", () => represent(1000)],
    "MAT.3.1.2": ["u", "", () => place(999)],
    "MAT.3.1.3": ["u", "", () => ordering(1000)],
    "MAT.3.1.4": ["u", "", () => rhythm([2, 3, 4, 5, 6, 7, 8, 9, 10, 100], 1000)],
    "MAT.3.1.5": ["u", "", () => oddEven("tur")],
    "MAT.3.1.6": ["u", "", () => oddEven("toplam")],
    "MAT.3.1.7": ["u", "", () => patterns(3)],
    "MAT.3.1.8": ["u", "", () => estimate(100)],
    "MAT.3.1.9": ["u", "", () => fracModels("yarim")],
    "MAT.3.1.10": ["u", "", () => fracModels("birim")],
    "MAT.3.1.11": ["u", "", () => fracModels("paypayda")],
    "MAT.3.1.12": ["u", "", () => time(3)],
    "MAT.3.1.13": ["u", "", () => timeUnits()],
    "MAT.3.1.14": ["u", "", () => durations()],
    "MAT.3.1.15": ["u", "", () => measure(3)],
    "MAT.3.1.16": ["u", "", () => money(3)],
    "MAT.3.2.1": ["u", "", () => addsub(3, "tahmin")],
    "MAT.3.2.2": ["u", "", () => addsub(3, "islem")],
    "MAT.3.2.3": ["u", "", () => muldiv(3, "tahmin")],
    "MAT.3.2.4": ["u", "", () => muldiv(3, "islem")],
    "MAT.3.2.5": ["u", "", () => steps(3)],
    "MAT.3.2.6": ["u", "", () => { const a = addsub(3, "problem"), b = muldiv(3, "problem"); return { quiz: shuf(a.quiz.concat(b.quiz)).slice(0, 16), pairs: a.pairs, groups: b.groups, orders: a.orders, pairHint: a.pairHint }; }],
    "MAT.3.2.7": ["k", "Problem kurma yazılı yapılmalı; oyun işlem seçimini ve problem yapısını çözümlemeyi destekler.", () => { const a = addsub(3, "problem"), b = muldiv(3, "problem"); return { quiz: a.quiz.filter(q => /Hangi işlem/.test(q.q)).concat(b.quiz.filter(q => /Hangi işlem/.test(q.q))).concat(b.quiz.slice(0, 4)), pairs: b.pairs, groups: a.groups }; }],
    "MAT.3.2.8": ["u", "", () => equality(3)],
    "MAT.3.3.1": ["u", "", () => solids(3)],
    "MAT.3.3.2": ["u", "", () => shapes(3)],
    "MAT.3.3.3": ["k", "Çizim cetvel ve kareli kâğıtla yapılmalı; oyun şekillerin özelliklerini pekiştirir.", () => shapes(3)],
    "MAT.3.3.4": ["u", "", () => perimeter(3)],
    "MAT.3.3.5": ["u", "", () => liquid(3)],
    "MAT.3.3.6": ["u", "", () => symmetry(3)],
    "MAT.3.3.7": ["k", "Simetrik tamamlama kareli kâğıtta yapılmalı; oyun simetriyi tanımayı destekler.", () => symmetry(3)],
    "MAT.3.3.8": ["k", "Kodlama ve tamamlama sınıfta yapılmalı; oyun yön kodlarını ve simetriyi destekler.", () => { const a = symmetry(3), b = coding(); return { quiz: a.quiz.concat(b.quiz.slice(0, 4)), pairs: b.pairs, groups: a.groups, orders: b.orders }; }],
    "MAT.3.4.1": ["u", "Veri toplama sınıfta yapılır; oyun grafiği okuma ve karar vermeyi destekler.", () => data(3)],
    "MAT.4.1.1": ["u", "", () => represent(999999)],
    "MAT.4.1.2": ["u", "", () => place(999999)],
    "MAT.4.1.3": ["u", "", () => ordering(999999)],
    "MAT.4.1.4": ["u", "", () => rhythm([6, 7, 8, 9, 25, 50, 100, 1000], 10000)],
    "MAT.4.1.5": ["u", "", () => patterns(4)],
    "MAT.4.1.6": ["u", "", () => frac4("tur")],
    "MAT.4.1.7": ["u", "", () => frac4("denk")],
    "MAT.4.1.8": ["u", "", () => frac4("birimkars")],
    "MAT.4.1.9": ["u", "", () => frac4("esitpayda")],
    "MAT.4.1.10": ["u", "", () => frac4("cokluk")],
    "MAT.4.1.11": ["u", "", () => frac4("islem")],
    "MAT.4.1.12": ["u", "", () => frac4("problem")],
    "MAT.4.1.13": ["u", "", () => measure(4)],
    "MAT.4.2.1": ["u", "", () => addsub(4, "tahmin")],
    "MAT.4.2.2": ["u", "", () => addsub(4, "islem")],
    "MAT.4.2.3": ["u", "", () => muldiv(4, "tahmin")],
    "MAT.4.2.4": ["u", "", () => muldiv(4, "kisayol")],
    "MAT.4.2.5": ["u", "", () => muldiv(4, "islem")],
    "MAT.4.2.6": ["k", "Yönerge oluşturma sınıfta yazılı yapılmalı; oyun verilen yönergeleri izlemeyi destekler.", () => steps(4)],
    "MAT.4.2.7": ["u", "", () => { const a = addsub(4, "problem"), b = muldiv(4, "problem"); return { quiz: shuf(a.quiz.concat(b.quiz)).slice(0, 16), pairs: b.pairs, groups: a.groups, orders: a.orders, pairHint: b.pairHint }; }],
    "MAT.4.2.8": ["k", "Problem kurma yazılı yapılmalı; oyun işlem seçimini ve problem yapısını çözümlemeyi destekler.", () => { const a = addsub(4, "problem"), b = muldiv(4, "problem"); return { quiz: a.quiz.filter(q => /Hangi işlem/.test(q.q)).concat(b.quiz.filter(q => /Hangi işlem/.test(q.q))).concat(a.quiz.slice(0, 4)), pairs: b.pairs, groups: b.groups }; }],
    "MAT.4.2.9": ["u", "", () => equality(4)],
    "MAT.4.3.1": ["k", "Açınımlar kâğıttan kesilip katlanarak denenmeli; oyun açınım ve cisim ilişkisini destekler.", () => solids(4, "acinim")],
    "MAT.4.3.2": ["u", "", () => shapes(4)],
    "MAT.4.3.3": ["u", "", () => perimeter(4)],
    "MAT.4.3.4": ["u", "", () => area()],
    "MAT.4.3.5": ["u", "", () => angles("donme")],
    "MAT.4.3.6": ["k", "Ölçme sınıfta araçlarla denenmeli; oyun standart araç gerekliliğini tartışmayı destekler.", () => angles("olcme")],
    "MAT.4.3.7": ["u", "", () => angles("sinif")],
    "MAT.4.3.8": ["u", "", () => symmetry(4)],
    "MAT.4.3.9": ["k", "Simetri çizimi kareli kâğıtta yapılmalı; oyun simetri doğrusunu tanımayı destekler.", () => symmetry(4)],
    "MAT.4.3.10": ["k", "Kodlama blok ya da kâğıt üzerinde uygulanmalı; oyun kod okuma ve şekil ilişkisini destekler.", () => coding()],
    "MAT.4.4.1": ["u", "", () => chance()],
    "MAT.4.4.2": ["u", "Veri toplama sınıfta yapılır; oyun grafiği okuma ve karar vermeyi destekler.", () => data(4)]
  };
  Object.keys(DEF).forEach(code => { const [fit, note, fn] = DEF[code]; BANK.gen(code, fn, fit, note); });
  if (typeof window !== "undefined") window.MATGEN = { represent, place, ordering, rhythm, patterns, yaz, F };
})();
