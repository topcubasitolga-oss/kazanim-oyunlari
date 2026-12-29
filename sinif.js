/* Sınıf modu: veri ve hesaplar. Ekranlar sinif-ekran.js içindedir; bu dosya sayfaya dokunmaz, Node'da da çalışır (tools/sinif_testi.js).

   Şimdilik deneme modundadır (adreste ?deneme) ve kayıtlar yalnızca bu cihazda durur (localStorage "ko-sinif").
   Sunucuya geçildiğinde aynı kayıt biçimi tablolara taşınır (kaynak/sinif/tablolar.sql); buradaki depo o zaman cihazın
   önbelleği olur: ekran hep buradan okur, yazılanlar sıraya girip sunucuya gönderilir.

   Kayıt biçimi
   kurum    { id, ad, kod, t }                                        okul ya da kurum; müdür bütün sınıflarını görür
   sinif    { id, ad, duzey (1-4), kod, kurum, ogretmen, kilit, siralama, t }
            kilit: öğrenciler yalnızca gönderilen bölümleri görür;  siralama: öğrenciler sınıf sıralamasını görür (yazılmamışsa açık)
   ogrenci  { id, sinif, ad, kisi }                                   ad öğretmenin yazdığıdır; başka kişisel veri tutulmaz
   gorev    { id, sinif, key, ders, tur, oyun, ogr, bitis, acik, t, kt }
            gönderilen bölüm (ödev): çıktı, soru türü ("" hepsi), şablon ("" öğrenci seçer);
            ogr: yalnızca bu öğrencilere (yoksa bütün sınıfa);  bitis: son gün (o günün sonu; yoksa süresiz)
   sonuc    { id, ogr, sinif, key, ders, oyun, tur, d, n, y, olc, kume, bag, gorev, t }
            d / n: ilk denemede doğru / soru;  y: yıldız;  olc: 1 doğruluk ölçer, 0 yalnızca etkinlik (hafıza, bilgi kartı, sözlü)
            kume: { 1: [d, n], 2: [d, n], 3: [d, n] } düzey kümeleri;  bag: [d, n] bağlam soruları

   Durum (öğrenci ile çıktının kesişimi): o çıktıda doğruluk ölçen son üç oyunun toplamına bakılır.
   beşten az cevap "az" (veri az), yüzde 80 ve üstü "iyi", yüzde 50-79 "orta" (gelişiyor), altı "zayif" (destek gerekli).
   Puan, rozet ve sıralama sonuçlardan hesaplanır, ayrıca saklanmaz: iki cihazın kaydı birleşince çelişki çıkmaz.
   Puan: ilk denemede doğru her cevap 10, her yıldız 5, gönderilen bir bölümün ilk bitirilişi 20. Sıralama puana göredir:
   çok oynayan ve yeniden deneyen de yükselir; haftalık sıralama her pazartesi sıfırdan başlar. */
