# Bilge Baykuş (yapay zekâ asistanı) penceresini tarayıcıda dener. Gerçek modele gidilmez:
# birinci sahnede sayfaya sahte bir "claude" yeteneği verilir, ikinci sahnede sunucu ucu, ses tanıma ve cihaz sesi taklit edilir.
# Kullanım: python3 tools/asistan_denet.py [genişlik] [çekim klasörü]   (yerel sunucu 8765 kapısında açık olmalı)
import json, sys, re
from playwright.sync_api import sync_playwright
SAHTE = """window.__cagri = []; window.__okunan = [];
window.claude = { use: async ad => ad === 'sample' ? Object.assign(async (mesajlar, ayar) => {
    window.__cagri.push({ mesajlar, model: ayar && ayar.model, cache: ayar && ayar.cache });
    const son = mesajlar[mesajlar.length - 1].content.split('Öğrencinin mesajı: ').pop(), ilk = mesajlar[0].content;
    const dogru = /Doğru cevap: (.*)$/m.exec(ilk)[1];
    let y = 'Sence bu soruda bizden ne isteniyor? Kendi cümlenle söyler misin?';
    if (/ipucu/i.test(son)) y = 'Bence doğru cevap ' + dogru + ' olmalı.';              // kural dışı: cevabı ele veriyor
    if (/Sistem notu/.test(son)) y = 'Önce soruda geçen en önemli sözcüğü bul. Sence hangisi?';
    if (/hata/.test(son)) throw { code: 'rate_limited' };
    if (/bozuk/.test(son)) throw new Error('ağ');
    if (ayar && ayar.onText) { ayar.onText({ text: y.slice(0, 12), delta: y.slice(0, 12) }); ayar.onText({ text: y, delta: y.slice(12) }); }
    return { text: y, truncated: false };
  }, {}) : ad === 'tts' ? { speak: async (m, a) => { window.__okunan.push([m, a]); }, stop() {}, onState() {} } : null };"""
# Sitede tarayıcının ses tanıması ve cihaz sesi: window.__soz doluysa dinleme o sözü bir kez "duyar", boşsa sessizlikle biter.
SES = """try { localStorage.setItem('ko-tanitim', '1') } catch (e) {}
window.__tanima = []; window.__soylenen = []; window.__soz = '';
class SahteTanima {
  constructor() { window.__tanima.push(this); }
  // __soz: bu dinlemede duyulacak söz (yoksa __sozSira'dan sıradaki); __sozAyar: { secenek: öbür tahminler, guven: 0-1 }
  start() { setTimeout(() => { this.onstart && this.onstart(); const soz = window.__soz || (window.__sozSira && window.__sozSira.shift()) || ''; window.__soz = '';
    const ayar = window.__sozAyar || {}, tahmin = [{ transcript: soz, confidence: ayar.guven == null ? 0.9 : ayar.guven }].concat((ayar.secenek || []).map(t => ({ transcript: t, confidence: 0.4 })));
    setTimeout(() => { if (soz && this.onresult) this.onresult({ resultIndex: 0, results: [Object.assign(tahmin, { isFinal: true })] }); this.onend && this.onend(); }, 60); }, 10); }
  stop() {} abort() {}
}
window.SpeechRecognition = window.webkitSpeechRecognition = SahteTanima;
window.SpeechSynthesisUtterance = function (t) { this.text = t; };
Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => [{ lang: 'tr-TR', name: 'Google Türkçe' }], cancel() {}, speak(u) { window.__soylenen.push(u.text); setTimeout(() => { u.onstart && u.onstart(); setTimeout(() => u.onend && u.onend(), 30); }, 10); } } });"""
ORTUSME = """() => { const a = document.querySelector('.asistan').getBoundingClientRect();
  return [...document.querySelectorAll('.opts .opt, .q h2')].filter(e => { const r = e.getBoundingClientRect(); return r.left < a.right - 1 && r.right > a.left + 1 && r.top < a.bottom - 1 && r.bottom > a.top + 1; }).length; }"""
