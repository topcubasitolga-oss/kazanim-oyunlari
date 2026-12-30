(function () {
  "use strict";
  const app = document.getElementById("app");

  /* ---------- yardımcılar ---------- */
  function h(sel, attrs, ...kids) {
    const [tag, ...cls] = sel.split(".");
    const n = document.createElement(tag || "div");
    if (cls.length) n.className = cls.join(" ");
    if (attrs && (typeof attrs !== "object" || attrs.nodeType || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
    if (attrs) for (const k in attrs) {
      if (k.startsWith("on")) n.addEventListener(k.slice(2), attrs[k]);
      else if (k === "style") n.style.cssText = attrs[k];
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k]);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) n.append(c.nodeType ? c : document.createTextNode(c)); });
    return n;
  }
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, n);
  // Şablona uygun öğeler (uygunluk.js): ör. balonda yalnızca kısa cevaplı sorular, köstebekte kısa öğeler.
  const use = (g, o) => UYGUN.items(g.id, o, o.grade);
  // Eş oyunlarında aynı yazı iki ayrı kartta görünmesin (ör. "4" hem bir çiftin solunda hem başka bir çiftin sağında).
  function pickPairs(ps, n) {
    const out = [], seen = new Set(), key = x => { const z = norm(x); return (z.t || "") + "|" + (z.e || ""); };
    for (const p of shuffle(ps.slice())) {
      const a = key(p[0]), b = key(p[1]);
      if (a === b || seen.has(a) || seen.has(b)) continue;
      out.push(p); seen.add(a); seen.add(b);
      if (out.length >= n) break;
    }
    return out;
  }
  const norm = x => Array.isArray(x) ? { t: x[0], e: x[1] } : { t: x };

  /* ---------- ses ---------- */
  let soundOn = true, actx = null, curLang = "tr";
  try { soundOn = localStorage.getItem("ko-ses") !== "0"; } catch (e) {}
  function beep(ok) {
    if (!soundOn) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
      o.connect(g); g.connect(actx.destination);
      o.type = ok ? "triangle" : "sine";
      if (ok) { o.frequency.setValueAtTime(660, t); o.frequency.setValueAtTime(880, t + 0.12); }
      else o.frequency.setValueAtTime(200, t);
      g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.start(t); o.stop(t + 0.36);
    } catch (e) { /* ses yoksa sessiz devam */ }
  }
  /* Hazır seslendirme: her metin önceden doğal sesle okunup ses/p/<paket>.mp3 içine konmuştur.
     ses/i/<alan>.json dizini metnin anahtarını (ses.js) paket ve bayt aralığına bağlar. Bulunamayan metin cihazın sesiyle okunur. */
  const SES = (function () {
    const BASE = "ses/";
    const idx = {}, bufs = {}, urls = new Map();
    const aud = new Audio(); aud.preload = "auto";
    let area = null, once = null, qid = 0, done = null, unlocked = false;
    const SILENT = "data:audio/mpeg;base64,//NAxAAAAANIAAAAAExBTUU0LjBVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEWwAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV";
    // iPad ve iPhone, sesin ilk kez bir dokunuşla başlatılmasını ister.
    function unlock() {
      if (unlocked) return; unlocked = true;
      if (!aud.paused) return;
      try { aud.src = SILENT; const p = aud.play(); p && p.catch && p.catch(() => {}); } catch (e) {}
    }
    ["pointerdown", "touchend", "keydown"].forEach(ev => document.addEventListener(ev, unlock, { capture: true, passive: true }));
    function index(name) {
      if (!name) return Promise.resolve(null);
      if (!idx[name]) idx[name] = fetch(BASE + "i/" + name + ".json").then(r => r.ok ? r.json() : null).then(j => {
        const m = new Map(); if (!j) return m;
        j.k.split(" ").forEach((k, i) => m.set(k, [j.p[j.d[3 * i]], j.d[3 * i + 1], j.d[3 * i + 2]]));
        return m;
      }).catch(() => new Map());
      return idx[name];
    }
    // Sunucu bayt aralığı (Range) gönderiyorsa yalnızca gereken ses indirilir; göndermiyorsa paket bir kez
    // bütün olarak indirilir ve sesler oradan kesilir. İlk istek sunucunun hangisini yaptığını öğrenir.
    let probe = null;
    const purl = pk => BASE + "p/" + pk + ".mp3";
    function whole(pk) { return bufs[pk] || (bufs[pk] = fetch(purl(pk)).then(r => { if (!r.ok) throw new Error("ses yok"); return r.arrayBuffer(); })); }
    function part(pk, off, len) {
      return fetch(purl(pk), { headers: { Range: "bytes=" + off + "-" + (off + len - 1) } }).then(r => {
        if (r.status === 206) return r.arrayBuffer();
        if (!r.ok) throw new Error("ses yok");
        bufs[pk] = bufs[pk] || r.arrayBuffer();
        return bufs[pk].then(b => b.slice(off, off + len));
      });
    }
    function bytes(pk, off, len) {
      if (bufs[pk]) return bufs[pk].then(b => b.slice(off, off + len));
      if (!probe) { const first = part(pk, off, len); probe = first.then(() => !bufs[pk], () => true); return first; }
      return probe.then(ok => ok ? part(pk, off, len) : whole(pk).then(b => b.slice(off, off + len)));
    }
    // Ses önce yeni sesin dizininde (çıktı o katmandaysa: SES.katman), sonra temanın dizininde, en son arayüz dizininde aranır.
    function clip(t, l) {
      const k = sesKey(l, t), ck = (once || "") + "|" + k;
      if (urls.has(ck)) return urls.get(ck);
      const p = Promise.all([index("ui"), index(area), index(once)]).then(([u, a, d]) => {
        const loc = (d && d.get(k)) || (a && a.get(k)) || (u && u.get(k));
        if (!loc) return null;
        return bytes(loc[0], loc[1], loc[2]).then(b => URL.createObjectURL(new Blob([b], { type: "audio/mpeg" })));
      }).catch(() => null);
      urls.set(ck, p);
      p.then(u => { if (!u) urls.delete(ck); });
      return p;
    }
    function bestVoice(l) {
      const vs = (window.speechSynthesis.getVoices() || []).filter(v => l === "en" ? /^en/i.test(v.lang) : /^tr/i.test(v.lang));
      const score = v => (/natural|online|neural|enhanced|premium|wavenet/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 3 : 0) + (l === "en" && /GB/i.test(v.lang) ? 1 : 0);
      return vs.sort((a, b) => score(b) - score(a))[0];
    }
    function device(t, l) {
      return new Promise(res => {
        try {
          const s = window.speechSynthesis; if (!s) return res();
          let x = sesMetin(t);
          if (l !== "en") x = x.replace(/−/g, " eksi ").replace(/\+/g, " artı ").replace(/×/g, " çarpı ").replace(/÷/g, " bölü ").replace(/=/g, " eşittir ").replace(/[·→]/g, ", ").replace(/(^|\s)\?(\s|$)/g, " kaç ");
          const u = new SpeechSynthesisUtterance(x);
          u.lang = l === "en" ? "en-GB" : "tr-TR"; u.rate = l === "en" ? 0.85 : 0.92;
          const v = bestVoice(l); if (v) u.voice = v;
          const end = () => { clearTimeout(tm); res(); };
          const tm = setTimeout(end, 1500 + x.length * 120);
          u.onend = end; u.onerror = end;
          s.speak(u);
        } catch (e) { res(); }
      });
    }
    function playUrl(u) {
      return new Promise(res => {
        done = res;
        aud.onended = aud.onerror = () => { if (done === res) { done = null; res(); } };
        aud.src = u;
        const p = aud.play(); if (p && p.catch) p.catch(() => { if (done === res) { done = null; res(); } });
      });
    }
    function stop() {
      qid++;
      try { aud.pause(); } catch (e) {}
      if (done) { const d = done; done = null; d(); }
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
    }
    // parts: [[metin, dil], ...] sırayla, aralarında kısa bir duraklamayla okunur.
    async function speak(parts) {
      stop();
      const my = qid;
      for (const [t, l] of parts) {
        const u = await clip(t, l);
        if (my !== qid) return;
        if (u) await playUrl(u); else await device(t, l);
        if (my !== qid) return;
        await new Promise(r => setTimeout(r, 140));
      }
    }
    return { speak, stop, area: a => { area = a; index("ui"); index(a); }, katman: n => { once = n || null; index(once); }, prefetch: list => list.forEach(([t, l]) => clip(t, l)) };
  })();
  const speakable = t => t != null && /[\p{L}\p{N}]/u.test(String(t));
  const parts = (list, ui) => [].concat(list).filter(speakable).map(t => [sesMetin(t), ui ? "tr" : sesDil(curLang, sesMetin(t))]);
  // İçerik metni (sorular, seçenekler, kartlar): dersin diline göre okunur.
  function say(list) { const p = soundOn ? parts(list) : []; return p.length ? SES.speak(p) : Promise.resolve(); }
  // Arayüz cümlesi: her zaman Türkçe. tools/ses_topla.js bu çağrıları bulup seslendirir.
  function sayUI(list) { const p = soundOn ? parts(list, true) : []; return p.length ? SES.speak(p) : Promise.resolve(); }
  function warm(list) { if (soundOn) SES.prefetch(parts(list)); }
  // Soru görselindeki işlem ya da sayı dizisi soruyla birlikte okunur.
  const isTextE = e => !!e && e.length > 24 && /[a-zçğıöşü]{3,}/i.test(e);
  const exprOf = e => e && !isTextE(e) && /\d/.test(e) ? e : null;
  const readAll = (q, opts) => [exprOf(q.e), q.q].concat(q.so === 0 ? [] : opts.map(o => o.t));
  const T = [];
  function later(fn, ms) { const id = setTimeout(fn, ms); T.push(id); return id; }
  let onKey = null;
  function clearAll() { while (T.length) { const id = T.pop(); clearTimeout(id); clearInterval(id); } if (onKey) { document.removeEventListener("keydown", onKey); onKey = null; } }
  function qeEl(e) {
    if (!e) return null;
    if (isTextE(e)) {
      const box = h("div.qe.text", e);
      box.prepend(h("button.listen.small", { type: "button", onclick: () => say(e) }, "🔊 Metni dinle"));
      return box;
    }
    const many = e.length > 8 || /\s/.test(e);
    if (/\d/.test(e)) return h("div.qe.expr", e);
    return many ? h("div.qe.many", e) : h("div.qe", { "aria-hidden": "true" }, e);
  }
  let ekran = 0;   // hush ile artar: eski oyunun bekleyen ses dönüşleri yeni ekrana dokunmasın
  function hush() { ekran++; clearAll(); SES.stop(); asistanKapat(); }
  // Söz bitince ve en az ms geçince devam eder; bu arada ekran değiştiyse hiç çalışmaz. Ses takılırsa 7 sn sonra yine de devam eder.
  function sonra(soz, ms, fn) {
    const e = ekran, bas = Date.now(); let oldu = false;
    const git = () => { if (oldu || e !== ekran) return; oldu = true; fn(); };
    Promise.resolve(soz).then(() => { if (e === ekran && !oldu) later(git, Math.max(0, bas + ms - Date.now())); });
    later(git, ms + 7000);
  }

  /* ---------- 3B görseller ----------
     Metindeki emojiler, varsa img/e/<kod>.webp çizimiyle değiştirilir (Microsoft Fluent Emoji 3D, MIT; bayraklar Twemoji, CC BY 4.0).
     Liste emoji.js içindedir; listede olmayan emoji metin olarak kalır. */
  const EMO_RE = /\p{Regional_Indicator}\p{Regional_Indicator}|[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|\p{Emoji_Modifier})?)*/gu;
  const emoKey = g => Array.from(g).map(c => c.codePointAt(0).toString(16)).filter(x => x !== "fe0f").join("-");
  const emoSrc = k => (window.EMO_DATA && window.EMO_DATA[k]) || "img/e/" + k + ".webp";
  function emoText(node) {
    const s = node.nodeValue;
    if (!s || !/[\u203C-\u3299\uD83C-\uDBFF#*0-9]/.test(s)) return;
    const frag = document.createDocumentFragment();
    let last = 0, hit = false, m;
    EMO_RE.lastIndex = 0;
    while ((m = EMO_RE.exec(s))) {
      const k = emoKey(m[0]);
      if (typeof EMO === "undefined" || !EMO.has(k)) continue;
      if (m.index > last) frag.append(s.slice(last, m.index));
      const im = document.createElement("img");
      im.className = "emo"; im.alt = m[0]; im.draggable = false; im.decoding = "async"; im.src = emoSrc(k);
      frag.append(im); last = m.index + m[0].length; hit = true;
    }
    if (!hit) return;
    if (last < s.length) frag.append(s.slice(last));
    node.replaceWith(frag);
  }
  function emoWalk(n) {
    if (n.nodeType === 3) return emoText(n);
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA|INPUT|svg)$/i.test(n.nodeName)) return;
    const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(emoText);
  }
  try {
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(emoWalk))).observe(document.body, { childList: true, subtree: true });
    // Çizim yüklenemezse emoji metne geri döner.
    document.addEventListener("error", e => { const t = e.target; if (t && t.classList && t.classList.contains("emo")) t.replaceWith(t.alt); }, true);
  } catch (e) { /* eski tarayıcıda emoji olarak kalır */ }

  /* ---------- kayıt ---------- */
  let best = {};
  try { best = JSON.parse(localStorage.getItem("ko-best") || "{}") || {}; } catch (e) { best = {}; }
  function saveBest(key, stars) {
    if ((best[key] || 0) >= stars) return;
    best[key] = stars;
    try { localStorage.setItem("ko-best", JSON.stringify(best)); } catch (e) {}
  }
  const starStr = n => "★".repeat(n) + "☆".repeat(3 - n);
  /* Sınıf modu (sinif.js, sinif-ekran.js): deneme modunda açılır. Kapalıyken SE boş kalır ve dosyadaki "SE" kancalarının hiçbiri çalışmaz.
     Ölçüm: oyun boyunca sorulan sorular (ilk denemede doğru mu) düzey kümesi ve bağlamıyla sayılır; stage() sıfırlar, finish() okur.
     Aynı temadan ödünç alınan soru (q.from) bu çıktının ölçümüne girmez. Öğrenci oturumu yoksa sayım hiçbir yere yazılmaz. */
  let SE = null, olc = null;
  function olcYaz(q, ok) {
    if (!olc || !q || q.from) return;
    olc.n++; if (ok) olc.d++;
    const k = q.lv ? BANK.kume(q.lv) : 0;
    if (k) { olc.l[k][1]++; if (ok) olc.l[k][0]++; }
    if (q.ctx) { olc.b[1]++; if (ok) olc.b[0]++; }
  }

  /* ---------- oyun listesi ---------- */
  const GAMES = [
    { id: "zirve", name: "Zirve Yarışması", desc: "Soruları bil, basamak basamak zirveye tırman. Üç jokerin var.", icon: "⛰️", needs: "quiz", yaris: true, play: playSummit },
    { id: "yarisma", name: "Bilgi Yarışması", desc: "Hızlı cevapla, puan topla, kürsüye çık.", icon: "🏆", needs: "quiz", yaris: true, play: playShow },
    { id: "test", name: "Bil Bakalım", desc: "Soruyu dinle, doğru cevabı seç.", icon: "❓", needs: "quiz", play: playTest },
    { id: "kutu", name: "Kutuyu Aç", desc: "Bir kutu seç, içinden çıkan soruyu cevapla.", icon: "🎁", needs: "quiz", play: playBox },
    { id: "balon", name: "Balon Patlat", desc: "Doğru cevabı taşıyan balonu patlat.", icon: "🎈", needs: "quiz", play: playBalloon },
    { id: "esle", name: "Eşleştir", desc: "Birbirine uyan iki kartı bul.", icon: "🔗", needs: "pairs", play: playMatch },
    { id: "hafiza", name: "Hafıza Kartları", desc: "Kartları çevir, eşini hatırla.", icon: "🧠", needs: "pairs", olcmez: true, play: playMemory },
    { id: "grup", name: "Grupla", desc: "Her kartı doğru sepete koy.", icon: "🧺", needs: "groups", play: playGroup },
    { id: "cark", name: "Çarkıfelek", desc: "Çarkı çevir, gelen soruyu cevapla.", icon: "🎡", needs: "quiz", play: playWheel },
    { id: "dy", name: "Doğru mu Yanlış mı", desc: "Verilen cevap doğru mu? Karar ver.", icon: "✅", needs: "quiz", play: playTrueFalse },
    { id: "bul", name: "Eşini Bul", desc: "Üstteki kartın eşine dokun.", icon: "🔎", needs: "pairs", play: playFind },
    { id: "kart", name: "Bilgi Kartları", desc: "Kartı çevir, cevabı gör, kendini dene.", icon: "📇", needs: "pairs", olcmez: true, play: playCards },
    { id: "kostebek", name: "Köstebek Vur", desc: "Yalnızca doğru köstebeklere dokun.", icon: "🕳️", needs: "groups", play: playMole },
    { id: "sirala", name: "Sırala", desc: "Kartlara doğru sırayla dokun.", icon: "🔢", needs: "orders", play: playOrder },
    { id: "labirent", name: "Labirent", desc: "Doğru cevaba yürü, hayaletten kaç.", icon: "🌀", needs: "quiz", play: playMaze },
    { id: "meyve", name: "Uçan Meyve", desc: "Doğru cevabı taşıyan meyveyi yakala.", icon: "🍎", needs: "quiz", play: playFruit },
    { id: "anlat", name: "Anlat Bakalım", desc: "Soruyu dinle, düşün, sonra anlat.", icon: "🗣️", needs: "acik", olcmez: true, play: playTell }
  ];
  // olcmez: sonucu doğruluk ölçmez (hafıza, kendini deneme, sözlü); sınıf raporunda etkinlik sayılır, doğru oranına girmez.
  const FIT = { uygun: "Oyuna uygun", kismen: "Kısmen uygun", degil: "Oyuna uygun değil" };

  /* ---------- çizimler ---------- */
  /* 3B sahneler ve karakterler: Blender'da kodla modellenip çizildi (kaynak/3b). Oyun arka planları, dağ, kürsü img/s altında,
     karakterler img/k altındadır (ad.webp: duruş, ad_z.webp: sevinç). Arka planlar style.css içinden çağrılır. */
  const ui = s => s;   // sabit arayüz cümlesi: tools/ses_topla.js bu çağrıları da toplar, cümle sonradan sayUI ile okunur
  const KISI = [
    { id: "aslan", ad: "Aslan", sira: ui("Sıra Aslan'da."), bir: ui("Birinci Aslan!") },
    { id: "panda", ad: "Panda", sira: ui("Sıra Panda'da."), bir: ui("Birinci Panda!") },
    { id: "kurbaga", ad: "Kurbağa", sira: ui("Sıra Kurbağa'da."), bir: ui("Birinci Kurbağa!") },
    { id: "fil", ad: "Fil", sira: ui("Sıra Fil'de."), bir: ui("Birinci Fil!") },
    { id: "penguen", ad: "Penguen", sira: ui("Sıra Penguen'de."), bir: ui("Birinci Penguen!") },
    { id: "tilki", ad: "Tilki", sira: ui("Sıra Tilki'de."), bir: ui("Birinci Tilki!") },
    { id: "tavsan", ad: "Tavşan", sira: ui("Sıra Tavşan'da."), bir: ui("Birinci Tavşan!") },
    { id: "baykus", ad: "Baykuş", sira: ui("Sıra Baykuş'ta."), bir: ui("Birinci Baykuş!") }
  ];
  // Karakter kareleri img/k altındadır: sekiz oyuncu karakteri ve sunucu Bilge Baykuş ("bilge"). Eski kayıtlardaki "tavus" baykuşla gösterilir.
  const kisiSrc = (id, sevinc) => "img/k/" + (id === "tavus" ? "baykus" : id) + (sevinc ? "_z" : "") + ".webp";
  const kisiImg = (id, sevinc, cls) => h("img" + (cls ? "." + cls : ""), { src: kisiSrc(id, sevinc), alt: "", draggable: "false", decoding: "async" });
  const SAHNE_RESMI = { zirve: ["gok", "dag"], yarisma: ["salon", "kursu"], test: ["sinif"], kutu: ["sinif"], dy: ["sinif"], bul: ["sinif"], cark: ["sinif"], balon: ["gok"], meyve: ["gok"],
    kostebek: ["bahce"], grup: ["bahce"], sirala: ["bahce"], labirent: ["bahce"], esle: ["masa"], hafiza: ["masa"], kart: ["masa"], anlat: ["sinif"] };
  const yuklu = new Set();
  function onYukle(list) { list.forEach(u => { if (!yuklu.has(u)) { yuklu.add(u); const im = new Image(); im.decoding = "async"; im.src = u; } }); }
  /* Kapak: Bilge Baykuş ve arkadaşları krem tepede yan yana durur, ortada Bilge karşılar.
     Liste: [dosya, genişlik, yükseklik, sıradaki pay, dar ekranda gizlenir]. Resimler img/a altındadır (tools/kapak_karesi.py); "-k" yarı boydur. */
  const KAPAK_SIRA = [["aslan", 404, 527, 13.1, 1], ["fil_z", 374, 444, 12.1, 1], ["tilki", 401, 502, 13, 0], ["panda_z", 337, 470, 10.9, 0], ["bilge", 314, 501, 14.3, 0],
    ["tavsan_z", 337, 578, 10.9, 0], ["penguen", 306, 470, 9.9, 0], ["kurbaga_z", 330, 446, 10.7, 1], ["baykus", 314, 489, 10.2, 1]];
  const kapakSira = (liste, soz) => h("div.arkadaslar", liste.map(([ad, w, y, pay, genis]) => h("span.ark" + (ad === "bilge" ? ".bilge" : "") + (genis ? ".genis" : ""), { style: "--o:" + pay },
    ad === "bilge" && soz ? h("span.ark-balon", soz) : null,
    h("img", { src: "img/a/" + ad + ".webp", srcset: "img/a/" + ad + "-k.webp " + Math.round(w / 2) + "w, img/a/" + ad + ".webp " + w + "w", sizes: "(max-width: 640px) 26vw, 170px",
      alt: ad === "bilge" ? "Bilge Baykuş" : "", width: String(w), height: String(y), decoding: "async", loading: genis ? "lazy" : "eager", draggable: "false" }))));
  const MASCOT = '<img alt="" src="' + kisiSrc("bilge") + '">';
  // Maskot: oyuncunun karakteri verilirse onun karesi; verilmezse Bilge Baykuş (başlangıçta selam, bitişte sevinç).
  function mascot(cls, pose) {
    const d = h("div.mascot" + (cls ? "." + cls : "") + (pose ? "" : ".bilge"), { "aria-hidden": "true" });
    d.innerHTML = '<img alt="" src="' + kisiSrc(pose || "bilge", cls === "jump") + '">';
    return d;
  }
  // Şablon resimleri: kodla modellenmiş 3B nesneler (kaynak/3b/ko3.py), saydam zeminli 8:5 WebP. Zemin tonu burada, sayfada verilir.
  const TON = { zirve: "#FFD0B8", yarisma: "#C2E2F8", test: "#CDD4FF", kutu: "#FBC6D8", balon: "#BDEBDD", esle: "#FCE492", hafiza: "#BCE0F6", grup: "#D3EEB2",
    cark: "#DCCEFA", dy: "#FFD5AB", bul: "#C2ECC9", kart: "#FCE492", kostebek: "#C2E2F8", sirala: "#D3EEB2", labirent: "#F9C1BF", meyve: "#CDD4FF", anlat: "#BDEBDD" };
  // yer: resmin sayfadaki genişliği (sizes); tarayıcı 320 ya da 640 piksellik dosyayı buna göre seçer.
  function thumb(id, yer) {
    return h("span.gthumb", { "aria-hidden": "true", style: "--c:" + TON[id] },
      h("img", { src: "img/o/" + id + "-320.webp", srcset: "img/o/" + id + "-320.webp 320w, img/o/" + id + ".webp 640w", sizes: yer, alt: "", width: "640", height: "400", loading: "lazy", decoding: "async", draggable: "false" }));
  }
  function confetti() {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const c = h("canvas.confetti"); document.body.append(c);
      const x = c.getContext("2d"); c.width = window.innerWidth; c.height = window.innerHeight;
      const cols = ["#FF5E5B", "#FFC933", "#9BE14B", "#3B4BE8", "#F45DA5", "#12B5A6"];
      const ps = Array.from({ length: 130 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5, vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 4, s: 7 + Math.random() * 8, r: Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
      let t = 0;
      (function f() {
        x.clearRect(0, 0, c.width, c.height);
        ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.r += 0.1; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); x.restore(); });
        if (++t < 180) requestAnimationFrame(f); else c.remove();
      })();
    } catch (e) {}
  }

  /* ---------- simgeler ve üst çubuk ---------- */
  // Arayüz simgeleri: 24'lük kutuda, tek çizgi kalınlığında SVG yolları. Oyun içindeki 3B çizimlerden ayrı tutulur.
  const SIMGE = {
    ses: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
    sessiz: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/>',
    ara: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    geri: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    tam: '<path d="M4 9V4h5m11 5V4h-5M4 15v5h5m11-5v5h-5"/>',
    oynat: '<path d="M8 5.2v13.6L19 12z" fill="currentColor"/>',
    mik: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    kapat: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  function simge(ad) {
    const s = h("span.sg", { "aria-hidden": "true" });
    s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + SIMGE[ad] + "</svg>";
    return s;
  }
  /* Arayüz 30 Aralık 2026'da yenilendi ve herkese açıldı: Bilge Baykuş ve arkadaşlarının kapağı, ilk girişteki tanıtım sayfası, sınıf modu.
     Stil tarafı kökteki "yeni-ev" sınıfına bağlıdır. Yapay zekâ asistanı (Bilge'ye sor) şimdilik yalnızca deneme adresinde açıktır (?deneme):
     çocukların soruları bir yapay zekâ hizmetine gittiği için, aydınlatma metni ve veli onayı kararı verilince herkese açılacak. */
  document.documentElement.classList.add("yeni-ev");
  const ASISTAN_ACIK = BANK.DENEME && typeof ASISTAN !== "undefined";
  if (ASISTAN_ACIK) ASISTAN.hazirla();
  function topbar() {
    const label = () => [simge(soundOn ? "ses" : "sessiz"), h("span.sesdug-yazi", soundOn ? "Ses açık" : "Ses kapalı")];
    const snd = h("button.sesdug", { type: "button", "aria-pressed": String(soundOn), onclick: () => {
      // Yalnızca sesi durdur: oyunun zamanlayıcılarına dokunma (çark, köstebek, yarışma sürüyor olabilir).
      soundOn = !soundOn; if (!soundOn) SES.stop();
      try { localStorage.setItem("ko-ses", soundOn ? "1" : "0"); } catch (e) {}
      snd.setAttribute("aria-pressed", String(soundOn)); snd.replaceChildren(...label());
    } }, label());
    const basa = e => { e.preventDefault(); sel.grade = null; sel.course = null; sel.area = null; sel.key = null; sel.q = ""; cur = null; showHome(); };
    return h("div.ust",
      h("a.marka", { href: "#", "aria-label": "Kazanım Oyunları, ana sayfa", onclick: basa },
        h("img.marka-yuz", { src: BILGE_YUZ, alt: "", width: "48", height: "48" }), h("span.marka-ad", h("b", "kazanım"), h("small", "oyunları"))),
      h("div.ust-sag", h("span.taslak", "Taslak sürüm"), h("button.ustbag", { type: "button", onclick: () => showIntro() }, "Tanıtım"), SE ? SE.ustDugme() : null, snd,
        // Bilge'ye sor (deneme): her sayfanın üst çubuğunda; öğrenci oturumunda yoktur (ana sayfadaki kutu gibi).
        ASISTAN_ACIK && !(typeof SINIF !== "undefined" && SINIF.oturum())
          ? h("button.bilgedug", { type: "button", onclick: () => asistanMerak() }, h("img", { src: BILGE_YUZ, alt: "", width: "32", height: "32" }), h("span", ASISTAN.AD_E + " sor")) : null));
  }

  /* ---------- müfredat ---------- */
  // Ders: simge, canlı renk, ana sayfadaki ders kartının yumuşak rengi.
  const META = {
    turkce: ["📖", "#FFC7A8", "#FFD0B8"], matematik: ["🔢", "#C9D0FF", "#CDD4FF"], hayat: ["🏡", "#B6F0E9", "#BDEBDD"], fen: ["🔬", "#C9F29B", "#D3EEB2"],
    sosyal: ["🌍", "#FFE38A", "#FCE492"], ingilizce: ["💬", "#FFD3E6", "#FBC6D8"], ihvd: ["⚖️", "#B9E6FF", "#C2E2F8"], trafik: ["🚦", "#FFD9A8", "#FFD5AB"],
    dkab: ["🕌", "#E3D4FF", "#DCCEFA"], gorsel: ["🎨", "#FFC0BE", "#F9C1BF"], muzik: ["🎵", "#B6F0C0", "#C2ECC9"], beden: ["⚽", "#AEE6FF", "#BCE0F6"]
  };
  const COURSES = MUF.c.map(([id, name, grades]) => ({ id, name, icon: (META[id] || ["📘"])[0], color: (META[id] || ["", "#fff"])[1], pastel: (META[id] || ["", "", "#EEF3F6"])[2],
    grades: grades.map(([g, units]) => {
      const seen = {};
      units.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
      return { g, areas: units.map(([title, outs], ai) => {
        const m = title.match(/^(\d+)\.\s*([^:]+?)\s*:\s*(.*)$/), e = title.match(/^Theme\s+(\d+)\s*:\s*(.*)$/);
        const kind = m ? m[1] + ". " + m[2] : e ? "Theme " + e[1] : "";
        return { no: ai + 1, kind, name: m ? m[3] : e ? e[2] : title, title,
          outs: outs.map(([code, text, sb]) => ({ code, text, sb: sb.map(i => MUF.s[i]), key: seen[code] > 1 ? code + "@" + (ai + 1) : code, area: ai + 1, course: id, grade: g })) };
      }) };
    }) }));
  const OUTS = [];
  COURSES.forEach(c => c.grades.forEach(cg => cg.areas.forEach(a => a.outs.forEach(o => { o.cname = c.name; o.atitle = a.title; OUTS.push(o); }))));
  const ST = { hazir: "Oyun hazır", kismen: "Kısmen uygun", degil: "Oyuna uygun değil", yakinda: "Hazırlanıyor" };
  function status(o) { const i = BANK.info(o.key); return i.fit === "degil" ? "degil" : i.ready ? (i.fit === "kismen" ? "kismen" : "hazir") : "yakinda"; }
  const playable = s => s === "hazir" || s === "kismen";
  const tally = list => list.filter(o => playable(status(o))).length;
  const areaWord = cg => { const k = (cg.areas[0] || {}).kind || ""; return /Theme/.test(k) ? "Tema (Theme)" : /Ünite/.test(k) ? "Ünite" : /Öğrenme/.test(k) ? "Öğrenme alanı" : "Tema"; };
  const low = s => String(s).toLocaleLowerCase("tr");

  /* ---------- seçim ekranı ---------- */
  const sel = { grade: null, course: null, area: null, key: null, q: "", duz: "" };
  /* Düzey ve bağlam süzgeci. Soruları etiketli çıktılarda açılır (kayit.js: q1 ... q6, b). Etiket altı basamaktır,
     ekranda üç küme ve bağlam seçeneği gösterilir. Seçim adresin beşinci parçasıdır: #/2/hayat/2/HB.2.2.1/b */
  const BLOOM = ["", "hatırlama", "anlama", "uygulama", "çözümleme", "değerlendirme", "yaratma"];
  const DUZ = [
    { id: "", ad: "Tümü", tanim: "Bütün sorular ve bütün oyunlar." },
    { id: "1", ad: "Hatırlama", tanim: "Öğrenilen bilgiyi tanıma ve söyleme soruları." },
    { id: "2", ad: "Anlama ve uygulama", tanim: "Nedenini açıklama, sonucunu kestirme ve bilgiyi günlük bir durumda kullanma soruları." },
    { id: "3", ad: "Üst düzey düşünme", tanim: "Karşılaştırma, neden ile sonucu ilişkilendirme ve en uygun çözümü seçme soruları." },
    { id: "b", ad: "Bağlam temelli", tanim: "Kısa bir metin ya da çizelge verilir, sorular ona bakılarak çözülür. Her bağlamın üç sorusu vardır: bilgiyi bul, ilişkiyi kur, karar ver." },
    { id: "a", ad: "Sözlü ve açık uçlu", tanim: "Yaratma basamağı: öğrenci plan yapar, öneri geliştirir ve kendi cümleleriyle anlatır. Doğru cevap işaretlenmez; süre tutulur, öğretmen için ölçütler verilir." }
  ];
  const duzAd = id => (DUZ.find(d => d.id === id) || DUZ[0]).ad;
  function readHash(parts) {
    const p = parts || (location.hash || "").replace(/^#\/?/, "").split("/").filter(Boolean).map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } });
    const g = +p[0];
    if (!(g >= 1 && g <= 4)) return;
    sel.grade = g;
    const c = COURSES.find(x => x.id === p[1] && x.grades.some(y => y.g === g));
    if (!c) return;
    sel.course = c.id;
    const a = c.grades.find(y => y.g === g).areas.find(x => x.no === +p[2]);
    if (!a) return;
    sel.area = a.no;
    if (a.outs.some(o => o.key === p[3])) sel.key = p[3];
    if (sel.key && DUZ.some(d => d.id && d.id === p[4])) sel.duz = p[4];
  }
  function writeHash() {
    // Adres sınıfla başlar; dersten başlanıp sınıf henüz seçilmediyse adrese bir şey yazılmaz.
    const p = sel.grade ? [sel.grade, sel.course, sel.area, sel.key].filter(x => x !== null && x !== "") : [];
    if (sel.key && sel.duz) p.push(sel.duz);
    try { history.replaceState(null, "", p.length ? "#/" + p.map(x => encodeURIComponent(String(x))).join("/") : location.pathname + location.search); } catch (e) {}
  }
  let cur = null;
  function outcomeObj(x) {
    if (!cur || cur.key !== x.key || cur.duz !== sel.duz) {
      const p = BANK.get(x.key) || { quiz: [], pairs: [], groups: [], orders: [], acik: [], fit: null, fitNote: "" };
      // Şablonların açık olup olmadığı çıktının bütün tohumlarına bakılarak belirlenir; liste her açılışta aynı kalır.
      const raw = BANK.raw[x.key];
      let pools = raw && raw.gen ? Array.from({ length: BANK.SEEDS }, (_, k) => BANK.get(x.key, k)) : [p];
      // Yarışmalar en az 10 soru ister; havuz yetmezse aynı temadaki öbür hazır çıktıların sorularıyla tamamlanır (uygunluk.js).
      const c = COURSES.find(y => y.id === x.course), cg = c && c.grades.find(y => y.g === x.grade), ar = cg && cg.areas.find(a => a.no === x.area);
      let kardes = (ar ? ar.outs : []).filter(y => y.key !== x.key && BANK.info(y.key).ready).map(y => ({ code: y.code, pool: BANK.get(y.key, 0) }));
      // Seçim yalnızca soruları süzer: etiket sorulardadır. Yarışma havuzu da yalnızca seçimdeki sorulardan kurulur.
      const suz = d => o => Object.assign({}, o, { quiz: o.quiz.filter(q => BANK.uyar(q, d)), pairs: [], groups: [], orders: [], pairHint: undefined }, d === "a" ? null : { acik: [] });
      const yargi = (ps, d, kd) => UYGUN.judge(ps, { course: x.course, grade: x.grade, text: x.text, kardes: kd, secim: d || false });
      /* Soru türü seçenekleri: sorular etiketliyse açılır; her seçenekteki soru sayısı süzülmemiş havuzdan sayılır.
         Bir tür, o seçimde en az bir şablon açılıyorsa sunulur (ör. üç soruluk tek bağlam oyun açmaya yetmez). */
      let say = null;
      if (p.quiz.some(q => q.lv) || p.acik.length) {
        say = {};
        DUZ.forEach(d => {
          const n = d.id === "a" ? p.acik.length : p.quiz.filter(q => BANK.uyar(q, d.id)).length + (d.id ? 0 : p.acik.length);
          if (d.id) { if (!n) return; const j = yargi(pools.map(suz(d.id)), d.id, []); if (!Object.keys(j).some(id => j[id].ok)) return; }
          say[d.id] = n;
        });
        if (Object.keys(say).length < 2) say = null;   // "Tümü"den başka seçenek yoksa seçici açılmaz
      }
      if (sel.duz && !(say && say[sel.duz])) { sel.duz = ""; writeHash(); }
      const duz = sel.duz, ozet = meta(p), sozlu = p.acik.length;   // başlıktaki özet seçimden etkilenmez: seçenek değişince sayfa oynamasın
      if (duz) { pools = pools.map(suz(duz)); Object.assign(p, suz(duz)(p)); kardes = []; }
      cur = Object.assign(p, { key: x.key, code: x.code, text: x.text, sb: x.sb, grade: x.grade, course: x.course, pools, kardes, say, duz, ozet, sozlu, uy: yargi(pools, duz, kardes) });
    }
    SES.area(x.course + "-" + x.grade + "-" + x.area);
    // Yeni sesle okunan derslerde (ses.js: SES_C) ve denenen çıktılarda sesler önce yeni sesin dizininden gelir.
    SES.katman(SES_C.includes(x.course + "-" + x.grade) || (BANK.DENEME && BANK.denemeVar(x.key)) ? "c" : null);
    return cur;
  }
  function choose(x) { sel.grade = x.grade; sel.course = x.course; sel.area = x.area; sel.key = x.key; sel.q = ""; sel.duz = ""; cur = null; showHome("games"); }
  // Soru türü seçici: her seçenekte o türden kaç soru olduğu yazar.
  function duzSecici(o) {
    return h("div.duzsec",
      h("h3.altbas", "Soru türü"),
      // Çıktıda bulunmayan ya da oyun açmaya yetmeyen soru türü gösterilmez: her çıktıda her tür olmak zorunda değil.
      h("div.suzgec", { role: "group", "aria-label": "Soru türünü seç" }, DUZ.filter(d => !d.id || o.say[d.id]).map(d =>
        h("button.suz" + (d.id === o.duz ? ".on" : ""), { type: "button", "aria-pressed": String(d.id === o.duz),
          onclick: () => { sel.duz = d.id; cur = null; showHome("duz"); } }, d.ad, h("span.suz-say", String(o.say[d.id]))))),
      h("p.duz-tanim", (DUZ.find(d => d.id === o.duz) || DUZ[0]).tanim));
  }
  // Etiketli sorunun düzeyi sorunun üstünde yazar (öğretmen için).
  function duzeyEl(q) {
    if (!q.lv) return null;
    const k = BANK.kume(q.lv), ad = DUZ[k].ad;
    return h("p.qduzey.k" + k, h("b", ad), ad.toLocaleLowerCase("tr") === BLOOM[q.lv] ? "" : ": " + BLOOM[q.lv]);
  }
  // Bağlam soruları dağılmaz: aynı bağlamın soruları yazıldığı sırayla art arda gelir (bilgiyi bul, ilişkiyi kur, karar ver).
  function soruSec(qs, n) {
    if (!qs.some(q => q.ctx)) return pick(qs, Math.min(n, qs.length));
    const birim = [], g = new Map();
    qs.forEach(q => { if (!q.ctx) return birim.push([q]); if (!g.has(q.ctx)) { g.set(q.ctx, []); birim.push(g.get(q.ctx)); } g.get(q.ctx).push(q); });
    const out = [];
    for (const b of shuffle(birim)) { if (out.length + b.length <= n) out.push(...b); if (out.length >= n) break; }
    return out.length ? out : birim[0].slice(0, n);
  }
  function ocard(x, crumb) {
    const s = status(x);
    return h("button.cikti.d-" + s + (sel.key === x.key && !crumb ? ".on" : ""), { type: "button", "aria-pressed": crumb ? null : String(sel.key === x.key), onclick: () => choose(x) },
      h("span.kod", x.code), h("span.cikti-yazi", crumb ? h("span.cikti-yol", x.grade + ". sınıf, " + x.cname + ", " + x.atitle) : null, x.text), h("span.rozet.d-" + s, ST[s]));
  }
  function showGames() { showHome("games"); }
  function meta(o) {
    const parts = [];
    if (o.quiz.length) parts.push(o.quiz.length + " soru");
    if (o.pairs.length) parts.push(o.pairs.length + " çift");
    const gc = o.groups.reduce((s, g) => s + g.i.length, 0); if (gc) parts.push(gc + " grup kartı");
    if (o.orders.length) parts.push(o.orders.length + " sıralama");
    if (o.acik && o.acik.length) parts.push(o.acik.length + " sözlü soru");
    return parts.join(", ");
  }
  // Kilitli sınıfın öğrencisine yalnızca gönderilen bölümün şablonları açılır (sinif-ekran.js: kisit).
  const fits = o => { const z = SE && SE.kisit(o); return GAMES.filter(g => o.uy && o.uy[g.id] && o.uy[g.id].ok && (!z || !z.oyunlar || z.oyunlar.has(g.id))); };
  function gamesGrid(o) {
    // Sözlü sorusu olmayan çıktıda Anlat Bakalım uymayanlar arasında anılmaz: her çıktıda her soru türü bulunmak zorunda değildir.
    const on = fits(o), off = SE && SE.kisit(o) ? [] : GAMES.filter(g => !on.includes(g) && (g.needs !== "acik" || o.sozlu));
    const yar = on.filter(g => g.yaris), oyun = on.filter(g => !g.yaris);
    const stars = g => { const b = best[o.key + "|" + g.id] || 0; return h("span.yildizlar", { "aria-label": "En iyi sonuç: " + b + " yıldız" }, starStr(b)); };
    // Yarışmalar: en az 10 soruyla oynanan iki büyük kart
    const ust = yar.length ? h("div.yarisizgara" + (yar.length === 1 ? ".tek" : ""), yar.map(g => h("button.game.yariskart." + g.id, { type: "button", onclick: () => launch(g, o) },
      h("span.yariskart-resim", { "aria-hidden": "true" }, h("img", { src: "img/s/kart_" + g.id + ".webp", alt: "", decoding: "async", width: "720", height: "450" })),
      h("span.oyun-bilgi", h("span.oyun-ad", g.name), h("span.oyun-tanim", g.desc), stars(g))))) : null;
    const box = h("div.oyunizgara", oyun.map(g => h("button.game.oyunkart." + g.id, { type: "button", onclick: () => launch(g, o) },
      thumb(g.id, "(max-width: 540px) 40vw, 300px"),
      h("span.oyun-bilgi", h("span.oyun-ad", g.name), h("span.oyun-tanim", g.desc)),
      stars(g))));
    // Aynı nedenle gizlenen şablonlar tek satırda: "Eşleştir, Hafıza Kartları: Bu çıktıda eşleştirilecek kavram çifti yok."
    const why = new Map();
    off.forEach(g => { const w = o.uy[g.id].why; why.set(w, (why.get(w) || []).concat(g.name)); });
    return h("div.oyunlar-sar",
      ust ? h("h3.altbas", "Yarışmalar") : null, ust,
      ust && oyun.length ? h("h3.altbas", "Oyunlar") : null, oyun.length ? box : null,
      off.length ? h("details.uymayan", h("summary", o.duz ? "Bu seçimde açılmayan " + off.length + " şablon var" : "Bu çıktıya uymayan " + off.length + " şablon gösterilmiyor"),
        h("ul", [...why].map(([w, names]) => h("li", h("b", names.join(", ")), ": ", w)))) : null);
  }
  function showHome(focus) {
    // Sınıf modu: kilitli sınıfın öğrencisi yalnızca gönderilen bölümleri açar; başka bir yere gitmek isterse kendi sayfasına döner.
    const dar = !!(SE && SE.kilitli());
    if (dar && !(sel.key && SE.gorevVar(sel.key))) return SE.ben();
    hush();
    curLang = "tr";
    if (!sel.key) sel.duz = "";
    writeHash();
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const course = COURSES.find(c => c.id === sel.course) || null;
    const cg = course && sel.grade ? course.grades.find(x => x.g === sel.grade) || null : null;
    const area = cg ? cg.areas.find(a => a.no === sel.area) || null : null;
    const out = area ? area.outs.find(x => x.key === sel.key) || null : null;
    const word = cg ? areaWord(cg) : "Tema";
    const reset = () => { sel.area = null; sel.key = null; sel.duz = ""; cur = null; };
    // Sınıf seçilince ders o sınıfta yoksa ders de bırakılır; varsa ders kalır, tema ve çıktı yeniden seçilir.
    function pickGrade(g, from) {
      sel.grade = g;
      const c = COURSES.find(x => x.id === sel.course);
      if (!c || !c.grades.some(y => y.g === g)) sel.course = null;
      reset(); showHome(from);
    }
    function pickCourse(c) {
      sel.course = c.id; reset();
      if (!sel.grade && c.grades.length === 1) sel.grade = c.grades[0].g;  // yalnızca bir sınıfta okutulan ders
      if (sel.grade && !c.grades.some(y => y.g === sel.grade)) sel.grade = null;
      showHome("iz");
    }
    // Sınıf düğmesi: renkli pulun içinde sınıfın sayısı. Kahraman bölümde büyük, seçim adımında ve süzgeçte küçük.
    const gradeBtn = (g, from, cls) => h("button." + (cls || "sinif") + ".s" + g + (sel.grade === g ? ".on" : ""), { type: "button", "aria-label": g + ". sınıf", "aria-pressed": String(sel.grade === g), onclick: () => pickGrade(g, from) },
      h("span.sinif-no", { "aria-hidden": "true" }, String(g)), h("span", { "aria-hidden": "true" }, "sınıf"));

    // Arama: yazdıkça sonuçlar kâğıdın en üstünde açılır
    const results = h("section.sonuclar", { "aria-live": "polite" });
    function renderResults() {
      const q = low(sel.q.trim());
      results.replaceChildren();
      if (q.length < 2) return false;
      const hit1 = OUTS.filter(x => low(x.code + " " + x.text + " " + x.cname).includes(q));
      const hits = hit1.concat(OUTS.filter(x => !hit1.includes(x) && low(x.sb.join(" ")).includes(q)));
      results.append(h("div.bolbas", h("div", h("h2", "Arama sonuçları"),
        h("p", hits.length ? hits.length + " sonuç" + (hits.length > 30 ? ", ilk 30'u gösteriliyor" : "") : "Sonuç yok. Başka bir sözcük ya da kod dene."))));
      if (hits.length) results.append(h("div.ciktilar", hits.slice(0, 30).map(x => ocard(x, true))));
      return true;
    }
    const input = h("input", { type: "search", id: "q", value: sel.q, autocomplete: "off", enterkeyhint: "search", "aria-label": "Öğrenme çıktısı ara",
      placeholder: "Kod ya da sözcükle ara",
      oninput: e => { sel.q = e.target.value; renderResults(); } });
    const search = h("form.arama", { role: "search", onsubmit: e => {
      e.preventDefault(); sel.q = input.value;
      if (renderResults()) results.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
    } }, simge("ara"), input, h("button.arama-git", { type: "submit" }, "Ara"));
    renderResults();

    // Kapak: başlık, arama ve sınıflar ortada; altında Bilge ve arkadaşları. Dersler kapağın altındaki kartlardadır.
    const kapak = h("header.kapak.kapak-a", h("div.sar", topbar(),
      h("div.kapak-orta",
        h("h1", "Öğrenme çıktısını seç, oyun hazır"),
        h("p.giris", "İlkokul 1-4. sınıf derslerinin her öğrenme çıktısı için hazır sorular ve " + GAMES.length + " oyun. Sınıfını ve dersini seç, oyunu başlat."),
        h("div.kapak-sec", search, h("div.siniflar", { role: "group", "aria-label": "Sınıf seç" }, [1, 2, 3, 4].map(g => gradeBtn(g, "dersler")))),
        h("button.metindug.nasil", { type: "button", onclick: () => showIntro() }, "Site nasıl çalışır?"))),
      h("div.ark-yer", kapakSira(KAPAK_SIRA, "Merhaba, ben Bilge! Bugün hangi dersi oynayalım?")));

    // Derslere göz at: sınıf seçilmediyse bütün dersler, seçildiyse o sınıfın dersleri
    const shown = sel.grade ? COURSES.filter(c => c.grades.some(x => x.g === sel.grade)) : COURSES;
    const filtre = h("div.suzgec", { role: "group", "aria-label": "Sınıfa göre göster" },
      h("button.suz" + (sel.grade ? "" : ".on"), { type: "button", "aria-pressed": String(!sel.grade),
        onclick: () => { sel.grade = null; reset(); showHome("filtre"); } }, "Tüm sınıflar"),
      [1, 2, 3, 4].map(g => gradeBtn(g, "filtre", "suz")));
    const cards = h("div.dersizgara", shown.map(c => {
      const outs = sel.grade ? c.grades.find(x => x.g === sel.grade).areas.flatMap(a => a.outs) : c.grades.flatMap(x => x.areas.flatMap(a => a.outs));
      const gs = c.grades.map(x => x.g);
      const info = sel.grade ? tally(outs) + " / " + outs.length + " çıktı hazır"
        : (gs.length > 1 ? gs[0] + "-" + gs[gs.length - 1] : gs[0]) + ". sınıf, " + outs.length + " çıktı";
      return h("button.derskart" + (sel.course === c.id ? ".on" : ""), { type: "button", style: "--c:" + c.pastel, "aria-pressed": String(sel.course === c.id), onclick: () => pickCourse(c) },
        h("span.derskart-simge", { "aria-hidden": "true" }, c.icon), h("span.derskart-ad", c.name), h("small", info));
    }));
    const ready = tally(OUTS);

    // Seçim: ders seçilince sınıf (gerekirse), tema ve öğrenme çıktısı burada açılır
    let iz = null;
    if (course) {
      const kids = [h("div.secim-bas", h("span.secim-simge", { "aria-hidden": "true" }, course.icon),
        h("h2", course.name + (sel.grade ? ", " + sel.grade + ". sınıf" : "")),
        h("button.metindug", { type: "button", onclick: () => { sel.course = null; reset(); showHome("filtre"); } }, "Dersi değiştir"))];
      if (!cg) kids.push(h("h3.adim", "Hangi sınıf için?"), h("div.siniflar", course.grades.map(x => gradeBtn(x.g, "iz"))));
      else {
        kids.push(h("h3.adim", word + " seç"), h("div.temaizgara", cg.areas.map(a => h("button.temakart" + (sel.area === a.no ? ".on" : ""), { type: "button", "aria-pressed": String(sel.area === a.no),
          onclick: () => { sel.area = a.no; sel.key = null; cur = null; showHome("area"); } },
          a.kind ? h("small.temakart-tur", a.kind) : null, h("span.temakart-ad", a.name), h("small.temakart-sayi", tally(a.outs) + " / " + a.outs.length + " hazır")))));
        if (area) kids.push(h("h3.adim", "Öğrenme çıktısı seç"), h("div.ciktilar", area.outs.map(x => ocard(x))));
      }
      iz = h("section.secim", { id: "iz", "aria-label": "Seçim" }, h("div.secim-ic", kids));
    }

    // Deneme modu bandı: denenen çıktıya tek dokunuşla gidilir.
    // Çok sayıda deneme çıktısı varsa tek tek sayılmaz; ilk çıktıya gidilir, öbürleri aynı dersin temalarından seçilir.
    const dnOuts = BANK.DENEME ? BANK.denemeler().map(k => OUTS.find(x => x.key === k)).filter(Boolean) : [];
    const dnDers = [...new Set(dnOuts.map(x => x.grade + ". sınıf " + x.cname))];
    const denemeBant = dnOuts.length ? h("p.denemebant", h("span", h("b", "Deneme modu açık."), " Soru türleri (düzey, bağlam temelli, sözlü ve açık uçlu) ve yeni ses ",
        dnOuts.length === 1 ? "bu çıktıda deneniyor:" : dnDers.join(", ") + " dersinin " + dnOuts.length + " çıktısında deneniyor."),
      h("button.metindug", { type: "button", onclick: () => choose(dnOuts.find(x => x.key === "HB.2.2.1") || dnOuts[0]) }, dnOuts.length === 1 ? dnOuts[0].code + ", " + dnDers[0] : "Örnek çıktıyı aç")) : null;

    let gamesBox;
    if (out) {
      const sabit = dar ? SE.kisit({ key: out.key, duz: sel.duz }) : null;
      if (sabit && sabit.turSabit && !sabit.turler.includes(sel.duz)) { sel.duz = sabit.turler[0]; cur = null; }
      const o = outcomeObj(out);
      const s = status(out);
      gamesBox = h("section.oyunbol", { id: "games" },
        h("div.oyunbol-bas",
          h("p.oyunbol-yol", sel.grade + ". sınıf, " + course.name + ", " + area.title),
          h("h2", out.text),
          h("div.oyunbol-ek", h("span.kod", out.code), h("span.rozet.d-" + s, ST[s]), playable(s) ? h("span.sayilar", o.ozet) : null)),
        o.fitNote ? h("p.bilginot", o.fitNote) : null,
        BANK.DENEME && BANK.denemeVar(out.key) ? h("p.bilginot.deneme", h("b", "Deneme modu. "),
          "Bu çıktıda denenen sorular gösteriliyor. Öbür ziyaretçiler bu sürümü görmez.") : null,
        out.sb.length ? h("details.surec", h("summary", "Süreç bileşenleri (" + out.sb.length + ")"), h("ul", out.sb.map(t => h("li", t)))) : null,
        SE && playable(s) ? SE.gonderKutusu(o) : null,
        playable(s) && o.say && !(sabit && sabit.turSabit) ? duzSecici(o) : null,
        playable(s) ? gamesGrid(o) : h("p.bilginot.yumusak", s === "degil"
          ? "Bu öğrenme çıktısı uygulama, üretim ya da hareketle çalışılır; oyun şablonu önerilmiyor. Aynı temadaki diğer çıktılara göz atabilirsin."
          : "Bu öğrenme çıktısının oyunları hazırlanıyor. Aynı temadaki hazır çıktılardan birini seçebilirsin."));
    } else gamesBox = h("section.raf", { id: "sablonlar", "aria-labelledby": "raf-h" },
      h("div.bolbas", h("div", h("h2", { id: "raf-h" }, "Oyun şablonları"),
        h("p", "Öğrenme çıktısını seçince, o çıktıya uyan şablonlar oynanmaya hazır olur."))),
      h("ul.rafizgara", GAMES.map(g => h("li.rafkaro", thumb(g.id, "160px"), h("span", g.name)))));

    // Kapağın hemen altı (deneme): Bilge'ye soru kutusu. Yazılan soru pencereyi açar ve gönderilir; mikrofon pencereyi dinleyerek açar.
    let bilgeKutu = null;
    if (ASISTAN_ACIK && !dar && !(typeof SINIF !== "undefined" && SINIF.oturum())) {
      const soru = h("input", { type: "text", id: "bilge-soru", maxlength: String(ASISTAN.EN_UZUN), autocomplete: "off", enterkeyhint: "send", placeholder: "Gökyüzü neden mavi?" });
      bilgeKutu = h("section.bilgesor", { id: "bilge", "aria-label": ASISTAN.TAM_AD_E + " sor" },
        h("form.bilgesor-kutu", { onsubmit: e => { e.preventDefault(); const y = soru.value.trim(); soru.value = ""; asistanMerak(y); } },
          h("div.bilgesor-kim", h("img", { src: BILGE_YUZ, alt: "", width: "64", height: "64" }),
            h("div", h("label", { for: "bilge-soru" }, "Merak ettiğini " + ASISTAN.AD_E + " sor"), h("small", "Yapay zekâ asistanı, deneme aşamasında. Kısaca anlatır, sonra sana bir soru sorar."))),
          h("div.bilgesor-alan",
            h("div.bilgesor-girdi", soru, ASISTAN.dikte() ? h("button.bilgesor-mik", { type: "button", "aria-label": "Konuşarak sor", onclick: () => asistanMerak("", true) }, simge("mik")) : null),
            h("button.go", { type: "submit" }, "Sor")),
          h("p.bilgesor-not", h("span", "Soru çözerken de yanında: cevabı söylemez, ipucu verir."), h("button.metindug", { type: "button", onclick: asistanDene }, "Soru çözerken dene"))));
    }

    app.replaceChildren(
      dar ? SE.darKapak() : kapak,
      h("main.ev" + (dar ? ".panel" : ""),
        bilgeKutu,
        SE && !dar ? SE.evBandi() : null,
        dar ? null : denemeBant,
        dar ? null : results,
        dar ? null : h("section.dersbolum", { id: "dersler", "aria-labelledby": "dersler-h" },
          h("div.bolbas", h("div", h("h2", { id: "dersler-h" }, "Derslere göz at"),
            h("p", sel.grade ? sel.grade + ". sınıfta " + shown.length + " ders var. Bir ders seç."
              : COURSES.length + " ders, " + OUTS.length + " öğrenme çıktısı; " + ready + " tanesi oyuna hazır.")), filtre),
          cards),
        dar ? null : iz,
        gamesBox,
        h("footer.altlik",
          h("p", "Taslak sürüm: sorular öğretim programına göre hazırlandı, yayından önce uzman ekip onayından geçecek. Oyuna hazır öğrenme çıktısı: " + ready + " / " + OUTS.length + "."),
          h("p", "Seslendirme: Piper (Türkçe ses fahrettin, İngilizce ses cori); " + SES_C.map(a => { const [c, g] = a.split("-"); return g + ". sınıf " + (COURSES.find(y => y.id === c) || {}).name; }).join(", ")
            + " dersinde Supertonic 3, M3 sesi (Supertone; model OpenRAIL-M lisanslı)."
            + (ASISTAN_ACIK && ASISTAN.tur() === "sunucu" ? " " + ASISTAN.AD + "'nin sesli yanıtları aynı modelin M1 sesiyle cihazda üretilir." : "") + " Sesler yapay zekâ ile üretilmiştir."),
          // Sitede model dosyaları da durur (ses/m: Bilge'nin sesi için tarayıcıya iner); lisansın kopyası onların yanındadır. Claude'daki kopyada model yoktur.
          window.claude && window.claude.use ? null : h("p", h("a.altbag", { href: "ses/m/LICENSE-model-OpenRAIL-M.txt", target: "_blank", rel: "noopener" }, "Ses modelinin lisans metni (OpenRAIL-M)")),
          h("p", "Bilge Baykuş, arkadaşları ve oyun sahneleri Blender ile modellenip çizildi. Kart çizimleri: Microsoft Fluent Emoji (MIT), bayraklar: Twemoji (CC BY 4.0). Yazı tipi: Lexend (OFL).")))
    );
    // Seçimden sonra sayfa, yeni açılan bölüme kayar; odak oradaki ilk düğmeye geçer.
    const scroll = (el, block) => el && el.scrollIntoView({ block, behavior: still ? "auto" : "smooth" });
    const put = sel_ => { const n = document.querySelector(sel_); n && n.focus({ preventScroll: true }); return n; };
    if (focus === "games" && out) { const g = document.getElementById("games"); g && g.scrollIntoView({ block: "start" }); }
    else if (focus === "dersler") { scroll(document.getElementById("dersler"), "start"); put(".dersizgara .derskart"); }
    else if (focus === "filtre") put(".suzgec .on");
    else if (focus === "duz") put(".duzsec .suz.on");
    else if (focus === "iz") { scroll(document.getElementById("iz"), "start"); put("#iz .sinif, #iz .temakart"); }
    else if (focus === "area") { scroll(document.querySelector("#iz .ciktilar"), "nearest"); put("#iz .ciktilar .cikti"); }
    else if (!focus) window.scrollTo(0, 0);
  }

  /* ---------- tanıtım ----------
     Siteye ilk kez girenin ne olduğunu hemen anlaması için (deneme modunda; adres #/tanitim). İlk girişte kendiliğinden açılır,
     sonra üst çubuktaki "Tanıtım" ile. Sayılar müfredat ve soru havuzundan hesaplanır; resimler sitenin kendi 3B çizimleridir. */
  function showIntro() {
    hush();
    try { localStorage.setItem("ko-tanitim", "1"); history.replaceState(null, "", "#/tanitim"); } catch (e) {}
    const basla = () => { sel.grade = null; sel.course = null; sel.area = null; sel.key = null; sel.q = ""; cur = null; showHome(); };
    const ornek = OUTS.find(x => x.key === "MAT.2.2.1") || OUTS.find(x => playable(status(x)));
    const adim = (no, bas, yazi, resim) => h("li.adimkart", h("span.adimkart-no", { "aria-hidden": "true" }, String(no)), resim, h("h3", bas), h("p", yazi));
    const kimkart = (resim, bas, yazi) => h("div.kimkart", resim, h("h3", bas), h("p", yazi));
    const rz = id => h("img", { src: "img/r/" + id + "-128.webp", alt: "", width: "128", height: "128", loading: "lazy", decoding: "async" });
    app.replaceChildren(
      h("header.kapak.tanitim", h("i.kapak-daire", { "aria-hidden": "true" }), h("div.sar", topbar(),
        h("div.kapak-ic",
          h("div.kapak-yazi",
            h("h1", "Her öğrenme çıktısına hazır oyun"),
            h("p.giris", "Kazanım Oyunları, ilkokul 1-4. sınıf derslerini oyunla tekrar ettirir. Sınıfı, dersi ve öğrenme çıktısını seçersin; sorular hazırdır, oyun hemen başlar."),
            h("div.tanitim-dug", h("button.go.big", { type: "button", onclick: basla }, simge("oynat"), "Hemen başla"),
              SE ? h("button.go.alt", { type: "button", onclick: () => SE.ogretmen() }, "Sınıf modunu dene") : null,
              ASISTAN_ACIK ? h("button.go.alt", { type: "button", onclick: asistanMerak }, ASISTAN.TAM_AD_E + " sor") : null)),
          h("div.tanitim-resim.tanitim-sira", { "aria-hidden": "true" }, kapakSira(KAPAK_SIRA.filter(x => !x[4])))))),
      h("main.ev.tanitim-ev",
        h("section.tsayilar", { "aria-label": "Sitede neler var" },
          [[COURSES.length, "ders"], [OUTS.length, "öğrenme çıktısı"], [tally(OUTS), "çıktıda oyun hazır"], [GAMES.length, "oyun şablonu"]].map(([n, ad]) => h("div.karo", h("b", String(n)), h("span", ad)))),
        h("section", h("div.bolbas", h("div", h("h2", "Üç adımda oyun"), h("p", "Hesap açmak gerekmez. Akıllı tahtada, tablette ve telefonda çalışır."))),
          h("ol.adimlar",
            adim(1, "Sınıfı ve dersi seç", "Kapaktan sınıfını seç, sonra on iki dersten birinin kartına dokun.",
              h("div.adim-resim.ornek-sinif", { "aria-hidden": "true" }, [1, 2, 3, 4].map(g => h("span.sinif.s" + g, h("span.sinif-no", String(g)), h("span", "sınıf"))))),
            adim(2, "Öğrenme çıktısını seç", "Temalar ve çıktılar Türkiye Yüzyılı Maarif Modeli öğretim programındaki sırayla dizilir. Kod ya da sözcükle de aranır.",
              ornek ? h("div.adim-resim.ornek-cikti", { "aria-hidden": "true" }, h("span.kod", ornek.code), h("span", ornek.text), h("span.rozet.d-hazir", "Oyun hazır")) : null),
            adim(3, "Oyunu başlat", "Çıktıya uyan şablonlar açılır. Sorular seslidir; okumayı yeni öğrenen çocuk da oynar.",
              h("div.adim-resim.uclu", { "aria-hidden": "true" }, ["zirve", "balon", "esle"].map(id => thumb(id, "120px")))))),
        h("section.raf", { "aria-labelledby": "t-raf" },
          h("div.bolbas", h("div", h("h2", { id: "t-raf" }, GAMES.length + " oyun şablonu"), h("p", "Yarışma, eşleştirme, sıralama, gruplama ve daha fazlası. Her çıktıda yalnızca o çıktıya uyan şablonlar açılır."))),
          h("ul.rafizgara", GAMES.map(g => h("li.rafkaro", thumb(g.id, "160px"), h("span", g.name))))),
        h("section", h("div.bolbas", h("div", h("h2", "Kimler için?"))),
          h("div.kimler",
            kimkart(h("img", { src: "img/a/bilge-k.webp", alt: "", width: "157", height: "250", loading: "lazy", decoding: "async" }), "Öğretmen", "Akıllı tahtada sınıfça oynatır. Sınıf modunda bölümü ödev gibi gönderir, kimin hangi çıktıda zorlandığını raporda görür."),
            kimkart(kisiImg("panda"), "Öğrenci", "Tablette ya da telefonda tek başına oynar. Puan ve rozet toplar, geçen haftasıyla yarışır."),
            kimkart(kisiImg("baykus"), "Okul yöneticisi", "Bütün sınıfların etkinliğini ve okul genelinde zorlanılan çıktıları tek ekranda izler."))),
        h("section", h("div.bolbas", h("div", h("h2", "Sınıf modu"), h("p", "Şimdilik deneme aşamasında. Öğretmen sınıf açar, bölüm gönderir; öğrenci sınıf koduyla girer."))),
          h("div.trozetler", { "aria-hidden": "true" }, ["ilk", "isabet", "gorev", "azim", "caliskan", "dusunur"].map(rz)),
          h("ul.tliste",
            h("li", h("b", "Öğrenme eksikleri: "), "sınıf ortalamasının düşük kaldığı çıktılar ve destek gereken öğrenciler ad ad listelenir."),
            h("li", h("b", "Ödev gibi gönderme: "), "bölüm bütün sınıfa ya da tek öğrenciye, son günüyle gönderilir; istenince kapatılır."),
            h("li", h("b", "Kendi yolculuğu: "), "öğrenci başkasıyla değil, kendi geçen haftasıyla yarışır; rozet kazanır."),
            h("li", h("b", "Sıralama: "), "puana göre sınıf sıralaması vardır; öğretmen isterse kapatır.")),
          SE ? h("button.go.alt", { type: "button", onclick: () => SE.ogretmen() }, "Sınıf modunu dene") : null),
        !ASISTAN_ACIK ? null : h("section", h("div.bolbas", h("div", h("h2", ASISTAN.TAM_AD), h("p", "Yapay zekâ asistanı, deneme aşamasında. Soru ekranında sorunun altındaki düğmeyle açılır; ana sayfada merak edilen soruları yanıtlar."))),
          h("ul.tliste",
            h("li", h("b", "Cevabı söylemez: "), "ipucu ve sorularla öğrencinin doğru cevabı kendisinin bulmasını sağlar."),
            h("li", h("b", "Yazarak ya da konuşarak: "), "öğrenci takıldığı yeri yazar ya da mikrofona söyler; yanıt istenirse sesli okunur, canlı konuşmada karşılıklı konuşulur."),
            h("li", h("b", "Merak ettiğini sor: "), "ana sayfada öğrencinin merak ettiği soruyu kısa ve yaşına uygun yanıtlar, sonra ona bir soru sorar."),
            h("li", h("b", "Sınırları belli: "), "çocuklara uygun olmayan konulara girmez, kişisel bilgi istemez, konuşmayı saklamaz.")),
          h("div.tanitim-dug", h("button.go.alt", { type: "button", onclick: asistanMerak }, "Merak ettiğini sor"), h("button.go.alt", { type: "button", onclick: asistanDene }, "Soru çözerken dene"))),
        h("section.tson", h("h2", "Hazırsan başlayalım"), h("button.go.big", { type: "button", onclick: basla }, simge("oynat"), "Hemen başla")),
        h("footer.altlik", h("p", "Taslak sürüm: sorular öğretim programına göre hazırlandı, yayından önce uzman ekip onayından geçecek. Çizimler Blender ile kodla modellenmiş 3B sahnelerdir."))));
    window.scrollTo(0, 0);
  }

  /* ---------- sahne ---------- */
  // Tam ekran: tarayıcı izin vermiyorsa (iPhone, Claude'daki önizleme) düğme hiç gösterilmez.
  const canFull = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  function fullscreen() {
    try {
      const d = document, el = d.documentElement;
      if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      else { const r = (el.requestFullscreen || el.webkitRequestFullscreen).call(el); r && r.catch && r.catch(() => {}); }
    } catch (e) {}
  }
  function playbar(g, o, dots) {
    return h("header.playbar",
      h("button.back", { type: "button", "aria-label": "Oyunlara dön", onclick: () => showGames(o) }, simge("geri"), h("span.bl", "Oyunlar")),
      h("div.ptitle", g.name), dots || null,
      canFull ? h("button.back.fs", { type: "button", "aria-label": "Tam ekran", onclick: fullscreen }, simge("tam")) : null);
  }
  function switcher(g, o) {
    return h("aside.switch", h("h3", "Şablonu değiştir"),
      h("div.swlist", fits(o).map(x =>
        h("button.sw" + (x.id === g.id ? ".on" : ""), { type: "button", "aria-current": x.id === g.id ? "true" : null, onclick: () => launch(x, o) }, thumb(x.id, "64px"), h("span", x.name)))));
  }
  function shell(g, o, dots, body) {
    app.replaceChildren(h("div.play", playbar(g, o, dots),
      h("div.playwrap", h("div.frame.scene." + g.id, body), switcher(g, o))));
  }
  function launch(g, o) {
    hush();
    curLang = o.lang || "tr";
    onYukle((SAHNE_RESMI[g.id] || []).map(n => "img/s/" + n + ".webp"));
    let bilgi = null;
    if (g.yaris) {
      // Sorular çıktının kendi havuzundan gelir; 10'a ulaşmıyorsa aynı temadaki öbür çıktılardan tamamlanır ve bu açıkça yazılır.
      const hv = UYGUN.havuz(g.id, o.pools, o.grade, o.kardes);
      bilgi = h("p.havuz", hv.ek ? hv.qs.length + " soru: " + hv.kendi + " tanesi bu çıktıdan, " + hv.ek + " tanesi aynı temadan." : (o.duz ? duzAd(o.duz) + ": " : "") + hv.qs.length + " soruluk havuz.");
      onYukle(KISI.map(k => kisiSrc(k.id)));
    } else if (o.duz) bilgi = h("p.havuz", duzAd(o.duz) + ": " + use(g, o).length + " soru.");
    shell(g, o, null, h("div.stage", h("div.startcard",
        mascot(),
        h("span.code", o.code),
        h("h2", g.name),
        h("p", g.desc),
        bilgi,
        h("button.go.big", { type: "button", onclick: () => g.play(g, o) }, simge("oynat"), "Başla"))));
    window.scrollTo(0, 0);
    sayUI(g.name + ". " + g.desc);
  }
  function stage(g, o, total) {
    const dots = h("div.dots", { "aria-hidden": "true" });
    for (let i = 0; i < total; i++) dots.append(h("i"));
    const body = h("div.stage." + g.id);
    shell(g, o, dots, body);
    window.scrollTo(0, 0);
    olc = { d: 0, n: 0, l: { 1: [0, 0], 2: [0, 0], 3: [0, 0] }, b: [0, 0] };
    // mark: ilerleme noktasını boyar; soru verilirse (q) sınıf modunun ölçümüne de yazar.
    return { body, dots, mark: (i, ok, q) => { const d = dots.children[i]; if (d) d.className = ok ? "ok" : "bad"; olcYaz(q, ok); } };
  }
  function finish(g, o, body, score, total, stars, line, ek) {
    ek = ek || {};
    stars = stars || (score / total >= 0.85 ? 3 : score / total >= 0.6 ? 2 : 1);
    saveBest(o.key + "|" + g.id, stars);
    clearAll(); beep(true); confetti();
    // Sınıf modu: öğrenci oturumu açıksa sonuç yazılır; kazanılan puan ve yeni rozetler bitiş kartına eklenir. Takım oyunu tek öğrenciye yazılmaz.
    const kazanc = SE && !ek.takim ? SE.sonuc(g, o, score, total, stars, olc) : null;
    if (ek.soz) sayUI(ek.soz); else if (stars === 3) sayUI("Harika! Üç yıldız kazandın."); else sayUI("Tebrikler! Oyunu bitirdin.");
    body.replaceChildren(h("div.end" + (ek.cls ? "." + ek.cls : ""),
      ek.ust || mascot("jump", ek.kisi),
      h("div.endic",
        h("div.bigstars", { "aria-label": stars + " yıldız" }, starStr(stars)),
        h("h2", ek.baslik || (stars === 3 ? "Harika!" : stars === 2 ? "Çok iyi!" : "Oyunu bitirdin!")),
        h("p", line || ("İlk denemede doğru: " + score + " / " + total)),
        kazanc,
        h("div.endbtns",
          h("button.go", { type: "button", onclick: () => g.play(g, o) }, "Tekrar oyna"),
          h("button.go.alt", { type: "button", onclick: () => showGames(o) }, "Başka oyun seç")))));
  }

  /* ---------- soru bileşeni ---------- */
  /* ---------- Bilge Baykuş (yapay zekâ asistanı, deneme) ----------
     Sakin soru ekranlarında (Bil Bakalım, Kutuyu Aç, Çarkıfelek, Balon Patlat) sorunun altında "Bilge'ye sor" düğmesi durur; yanlış cevaptan sonra
     düğme kendini gösterir. Pencere yalnızca öğrenci dokununca açılır. Süreli yarışmalarda ve hareketli oyunlarda yoktur.
     Ana sayfadaki "Merak ettiğini sor" aynı pencereyi soru olmadan açar (merak modu).
     Kurallar, taşıyıcı ve korumalar asistan.js içindedir. Konuşma yalnızca bu pencerede durur; pencere kapanınca silinir, hiçbir yere yazılmaz.
     Asistanı kullanmak puanı değiştirmez: sayılan yine öğrencinin ilk denemesidir. */
  const BILGE_YUZ = "img/b/yuz.webp";
  /* Bilge'nin konuşan büstü (canlı konuşmada sahnede durur). Duruş resminin üstüne gaga ve göz katmanları oturur (tools/bilge_konusma.py;
     yerler büstün yüzdesidir). agiz(0-1) ses düzeyine göre gagayı açar; göz kendiliğinden kırpılır. Resimler ilk kullanımda yüklenir. */
  const BILGE_KARE = { en: 401, boy: 503, gaga: [48.88, 47.12, 26.93], goz: [32.92, 35.59, 61.85] };
  function bilgeBust() {
    const yol = "img/b/c/";
    const kat = (ad, cls, yer) => h("img." + cls, { src: yol + ad + ".webp", alt: "", draggable: "false", decoding: "async", style: "left:" + yer[0] + "%;top:" + yer[1] + "%;width:" + yer[2] + "%" });
    const g1 = kat("gaga-1", "bk-kat", BILGE_KARE.gaga), g2 = kat("gaga-2", "bk-kat", BILGE_KARE.gaga), k1 = kat("goz-1", "bk-kat.bk-goz", BILGE_KARE.goz), k2 = kat("goz-2", "bk-kat.bk-goz", BILGE_KARE.goz);
    const el = h("div.bilge-bust", { "aria-hidden": "true" },
      h("img.bk-dur", { src: yol + "dur.webp", alt: "", width: String(BILGE_KARE.en), height: String(BILGE_KARE.boy), draggable: "false" }), g1, g2, k1, k2);
    const goster = (e, a) => { e.style.opacity = a ? "1" : "0"; };
    const sakin = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let zaman = 0, son = 0, yasiyor = true;
    function agiz(v) {   // 0 kapalı, 1 yarım, 2 açık
      const a = v > 0.42 ? 2 : v > 0.14 ? 1 : 0;
      if (a === son) return;
      son = a; goster(g1, a === 1); goster(g2, a === 2);
    }
    // Göz kırpma: yarı kapalı, kapalı, yarı kapalı (toplam beşte bir saniye); 2-5 saniyede bir.
    const adim = (f, ms) => { zaman = setTimeout(() => { if (yasiyor) f(); }, ms); };
    function kirp() {
      adim(() => { goster(k1, true); adim(() => { goster(k1, false); goster(k2, true); adim(() => { goster(k2, false); goster(k1, true); adim(() => { goster(k1, false); kirp(); }, 60); }, 90); }, 60); }, 2200 + Math.random() * 3000);
    }
    if (!sakin) kirp();
    return { el, agiz, birak() { yasiyor = false; clearTimeout(zaman); } };
  }
  let asistanEl = null, asistanGoster = false;   // asistanGoster: sıradaki soruda düğme kendini göstersin (Soru çözerken dene)
  function asistanKapat() { if (asistanEl) { const e = asistanEl; asistanEl = null; if (e.birak) e.birak(); e.remove(); ASISTAN.sus(); } }
  function asistanDugme(q) {
    if (!ASISTAN_ACIK || !q.o) return null;
    const yer = h("span.tavusla-yer");
    let durt = asistanGoster ? ASISTAN.AD + " burada. Dokun, sor." : "", cizildi = false, yanlis = false;
    asistanGoster = false;
    const ciz = () => { cizildi = true; yer.replaceChildren(h("button.tavusla" + (durt ? ".durt" : ""), { type: "button", onclick: () => asistanAc(q) }, h("img", { src: BILGE_YUZ, alt: "", width: "48", height: "48" }), h("span", durt || ASISTAN.AD_E + " sor"))); };
    // Taşıyıcı sonradan da hazır olabilir (Claude'daki kopyada yetenek geç gelir); düğme o zaman belirir.
    ASISTAN.hazirOlunca(ciz);
    // Yanlış cevaptan sonra düğme kendini gösterir. Pencere kendiliğinden açılmaz: öğrenci danışmak isterse dokunur.
    yer.durt = () => { if (yanlis) return; yanlis = true; durt = "Takıldın mı? " + ASISTAN.AD_E + " sor"; if (cizildi) ciz(); };
    return yer;
  }
  // Kısa bilgi penceresi: asistan açılamıyorsa nedenini söyler.
  function asistanBilgi(metin) {
    asistanKapat();
    const kutu = h("div.asistan", { role: "dialog", "aria-label": ASISTAN.TAM_AD },
      h("div.asistan-bas", h("img", { src: BILGE_YUZ, alt: "", width: "48", height: "48" }), h("div", h("b", ASISTAN.TAM_AD), h("small", "Yapay zekâ asistanı")),
        h("button.asistan-kapat", { type: "button", "aria-label": "Kapat", onclick: asistanKapat }, simge("kapat"))),
      h("div.asistan-govde", h("div.asistan-bilgi", h("p", metin), h("button.go", { type: "button", onclick: asistanKapat }, "Tamam"))));
    document.body.append(kutu); asistanEl = kutu;
  }
  const asistanYok = () => asistanBilgi(ASISTAN.durum() === "bekliyor" ? "Asistan hazırlanıyor. Birkaç saniye sonra yeniden dokun."
    : "Asistan bu sayfada açılamadı. Claude uygulamasında sayfanın Claude'u kullanmasına izin verilmemiş olabilir; sayfayı yeniden açıp izin ver.");
  /* Soru çözerken dene: örnek bir çıktıda Bil Bakalım'ı doğrudan başlatır; ilk soruda düğme kendini gösterir (pencere kendiliğinden açılmaz).
     Ana sayfadaki bant ve tanıtım sayfası buraya bağlanır; asistan soru ekranının derininde aranmasın diye. */
  function asistanDene() {
    if (!ASISTAN_ACIK) return;
    if (!ASISTAN.acik()) return asistanYok();
    for (const anahtar of ["HB.2.2.1", "HB.2.2.2", "MAT.2.2.1"]) {
      const x = OUTS.find(y => y.key === anahtar && playable(status(y)));
      if (!x) continue;
      sel.grade = x.grade; sel.course = x.course; sel.area = x.area; sel.key = x.key; sel.q = ""; sel.duz = ""; cur = null;
      const o = outcomeObj(x), g = fits(o).find(y => y.id === "test");
      if (!g) continue;
      writeHash(); asistanGoster = true; return g.play(g, o);
    }
    showHome();
  }
  // Merak ettiğini sor: pencereyi soru olmadan açar.
  // ilk: pencere açılınca gönderilecek soru (ana sayfadaki kutudan); mikAc: pencere dinleyerek açılsın.
  function asistanMerak(ilk, mikAc) {
    if (!ASISTAN_ACIK) return;
    if (!ASISTAN.acik()) return asistanYok();
    asistanAc(null, typeof ilk === "string" ? ilk : "", mikAc === true);
  }
  function asistanAc(q, ilk, mikAc) {
    asistanKapat();
    const merak = !q, o = cur || {}, AD = ASISTAN.AD;
    let b;
    if (merak) b = { mod: "merak", sinif: sel.grade || 2 };
    else {
      // Havuzda doğru cevap ilk sıradadır; modele alfabe sırasıyla gider ki sıra cevabı ele vermesin.
      const secenek = q.o.map(x => norm(x).t), ders = COURSES.find(c => c.id === o.course);
      b = { sinif: o.grade, ders: ders ? ders.name : "", cikti: o.text || "", soru: q.q, secenekler: secenek.slice().sort((x, y) => x.localeCompare(y, "tr")), dogru: secenek[0], metin: q.e && /[\p{L}\p{N}]/u.test(q.e) ? q.e : "" };
    }
    const gecmis = [], benSay = () => gecmis.filter(x => x.rol === "ben").length;
    let bekliyor = false, sesli = false, kesin = "";   // kesin: konuşarak yazarken kesinleşen sözler
    let dinliyor = false, canli = false, bos = 0;       // canli: canlı konuşma açık; bos: üst üste duyulmayan dinleme sayısı
    let sonSecenek = [], sonGuven = 0, tekrarIstendi = false;   // ses tanımanın son sözdeki öbür tahminleri ve güveni; "bir daha söyle" bir kez istenir
    let bust = null, sesInik = null, yavasDendi = false; // bust: sahnedeki konuşan Bilge; sesInik: ses dosyaları bu cihaza indirilmiş mi
    const d = ASISTAN.dikte();
    const akis = h("div.asistan-akis", { "aria-live": "polite" });
    const balon = (rol, metin) => { const e = h("p.msj." + rol, metin); akis.append(e); akis.scrollTop = akis.scrollHeight; return e; };
    const giris = h("input.girdi", { type: "text", maxlength: String(ASISTAN.EN_UZUN), autocomplete: "off", enterkeyhint: "send", "aria-label": AD + " için mesajın", placeholder: ASISTAN.AD_E + " yaz" });
    const gonderDug = h("button.go.kucuk", { type: "submit" }, "Gönder");
    const hazir = h("div.asistan-hazir", (merak ? ["Gökyüzü neden mavi?", "Arılar balı nasıl yapar?", "Ay neden şekil değiştirir?"] : ["Soruyu anlamadım", "Nereden başlamalıyım?", "Bir ipucu ver"]).map(s => h("button.suz", { type: "button", onclick: () => gonder(s) }, s)));
    const uyari = h("p.asistan-not", "Adını, adresini ya da telefonunu " + (d ? "söyleme, yazma" : "yazma") + ". Konuşma saklanmaz.");
    const sitede = ASISTAN.tur() === "sunucu";   // sitede ses seçilir (Bilge'nin kendi sesi ya da cihazın sesi); Claude'daki kopyada sayfanın sesi vardır
    const canliDurum = h("span.canli-durum", { "aria-live": "polite" });
    const canliSerit = h("div.asistan-canli", { hidden: "" }, h("i.canli-isik", { "aria-hidden": "true" }), canliDurum, h("button.suz", { type: "button", onclick: () => canliKapat() }, "Bitir"));
    // Canlı konuşmanın sahnesi: Bilge'nin büstü; dinlerken halka, düşünürken üç nokta, konuşurken oynayan gaga.
    const sahne = h("div.bilge-sahne", { hidden: "" }, h("i.bs-halka", { "aria-hidden": "true" }), h("span.bs-nokta", { "aria-hidden": "true" }, h("i"), h("i"), h("i")));
    const canliYaz = (t, hal) => { canliDurum.textContent = t; canliSerit.dataset.hal = hal; sahne.dataset.hal = hal; if (bust && hal !== "konus") bust.agiz(0); };
    // Sesli yanıt: oyunun kendi sesi susar; ses gerçekten başlayınca durum "konuşuyor" olur, gaga ses düzeyiyle oynar.
    // dolgu: canlı konuşmada yanıt hazırlanırken Bilge kısa bir söz söyler (kendi sesi seçiliyse).
    const sozOlay = dolgu => ({ dolgu, basla: () => { if (canli && asistanEl === kutu) canliYaz(AD + " konuşuyor…", "konus"); }, duzey: v => { if (bust) bust.agiz(v); } });
    const sozSonu = r => {
      if (asistanEl !== kutu) return r;
      if (bust) bust.agiz(0);
      const sd = ASISTAN.sesDurum();
      if (r && (r.sessiz || r.hata)) uyari.textContent = sitede && sd.secili === "model" && r.hata ? AD + "'nin sesi açılamadı. Ses ayarından cihazın sesini seçebilirsin." : "Ses çıkmadı. Cihazının sesini aç; yine olmazsa Ses ayarından öbür sesi dene.";
      else if (sitede && sd.yavas && sd.cihaz && !yavasDendi) {
        yavasDendi = true;
        uyari.replaceChildren(AD + "'nin kendi sesi bu cihazda cümle aralarında bekletiyor. En hızlısı cihazın sesi. ", h("button.metindug", { type: "button", onclick: () => { ASISTAN.sesSec("cihaz"); uyari.textContent = "Cihazın sesine geçildi."; } }, "Cihazın sesine geç"));
      }
      return r;
    };
    // Akışlı söz: yanıt sunucudan parça parça gelirken parçalar ekle() ile verilir (ilk cümle beklemeden söylenir), bitir() ile kapanır.
    const konusAkis = () => {
      SES.stop();
      const a = ASISTAN.okuAkis(sozOlay(canli)); let say = 0;
      return { ekle: m => { say++; a.ekle(m); }, bitir: () => a.bitir(), say: () => say, soz: a.soz.then(sozSonu) };
    };
    const konus = y => { const k = konusAkis(); k.ekle(y); k.bitir(); return k.soz; };
    /* Ses seçimi (sitede). Bilge'nin kendi sesi ilk kullanımda bir kez iner; cihazın sesi hemen başlar. sonra(): seçimden sonra yapılacak iş
       (sesli okumayı ya da canlı konuşmayı açmak). İndirme bitince "Başla" düğmesi çıkar: dinleme ve ses bir dokunuşla başlamalıdır. */
    const sesKutu = h("div.asistan-seskutu", { hidden: "" });
    const sesKapat = () => { sesKutu.hidden = true; sesKutu.replaceChildren(); };
    function sesSor(sonra) {
      const sd = ASISTAN.sesDurum(), mb = n => Math.round(n / 1e6);
      const cihazSec = () => { ASISTAN.sesAc(); ASISTAN.sesSec("cihaz"); sesKapat(); sonra(); };
      const modelSec = () => {
        ASISTAN.sesAc(); ASISTAN.sesSec("model");
        const dolan = h("i"), yazi = h("p.seskutu-not", "Hazırlanıyor…");
        sesKutu.replaceChildren(h("b.seskutu-bas", AD + "'nin sesi hazırlanıyor"), h("div.seskutu-cubuk", { role: "progressbar", "aria-label": "Ses indiriliyor" }, dolan), yazi,
          sd.cihaz ? h("button.metindug", { type: "button", onclick: cihazSec }, "Beklemeden cihazın sesiyle başla") : null);
        ASISTAN.sesYukle((inen, toplam) => { dolan.style.width = Math.round(inen / toplam * 100) + "%"; yazi.textContent = inen < toplam ? mb(inen) + " / " + mb(toplam) + " MB" : "Kuruluyor…"; }).then(() => {
          sesInik = true;
          if (asistanEl !== kutu || sesKutu.hidden || ASISTAN.sesDurum().secili !== "model") return;
          const basla = h("button.go.kucuk", { type: "button", onclick: () => { ASISTAN.sesAc(); sesKapat(); sonra(); } }, "Başla");
          sesKutu.replaceChildren(h("b.seskutu-bas", AD + "'nin sesi hazır"), basla); basla.focus({ preventScroll: true });
        }, () => {
          if (asistanEl !== kutu || sesKutu.hidden) return;
          sesKutu.replaceChildren(h("b.seskutu-bas", "Ses indirilemedi"), h("p.seskutu-not", "İnternet bağlantını denetle ya da cihazın sesiyle devam et."),
            h("div.seskutu-dug", h("button.suz", { type: "button", onclick: modelSec }, "Yeniden dene"), sd.cihaz ? h("button.suz", { type: "button", onclick: cihazSec }, "Cihazın sesi") : null));
        });
      };
      sesKutu.replaceChildren(h("b.seskutu-bas", AD + " hangi sesle konuşsun?"),
        sd.model ? h("button.sessec", { type: "button", onclick: modelSec }, h("b", AD + "'nin kendi sesi"),
          h("small", sesInik ? "Yapay zekâ sesi, doğal tınılı. Bu cihaza indirilmiş. Yanıta cihazın sesinden geç başlar." : "Yapay zekâ sesi, doğal tınılı. Bir kez " + sd.boyut + " MB iner (Wi-Fi ile indir). Yanıta cihazın sesinden geç başlar.")) : null,
        sd.cihaz ? h("button.sessec", { type: "button", onclick: cihazSec }, h("b", "Cihazın sesi"), h("small", "En hızlı yanıt. İndirme yok; ses cihaza göre değişir.")) : null,
        h("button.metindug", { type: "button", onclick: sesKapat }, "Vazgeç"));
      sesKutu.hidden = false; sesKutu.scrollIntoView({ block: "nearest" });
    }
    // Sesli okuma ya da canlı konuşma açılırken: ses seçilmiş ve hazırsa doğrudan sürer, değilse önce sorulur.
    function sesIste(sonra) {
      ASISTAN.sesAc();
      if (!sitede) return sonra();
      const sd = ASISTAN.sesDurum();
      if (sd.secili === "cihaz" || (sd.secili === "model" && sd.model === "hazir")) return sonra();
      if (sd.secili === "model" && sesInik) { ASISTAN.sesYukle().catch(() => {}); return sonra(); }   // önbellekten birkaç saniyede açılır; ilk yanıt onu bekler
      if (!sd.model) { if (sd.cihaz) ASISTAN.sesSec("cihaz"); return sonra(); }
      sesSor(sonra);
    }
    if (sitede) ASISTAN.sesOnbellekte().then(v => { sesInik = !!v; });
    async function gonder(ham, ek) {
      const metin = ASISTAN.temizle(ham);
      if (!metin || bekliyor || benSay() >= ASISTAN.EN_COK_MESAJ) return;
      bekliyor = true; giris.value = ""; hazir.hidden = true; gonderDug.disabled = true;
      gecmis.push({ rol: "ben", metin }); balon("ben", metin);
      const e = balon("tavus.bekle", AD + " düşünüyor…");
      if (canli) canliYaz(AD + " düşünüyor…", "dusun");
      // Sesli yanıt açıksa (canlı konuşma ya da sesli okuma) yanıt gelirken söylenmeye başlar: sunucudan gelen her parça söze eklenir.
      const k = canli || sesli ? konusAkis() : null;
      const sozuKes = () => { if (k) { ASISTAN.sus(); k.bitir(); } };
      let y = null;
      let hata = null;
      try { y = await ASISTAN.sor(b, gecmis.slice(), (s, parca) => { e.className = "msj tavus"; e.textContent = s; akis.scrollTop = akis.scrollHeight; if (k && parca) k.ekle(parca); }, undefined, ek); } catch (err) { y = null; hata = err && err.code; }
      if (asistanEl !== kutu) { sozuKes(); return; }   // pencere bu arada kapandı: yanıt atılır
      bekliyor = false; gonderDug.disabled = false; kesin = "";
      if (y == null) {
        sozuKes();
        gecmis.pop(); e.className = "msj tavus hata";
        e.textContent = hata === "not_granted" ? "Asistan için izin verilmedi; bu sayfada kapalı." : hata === "rate_limited" ? "Çok sık sordun. Biraz bekle, sonra yeniden dene."
          : hata === "anahtar_yok" ? "Asistanın sunucusu kuruldu, ama anahtarı henüz girilmedi. Anahtar girilince burada yanıt vereceğim." : "Şu an yanıt veremiyorum. Biraz sonra yeniden dene.";
        if (hata === "not_granted") { giris.disabled = true; gonderDug.disabled = true; document.querySelectorAll(".tavusla").forEach(x => x.remove()); }
        canliKapat();
        return;
      }
      e.className = "msj tavus"; e.textContent = y; gecmis.push({ rol: "tavus", metin: y }); akis.scrollTop = akis.scrollHeight;
      const bitti = benSay() >= ASISTAN.EN_COK_MESAJ;
      if (bitti) { giris.disabled = true; gonderDug.disabled = true; uyari.textContent = merak ? "Şimdilik konuşmamız bu kadar. Merak ettiklerini öğretmenine de sor." : "Bu soru için konuşmamız bu kadar. Şimdi cevabını seç; takılırsan öğretmenine sor."; }
      if (k) { if (!k.say()) k.ekle(y); k.bitir(); }   // parça gelmediyse (akışsız yanıt) yanıtın tamamı söylenir
      if (canli) {
        // Canlı konuşma: yanıt sesli söylenir, söz bitince yeniden dinlenir (mikrofon Bilge'nin kendi sesini duymasın diye söz bitmeden açılmaz).
        // Ses hazırlanırken durum "düşünüyor" kalır; ses başlayınca "konuşuyor" olur (sozOlay).
        if (k) await k.soz;
        if (asistanEl !== kutu || !canli) return;
        if (bitti) canliKapat(); else dinle();
      } else if (!bitti) giris.focus();
    }
    /* Konuşarak yazma: Claude'daki kopyada sayfanın yeteneği, sitede tarayıcının ses tanıması. Mikrofona basınca dinler, yeniden basınca durur;
       söz yazı kutusuna düşer, öğrenci "Gönder"e basar. İzin verilmezse mikrofon gizlenir, yazmaya devam edilir. */
    const durdur = () => { try { const s = d.stop(); s && s.catch && s.catch(() => {}); } catch (err) {} };
    const baslat = () => {
      const olmadi = err => { if (err && err.code === "not_granted") { mik.hidden = true; if (canliDug) canliDug.hidden = true; uyari.textContent = "Mikrofon izni verilmedi. Yazarak sorabilirsin."; } canliKapat(); };
      try { const s = d.start(); s && s.catch && s.catch(olmadi); } catch (err) { olmadi(err); }   // start doğrudan dokunuştan çağrılır (öncesinde bekleme yok)
    };
    let mik = null;
    if (d) {
      mik = h("button.asistan-mik", { type: "button", "aria-label": "Konuşarak yaz", "aria-pressed": "false", onclick: () => {
        if (canli) return canliKapat();
        if (dinliyor) durdur(); else { kesin = giris.value.trim(); SES.stop(); ASISTAN.sus(); baslat(); }
      } }, simge("mik"));
      const ekle = text => (kesin + " " + String(text == null ? "" : text)).trim().slice(0, ASISTAN.EN_UZUN);
      try {
        d.onPartial(({ text }) => { giris.value = ekle(text); if (canli && giris.value) canliDurum.textContent = "“" + giris.value + "”"; });   // canlı tahmin: bir öncekinin yerine geçer
        d.onFinal(({ text, secenek, guven }) => {      // kesinleşen söz: sona eklenir
          kesin = ekle(text); giris.value = kesin;
          sonSecenek = (secenek || []).map(x => ASISTAN.temizle(x)).filter(Boolean); sonGuven = +guven || 0;
          if (canli && !bekliyor) canliGonder();   // canlı konuşmada kesinleşen söz beklemeden gönderilir (dinlemenin kapanması beklenmez)
        });
        d.onState(({ state }) => {
          const once = dinliyor; dinliyor = state === "listening"; mik.classList.toggle("on", dinliyor); mik.setAttribute("aria-pressed", String(dinliyor));
          // "Dinliyorum" yazısı mikrofon gerçekten açılınca çıkar: daha erken çıkarsa sözün başı kaçar, yanlış anlaşılır.
          if (canli && dinliyor && !once && !bekliyor) canliYaz("Dinliyorum. Sorunu söyle.", "dinle");
          if (!canli || !once || dinliyor || bekliyor) return;
          // Canlı konuşmada dinleme kapandı: kesinleşmeden kalan söz varsa gönderilir; iki kez üst üste duyulmazsa canlı konuşma kapanır.
          if (canliGonder()) return;
          if (++bos >= 2) canliKapat("Seni duyamadım. Konuşmak için yeniden dokun.");
          else setTimeout(dinle, 350);
        });
      } catch (err) {}
    }
    function dinle() {
      if (!canli || bekliyor || asistanEl !== kutu) return;
      kesin = ""; giris.value = ""; sonSecenek = []; sonGuven = 0; canliYaz("Mikrofon açılıyor…", "bekle");
      SES.stop(); ASISTAN.sus(); baslat();
    }
    // Canlı konuşmada duyulan sözü gönderir. Ses tanıma sözden emin değilse (güven çok düşük) bir kez yeniden söylemesi istenir;
    // ikinci kez olduğu gibi gönderilir. Ses tanımanın öbür tahminleri de gider: model hangisi anlamlıysa onu esas alır.
    function canliGonder() {
      const soz = giris.value.trim();
      if (!soz || bekliyor) return false;
      bos = 0;
      if (dinliyor) durdur();
      if (sonGuven > 0 && sonGuven < 0.3 && !tekrarIstendi) {
        tekrarIstendi = true; bekliyor = true; SES.stop();
        canliYaz("Tam duyamadım. Bir daha söyler misin?", "dusun");
        ASISTAN.hazirSoz("tekrar", "Tam duyamadım. Bir daha söyler misin?", sozOlay(false)).then(() => { bekliyor = false; if (asistanEl === kutu && canli) { if (bust) bust.agiz(0); dinle(); } });
        return true;
      }
      tekrarIstendi = false;
      gonder(soz, sonSecenek.length ? { duyulan: sonSecenek.slice(0, 2) } : undefined);
      return true;
    }
    function canliAc() {
      if (canli || !d || benSay() >= ASISTAN.EN_COK_MESAJ) return;
      canli = true; bos = 0; kutu.classList.add("canli"); canliSerit.hidden = false; hazir.hidden = true; canliDug.setAttribute("aria-pressed", "true");
      if (!bust) { bust = bilgeBust(); sahne.append(bust.el); }
      sahne.hidden = false;
      dinle();
    }
    function canliKapat(neden) {
      if (!canli) return;
      canli = false; kutu.classList.remove("canli"); canliSerit.hidden = true; if (canliDug) canliDug.setAttribute("aria-pressed", "false");
      sahne.hidden = true; if (bust) bust.agiz(0);
      if (dinliyor) durdur();
      ASISTAN.sus();
      if (neden) uyari.textContent = neden;
    }
    // Canlı konuşma: dinler, yanıtı sesli söyler, yeniden dinler. Yalnızca sözün bittiği kesin bilinen yerde (sitede, cihaz sesiyle) açılır.
    const canliDug = d && ASISTAN.canliVar() ? h("button.suz.canli-dug", { type: "button", "aria-pressed": "false", onclick: () => canli ? canliKapat() : sesIste(canliAc) }, simge("mik"), "Canlı konuş") : null;
    const sesliYap = (dug, acik) => {
      sesli = acik; dug.classList.toggle("on", sesli); dug.setAttribute("aria-pressed", String(sesli));
      const son = gecmis.filter(x => x.rol === "tavus").pop();
      if (!sesli) ASISTAN.sus(); else if (son) konus(son.metin);
    };
    const sesDug = ASISTAN.sesVar() ? h("button.suz.sesli-dug", { type: "button", "aria-pressed": "false", onclick: e => { const dug = e.currentTarget; if (sesli) sesliYap(dug, false); else sesIste(() => sesliYap(dug, true)); } }, "Sesli oku") : null;
    // Ses ayarı (sitede, iki sesten biri seçilebiliyorsa): sonradan öbür sese geçmek için.
    const sesAyar = sitede && ASISTAN.sesDurum().model && ASISTAN.sesVar() ? h("button.suz.ses-ayar", { type: "button", onclick: () => { ASISTAN.sus(); sesSor(() => {}); } }, "Ses ayarı") : null;
    const govde = h("div.asistan-govde");
    function ac() {
      ASISTAN.isit();   // sunucu ucu ilk sorudan önce uyansın
      govde.replaceChildren(sahne, canliSerit, akis, hazir, sesKutu, h("form.asistan-form", { onsubmit: e => { e.preventDefault(); if (sesli) ASISTAN.sesAc(); gonder(giris.value); } }, giris, mik, gonderDug),
        h("div.asistan-alt", uyari, h("span.asistan-ses", sesDug, canliDug, sesAyar)));
      balon("tavus", merak ? "Merhaba! Ben " + ASISTAN.TAM_AD + ". Neyi merak ediyorsun?" : "Merhaba! Ben " + AD + ". Birlikte düşünelim. Soruda nerede takıldın?");
      giris.focus({ preventScroll: true });
      if (ilk) { const y = ilk; ilk = ""; gonder(y); }
      else if (mikAc && mik) { mikAc = false; mik.click(); }
    }
    const kutu = h("div.asistan" + (merak ? ".merak" : ""), { role: "dialog", "aria-label": ASISTAN.TAM_AD, onkeydown: e => { if (e.key === "Escape") asistanKapat(); } },
      h("div.asistan-bas", h("img", { src: BILGE_YUZ, alt: "", width: "48", height: "48" }), h("div", h("b", ASISTAN.TAM_AD), h("small", merak ? "Yapay zekâ. Merak ettiğini sor." : "Yapay zekâ. Cevabı söylemez, ipucu verir.")),
        h("button.asistan-kapat", { type: "button", "aria-label": "Kapat", onclick: asistanKapat }, simge("kapat"))),
      govde);
    // Geniş ekranda pencere oyunun yanındaki sütuna oturur (şablon listesinin yerine): soruyu ve seçenekleri örtmez. Dar ekranda alttan açılır.
    const sarmal = merak ? null : document.querySelector(".playwrap");
    if (sarmal) { sarmal.classList.add("asistanli"); kutu.classList.add("yanda"); sarmal.append(kutu); } else document.body.append(kutu);
    asistanEl = kutu;
    // Ekran klavyesi açılınca pencere klavyenin üstüne oturur (telefonda yazı kutusu klavyenin altında kalmasın).
    const vv = window.visualViewport;
    const otur = () => { kutu.style.setProperty("--klavye", Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop)) + "px"); kutu.style.setProperty("--gorunen", Math.round(vv.height) + "px"); };
    if (vv) { vv.addEventListener("resize", otur); vv.addEventListener("scroll", otur); otur(); }
    kutu.birak = () => {
      if (vv) { vv.removeEventListener("resize", otur); vv.removeEventListener("scroll", otur); }
      canli = false;
      if (bust) { bust.birak(); bust = null; }
      if (d && dinliyor) durdur();
      if (sarmal) sarmal.classList.remove("asistanli");
    };
    let onayli = false;
    try { onayli = localStorage.getItem("ko-asistan") === "2"; } catch (e) {}
    if (onayli) return ac();
    // İlk açılışta yetişkine bilgi: neyin nereye gittiği ve sınırları. (Anahtar değeri "2": mikrofon bilgisi eklendi, bir kez yeniden gösterilir.)
    const tamam = h("button.go", { type: "button", onclick: () => { try { localStorage.setItem("ko-asistan", "2"); } catch (e) {} ac(); } }, "Anladım, aç");
    govde.replaceChildren(h("div.asistan-bilgi",
      h("p", h("b", "Öğretmen ya da veli için. "), ASISTAN.TAM_AD + " bir yapay zekâ asistanıdır. Öğrencinin yazdıkları, yanıt üretmek için Anthropic'in Claude modeline gönderilir; bu sitede saklanmaz."),
      d && ASISTAN.tur() === "sunucu" ? h("p", "Mikrofon açılırsa öğrencinin sesi, yazıya çevrilmek üzere tarayıcının ses tanıma hizmetine gider.") : null,
      ASISTAN.tur() === "sunucu" && ASISTAN.sesVar() ? h("p", "Yanıtlar istenirse yapay zekâ sesiyle okunur. " + ASISTAN.AD + "'nin kendi sesi cihazın içinde üretilir; cihazın sesi seçilirse yanıt metni tarayıcının konuşma hizmetine gidebilir.") : null,
      h("p", merak ? "Asistan çocukların merak ettiği soruları kısaca yanıtlar. Yanılabilir; yetişkin gözetiminde kullanın." : "Asistan cevabı söylemez, ipucu ve sorularla düşündürür. Yine de yanılabilir; yetişkin gözetiminde kullanın."), tamam));
    tamam.focus({ preventScroll: true });
  }

  function askQuestion(root, q, cb, once) {
    asistanKapat();
    const opts = shuffle(q.o.map((x, i) => Object.assign(norm(x), { ok: i === 0 })));
    let tried = false, done = false;
    const bilge = asistanDugme(q);
    const grid = h("div.opts" + (q.ctx ? ".baglam" : ""));
    opts.forEach(op => {
      const b = h("button.opt", { type: "button", onclick: () => {
        if (done) return;
        if (op.ok) { done = true; b.classList.add("ok"); beep(true); setTimeout(() => cb(!tried), 900); }
        else if (once) { done = true; b.classList.add("bad"); beep(false); [...grid.querySelectorAll(".opt")].forEach((x, k) => { if (opts[k].ok) x.classList.add("ok"); }); setTimeout(() => cb(false), 1300); }
        else { tried = true; b.classList.add("bad"); b.disabled = true; beep(false); if (bilge) bilge.durt(); }
      } }, op.e ? h("span.oe", { "aria-hidden": "true" }, op.e) : null, h("span.ot" + (!op.e && op.t.length <= 3 ? ".big" : ""), op.t));
      grid.append(h("div.optw", b,
        q.so !== 0 && speakable(op.t) ? h("button.ospk", { type: "button", "aria-label": op.t + " seçeneğini dinle", onclick: () => say(op.t) }, "🔊") : null));
    });
    root.replaceChildren(
      h("div.q" + (q.ctx ? ".baglam" : ""),
        duzeyEl(q),
        qeEl(q.e),
        h("h2", q.q),
        h("button.listen", { type: "button", onclick: () => say(readAll(q, opts)) }, "🔊 Dinle"),
        bilge),
      grid);
    say([exprOf(q.e), q.q]);
    warm(readAll(q, opts));
  }

  /* ---------- 1. Bil Bakalım ---------- */
  function playTest(g, o) {
    const qs = soruSec(o.quiz, 6);
    const st = stage(g, o, qs.length);
    let i = 0, score = 0;
    (function next() {
      if (i >= qs.length) return finish(g, o, st.body, score, qs.length);
      askQuestion(st.body, qs[i], ok => { if (ok) score++; st.mark(i, ok, qs[i]); i++; next(); });
    })();
  }

  /* ---------- Anlat Bakalım ----------
     Sözlü ve açık uçlu sorular (yaratma basamağı). Doğru cevap işaretlenmez: soru okunur, önce düşünme sonra anlatma süresi tutulur.
     Öğretmen için yanıtta aranacak ölçütler açılır kutuda durur. Öğrenci anlatınca "Anlattım" der; geçilen soru sayılmaz. */
  const DUSUN = 20, ANLAT = { 1: 45, 2: 60, 3: 75, 4: 90 };
  function playTell(g, o) {
    const qs = soruSec(o.acik, 3), sure = ANLAT[o.grade] || 60;
    const st = stage(g, o, qs.length);
    let i = 0, anlatilan = 0;
    (function next() {
      if (i >= qs.length) return finish(g, o, st.body, anlatilan, qs.length, anlatilan === qs.length ? 3 : anlatilan ? 2 : 1,
        "Anlattığın soru: " + anlatilan + " / " + qs.length, { soz: ui("Tebrikler! Sorularını anlattın."), baslik: anlatilan ? "Anlattın!" : "Bitti" });
      const q = qs[i];
      let evre = 0, bitis = 0, tik = 0;   // evre: 0 bekliyor, 1 düşünme, 2 anlatma, 3 süre doldu
      const ad = h("span.sayac-ad", "Düşünme süresi"), sayi = h("b.sayac-sayi", String(DUSUN)), cubuk = h("i");
      const dugme = h("button.go.sayac-dug", { type: "button", onclick: () => evreye(evre === 1 ? 2 : 1) }, "Süreyi başlat");
      const sayac = h("div.sayac", { role: "timer" }, h("div.sayac-ust", ad, sayi), h("div.sayac-cubuk", { "aria-hidden": "true" }, cubuk), dugme);
      function ciz() {
        const tum = evre === 1 ? DUSUN : sure, kalan = bitis - Date.now();
        sayi.textContent = String(Math.max(0, Math.ceil(kalan / 1000)));
        cubuk.style.width = Math.max(0, Math.min(100, kalan / (tum * 10))) + "%";
        if (kalan <= 0) evreye(evre + 1);
      }
      function evreye(n) {
        clearInterval(tik); evre = n;
        sayac.className = "sayac e" + n;
        if (n === 1) { ad.textContent = "Düşün"; dugme.textContent = "Anlatmaya geç"; bitis = Date.now() + DUSUN * 1000; sayUI("Önce düşün."); }
        else if (n === 2) { ad.textContent = "Anlat"; dugme.textContent = "Süreyi yeniden başlat"; bitis = Date.now() + sure * 1000; beep(true); sayUI("Şimdi anlat."); }
        else { ad.textContent = "Süre doldu"; sayi.textContent = "0"; cubuk.style.width = "0%"; dugme.textContent = "Süreyi yeniden başlat"; beep(true); sayUI("Süre doldu."); return; }
        ciz(); tik = setInterval(ciz, 250); T.push(tik);
      }
      const ileri = ok => { clearInterval(tik); if (ok) anlatilan++; st.mark(i, ok); i++; next(); };
      st.body.replaceChildren(
        h("div.q" + (q.ctx ? ".baglam" : ""), duzeyEl(q), qeEl(q.e), h("h2", q.q), h("button.listen", { type: "button", onclick: () => say(q.q) }, "🔊 Dinle")),
        sayac,
        q.k && q.k.length ? h("details.olcut", h("summary", "Öğretmen için ölçütler (" + q.k.length + ")"), h("ul", q.k.map(t => h("li", t)))) : null,
        h("div.anlat-dug",
          h("button.go.anlat-tamam", { type: "button", onclick: () => ileri(true) }, "Anlattım"),
          h("button.go.alt", { type: "button", onclick: () => ileri(false) }, "Bu soruyu geç")));
      say(q.q);
    })();
  }

  /* ---------- 2. Kutuyu Aç ---------- */
  function playBox(g, o) {
    const qs = pick(o.quiz, Math.min(6, o.quiz.length));
    const st = stage(g, o, qs.length);
    let opened = 0, score = 0;
    const grid = h("div.boxes");
    const panel = h("div.boxpanel", { hidden: "" });
    qs.forEach((q, i) => {
      const b = h("button.box", { type: "button", "aria-label": (i + 1) + ". kutuyu aç", onclick: () => {
        if (b.disabled) return;
        b.disabled = true; grid.hidden = true; panel.hidden = false; lead.hidden = true;
        askQuestion(panel, q, ok => {
          if (ok) score++; st.mark(opened, ok, q); opened++;
          b.classList.add(ok ? "ok" : "bad"); b.textContent = ok ? "★" : "✓";
          panel.hidden = true; grid.hidden = false; lead.hidden = false;
          if (opened >= qs.length) finish(g, o, st.body, score, qs.length);
        });
      } }, String(i + 1));
      grid.append(b);
    });
    const lead = h("p.lead", "Bir kutu seç.");
    st.body.append(lead, grid, panel);
    sayUI("Bir kutu seç.");
  }

  /* ---------- 3. Balon Patlat ---------- */
  function playBalloon(g, o) {
    const qs = pick(use(g, o), 6);
    const st = stage(g, o, qs.length);
    const colors = ["c1", "c2", "c3"];
    let i = 0, score = 0;
    (function next() {
      if (i >= qs.length) return finish(g, o, st.body, score, qs.length);
      const q = qs[i];
      const opts = shuffle(q.o.map((x, k) => Object.assign(norm(x), { ok: k === 0 })));
      let tried = false, done = false;
      asistanKapat(); const bilge = asistanDugme(q);
      const sky = h("div.sky");
      const lanes = shuffle([0, 1, 2]);
      opts.forEach((op, k) => {
        const lane = lanes[k];
        const b = h("button.balloon." + colors[k % 3], { type: "button",
          style: "--lane:" + lane + ";animation-duration:" + (9 + k * 1.7).toFixed(1) + "s;animation-delay:-" + (k * 3.1 + Math.random() * 2).toFixed(1) + "s",
          onclick: () => {
            if (done) return;
            if (op.ok) { done = true; b.classList.add("pop"); beep(true); setTimeout(() => { if (!tried) score++; st.mark(i, !tried, q); i++; next(); }, 700); }
            else { tried = true; b.classList.add("gone"); b.disabled = true; beep(false); if (bilge) bilge.durt(); }
          } }, op.e ? h("span.be", { "aria-hidden": "true" }, op.e) : null, h("span.bt" + (!op.e && op.t.length <= 3 ? ".big" : ""), op.t));
        sky.append(b);
      });
      st.body.replaceChildren(
        h("div.q.slim", qeEl(q.e), h("h2", q.q),
          h("button.listen", { type: "button", onclick: () => say(readAll(q, opts)) }, "🔊 Dinle"), bilge),
        sky);
      requestAnimationFrame(() => sky.style.setProperty("--travel", (sky.clientHeight + 220) + "px"));
      say([exprOf(q.e), q.q]); warm(readAll(q, opts));
    })();
  }

  /* ---------- 4. Eşleştir ---------- */
  function playMatch(g, o) {
    const ps = pickPairs(o.pairs, 5);
    const st = stage(g, o, ps.length);
    let sel = null, done = 0, miss = 0;
    function card(item, id, side) {
      const it = norm(item);
      const b = h("button.mcard", { type: "button", onclick: () => {
        if (b.classList.contains("ok")) return;
        say(it.t);
        if (!sel || sel.side === side) { if (sel) sel.b.classList.remove("sel"); sel = { b, id, side }; b.classList.add("sel"); return; }
        const other = sel; sel = null; other.b.classList.remove("sel");
        if (other.id === id) {
          [b, other.b].forEach(x => { x.classList.add("ok"); x.disabled = true; });
          beep(true); st.mark(done, true); done++;
          if (done >= ps.length) setTimeout(() => finish(g, o, st.body, Math.max(0, ps.length - miss), ps.length, miss === 0 ? 3 : miss <= 2 ? 2 : 1, "Yanlış deneme: " + miss), 800);
        } else {
          miss++; beep(false);
          [b, other.b].forEach(x => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake"), 500); });
        }
      } }, it.e ? h("span.me", { "aria-hidden": "true" }, it.e) : null, h("span.mt", it.t));
      return b;
    }
    const left = h("div.mcol", shuffle(ps.map((p, i) => card(p[0], i, "a"))));
    const right = h("div.mcol", shuffle(ps.map((p, i) => card(p[1], i, "b"))));
    const hint = o.pairHint || "Soldan bir kart, sağdan eşini seç.";
    st.body.append(h("p.lead", hint), h("div.mgrid", left, right));
    if (o.pairHint) say(o.pairHint); else sayUI("Soldan bir kart, sağdan eşini seç.");
    warm(ps.flatMap(p => [norm(p[0]).t, norm(p[1]).t]));
  }

  /* ---------- 5. Hafıza Kartları ---------- */
  function playMemory(g, o) {
    const ps = pickPairs(use(g, o), 6);
    const st = stage(g, o, ps.length);
    let first = null, busy = false, found = 0, moves = 0;
    const cards = shuffle(ps.flatMap((p, i) => [Object.assign(norm(p[0]), { id: i }), Object.assign(norm(p[1]), { id: i })]));
    const grid = h("div.mem");
    cards.forEach(c => {
      const b = h("button.flip", { type: "button", "aria-label": "Kapalı kart", onclick: () => {
        if (busy || b.classList.contains("open")) return;
        b.classList.add("open"); b.setAttribute("aria-label", c.t); say(c.t);
        if (!first) { first = { b, c }; return; }
        moves++;
        const a = first; first = null;
        if (a.c.id === c.id) {
          [a.b, b].forEach(x => x.classList.add("ok")); beep(true); st.mark(found, true); found++;
          if (found >= ps.length) setTimeout(() => finish(g, o, st.body, found, ps.length, moves <= ps.length + 3 ? 3 : moves <= ps.length + 8 ? 2 : 1, moves + " hamlede bitirdin."), 900);
        } else {
          busy = true; beep(false);
          setTimeout(() => { [a.b, b].forEach(x => { x.classList.remove("open"); x.setAttribute("aria-label", "Kapalı kart"); }); busy = false; }, 1200);
        }
      } },
        h("span.front", { "aria-hidden": "true" }, "?"),
        h("span.backface", c.e ? h("span.me", { "aria-hidden": "true" }, c.e) : null, h("span.mt", c.t)));
      grid.append(b);
    });
    const hint = o.pairHint || "İki kart çevir, eş olanları bul.";
    st.body.append(h("p.lead", hint), grid);
    if (o.pairHint) say(o.pairHint); else sayUI("İki kart çevir, eş olanları bul.");
    warm(cards.map(c => c.t));
  }

  /* ---------- 6. Grupla ---------- */
  function playGroup(g, o) {
    const set = pick(o.groups, 1)[0];
    const items = pick(set.i, Math.min(8, set.i.length));
    const st = stage(g, o, items.length);
    let i = 0, score = 0;
    const cardBox = h("div.gcardbox");
    const baskets = h("div.baskets");
    let tried = false, lock = true;
    set.c.forEach((c, k) => {
      const b = h("button.basket.b" + k, { type: "button", onclick: () => {
        if (lock) return;
        if (items[i][2] === k) {
          lock = true; beep(true); b.classList.add("hit");
          if (!tried) score++; st.mark(i, !tried);
          setTimeout(() => { b.classList.remove("hit"); i++; show(); }, 650);
        } else { tried = true; beep(false); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 500); }
      } }, h("span.be", { "aria-hidden": "true" }, c[1]), h("span.bt", c[0]));
      baskets.append(b);
    });
    function show() {
      if (i >= items.length) return finish(g, o, st.body, score, items.length);
      tried = false; lock = false;
      const it = items[i];
      cardBox.replaceChildren(h("button.gcard", { type: "button", "aria-label": it[0] + ". Dinlemek için dokun.", onclick: () => say(it[0]) },
        h("span.me", { "aria-hidden": "true" }, it[1]), h("span.mt", it[0])));
      say(it[0]);
    }
    st.body.append(h("p.lead", set.t), cardBox, baskets);
    // İlk kart, yönerge okunduktan sonra gelir.
    let started = false;
    const go = () => { if (started || !st.body.isConnected) return; started = true; show(); };
    say(set.t).then(() => later(go, 250)); later(go, 6000);
    warm(items.map(x => x[0]));
  }

  /* ---------- 7. Çarkıfelek ---------- */
  function playWheel(g, o) {
    const qs = pick(o.quiz, Math.min(6, o.quiz.length));
    const st = stage(g, o, qs.length);
    const left = qs.map((_, i) => i); let rot = 0, done = 0, score = 0, busy = false;
    const seg = 360 / qs.length;
    const cols = ["#FF5E5B", "#FFC933", "#9BE14B", "#5CC8FF", "#F45DA5", "#FF9A2E"];
    const wheel = h("div.wheel", { style: "background:conic-gradient(" + qs.map((_, i) => cols[i % 6] + " " + i * seg + "deg " + (i + 1) * seg + "deg").join(",") + ")" },
      qs.map((_, i) => h("span.wnum", { style: "transform:rotate(" + (i * seg + seg / 2) + "deg) translateY(-36%)" }, String(i + 1))));
    const btn = h("button.go.big", { type: "button", onclick: spin }, "Çevir");
    const table = h("div.wheelbox", h("div.wpointer", { "aria-hidden": "true" }), wheel, btn);
    const panel = h("div.boxpanel", { hidden: "" });
    st.body.append(table, panel);
    sayUI("Çarkı çevir.");
    function spin() {
      if (busy || !left.length) return; busy = true; btn.disabled = true;
      const k = left.splice(Math.floor(Math.random() * left.length), 1)[0];
      const want = (360 - (k * seg + seg / 2)) % 360;
      rot = rot + 1080 + ((want - (rot % 360) + 360) % 360);
      wheel.style.transform = "rotate(" + rot + "deg)";
      later(() => wheel.children[k].classList.add("pick"), 2650);   // gelen sayı bir an parlar
      later(() => {
        wheel.children[k].classList.remove("pick");
        table.hidden = true; panel.hidden = false;
        askQuestion(panel, qs[k], ok => {
          if (ok) score++; st.mark(done, ok, qs[k]); done++;
          wheel.children[k].classList.add("used");
          panel.hidden = true; table.hidden = false; busy = false; btn.disabled = false;
          if (done >= qs.length) finish(g, o, st.body, score, qs.length);
        });
      }, 3300);
    }
  }

  /* ---------- 8. Doğru mu Yanlış mı ---------- */
  function playTrueFalse(g, o) {
    const pool = use(g, o), qs = pick(pool, Math.min(8, pool.length));
    const st = stage(g, o, qs.length);
    let i = 0, score = 0;
    (function next() {
      if (i >= qs.length) return finish(g, o, st.body, score, qs.length);
      const q = qs[i]; const truth = Math.random() < 0.5;
      const shown = norm(truth ? q.o[0] : q.o[1 + Math.floor(Math.random() * (q.o.length - 1))]);
      let lock = false;
      const card = h("div.claim", shown.e ? h("span.oe", { "aria-hidden": "true" }, shown.e) : null, h("span.ot" + (!shown.e && shown.t.length <= 3 ? ".big" : ""), shown.t));
      const mk = (label, val, cls) => h("button.tf." + cls, { type: "button", onclick: e => {
        if (lock) return; lock = true;
        const ok = val === truth; beep(ok); if (ok) score++; st.mark(i, ok, q);
        e.currentTarget.classList.add(ok ? "hit" : "shake"); card.classList.add(truth ? "ok" : "bad");
        later(() => { i++; next(); }, 1100);
      } }, label);
      st.body.replaceChildren(
        h("div.q" + (q.ctx ? ".baglam" : ""), duzeyEl(q), qeEl(q.e), h("h2", q.q), h("button.listen", { type: "button", onclick: () => say([exprOf(q.e), q.q, shown.t]) }, "🔊 Dinle")),
        h("p.lead", "Bu cevap doğru mu?"), card,
        h("div.tfrow", mk("✔ Doğru", true, "yes"), mk("✘ Yanlış", false, "no")));
      say([exprOf(q.e), q.q, shown.t]);
    })();
  }

  /* ---------- yarışmaların ortak parçaları ----------
     Zirve Yarışması ve Bilgi Yarışması en az 10 soruyla oynanır. Soru havuzu uygunluk.js içindeki UYGUN.havuz ile kurulur:
     çıktının bütün tohumlardaki soruları, eşi tartışmasız çiftlerden türetilen sorular, yetmezse aynı temadan eklenenler. */
  // Havuzdan n soru: önce çıktının kendi soruları, yetmezse aynı temadan eklenenler; sıra her oyunda karışır.
  function yarisSorulari(g, o, n) {
    const hv = UYGUN.havuz(g.id, o.pools, o.grade, o.kardes);
    const kendi = shuffle(hv.qs.filter(q => !q.from)), ek = shuffle(hv.qs.filter(q => q.from));
    return shuffle(kendi.slice(0, n).concat(ek.slice(0, Math.max(0, n - kendi.length))));
  }
  let sonKisi = "aslan";
  try { const k = localStorage.getItem("ko-kisi"); if (KISI.some(x => x.id === k)) sonKisi = k; } catch (e) {}
  function kisiHatirla(k) { sonKisi = k.id; try { localStorage.setItem("ko-kisi", k.id); } catch (e) {} }
  // Karakter seçimi. alinmis: başka takımın seçtiği karakterler (seçilemez).
  function kisiSec(baslik, alinmis, sec) {
    return h("div.kisisec", h("p.lead", baslik),
      h("div.kisiler", KISI.map(k => h("button.kisi" + (alinmis.has(k.id) ? ".alindi" : "") + (k.id === sonKisi && !alinmis.size ? ".son" : ""),
        { type: "button", disabled: alinmis.has(k.id) ? "" : null, onclick: () => { beep(true); sec(k); } }, kisiImg(k.id), h("span", k.ad)))));
  }
  const IKON = {
    yari: '<rect x="2.5" y="4" width="8.5" height="16" rx="3" fill="currentColor"/><rect x="13.5" y="5" width="8" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2.6"/>',
    seyirci: '<rect x="3" y="12" width="4.6" height="8.5" rx="1.6" fill="currentColor"/><rect x="9.7" y="4" width="4.6" height="16.5" rx="1.6" fill="currentColor"/><rect x="16.4" y="9" width="4.6" height="11.5" rx="1.6" fill="currentColor"/>',
    don: '<circle cx="12" cy="13.5" r="7.6" fill="none" stroke="currentColor" stroke-width="2.3"/><path d="M10 10.6v5.8M14 10.6v5.8M9.5 2.6h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    cift: '<path d="M4 8.5l7 7M11 8.5l-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M14.2 9.6c.3-2 4.9-2.4 5.2.2.2 1.9-3.2 3.3-5.3 5.9h5.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  /* Joker düğmeleri. tanim: [{ id, ad, kullan }]; hak: { id: true/false } (oyuncunun kalan jokerleri).
     kullan() false dönerse joker harcanmaz (ör. iki seçenek kalmışken yarı yarıya). Her joker bir kez kullanılır. */
  function jokerBar(tanim, hak) {
    let acik = true;
    const el = h("div.jokerler", { role: "group", "aria-label": "Jokerler" });
    const dug = tanim.map(j => {
      const ik = h("span.jik", { "aria-hidden": "true" });
      if (j.id === "bilge") ik.append(kisiImg("bilge")); else ik.innerHTML = '<svg viewBox="0 0 24 24">' + IKON[j.id] + "</svg>";
      const b = h("button.joker.j-" + j.id + (hak[j.id] ? "" : ".bitti"), { type: "button", disabled: hak[j.id] ? null : "", "aria-label": j.ad + " jokeri", onclick: () => {
        if (!acik || !hak[j.id] || j.kullan() === false) return;
        hak[j.id] = false; b.classList.add("bitti"); b.disabled = true; beep(true);
      } }, ik, h("span.jad", j.ad));
      return b;
    });
    el.append(...dug);
    return { el, kapat() { acik = false; el.classList.add("kapali"); } };
  }
  /* Yarışma sorusu: tek dokunuşla cevaplanır, seçim kısa bir bekleyişten sonra açıklanır.
     ayar: { bekle: seçimle sonuç arasındaki süre (ms), secince: dokunulduğu anda çağrılır (süreyi durdurmak için) }.
     Jokerler için: yari (iki seçenek kalana dek yanlışları eler), ipucu (doğru seçeneği gösterir), oyla (seyirci çubukları). */
  function quizCard(q, onPick, ayar) {
    ayar = ayar || {};
    const opts = shuffle(q.o.map((x, i) => Object.assign(norm(x), { ok: i === 0 })));
    const dogru = opts.findIndex(x => x.ok);
    let done = false;
    // Kısa cevaplar (tek sözcük, sayı, resim) yan yana dizilir; uzun cevaplar alt alta kalır.
    const kisa = opts.every(x => Array.from(x.t).length <= 14);
    const grid = h("div.yopts.n" + opts.length + (kisa ? ".kisa" : ""));
    const btns = opts.map((op, k) => {
      const b = h("button.opt", { type: "button", onclick: () => sec(k) },
        h("b.harf", { "aria-hidden": "true" }, "ABCD"[k] || ""),
        op.e ? h("span.oe", { "aria-hidden": "true" }, op.e) : null,
        h("span.ot" + (!op.e && op.t.length <= 3 ? ".big" : ""), op.t),
        h("i.oy", { "aria-hidden": "true" }));
      grid.append(h("div.optw", b,
        q.so !== 0 && speakable(op.t) ? h("button.ospk", { type: "button", "aria-label": op.t + " seçeneğini dinle", onclick: () => say(op.t) }, "🔊") : null));
      return b;
    });
    const acikOpts = () => opts.filter((_, k) => !btns[k].disabled);
    const metin = () => [q.lead, exprOf(q.e), q.q].concat(q.so === 0 ? [] : acikOpts().map(x => x.t));
    function ac(k) {
      btns.forEach(b => { b.classList.remove("sec"); b.parentNode.classList.remove("ipucu"); });
      if (k >= 0 && k !== dogru) btns[k].classList.add("bad");
      btns[dogru].classList.add("ok");
    }
    function sec(k) {
      if (done || btns[k].disabled) return;
      done = true; grid.classList.add("kilit"); btns[k].classList.add("sec");
      if (ayar.secince) ayar.secince();
      later(() => { ac(k); beep(k === dogru); onPick(k === dogru); }, ayar.bekle || 0);
    }
    // Klavye: A-D ya da 1-4 (akıllı tahta ve bilgisayar için)
    if (onKey) document.removeEventListener("keydown", onKey);
    onKey = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
      const c = String(e.key).toLocaleLowerCase("tr"), n = c.length === 1 ? Math.max("abcd".indexOf(c), "1234".indexOf(c)) : -1;
      if (n >= 0 && n < btns.length) sec(n);
    };
    document.addEventListener("keydown", onKey);
    const el = h("div.ysoru",
      h("div.q", duzeyEl(q), q.lead ? h("p.qlead", q.lead) : null, qeEl(q.e), h("h2", q.q),
        h("button.listen", { type: "button", onclick: () => say(metin()) }, "🔊 Dinle")),
      grid);
    return {
      el,
      bitti: () => done,
      kalan: () => acikOpts().length,
      oku() { warm(metin()); return say([q.lead, exprOf(q.e), q.q]); },
      // Süre doldu: seçim kapanır, doğru cevap gösterilir.
      kapat() { if (done) return; done = true; grid.classList.add("kilit"); ac(-1); },
      yari() {
        const yanlis = shuffle(opts.map((_, k) => k).filter(k => k !== dogru && !btns[k].disabled));
        yanlis.slice(0, Math.max(0, acikOpts().length - 2)).forEach(k => { btns[k].disabled = true; btns[k].parentNode.classList.add("gitti"); });
      },
      ipucu() { btns[dogru].parentNode.classList.add("ipucu"); },
      // Seyirci oyu: en çok oy her zaman doğru cevaptadır; kalan oy açık yanlışlara rastgele dağılır.
      oyla() {
        const acik = opts.map((_, k) => k).filter(k => !btns[k].disabled), yan = acik.filter(k => k !== dogru);
        const pay = {}; let kal = 100 - (yan.length <= 1 ? 68 : 52) - Math.floor(Math.random() * 14);
        pay[dogru] = 100 - kal;
        yan.forEach((k, i) => { const v = i === yan.length - 1 ? kal : Math.floor(kal * (0.35 + Math.random() * 0.3)); pay[k] = v; kal -= v; });
        grid.classList.add("oylu");
        acik.forEach(k => { btns[k].style.setProperty("--oy", pay[k] + "%"); btns[k].querySelector(".oy").textContent = "%" + pay[k]; });
      }
    };
  }

  /* ---------- Zirve Yarışması ----------
     On basamaklı bilgi yarışması. Her doğru cevap karakteri bir basamak yukarı çıkarır. 3. ve 7. basamak kamptır:
     yanlış cevapta son kampa (kamp yoksa dağın eteğine) dönülür ve o soru sıranın sonuna eklenir.
     Üç joker birer kez kullanılır: yarı yarıya, seyirciye sor, Bilge'ye sor. Süre yoktur.
     Oyun zirvede ya da SORU_HAKKI kadar soru sorulunca biter. DAG: basamakların dağ resmindeki yeri (yüzde; 0 dağın eteği). */
  const DAG = [[6, 96.5], [14.1, 88.0], [34.5, 82.2], [60.0, 74.0], [75.6, 64.7], [62.3, 57.6], [42.9, 49.8], [32.2, 42.1], [42.0, 34.7], [52.4, 27.4], [50.0, 15.3]];
  const KAMP = [3, 7], BASAMAK = 10, SORU_HAKKI = 16;
  function playSummit(g, o) {
    hush();
    shell(g, o, null, h("div.stage.kur", kisiSec("Karakterini seç.", new Set(), k => { kisiHatirla(k); basla(k); })));
    window.scrollTo(0, 0);
    sayUI("Karakterini seç.");
    function basla(kisi) {
      hush();
      const kuyruk = yarisSorulari(g, o, SORU_HAKKI);
      const st = stage(g, o, BASAMAK);
      let adim = 0, kamp = 0, sorulan = 0, kart = null;
      const hak = { yari: true, seyirci: true, bilge: true };
      const cls = i => (KAMP.includes(i) ? ".kamp" : "") + (i === BASAMAK ? ".zirve" : "");
      // Geniş ekran: dağ ve tırmanan karakter. Dar ekran: yatay basamak şeridi.
      const figur = kisiImg(kisi.id, false, "figur");
      const rozet = DAG.slice(1).map((p, i) => h("i.rz" + cls(i + 1), { style: "left:" + p[0] + "%;top:" + p[1] + "%" }, String(i + 1)));
      const dag = h("div.dag", { "aria-hidden": "true" }, h("img.dagim", { src: "img/s/dag.webp", alt: "", draggable: "false" }), rozet, figur);
      const serit = h("div.serit", { "aria-hidden": "true" }, Array.from({ length: BASAMAK }, (_, i) => h("i" + cls(i + 1), String(i + 1))), kisiImg(kisi.id, false, "sfigur"));
      const durum = h("p.zdurum", { "aria-live": "polite" });
      const jyer = h("div.jyer"), soru = h("div.zsoru");
      st.body.append(h("div.zsol", h("div.zust", durum, jyer), serit, soru), dag);
      function yerles(sevinc) {
        const p = DAG[adim];
        figur.style.left = p[0] + "%"; figur.style.top = p[1] + "%"; figur.src = kisiSrc(kisi.id, sevinc);
        rozet.forEach((r, i) => { r.classList.toggle("gecti", i < adim); r.classList.toggle("simdi", i + 1 === adim); });
        [...st.dots.children].forEach((d, i) => { d.className = i < adim ? "ok" : ""; });
        serit.style.setProperty("--a", adim);
        [...serit.querySelectorAll("i")].forEach((d, i) => d.classList.toggle("gecti", i < adim));
        durum.replaceChildren(h("b", "Basamak " + adim + " / " + BASAMAK), h("span", "Kalan soru: " + (SORU_HAKKI - sorulan)));
      }
      function bitir() {
        const zirve = adim >= BASAMAK;
        finish(g, o, st.body, adim, BASAMAK, zirve ? 3 : adim >= KAMP[1] ? 2 : 1,
          zirve ? "Zirveye " + sorulan + " soruda ulaştın." : adim + ". basamağa kadar tırmandın.",
          { kisi: kisi.id, baslik: zirve ? "Zirvedesin!" : adim >= KAMP[1] ? "Çok iyi!" : "Oyunu bitirdin!", soz: zirve ? ui("Zirveye ulaştın! Üç yıldız kazandın.") : null });
      }
      function sor() {
        clearAll();
        if (adim >= BASAMAK || sorulan >= SORU_HAKKI || !kuyruk.length) return bitir();
        const q = kuyruk.shift(); sorulan++;
        kart = quizCard(q, ok => cevap(q, ok), { bekle: 700 });
        const jb = jokerBar([
          { id: "yari", ad: "Yarı yarıya", kullan: () => { if (kart.bitti() || kart.kalan() <= 2) return false; kart.yari(); sayUI("Yarı yarıya. İki seçenek kaldı."); } },
          { id: "seyirci", ad: "Seyirciye sor", kullan: () => { if (kart.bitti()) return false; kart.oyla(); sayUI("Seyirciye sordun. En uzun çubuk seyircinin cevabı."); } },
          { id: "bilge", ad: "Bilge'ye sor", kullan: () => { if (kart.bitti()) return false; kart.ipucu(); sayUI("Bilge diyor ki: Bence doğru cevap bu."); } }
        ], hak);
        jyer.replaceChildren(jb.el);
        soru.replaceChildren(kart.el);
        if (q.from) soru.append(h("p.temadan", "Bu soru aynı temadaki " + q.from + " çıktısından."));
        yerles(false);
        kart.oku();
      }
      function cevap(q, ok) {
        olcYaz(q, ok);
        if (ok) {
          adim++; yerles(true);
          figur.classList.add("zipla"); later(() => figur.classList.remove("zipla"), 800);
          if (adim >= BASAMAK) return later(bitir, 1500);
          if (KAMP.includes(adim)) { kamp = adim; return sonra(sayUI("Kampa ulaştın. Yanlış yapsan da buradan devam edersin."), 1600, sor); }
          return later(sor, 1300);
        }
        // Doğru cevap bir süre görünür, sonra karakter kampa iner.
        kuyruk.push(q);
        later(() => {
          const indi = adim > kamp; adim = kamp; yerles(false);
          sonra(sayUI(!indi ? ui("Yanlış oldu. Bir daha dene.") : kamp ? ui("Yanlış oldu. Kampa geri döndün.") : ui("Yanlış oldu. Dağın eteğine geri döndün.")), 1400, sor);
        }, 1500);
      }
      sor();
    }
  }

  /* ---------- Bilgi Yarışması ----------
     Tek ekranda oynanan süreli yarışma: tek başına ya da 2-4 takım sırayla cevaplar; herkesin ayrı cihazı olması gerekmez.
     Doğru cevap 50 puan, hız 50 puana kadar ek kazandırır; art arda doğrular seri puanı getirir (en çok 30).
     Her oyuncunun üç jokeri vardır: yarı yarıya, süreyi durdur, çift puan. Sonunda karakterler kürsüye çıkar.
     KURSU: karakterlerin kürsü resmindeki yeri (yüzde): 1., 2., 3. basamak ve yerdeki 4. sıra. */
  const KURSU = [[43.0, 24.4], [17.2, 43.1], [68.7, 54.8], [94.3, 84.1]];
  let rekor = {};
  try { rekor = JSON.parse(localStorage.getItem("ko-puan") || "{}") || {}; } catch (e) { rekor = {}; }
  function playShow(g, o) {
    hush();
    const SURE = o.grade === 1 ? 25 : 20;
    const havuz = UYGUN.havuz(g.id, o.pools, o.grade, o.kardes).qs.length;
    const herBiri = n => n === 1 ? Math.min(10, havuz) : Math.floor(Math.min(havuz, 12) / n);
    const kur = el => { shell(g, o, null, h("div.stage.kur", el)); window.scrollTo(0, 0); };
    const DIZI = ["aslan", "panda", "tilki", "tavsan"];
    kur(h("div.kacsec", h("p.lead", "Nasıl yarışmak istersin?"),
      h("div.kaclar", [1, 2, 3, 4].map(n => h("button.kac.k" + n, { type: "button", onclick: () => { beep(true); kisiler(n); } },
        h("span.kfig", { "aria-hidden": "true" }, DIZI.slice(0, n).map(id => kisiImg(id))),
        h("b", n === 1 ? "Tek başıma" : n + " takım"),
        h("small", n === 1 ? herBiri(1) + " soru" : "Sırayla, takım başına " + herBiri(n) + " soru"))))));
    sayUI("Nasıl yarışmak istersin?");

    function kisiler(n) {
      const oy = [], alinmis = new Set();
      const SOZ = [ui("Birinci takım, karakterini seç."), ui("İkinci takım, karakterini seç."), ui("Üçüncü takım, karakterini seç."), ui("Dördüncü takım, karakterini seç.")];
      (function sec() {
        if (oy.length >= n) return basla(oy);
        const soz = n === 1 ? ui("Karakterini seç.") : SOZ[oy.length];
        kur(kisiSec(soz, alinmis, k => {
          if (n === 1) kisiHatirla(k);
          alinmis.add(k.id); oy.push({ k, puan: 0, seri: 0, dogru: 0, hak: { yari: true, don: true, cift: true } }); sec();
        }));
        sayUI(soz);
      })();
    }

    function basla(oy) {
      hush();
      const n = oy.length, qs = yarisSorulari(g, o, herBiri(n) * n);
      const st = stage(g, o, qs.length);
      let i = 0, dogruSay = 0;
      const tablo = h("div.ytablo"), sn = h("b", String(SURE)), bar = h("i"), sayac = h("div.ysayac", sn, h("div.timer", bar));
      const jyer = h("div.jyer"), alan = h("div.yalan");
      st.body.append(h("div.yust", tablo, jyer), sayac, alan);
      function tabloCiz(aktif, arti) {
        tablo.replaceChildren(...oy.map((p, k) => h("div.yoyuncu" + (k === aktif ? ".sira" : ""),
          h("span.kafa", kisiImg(p.k.id)), h("span.yad", p.k.ad), h("b.ypuan", String(p.puan)),
          p.seri >= 2 ? h("span.yseri", p.seri + " seri") : null,
          k === aktif && arti ? h("span.yarti", "+" + arti) : null)));
      }
      function sira() {
        clearAll();
        if (i >= qs.length) return kursu();
        const a = i % n, p = oy[a];
        tabloCiz(a); jyer.replaceChildren(); sayac.className = "ysayac"; sn.textContent = String(SURE);
        bar.style.transition = "none"; bar.style.width = "100%"; void bar.offsetWidth; bar.style.transition = "";   // çubuk eski sorudan kayarak dolmasın
        if (n === 1) return soru(a, null);
        // Takım oyununda önce sıranın kimde olduğu gösterilir.
        alan.replaceChildren(h("div.ybant", kisiImg(p.k.id, true), h("p.lead", p.k.sira.replace(/\.$/, ""))));
        sonra(sayUI(p.k.sira), 1500, () => soru(a, null));
      }
      function soru(a) {
        const p = oy[a], q = qs[i];
        let kalan = SURE, dondu = false, cift = false, kapandi = false;
        const ciz = () => { bar.style.width = (kalan / SURE * 100) + "%"; sn.textContent = String(kalan); sayac.classList.toggle("az", kalan <= 5 && !dondu); };
        const kart = quizCard(q, ok => sonuc(ok), { bekle: 500, secince: () => clearInterval(id) });
        const jb = jokerBar([
          { id: "yari", ad: "Yarı yarıya", kullan: () => { if (kart.bitti() || kart.kalan() <= 2) return false; kart.yari(); sayUI("Yarı yarıya. İki seçenek kaldı."); } },
          { id: "don", ad: "Süreyi durdur", kullan: () => { if (kart.bitti()) return false; dondu = true; sayac.classList.add("dondu"); sayac.classList.remove("az"); sayUI("Süre durdu. Rahatça düşün."); } },
          { id: "cift", ad: "Çift puan", kullan: () => { if (kart.bitti()) return false; cift = true; sayac.classList.add("cift"); sayUI("Çift puan! Bu soru iki kat puan kazandırır."); } }
        ], p.hak);
        jyer.replaceChildren(jb.el);
        alan.replaceChildren(kart.el);
        if (q.from) alan.append(h("p.temadan", "Bu soru aynı temadaki " + q.from + " çıktısından."));
        ciz(); kart.oku();
        const id = setInterval(() => {
          if (dondu || kart.bitti()) return;
          kalan--; ciz();
          if (kalan <= 0) { clearInterval(id); kart.kapat(); beep(false); sayUI("Süre doldu."); sonuc(false); }
        }, 1000); T.push(id);
        function sonuc(ok) {
          if (kapandi) return; kapandi = true;
          jb.kapat();
          let arti = 0;
          if (ok) {
            p.dogru++; dogruSay++; p.seri++;
            arti = (50 + Math.round(50 * kalan / SURE / 5) * 5 + Math.min(30, 10 * (p.seri - 1))) * (cift ? 2 : 1);
            p.puan += arti;
            if (p.seri === 3) sayUI("Seri yaptın!");
          } else p.seri = 0;
          st.mark(i, ok, q); tabloCiz(a, arti);
          i++; later(sira, ok ? 1700 : 2600);
        }
      }
      function kursu() {
        const sirali = oy.slice().sort((x, y) => y.puan - x.puan || y.dogru - x.dogru);
        const berabere = n > 1 && sirali[0].puan === sirali[1].puan;
        const el = h("div.kursu", { "aria-hidden": "true" }, h("img.kursuim", { src: "img/s/kursu.webp", alt: "", draggable: "false" }),
          sirali.map((p, yer) => h("div.kf.y" + (yer + 1), { style: "left:" + KURSU[yer][0] + "%;top:" + KURSU[yer][1] + "%" },
            h("b.kpuan", String(p.puan)), kisiImg(p.k.id, yer === 0 || (berabere && p.puan === sirali[0].puan)))));
        let satir, baslik = null, soz = null;
        if (n === 1) {
          const p = oy[0], eski = rekor[o.key] || 0;
          if (p.puan > eski) { rekor[o.key] = p.puan; try { localStorage.setItem("ko-puan", JSON.stringify(rekor)); } catch (e) {} }
          satir = p.puan + " puan, " + dogruSay + " / " + qs.length + " doğru" + (p.puan > eski && eski ? ". Yeni rekor!" : eski ? ". En iyi puanın: " + Math.max(eski, p.puan) : "");
        } else {
          baslik = berabere ? "Berabere!" : "Birinci: " + sirali[0].k.ad;
          satir = sirali.map(p => p.k.ad + " " + p.puan).join(", ");
          soz = berabere ? ui("Yarışma bitti. Birincilik paylaşıldı.") : [ui("Yarışma bitti."), sirali[0].k.bir];
        }
        finish(g, o, st.body, dogruSay, qs.length, null, satir, { ust: el, cls: "kursulu", baslik, soz, takim: n > 1 });
      }
      sira();
    }
  }

  /* ---------- 10. Eşini Bul ---------- */
  function playFind(g, o) {
    const ps = pickPairs(o.pairs, 6);
    const st = stage(g, o, ps.length);
    const order = shuffle(ps.map((_, i) => i)); let n = 0, score = 0, tried = false, lock = false;
    const prompt = h("div.findprompt");
    const grid = h("div.findgrid", shuffle(ps.map((p, i) => { const it = norm(p[1]);
      const b = h("button.mcard.tile", { type: "button", onclick: () => {
        if (lock || b.classList.contains("ok")) return;
        if (i === order[n]) { lock = true; b.classList.add("ok"); b.disabled = true; beep(true); if (!tried) score++; st.mark(n, !tried); n++; later(show, 700); }
        else { tried = true; beep(false); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 500); }
      } }, it.e ? h("span.me", { "aria-hidden": "true" }, it.e) : null, h("span.mt", it.t));
      return b; })));
    function show() {
      if (n >= ps.length) return finish(g, o, st.body, score, ps.length);
      tried = false; lock = false; const it = norm(ps[order[n]][0]);
      prompt.replaceChildren(h("button.gcard", { type: "button", "aria-label": it.t + ". Dinlemek için dokun.", onclick: () => say(it.t) }, it.e ? h("span.me", { "aria-hidden": "true" }, it.e) : null, h("span.mt", it.t)));
      say(it.t);
    }
    st.body.append(h("p.lead", o.pairHint || "Üstteki kartın eşine dokun."), prompt, grid);
    warm(ps.map(p => norm(p[0]).t));
    show();
  }

  /* ---------- 11. Bilgi Kartları ---------- */
  function playCards(g, o) {
    const ps = pick(o.pairs, Math.min(6, o.pairs.length));
    const st = stage(g, o, ps.length);
    let i = 0, known = 0;
    (function next() {
      if (i >= ps.length) return finish(g, o, st.body, known, ps.length, known >= ps.length - 1 ? 3 : known >= ps.length / 2 ? 2 : 1, known + " / " + ps.length + " kartı bildin.");
      const a = norm(ps[i][0]), b = norm(ps[i][1]); let flipped = false;
      const face = h("div.cardface");
      const fill = it => face.replaceChildren(...[it.e ? h("span.me", { "aria-hidden": "true" }, it.e) : null, h("span.mt", it.t)].filter(Boolean));
      fill(a);
      const row = h("div.tfrow", { hidden: "" },
        h("button.tf.yes", { type: "button", onclick: () => { known++; st.mark(i, true); beep(true); i++; next(); } }, "Bildim"),
        h("button.tf.no", { type: "button", onclick: () => { st.mark(i, false); i++; next(); } }, "Bilemedim"));
      const card = h("button.bigcard", { type: "button", onclick: () => { flipped = !flipped; card.classList.toggle("back", flipped); fill(flipped ? b : a); say((flipped ? b : a).t); row.hidden = false; } }, face, h("span.fliphint", "Çevirmek için dokun"));
      st.body.replaceChildren(h("p.lead", o.pairHint || "Eşini düşün, sonra kartı çevir."), card, row);
      say(a.t); warm([b.t]);
    })();
  }

  /* ---------- 12. Köstebek Vur ---------- */
  function playMole(g, o) {
    const set = pick(use(g, o), 1)[0];
    // Hedef kategori olumsuz adlı (… değil, Yok, Olmaz) olmasın: "Yalnızca 'Yok' olanlara dokun" kafa karıştırır.
    const negc = c => /değil|^yok$|olmaz|olmayan|aykırı/i.test(c[0]);
    const cand = [0, 1].filter(k => !negc(set.c[k]));
    const target = cand.length === 1 ? cand[0] : Math.floor(Math.random() * 2);
    const st = stage(g, o, 8);
    const holes = []; const field = h("div.field");
    for (let k = 0; k < 6; k++) { const hole = h("div.hole", h("span.dirt")); holes.push(hole); field.append(hole); }
    // Kategori adı tek başına anlamsız kalabilir ("Var", "Olur"): yönerge grubun sorusuyla birlikte verilir.
    const lead = "Yalnızca \"" + set.c[target][0] + "\" olanlara dokun.";
    st.body.append(h("p.lead", h("span.lq", set.t), " ", set.c[target][1] + " " + lead), field);
    say([set.t, lead]);
    const TOTAL = 14; let shown = 0, targets = 0, hits = 0, wrong = 0, marks = 0;
    const good = shuffle(set.i.filter(x => x[2] === target)), bad = shuffle(set.i.filter(x => x[2] !== target));
    function pop() {
      if (shown >= TOTAL) return later(() => finish(g, o, st.body, Math.max(0, hits - wrong), Math.max(1, targets), null, "Doğru: " + hits + ", yanlış: " + wrong), 2600);
      const free = holes.filter(x => !x.querySelector(".mole")); if (!free.length) return later(pop, 400);
      const hole = free[Math.floor(Math.random() * free.length)];
      const isGood = Math.random() < 0.6; const it = isGood ? good[shown % good.length] : bad[shown % bad.length];
      shown++; if (isGood) targets++;
      const m = h("button.mole", { type: "button", onclick: () => {
        if (m.disabled) return; m.disabled = true;
        if (isGood) { hits++; beep(true); m.classList.add("hit"); if (marks < 8) st.mark(marks++, true); }
        else { wrong++; beep(false); m.classList.add("miss"); if (marks < 8) st.mark(marks++, false); }
        later(() => m.remove(), 450);
      } }, it[1] ? h("span.me", { "aria-hidden": "true" }, it[1]) : null,
        // Satırlı resim (ör. beşli sıralar hâlinde yıldızlar) satır düzenini korur, köstebeğe sığacak boyutta gösterilir.
        h("span.mt" + (/\n/.test(it[0]) && !/[\p{L}\p{N}]/u.test(it[0]) ? ".pics" : ""), it[0]));
      hole.append(m);
      later(() => m.remove(), 3200);
      later(pop, 1500);
    }
    later(pop, 1800);
  }

  /* ---------- 13. Sırala ---------- */
  function playOrder(g, o) {
    const rounds = pick(o.orders, Math.min(3, o.orders.length));
    const st = stage(g, o, rounds.length);
    let r = 0, score = 0;
    (function next() {
      if (r >= rounds.length) return finish(g, o, st.body, score, rounds.length);
      const set = rounds[r]; let n = 0, miss = 0;
      const slots = h("div.slots", set.i.map((_, k) => h("div.slot", h("span.slotnum", String(k + 1)))));
      const pool = h("div.pool", shuffle(set.i.map((x, k) => { const it = norm(x);
        const b = h("button.mcard.tile", { type: "button", onclick: () => {
          if (b.disabled) return;
          if (k === n) { b.disabled = true; b.classList.add("ok"); beep(true); say(it.t);
            slots.children[n].append(h("div.placed", it.e ? h("span.me", { "aria-hidden": "true" }, it.e) : null, h("span.mt", it.t))); slots.children[n].classList.add("full"); n++;
            if (n >= set.i.length) { if (!miss) score++; st.mark(r, !miss); r++; later(next, 1300); } }
          else { miss++; beep(false); b.classList.add("shake"); setTimeout(() => b.classList.remove("shake"), 500); }
        } }, it.e ? h("span.me", { "aria-hidden": "true" }, it.e) : null, h("span.mt", it.t));
        return b; })));
      st.body.replaceChildren(h("p.lead", set.t), slots, pool);
      say(set.t); warm(set.i.map(x => norm(x).t));
    })();
  }

  /* ---------- 14. Labirent ---------- */
  function playMaze(g, o) {
    const MAP = ["A..#..B", ".#...#.", "...S...", ".#...#.", "G..C..."], W = 7, H = 5;
    const okq = use(g, o), three = okq.filter(q => q.o.every(x => norm(x).t.length <= 12));
    const qs = pick(three.length >= 4 ? three : okq, Math.min(5, okq.length));
    const st = stage(g, o, qs.length);
    const at = ch => { for (let y = 0; y < H; y++) { const x = MAP[y].indexOf(ch); if (x >= 0) return [x, y]; } };
    const wall = (x, y) => x < 0 || y < 0 || x >= W || y >= H || MAP[y][x] === "#";
    const START = at("S"), SPOTS = [at("A"), at("B"), at("C")];
    let i = 0, score = 0, tried = false, lock = false, px, py, gx, gy, walk = 0, answers = [];
    const qbar = h("div.q.slim"), maze = h("div.maze"), keyRow = h("div.mzkey", { hidden: "" });
    const cells = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = h("button.mz" + (MAP[y][x] === "#" ? ".wall" : ""), { type: "button", "aria-label": "Buraya yürü", onclick: () => goTo(x, y) }); cells.push(c); maze.append(c); }
    const pl = h("div.mzp"); pl.innerHTML = MASCOT; const gh = h("div.mzg", { "aria-hidden": "true" }, "👻");
    maze.append(pl, gh);
    const place = () => { pl.style.left = px * 100 / W + "%"; pl.style.top = py * 100 / H + "%"; gh.style.left = gx * 100 / W + "%"; gh.style.top = gy * 100 / H + "%"; };
    function path(tx, ty) {
      const prev = {}, key = (x, y) => x + "," + y, queue = [[px, py]]; prev[key(px, py)] = null;
      while (queue.length) { const [x, y] = queue.shift(); if (x === tx && y === ty) break;
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const nx = x + dx, ny = y + dy; if (!wall(nx, ny) && !(key(nx, ny) in prev)) { prev[key(nx, ny)] = [x, y]; queue.push([nx, ny]); } }); }
      if (!(key(tx, ty) in prev)) return [];
      const out = []; let cur = [tx, ty]; while (cur && !(cur[0] === px && cur[1] === py)) { out.unshift(cur); cur = prev[key(cur[0], cur[1])]; } return out;
    }
    function caught() { if (px === gx && py === gy && !lock) { walk++; beep(false); px = START[0]; py = START[1]; place(); return true; } return false; }
    function arrive() {
      if (caught()) return true;
      const a = answers.find(z => z.x === px && z.y === py && !z.gone); if (!a) return false;
      walk++;
      if (a.ok) { lock = true; beep(true); a.cell.classList.add("ok"); if (a.chip) a.chip.classList.add("ok"); if (!tried) score++; st.mark(i, !tried, qs[i]); i++; later(ask, 900); }
      else { tried = true; beep(false); a.gone = true; a.cell.classList.add("gone"); if (a.chip) { a.chip.classList.add("gone"); a.chip.disabled = true; } px = START[0]; py = START[1]; later(place, 250); }
      return true;
    }
    function goTo(tx, ty) {
      if (lock || wall(tx, ty)) return;
      const steps = path(tx, ty), id = ++walk;
      (function step() { if (id !== walk || lock || !steps.length) return; const [x, y] = steps.shift(); px = x; py = y; place(); if (!arrive()) later(step, 210); })();
    }
    function ask() {
      if (i >= qs.length) return finish(g, o, st.body, score, qs.length);
      const q = qs[i]; tried = false; lock = false; walk++;
      px = START[0]; py = START[1]; [gx, gy] = at("G");
      cells.forEach(c => { c.classList.remove("ans", "ok", "gone"); c.replaceChildren(); });
      const opts = shuffle(q.o.map((x, k) => Object.assign(norm(x), { ok: k === 0 })));
      // Uzun cevaplar küçük hücreye sığmaz: hücrede harf (ve varsa resim), labirentin altında harfli cevap düğmeleri.
      const put = long => {
        keyRow.replaceChildren(); keyRow.hidden = !long;
        answers = opts.map((op, k) => { const [x, y] = SPOTS[k]; const cell = cells[y * W + x]; cell.classList.add("ans"); cell.replaceChildren();
          const L = "ABC"[k];
          cell.append(...(long
            ? [op.e ? h("span.me", { "aria-hidden": "true" }, op.e) : null, h("span.mzl", L)]
            : [op.e ? h("span.me", { "aria-hidden": "true" }, op.e) : null, h("span.mt" + (!op.e && op.t.length <= 3 ? ".big" : ""), op.t)]).filter(Boolean));
          const chip = long ? h("button.mzk", { type: "button", "aria-label": L + ": " + op.t, onclick: () => goTo(x, y) }, h("b", L), op.e ? h("span.me", { "aria-hidden": "true" }, op.e) : null, h("span.mt", op.t)) : null;
          if (chip) keyRow.append(chip);
          return { x, y, ok: op.ok, cell, chip, gone: false }; });
      };
      put(opts.some(op => op.t.length > 6));
      // Ekran dar olduğu için kısa cevap da hücreye sığmadıysa harfli düzene geç.
      if (keyRow.hidden && answers.some(a => a.cell.scrollHeight > a.cell.clientHeight + 2 || a.cell.scrollWidth > a.cell.clientWidth + 2 ||
          [...a.cell.children].some(c => c.scrollHeight > c.clientHeight + 2 || c.scrollWidth > c.clientWidth + 2))) put(true);
      qbar.replaceChildren(...[qeEl(q.e), h("h2", q.q), h("button.listen", { type: "button", onclick: () => say(readAll(q, opts)) }, "🔊 Dinle")].filter(Boolean));
      place(); say([exprOf(q.e), q.q]); warm(readAll(q, opts));
    }
    st.body.append(qbar, maze, keyRow, h("p.hint", "Gitmek istediğin kareye dokun."));
    const gid = setInterval(() => {
      if (lock) return;
      const moves = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [gx + dx, gy + dy]).filter(([x, y]) => !wall(x, y) && !answers.some(a => a.x === x && a.y === y));
      if (moves.length) { [gx, gy] = moves[Math.floor(Math.random() * moves.length)]; place(); caught(); }
    }, 950); T.push(gid);
    onKey = e => { const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (d) { e.preventDefault(); goTo(px + d[0], py + d[1]); } };
    document.addEventListener("keydown", onKey);
    ask();
  }

  /* ---------- 15. Uçan Meyve ---------- */
  function playFruit(g, o) {
    const qs = pick(use(g, o), 6);
    const st = stage(g, o, qs.length);
    const FR = ["🍎", "🍊", "🍐"]; let i = 0, score = 0;
    (function next() {
      if (i >= qs.length) return finish(g, o, st.body, score, qs.length);
      const q = qs[i]; const opts = shuffle(q.o.map((x, k) => Object.assign(norm(x), { ok: k === 0 })));
      let tried = false, done = false; const air = h("div.air"); const lanes = shuffle([0, 1, 2]);
      asistanKapat(); const bilge = asistanDugme(q);
      opts.forEach((op, k) => {
        const b = h("button.fruit", { type: "button",
          style: "--lane:" + lanes[k] + ";animation-duration:" + (10 + k * 2.2).toFixed(1) + "s;animation-delay:-" + (k * 3.4 + Math.random() * 2).toFixed(1) + "s",
          onclick: () => {
            if (done) return;
            if (op.ok) { done = true; b.classList.add("pop"); beep(true); setTimeout(() => { if (!tried) score++; st.mark(i, !tried, q); i++; next(); }, 700); }
            else { tried = true; b.classList.add("gone"); b.disabled = true; beep(false); if (bilge) bilge.durt(); }
          } }, h("span.fr", { "aria-hidden": "true" }, FR[k % 3]),
          h("span.plate", op.e ? h("span.be", { "aria-hidden": "true" }, op.e) : null, h("span.bt" + (!op.e && op.t.length <= 3 ? ".big" : ""), op.t)));
        air.append(b);
      });
      st.body.replaceChildren(
        h("div.q.slim", qeEl(q.e), h("h2", q.q), h("button.listen", { type: "button", onclick: () => say(readAll(q, opts)) }, "🔊 Dinle"), bilge), air);
      requestAnimationFrame(() => air.style.setProperty("--travel", (air.clientWidth + 260) + "px"));
      say([exprOf(q.e), q.q]); warm(readAll(q, opts));
    })();
  }

  /* Açılış. Claude'da sayfanın yeni sürümü yayımlanınca açık sayfa yeniden yüklenir; o sırada seçili olan sınıf, ders, tema ve
     öğrenme çıktısı geri konur (adres boşsa). Başka yerde (GitHub Pages) yalnızca adresteki seçim okunur. */
  const hot = window.claude && window.claude.hot;
  let basladi = false;
  // Sınıf modunun ekranları için: ana sayfaya dönüş ve gönderilen bölümü açma.
  function evim(odak) { sel.area = null; sel.key = null; sel.q = ""; sel.duz = ""; cur = null; if (!odak) { sel.grade = null; sel.course = null; } showHome(odak); }
  function gorevAc(x, duz, oyun) {
    sel.grade = x.grade; sel.course = x.course; sel.area = x.area; sel.key = x.key; sel.q = ""; sel.duz = duz || ""; cur = null;
    const o = outcomeObj(x), g = oyun ? fits(o).find(y => y.id === oyun) : null;
    if (g) { writeHash(); launch(g, o); } else showHome("games");
  }
  if (typeof SINIF !== "undefined" && SINIF.ACIK && typeof SINIF_EKRAN === "function") SE = SINIF_EKRAN({ h, simge, app, kisiImg, topbar, hush, later, beep, sayUI, starStr, duzAd, fits, status, playable, choose, evim, gorevAc,
    BANK, COURSES, OUTS, GAMES, KISI, KURSU });
  function start(d) {
    if (basladi) return; basladi = true;
    const yol = (location.hash || "").replace(/^#\/?/, "").split("/").filter(Boolean).map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } });
    if (SE && SE.YOL.includes(yol[0])) return SE.ac(yol);
    let ilkGiris = false;
    try { ilkGiris = !localStorage.getItem("ko-tanitim"); } catch (e) {}
    if ((yol[0] === "tanitim" || (ilkGiris && !yol.length && !(d && Array.isArray(d.sel) && d.sel.length)))) return showIntro();
    readHash();
    if (!sel.grade && d && Array.isArray(d.sel)) readHash(d.sel.map(String));
    showHome(sel.key ? "games" : sel.course ? "iz" : undefined);
  }
  try { if (hot && hot.snapshot) hot.snapshot(() => ({ sel: sel.grade ? [sel.grade, sel.course, sel.area, sel.key].filter(x => x !== null && x !== "") : [] })); } catch (e) {}
  if (hot && hot.ready) { try { hot.ready(start); } catch (e) { start({}); } setTimeout(() => start({}), 1500); }
  else start((hot && hot.data) || {});
})();