const SINIF = (function () {
  "use strict";
  const ANAHTAR = "ko-sinif", OTURUM = "ko-ogr";
  const IYI = 0.8, ORTA = 0.5, EKSIK = 0.6, AZ = 5, SON = 3, GUN = 864e5, EN_COK = 50;
  const KISILER = ["tavus", "aslan", "panda", "kurbaga", "fil", "penguen", "tilki", "tavsan", "baykus"];
  // Sınıf kodu: üç ünsüz harf, üç rakam (ör. KTR 482). Ünlü yok: kod bir sözcüğe benzemez; 0, 1, I, O yok: karışmaz.
  const HARF = "BCDFGHKLMNPRSTVYZ", RAKAM = "23456789", YASAK = ["PKK", "YPG", "KKK", "DHK", "SKM", "SKT", "SKS"];

  // tanim: kazanınca söylenen; nasil: kazanılmadan önce gösterilen yol
  const ROZET = [
    { id: "ilk", ad: "İlk Oyun", tanim: "İlk oyununu bitirdin.", nasil: "İlk oyununu bitir." },
    { id: "yildiz", ad: "Üç Yıldız", tanim: "Bir oyunu üç yıldızla bitirdin.", nasil: "Bir oyunu üç yıldızla bitir." },
    { id: "isabet", ad: "Tam İsabet", tanim: "Bir oyunda bütün soruları ilk denemede bildin.", nasil: "Bir oyunda bütün soruları ilk denemede bil." },
    { id: "gorev", ad: "Görev Tamam", tanim: "Öğretmeninin gönderdiği bir bölümü bitirdin.", nasil: "Öğretmeninin gönderdiği bir bölümü bitir." },
    { id: "azim", ad: "Azimli", tanim: "Aynı bölümü yeniden oynadın ve sonucunu yükselttin.", nasil: "Aynı bölümü yeniden oyna, sonucunu yükselt." },
    { id: "duzenli", ad: "Düzenli", tanim: "Üç ayrı günde oyun oynadın.", nasil: "Üç ayrı günde oyun oyna." },
    { id: "caliskan", ad: "Çalışkan", tanim: "On oyun bitirdin.", nasil: "On oyun bitir." },
    { id: "gezgin", ad: "Ders Gezgini", tanim: "Üç ayrı derste oyun bitirdin.", nasil: "Üç ayrı derste oyun bitir." },
    { id: "zirve", ad: "Zirve", tanim: "Zirve Yarışması'nda zirveye çıktın.", nasil: "Zirve Yarışması'nda zirveye çık." },
    { id: "soz", ad: "Söz Ustası", tanim: "Anlat Bakalım'da bütün soruları anlattın.", nasil: "Anlat Bakalım'da bütün soruları anlat." },
    { id: "dusunur", ad: "Derin Düşünür", tanim: "Üst düzey düşünme sorularından beşini ilk denemede bildin.", nasil: "Üst düzey düşünme sorularından beşini ilk denemede bil." },
    { id: "okur", ad: "Dikkatli Okur", tanim: "Bağlam temelli sorulardan altısını ilk denemede bildin.", nasil: "Bağlam temelli sorulardan altısını ilk denemede bil." }
  ];

  /* ---------- depo ---------- */
  let depo = null;
  try { depo = typeof localStorage !== "undefined" ? localStorage : null; if (depo) depo.getItem(ANAHTAR); } catch (e) { depo = null; }
  const bos = () => ({ v: 1, kurum: [], sinif: [], ogrenci: [], gorev: [], sonuc: [] });
  let V = bos(), ot = null, saat = () => Date.now(), sira = 0;
  function oku() {
    V = bos(); ot = null;
    try {
      const j = JSON.parse((depo && depo.getItem(ANAHTAR)) || "null");
      if (j && j.v === 1) Object.keys(V).forEach(k => { if (k !== "v" && Array.isArray(j[k])) V[k] = j[k]; });
    } catch (e) { V = bos(); }
    try { ot = JSON.parse((depo && depo.getItem(OTURUM)) || "null"); } catch (e) { ot = null; }
  }
  function yaz() { try { if (depo) depo.setItem(ANAHTAR, JSON.stringify(V)); } catch (e) { /* yer yoksa kayıt bu oturumda bellekte kalır */ } }
  const kimlik = () => saat().toString(36) + (sira++).toString(36) + Math.random().toString(36).slice(2, 6);
  const bul = (liste, id) => V[liste].find(x => x.id === id) || null;
  const duzAd = s => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, 28);
  const kucuk = s => String(s).toLocaleLowerCase("tr");
  const kodDuz = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  const kodYaz = k => k ? k.slice(0, 3) + " " + k.slice(3) : "";
  function kodUret() {
    const r = n => Math.floor(Math.random() * n);
    for (;;) {
      let h = "", k = "";
      for (let i = 0; i < 3; i++) h += HARF[r(HARF.length)];
      for (let i = 0; i < 3; i++) k += RAKAM[r(RAKAM.length)];
      if (!YASAK.includes(h) && !V.sinif.some(s => s.kod === h + k) && !V.kurum.some(s => s.kod === h + k)) return h + k;
    }
  }
  const pad = n => (n < 10 ? "0" : "") + n;
  const gunAd = t => { const x = new Date(t); return x.getFullYear() + "-" + pad(x.getMonth() + 1) + "-" + pad(x.getDate()); };

  /* ---------- kurum, sınıf, öğrenci ---------- */
  function kurumAc(a, ek) {
    const k = Object.assign({ id: kimlik(), ad: duzAd(a) || "Okulum", kod: kodUret(), t: saat() }, ek);
    V.kurum.push(k); yaz(); return k;
  }
  function kurumSil(id) {
    V.kurum = V.kurum.filter(k => k.id !== id);
    V.sinif.forEach(s => { if (s.kurum === id) s.kurum = null; });
    yaz();
  }
  function sinifAc(x) {
    x = x || {};
    const s = { id: kimlik(), ad: duzAd(x.ad) || "Sınıfım", duzey: Math.min(4, Math.max(1, Math.round(+x.duzey) || 1)), kod: kodUret(),
      kurum: x.kurum || null, ogretmen: duzAd(x.ogretmen), kilit: false, t: saat() };
    if (x.ornek) s.ornek = x.ornek;
    V.sinif.push(s); yaz(); return s;
  }
  function sinifGuncelle(id, x) {
    const s = bul("sinif", id);
    if (!s) return null;
    if (x.ad != null) s.ad = duzAd(x.ad) || s.ad;
    if (x.ogretmen != null) s.ogretmen = duzAd(x.ogretmen);
    if (x.duzey != null) s.duzey = Math.min(4, Math.max(1, Math.round(+x.duzey) || s.duzey));
    if (x.kilit != null) s.kilit = !!x.kilit;
    if (x.siralama != null) s.siralama = !!x.siralama;
    if ("kurum" in x) s.kurum = x.kurum && bul("kurum", x.kurum) ? x.kurum : null;
    yaz(); return s;
  }
  function sinifSil(id) {
    ["ogrenci", "gorev", "sonuc"].forEach(l => { V[l] = V[l].filter(x => x.sinif !== id); });
    V.sinif = V.sinif.filter(s => s.id !== id);
    yaz();
  }
  // adlar: tek ad ya da dizi. Aynı ad sınıfta ikinci kez yazılmışsa atlanır (çocuk listede kendini ayırt edemez).
  function ogrenciEkle(sinifId, adlar) {
    const out = { eklenen: [], atlanan: [] };
    if (!bul("sinif", sinifId)) return out;
    const var_ = new Set(V.ogrenci.filter(o => o.sinif === sinifId).map(o => kucuk(o.ad)));
    [].concat(adlar).map(duzAd).filter(Boolean).forEach(a => {
      const say = V.ogrenci.filter(o => o.sinif === sinifId).length;
      if (var_.has(kucuk(a)) || say >= EN_COK) { out.atlanan.push(a); return; }
      const o = { id: kimlik(), sinif: sinifId, ad: a, kisi: KISILER[say % KISILER.length] };
      V.ogrenci.push(o); var_.add(kucuk(a)); out.eklenen.push(o);
    });
    yaz(); return out;
  }
  function ogrenciGuncelle(id, x) {
    const o = bul("ogrenci", id);
    if (!o) return null;
    if (x.ad != null && duzAd(x.ad)) o.ad = duzAd(x.ad);
    if (x.kisi && KISILER.includes(x.kisi)) o.kisi = x.kisi;
    yaz(); return o;
  }
  function ogrenciSil(id) {
    V.ogrenci = V.ogrenci.filter(o => o.id !== id);
    V.sonuc = V.sonuc.filter(r => r.ogr !== id);
    V.gorev.forEach(g => { if (g.ogr) g.ogr = g.ogr.filter(o => o !== id); });
    V.gorev = V.gorev.filter(g => !g.ogr || g.ogr.length);
    yaz();
  }

  /* ---------- gönderilen bölümler ---------- */
  function gorevGonder(sinifId, x) {
    if (!bul("sinif", sinifId) || !x || !x.key) return null;
    const tur = x.tur || "", oyun = x.oyun || "";
    const kime = [].concat(x.ogr || []).filter(o => { const z = bul("ogrenci", o); return z && z.sinif === sinifId; }).sort(), ogr = kime.length ? kime : null;
    const bitis = +x.bitis > saat() ? +x.bitis : null;
    let g = V.gorev.find(y => y.sinif === sinifId && y.key === x.key && y.tur === tur && y.oyun === oyun && String(y.ogr || "") === String(ogr || ""));
    // Aynı bölüm aynı kişilere yeniden gönderilirse eski kayıt açılır; öğrencilerin önceki sonuçları onunla kalır.
    if (g) { g.acik = true; g.kt = null; g.bitis = bitis; }
    else { g = { id: kimlik(), sinif: sinifId, key: x.key, ders: x.ders || "", tur, oyun, ogr, bitis, acik: true, t: saat(), kt: null }; V.gorev.push(g); }
    yaz(); return g;
  }
  function gorevDurum(id, acik) {
    const g = bul("gorev", id);
    if (!g) return null;
    g.acik = !!acik; g.kt = acik ? null : saat();
    yaz(); return g;
  }
  function gorevSil(id) {
    V.gorev = V.gorev.filter(g => g.id !== id);
    V.sonuc.forEach(r => { if (r.gorev === id) delete r.gorev; });
    yaz();
  }
  const gorevUyar = (g, r) => g.key === r.key && (!g.tur || g.tur === r.tur) && (!g.oyun || g.oyun === r.oyun);
  // Bölüm şu an açık mı: kapatılmamış ve son günü geçmemiş. Kime: öğrenci verilirse yalnızca ona gönderilenler ve bütün sınıfa gönderilenler.
  const gorevAcik = g => g.acik && (!g.bitis || saat() <= g.bitis);
  const gorevKime = (g, ogrId) => !g.ogr || g.ogr.includes(ogrId);
  const gunSonu = gun => { const d = new Date(saat()); d.setHours(23, 59, 59, 0); d.setDate(d.getDate() + gun); return d.getTime(); };

  /* ---------- öğrenci oturumu ve sonuç ---------- */
  function oturum() {
    if (!ot) return null;
    const o = bul("ogrenci", ot.ogr), s = o && bul("sinif", o.sinif);
    return o && s ? { ogrenci: o, sinif: s } : null;
  }
  function oturumAc(id) {
    if (!bul("ogrenci", id)) return null;
    ot = { ogr: id };
    try { if (depo) depo.setItem(OTURUM, JSON.stringify(ot)); } catch (e) {}
    return oturum();
  }
  function oturumKapat() { ot = null; try { if (depo) depo.removeItem(OTURUM); } catch (e) {} }
  const cift = a => Array.isArray(a) && a[1] > 0 ? [Math.max(0, Math.min(a[1], Math.round(a[0]) || 0)), Math.round(a[1])] : null;
  /* Oyun bitince çağrılır. Oturum yoksa bir şey yazılmaz. Dönen değer bitiş kartı içindir:
     bu oyunun puanı, toplam puan, yeni kazanılan rozetler ve tamamlanan bölüm (varsa). */
  function sonucYaz(x) {
    const o = oturum();
    if (!o || !x || !x.key) return null;
    const once = ogrenciOzet(o.ogrenci.id);
    const n = Math.max(0, Math.round(+x.n || 0)), d = Math.max(0, Math.min(n, Math.round(+x.d || 0)));
    const r = { id: kimlik(), ogr: o.ogrenci.id, sinif: o.sinif.id, key: x.key, ders: x.ders || "", oyun: x.oyun || "", tur: x.tur || "",
      d, n, y: Math.max(0, Math.min(3, Math.round(+x.y || 0))), olc: x.olc === false || x.olc === 0 ? 0 : 1, t: saat() };
    if (x.kume) { const k = {}; [1, 2, 3].forEach(i => { const c = cift(x.kume[i]); if (c) k[i] = c; }); if (Object.keys(k).length) r.kume = k; }
    if (cift(x.bag)) r.bag = cift(x.bag);
    // Kişiye özel bölüm, bütün sınıfa gönderilenden önce eşleşir.
    const uyan = V.gorev.filter(y => y.sinif === r.sinif && gorevAcik(y) && gorevKime(y, r.ogr) && gorevUyar(y, r));
    const g = uyan.find(y => y.ogr) || uyan[0];
    const ilkKez = g && !V.sonuc.some(y => y.ogr === r.ogr && y.gorev === g.id);
    if (g) r.gorev = g.id;
    V.sonuc.push(r); yaz();
    const sonra = ogrenciOzet(o.ogrenci.id);
    return { sonuc: r, puan: sonra.puan - once.puan, toplam: sonra.puan, yeni: sonra.rozet.filter(z => !once.rozet.includes(z)), gorev: ilkKez ? g : null };
  }

  /* ---------- hesaplar ---------- */
  const durum = (d, n) => n < AZ ? "az" : d / n >= IYI ? "iyi" : d / n >= ORTA ? "orta" : "zayif";
  // Sonuçların puanı, zaman sırasıyla: öğrencinin bir bölümdeki ilk sonucu 20 puan armağan alır.
  function puanla(rs) {
    const gor = new Set();
    return rs.slice().sort((a, b) => a.t - b.t).map(r => {
      let p = r.d * 10 + r.y * 5;
      if (r.gorev && !gor.has(r.ogr + "|" + r.gorev)) { gor.add(r.ogr + "|" + r.gorev); p += 20; }
      return { r, p };
    });
  }
  const haftaBasi = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getTime(); };
  /* Sınıf sıralaması, puana göre. donem: "hafta" (pazartesiden beri) ya da "tum". Eşit puanlılar aynı sırayı paylaşır (1, 2, 2, 4);
     puanı olmayanın sırası yoktur (sira: null) ve listenin sonunda ada göre durur. */
  function siralama(sinifId, donem) {
    const bas = donem === "hafta" ? haftaBasi(saat()) : 0, P = {};
    puanla(V.sonuc.filter(r => r.sinif === sinifId)).forEach(({ r, p }) => {
      if (r.t < bas) return;
      const x = P[r.ogr] = P[r.ogr] || { puan: 0, oyun: 0, yildiz: 0 };
      x.puan += p; x.oyun++; x.yildiz += r.y;
    });
    const L = V.ogrenci.filter(o => o.sinif === sinifId).map(o => Object.assign({ ogrenci: o, puan: 0, oyun: 0, yildiz: 0, sira: null }, P[o.id]))
      .sort((a, b) => b.puan - a.puan || a.ogrenci.ad.localeCompare(b.ogrenci.ad, "tr"));
    let sira = 0;
    L.forEach((x, i) => { if (x.puan > 0) { if (!i || x.puan !== L[i - 1].puan) sira = i + 1; x.sira = sira; } });
    return L;
  }
  const yildizOf = (d, n) => (n && d / n >= 0.85 ? 3 : n && d / n >= 0.6 ? 2 : 1);
  // Öğrencinin puanı, yıldızı ve rozetleri: sonuçlar zaman sırasıyla okunur.
  function ogrenciOzet(id, rs) {
    const pl = puanla(rs || V.sonuc.filter(r => r.ogr === id));
    rs = pl.map(x => x.r);
    const gorevler = new Set(), dersler = new Set(), gunler = new Set(), enIyi = {}, var_ = {};
    let yildiz = 0, d = 0, n = 0, ust = 0, bag = 0;
    const puan = pl.reduce((t, x) => t + x.p, 0);
    rs.forEach(r => {
      yildiz += r.y;
      if (r.gorev && !gorevler.has(r.gorev)) { gorevler.add(r.gorev); var_.gorev = true; }
      if (r.ders) dersler.add(r.ders);
      gunler.add(gunAd(r.t));
      if (r.y === 3) var_.yildiz = true;
      if (r.oyun === "zirve" && r.y === 3) var_.zirve = true;
      if (r.oyun === "anlat" && r.n && r.d === r.n) var_.soz = true;
      if (r.kume && r.kume[3]) ust += r.kume[3][0];
      if (r.bag) bag += r.bag[0];
      if (r.olc && r.n) {
        const oran = r.d / r.n;
        d += r.d; n += r.n;
        if (r.n >= AZ && r.d === r.n) var_.isabet = true;
        if (enIyi[r.key] != null && oran > enIyi[r.key] + 1e-9) var_.azim = true;
        enIyi[r.key] = Math.max(enIyi[r.key] == null ? 0 : enIyi[r.key], oran);
      }
    });
    var_.ilk = rs.length >= 1; var_.caliskan = rs.length >= 10; var_.gezgin = dersler.size >= 3; var_.duzenli = gunler.size >= 3;
    var_.dusunur = ust >= 5; var_.okur = bag >= 6;
    return { oyun: rs.length, d, n, oran: n ? d / n : null, puan, yildiz, rozet: ROZET.filter(z => var_[z.id]).map(z => z.id),
      son: rs.length ? rs[rs.length - 1].t : 0, gorev: gorevler.size, gun: gunler.size };
  }
  /* Öğrencinin kendi yolculuğu: kendisiyle yarışsın diye. Başkasıyla karşılaştırma içermez.
     haftalar: son altı hafta (eskiden yeniye; boş hafta da yer alır) { bas, puan, oyun, d, n, oran }
     ciktilar: en az iki kez ölçülen çıktılarda ilk ve son oyun { key, ilk, son, fark, oyun } (en çok yükselen üstte)
     olaylar:  kilometre taşları, yeniden eskiye { t, tur: "rozet" | "iyi", id | key } (rozet kazanma, bir çıktıda ilk kez iyi düzeye çıkma) */
  function yolculuk(id) {
    const pl = puanla(V.sonuc.filter(r => r.ogr === id)), rs = pl.map(x => x.r), bu = haftaBasi(saat());
    const haftalar = [];
    for (let i = 5; i >= 0; i--) { const d = new Date(bu); d.setDate(d.getDate() - 7 * i); haftalar.push({ bas: d.getTime(), puan: 0, oyun: 0, d: 0, n: 0, oran: null }); }
    pl.forEach(({ r, p }) => {
      const h = haftalar.find((x, i) => r.t >= x.bas && (i === 5 || r.t < haftalar[i + 1].bas));
      if (!h) return;
      h.puan += p; h.oyun++;
      if (r.olc && r.n) { h.d += r.d; h.n += r.n; h.oran = h.d / h.n; }
    });
    const olaylar = [], grup = {}, iyi = new Set();
    let onceki = [];
    rs.forEach((r, i) => {
      const z = ogrenciOzet(id, rs.slice(0, i + 1)).rozet;
      z.forEach(b => { if (!onceki.includes(b)) olaylar.push({ t: r.t, tur: "rozet", id: b }); });
      onceki = z;
      if (!(r.olc && r.n)) return;
      const g = grup[r.key] = grup[r.key] || [];
      g.push(r);
      const son = g.slice(-SON), d = son.reduce((s, x) => s + x.d, 0), n = son.reduce((s, x) => s + x.n, 0);
      if (!iyi.has(r.key) && durum(d, n) === "iyi") { iyi.add(r.key); olaylar.push({ t: r.t, tur: "iyi", key: r.key }); }
    });
    const tek = r => ({ d: r.d, n: r.n, oran: r.d / r.n, t: r.t });
    const ciktilar = Object.keys(grup).filter(k => grup[k].length >= 2).map(k => { const g = grup[k], ilk = tek(g[0]), son = tek(g[g.length - 1]); return { key: k, ilk, son, fark: son.oran - ilk.oran, oyun: g.length }; })
      .sort((a, b) => b.fark - a.fark);
    return { haftalar, buHafta: haftalar[5].puan, gecenHafta: haftalar[4].puan, enIyi: haftalar.reduce((m, h) => Math.max(m, h.puan), 0), ciktilar, olaylar: olaylar.reverse(), oyun: rs.length };
  }
  // hucre[öğrenci][çıktı] = { d, n, oran, durum, oyun }: doğruluk ölçen son üç oyun
  function hucreler(rs) {
    const g = {}, out = {};
    rs.forEach(r => { if (r.olc && r.n) { const a = g[r.ogr] = g[r.ogr] || {}; (a[r.key] = a[r.key] || []).push(r); } });
    Object.keys(g).forEach(o => {
      out[o] = {};
      Object.keys(g[o]).forEach(k => {
        const son = g[o][k].sort((a, b) => b.t - a.t).slice(0, SON);
        const d = son.reduce((s, r) => s + r.d, 0), n = son.reduce((s, r) => s + r.n, 0);
        out[o][k] = { d, n, oran: d / n, durum: durum(d, n), oyun: g[o][k].length, t: son[0].t };
      });
    });
    return out;
  }
  const topla = () => ({ 1: [0, 0], 2: [0, 0], 3: [0, 0], b: [0, 0] });
  function kumeEkle(T, r) {
    if (r.kume) [1, 2, 3].forEach(i => { if (r.kume[i]) { T[i][0] += r.kume[i][0]; T[i][1] += r.kume[i][1]; } });
    if (r.bag) { T.b[0] += r.bag[0]; T.b[1] += r.bag[1]; }
  }
  /* Sınıf raporu. ciktilar başarıya göre artan sıradadır (en çok zorlanılan en üstte).
     eksik: sınıf ortalaması yüzde 60'ın altında ya da oynayanların en az dörtte biri (en az iki öğrenci) destek gerektiriyor. */
  function sinifRapor(id) {
    const s = bul("sinif", id);
    if (!s) return null;
    const ogr = V.ogrenci.filter(o => o.sinif === id), rs = V.sonuc.filter(r => r.sinif === id), gs = V.gorev.filter(g => g.sinif === id);
    const simdi = saat(), H = hucreler(rs), C = {}, kume = topla(), dersOf = {}, oyunOf = {}, gunSay = {};
    const oRs = {}; rs.forEach(r => { (oRs[r.ogr] = oRs[r.ogr] || []).push(r); dersOf[r.key] = dersOf[r.key] || r.ders; oyunOf[r.key] = (oyunOf[r.key] || 0) + 1; kumeEkle(kume, r); gunSay[gunAd(r.t)] = (gunSay[gunAd(r.t)] || 0) + 1; });
    let D = 0, N = 0;
    ogr.forEach(o => Object.keys(H[o.id] || {}).forEach(k => {
      const c = H[o.id][k], x = C[k] = C[k] || { key: k, ders: dersOf[k] || "", d: 0, n: 0, oynayan: 0, dagilim: { iyi: 0, orta: 0, zayif: 0, az: 0 }, zayif: [], orta: [] };
      x.d += c.d; x.n += c.n; x.oynayan++; x.dagilim[c.durum]++; D += c.d; N += c.n;
      if (c.durum === "zayif") x.zayif.push(o.id); else if (c.durum === "orta") x.orta.push(o.id);
    }));
    const ciktilar = Object.keys(C).map(k => {
      const x = C[k];
      x.oran = x.n ? x.d / x.n : null; x.oyun = oyunOf[k] || 0; x.durum = durum(x.d, x.n);
      x.eksik = x.n >= 10 && (x.oran < EKSIK || x.dagilim.zayif >= Math.max(2, Math.ceil(x.oynayan / 4)));
      return x;
    }).sort((a, b) => a.oran - b.oran || b.n - a.n);
    const ogrenciler = ogr.map(o => {
      const z = ogrenciOzet(o.id, oRs[o.id] || []), say = { iyi: 0, orta: 0, zayif: 0, az: 0 };
      // Bu satırdaki oran, çıktı durumlarıyla aynı ölçüden gelir (çıktı başına son üç oyun).
      let d = 0, n = 0;
      Object.keys(H[o.id] || {}).forEach(k => { const c = H[o.id][k]; say[c.durum]++; d += c.d; n += c.n; });
      return Object.assign(z, { ogrenci: o, d, n, oran: n ? d / n : null, durumlar: say, hafta: (oRs[o.id] || []).filter(r => simdi - r.t < 7 * GUN).length });
    });
    const gorevler = gs.map(g => {
      const ilgili = rs.filter(r => r.gorev === g.id), yapan = new Set(ilgili.map(r => r.ogr));
      const say = ilgili.filter(r => r.olc && r.n), d = say.reduce((t, r) => t + r.d, 0), n = say.reduce((t, r) => t + r.n, 0);
      const kime = g.ogr ? ogr.filter(o => g.ogr.includes(o.id)) : ogr;
      return { gorev: g, yapan: kime.filter(o => yapan.has(o.id)).length, hedef: kime.length, kime: g.ogr ? kime : null, yapanlar: yapan, oran: n ? d / n : null,
        acik: gorevAcik(g), durum: !g.acik ? "kapali" : gorevAcik(g) ? "acik" : "doldu" };
    }).sort((a, b) => (b.acik - a.acik) || b.gorev.t - a.gorev.t);
    const gunler = [];
    for (let i = 13; i >= 0; i--) { const a = gunAd(simdi - i * GUN); gunler.push({ gun: a, oyun: gunSay[a] || 0 }); }
    return { sinif: s, ogrenciSay: ogr.length, oyun: rs.length, d: D, n: N, oran: N ? D / N : null,
      etkin: ogrenciler.filter(o => o.hafta > 0).length, oynayan: ogrenciler.filter(o => o.oyun > 0).length,
      ogrenciler, ciktilar, eksikler: ciktilar.filter(c => c.eksik), hucre: H, kume, gorevler, gunler,
      haftaPuan: siralama(id, "hafta").reduce((t, x) => t + x.puan, 0) };
  }
  /* Okul (kurum) raporu: sınıfların özeti; okul genelinde çıktı, sınıf düzeyi ve ders toplamları. */
  function kurumRapor(id) {
    const ku = bul("kurum", id);
    if (!ku) return null;
    const siniflar = V.sinif.filter(s => s.kurum === id).map(s => sinifRapor(s.id)).sort((a, b) => a.sinif.duzey - b.sinif.duzey || a.sinif.ad.localeCompare(b.sinif.ad, "tr"));
    const C = {}, duzey = {}, ders = {}, kume = topla(), gunler = {};
    let D = 0, N = 0, ogr = 0, oyun = 0, etkin = 0;
    siniflar.forEach(r => {
      ogr += r.ogrenciSay; oyun += r.oyun; etkin += r.etkin; D += r.d; N += r.n;
      const z = duzey[r.sinif.duzey] = duzey[r.sinif.duzey] || { duzey: r.sinif.duzey, d: 0, n: 0, sinif: 0, ogrenci: 0 };
      z.d += r.d; z.n += r.n; z.sinif++; z.ogrenci += r.ogrenciSay;
      [1, 2, 3, "b"].forEach(i => { kume[i][0] += r.kume[i][0]; kume[i][1] += r.kume[i][1]; });
      r.gunler.forEach(g => { gunler[g.gun] = (gunler[g.gun] || 0) + g.oyun; });
      r.ciktilar.forEach(c => {
        const x = C[c.key] = C[c.key] || { key: c.key, ders: c.ders, d: 0, n: 0, oynayan: 0, zayif: 0, sinif: 0, eksikSinif: [] };
        x.d += c.d; x.n += c.n; x.oynayan += c.oynayan; x.zayif += c.dagilim.zayif; x.sinif++;
        if (c.eksik) x.eksikSinif.push(r.sinif.ad);
        const e = ders[c.ders] = ders[c.ders] || { ders: c.ders, d: 0, n: 0 };
        e.d += c.d; e.n += c.n;
      });
    });
    const oranla = x => { x.oran = x.n ? x.d / x.n : null; return x; };
    // Sınıf sıralaması: bu haftaki puanın öğrenci sayısına bölümü (kalabalık sınıf öne geçmesin).
    const sinifSira = siniflar.map(r => ({ sinif: r.sinif, puan: r.haftaPuan, ort: r.ogrenciSay ? Math.round(r.haftaPuan / r.ogrenciSay) : 0, etkin: r.etkin, ogrenci: r.ogrenciSay }))
      .sort((a, b) => b.ort - a.ort || a.sinif.ad.localeCompare(b.sinif.ad, "tr"));
    sinifSira.forEach((x, i) => { x.sira = x.ort > 0 ? (i && x.ort === sinifSira[i - 1].ort ? sinifSira[i - 1].sira : i + 1) : null; });
    return { kurum: ku, siniflar, sinifSira, ogrenci: ogr, oyun, etkin, d: D, n: N, oran: N ? D / N : null,
      ciktilar: Object.keys(C).map(k => oranla(C[k])).sort((a, b) => a.oran - b.oran || b.n - a.n),
      duzeyler: Object.keys(duzey).map(k => oranla(duzey[k])).sort((a, b) => a.duzey - b.duzey),
      dersler: Object.keys(ders).map(k => oranla(ders[k])).filter(x => x.n).sort((a, b) => a.oran - b.oran), kume,
      gunler: Object.keys(gunler).sort().map(g => ({ gun: g, oyun: gunler[g] })) };
  }

  /* ---------- örnek veri ----------
     Raporların dolu hâlini göstermek için: bir okul, altı sınıf, uydurma adlar ve sonuçlar. Sabit tohumla üretilir.
     "ornek" işaretli kayıtlar tek dokunuşla silinir; gerçek sınıflara dokunulmaz.
     ciktilar: [{ key, ders, duzey, oyunlar: [şablon], etiketli, baglam }] (ekran, oynanabilen çıktılardan seçip verir). */
  const ADLAR = ("Ada,Ali,Alp,Aras,Asel,Asya,Atlas,Aylin,Azra,Baran,Bora,Can,Cem,Ceren,Defne,Demir,Deniz,Derin,Doruk,Duru,Ece,Ela,Elif,Emir,Eren,Eylül,Göktuğ,"
    + "İpek,Kaan,Kerem,Kuzey,Lara,Lina,Mert,Mete,Mira,Naz,Nehir,Nil,Ömer,Öykü,Poyraz,Rüzgar,Selin,Sarp,Toprak,Tuna,Umut,Yağız,Yağmur,Yiğit,Zehra,Zeynep,Yusuf").split(",");
  const SOYAD = "A,B,C,D,E,G,K,M,Ö,S,Ş,T,U,Y".split(",");
  const SORU = { test: 6, kutu: 6, balon: 6, cark: 6, dy: 8, bul: 6, esle: 6, grup: 8, sirala: 3, labirent: 5, meyve: 6, kostebek: 8, zirve: 10, yarisma: 10, hafiza: 6, kart: 6, anlat: 3 };
  const OLCMEZ = ["hafiza", "kart", "anlat"];
  const rasgele = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function ornekSil() {
    const sil = new Set(V.sinif.filter(s => s.ornek).map(s => s.id));
    ["ogrenci", "gorev", "sonuc"].forEach(l => { V[l] = V[l].filter(x => !sil.has(x.sinif)); });
    V.sinif = V.sinif.filter(s => !s.ornek);
    V.kurum = V.kurum.filter(k => !k.ornek);
    V.sinif.forEach(s => { if (s.kurum && !bul("kurum", s.kurum)) s.kurum = null; });
    yaz();
  }
  const ornekVar = () => V.sinif.some(s => s.ornek);
  function ornekKur(ciktilar) {
    ornekSil();
    const rnd = rasgele(20261229), simdi = saat();
    const sec = a => a[Math.floor(rnd() * a.length)];
    const norm = () => (rnd() + rnd() + rnd() + rnd() - 2) / 1.15;   // yaklaşık -1 ile 1 arası çan eğrisi
    const sik = p => Math.max(0.04, Math.min(0.98, p));
    const ku = kurumAc("Örnek İlkokulu", { ornek: true });
    const PLAN = [["1-A", 1, "Selin Aksoy", 0.02], ["2-A", 2, "Deniz Kaya", 0], ["2-B", 2, "Burak Demir", -0.07], ["3-A", 3, "Ebru Şahin", 0.04], ["3-B", 3, "Onur Çelik", -0.03], ["4-A", 4, "Gül Aydın", 0.01]];
    let benim = null;
    PLAN.forEach(([ad_, dz, ogretmen, fark], si) => {
      const s = sinifAc({ ad: ad_, duzey: dz, ogretmen, kurum: ku.id, ornek: ad_ === "2-A" ? "benim" : true });   // "benim": öğretmen panelinde görünen sınıf
      if (ad_ === "2-A") benim = s;
      const havuz = (ciktilar || []).filter(c => c.duzey === dz && c.oyunlar && c.oyunlar.length);
      if (!havuz.length) return;
      // Sınıfın çalıştığı çıktılar: havuzun başından sekiz tane (ekran, etiketli olanları öne koyar).
      const cs = havuz.slice(0, 8), zor = new Set([cs[(si * 3 + 1) % cs.length].key, cs[(si * 5 + 4) % cs.length].key]);
      const adlar = [], say = 19 + Math.floor(rnd() * 6);
      while (adlar.length < say) { const a = sec(ADLAR) + " " + sec(SOYAD) + "."; if (!adlar.includes(a)) adlar.push(a); }
      const ogr = ogrenciEkle(s.id, adlar.sort((a, b) => a.localeCompare(b, "tr"))).eklenen;
      // İlk üç çıktı sınıfa gönderilmiş bölümdür; üçüncüsü kapatılmıştır.
      const gs = cs.slice(0, 3).map((c, i) => {
        const g = { id: kimlik(), sinif: s.id, key: c.key, ders: c.ders, tur: "", oyun: "", ogr: null, bitis: i === 1 ? gunSonu(3) : null, acik: i < 2, t: simdi - (16 - i * 5) * GUN, kt: i < 2 ? null : simdi - 3 * GUN };
        V.gorev.push(g); return g;
      });
      ogr.forEach((o, oi) => {
        const guc = 0.81 + fark + norm() * 0.12 - (oi % 9 === 4 ? 0.30 : 0);   // her dokuz öğrenciden biri belirgin biçimde zorlanır
        cs.forEach((c, ci) => {
          const g = gs[ci];
          if (rnd() > (g ? 0.86 : 0.5 - ci * 0.03)) return;
          const kez = 1 + (rnd() < 0.45 ? 1 : 0) + (rnd() < 0.15 ? 1 : 0);
          const ilk = simdi - (g ? Math.min(15, (simdi - g.t) / GUN) : 18) * GUN * rnd();
          for (let k = 0; k < kez; k++) {
            const oyun = sec(c.oyunlar), n = SORU[oyun] || 6, olc = OLCMEZ.includes(oyun) ? 0 : 1;
            const p0 = guc - (zor.has(c.key) ? 0.24 : 0) + k * 0.07;
            const r = { id: kimlik(), ogr: o.id, sinif: s.id, key: c.key, ders: c.ders, oyun, tur: "", d: 0, n, y: 1, olc,
              t: Math.min(simdi - 6e5, ilk + k * GUN * (1 + rnd() * 3)) };
            if (olc && c.etiketli) {
              const K = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
              for (let q = 0; q < n; q++) {
                const lv = rnd() < 0.3 ? 1 : rnd() < 0.57 ? 2 : 3, ok = rnd() < sik(p0 + (lv === 1 ? 0.1 : lv === 3 ? -0.15 : 0));
                K[lv][1]++; if (ok) { K[lv][0]++; r.d++; }
              }
              r.kume = {}; [1, 2, 3].forEach(i => { if (K[i][1]) r.kume[i] = K[i]; });
              if (c.baglam && rnd() < 0.5) { const bn = Math.min(3, n), bd = Math.min(r.d, Math.round(bn * sik(p0 - 0.05))); r.bag = [bd, bn]; }
            } else if (olc) { for (let q = 0; q < n; q++) if (rnd() < sik(p0)) r.d++; }
            else r.d = oyun === "hafiza" ? n : Math.round(n * sik(p0 + 0.1));
            r.y = olc || oyun !== "hafiza" ? yildizOf(r.d, r.n) : 2 + (rnd() < 0.4 ? 1 : 0);
            if (g && (g.acik || r.t < g.kt)) r.gorev = g.id;   // kapatılan bölümün sonuçları kapanıştan öncekilerdir
            V.sonuc.push(r);
          }
        });
      });
    });
    // Öğretmenin sınıfında bir de kişiye özel bölüm: en çok zorlanılan çıktı, destek gereken üç öğrenciye, beş gün süreli.
    const zor = benim && sinifRapor(benim.id).ciktilar.find(c => c.zayif.length >= 2);
    if (zor) V.gorev.push({ id: kimlik(), sinif: benim.id, key: zor.key, ders: zor.ders, tur: "", oyun: "", ogr: zor.zayif.slice(0, 3).sort(), bitis: gunSonu(5), acik: true, t: simdi - GUN, kt: null });
    yaz();
    return { kurum: ku, sinif: benim || V.sinif.find(s => s.ornek) || null };
  }

  oku();
  return {
    // Deneme modunda açılır (kayit.js: BANK.DENEME); araçlar SINIF.ACIK = true yazarak açar.
    ACIK: typeof BANK !== "undefined" && !!BANK.DENEME, ROZET, KISILER, IYI, ORTA, EKSIK, AZ, SON, EN_COK,
    kodDuz, kodYaz, durum, gunAd,
    kurumlar: () => V.kurum.slice(), kurum: id => bul("kurum", id), kurumAc, kurumSil,
    siniflar: () => V.sinif.slice(), sinif: id => bul("sinif", id), sinifKod: k => V.sinif.find(s => s.kod === kodDuz(k)) || null,
    sinifAc, sinifGuncelle, sinifSil,
    ogrenciler: id => V.ogrenci.filter(o => o.sinif === id), ogrenci: id => bul("ogrenci", id), ogrenciEkle, ogrenciGuncelle, ogrenciSil,
    gorevler: (id, acik, ogrId) => V.gorev.filter(g => g.sinif === id && (!acik || gorevAcik(g)) && (!ogrId || gorevKime(g, ogrId))),
    gorev: id => bul("gorev", id), gorevGonder, gorevDurum, gorevSil, gorevUyar, gorevAcik, gunSonu,
    sonuclar: f => V.sonuc.filter(r => !f || Object.keys(f).every(k => r[k] === f[k])),
    oturum, oturumAc, oturumKapat, sonucYaz, ogrenciOzet, yolculuk, siralama, haftaBasi, sinifRapor, kurumRapor,
    ornekKur, ornekSil, ornekVar,
    // testler için
    _: { oku, sifirla: () => { V = bos(); ot = null; yaz(); oturumKapat(); }, saat: f => { saat = f || (() => Date.now()); }, veri: () => V }
  };
})();
