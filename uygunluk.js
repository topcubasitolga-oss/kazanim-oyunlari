/* Şablon uygunluğu.
   Bir öğrenme çıktısında her oyun şablonunun açılıp açılmayacağına içeriğin biçimine ve çıktının türüne bakarak karar verir.
   İlkeler:
   - Soru, eşleştirme, gruplama ve sıralama oyunları içerik yoksa açılmaz.
   - Hareketli hedefli oyunlar (Balon Patlat, Uçan Meyve, Labirent) kısa cevap ister; okuma metinli sorular bu oyunlara girmez.
   - Yarışma süreyle oynanır; okuma metinli ya da sınıf düzeyine göre uzun sorular süre baskısıyla çözülmez.
   - Doğru mu Yanlış mı oyununda olumsuz kurulu sorular (… değildir?) çifte olumsuzluk yaratır, kullanılmaz.
   - Hafıza Kartları kısa yazılı ya da resimli kartlarla oynanır; uzun tanımlar konum hatırlamayı okuma işine çevirir.
   - Köstebek Vur üç saniyede tanınabilecek kısa öğeler ister; işlem gerektiren öğeler bu oyuna girmez.
   - Dinî kavram ve ifadeler vurma, patlatma, yakalama oyunlarında; millî değerler vurma oyununda kullanılmaz.
   Karar çıktının bütün tohumlarındaki havuzlara göre verilir; böylece şablon listesi her açılışta aynı kalır.
   Oyunlar da yalnızca kurala uyan soruları ve öğeleri kullanır (UYGUN.items). */
const UYGUN = (function () {
  const T = x => Array.isArray(x) ? String(x[0]) : String(x);
  const pic = x => Array.isArray(x) && !!x[1];
  const len = s => Array.from(s).length;
  const isText = e => !!e && e.length > 24 && /[a-zçğıöşü]{3,}/i.test(e);
  const passage = q => isText(q.e) && q.e.length > 100;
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
    yarisma: { need: "quiz", min: 4, keep: (q, g) => !passage(q) && load(q) <= (LOAD[g] || 120), why: "Okuma metinli ya da uzun sorular süre baskısıyla çözülmemeli." },
    balon: { need: "quiz", min: 4, keep: q => !passage(q) && shortOpts(q, 24), why: MOVE },
    meyve: { need: "quiz", min: 4, keep: q => !passage(q) && shortOpts(q, 20), why: MOVE },
    labirent: { need: "quiz", min: 4, keep: q => !passage(q) && shortOpts(q, 20), why: MOVE },
    esle: { need: "pairs", min: 4 },
    hafiza: { need: "pairs", min: 4, keep: (p, g) => side(p[0], g) && side(p[1], g), why: "Kart yazıları uzun; hafıza oyunu okuma işine döner." },
    bul: { need: "pairs", min: 4 },
    kart: { need: "pairs", min: 4 },
    grup: { need: "groups", min: 1 },
    kostebek: { need: "groups", min: 1, list: moleSets, why: "Öğeler uzun ya da işlem gerektiriyor; köstebek üç saniyede kaybolur." },
    sirala: { need: "orders", min: 1 }
  };
  const NONE = { quiz: "Bu çıktıda soru yok.", pairs: "Bu çıktıda eşleştirilecek kavram çifti yok.", groups: "Bu çıktıda gruplanacak kavram yok.", orders: "Bu çıktıda doğal bir sıralama yok." };
  const SACRED = ["balon", "meyve", "kostebek"];

  function items(id, o, grade) {
    const r = RULES[id], all = (o && o[r.need]) || [];
    return r.list ? r.list(all, grade) : r.keep ? all.filter(x => r.keep(x, grade)) : all.slice();
  }
  /* pools: aynı çıktının (her tohumdan) havuzları. meta: { course, grade, text }.
     Dönüş: { <şablon>: { ok, why } } */
  function judge(pools, meta) {
    const m = meta || {}, out = {};
    Object.keys(RULES).forEach(id => {
      const r = RULES[id];
      // Saygı kuralları içerikten önce gelir: gerekçe olarak da onlar gösterilir.
      if (m.course === "dkab" && SACRED.includes(id)) { out[id] = { ok: false, why: "Dinî kavram ve ifadeler vurma, patlatma ya da yakalama oyunlarında kullanılmaz." }; return; }
      if (id === "kostebek" && NATIONAL.test(m.text || "")) { out[id] = { ok: false, why: "Millî değerler ve semboller vurma oyununda kullanılmaz." }; return; }
      let ok = true, why = "";
      for (const o of pools) {
        const all = (o && o[r.need]) || [];
        if (all.length < r.min) { ok = false; why = NONE[r.need]; break; }
        if (items(id, o, m.grade).length < r.min) { ok = false; why = r.why; break; }
      }
      // Yanlış yazılışlar (ör. "herkez") hafıza oyununda defalarca görülüp akılda kalmamalı.
      if (ok && id === "hafiza" && pools.some(o => /yanlış/i.test(o.pairHint || ""))) { ok = false; why = "Yanlış yazılışlar hafıza oyununda tekrar tekrar görülüp akılda kalmamalı."; }
      out[id] = { ok, why };
    });
    return out;
  }
  return { judge, items, RULES };
})();
