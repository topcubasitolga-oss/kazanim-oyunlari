/* Oyun testi için sayfaya eklenen yardımcı (tools/oyun_testi.py kullanır; sitede yüklenmez).
   - Zamanı hızlandırır (setTimeout/setInterval süreleri __HIZ ile çarpılır).
   - Sesi taklit eder: kayıtlar hemen "bitti" sayılır.
   - Sesin kaynağını sayar (__ses): istenen paketler ve hazır sesi bulunmayan metinler.
   - __bot.next(oyun, anahtar): sıradaki tıklanacak öğeyi [data-bot] ile işaretler ve ne yapılacağını söyler.
   - __bot.hit(): işaretli öğenin ortasına gerçekten dokunulabiliyor mu (üstünde başka öğe var mı) ölçer. */
(function () {
  const HIZ = window.__HIZ || 0.25;
  const st = window.setTimeout.bind(window), si = window.setInterval.bind(window);
  window.__st = st;
  window.setTimeout = (fn, ms, ...a) => st(fn, Math.max(0, (ms || 0) * HIZ), ...a);
  window.setInterval = (fn, ms, ...a) => si(fn, Math.max(4, (ms || 0) * HIZ), ...a);
  HTMLMediaElement.prototype.play = function () { const el = this; st(() => el.dispatchEvent(new Event('ended')), 15); return Promise.resolve(); };
  HTMLMediaElement.prototype.pause = function () {};
  // Ses kaynağı sayımı (__ses): hangi paketten ses istendi, hangi metinlerin hazır sesi yoktu (cihaz sesine düşenler).
  window.__ses = { paket: {}, cihaz: [] };
  const f0 = window.fetch.bind(window);
  window.fetch = (u, o) => { const m = /ses\/p\/([^/?]+)\.mp3/.exec(typeof u === 'string' ? u : (u && u.url) || ''); if (m) window.__ses.paket[m[1]] = (window.__ses.paket[m[1]] || 0) + 1; return f0(u, o); };
  try { if (window.speechSynthesis) window.speechSynthesis.speak = u => { window.__ses.cihaz.push(String(u.text || '').slice(0, 90)); st(() => u.onend && u.onend(), 15); }; } catch (e) {}

  // Seçenek ve soru yazısı: sayfadan okunan metinle aynı biçimde (boşluklar teke iner; iki satırlı çokluklar da eşleşsin).
  const T = x => (Array.isArray(x) ? String(x[0]) : String(x)).replace(/\s+/g, ' ').trim();
  // Metin: emojiler 3B çizime dönüştüğü için img alt metni de katılır.
  const raw = n => n.nodeType === 3 ? n.nodeValue : n.nodeType === 1 ? (n.tagName === 'IMG' ? (n.alt || '') : [...n.childNodes].map(raw).join('')) : '';
  const txt = e => e ? raw(e).replace(/\s+/g, ' ').trim() : '';
  const tried = new Set(); let pending = [];
  // Denenen eşleşmeler yalnızca gerçekten tıklandıktan sonra (commit) kaydedilir; next() yan etkisizdir.
  const tryAdd = (...x) => { pending.push(...x); };
  // Kart anahtarı: yazı + (varsa) resim; boşluklar atılır.
  const PK = x => (Array.isArray(x) ? String(x[0]) + '|' + (x[1] || '') : String(x) + '|').replace(/\s+/g, '');
  const CK = el => (txt(el.querySelector('.mt')) + '|' + txt(el.querySelector('.me'))).replace(/\s+/g, '');
  const shown = e => !!e && e.getClientRects().length > 0 && !e.closest('[hidden]');
  const K = {};
  // Çıktının sınıfı ve aynı temadaki hazır çıktılar (yarışma havuzu bunlarla tamamlanabilir).
  function yer(key) {
    for (const [, , gs] of MUF.c) for (const [g, us] of gs) {
      const seen = {}; us.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
      for (let ai = 0; ai < us.length; ai++) {
        const keys = us[ai][1].map(o => seen[o[0]] > 1 ? o[0] + '@' + (ai + 1) : o[0]);
        if (keys.includes(key)) return { g, kardes: keys.filter(x => x !== key && BANK.info(x).ready).map(x => ({ code: x.split('@')[0], pool: BANK.get(x, 0) })) };
      }
    }
    return { g: 1, kardes: [] };
  }
  function know(key) {
    if (K[key]) return K[key];
    const k = { quiz: {}, pair: {}, cat: {}, orders: [] };
    // Yarışma havuzu: bütün tohumların soruları, çiftlerden türetilenler ve aynı temadan eklenenler.
    try {
      const raw = BANK.raw[key], pools = [], y = yer(key);
      for (let s = 0; s < (raw && raw.gen ? BANK.SEEDS : 1); s++) pools.push(BANK.get(key, s));
      // İki yarışmanın havuzu ayrı kurulur: süreli olanda uzun sorular elenir, temadan başka sorular eklenebilir.
      ['zirve', 'yarisma'].forEach(id => UYGUN.havuz(id, pools, y.g, y.kardes).qs.forEach(q => { const ops = q.o.map(T); k.quiz[T(q.q) + '|' + ops.slice().sort().join('|')] = ops[0]; }));
    } catch (e) { console.error('bot: yarışma havuzu kurulamadı', e); }
    for (let s = 0; s < (BANK.SEEDS || 4); s++) {
      const o = BANK.get(key, s); if (!o) continue;
      o.quiz.forEach(q => { const ops = q.o.map(T); k.quiz[T(q.q) + '|' + ops.slice().sort().join('|')] = ops[0]; });
      o.pairs.forEach(p => { const a = PK(p[0]), b = PK(p[1]); (k.pair[a] = k.pair[a] || new Set()).add(b); (k.pair[b] = k.pair[b] || new Set()).add(a); });
      o.groups.forEach(g => g.i.forEach(i => { (k.cat[i[0]] = k.cat[i[0]] || new Set()).add(g.c[i[2]][0]);
        (k.cat[g.t + '|' + i[0]] = k.cat[g.t + '|' + i[0]] || new Set()).add(g.c[i[2]][0]); }));
      o.orders.forEach(r => k.orders.push({ t: r.t, i: r.i.map(T) }));
    }
    return (K[key] = k);
  }
  function mark(el) { document.querySelectorAll('[data-bot]').forEach(x => x.removeAttribute('data-bot')); if (el) el.setAttribute('data-bot', '1'); return el; }
  function answerOf(k, root) {
    const q = txt(root.querySelector('.q h2'));
    const ops = [...root.querySelectorAll('.opt, .balloon, .fruit, .mz.ans')].map(b => txt(b.querySelector('.ot, .bt, .mt')));
    return k.quiz[q + '|' + ops.slice().sort().join('|')];
  }
  function pickOpt(k, root, sel, label) {
    const all = [...root.querySelectorAll(sel)];
    if (all.some(b => b.classList.contains('ok') || b.classList.contains('pop'))) return { act: 'wait' };
    const free = all.filter(b => !b.disabled && !b.classList.contains('bad') && !b.classList.contains('gone'));
    if (!free.length) return { act: 'wait' };
    const ans = answerOf(k, root);
    const right = free.find(b => txt(b.querySelector(label)) === ans);
    const target = right || free[0];
    // Uçan balon ve meyvede çocuk gibi, hedef alanın içine girmesini bekle.
    const box = target.closest('.sky, .air');
    if (box) { const r = target.getBoundingClientRect(), c = box.getBoundingClientRect();
      if (r.left < c.left || r.right > c.right || r.top < c.top || r.bottom > c.bottom) return { act: 'wait' }; }
    mark(target); return { act: 'click', bilgi: right ? 'doğru' : 'tahmin' };
  }
  const B = {
    hit() {
      const el = document.querySelector('[data-bot]'); if (!el) return { vis: false };
      el.scrollIntoView({ block: 'center', inline: 'center' });
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2, y = r.top + r.height / 2;
      const top = document.elementFromPoint(x, y);
      const d = t => t ? (t.tagName.toLowerCase() + (t.className && typeof t.className === 'string' ? '.' + t.className.trim().split(/\s+/).join('.') : '')) : 'yok';
      return { vis: r.width > 2 && r.height > 2, x, y, ok: !!top && (el === top || el.contains(top)), top: d(top), el: d(el), inView: x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight };
    },
    jsclick() { const el = document.querySelector('[data-bot]'); if (el) el.click(); },
    commit() { pending.forEach(x => tried.add(x)); pending = []; },
    next(gid, key) {
      pending = [];
      const k = know(key);
      const S = document.querySelector('.frame .stage');
      if (!S) return { act: 'wait' };
      if (S.querySelector('.end')) return { act: 'done', yildiz: (txt(S.querySelector('.bigstars')).match(/★/g) || []).length };
      switch (gid) {
        case 'test': return pickOpt(k, S, '.opt', '.ot');
        // Anlat Bakalım (deneme): doğru cevap yok; süre düğmesi bir kez denenir, sonra "Anlattım" denir.
        case 'anlat': {
          const sd = S.querySelector('.sayac:not(.e1):not(.e2):not(.e3) .sayac-dug');
          if (sd && !tried.has('anlat-sure')) { tryAdd('anlat-sure'); mark(sd); return { act: 'click' }; }
          const b = S.querySelector('.anlat-tamam'); if (!b) return { act: 'wait' };
          mark(b); return { act: 'click' };
        }
        case 'zirve': case 'yarisma': {
          // Kurulum: oyun biçimi (çıktıya göre tek ya da 2-4 takım) ve karakter seçimi.
          const kur = S.querySelector('.kacsec, .kisisec');
          if (kur) {
            const kac = [...kur.querySelectorAll('.kac')];
            if (kac.length) { mark(kac[(window.__KAC != null ? window.__KAC : key.length) % kac.length]); return { act: 'click' }; }
            const ks = [...kur.querySelectorAll('.kisi:not(:disabled)')]; if (!ks.length) return { act: 'wait' };
            mark(ks[key.length % ks.length]); return { act: 'click' };
          }
          const grid = S.querySelector('.yopts');
          if (!grid || grid.classList.contains('kilit') || S.querySelector('.ybant')) return { act: 'wait' };
          const soru = txt(S.querySelector('.q h2'));
          // Jokerler: açık olan her joker soru başına bir kez denenir (harcanmayan joker yeniden denenmez).
          const j = [...S.querySelectorAll('.jokerler:not(.kapali) .joker:not(:disabled)')].find(b => !tried.has('jk|' + soru + '|' + b.className));
          if (j) { tryAdd('jk|' + soru + '|' + j.className); mark(j); return { act: 'click', bilgi: 'joker' }; }
          const free = [...grid.querySelectorAll('.opt')].filter(b => !b.disabled);
          if (!free.length) return { act: 'wait' };
          const ans = answerOf(k, S), right = free.find(b => txt(b.querySelector('.ot')) === ans);
          let target = right || free[0];
          // Yanlış cevap yolunu da dene: her beş sorudan biri ilk seferde bilerek yanlış cevaplanır.
          if (right && soru.length % 5 === 0 && !tried.has('yn|' + soru)) { const w = free.find(b => b !== right); if (w) { target = w; tryAdd('yn|' + soru); } }
          mark(target); return { act: 'click', bilgi: !right ? 'tahmin' : target === right ? 'doğru' : 'bilerek yanlış' };
        }
        case 'kutu': {
          const grid = S.querySelector('.boxes');
          if (grid && shown(grid)) { const b = S.querySelector('.box:not(:disabled)'); if (!b) return { act: 'wait' }; mark(b); return { act: 'click' }; }
          return pickOpt(k, S.querySelector('.boxpanel'), '.opt', '.ot');
        }
        case 'cark': {
          const box = S.querySelector('.wheelbox');
          if (box && shown(box)) { const b = box.querySelector('.go'); if (!b || b.disabled) return { act: 'wait' }; mark(b); return { act: 'click' }; }
          const p = S.querySelector('.boxpanel'); if (!p || !shown(p)) return { act: 'wait' };
          return pickOpt(k, p, '.opt', '.ot');
        }
        case 'balon': return pickOpt(k, S, '.balloon', '.bt');
        case 'meyve': return pickOpt(k, S, '.fruit', '.bt');
        case 'dy': {
          const c = S.querySelector('.claim'); if (!c) return { act: 'wait' };
          if (S.querySelector('.tf.hit, .tf.shake') || c.classList.contains('ok') || c.classList.contains('bad')) return { act: 'wait' };
          const q = txt(S.querySelector('.q h2')); const claim = txt(c.querySelector('.ot'));
          const cands = Object.keys(k.quiz).filter(z => z.startsWith(q + '|') && z.slice(q.length + 1).split('|').includes(claim));
          const yes = cands.length ? cands.some(z => k.quiz[z] === claim) : true;
          mark(S.querySelector(yes ? '.tf.yes' : '.tf.no')); return { act: 'click', bilgi: cands.length ? 'doğru' : 'tahmin' };
        }
        case 'esle': {
          const cols = S.querySelectorAll('.mcol'); if (cols.length < 2) return { act: 'wait' };
          const sel = cols[0].querySelector('.mcard.sel');
          if (sel) { const a1 = CK(sel), want = k.pair[a1] || new Set();
            const r = [...cols[1].querySelectorAll('.mcard:not(.ok)')];
            const m = r.find(b => want.has(CK(b)) && !tried.has(a1 + '>' + CK(b))) || r.find(b => !tried.has(a1 + '>' + CK(b))) || r[0];
            tryAdd(a1 + '>' + CK(m));
            mark(m); return { act: 'click', bilgi: want.size ? 'doğru' : 'tahmin' }; }
          const l = cols[0].querySelector('.mcard:not(.ok)'); if (!l) return { act: 'wait' }; mark(l); return { act: 'click' };
        }
        case 'hafiza': {
          const cards = [...S.querySelectorAll('.flip')]; const open = cards.filter(c => c.classList.contains('open') && !c.classList.contains('ok'));
          if (open.length >= 2) return { act: 'wait' };
          const name = c => CK(c.querySelector('.backface'));
          const closed = cards.filter(c => !c.classList.contains('open'));
          if (open.length === 1) { const a1 = name(open[0]), want = k.pair[a1] || new Set();
            const m = closed.find(c => want.has(name(c)) && !tried.has(a1 + '>' + name(c))) || closed.find(c => !tried.has(a1 + '>' + name(c))) || closed[0];
            tryAdd(a1 + '>' + name(m), name(m) + '>' + a1);
            mark(m); return { act: 'click' }; }
          // Eşi bilinen ya da henüz denenmemiş bir kartla başla.
          const f = closed.find(c => [...(k.pair[name(c)] || [])].some(w => closed.some(d => d !== c && name(d) === w))) || closed[0];
          if (!f) return { act: 'wait' }; mark(f); return { act: 'click' };
        }
        case 'grup': {
          const c = S.querySelector('.gcardbox .gcard'); if (!c) return { act: 'wait' };
          if (S.querySelector('.basket.hit')) return { act: 'wait' };
          const item = txt(c.querySelector('.mt')), title = txt(S.querySelector('.lead'));
          const cat = k.cat[title + '|' + item] || k.cat[item] || new Set();
          const bs = [...S.querySelectorAll('.basket')];
          // Aynı kartta yanlış çıkan sepeti tekrar deneme.
          const m = bs.find(b => cat.has(txt(b.querySelector('.bt'))) && !tried.has(title + item + txt(b.querySelector('.bt'))))
            || bs.find(b => !tried.has(title + item + txt(b.querySelector('.bt')))) || bs[0];
          tryAdd(title + item + txt(m.querySelector('.bt')));
          mark(m); return { act: 'click', bilgi: cat.size ? 'doğru' : 'tahmin' };
        }
        case 'bul': {
          const p = S.querySelector('.findprompt .gcard'); if (!p) return { act: 'wait' };
          const a1 = CK(p), want = k.pair[a1] || new Set();
          const t = [...S.querySelectorAll('.findgrid .tile:not(.ok)')]; if (!t.length) return { act: 'wait' };
          const m = t.find(b => want.has(CK(b)) && !tried.has(a1 + '>' + CK(b))) || t.find(b => !tried.has(a1 + '>' + CK(b))) || t[0];
          tryAdd(a1 + '>' + CK(m)); mark(m); return { act: 'click' };
        }
        case 'kart': {
          const row = S.querySelector('.tfrow'); if (!row) return { act: 'wait' };
          if (!shown(row)) { mark(S.querySelector('.bigcard')); return { act: 'click' }; }
          mark(row.querySelector('.tf.yes')); return { act: 'click' };
        }
        case 'kostebek': {
          const lead = txt(S.querySelector('.lead')); const m = lead.match(/"([^"]+)"(?=[^"]*$)/); const target = m ? m[1] : '';
          const mole = [...S.querySelectorAll('.mole:not(:disabled)')].find(x => (k.cat[txt(x.querySelector('.mt'))] || new Set()).has(target));
          if (!mole) return { act: 'wait' }; mark(mole); return { act: 'click' };
        }
        case 'sirala': {
          const title = txt(S.querySelector('.lead')); const n = S.querySelectorAll('.slot.full').length;
          const tiles = [...S.querySelectorAll('.pool .tile')]; if (!tiles.length) return { act: 'wait' };
          const names = tiles.map(b => txt(b.querySelector('.mt')));
          const r = k.orders.find(z => z.t === title && z.i.length === names.length && names.every(x => z.i.includes(x)));
          if (!r || n >= r.i.length) { const f = tiles.find(b => !b.disabled); if (!f) return { act: 'wait' }; mark(f); return { act: 'click', bilgi: 'tahmin' }; }
          const b = tiles.find(t => !t.disabled && txt(t.querySelector('.mt')) === r.i[n]); if (!b) return { act: 'wait' };
          mark(b); return { act: 'click', bilgi: 'doğru' };
        }
        case 'labirent': return pickOpt(k, S, '.mz.ans', '.mt');
      }
      return { act: 'wait' };
    },
    overflow() {
      const out = { sw: document.documentElement.scrollWidth, iw: innerWidth, kesik: [] };
      document.querySelectorAll('.frame .opt, .frame .mcard, .frame .basket, .frame .tf, .frame .bigcard, .frame .gcard, .frame .slot, .frame .mz.ans, .frame .claim').forEach(e => {
        const t = e.querySelector('.ot, .mt, .bt') || e;
        if (t.scrollWidth > t.clientWidth + 2 || t.scrollHeight > t.clientHeight + 4) out.kesik.push((e.className || '') + ': ' + txt(t).slice(0, 30));
      });
      return out;
    }
  };
  window.__bot = B;
})();