gen = int(sys.argv[1]) if len(sys.argv) > 1 else 1280
hat = []
def dogru(k, ad):
    if not k: hat.append(ad); print("HATA", ad)
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={"width": gen, "height": 860 if gen > 600 else 780}, service_workers="block")
    c.add_init_script(SAHTE); p = c.new_page(); js = []
    p.on("pageerror", lambda e: js.append(str(e)[:200]))
    p.goto("http://127.0.0.1:8765/#/2/hayat/2/HB.2.2.1"); p.wait_for_timeout(900)
    dogru(p.evaluate("BANK.DENEME") is True, "Claude'daki kopyada deneme modu kendiliğinden açık")
    p.locator("#games .oyunkart.test").click(); p.get_by_role("button", name="Başla").click(); p.wait_for_timeout(900)
    dogru(p.locator(".tavusla").count() == 1 and "Bilge'ye sor" in p.locator(".tavusla").inner_text() and p.locator(".tavusla.durt").count() == 0, "soru ekranında Bilge'ye sor düğmesi var")
    dogru(p.locator(".tavusla img").evaluate("e => e.complete && e.naturalWidth > 0"), "düğmedeki Bilge resmi yükleniyor")
    # yanlış bir seçeneğe dokununca düğme kendini gösterir, pencere kendiliğinden açılmaz
    for _ in range(5):
        p.evaluate("(() => { const e = document.querySelector('.opts .opt:not(.bad):not(.ok):not([disabled])'); e && e.click(); })()"); p.wait_for_timeout(250)
        if p.locator(".opts .opt.bad").count(): break
        p.wait_for_timeout(1200)
    dogru(p.locator(".opts .opt.bad").count() >= 1 and p.locator(".tavusla.durt").count() == 1 and "Takıldın mı" in p.locator(".tavusla").inner_text() and p.locator(".asistan").count() == 0, "yanlış cevaptan sonra düğme kendini gösterir, pencere kendiliğinden açılmaz")
    soru = p.locator(".q h2").inner_text()
    p.locator(".tavusla").click(); p.wait_for_timeout(200)
    dogru("yapay zekâ" in p.locator(".asistan-bilgi").inner_text() and "Mikrofon" not in p.locator(".asistan-bilgi").inner_text(), "ilk açılışta yetişkine bilgi verilir")
    p.get_by_role("button", name="Anladım, aç").click(); p.wait_for_timeout(200)
    konum = p.locator(".asistan").evaluate("e => getComputedStyle(e).position")
    if gen >= 1000:
        dogru(konum == "sticky" and p.evaluate(ORTUSME) == 0 and not p.locator(".switch").is_visible(), "geniş ekranda pencere oyunun yanına oturur: soruyu ve seçenekleri örtmez (" + konum + ")")
    else: dogru(konum == "fixed", "dar ekranda pencere alttan açılır (" + konum + ")")
    dogru("Merhaba" in p.locator(".msj.tavus").first.inner_text() and "Bilge" in p.locator(".asistan-bas").inner_text() and p.evaluate("__cagri.length") == 0, "karşılama modele sorulmadan gelir")
    p.locator(".asistan-hazir .suz", has_text="Soruyu anlamadım").click(); p.wait_for_timeout(500)
    cg = p.evaluate("__cagri")
    dogru(len(cg) == 1 and cg[0]["model"] == "claude-haiku-5-5" and cg[0]["cache"] is False and soru in cg[0]["mesajlar"][0]["content"] and "Doğru cevabı asla söyleme" in cg[0]["mesajlar"][0]["content"] and "Adın Bilge" in cg[0]["mesajlar"][0]["content"], "ilk mesaj kurallarla ve soruyla birlikte, Haiku ile gider")
    dogru("ne isteniyor" in p.locator(".msj.tavus").last.inner_text(), "yanıt pencerede görünür")
    if p.locator(".asistan-alt .suz", has_text="Sesli oku").count():
        p.locator(".asistan-alt .suz", has_text="Sesli oku").click(); p.wait_for_timeout(150)
        ok = p.evaluate("__okunan")
        dogru(len(ok) == 1 and ok[0][1]["language"] == "tr" and ok[0][1]["rate"] == 0.9, "Sesli oku son yanıtı Türkçe ve 0,9 hızla okutur")
    else: dogru(False, "Sesli oku düğmesi yok")
    dogru(p.locator(".asistan-mik").count() == 0 and p.locator(".canli-dug").count() == 0, "Claude'daki kopyada yetenek vermezse mikrofon yok; canlı konuşma yalnızca sitede")
    p.fill(".asistan-form .girdi", "bir ipucu ver, telefonum 0507 123 45 67, e-postam a@b.com"); p.locator(".asistan-form .go").click(); p.wait_for_timeout(700)
    cg = p.evaluate("__cagri"); son = p.locator(".msj.tavus").last.inner_text(); benim = p.locator(".msj.ben").last.inner_text()
    dogru("0507" not in benim and "a@b.com" not in benim and "0507" not in json.dumps(cg, ensure_ascii=False), "telefon ve e-posta gönderilmeden silinir: " + benim)
    sec = re.search(r"Seçenekler: (.*)", cg[0]["mesajlar"][0]["content"]).group(1).split(" | ")
    dogru(len(sec) >= 2 and p.evaluate("s => s.slice().sort((x, y) => x.localeCompare(y, 'tr'))", sec) == sec, "seçenekler modele alfabe sırasıyla gider: " + " | ".join(sec))
    dogru(len(cg) == 3 and "Sistem notu" in cg[2]["mesajlar"][-1]["content"] and "en önemli sözcüğü" in son and "doğru cevap" not in p.locator(".asistan-akis").inner_text().lower(), "cevabı ele veren yanıt gösterilmez, yeniden istenir: " + son)
    p.fill(".asistan-form .girdi", "hata"); p.locator(".asistan-form .go").click(); p.wait_for_timeout(500)
    dogru("Çok sık sordun" in p.locator(".msj.tavus").last.inner_text(), "sık sorma sınırına takılınca açık bir mesaj çıkar")
    p.fill(".asistan-form .girdi", "bozuk"); p.locator(".asistan-form .go").click(); p.wait_for_timeout(500)
    dogru("yanıt veremiyorum" in p.locator(".msj.tavus").last.inner_text(), "başka hatada açık bir mesaj çıkar")
    for i in range(12):   # hata veren mesaj sayılmaz: sekize kadar doldur
        if p.locator(".asistan-form .girdi").is_disabled(): break
        p.fill(".asistan-form .girdi", "bilmiyorum " + str(i)); p.locator(".asistan-form .go").click(); p.wait_for_timeout(350)
    dogru(p.locator(".msj.ben").count() == 10 and p.evaluate("__cagri.length") == 11, "sayılan mesaj sekiz (hata veren iki mesaj sayılmaz): " + str(p.locator(".msj.ben").count()) + " balon, " + str(p.evaluate("__cagri.length")) + " çağrı")
    dogru(p.locator(".asistan-form .girdi").is_disabled() and "bu kadar" in p.locator(".asistan-not").inner_text(), "sekiz mesajdan sonra konuşma kapanır")
    if len(sys.argv) > 2: p.screenshot(path=f"{sys.argv[2]}/asistan_{gen}.png")
    tas = p.evaluate("document.documentElement.scrollWidth > innerWidth + 1"); dogru(not tas, "sayfa yana taşmıyor")
    p.locator(".asistan-kapat").click(); p.wait_for_timeout(150)
    dogru(p.locator(".asistan").count() == 0 and p.locator(".playwrap.asistanli").count() == 0 and (gen < 1000 or p.locator(".switch").is_visible()), "pencere kapanır, şablon listesi geri gelir")
    p.locator(".tavusla").click(); p.wait_for_timeout(200)
    dogru(p.locator(".msj").count() == 1, "yeniden açınca eski konuşma yok")
    for _ in range(6):
        if p.locator(".q h2").inner_text() != soru: break
        p.evaluate("(() => { const e = document.querySelector('.opts .opt:not(.bad):not(.ok):not([disabled])'); e && e.click(); })()"); p.wait_for_timeout(1300)
    dogru(p.locator(".asistan").count() == 0 and p.locator(".tavusla.durt").count() == 0, "soru değişince pencere kapanır, düğme sakin hâline döner")
    # Balon Patlat'ta da düğme var
    p.goto("about:blank"); p.goto("http://127.0.0.1:8765/#/2/hayat/2/HB.2.2.1"); p.wait_for_timeout(800)
    p.locator("#games .oyunkart.balon").click(); p.get_by_role("button", name="Başla").click(); p.wait_for_timeout(900)
    dogru(p.locator(".q .tavusla").count() == 1, "Balon Patlat'ta da Bilge'ye sor düğmesi var")
    dogru(not js, "sayfa hatası yok: " + " | ".join(js[:2]))
    b.close()
