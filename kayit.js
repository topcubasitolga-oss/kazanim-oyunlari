/* İçerik kaydı. Her öğrenme çıktısının oyun havuzu burada toplanır.
   Anahtar çıktı kodudur. Türkçede aynı kod her temada yinelendiği için anahtar "kod@tema" biçimindedir (ör. T.O.1.2@3).

   Kısa yazım (BANK.dsl):
     #KOD u|k|d açıklama   yeni çıktı; u = oyuna uygun, k = kısmen uygun, d = oyuna uygun değil
     q Soru | görsel | Doğru | Yanlış | Yanlış          çoktan seçmeli (ilk seçenek doğru)
     p Sol | Sağ                                          eşleştirme çifti
     g Başlık | Kategori A | Kategori B | 0:öğe | 1:öğe  gruplama (öğenin başındaki sayı kategori sırası)
     s Yönerge | birinci | ikinci | üçüncü                 sıralama (doğru sırayla yazılır)
     h Eşleştirme ipucu
   Alt satıra geçmek için ¶ kullanılır.
   Her metne "~görsel" eklenebilir: "Elma~🍎". */
const BANK = (function () {
  const M = Object.create(null);
  const FITS = { u: "uygun", k: "kismen", d: "degil" };
  function put(key, e) { M[key] = Object.assign(M[key] || {}, e); return M[key]; }
  function gen(key, fn, fit, note) { const e = put(key, { gen: fn }); if (fit) { e.fit = FITS[fit] || fit; e.fitNote = note || e.fitNote || ""; } return e; }
  function mark(key, fit, note) { const e = put(key, {}); e.fit = FITS[fit] || fit; if (note) e.fitNote = note; return e; }
  const nl = s => s.replace(/¶/g, "\n");
  const opt = s => { s = nl(s.trim()); const i = s.lastIndexOf("~"); return i > 0 ? [s.slice(0, i).trim(), s.slice(i + 1).trim()] : s; };
  const pairOf = s => { const o = opt(s); return Array.isArray(o) ? o : [o, ""]; };
  function dsl(src) {
    let cur = null;
    src.split("\n").forEach(raw => {
      const line = raw.trim();
      if (!line || line.startsWith("//")) return;
      const t = line[0], rest = line.slice(1).trim();
      if (t === "#") {
        const m = rest.match(/^(\S+)\s*([ukd])?(?:\s+(.*))?$/);
        cur = put(m[1], {});
        ["quiz", "pairs", "groups", "orders"].forEach(k => { cur[k] = cur[k] || []; });
        if (m[2]) { cur.fit = FITS[m[2]]; if (m[3]) cur.fitNote = m[3]; }
        return;
      }
      if (!cur) return;
      const f = rest.split("|").map(x => x.trim());
      if (t === "q") cur.quiz.push({ q: nl(f[0]), e: nl(f[1] || ""), o: f.slice(2).filter(Boolean).map(opt) });
      else if (t === "p") cur.pairs.push([opt(f[0]), opt(f[1])]);
      else if (t === "g") {
        const c = [], i = [];
        f.slice(1).forEach(x => { const m = x.match(/^(\d):\s*(.*)$/); if (m) { const o = pairOf(m[2]); i.push([o[0], o[1], +m[1]]); } else c.push(pairOf(x)); });
        cur.groups.push({ t: f[0], c, i });
      }
      else if (t === "s") cur.orders.push({ t: f[0], i: f.slice(1).map(pairOf) });
      else if (t === "h") cur.pairHint = rest;
      else if (t === "n") cur.fitNote = rest;
    });
  }
  const has = e => !!e && (!!e.gen || (e.quiz || []).length >= 4 || (e.pairs || []).length >= 4 || (e.groups || []).length > 0 || (e.orders || []).length > 0);
  function info(key) {
    const e = M[key];
    if (!e) return { fit: null, ready: false, note: "" };
    const ready = e.fit !== "degil" && has(e);
    return { fit: e.fit || (ready ? "uygun" : null), ready, note: e.fitNote || "" };
  }
  /* Üretici havuzlar sabit tohumlarla üretilir: her açılışta SEEDS tohumdan biri seçilir.
     Böylece bütün soru metinleri önceden bilinir ve hazır seslendirilebilir. */
  const SEEDS = 4;
  const hs = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
  const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function get(key, seed) {
    const e = M[key];
    if (!e) return null;
    const o = { quiz: (e.quiz || []).slice(), pairs: (e.pairs || []).slice(), groups: (e.groups || []).slice(), orders: (e.orders || []).slice(),
      pairHint: e.pairHint, fit: e.fit, fitNote: e.fitNote || "", lang: e.lang };
    if (e.gen) {
      let g = null;
      if (seed == null) seed = Math.floor(Math.random() * SEEDS);
      const keep = Math.random; Math.random = rng(hs(key) + seed * 7919);
      try { g = e.gen() || {}; } catch (err) { g = {}; if (window.console) console.error(key, err); } finally { Math.random = keep; }
      ["quiz", "pairs", "groups", "orders"].forEach(k => { if (g[k]) o[k] = o[k].concat(g[k]); });
      if (!o.pairHint && g.pairHint) o.pairHint = g.pairHint;
      if (!o.fit && g.fit) o.fit = g.fit;
      if (!o.fitNote && g.fitNote) o.fitNote = g.fitNote;
    }
    const tx = x => Array.isArray(x) ? String(x[0]) : String(x);
    o.quiz = o.quiz.filter(q => q && q.q && q.o && q.o.length >= 2 && new Set(q.o.map(tx)).size === q.o.length);
    o.pairs = o.pairs.filter((p, i, A) => p && A.findIndex(x => tx(x[1]) === tx(p[1]) || tx(x[0]) === tx(p[0])) === i);
    o.groups = o.groups.filter(s => s && s.c && s.c.length >= 2 && s.i && s.i.length >= 4);
    o.orders = o.orders.filter(s => s && s.i && s.i.length >= 3);
    if (o.quiz.length < 4) o.quiz = [];
    if (o.pairs.length < 4) o.pairs = [];
    if (!o.fit) o.fit = "uygun";
    return o;
  }
  return { put, gen, mark, dsl, get, info, raw: M, SEEDS };
})();
