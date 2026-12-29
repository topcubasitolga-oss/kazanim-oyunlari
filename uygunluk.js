/* Şablon uygunluğu.
   Bir öğrenme çıktısında her oyun şablonunun açılıp açılmayacağına içeriğin biçimine ve çıktının türüne bakarak karar verir.
   İlkeler:
   - Soru, eşleştirme, gruplama ve sıralama oyunları içerik yoksa açılmaz.
   - Hareketli hedefli oyunlar (Balon Patlat, Uçan Meyve, Labirent) kısa cevap ister; okuma metinli sorular bu oyunlara girmez.
   - Yarışmalar (Zirve Yarışması, Bilgi Yarışması) en az 10 soruyla oynanır. Havuz çıktının bütün tohumlarındaki sorulardan ve
     eşleştirme çiftlerinden türetilen sorulardan dolar; yetmezse aynı temadaki öbür çıktıların sorularıyla 10'a tamamlanır.
     Soruların en az yarısı çıktının kendisinden gelmelidir.
   - Bilgi Yarışması süreyle oynanır; okuma metinli ya da sınıf düzeyine göre uzun sorular süre baskısıyla çözülmez.
   - Doğru mu Yanlış mı oyununda olumsuz kurulu sorular (… değildir?) çifte olumsuzluk yaratır, kullanılmaz.
   - Hafıza Kartları kısa yazılı ya da resimli kartlarla oynanır; uzun tanımlar konum hatırlamayı okuma işine çevirir.
   - Köstebek Vur üç saniyede tanınabilecek kısa öğeler ister; işlem gerektiren öğeler bu oyuna girmez.
   - Dinî kavram ve ifadeler vurma, patlatma, yakalama oyunlarında; millî değerler vurma oyununda kullanılmaz.
   - Bağlam temelli sorular (q.ctx) okuma metinli soru sayılır: hareketli oyunlara ve süreli yarışmaya girmez.
   - Düzey ya da bağlam seçildiğinde (meta.secim) yalnızca soru oyunları açılır; yarışma, seçimdeki sorular 10'a ulaşıyorsa oynanır.
   - Sözlü ve açık uçlu sorular (havuzda acik) yalnızca Anlat Bakalım'da kullanılır: doğru cevap işaretlenmediği için öbür oyunlara girmez.
     Anlat Bakalım şimdilik deneme şablonudur; yalnızca meta.deneme verildiğinde değerlendirilir.
   Karar çıktının bütün tohumlarındaki havuzlara göre verilir; böylece şablon listesi her açılışta aynı kalır.
   Oyunlar da yalnızca kurala uyan soruları ve öğeleri kullanır (UYGUN.items). */
