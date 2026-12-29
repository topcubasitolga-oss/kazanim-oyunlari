# Tavus'la düşün penceresini tarayıcıda dener: sayfaya sahte bir "claude" yeteneği verilir (gerçek modele gidilmez).
# Kullanım: python3 tools/asistan_denet.py [genişlik] [çekim klasörü]   (yerel sunucu 8765 kapısında açık olmalı)
import json, sys, re, locale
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
gen = int(sys.argv[1]) if len(sys.argv) > 1 else 1280
hat = []
def dogru(k, ad):
    if not k: hat.append(ad); print("HATA", ad)
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={"width": gen, "height": 860 if gen > 600 else 780})
    c.add_init_script(SAHTE); p = c.new_page(); js = []
    p.on("pageerror", lambda e: js.append(str(e)[:200]))
    p.goto("http://127.0.0.1:8765/#/2/hayat/2/HB.2.2.1"); p.wait_for_timeout(900)
    dogru(p.evaluate("BANK.DENEME") is True, "Claude'daki kopyada deneme modu kendiliğinden açık")
    p.locator("#games .oyunkart.test").click(); p.get_by_role("button", name="Başla").click(); p.wait_for_timeout(900)
    dogru(p.locator(".tavusla").count() == 1, "soru ekranında Tavus'la düşün düğmesi var")
    soru = p.locator(".q h2").inner_text()
    p.locator(".tavusla").click(); p.wait_for_timeout(200)
    dogru("yapay zekâ" in p.locator(".asistan-bilgi").inner_text(), "ilk açılışta yetişkine bilgi verilir")
    p.get_by_role("button", name="Anladım, aç").click(); p.wait_for_timeout(200)
    dogru("Merhaba" in p.locator(".msj.tavus").first.inner_text() and p.evaluate("__cagri.length") == 0, "karşılama modele sorulmadan gelir")
    p.locator(".asistan-hazir .suz", has_text="Soruyu anlamadım").click(); p.wait_for_timeout(500)
    cg = p.evaluate("__cagri")
    dogru(len(cg) == 1 and cg[0]["model"] == "claude-haiku-5-5" and cg[0]["cache"] is False and soru in cg[0]["mesajlar"][0]["content"] and "Doğru cevabı asla söyleme" in cg[0]["mesajlar"][0]["content"], "ilk mesaj kurallarla ve soruyla birlikte, Haiku ile gider")
    dogru("ne isteniyor" in p.locator(".msj.tavus").last.inner_text(), "yanıt pencerede görünür")
    if p.locator(".asistan-alt .suz", has_text="Sesli oku").count():
        p.locator(".asistan-alt .suz", has_text="Sesli oku").click(); p.wait_for_timeout(150)
        ok = p.evaluate("__okunan")
        dogru(len(ok) == 1 and ok[0][1]["language"] == "tr" and ok[0][1]["rate"] == 0.9, "Sesli oku son yanıtı Türkçe ve 0,9 hızla okutur")
    else: dogru(False, "Sesli oku düğmesi yok")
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
    dogru(p.locator(".asistan").count() == 0, "pencere kapanır")
    p.locator(".tavusla").click(); p.wait_for_timeout(200)
    dogru(p.locator(".msj").count() == 1, "yeniden açınca eski konuşma yok")
    o = p.locator(".opts .opt:not(.bad):not(.ok)")
    for _ in range(6):
        if p.locator(".q h2").inner_text() != soru: break
        p.evaluate("(() => { const e = document.querySelector('.opts .opt:not(.bad):not(.ok):not([disabled])'); e && e.click(); })()"); p.wait_for_timeout(1300)
    dogru(p.locator(".asistan").count() == 0, "soru değişince pencere kapanır")
    dogru(not js, "sayfa hatası yok: " + " | ".join(js[:2]))
    b.close()
