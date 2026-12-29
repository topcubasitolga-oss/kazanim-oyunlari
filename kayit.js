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
   Her metne "~görsel" eklenebilir: "Elma~🍎".

   Düzey etiketi: q harfinin hemen ardına bilişsel basamağın numarası yazılır (q1 ... q6).
     1 hatırlama, 2 anlama, 3 uygulama, 4 çözümleme, 5 değerlendirme, 6 yaratma
     Ekranda üç küme gösterilir (BANK.kume): 1 hatırlama, 2-3 anlama ve uygulama, 4-6 üst düzey düşünme.
     Etiketleme ölçütü (sorunun öğrenciden istediği zihinsel iş):
       1 hatırlama      öğrenilen bilgiyi ya da kuralı tanır, söyler
       2 anlama         nedenini açıklar, sonucunu kestirir, örneği ayırt eder, metinde verilen bilgiyi bulur
       3 uygulama       bildiğini belirli bir günlük durumda kullanır
       4 çözümleme      iki durumu karşılaştırır, neden ile sonucu ilişkilendirir, veriden örüntü çıkarır
       5 değerlendirme  bir düşünceyi ya da öneriyi ölçüte göre yargılar, en uygun çözümü seçer
       6 yaratma        çoktan seçmeliyle ölçülmez: sözlü ve açık uçlu sorularla (a satırları) çalışılır
   Bağlam: "b Başlık¶Metin" satırı bir bağlam açar; ardından gelen q ve a satırları o bağlamın sorularıdır.
     Bağlam metni sorunun görsel alanına yerleşir (q.e), soru bağlamın sıra numarasını taşır (q.ctx).
     Bağlam, q ya da a olmayan ilk satırda ya da boş bir b satırında kapanır.
     Bir bağlamın soruları basamak basamak ilerler: bilgiyi bul (2), ilişkiyi kur (4), karar ver (5).
   Sözlü ve açık uçlu soru: "a Soru | ölçüt | ölçüt | ölçüt". Doğru cevap işaretlenmez; öğrenci anlatır, süre tutulur.
     Ölçütler öğretmen içindir: yanıtta aranacaklar. Basamağı yazılmazsa 6 (yaratma) sayılır; a5 gibi de yazılabilir.
     Havuzda acik dizisinde durur: { q, e, k: [ölçütler], lv, ctx }. Bağlamsız a satırları bağlamlardan önce yazılır.

   Deneme içeriği (BANK.deneme, icerik/deneme.js): aynı yazımla ayrı bir depoda durur ve yalnızca deneme modunda
   (adreste ?deneme) havuza katılır; o çıktının soruları deneme deposundakilerle değişir, eşleştirme, gruplama ve sıralama
   aynı kalır. Onaylanan içerik dersin kendi dosyasına taşınır. */
const BANK = (function () {
  const M = Object.create(null);
  const FITS = { u: "uygun", k: "kismen", d: "degil" };
  function put(key, e) { M[key] = Object.assign(M[key] || {}, e); return M[key]; }
  function gen(key, fn, fit, note) { const e = put(key, { gen: fn }); if (fit) { e.fit = FITS[fit] || fit; e.fitNote = note || e.fitNote || ""; } return e; }
  function mark(key, fit, note) { const e = put(key, {}); e.fit = FITS[fit] || fit; if (note) e.fitNote = note; return e; }
  const nl = s => s.replace(/¶/g, "\n");
  const opt = s => { s = nl(s.trim()); const i = s.lastIndexOf("~"); return i > 0 ? [s.slice(0, i).trim(), s.slice(i + 1).trim()] : s; };
  const pairOf = s => { const o = opt(s); return Array.isArray(o) ? o : [o, ""]; };
  function dsl(src, depo) {
    const S = depo || M;
    let cur = null, ctx = null;
    src.split("\n").forEach(raw => {
      const line = raw.trim();
      if (!line || line.startsWith("//")) return;
      const t = line[0];
      // q3 Soru | ... : q harfine bitişik rakam düzey etiketidir.
      const lv = (t === "q" || t === "a") && /^[1-6]\s/.test(line.slice(1)) ? +line[1] : 0;
      const rest = line.slice(lv ? 2 : 1).trim();
      if (t !== "q" && t !== "a") ctx = null;
      if (t === "#") {
        const m = rest.match(/^(\S+)\s*([ukd])?(?:\s+(.*))?$/);
        cur = S[m[1]] = Object.assign(S[m[1]] || {}, {});
        ["quiz", "pairs", "groups", "orders", "acik"].forEach(k => { cur[k] = cur[k] || []; });
        if (m[2]) { cur.fit = FITS[m[2]]; if (m[3]) cur.fitNote = m[3]; }
        return;
      }
      if (!cur) return;
      if (t === "b") { if (rest) { cur.ctxN = (cur.ctxN || 0) + 1; ctx = { n: cur.ctxN, t: nl(rest) }; } return; }
      const f = rest.split("|").map(x => x.trim());
      if (t === "q") {
        const q = { q: nl(f[0]), e: ctx ? ctx.t : nl(f[1] || ""), o: f.slice(2).filter(Boolean).map(opt) };
        if (lv) q.lv = lv;
        if (ctx) q.ctx = ctx.n;
        cur.quiz.push(q);
      }
      else if (t === "a") {
        const q = { q: nl(f[0]), e: ctx ? ctx.t : "", k: f.slice(1).filter(Boolean).map(nl), lv: lv || 6 };
        if (ctx) q.ctx = ctx.n;
        cur.acik.push(q);
      }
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
    // Deneme modunda, denenen çıktının soruları deneme deposundakilerle değişir.
    const d = api.DENEME ? D[key] : null;
    const o = { quiz: (d && d.quiz.length ? d.quiz : e.quiz || []).slice(), pairs: (e.pairs || []).slice(), groups: (e.groups || []).slice(), orders: (e.orders || []).slice(),
      acik: ((d && d.acik) || e.acik || []).filter(q => q && q.q),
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
  /* Düzey kümeleri ve bağlam süzgeci. sec: "" hepsi, "1" hatırlama, "2" anlama ve uygulama, "3" üst düzey düşünme, "b" bağlam temelli,
     "a" sözlü ve açık uçlu (çoktan seçmeli soruların hiçbiri uymaz; o seçimde havuzun acik dizisi kullanılır). */
  const kume = lv => lv >= 4 ? 3 : lv >= 2 ? 2 : lv === 1 ? 1 : 0;
  const uyar = (q, sec) => !sec || (sec === "b" ? !!q.ctx : sec === "a" ? false : kume(q.lv) === +sec);
  const D = Object.create(null);
  const api = { put, gen, mark, dsl, get, info, raw: M, SEEDS, kume, uyar,
    deneme: src => dsl(src, D), denemeVar: key => !!D[key], denemeler: () => Object.keys(D),
    // Deneme modu: adreste ?deneme varsa açılır (araçlar BANK.DENEME = true yazarak açar). Claude'daki kopya (yalnızca sahibinin gördüğü
    // sayfa; window.claude oradadır) hep deneme modundadır: adresine sorgu eklenemez, yeni özellikler orada da denenebilsin.
    DENEME: (typeof location !== "undefined" && /[?&]deneme(?:[=&]|$)/.test(location.search || "")) || (typeof window !== "undefined" && !!(window.claude && window.claude.use)) };
  return api;
})();