const UYGUN = (function () {
  const T = x => Array.isArray(x) ? String(x[0]) : String(x);
  const pic = x => Array.isArray(x) && !!x[1];
  const len = s => Array.from(s).length;
  const isText = e => !!e && e.length > 24 && /[a-zçğıöşü]{3,}/i.test(e);
  const passage = q => !!q.ctx || (isText(q.e) && q.e.length > 100);
  const NEG = /(değil|yanlış|olamaz|olmaz|yapılmaz|yapmamalı|yapmayız|etmeyiz|etmemeli|bulunmaz|yoktur|hariç|\bnot\b|n't\b)/i;
  // İşlem: toplama, çıkarma, çarpma, bölme ya da tireli sayı dizisi (kesir çizgisi işlem sayılmaz).
  const OPS = /\d\s*[+\-−×÷*x]\s*\d|\d\s+:\s+\d/;
  const onlyPic = s => !/[\p{L}\p{N}]/u.test(s);
  const LOAD = { 1: 80, 2: 100, 3: 120, 4: 140 };
  const load = q => len(q.q) + q.o.reduce((s, x) => s + len(T(x)), 0);
  const shortOpts = (q, n) => q.o.every(x => len(T(x)) <= n);
  // Sınıf düzeyine göre kart ve köstebek yazısının en çok uzunluğu: [yalnız yazı, resimli yazı]
  const CARD = { 1: [12, 16], 2: [14, 18], 3: [18, 22], 4: [20, 24] };
  const MOLE = { 1: [12, 16], 2: [14, 18], 3: [16, 20], 4: [16, 20] };
  const lim = (tab, g) => tab[g] || tab[4];
  const side = (x, g) => len(T(x)) <= lim(CARD, g)[pic(x) ? 1 : 0];
  // Yalnız resimden oluşan öğe (ör. ⭐⭐⭐⭐ ya da 🚭) bir bakışta tanınır; yazılı öğe kısa olmalı.
  const moleItem = (it, g) => { const t = String(it[0]); return !OPS.test(t) && (onlyPic(t) ? len(t) <= 24 : len(t) <= lim(MOLE, g)[it[1] ? 1 : 0]); };
  // Köstebekte yalnızca kısa öğeler çıkar; iki kategoride de en az iki, toplamda en az altı öğe kalmalı.
  const moleSets = (sets, g) => sets.filter(s => s.c.length >= 2 && s.c.slice(0, 2).every(c => len(c[0]) <= 24))
    .map(s => Object.assign({}, s, { i: s.i.filter(it => moleItem(it, g)) }))
    .filter(s => s.i.length >= 6 && [0, 1].every(k => s.i.filter(it => it[2] === k).length >= 2));
  const NATIONAL = /İstikl[âa]l Marşı|Atatürk|Mustafa Kemal|bayra[kğ]|şehit/i;

  const MOVE = "Okuma metinli ya da uzun cevaplı sorular hareketli oyunlarda rahat okunamaz.";
  // Her şablonun kullanacağı içerik ve en az kaç öğe gerektiği.
  const RULES = {
    test: { need: "quiz", min: 4 },
    kutu: { need: "quiz", min: 4 },
    cark: { need: "quiz", min: 4 },
    dy: { need: "quiz", min: 4, keep: q => !NEG.test(q.q), why: "Sorular olumsuz kurulu (…değildir?). Doğru-yanlış kararında çifte olumsuzluk kafa karıştırır." },
    zirve: { yaris: true },
    yarisma: { yaris: true, keep: (q, g) => !passage(q) && load(q) <= (LOAD[g] || 120), why: "Okuma metinli ya da uzun sorular süre baskısıyla çözülmemeli." },
    balon: { need: "quiz", min: 4, keep: q => !passage(q) && shortOpts(q, 24), why: MOVE },
    meyve: { need: "quiz", min: 4, keep: q => !passage(q) && shortOpts(q, 20), why: MOVE },
    labirent: { need: "quiz", min: 4, keep: q => !passage(q) && shortOpts(q, 20), why: MOVE },
    esle: { need: "pairs", min: 4 },
    hafiza: { need: "pairs", min: 4, keep: (p, g) => side(p[0], g) && side(p[1], g), why: "Kart yazıları uzun; hafıza oyunu okuma işine döner." },
    bul: { need: "pairs", min: 4 },
    kart: { need: "pairs", min: 4 },
    grup: { need: "groups", min: 1 },
    kostebek: { need: "groups", min: 1, list: moleSets, why: "Öğeler uzun ya da işlem gerektiriyor; köstebek üç saniyede kaybolur." },
    sirala: { need: "orders", min: 1 },
    anlat: { need: "acik", min: 1, deneme: true }
  };
  const NONE = { quiz: "Bu çıktıda soru yok.", pairs: "Bu çıktıda eşleştirilecek kavram çifti yok.", groups: "Bu çıktıda gruplanacak kavram yok.", orders: "Bu çıktıda doğal bir sıralama yok.", acik: "Bu çıktıda sözlü ve açık uçlu soru yok." };
  // Düzey ya da bağlam seçiliyken: etiket yalnızca sorularda bulunur.
  const KART = "Düzey ve bağlam seçimi soru oyunlarında geçerlidir. Eşleştirme, gruplama ve sıralama oyunları \"Tümü\" seçiliyken açılır.";
  const SECIM = { quiz: "Bu seçimde yeterli soru yok.", pairs: KART, groups: KART, orders: KART, acik: "Sözlü ve açık uçlu sorular kendi seçeneğinde ve \"Tümü\" seçiliyken açılır." };
  // "Sözlü ve açık uçlu" seçiliyken: doğru cevap işaretlenmediği için yalnızca Anlat Bakalım açılır.
  const SOZLU = "Sözlü ve açık uçlu sorularda doğru cevap işaretlenmez; bu seçimde yalnızca Anlat Bakalım açılır.";
  const SECIM_A = { quiz: SOZLU, pairs: SOZLU, groups: SOZLU, orders: SOZLU, acik: NONE.acik };
  const SACRED = ["balon", "meyve", "kostebek"];

  function items(id, o, grade) {
    const r = RULES[id], all = (o && o[r.need]) || [];
    return r.list ? r.list(all, grade) : r.keep ? all.filter(x => r.keep(x, grade)) : all.slice();
  }

  /* Yarışma havuzu. pools: çıktının (her tohumdan) havuzları; kardes: aynı temadaki öbür çıktıların havuzları.
     Dönüş: { qs: sorular, kendi: çıktının kendi soru sayısı (türetilenlerle), ek: temadan eklenen soru sayısı }.
     Türetilen soru: eşleştirme çiftinin solu sorulur, sağı doğru cevaptır ({ pair: 1, lead: eşleştirme ipucu }).
     Temadan eklenen soruda kaynak çıktının kodu durur ({ from: "HB.2.1.3" }). */
  const YARIS = 10;
  const qk = q => q.q + "|" + (q.e || "") + "|" + T(q.o[0]);
  const pk = x => T(x) + "|" + (Array.isArray(x) ? x[1] || "" : "");
  /* Eşleştirme çiftinden soru yalnızca eşi tartışmasız olan kümelerde türetilir: kümenin belirli bir yönergesi olmalı
     (sözcük-resim, eş ve zıt anlamlı, işlem-sonuç, deyim-anlam...). Yönergesiz kavram-açıklama çiftlerinde ve
     "birbirine uyan", "eşit olan" kümelerinde başka bir çiftin sağı da doğru sayılabilir; bunlar soruya çevrilmez. */
  const VAGUE = /uyanları|eşit|eş değer|yanlış yazılış|maddeyle/i;
  function fromPairs(o) {
    const ps = (o && o.pairs) || [];
    if (ps.length < 4 || !o.pairHint || VAGUE.test(o.pairHint)) return [];
    // Yanlış seçenekler: sıradaki üç farklı eş (her açılışta aynı; süre kuralı gösterilen seçeneklere göre işler).
    return ps.map((p, i) => {
      const seen = new Set([pk(p[1])]), wrong = [];
      for (let j = 1; j < ps.length && wrong.length < 3; j++) {
        const x = ps[(i + j) % ps.length];
        if (!seen.has(pk(x[1])) && pk(x[0]) !== pk(p[0])) { seen.add(pk(x[1])); wrong.push(x[1]); }
      }
      return { q: T(p[0]), e: Array.isArray(p[0]) ? p[0][1] || "" : "", o: [p[1]].concat(wrong), lead: o.pairHint, pair: 1 };
    }).filter(q => q.o.length >= 3);
  }
  function havuz(id, pools, grade, kardes, hedef) {
    const r = RULES[id] || {}, keep = r.keep, qs = [], seen = new Set();
    const add = (q, tag) => { const k = qk(q); if (seen.has(k) || (keep && !keep(q, grade))) return false; seen.add(k); qs.push(tag ? Object.assign({}, q, tag) : q); return true; };
    (pools || []).forEach(o => ((o && o.quiz) || []).forEach(q => add(q)));
    (pools || []).forEach(o => fromPairs(o).forEach(q => add(q)));
    const kendi = qs.length, want = Math.max(YARIS, hedef || 0);
    // Temadan tamamlama: kardeş çıktılardan sırayla birer soru, hedefe varana dek.
    if (kendi < want && kardes && kardes.length) {
      const lists = kardes.map(k => ({ code: k.code, quiz: ((k.pool && k.pool.quiz) || []).slice() }));
      for (let turn = 0, any = true; any && qs.length < want; turn++) {
        any = false;
        for (const l of lists) { if (qs.length >= want) break; const q = l.quiz[turn]; if (q) { any = true; add(q, { from: l.code }); } }
      }
    }
    return { qs, kendi, ek: qs.length - kendi };
  }
  /* pools: aynı çıktının (her tohumdan) havuzları. meta: { course, grade, text, kardes }.
     Dönüş: { <şablon>: { ok, why } } */
  function judge(pools, meta) {
    const m = meta || {}, out = {}, yok = m.secim === "a" ? SECIM_A : m.secim ? SECIM : NONE;
    Object.keys(RULES).forEach(id => {
      const r = RULES[id];
      if (r.deneme && !m.deneme) return;
      // Saygı kuralları içerikten önce gelir: gerekçe olarak da onlar gösterilir.
      if (m.course === "dkab" && SACRED.includes(id)) { out[id] = { ok: false, why: "Dinî kavram ve ifadeler vurma, patlatma ya da yakalama oyunlarında kullanılmaz." }; return; }
      if (id === "kostebek" && NATIONAL.test(m.text || "")) { out[id] = { ok: false, why: "Millî değerler ve semboller vurma oyununda kullanılmaz." }; return; }
      if (r.yaris) {
        const tam = h => h.kendi >= YARIS / 2 && h.qs.length >= YARIS;
        // Süre kuralı yüzünden kapanıyorsa (süresiz havuz yeterliyken) gerekçe olarak o kural gösterilir.
        out[id] = tam(havuz(id, pools, m.grade, m.kardes)) ? { ok: true, why: "" }
          : { ok: false, why: r.keep && tam(havuz("zirve", pools, m.grade, m.kardes)) ? r.why
            : m.secim === "a" ? SOZLU : "Yarışma en az " + YARIS + " soru ister; " + (m.secim ? "bu seçimde yeterli soru yok." : "bu çıktıda ve temasında yeterli soru yok.") };
        return;
      }
      let ok = true, why = "";
      for (const o of pools) {
        const all = (o && o[r.need]) || [];
        if (all.length < r.min) { ok = false; why = yok[r.need]; break; }
        if (items(id, o, m.grade).length < r.min) { ok = false; why = r.why; break; }
      }
      // Yanlış yazılışlar (ör. "herkez") hafıza oyununda defalarca görülüp akılda kalmamalı.
      if (ok && id === "hafiza" && pools.some(o => /yanlış/i.test(o.pairHint || ""))) { ok = false; why = "Yanlış yazılışlar hafıza oyununda tekrar tekrar görülüp akılda kalmamalı."; }
      out[id] = { ok, why };
    });
    return out;
  }
  return { judge, items, havuz, RULES, YARIS };
})();