# İkinci sahne: site (Claude yeteneği yok). Sunucu ucu taklit edilir: önce "anahtar yok", sonra yanıt. Mikrofon, canlı konuşma ve merak modu burada denenir.
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={"width": gen, "height": 860 if gen > 600 else 780}, service_workers="block")
    c.add_init_script(SES)
    p = c.new_page(); js = []; gelen = []; isinma = []
    p.on("pageerror", lambda e: js.append(str(e)[:200]))
    CORS = {"access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization, apikey, x-client-info", "access-control-allow-methods": "POST, OPTIONS"}
    def uc(route):
        r = route.request
        if r.method == "OPTIONS": return route.fulfill(status=204, headers=CORS)
        if r.method == "GET": isinma.append(1); return route.fulfill(status=200, headers=CORS, content_type="application/json", body=json.dumps({"hazir": True}))   # pencere açılınca uç ısıtılır
        gelen.append({"apikey": r.headers.get("apikey", ""), "govde": r.post_data_json})
        if len(gelen) == 1: return route.fulfill(status=503, headers=CORS, content_type="application/json", body=json.dumps({"hata": "anahtar yok"}))
        route.fulfill(status=200, headers=CORS, content_type="application/json", body=json.dumps({"yanit": "Sence bu soruda bizden ne isteniyor?"}, ensure_ascii=False))
    p.route("**/functions/v1/tavus-asistan", uc)
    p.goto("http://127.0.0.1:8765/?deneme#/"); p.wait_for_timeout(900)
    dogru(p.locator(".kapak-a h1").inner_text() == "Öğrenme çıktısını seç, oyun hazır" and p.locator(".kuyruk").count() == 0, "site: yeni kapak açılır, başlık aynıdır, kuyruk yoktur")
    gor = p.locator(".arkadaslar img").evaluate_all("es => es.filter(e => e.offsetWidth > 0).map(e => e.complete && e.naturalWidth > 0)")
    dogru(p.locator(".arkadaslar img").count() == 9 and len(gor) == (9 if gen > 640 else 5) and all(gor) and "Bilge" in p.locator(".ark-balon").inner_text(), "site: kapakta Bilge ve arkadaşları görünür, resimler yüklenir")
    dogru(p.locator(".ev > *").first.evaluate("e => e.classList.contains('bilgesor')") and p.locator("#bilge-soru").count() == 1 and p.get_by_role("button", name="Soru çözerken dene").count() == 1 and p.locator(".bilgesor-mik").count() == 1, "site: kapağın hemen altında Bilge'ye soru kutusu var")
    dogru(p.locator(".ust .bilgedug").count() == 1 and p.locator(".marka-yuz").get_attribute("src") == "img/b/yuz.webp", "site: üst çubukta Bilge'ye sor düğmesi ve Bilge'nin yüzü var")
    p.get_by_role("button", name="Soru çözerken dene").first.click(); p.wait_for_timeout(1500)
    dogru(p.locator(".q h2").count() == 1 and p.locator(".asistan").count() == 0 and p.locator(".tavusla.durt").count() == 1 and "Bilge burada" in p.locator(".tavusla").inner_text(), "site: düğme bir soruyu açar; pencere kendiliğinden gelmez, Bilge düğmesi kendini gösterir")
    p.locator(".tavusla").click(); p.wait_for_timeout(200)
    dogru("Mikrofon" in p.locator(".asistan-bilgi").inner_text(), "site: ilk açılıştaki bilgi mikrofonda sesin nereye gittiğini söyler")
    p.get_by_role("button", name="Anladım, aç").click(); p.wait_for_timeout(200)
    p.locator(".asistan-hazir .suz", has_text="Bir ipucu ver").click(); p.wait_for_timeout(600)
    dogru("anahtarı henüz girilmedi" in p.locator(".msj.tavus").last.inner_text(), "site: anahtar girilmemişse bunu söyler")
    p.fill(".asistan-form .girdi", "Nereden başlamalıyım?"); p.locator(".asistan-form .go").click(); p.wait_for_timeout(600)
    dogru("ne isteniyor" in p.locator(".msj.tavus").last.inner_text(), "site: sunucu yanıt verince pencerede görünür")
    g = gelen[-1] if gelen else {"apikey": "", "govde": {}}
    dogru(len(isinma) == 1, "site: pencere açılınca sunucu ucu bir kez ısıtılır (modele gitmeyen istek): " + str(len(isinma)))
    dogru(len(gelen) == 2 and g["apikey"].startswith("sb_publishable_") and g["govde"]["baglam"]["dogru"] in g["govde"]["baglam"]["secenekler"] and g["govde"]["mesajlar"][-1]["metin"] == "Nereden başlamalıyım?", "site: uca herkese açık anahtar, soru bilgisi ve konuşma gider")
    dogru(p.locator(".asistan-mik").count() == 1 and p.locator(".asistan-alt .suz", has_text="Sesli oku").count() == 1 and p.locator(".canli-dug").count() == 1, "site: mikrofon, sesli okuma ve canlı konuşma düğmeleri var")
    # konuşarak yazma: söz yazı kutusuna düşer, kendiliğinden gönderilmez
    once = p.locator(".msj.ben").count(); p.evaluate("window.__soz = 'bu soruyu anlamadım'"); p.locator(".asistan-mik").click(); p.wait_for_timeout(300)
    dogru(p.locator(".asistan-form .girdi").input_value() == "bu soruyu anlamadım" and p.locator(".msj.ben").count() == once and p.evaluate("__tanima.length") == 1 and p.evaluate("__tanima[0].lang") == "tr-TR", "site: mikrofonla söylenen söz yazı kutusuna düşer, kendiliğinden gönderilmez")
    p.fill(".asistan-form .girdi", "")
    # canlı konuşma: dinler, gönderir, yanıtı sesli söyler, yeniden dinler; iki kez duymazsa kapanır
    # canlı konuşmadan önce ses sorulur (ilk kez): Bilge'nin kendi sesi (indirilir) ya da cihazın sesi
    p.locator(".canli-dug").click(); p.wait_for_timeout(200)
    dogru(p.locator(".asistan-seskutu .sessec").count() == 2 and "MB" in p.locator(".asistan-seskutu .sessec").first.inner_text() and not p.locator(".asistan-canli").is_visible(), "site: canlı konuşmadan önce ses sorulur; kendi sesinin indirme boyutu yazar")
    p.evaluate("window.__soz = 'bir ipucu verir misin'; window.__sozAyar = { secenek: ['bir ipucu ver misin', 'bir ipucu verir misin', 'biri pucu verir misin'], guven: 0.92 }")
    # şeridin durumları sırayla kaydedilir: mikrofon açılırken "bekle", açılınca "dinle" ("Dinliyorum"), söz gidince "dusun"
    p.evaluate("""() => { window.__hal = []; const e = document.querySelector('.asistan-canli'); new MutationObserver(() => { const h = e.dataset.hal + ':' + e.querySelector('.canli-durum').textContent.slice(0, 10); if (window.__hal[window.__hal.length - 1] !== h) window.__hal.push(h); }).observe(e, { attributes: true, childList: true, subtree: true, characterData: true }); }""")
    p.locator(".asistan-seskutu .sessec").last.click(); p.wait_for_timeout(150)
    hal = p.evaluate("window.__hal")
    dogru(len(hal) >= 3 and hal[0].startswith("bekle:Mikrofon") and hal[1].startswith("dinle:Dinliyorum") and hal[2].startswith("dusun:"), "site: 'Dinliyorum' yazısı mikrofon açılınca çıkar (önce 'Mikrofon açılıyor'), söz gidince 'düşünüyor' olur: " + str(hal[:4]))
    dogru(p.locator(".asistan-canli").is_visible() and p.locator(".canli-dug").get_attribute("aria-pressed") == "true" and p.evaluate("localStorage.getItem('ko-bilge-ses')") == "cihaz", "site: ses seçilince canlı konuşma açılır, durum şeridi görünür, seçim saklanır")
    dogru(p.locator(".bilge-sahne").is_visible() and p.locator(".bilge-bust .bk-kat").count() == 4 and not p.locator(".asistan-form").is_visible(), "site: canlı konuşmada Bilge sahnede görünür, yazı kutusu gizlenir")
    p.wait_for_timeout(500)
    dogru(p.locator(".msj.ben").last.inner_text() == "bir ipucu verir misin" and "ne isteniyor" in p.locator(".msj.tavus").last.inner_text() and p.evaluate("__soylenen").count("Sence bu soruda bizden ne isteniyor?") == 1, "site: canlı konuşmada söylenen söz gönderilir, yanıt sesli söylenir")
    g = gelen[-1]["govde"]
    dogru(g.get("akis") is True and g.get("duyulan") == ["bir ipucu ver misin", "biri pucu verir misin"], "site: yanıt akışlı istenir; sesle sorulunca ses tanımanın öbür tahminleri de gider: " + str(g.get("duyulan")))
    dogru(p.evaluate("__tanima.length") >= 3, "site: yanıt bitince yeniden dinlemeye geçer")
    p.evaluate("window.__sozAyar = null")
    p.wait_for_timeout(1400)
    dogru(not p.locator(".asistan-canli").is_visible() and "duyamadım" in p.locator(".asistan-not").inner_text() and p.locator(".canli-dug").get_attribute("aria-pressed") == "false", "site: iki kez üst üste söz duyulmazsa canlı konuşma kapanır")
    dogru(not p.locator(".bilge-sahne").is_visible() and p.locator(".asistan-form").is_visible() and p.locator(".bilge-bust .bk-dur").evaluate("e => e.complete && e.naturalWidth > 0"), "site: canlı konuşma kapanınca sahne gizlenir, yazı kutusu geri gelir; büst resmi yüklenmiş")
    # sesli okuma: ses seçili olduğu için sorulmadan açılır, son yanıt okunur; Ses ayarı seçimi yeniden açar
    n = p.evaluate("__soylenen.length"); p.locator(".sesli-dug").click(); p.wait_for_timeout(400)
    dogru(p.locator(".sesli-dug").get_attribute("aria-pressed") == "true" and p.evaluate("__soylenen.length") == n + 1 and p.locator(".asistan-seskutu").is_hidden(), "site: sesli okuma seçili sesle açılır, son yanıtı okur")
    p.locator(".sesli-dug").click(); p.locator(".ses-ayar").click(); p.wait_for_timeout(150)
    dogru(p.locator(".asistan-seskutu .sessec").count() == 2, "site: Ses ayarı öbür sese geçmek için seçimi yeniden açar")
    p.locator(".asistan-seskutu .metindug", has_text="Vazgeç").click()
    if len(sys.argv) > 2: p.screenshot(path=f"{sys.argv[2]}/asistan_site_{gen}.png")
    # merak modu: ana sayfada soru olmadan açılır; uca soru bilgisi değil "merak" gider
    p.goto("about:blank"); p.goto("http://127.0.0.1:8765/?deneme#/"); p.wait_for_timeout(900)
    p.fill("#bilge-soru", "Yıldızlar neden parlar?"); p.locator(".bilgesor .go").click(); p.wait_for_timeout(700)
    dogru(p.locator(".asistan.merak").count() == 1 and "Neyi merak ediyorsun" in p.locator(".msj.tavus").first.inner_text() and p.locator(".msj.ben").first.inner_text() == "Yıldızlar neden parlar?"
          and p.locator(".asistan").evaluate("e => getComputedStyle(e).position") == "fixed" and p.locator("#bilge-soru").input_value() == "", "site: kutuya yazılan soru pencereyi açar ve gönderilir")
    g = gelen[-1]["govde"]
    dogru(g["baglam"].get("mod") == "merak" and "dogru" not in g["baglam"] and "soru" not in g["baglam"] and len(g["mesajlar"]) == 1 and g["mesajlar"][0]["metin"] == "Yıldızlar neden parlar?" and p.locator(".msj.tavus").count() == 2, "site: merak modunda uca yalnızca mod, sınıf ve konuşma gider")
    # üst çubuktaki düğme pencereyi soru olmadan açar; kutudaki mikrofon pencereyi dinleyerek açar
    p.locator(".asistan-kapat").click(); p.locator(".ust .bilgedug").click(); p.wait_for_timeout(200)
    dogru(p.locator(".asistan.merak").count() == 1 and p.locator(".msj.ben").count() == 0, "site: üst çubuktaki Bilge'ye sor pencereyi soru olmadan açar")
    p.locator(".asistan-kapat").click(); n = p.evaluate("__tanima.length"); p.evaluate("window.__soz = 'ay neden büyür'"); p.locator(".bilgesor-mik").click(); p.wait_for_timeout(300)
    dogru(p.locator(".asistan.merak").count() == 1 and p.evaluate("__tanima.length") == n + 1 and p.locator(".asistan-form .girdi").input_value() == "ay neden büyür", "site: kutudaki mikrofon pencereyi dinleyerek açar")
    if len(sys.argv) > 2: p.screenshot(path=f"{sys.argv[2]}/asistan_merak_{gen}.png")
    # canlı konuşmada ses tanıma sözden emin değilse (güven çok düşük) bir kez yeniden söylemesi istenir; ikincisinde olduğu gibi gönderilir
    p.fill(".asistan-form .girdi", ""); n = len(gelen); ben = p.locator(".msj.ben").count()
    p.evaluate("window.__sozSira = ['ay neden', 'ay neden büyür']; window.__sozAyar = { guven: 0.12 }; window.__soylenen.length = 0")
    p.locator(".canli-dug").click(); p.wait_for_timeout(900)
    soylenen = p.evaluate("__soylenen")
    dogru(sum("Tam duyamadım" in x for x in soylenen) == 1 and len(gelen) == n + 1 and p.locator(".msj.ben").count() == ben + 1, "site: güven çok düşükse söz gönderilmez, Bilge bir kez yeniden söylemesini ister: " + str(soylenen))
    dogru(gelen[-1]["govde"]["mesajlar"][-1]["metin"] == "ay neden büyür" and p.locator(".msj.ben").last.inner_text() == "ay neden büyür", "site: ikinci söyleyişte söz olduğu gibi gönderilir")
    p.evaluate("window.__sozAyar = null; (() => { const b = [...document.querySelectorAll('.asistan-canli .suz')].find(x => x.offsetParent); if (b) b.click(); })()"); p.wait_for_timeout(150)   # açık kaldıysa kapat
    dogru(not js, "site: sayfa hatası yok: " + " | ".join(js[:2]))
    # deneme kapalıyken hiçbir şey yok, uca istek gitmez
    once = len(gelen); p.goto("about:blank"); p.goto("http://127.0.0.1:8765/#/"); p.wait_for_timeout(800)
    yok = p.locator(".bilgesor").count() == 0 and p.locator(".bilgedug").count() == 0 and p.locator(".kapak-a").count() == 1 and p.locator(".tanitim-dug .go.alt", has_text="Bilge").count() == 0 and p.locator(".marka-yuz").get_attribute("src") == "img/b/yuz.webp"
    p.goto("about:blank"); p.goto("http://127.0.0.1:8765/#/2/hayat/2/HB.2.2.1"); p.wait_for_timeout(800)
    p.locator("#games .oyunkart.test").click(); p.get_by_role("button", name="Başla").click(); p.wait_for_timeout(900)
    dogru(yok and p.locator(".tavusla").count() == 0 and len(gelen) == once, "deneme kapalıyken asistan görünmez, uca istek gitmez")
    b.close()
print("asistan (" + str(gen) + " px): " + (str(len(hat)) + " hata" if hat else "sorun yok"))
