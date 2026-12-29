/* Sınıf modu: ekranlar. Veri ve hesaplar sinif.js içindedir; burada yalnızca sayfalar çizilir.
   app.js bu işlevi kendi yardımcılarıyla (KO) bir kez çağırır; sınıf modu kapalıyken hiç çağırmaz.

   Sayfalar (adresin ilk parçası):
   #/ogretmen                      sınıflarım, yeni sınıf, örnek sınıf
   #/ogretmen/<sınıf>/<sekme>      sekme: rapor | bolumler | ogrenciler
   #/ogretmen/<sınıf>/ogrenci/<ö>  bir öğrencinin raporu
   #/okul, #/okul/<kurum>          okul (kurum) paneli: bütün sınıflar
   #/sinif                         öğrenci girişi: sınıf kodu, sonra adına dokunma
   #/ben                           öğrencinin sayfası: gönderilen bölümler, puan, rozetler

   Grafikler: durum renkleri (iyi, gelişiyor, destek gerekli) her yerde yazısıyla birlikte verilir, yalnızca renge bırakılmaz;
   büyüklük gösteren çubuklar tek renktir. Renkler style.css içindeki --du-* belirteçlerindedir. */
const SINIF_EKRAN = function (KO) {
  "use strict";
  const { h, simge, app, kisiImg } = KO, S = SINIF;
  const DURUM = { iyi: "İyi düzeyde", orta: "Gelişiyor", zayif: "Destek gerekli", az: "Veri az" }, DSIRA = ["iyi", "orta", "zayif", "az"];
  const TUR = [["1", "Hatırlama"], ["2", "Anlama ve uygulama"], ["3", "Üst düzey düşünme"], ["b", "Bağlam temelli"]];
  const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const yuzde = x => x == null ? "–" : "%" + Math.round(x * 100);
  const kucuk = s => String(s).toLocaleLowerCase("tr");
  const gunYaz = t => { const d = new Date(t); return d.getDate() + " " + AYLAR[d.getMonth()]; };
  const gunBasi = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  function neZaman(t) {
    if (!t) return "henüz oynamadı";
    const f = Math.round((gunBasi(Date.now()) - gunBasi(t)) / 864e5);
    return f <= 0 ? "bugün" : f === 1 ? "dün" : f < 7 ? f + " gün önce" : gunYaz(t);
  }
  const CM = new Map(KO.OUTS.map(o => [o.key, o]));
  const cikti = k => CM.get(k) || { key: k, code: k, text: k, cname: "", grade: 0 };
  const dersAd = id => (KO.COURSES.find(c => c.id === id) || { name: "" }).name;
  const oyunAd = id => (KO.GAMES.find(g => g.id === id) || { name: id }).name;
  const rozet = id => S.ROZET.find(z => z.id === id);
  const adres = (...p) => { try { history.replaceState(null, "", "#/" + p.filter(x => x != null && x !== "").map(x => encodeURIComponent(String(x))).join("/")); } catch (e) {} };
  const sirala = (a, f) => a.slice().sort((x, y) => f(x).localeCompare(f(y), "tr"));
  let hedef = null;   // bölüm gönderme modu: öğretmen sınıf sayfasından "Bölüm gönder" dediğinde o sınıfın kimliği

  /* ---------- ortak parçalar ---------- */
  function kabuk(ust, ...govde) {
    KO.hush();
    app.replaceChildren(
      h("header.kapak.dar", h("i.kapak-daire", { "aria-hidden": "true" }), h("div.sar", KO.topbar(), h("div.panel-ust", ust))),
      h("main.ev.panel", govde.flat(Infinity),
        h("footer.altlik", h("p", "Sınıf modu deneme sürümüdür: kayıtlar yalnızca bu cihazda saklanır, başka cihazdan görülmez. Raporlar oyunlardaki ilk denemede verilen cevaplara dayanır; tek başına değerlendirme aracı değildir."))));
    window.scrollTo(0, 0);
  }
  const geri = (yazi, fn) => h("button.geridug", { type: "button", onclick: fn }, simge("geri"), yazi);
  const durumEl = k => h("span.durum.du-" + k, DURUM[k]);
  const odulResim = (id, boy) => h("img.odul-resim", { src: "img/r/" + id + "-128.webp", srcset: "img/r/" + id + "-128.webp 128w, img/r/" + id + ".webp 256w", sizes: (boy || 72) + "px", alt: "", width: "128", height: "128", loading: "lazy", decoding: "async", draggable: "false" });
  // Silme gibi geri alınmayan işler iki adımda yapılır; tarayıcının onay kutusu kullanılmaz.
  function onayli(etiket, soru, evet) {
    const kutu = h("span.onayli");
    const ilk = odak => { kutu.replaceChildren(h("button.metindug", { type: "button", onclick: sor }, etiket)); if (odak) kutu.firstChild.focus(); };
    function sor() {
      kutu.replaceChildren(h("span.onayli-soru", soru), h("button.metindug.tehlike", { type: "button", onclick: evet }, "Evet, sil"), h("button.metindug", { type: "button", onclick: () => ilk(true) }, "Vazgeç"));
      kutu.querySelector("button").focus();
    }
    ilk(); return kutu;
  }
  // İnce bölmeli çubuk: bir bütünün (öğrenciler ya da çıktılar) dört duruma dağılımı. Sayılar yanındaki yazıda ve açıklamada durur.
  function dilim(say, neyin) {
    const var_ = DSIRA.filter(k => say[k]);
    if (!var_.length) return h("span.dilim.bos", { "aria-hidden": "true" });
    return h("span.dilim", { role: "img", "aria-label": neyin + ": " + var_.map(k => say[k] + " " + kucuk(DURUM[k])).join(", "), title: var_.map(k => DURUM[k] + ": " + say[k]).join(" · ") },
      var_.map(k => h("i.du-" + k, { style: "flex-grow:" + say[k] })));
  }
  const dilimAnahtar = birim => h("p.anahtar", { "aria-hidden": "true" }, DSIRA.map(k => h("span", h("i.du-" + k), DURUM[k])), h("small", birim));
  // Ölçer satırı: ad, tek renkli çubuk ve tek bir sayı. Çubuğun boş kalan izi aynı rengin açık tonudur.
  function olcer(ad, d, n, alt) {
    const o = n ? d / n : null;
    return h("div.olcer", h("span.olcer-ad", ad, alt ? h("small", alt) : null),
      h("span.olcer-iz", { "aria-hidden": "true" }, o == null ? null : h("i", { style: "width:" + Math.max(2, Math.round(o * 100)) + "%" })),
      h("b.olcer-deger", yuzde(o)));
  }
  const karo = (deger, ad, alt) => h("div.karo", h("b", String(deger)), h("span", ad), alt ? h("small", alt) : null);
  function gunGrafik(gunler) {
    const en = Math.max(1, ...gunler.map(g => g.oyun)), top = gunler.reduce((t, g) => t + g.oyun, 0), tepe = gunler.reduce((a, g) => g.oyun > a.oyun ? g : a, gunler[0]);
    const tarih = a => { const p = a.split("-"); return +p[2] + " " + AYLAR[+p[1] - 1]; };
    return h("div.gunler-sar",
      h("div.gunler", { role: "img", "aria-label": "Son 14 günde bitirilen oyun: " + top + (top ? ". En çok " + tarih(tepe.gun) + " günü: " + tepe.oyun : "") },
        gunler.map((g, i) => h("span.gun" + (g === tepe && top ? ".tepe" : ""), { title: tarih(g.gun) + ": " + g.oyun + " oyun" },
          g === tepe && top ? h("b", String(g.oyun)) : null, h("i", { style: "height:" + Math.round(g.oyun / en * 100) + "%" }),
          h("small", i === 13 ? "bugün" : i % 4 === 1 ? tarih(g.gun) : "")))),
      h("p.grafik-not", top ? "Son 14 günde " + top + " oyun bitirildi." : "Son 14 günde oyun bitirilmedi."));
  }
  function turGrafik(kume) {
    if (!TUR.some(([k]) => kume[k][1])) return null;
    return h("section.rbolum",
      h("h3.altbas", "Soru türüne göre"),
      h("p.rnot", "Düzeyi etiketli sorularda ilk denemede doğru oranı. Etiketli sorular şimdilik 2. sınıf Hayat Bilgisi'ndedir."),
      h("div.olcerler", TUR.filter(([k]) => kume[k][1]).map(([k, ad]) => olcer(ad, kume[k][0], kume[k][1], kume[k][1] + " soru"))));
  }

  /* Sıralama, puana göre. Öğrenci ilk beşi ve kendi sırasını görür; öğretmen bütün listeyi. Haftalık sıralama pazartesi sıfırlanır:
     geride kalan her hafta yeniden başlar. Kürsü resmi Bilgi Yarışması'ndakiyle aynıdır (img/s/kursu.webp, yerler KO.KURSU). */
  const siraGun = t => { const d = new Date(t); return d.getDate() + " " + AYLAR[d.getMonth()]; };
  function siraBolum(s, benId, tam) {
    let donem = "hafta";
    const govde = h("div.sira-govde");
    const satir = x => h("li.sira" + (x.ogrenci.id === benId ? ".ben" : ""), h("b.sira-no", x.sira + "."), kisiImg(x.ogrenci.kisi, false, "yuz"),
      h("span.sira-ad", x.ogrenci.ad, x.ogrenci.id === benId ? h("small", "sen") : null), h("span.sira-puan", h("b", String(x.puan)), " puan"));
    function ciz() {
      const L = S.siralama(s.id, donem), puanli = L.filter(x => x.sira), ben = benId ? L.find(x => x.ogrenci.id === benId) : null;
      if (!puanli.length) return govde.replaceChildren(h("p.bilginot.yumusak", donem === "hafta" ? "Bu hafta henüz puan toplayan yok. İlk oyunu bitiren başa geçer." : "Henüz puan toplayan yok."));
      const gost = tam ? puanli : puanli.slice(0, 5);
      govde.replaceChildren(...[
        puanli.length >= 3 ? h("div.kursu.sira-kursu", { "aria-hidden": "true" }, h("img.kursuim", { src: "img/s/kursu.webp", alt: "", draggable: "false" }),
          puanli.slice(0, 3).map((x, i) => h("div.kf.y" + (i + 1), { style: "left:" + KO.KURSU[i][0] + "%;top:" + KO.KURSU[i][1] + "%" }, h("b.kpuan", x.ogrenci.ad.split(" ")[0]), kisiImg(x.ogrenci.kisi, i === 0)))) : null,
        h("ol.sira-liste", gost.map(satir)),
        ben && !gost.includes(ben) ? h("p.sira-ben", ben.sira ? h("span", h("b", "Sen " + ben.sira + ". sıradasın: "), ben.puan + " puan. Bir oyun daha bitir, bir basamak yüksel.") : h("span", h("b", donem === "hafta" ? "Bu hafta henüz puanın yok. " : "Henüz puanın yok. "), "Bir oyun bitir, sıralamaya gir.")) : null,
        tam && L.length > puanli.length ? h("p.rnot", "Puanı olmayan " + (L.length - puanli.length) + " öğrenci sıralamada yer almaz.") : null].filter(Boolean));
    }
    const dug = h("div.suzgec", { role: "group", "aria-label": "Sıralama dönemi" }, [["hafta", "Bu hafta"], ["tum", "Tüm zamanlar"]].map(([k, ad]) => h("button.suz" + (k === donem ? ".on" : ""), { type: "button", "aria-pressed": String(k === donem),
      onclick: e => { donem = k; [...dug.children].forEach(b => { const on = b === e.currentTarget; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }); ciz(); } }, ad)));
    ciz();
    return h("section.rbolum.sira-bolum", h("div.rbas-sar", h("h2.rbas", "Sınıf sıralaması"), dug),
      h("p.rnot", "Sıralama puana göredir: ilk denemede doğru her cevap 10, her yıldız 5, gönderilen bölümü bitirmek 20 puan. Haftalık sıralama " + siraGun(S.haftaBasi(Date.now())) + " pazartesi sıfırdan başladı."),
      govde,
      tam ? h("label.anahtar-satir", h("input", { type: "checkbox", checked: s.siralama === false ? null : "", onchange: e => { S.sinifGuncelle(s.id, { siralama: e.target.checked }); } }),
        h("span", h("b", "Öğrenciler sıralamayı görsün"), h("small", "Açıkken öğrenci kendi sayfasında ilk beşi ve kendi sırasını görür; listenin sonu gösterilmez."))) : null);
  }
  /* Öğrencinin kendi grafiği: son altı hafta. alan "puan" (öğrenci sayfası) ya da "oran" (öğretmen raporu). Bu hafta koyu, öncekiler açık tondadır. */
  function haftaGrafik(haftalar, alan) {
    const deger = w => alan === "oran" ? (w.oran == null ? null : Math.round(w.oran * 100)) : w.puan;
    const en = alan === "oran" ? 100 : Math.max(1, ...haftalar.map(w => w.puan)), yaz = v => v == null || (!v && alan !== "oran") ? "" : alan === "oran" ? "%" + v : String(v);
    return h("div.haftalar", { role: "img", "aria-label": "Son altı hafta, " + (alan === "oran" ? "doğru oranı" : "puan") + ": " + haftalar.map((w, i) => (i === 5 ? "bu hafta" : siraGun(w.bas) + " haftası") + " " + (yaz(deger(w)) || "oyun yok")).join(", ") },
      haftalar.map((w, i) => { const v = deger(w); return h("span.hafta" + (i === 5 ? ".bu" : ""), { title: siraGun(w.bas) + " haftası: " + w.oyun + " oyun, " + w.puan + " puan" + (w.oran == null ? "" : ", doğru oranı " + yuzde(w.oran)) },
        h("b", yaz(v)), h("i", { style: "height:" + (v ? Math.max(5, Math.round(v / en * 100)) : 0) + "%" }), h("small", i === 5 ? "bu hafta" : siraGun(w.bas))); }));
  }
  // Bir çıktıda ilk oyun ile son oyun: aynı çizgide iki nokta (açık ton ilk, koyu ton son). Satırın sayısı son oyundur.
  function ilkSon(c) {
    const a = Math.round(c.ilk.oran * 100), b = Math.round(c.son.oran * 100), x = cikti(c.key);
    return h("div.rsatir.duz", h("span.rsatir-ad", h("span.kod", x.code), h("span.rsatir-yazi", x.text)),
      h("span.rsatir-cubuk", h("span.ilkson", { role: "img", "aria-label": "İlk oyun yüzde " + a + ", son oyun yüzde " + b },
          h("i.cizgi", { style: "left:" + Math.min(a, b) + "%;width:" + Math.abs(b - a) + "%" }), h("i.nokta.ilk", { style: "left:" + a + "%" }), h("i.nokta.son", { style: "left:" + b + "%" })),
        h("small", "ilk oyun " + c.ilk.d + " / " + c.ilk.n + ", son oyun " + c.son.d + " / " + c.son.n + (c.oyun > 2 ? ", " + c.oyun + " oyun" : ""))),
      h("b.rsatir-deger", "%" + b));
  }
  /* Öğrencinin sayfasındaki "Öğrenme yolculuğum": başkasıyla değil, kendi geçen haftasıyla yarışır. */
  function yolBolum(o) {
    const Y = S.yolculuk(o.id);
    if (!Y.oyun) return h("section.rbolum", h("h2.rbas", "Öğrenme yolculuğum"), h("p.bilginot.yumusak", "İlk oyununu bitirince yolculuğun burada başlar."));
    const fark = Y.buHafta - Y.gecenHafta;
    const soz = !Y.buHafta ? (Y.gecenHafta ? "Geçen hafta " + Y.gecenHafta + " puan topladın. Bu hafta ilk oyununu bitir." : "Bu hafta ilk oyununu bitir.")
      : !Y.gecenHafta ? "Bu hafta " + Y.buHafta + " puan topladın." : fark > 0 ? "Geçen haftanı " + fark + " puan geçtin!" : "Geçen haftanı geçmene " + (5 - fark) + " puan kaldı.";
    return h("section.rbolum.yol", h("h2.rbas", "Öğrenme yolculuğum"),
      h("div.rikili",
        h("div.yol-kutu", h("h3.altbas", "Kendinle yarış"), h("p.yol-soz", soz), haftaGrafik(Y.haftalar, "puan"), h("p.grafik-not", "Her sütun bir haftada topladığın puan.")),
        h("div.yol-kutu", h("h3.altbas", "Yol taşlarım"),
          Y.olaylar.length ? h("ul.taslar", Y.olaylar.slice(0, 5).map(e => e.tur === "rozet"
            ? h("li.tas", odulResim(e.id, 44), h("span", h("b", rozet(e.id).ad), " rozetini kazandın"), h("small", neZaman(e.t)))
            : h("li.tas", h("span.tas-onay", { "aria-hidden": "true" }, "✓"), h("span", h("b", cikti(e.key).text), " İyi düzeye çıktın."), h("small", neZaman(e.t)))))
            : h("p.rnot", "Rozet kazandıkça ve bir bölümde iyi düzeye çıktıkça yol taşların burada birikir."))),
      Y.ciktilar.length ? h("div.yol-kutu", h("h3.altbas", "İlk oyunum ve son oyunum"),
        h("p.anahtar", { "aria-hidden": "true" }, h("span", h("i.nokta.ilk"), "ilk oyun"), h("span", h("i.nokta.son"), "son oyun")),
        h("div.rliste", Y.ciktilar.slice(0, 4).map(ilkSon))) : null);
  }
  const sonGun = t => { const f = Math.round((gunBasi(t) - gunBasi(Date.now())) / 864e5); return f <= 0 ? "bugün" : f === 1 ? "yarın" : f < 7 ? f + " gün sonra" : gunYaz(t); };

  /* ---------- öğretmen: sınıflarım ---------- */
  const benimSiniflar = () => S.siniflar().filter(s => !s.ornek || s.ornek === "benim");
  function ogretmen(mesaj) {
    hedef = null;
    adres("ogretmen");
    const siniflar = benimSiniflar();
    let duzey = 0;
    const adGir = h("input.girdi", { type: "text", id: "sad", maxlength: "20", autocomplete: "off", placeholder: "Örnek: 2-A" });
    const ogrGir = h("input.girdi", { type: "text", id: "sog", maxlength: "28", autocomplete: "off", placeholder: "İsteğe bağlı" });
    const uyari = h("p.form-uyari", { role: "alert" });
    const duzeyler = h("div.suzgec", { role: "group", "aria-label": "Sınıf düzeyi" }, [1, 2, 3, 4].map(g => h("button.suz", { type: "button", "aria-pressed": "false",
      onclick: e => { duzey = g; [...duzeyler.children].forEach((b, i) => { b.classList.toggle("on", i + 1 === g); b.setAttribute("aria-pressed", String(i + 1 === g)); }); } }, g + ". sınıf")));
    const yeni = h("form.kutucuk.yeni", { onsubmit: e => {
      e.preventDefault();
      if (!adGir.value.trim()) { uyari.textContent = "Sınıfa bir ad yaz."; adGir.focus(); return; }
      if (!duzey) { uyari.textContent = "Sınıf düzeyini seç."; duzeyler.firstChild.focus(); return; }
      const s = S.sinifAc({ ad: adGir.value, duzey, ogretmen: ogrGir.value });
      sinif(s.id, "ogrenciler", s.ad + " açıldı. Şimdi öğrencileri ekle.");
    } },
      h("h2", siniflar.length ? "Yeni sınıf aç" : "İlk sınıfını aç"),
      h("label.alan", { for: "sad" }, "Sınıfın adı"), adGir,
      h("span.alan", "Sınıf düzeyi"), duzeyler,
      h("label.alan", { for: "sog" }, "Öğretmenin adı"), ogrGir,
      uyari, h("button.go", { type: "submit" }, "Sınıfı aç"));
    const ornek = S.ornekVar()
      ? h("p.ornek-not", "Örnek veri yüklü: Örnek İlkokulu, altı sınıf. ", onayli("Örnek veriyi sil", "Örnek sınıflar silinsin mi?", () => { S.ornekSil(); ogretmen("Örnek veri silindi."); }))
      : h("div.kutucuk.ornek", h("h2", "Önce nasıl göründüğüne bak"),
          h("p", "Uydurma adlar ve sonuçlarla dolu örnek bir okul yüklenir: altı sınıf, üç haftalık oyun. Raporları dolu hâliyle görürsün; istediğinde tek dokunuşla silersin."),
          h("button.go.alt", { type: "button", onclick: () => { const a = S.ornekKur(ornekCiktilar()); if (a.sinif) sinif(a.sinif.id, "rapor", "Örnek sınıf yüklendi. Adlar ve sonuçlar uydurmadır."); } }, "Örnek sınıfı yükle"));
    kabuk([geri("Ana sayfa", () => KO.evim()), h("h1", "Öğretmen paneli"), h("p.panel-giris", "Sınıf aç, sınıfa bölüm gönder, kimin nerede zorlandığını gör.")],
      mesaj ? h("p.bildirim", { role: "status" }, mesaj) : null,
      siniflar.length ? h("section", h("div.bolbas", h("div", h("h2", "Sınıflarım"))),
        h("div.sinifizgara", siniflar.map(s => {
          const R = S.sinifRapor(s.id), acik = R.gorevler.filter(g => g.acik).length;
          return h("button.sinifkart", { type: "button", onclick: () => sinif(s.id, "rapor") },
            h("span.sinifkart-ust", h("b", s.ad), s.ornek ? h("span.etiket", "Örnek") : null),
            h("span.sinifkart-alt", s.duzey + ". sınıf, " + R.ogrenciSay + " öğrenci"),
            h("span.sinifkart-kod", h("small", "Sınıf kodu"), S.kodYaz(s.kod)),
            h("span.sinifkart-ek", acik + " açık bölüm", h("i", { "aria-hidden": "true" }, " · "), "bu hafta " + R.gunler.slice(7).reduce((t, g) => t + g.oyun, 0) + " oyun"));
        }))) : null,
      h("section.ikili", yeni, ornek),
      h("section.gecis", h("button.metindug", { type: "button", onclick: () => okul() }, "Okul paneline geç"),
        h("span", "Okul müdürü bütün sınıfların raporunu oradan görür.")));
    if (mesaj) { const b = document.querySelector(".bildirim"); b && b.scrollIntoView({ block: "nearest" }); }
  }
  // Örnek veri için: her sınıf düzeyinden oynanabilen birkaç çıktı (etiketli soruları olan Hayat Bilgisi başta).
  function ornekCiktilar() {
    const out = [];
    const al = (g, ders, n) => {
      const c = KO.COURSES.find(x => x.id === ders), cg = c && c.grades.find(y => y.g === g);
      let say = 0;
      (cg ? cg.areas : []).forEach(a => a.outs.forEach(x => {
        if (say >= n || !KO.playable(KO.status(x))) return;
        const p = KO.BANK.get(x.key, 0);
        if (!p || p.quiz.length < 6) return;
        out.push({ key: x.key, ders, duzey: g, etiketli: p.quiz.some(q => q.lv), baglam: p.quiz.some(q => q.ctx),
          oyunlar: ["test", "kutu", "balon", "dy"].concat(p.quiz.length >= 10 ? ["zirve"] : [], p.pairs.length >= 4 ? ["esle", "hafiza"] : [], p.acik.length ? ["anlat"] : []) });
        say++;
      }));
    };
    [1, 2, 3, 4].forEach(g => [["hayat", 4], ["matematik", 2], ["turkce", 2], ["fen", 2], ["sosyal", 2]].forEach(([d, n]) => al(g, d, n)));
    return out;
  }

  /* ---------- öğretmen: sınıf sayfası ---------- */
  const SEKME = [["rapor", "Rapor"], ["bolumler", "Bölümler"], ["ogrenciler", "Öğrenciler"]];
  function sinifUst(s, R, donus) {
    const kodKutu = h("div.kodkutu", h("small", "Sınıf kodu"), h("b", S.kodYaz(s.kod)),
      h("button.metindug", { type: "button", onclick: () => kodGoster(s) }, "Büyük göster"));
    return [donus, h("div.panel-bas", h("div", h("h1", s.ad, s.ornek ? h("span.etiket", "Örnek veri") : null),
      h("p.panel-giris", s.duzey + ". sınıf, " + R.ogrenciSay + " öğrenci" + (s.ogretmen ? ". Öğretmen: " + s.ogretmen : ""))), kodKutu)];
  }
  // Sınıf kodu tahtaya yansıtılacak boyda. Kapatınca odak düğmeye döner.
  function kodGoster(s) {
    const don = document.activeElement;
    const kapat = () => { perde.remove(); don && don.focus && don.focus(); };
    const perde = h("div.perde", { role: "dialog", "aria-modal": "true", "aria-label": "Sınıf kodu", onclick: e => { if (e.target === perde) kapat(); }, onkeydown: e => { if (e.key === "Escape") kapat(); } },
      h("div.perde-ic", h("p", s.ad + " sınıf kodu"), h("b.dev-kod", S.kodYaz(s.kod)),
        h("p.perde-not", "Öğrenciler ana sayfada “Sınıfa gir”e dokunur, bu kodu yazar ve adını seçer."),
        h("button.go", { type: "button", onclick: kapat }, "Kapat")));
    document.body.append(perde); perde.querySelector("button").focus();
  }
  function sinif(id, sekme, mesaj) {
    const s = S.sinif(id);
    if (!s) return ogretmen();
    hedef = null;
    sekme = SEKME.some(x => x[0] === sekme) ? sekme : "rapor";
    adres("ogretmen", id, sekme);
    const R = S.sinifRapor(id);
    const sekmeler = h("div.sekmeler", { role: "tablist", "aria-label": "Sınıf sayfaları" }, SEKME.map(([k, ad]) => h("button.sekme" + (k === sekme ? ".on" : ""), { type: "button", role: "tab", "aria-selected": String(k === sekme),
      onclick: () => sinif(id, k) }, ad, k === "bolumler" ? h("span.suz-say", String(R.gorevler.filter(g => g.acik).length)) : k === "ogrenciler" ? h("span.suz-say", String(R.ogrenciSay)) : null)));
    const don = s.ornek && s.ornek !== "benim" && s.kurum ? geri("Okul paneli", () => okul(s.kurum)) : geri("Sınıflarım", () => ogretmen());
    kabuk(sinifUst(s, R, don), sekmeler, mesaj ? h("p.bildirim", { role: "status" }, mesaj) : null,
      sekme === "rapor" ? raporSekme(s, R) : sekme === "bolumler" ? bolumSekme(s, R) : ogrenciSekme(s, R));
  }

  /* --- rapor --- */
  function raporSekme(s, R) {
    if (!R.ogrenciSay) return h("section.bos-durum", h("h2", "Önce öğrencileri ekle"), h("p", "Rapor, öğrenciler oyun bitirdikçe oluşur."),
      h("button.go", { type: "button", onclick: () => sinif(s.id, "ogrenciler") }, "Öğrenci ekle"));
    if (!R.oyun) return h("section.bos-durum", h("h2", "Henüz oyun bitirilmedi"),
      h("p", "Sınıfa bir bölüm gönder. Öğrenciler sınıf koduyla girip oynadıkça kimin nerede zorlandığı burada görünür."),
      h("button.go", { type: "button", onclick: () => gonderBasla(s.id) }, "Bölüm gönder"));
    const adOf = id => (S.ogrenci(id) || { ad: "" }).ad, adlar = ids => sirala(ids.map(adOf), x => x).join(", ");
    const hafta = R.gunler.slice(7).reduce((t, g) => t + g.oyun, 0);
    const eksik = R.eksikler.length ? h("section.rbolum",
      h("h2.rbas", "Öğrenme eksikleri"),
      h("p.rnot", "Sınıf ortalaması " + yuzde(S.EKSIK) + " altında kalan ya da oynayan her dört öğrenciden birinin destek gerektirdiği çıktılar."),
      h("ul.eksikler", R.eksikler.map(c => { const x = cikti(c.key); return h("li.eksik",
        h("div.eksik-bas", h("span.kod", x.code), h("b.eksik-oran", "Sınıf ortalaması " + yuzde(c.oran))),
        h("p.eksik-yazi", x.text),
        c.zayif.length ? h("p.eksik-kim", h("b", "Destek gerekli (" + c.zayif.length + "): "), adlar(c.zayif)) : null,
        c.orta.length ? h("p.eksik-kim", h("b", "Gelişiyor (" + c.orta.length + "): "), adlar(c.orta)) : null,
        h("div.eksik-dug",
          h("button.go.alt.kucuk", { type: "button", onclick: () => { S.gorevGonder(s.id, { key: c.key, ders: c.ders }); sinif(s.id, "bolumler", x.code + " sınıfa gönderildi."); } }, "Sınıfa yeniden gönder"),
          h("button.metindug", { type: "button", onclick: () => KO.choose(x) }, "Oyunlarını aç"))); })))
      : h("section.rbolum", h("h2.rbas", "Öğrenme eksikleri"), h("p.bilginot.yumusak", "Şu an sınıf genelinde belirgin bir eksik görünmüyor. Tek tek öğrenciler için aşağıdaki listeye bak."));
    const ciktilar = h("section.rbolum",
      h("h2.rbas", "Çıktılara göre"),
      h("p.rnot", "En çok zorlanılan çıktı en üstte. Çubuk, o çıktıyı oynayan öğrencilerin durumunu gösterir; satıra dokununca adlar açılır."),
      dilimAnahtar("öğrenci"),
      h("div.rliste", R.ciktilar.map(c => {
        const x = cikti(c.key), oynayan = new Set(), grup = { iyi: [], orta: [], zayif: [], az: [] };
        R.ogrenciler.forEach(o => { const z = (R.hucre[o.ogrenci.id] || {})[c.key]; if (z) { grup[z.durum].push(o.ogrenci.ad); oynayan.add(o.ogrenci.id); } });
        const yok = R.ogrenciler.filter(o => !oynayan.has(o.ogrenci.id)).map(o => o.ogrenci.ad);
        return h("details.rsatir", h("summary",
            h("span.rsatir-ad", h("span.kod", x.code), h("span.rsatir-yazi", x.text)),
            h("span.rsatir-cubuk", dilim(c.dagilim, c.oynayan + " öğrenci"), h("small", c.oynayan + " öğrenci, " + c.oyun + " oyun")),
            h("b.rsatir-deger", yuzde(c.oran))),
          h("div.rsatir-ic", ["zayif", "orta", "iyi", "az"].filter(k => grup[k].length).map(k => h("p", durumEl(k), " ", sirala(grup[k], a => a).join(", "))),
            yok.length ? h("p", h("span.durum.du-yok", "Henüz oynamadı"), " ", sirala(yok, a => a).join(", ")) : null));
      })));
    let sira = "destek";
    const liste = h("div.rliste");
    function ogrCiz() {
      const os = R.ogrenciler.slice().sort(sira === "ad" ? (a, b) => a.ogrenci.ad.localeCompare(b.ogrenci.ad, "tr")
        : (a, b) => b.durumlar.zayif - a.durumlar.zayif || (a.oran == null) - (b.oran == null) || a.oran - b.oran || a.ogrenci.ad.localeCompare(b.ogrenci.ad, "tr"));
      liste.replaceChildren(...os.map(o => h("button.rsatir.ogr", { type: "button", onclick: () => ogrenciRapor(s.id, o.ogrenci.id) },
        h("span.rsatir-ad", kisiImg(o.ogrenci.kisi, false, "yuz"), h("span.rsatir-yazi", o.ogrenci.ad)),
        h("span.rsatir-cubuk", dilim(o.durumlar, "Çıktıları"), h("small", o.oyun ? o.oyun + " oyun, " + o.rozet.length + " rozet, son: " + neZaman(o.son) : "henüz oynamadı")),
        h("b.rsatir-deger", yuzde(o.oran)))));
    }
    const siraDug = h("div.suzgec", { role: "group", "aria-label": "Sıralama" }, [["destek", "Desteğe göre"], ["ad", "Ada göre"]].map(([k, ad]) => h("button.suz" + (k === sira ? ".on" : ""), { type: "button", "aria-pressed": String(k === sira),
      onclick: e => { sira = k; [...siraDug.children].forEach(b => { const on = b === e.currentTarget; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }); ogrCiz(); } }, ad)));
    ogrCiz();
    const ogrenciler = h("section.rbolum",
      h("div.rbas-sar", h("h2.rbas", "Öğrencilere göre"), siraDug),
      h("p.rnot", "Çubuk, öğrencinin oynadığı çıktıların durumunu gösterir. Ayrıntı için öğrenciye dokun."),
      dilimAnahtar("çıktı"), liste);
    return [
      h("section.karolar", { "aria-label": "Özet" },
        karo(R.oynayan + " / " + R.ogrenciSay, "öğrenci oynadı", "bu hafta " + R.etkin),
        karo(R.oyun, "oyun bitirildi", "bu hafta " + hafta),
        karo(yuzde(R.oran), "doğru oranı", "ilk denemede"),
        karo(R.eksikler.length, "çıktıda eksik", R.ciktilar.length + " çıktı içinde")),
      eksik, ciktilar, ogrenciler,
      siraBolum(s, null, true),
      h("div.rikili", turGrafik(R.kume), h("section.rbolum", h("h3.altbas", "Son 14 gün"), gunGrafik(R.gunler))),
      cizelge(s, R)];
  }
  // Öğrenci ile çıktı çizelgesi: bütün sayılar tek tabloda; dışa aktarılır.
  function cizelge(s, R) {
    const keys = R.ciktilar.map(c => c.key).sort((a, b) => cikti(a).code.localeCompare(cikti(b).code, "tr", { numeric: true }));
    const os = R.ogrenciler.slice().sort((a, b) => a.ogrenci.ad.localeCompare(b.ogrenci.ad, "tr"));
    const hucre = (o, k) => (R.hucre[o.ogrenci.id] || {})[k];
    function indir() {
      const sat = [["Öğrenci"].concat(keys.map(k => cikti(k).code), ["Doğru oranı", "Oyun", "Puan", "Rozet"])];
      os.forEach(o => sat.push([o.ogrenci.ad].concat(keys.map(k => { const z = hucre(o, k); return z ? Math.round(z.oran * 100) : ""; }), [o.oran == null ? "" : Math.round(o.oran * 100), o.oyun, o.puan, o.rozet.length])));
      const metin = "\uFEFF" + sat.map(r => r.map(x => /[";\n]/.test(String(x)) ? '"' + String(x).replace(/"/g, '""') + '"' : x).join(";")).join("\r\n");
      try {
        const a = h("a", { href: URL.createObjectURL(new Blob([metin], { type: "text/csv;charset=utf-8" })), download: "sinif-raporu-" + s.ad.replace(/[^0-9A-Za-zÇĞİÖŞÜçğıöşü-]+/g, "-") + ".csv" });
        document.body.append(a); a.click(); a.remove();
      } catch (e) {}
    }
    return h("section.rbolum",
      h("details.cizelge-sar", h("summary", "Çizelgeyi aç: " + os.length + " öğrenci, " + keys.length + " çıktı"),
        h("p.rnot", "Hücredeki sayı, öğrencinin o çıktıdaki son üç oyununda ilk denemede doğru oranıdır. Beşten az cevap “veri az” sayılır."),
        h("div.cizelge-kaydir", { tabindex: "0", role: "region", "aria-label": "Öğrenci ve çıktı çizelgesi" },
          h("table.cizelge",
            h("thead", h("tr", h("th", { scope: "col" }, "Öğrenci"), keys.map(k => h("th", { scope: "col", title: cikti(k).text }, cikti(k).code)), h("th", { scope: "col" }, "Toplam"))),
            h("tbody", os.map(o => h("tr", h("th", { scope: "row" }, o.ogrenci.ad),
              keys.map(k => { const z = hucre(o, k); return z ? h("td.du-" + z.durum, { title: DURUM[z.durum] + ", " + z.d + " / " + z.n }, z.durum === "az" ? "az" : yuzde(z.oran)) : h("td.bos", "–"); }),
              h("td.toplam", yuzde(o.oran))))))),
        h("button.go.alt.kucuk", { type: "button", onclick: indir }, "Tabloyu indir (CSV)")));
  }

  /* --- bölümler --- */
  function gonderBasla(sinifId) { hedef = sinifId; KO.evim("dersler"); }
  const turAd = t => t ? KO.duzAd(t) : "bütün sorular";
  function bolumSekme(s, R) {
    const kilit = h("label.anahtar-satir", h("input", { type: "checkbox", checked: s.kilit ? "" : null, onchange: e => { S.sinifGuncelle(s.id, { kilit: e.target.checked }); sinif(s.id, "bolumler", e.target.checked ? "Öğrenciler artık yalnızca gönderdiğin bölümleri görüyor." : "Öğrenciler bütün oyunları görebiliyor."); } }),
      h("span", h("b", "Yalnızca gönderdiğim bölümler açık olsun"), h("small", "Açıkken öğrenciler ders ve çıktı seçemez; karşılarına yalnızca gönderdiğin bölümler çıkar.")));
    const satir = z => {
      const g = z.gorev, x = cikti(g.key);
      return h("li.bolum" + (z.acik ? "" : ".kapali"),
        h("div.bolum-bas", h("span.rozet." + (z.acik ? "d-hazir" : z.durum === "doldu" ? "d-kismen" : "d-degil"), z.acik ? "Açık" : z.durum === "doldu" ? "Süresi doldu" : "Kapalı"), h("span.kod", x.code), h("span.bolum-ders", x.grade ? x.grade + ". sınıf " + x.cname : "")),
        h("p.bolum-yazi", x.text),
        h("p.bolum-ek", h("b", "Kime: "), z.kime ? sirala(z.kime, o => o.ad).map(o => o.ad).join(", ") : "bütün sınıf"),
        h("p.bolum-ek", h("b", "Son gün: "), g.bitis ? gunYaz(g.bitis) + (z.acik ? " (" + sonGun(g.bitis) + ")" : "") : "süresiz"),
        h("p.bolum-ek", "Soru türü: " + turAd(g.tur) + ". Oyun: " + (g.oyun ? oyunAd(g.oyun) : "öğrenci seçer") + ". Gönderildi: " + neZaman(g.t) + "."),
        h("p.bolum-ek", h("b", z.yapan + " / " + z.hedef + " öğrenci oynadı"), z.oran == null ? "" : ", doğru oranı " + yuzde(z.oran)),
        h("div.bolum-dug",
          z.acik ? h("button.go.alt.kucuk", { type: "button", onclick: () => { S.gorevDurum(g.id, false); sinif(s.id, "bolumler", x.code + " kapatıldı. Öğrenciler artık bu bölümü görmüyor."); } }, "Kapat")
            : h("button.go.alt.kucuk", { type: "button", onclick: () => { S.gorevDurum(g.id, true); sinif(s.id, "bolumler", x.code + " yeniden açıldı."); } }, "Yeniden aç"),
          onayli("Sil", "Bölüm silinsin mi? Sonuçlar raporda kalır.", () => { S.gorevSil(g.id); sinif(s.id, "bolumler", x.code + " silindi."); })));
    };
    return [
      h("section.rbolum.ilk",
        h("div.rbas-sar", h("h2.rbas", "Gönderilen bölümler"), h("button.go", { type: "button", onclick: () => gonderBasla(s.id) }, "Bölüm gönder")),
        h("p.rnot", "Bölüm: bir öğrenme çıktısının oyunları. Ödev gibi bütün sınıfa ya da tek öğrenciye, istersen son günüyle gönderilir. Öğrencinin sayfasında en üstte çıkar; kapattığında ya da süresi dolduğunda kaybolur."),
        R.gorevler.length ? h("ul.bolumler", R.gorevler.map(satir))
          : h("p.bilginot.yumusak", "Henüz bölüm göndermedin. “Bölüm gönder”e dokun, dersi ve öğrenme çıktısını seç, sonra “Sınıfa gönder”e bas.")),
      h("section.rbolum", kilit)];
  }

  /* --- öğrenciler --- */
  function ogrenciSekme(s, R) {
    const kutu = h("textarea.girdi", { id: "adlar", rows: "5", placeholder: "Ali K.\nEce T.\nMert" });
    const uyari = h("p.form-uyari", { role: "alert" });
    const ekle = h("form.kutucuk", { onsubmit: e => {
      e.preventDefault();
      const r = S.ogrenciEkle(s.id, kutu.value.split(/\n|,/));
      if (!r.eklenen.length && !r.atlanan.length) { uyari.textContent = "En az bir ad yaz."; kutu.focus(); return; }
      sinif(s.id, "ogrenciler", r.eklenen.length + " öğrenci eklendi." + (r.atlanan.length ? " Eklenmeyen: " + r.atlanan.join(", ") + " (ad listede var ya da sınıf dolu)." : ""));
    } },
      h("h2", "Öğrenci ekle"),
      h("label.alan", { for: "adlar" }, "Her satıra bir ad"), kutu,
      h("p.rnot", "Yalnızca ad, gerekirse soyadın ilk harfi yeter. Başka bilgi istenmez; öğrenci girerken kendi adına dokunur."),
      uyari, h("button.go", { type: "submit" }, "Ekle"));
    const liste = R.ogrenciler.slice().sort((a, b) => a.ogrenci.ad.localeCompare(b.ogrenci.ad, "tr"));
    const adDegis = (o, li) => {
      const inp = h("input.girdi", { type: "text", value: o.ad, maxlength: "28", "aria-label": o.ad + " için yeni ad" });
      const f = h("form.ad-degis", { onsubmit: e => { e.preventDefault(); S.ogrenciGuncelle(o.id, { ad: inp.value }); sinif(s.id, "ogrenciler"); } }, inp, h("button.go.kucuk", { type: "submit" }, "Kaydet"),
        h("button.metindug", { type: "button", onclick: () => sinif(s.id, "ogrenciler") }, "Vazgeç"));
      li.querySelector(".ogr-dug").replaceWith(f); inp.focus(); inp.select();
    };
    const kurumlar = S.kurumlar();
    return [
      liste.length ? h("section.rbolum.ilk", h("h2.rbas", "Öğrenciler (" + liste.length + ")"),
        h("ul.ogrliste", liste.map(z => { const o = z.ogrenci; const li = h("li.ogr",
          kisiImg(o.kisi, false, "yuz"),
          h("span.ogr-ad", h("b", o.ad), h("small", z.oyun ? z.puan + " puan, " + z.rozet.length + " rozet" : "henüz oynamadı")),
          h("span.ogr-dug",
            h("button.metindug", { type: "button", onclick: () => ogrenciRapor(s.id, o.id) }, "Rapor"),
            h("button.metindug", { type: "button", onclick: () => { S.oturumAc(o.id); ben(); } }, "Öğrenci olarak gir"),
            h("button.metindug", { type: "button", onclick: () => adDegis(o, li) }, "Adı değiştir"),
            onayli("Sil", o.ad + " silinsin mi? Sonuçları da silinir.", () => { S.ogrenciSil(o.id); sinif(s.id, "ogrenciler", o.ad + " silindi."); }))); return li; }))) : null,
      h("section.ikili", ekle,
        h("div.kutucuk", h("h2", "Sınıf ayarları"),
          kurumlar.length ? h("p.ayar", "Okul: ", h("select.girdi", { "aria-label": "Sınıfın bağlı olduğu okul", onchange: e => { S.sinifGuncelle(s.id, { kurum: e.target.value || null }); sinif(s.id, "ogrenciler", e.target.value ? "Sınıf okula bağlandı; okul paneli bu sınıfı da gösterir." : "Sınıfın okul bağlantısı kaldırıldı."); } },
            h("option", { value: "" }, "Bağlı değil"), kurumlar.map(k => h("option", { value: k.id, selected: s.kurum === k.id ? "" : null }, k.ad)))) : h("p.rnot", "Okul paneli açılınca sınıfı okula buradan bağlarsın."),
          h("p.ayar", onayli("Sınıfı sil", s.ad + " silinsin mi? Öğrenciler ve sonuçlar da silinir.", () => { S.sinifSil(s.id); ogretmen(s.ad + " silindi."); }))))];
  }

  /* --- tek öğrencinin raporu (öğretmen görür) --- */
  function ogrenciRapor(sinifId, ogrId) {
    const s = S.sinif(sinifId), o = S.ogrenci(ogrId);
    if (!s || !o) return ogretmen();
    adres("ogretmen", sinifId, "ogrenci", ogrId);
    const R = S.sinifRapor(sinifId), z = R.ogrenciler.find(x => x.ogrenci.id === ogrId), H = R.hucre[ogrId] || {};
    const rs = S.sonuclar({ ogr: ogrId }).sort((a, b) => b.t - a.t);
    const keys = Object.keys(H).sort((a, b) => H[a].oran - H[b].oran);
    const kume = { 1: [0, 0], 2: [0, 0], 3: [0, 0], b: [0, 0] };
    rs.forEach(r => { if (r.kume) [1, 2, 3].forEach(i => { if (r.kume[i]) { kume[i][0] += r.kume[i][0]; kume[i][1] += r.kume[i][1]; } }); if (r.bag) { kume.b[0] += r.bag[0]; kume.b[1] += r.bag[1]; } });
    kabuk([geri(s.ad + " raporu", () => sinif(sinifId, "rapor")),
      h("div.panel-bas", h("div.ogr-ust", kisiImg(o.kisi, false, "yuz buyuk"), h("div", h("h1", o.ad), h("p.panel-giris", s.ad + ", son oyun: " + neZaman(z.son)))))],
      h("section.karolar", { "aria-label": "Özet" }, karo(z.oyun, "oyun bitirdi"), karo(yuzde(z.oran), "doğru oranı", "ilk denemede"), karo(z.puan, "puan", z.yildiz + " yıldız"), karo(z.rozet.length + " / " + S.ROZET.length, "rozet")),
      keys.length ? h("section.rbolum", h("h2.rbas", "Çıktılara göre"),
        h("p.rnot", "En çok zorlandığı çıktı en üstte. Durum, o çıktıdaki son üç oyuna göre belirlenir."),
        h("div.rliste", keys.map(k => { const x = cikti(k), c = H[k]; return h("div.rsatir.duz",
          h("span.rsatir-ad", h("span.kod", x.code), h("span.rsatir-yazi", x.text)),
          h("span.rsatir-cubuk", durumEl(c.durum), h("small", c.oyun + " oyun, " + c.d + " / " + c.n + " doğru, son: " + neZaman(c.t)),
            c.durum === "zayif" || c.durum === "orta" ? h("button.metindug", { type: "button", onclick: e => {
              S.gorevGonder(sinifId, { key: k, ders: x.course, ogr: [ogrId], bitis: S.gunSonu(7) });
              e.currentTarget.replaceWith(h("small.gitti", { role: "status" }, "Yalnızca " + o.ad + " için gönderildi, son gün " + gunYaz(S.gunSonu(7)) + "."));
            } }, "Bu öğrenciye gönder") : null),
          h("b.rsatir-deger", c.durum === "az" ? "–" : yuzde(c.oran))); })))
        : h("section.bos-durum", h("h2", "Henüz doğruluk ölçen oyun bitirmedi"), h("p", "Hafıza Kartları, Bilgi Kartları ve Anlat Bakalım etkinlik sayılır; doğru oranına katılmaz.")),
      (Y => Y.oyun ? h("section.rbolum", h("h2.rbas", "Gelişimi"),
        h("p.rnot", "Öğrenci kendi önceki sonuçlarıyla karşılaştırılır."),
        h("div.rikili",
          h("div", h("h3.altbas", "Haftalara göre doğru oranı"), haftaGrafik(Y.haftalar, "oran"), h("p.grafik-not", "Boş sütun: o hafta doğruluk ölçen oyun bitirmedi.")),
          Y.ciktilar.length ? h("div", h("h3.altbas", "İlk oyundan son oyuna"),
            h("p.anahtar", { "aria-hidden": "true" }, h("span", h("i.nokta.ilk"), "ilk oyun"), h("span", h("i.nokta.son"), "son oyun")),
            h("div.rliste", Y.ciktilar.map(ilkSon))) : h("div", h("h3.altbas", "İlk oyundan son oyuna"), h("p.rnot", "Bir çıktıyı en az iki kez oynayınca ilk ve son sonucu burada karşılaştırılır.")))) : null)(S.yolculuk(ogrId)),
      turGrafik(kume),
      z.rozet.length ? h("section.rbolum", h("h2.rbas", "Rozetleri"), h("ul.oduller.kucuk", z.rozet.map(id => h("li.odul", odulResim(id, 56), h("b", rozet(id).ad))))) : null,
      rs.length ? h("section.rbolum", h("h2.rbas", "Son oyunlar"),
        h("ul.sonoyunlar", rs.slice(0, 12).map(r => h("li", h("span.kod", cikti(r.key).code), h("span", oyunAd(r.oyun)),
          h("span.sonoyun-sonuc", r.olc ? r.d + " / " + r.n + " doğru" : "etkinlik"), h("span.yildizlar", { "aria-label": r.y + " yıldız" }, KO.starStr(r.y)), h("small", neZaman(r.t)))))) : null);
  }

  /* ---------- okul (kurum) paneli ---------- */
  function okul(id, mesaj) {
    hedef = null;
    const kurumlar = S.kurumlar(), ku = (id && S.kurum(id)) || (kurumlar.length === 1 ? kurumlar[0] : null);
    const adGir = h("input.girdi", { type: "text", id: "oad", maxlength: "28", autocomplete: "off", placeholder: "Örnek: Kuzguncuk İlkokulu" });
    const uyari = h("p.form-uyari", { role: "alert" });
    const yeni = h("form.kutucuk", { onsubmit: e => { e.preventDefault(); if (!adGir.value.trim()) { uyari.textContent = "Okulun adını yaz."; adGir.focus(); return; } const k = S.kurumAc(adGir.value); okul(k.id, k.ad + " açıldı. Sınıfları aşağıdan bağla."); } },
      h("h2", kurumlar.length ? "Yeni okul aç" : "Okulunu aç"), h("label.alan", { for: "oad" }, "Okulun adı"), adGir, uyari, h("button.go", { type: "submit" }, "Okulu aç"));
    if (!ku) {
      adres("okul");
      return kabuk([geri("Ana sayfa", () => KO.evim()), h("h1", "Okul paneli"), h("p.panel-giris", "Okul müdürü bütün sınıfların raporunu tek ekranda görür.")],
        mesaj ? h("p.bildirim", { role: "status" }, mesaj) : null,
        kurumlar.length ? h("section", h("div.bolbas", h("div", h("h2", "Okullar"))), h("div.sinifizgara", kurumlar.map(k => h("button.sinifkart", { type: "button", onclick: () => okul(k.id) },
          h("span.sinifkart-ust", h("b", k.ad), k.ornek ? h("span.etiket", "Örnek") : null), h("span.sinifkart-alt", S.siniflar().filter(s => s.kurum === k.id).length + " sınıf"))))) : null,
        h("section.ikili", yeni, h("div.kutucuk.ornek", h("h2", "Nasıl çalışır?"),
          h("p", "Okul açılınca bir okul kodu verilir. Öğretmenler sınıflarını bu okula bağlar; müdür her sınıfın raporunu, okul genelinde zorlanılan çıktıları ve sınıflar arası farkı buradan izler."),
          S.ornekVar() ? null : h("button.go.alt", { type: "button", onclick: () => { const a = S.ornekKur(ornekCiktilar()); okul(a.kurum.id, "Örnek okul yüklendi. Adlar ve sonuçlar uydurmadır."); } }, "Örnek okulu yükle"))),
        h("section.gecis", h("button.metindug", { type: "button", onclick: () => ogretmen() }, "Öğretmen paneline geç")));
    }
    adres("okul", ku.id);
    const K = S.kurumRapor(ku.id), bagsiz = S.siniflar().filter(s => !s.kurum);
    const baglar = bagsiz.length ? h("section.rbolum", h("h2.rbas", "Bu cihazdaki bağlı olmayan sınıflar"),
      h("ul.ogrliste", bagsiz.map(s => h("li.ogr", h("span.ogr-ad", h("b", s.ad), h("small", s.duzey + ". sınıf")),
        h("span.ogr-dug", h("button.go.alt.kucuk", { type: "button", onclick: () => { S.sinifGuncelle(s.id, { kurum: ku.id }); okul(ku.id, s.ad + " okula bağlandı."); } }, "Okula bağla")))))) : null;
    const ust = [geri(kurumlar.length > 1 ? "Okullar" : "Ana sayfa", () => kurumlar.length > 1 ? okul(null) : KO.evim()),
      h("div.panel-bas", h("div", h("h1", ku.ad, ku.ornek ? h("span.etiket", "Örnek veri") : null), h("p.panel-giris", "Okul paneli: " + K.siniflar.length + " sınıf, " + K.ogrenci + " öğrenci")),
        h("div.kodkutu", h("small", "Okul kodu"), h("b", S.kodYaz(ku.kod))))];
    if (!K.siniflar.length) return kabuk(ust, mesaj ? h("p.bildirim", { role: "status" }, mesaj) : null,
      h("section.bos-durum", h("h2", "Bu okula bağlı sınıf yok"), h("p", "Öğretmen, sınıf sayfasındaki “Öğrenciler” sekmesinden sınıfını okula bağlar.")), baglar,
      h("section.gecis", onayli("Okulu sil", ku.ad + " silinsin mi? Sınıflar silinmez.", () => { S.kurumSil(ku.id); okul(null, ku.ad + " silindi."); })));
    const enZor = K.ciktilar.filter(c => c.n >= 20).slice(0, 6);
    kabuk(ust, mesaj ? h("p.bildirim", { role: "status" }, mesaj) : null,
      h("section.karolar", { "aria-label": "Özet" },
        karo(K.siniflar.length, "sınıf", K.ogrenci + " öğrenci"),
        karo(K.etkin, "öğrenci bu hafta oynadı", K.ogrenci ? yuzde(K.etkin / K.ogrenci) : ""),
        karo(K.oyun, "oyun bitirildi"),
        karo(yuzde(K.oran), "okul ortalaması", "ilk denemede doğru")),
      h("section.rbolum", h("h2.rbas", "Sınıflara göre"),
        h("p.rnot", "Çubuk, sınıfın ilk denemede doğru oranıdır. Sınıfa dokununca o sınıfın raporu açılır."),
        h("div.rliste", K.siniflar.map(r => h("button.rsatir.sinifsatir", { type: "button", onclick: () => sinif(r.sinif.id, "rapor") },
          h("span.rsatir-ad", h("b.sinif-ad", r.sinif.ad), h("span.rsatir-yazi", (r.sinif.ogretmen || "Öğretmen adı yazılmadı") + ", " + r.ogrenciSay + " öğrenci")),
          h("span.rsatir-cubuk", h("span.olcer-iz", { "aria-hidden": "true" }, r.oran == null ? null : h("i", { style: "width:" + Math.max(2, Math.round(r.oran * 100)) + "%" })),
            h("small", r.etkin + " öğrenci bu hafta oynadı, " + r.oyun + " oyun" + (r.eksikler.length ? ", " + r.eksikler.length + " çıktıda eksik" : ""))),
          h("b.rsatir-deger", yuzde(r.oran)))))),
      K.sinifSira.some(x => x.sira) ? h("section.rbolum", h("h2.rbas", "Sınıf sıralaması"),
        h("p.rnot", "Bu hafta öğrenci başına toplanan puana göre; kalabalık sınıf öne geçmez. Her pazartesi sıfırdan başlar."),
        h("ol.sira-liste", K.sinifSira.filter(x => x.sira).map(x => h("li.sira", h("b.sira-no", x.sira + "."), h("span.sira-ad", x.sinif.ad, h("small", x.etkin + " / " + x.ogrenci + " öğrenci bu hafta oynadı")),
          h("span.sira-puan", h("b", String(x.ort)), " puan")))) ) : null,
      enZor.length ? h("section.rbolum", h("h2.rbas", "Okul genelinde en çok zorlanılan çıktılar"),
        h("div.rliste", enZor.map(c => { const x = cikti(c.key); return h("div.rsatir.duz",
          h("span.rsatir-ad", h("span.kod", x.code), h("span.rsatir-yazi", x.text)),
          h("span.rsatir-cubuk", h("span.olcer-iz", { "aria-hidden": "true" }, h("i", { style: "width:" + Math.max(2, Math.round(c.oran * 100)) + "%" })),
            h("small", c.sinif + " sınıf, " + c.oynayan + " öğrenci" + (c.eksikSinif.length ? ". Eksik görülen: " + c.eksikSinif.join(", ") : ""))),
          h("b.rsatir-deger", yuzde(c.oran))); }))) : null,
      h("div.rikili",
        h("section.rbolum", h("h3.altbas", "Sınıf düzeyine göre"), h("div.olcerler", K.duzeyler.map(z => olcer(z.duzey + ". sınıf", z.d, z.n, z.sinif + " sınıf, " + z.ogrenci + " öğrenci")))),
        h("section.rbolum", h("h3.altbas", "Derslere göre"), h("div.olcerler", K.dersler.map(z => olcer(dersAd(z.ders) || z.ders, z.d, z.n))))),
      h("div.rikili", turGrafik(K.kume), h("section.rbolum", h("h3.altbas", "Son 14 gün"), gunGrafik(K.gunler.slice(-14)))),
      baglar,
      h("section.gecis", h("button.metindug", { type: "button", onclick: () => ogretmen() }, "Öğretmen paneline geç"),
        onayli("Okulu sil", ku.ad + " silinsin mi? Sınıflar silinmez.", () => { S.kurumSil(ku.id); okul(null, ku.ad + " silindi."); })));
  }

  /* ---------- öğrenci: giriş ---------- */
  function giris() {
    hedef = null;
    adres("sinif");
    const inp = h("input.kodgir", { type: "text", id: "kod", maxlength: "7", autocomplete: "off", autocapitalize: "characters", spellcheck: "false", placeholder: "KTR 482", "aria-describedby": "kod-not" });
    const uyari = h("p.form-uyari", { role: "alert" });
    inp.addEventListener("input", () => { const k = S.kodDuz(inp.value); inp.value = k.length > 3 ? k.slice(0, 3) + " " + k.slice(3) : k; uyari.textContent = ""; });
    const buCihaz = S.siniflar().filter(s => S.ogrenciler(s.id).length);
    kabuk([geri("Ana sayfa", () => KO.evim()), h("h1", "Sınıfa gir"), h("p.panel-giris", "Öğretmeninin verdiği sınıf kodunu yaz.")],
      h("section.girisbol",
        h("form.kutucuk", { onsubmit: e => {
          e.preventDefault();
          const s = S.sinifKod(inp.value);
          if (!s) { uyari.textContent = S.kodDuz(inp.value).length < 6 ? "Kod altı karakterdir: üç harf, üç rakam." : "Bu kodla bir sınıf bulunamadı. Kodu öğretmenine sor."; inp.focus(); return; }
          adSec(s);
        } }, h("label.alan", { for: "kod" }, "Sınıf kodu"), inp, h("p.rnot", { id: "kod-not" }, "Üç harf, üç rakam. Örnek: KTR 482"), uyari, h("button.go.big", { type: "submit" }, "Devam")),
        buCihaz.length ? h("div.kutucuk.ornek", h("h2", "Bu cihazdaki sınıflar"), h("p", "Deneme sürümünde sınıflar yalnızca açıldıkları cihazda bulunur."),
          h("div.suzgec", buCihaz.map(s => h("button.suz", { type: "button", onclick: () => adSec(s) }, s.ad, h("span.suz-say", S.kodYaz(s.kod)))))) : null));
    inp.focus();
  }
  function adSec(s) {
    const os = sirala(S.ogrenciler(s.id), o => o.ad);
    kabuk([geri("Sınıf kodu", giris), h("h1", s.ad), h("p.panel-giris", "Adına dokun.")],
      os.length ? h("section.girisbol", h("div.adizgara", os.map(o => h("button.adkart", { type: "button", onclick: () => { S.oturumAc(o.id); KO.beep(true); ben(true); } }, kisiImg(o.kisi), h("b", o.ad)))))
        : h("section.bos-durum", h("h2", "Bu sınıfta henüz öğrenci yok"), h("p", "Öğretmenin seni listeye eklediğinde adın burada çıkar.")));
  }

  /* ---------- öğrenci: sayfam ---------- */
  // Öğrencinin açık bölümleri: kendisine özel gönderilenler önce, sonra bütün sınıfa gönderilenler; yenisi üstte.
  const acikGorevler = (s, ogrId) => S.gorevler(s.id, true, ogrId).sort((a, b) => !!b.ogr - !!a.ogr || b.t - a.t);
  function gorevKart(g, o) {
    const x = cikti(g.key), rs = S.sonuclar({ ogr: o.id, gorev: g.id }), en = rs.reduce((m, r) => Math.max(m, r.y), 0);
    return h("button.gorevkart" + (rs.length ? ".bitti" : ""), { type: "button", onclick: () => KO.gorevAc(x, g.tur, g.oyun) },
      h("span.gorevkart-ust", h("span.kod", x.cname || x.code), g.ogr ? h("span.etiket", "Sana özel") : null, rs.length ? h("span.yildizlar", { "aria-label": "En iyi sonucun: " + en + " yıldız" }, KO.starStr(en)) : h("span.etiket.yeni", "Yeni")),
      h("b", x.text),
      h("small", (g.oyun ? oyunAd(g.oyun) : g.tur ? KO.duzAd(g.tur) + " soruları" : "Oyununu sen seç") + (g.bitis ? ". Son gün: " + sonGun(g.bitis) : "")),
      h("span.gorevkart-git", simge("oynat"), rs.length ? "Yeniden oyna" : "Oyna"));
  }
  function ben(yeniGiris) {
    const ot = S.oturum();
    if (!ot) return giris();
    hedef = null;
    adres("ben");
    const o = ot.ogrenci, s = ot.sinif, z = S.ogrenciOzet(o.id), gs = acikGorevler(s, o.id);
    let secici = null;
    const kisiAc = () => {
      if (secici.firstChild) return secici.replaceChildren();
      secici.replaceChildren(h("div.adizgara.kisisec", KO.KISI.map(k => h("button.adkart" + (k.id === o.kisi ? ".on" : ""), { type: "button", "aria-pressed": String(k.id === o.kisi),
        onclick: () => { S.ogrenciGuncelle(o.id, { kisi: k.id }); ben(); } }, kisiImg(k.id), h("b", k.ad)))));
      secici.querySelector(".on, button").focus();
    };
    secici = h("div.kisisec-sar");
    kabuk([h("div.ben-ust", kisiImg(o.kisi, yeniGiris, "ben-resim"),
        h("div", h("h1", "Merhaba, " + o.ad), h("p.panel-giris", s.ad),
          h("p.ben-sayilar", h("span", h("b", String(z.puan)), " puan"), h("span", h("b", String(z.yildiz)), " yıldız"), h("span", h("b", z.rozet.length + " / " + S.ROZET.length), " rozet"))))],
      h("section.rbolum.ilk", h("h2.rbas", "Öğretmenimin gönderdikleri"),
        gs.length ? h("div.gorevizgara", gs.map(g => gorevKart(g, o))) : h("p.bilginot.yumusak", "Şimdilik gönderilen bölüm yok." + (s.kilit ? " Öğretmenin gönderince burada çıkar." : " İstersen kendin bir oyun seç.")),
        s.kilit ? null : h("button.go.alt", { type: "button", onclick: () => KO.evim("dersler") }, "Kendim oyun seçeyim")),
      yolBolum(o),
      s.siralama === false ? null : siraBolum(s, o.id, false),
      h("section.rbolum", h("h2.rbas", "Rozetlerim"),
        h("ul.oduller", S.ROZET.map(r => { const var_ = z.rozet.includes(r.id); return h("li.odul" + (var_ ? "" : ".yok"), odulResim(r.id, 96), h("b", r.ad), h("small", var_ ? "Kazandın" : r.nasil)); }))),
      h("section.gecis", h("button.metindug", { type: "button", "aria-expanded": "false", onclick: e => { kisiAc(); e.currentTarget.setAttribute("aria-expanded", String(!!secici.firstChild)); } }, "Karakterimi değiştir"),
        h("button.metindug", { type: "button", onclick: () => { S.oturumKapat(); KO.evim(); } }, "Çıkış"),
        secici));
  }

  /* ---------- ana sayfa ve oyun ekranı için parçalar ---------- */
  // Üst çubuktaki düğme: oturum açıksa öğrencinin karakteri ve adı, değilse öğretmen paneli.
  function ustDugme() {
    const ot = S.oturum();
    return ot ? h("button.ustkisi", { type: "button", onclick: () => ben(), "aria-label": ot.ogrenci.ad + ": sayfam" }, kisiImg(ot.ogrenci.kisi), h("span", ot.ogrenci.ad))
      : h("button.ustdug", { type: "button", onclick: () => ogretmen() }, "Öğretmen");
  }
  // Ana sayfanın başındaki bant: öğrenci oturumu, bölüm gönderme modu ya da sınıf moduna girişler.
  function evBandi() {
    const ot = S.oturum();
    if (ot) {
      const gs = acikGorevler(ot.sinif, ot.ogrenci.id), z = S.ogrenciOzet(ot.ogrenci.id), bekleyen = gs.filter(g => !S.sonuclar({ ogr: ot.ogrenci.id, gorev: g.id }).length).length;
      return h("section.ogrbant", { "aria-label": "Sınıf" },
        h("div.ogrbant-kim", kisiImg(ot.ogrenci.kisi, false, "yuz buyuk"), h("div", h("b", "Merhaba, " + ot.ogrenci.ad), h("small", ot.sinif.ad + ", " + z.puan + " puan, " + z.rozet.length + " rozet"))),
        h("p.ogrbant-yazi", gs.length ? (bekleyen ? "Öğretmeninin gönderdiği " + bekleyen + " yeni bölüm var." : "Gönderilen bölümlerin hepsini oynadın.") : "Şimdilik gönderilen bölüm yok."),
        h("button.go", { type: "button", onclick: () => ben() }, gs.length ? "Bölümlerime git" : "Sayfam"));
    }
    if (hedef && S.sinif(hedef)) return h("section.ogrbant.gonderim", { "aria-label": "Bölüm gönderme" },
      h("p.ogrbant-yazi", h("b", S.sinif(hedef).ad + " için bölüm seçiyorsun. "), "Dersi, temayı ve öğrenme çıktısını seç; oyunların üstünde “Sınıfa gönder” çıkar."),
      h("button.go.alt", { type: "button", onclick: () => sinif(hedef, "bolumler") }, "Sınıfa dön"));
    return h("section.ogrbant.giris-bant", { "aria-label": "Sınıf modu" },
      h("p.ogrbant-yazi", h("b", "Sınıf modu deneniyor. "), "Öğretmen sınıf açar, bölüm gönderir, raporu izler; öğrenci sınıf koduyla girer, puan ve rozet kazanır."),
      h("div.ogrbant-dug", h("button.go", { type: "button", onclick: giris }, "Sınıfa gir"), h("button.go.alt", { type: "button", onclick: () => ogretmen() }, "Öğretmen paneli"), h("button.go.alt", { type: "button", onclick: () => okul() }, "Okul paneli")));
  }
  /* Öğretmen için: seçili çıktının oyunlarının üstünde "Sınıfa gönder" kutusu. o: çıktının oyun nesnesi (soru türü seçimi o.duz içinde). */
  function gonderKutusu(o) {
    if (S.oturum()) return null;
    const siniflar = benimSiniflar();
    if (!siniflar.length) return null;
    let sec = (hedef && siniflar.find(s => s.id === hedef)) || siniflar[0];
    const oyunSec = h("select.girdi", { id: "goyun" }, h("option", { value: "" }, "Öğrenci seçsin"), KO.fits(o).map(g => h("option", { value: g.id }, g.name)));
    const durum = h("p.gonder-durum", { role: "status" });
    const sinifSec = siniflar.length > 1 ? h("select.girdi", { id: "gsinif", onchange: e => { sec = siniflar.find(s => s.id === e.target.value) || sec; kimeDoldur(); ciz(); } }, siniflar.map(s => h("option", { value: s.id, selected: s === sec ? "" : null }, s.ad))) : null;
    const kimeSec = h("select.girdi", { id: "gkime" });
    const kimeDoldur = () => kimeSec.replaceChildren(h("option", { value: "" }, "Bütün sınıf"), ...sirala(S.ogrenciler(sec.id), x => x.ad).map(x => h("option", { value: x.id }, x.ad)));
    const gunSec = h("select.girdi", { id: "ggun" }, [["", "Süresiz"], ["0", "Bugün"], ["1", "Yarın"], ["3", "Üç gün"], ["7", "Bir hafta"]].map(([v, ad]) => h("option", { value: v }, ad)));
    kimeDoldur();
    const dug = h("button.go", { type: "button", onclick: () => {
      const kim = kimeSec.value ? S.ogrenci(kimeSec.value) : null;
      const g = S.gorevGonder(sec.id, { key: o.key, ders: o.course, tur: o.duz || "", oyun: oyunSec.value, ogr: kim ? [kim.id] : null, bitis: gunSec.value === "" ? null : S.gunSonu(+gunSec.value) });
      if (g) { ciz(o.code + ", " + (kim ? kim.ad + " için" : sec.ad + " sınıfına") + " gönderildi" + (g.bitis ? "; son gün " + gunYaz(g.bitis) : "") + "."); KO.beep(true); }
    } }, "Gönder");
    function ciz(mesaj) {
      const acik = S.gorevler(sec.id, true).filter(g => g.key === o.key);
      durum.replaceChildren(mesaj ? h("b", mesaj + " ") : "", acik.length ? h("span", sec.ad + " sınıfında bu çıktıdan " + acik.length + " bölüm açık. ") : "",
        mesaj || acik.length ? h("button.metindug", { type: "button", onclick: () => sinif(sec.id, "bolumler") }, "Bölümleri gör") : "");
    }
    ciz();
    return h("div.gonder", { role: "group", "aria-label": "Sınıfa gönder" },
      h("div.gonder-bas", h("b", "Bu bölümü sınıfa gönder"), h("small", "Soru türü: " + (o.duz ? KO.duzAd(o.duz) : "bütün sorular") + (o.say ? ". Değiştirmek için aşağıdan soru türünü seç." : "."))),
      h("div.gonder-alan", sinifSec ? h("label", { for: "gsinif" }, "Sınıf", sinifSec) : h("span.gonder-sinif", "Sınıf", h("b", sec.ad)),
        h("label", { for: "gkime" }, "Kime", kimeSec), h("label", { for: "goyun" }, "Oyun", oyunSec), h("label", { for: "ggun" }, "Son gün", gunSec), dug),
      durum);
  }
  /* Kilitli sınıfta öğrenci yalnızca gönderilen bölümleri görür.
     kilitli(): oturum açık ve sınıf kilitli mi;  gorevVar(key): o çıktıda açık bölüm var mı;
     kisit(o): o çıktıda izinli soru türü ve şablonlar ({ turSabit, oyunlar: Set | null }) ya da kısıt yoksa null. */
  const kilitli = () => { const ot = S.oturum(); return !!(ot && ot.sinif.kilit); };
  const gorevVar = key => { const ot = S.oturum(); return !!ot && S.gorevler(ot.sinif.id, true, ot.ogrenci.id).some(g => g.key === key); };
  function kisit(o) {
    if (!kilitli()) return null;
    const ot = S.oturum(), gs = S.gorevler(ot.sinif.id, true, ot.ogrenci.id).filter(g => g.key === o.key);
    const turSerbest = gs.some(g => !g.tur), uyan = gs.filter(g => !g.tur || g.tur === (o.duz || ""));
    return { turSabit: !turSerbest, turler: gs.map(g => g.tur), oyunlar: uyan.some(g => !g.oyun) ? null : new Set(uyan.map(g => g.oyun)) };
  }
  // Kilitli sınıfta çıktı sayfasının üstü: kapak yerine dar başlık ve geri dönüş.
  const darKapak = () => h("header.kapak.dar", h("i.kapak-daire", { "aria-hidden": "true" }), h("div.sar", KO.topbar(), h("div.panel-ust", geri("Bölümlerim", () => ben()))));
  /* Oyun bitince (app.js finish): oturum açıksa sonucu yazar, bitiş kartına eklenecek parçayı döndürür. */
  function sonuc(g, o, score, total, stars, olc) {
    if (!S.oturum()) return null;
    const say = olc && olc.n ? olc : null;
    const r = S.sonucYaz({ key: o.key, ders: o.course, oyun: g.id, tur: o.duz || "", d: say ? say.d : score, n: say ? say.n : total, y: stars, olc: g.olcmez ? 0 : 1, kume: say ? say.l : null, bag: say ? say.b : null });
    if (!r) return null;
    return h("div.kazanc", { role: "status" },
      h("p.kazanc-puan", h("b", "+" + r.puan + " puan"), h("span", "Toplam " + r.toplam), r.gorev ? h("span.etiket.yeni", "Bölüm tamam") : null),
      r.yeni.length ? h("ul.oduller.kucuk", r.yeni.map(id => h("li.odul.yeni", odulResim(id, 64), h("b", rozet(id).ad), h("small", "Yeni rozet")))) : null);
  }

  /* ---------- adres ---------- */
  function ac(p) {
    if (p[0] === "ogretmen") return p[2] === "ogrenci" && p[3] ? ogrenciRapor(p[1], p[3]) : p[1] ? sinif(p[1], p[2]) : ogretmen();
    if (p[0] === "okul") return okul(p[1]);
    if (p[0] === "sinif") return giris();
    if (p[0] === "ben") return ben();
    return false;
  }
  return { ac, YOL: ["ogretmen", "okul", "sinif", "ben"], ustDugme, evBandi, gonderKutusu, kilitli, gorevVar, kisit, darKapak, sonuc, ben, ogretmen };
};