# İkinci sahne: site (Claude yeteneği yok). Sunucu ucu taklit edilir: önce "anahtar yok", sonra yanıt. Kısayol düğmesi de burada denenir.
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={"width": gen, "height": 860 if gen > 600 else 780})
    c.add_init_script("try { localStorage.setItem('ko-tanitim', '1') } catch (e) {}")
    p = c.new_page(); js = []; gelen = []
    p.on("pageerror", lambda e: js.append(str(e)[:200]))
    CORS = {"access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization, apikey, x-client-info", "access-control-allow-methods": "POST, OPTIONS"}
    def uc(route):
        r = route.request
        if r.method == "OPTIONS": return route.fulfill(status=204, headers=CORS)
        gelen.append({"apikey": r.headers.get("apikey", ""), "govde": r.post_data_json})
        if len(gelen) == 1: return route.fulfill(status=503, headers=CORS, content_type="application/json", body=json.dumps({"hata": "anahtar yok"}))
        route.fulfill(status=200, headers=CORS, content_type="application/json", body=json.dumps({"yanit": "Sence bu soruda bizden ne isteniyor?"}, ensure_ascii=False))
    p.route("**/functions/v1/tavus-asistan", uc)
    p.goto("http://127.0.0.1:8765/?deneme#/"); p.wait_for_timeout(900)
    dogru(p.get_by_role("button", name="Asistanı dene").count() >= 1, "site: ana sayfada Asistanı dene düğmesi var")
    p.get_by_role("button", name="Asistanı dene").first.click(); p.wait_for_timeout(1500)
    dogru(p.locator(".q h2").count() == 1 and p.locator(".asistan").count() == 1, "site: düğme bir soruyu açar, pencere kendiliğinden gelir")
    p.get_by_role("button", name="Anladım, aç").click(); p.wait_for_timeout(200)
    p.locator(".asistan-hazir .suz", has_text="Bir ipucu ver").click(); p.wait_for_timeout(600)
    dogru("anahtarı henüz girilmedi" in p.locator(".msj.tavus").last.inner_text(), "site: anahtar girilmemişse bunu söyler")
    p.fill(".asistan-form .girdi", "Nereden başlamalıyım?"); p.locator(".asistan-form .go").click(); p.wait_for_timeout(600)
    dogru("ne isteniyor" in p.locator(".msj.tavus").last.inner_text(), "site: sunucu yanıt verince pencerede görünür")
    g = gelen[-1] if gelen else {"apikey": "", "govde": {}}
    dogru(len(gelen) == 2 and g["apikey"].startswith("sb_publishable_") and g["govde"]["baglam"]["dogru"] in g["govde"]["baglam"]["secenekler"] and g["govde"]["mesajlar"][-1]["metin"] == "Nereden başlamalıyım?", "site: uca herkese açık anahtar, soru bilgisi ve konuşma gider")
    dogru(p.locator(".asistan-mik").count() == 0 and p.locator(".asistan-alt .suz").count() == 0, "site: mikrofon ve sesli okuma yok (cihazın sesi kullanılmaz)")
    if len(sys.argv) > 2: p.screenshot(path=f"{sys.argv[2]}/asistan_site_{gen}.png")
    dogru(not js, "site: sayfa hatası yok: " + " | ".join(js[:2]))
    # deneme kapalıyken hiçbir şey yok, uca istek gitmez
    once = len(gelen); p.goto("about:blank"); p.goto("http://127.0.0.1:8765/#/2/hayat/2/HB.2.2.1"); p.wait_for_timeout(800)
    p.locator("#games .oyunkart.test").click(); p.get_by_role("button", name="Başla").click(); p.wait_for_timeout(900)
    dogru(p.locator(".tavusla").count() == 0 and p.get_by_role("button", name="Asistanı dene").count() == 0 and len(gelen) == once, "deneme kapalıyken asistan görünmez, uca istek gitmez")
    b.close()
print("asistan (" + str(gen) + " px): " + (str(len(hat)) + " hata" if hat else "sorun yok"))
