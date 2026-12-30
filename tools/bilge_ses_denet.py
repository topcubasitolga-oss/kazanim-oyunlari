# -*- coding: utf-8 -*-
"""Bilge'nin kendi sesini tarayıcıda uçtan uca dener (deneme adresi): ses seçimi, indirme, modelin kurulması, cümlelerin
üretilip çalınması, canlı konuşmadaki sahne ve oynayan gaga.
    python3 tools/bilge_ses_denet.py [genişlik] [ekran görüntüsü klasörü]
Yerel sunucu gerekir: python3 -m http.server 8765 --bind 127.0.0.1
Gerçek model indirilir ve çalıştırılır (yaklaşık 160 MB; yerelde birkaç saniye). Asistanın sunucu ucu ve ses tanıma taklit edilir;
ses gerçek Audio öğesiyle çalınır (başsız tarayıcıda duyulmaz, ama gerçek süresinde akar)."""
import json, sys, time
from playwright.sync_api import sync_playwright

gen = int(sys.argv[1]) if len(sys.argv) > 1 else 1280
cek = sys.argv[2] if len(sys.argv) > 2 else None
YANIT = "Gökyüzü mavi görünür, çünkü güneş ışığı havada saçılır. Sence gün batarken gökyüzü neden kızarır?"
ON = """try { localStorage.setItem('ko-tanitim', '1'); localStorage.setItem('ko-asistan', '2') } catch (e) {}
window.__tanima = []; window.__soz = ''; window.__cal = []; window.__biten = 0; window.__gaga = 0;
class SahteTanima {
  constructor() { window.__tanima.push(this); }
  start() { setTimeout(() => { this.onstart && this.onstart(); const soz = window.__soz; window.__soz = '';
    setTimeout(() => { if (soz && this.onresult) this.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: soz }], { isFinal: true })] }); this.onend && this.onend(); }, 600); }, 10); }
  stop() {} abort() {}
}
window.SpeechRecognition = window.webkitSpeechRecognition = SahteTanima;
window.SpeechSynthesisUtterance = function (t) { this.text = t; };
Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => [{ lang: 'tr-TR', name: 'Google Türkçe' }], cancel() {}, speak(u) { setTimeout(() => { u.onstart && u.onstart(); setTimeout(() => u.onend && u.onend(), 30); }, 10); } } });
// Çalınan sesleri say: her çalmanın süresi (başladığı anda) ve biten çalma sayısı
const oyna = HTMLMediaElement.prototype.play, izlenen = new WeakSet();
HTMLMediaElement.prototype.play = function () { const el = this;
  if (!izlenen.has(el)) { izlenen.add(el); el.addEventListener('ended', () => { window.__biten++; });
    el.addEventListener('playing', () => { window.__cal.push({ sn: el.duration, uretilen: String(el.src).startsWith('blob:') }); }); }
  return oyna.apply(el, arguments); };
// Gaga katmanlarının açıldığı kareleri say
setInterval(() => { const k = [...document.querySelectorAll('.bilge-bust .bk-kat:not(.bk-goz)')]; if (k.some(e => e.style.opacity === '1')) window.__gaga++; }, 40);"""
hat = []


def dogru(kosul, ad):
    if not kosul:
        hat.append(ad); print("HATA", ad, flush=True)


with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={"width": gen, "height": 860 if gen > 600 else 780}, device_scale_factor=1)
    c.add_init_script(ON)
    p = c.new_page(); js = []
    p.on("pageerror", lambda e: js.append(str(e)[:300]))
    p.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and js.append(m.text[:300]))
    CORS = {"access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization, apikey, x-client-info", "access-control-allow-methods": "POST, OPTIONS"}
    p.route("**/functions/v1/tavus-asistan", lambda r: r.fulfill(status=204, headers=CORS) if r.request.method == "OPTIONS" else r.fulfill(status=200, headers=CORS, content_type="application/json", body=json.dumps({"yanit": YANIT}, ensure_ascii=False)))
    p.goto("http://127.0.0.1:8765/?deneme#/"); p.wait_for_timeout(900)
    p.locator(".ust .bilgedug").click(); p.wait_for_timeout(300)
    dogru(p.locator(".asistan.merak").count() == 1 and p.locator(".canli-dug").count() == 1 and p.locator(".ses-ayar").count() == 1, "pencere açılır; canlı konuşma ve ses ayarı düğmeleri var")
    # 1 ses seçimi ve indirme
    p.locator(".canli-dug").click(); p.wait_for_timeout(250)
    dogru(p.locator(".asistan-seskutu .sessec").count() == 2 and "160 MB" in p.locator(".asistan-seskutu .sessec").first.inner_text(), "ses seçimi açılır, indirme boyutu yazar")
    if cek: p.screenshot(path=f"{cek}/ses_secim_{gen}.png")
    t0 = time.time(); p.locator(".asistan-seskutu .sessec").first.click(); p.wait_for_timeout(350)
    dogru(p.locator(".seskutu-cubuk").count() == 1, "indirme çubuğu görünür")
    if cek: p.screenshot(path=f"{cek}/ses_iniyor_{gen}.png")
    try:
        p.locator(".asistan-seskutu .go", has_text="Başla").wait_for(timeout=180000)
    except Exception:
        print("ses hazırlanamadı:", p.locator(".asistan-seskutu").inner_text()[:200], js[:3]); sys.exit(1)
    kurulum = time.time() - t0
    dogru(p.evaluate("ASISTAN.sesDurum().model") == "hazir" and p.evaluate("ASISTAN.sesDurum().secili") == "model", "model kurulur, seçim saklanır")
    # 2 canlı konuşma: dinle, yanıtla, kendi sesiyle söyle, yeniden dinle
    p.evaluate("window.__soz = 'gökyüzü neden mavi'"); p.locator(".asistan-seskutu .go", has_text="Başla").click(); p.wait_for_timeout(200)
    dogru(p.locator(".bilge-sahne").is_visible() and p.locator(".bilge-sahne").get_attribute("data-hal") == "dinle", "canlı konuşma açılır: Bilge sahnede, dinliyor")
    if cek: p.screenshot(path=f"{cek}/canli_dinle_{gen}.png")
    p.wait_for_function("document.querySelectorAll('.msj.ben').length === 1", timeout=5000); t1 = time.time()
    p.wait_for_function("document.querySelector('.bilge-sahne').dataset.hal === 'dusun'", timeout=5000)
    if cek: p.wait_for_timeout(250); p.screenshot(path=f"{cek}/canli_dusun_{gen}.png")
    p.wait_for_function("document.querySelector('.bilge-sahne').dataset.hal === 'konus'", timeout=120000); ilkSes = time.time() - t1
    p.wait_for_timeout(900)
    if cek: p.screenshot(path=f"{cek}/canli_konus_{gen}.png")
    p.wait_for_function("document.querySelector('.bilge-sahne').dataset.hal === 'dinle'", timeout=180000); toplam = time.time() - t1
    cal = [x for x in p.evaluate("window.__cal") if x["uretilen"] and x["sn"] > 0.3]; ses = sum(x["sn"] for x in cal)   # oyunun kendi ses kilidi (sessiz MP3) sayılmaz
    dogru(len(cal) == 3 and p.evaluate("window.__biten") >= 3 and 5 < ses < 14, f"yanıt üç parça olarak (uzun ilk cümle virgülünden bölünür) çalınır ve biter: {len(cal)} ses, {ses:.1f} sn; " + ", ".join(f"{x['sn']:.2f}" for x in cal))
    dogru(p.evaluate("window.__gaga") > 20, "konuşurken gaga açılıp kapanır: " + str(p.evaluate("window.__gaga")) + " kare")
    dogru(p.evaluate("[...document.querySelectorAll('.bilge-bust img')].every(i => i.complete && i.naturalWidth > 0)"), "büst ve katman resimleri yüklenir")
    dogru(YANIT[:20] in p.locator(".msj.tavus").last.inner_text() and "Ses çıkmadı" not in p.locator(".asistan-not").inner_text(), "yanıt yazıyla da görünür; ses uyarısı yok")
    # 3 konuşurken söz kesme: Bitir'e basınca ses susar, sahne kapanır
    p.evaluate("window.__soz = 'arılar balı nasıl yapar'"); p.wait_for_function("document.querySelector('.bilge-sahne').dataset.hal === 'konus'", timeout=120000)
    p.wait_for_timeout(500); n = p.evaluate("window.__biten"); p.locator(".asistan-canli .suz", has_text="Bitir").click(); p.wait_for_timeout(1500)
    dogru(not p.locator(".bilge-sahne").is_visible() and p.evaluate("[...document.querySelectorAll('audio')].length") == 0 and p.locator(".asistan-form").is_visible(), "Bitir canlı konuşmayı kapatır")
    # 4 ikinci açılış: dosyalar önbellekte; sayfa yenilenince seçim hatırlanır, ses sorulmadan başlar
    p.reload(); p.wait_for_timeout(900); p.locator(".ust .bilgedug").click(); p.wait_for_timeout(500)
    p.evaluate("window.__soz = 'ay neden şekil değiştirir'"); t2 = time.time(); p.locator(".canli-dug").click(); p.wait_for_timeout(250)
    dogru(p.locator(".asistan-seskutu").is_hidden() and p.locator(".bilge-sahne").is_visible(), "yenilenen sayfada ses sorulmaz: seçim ve önbellek hatırlanır")
    p.wait_for_function("document.querySelector('.bilge-sahne').dataset.hal === 'konus'", timeout=120000); ikinci = time.time() - t2
    p.locator(".asistan-kapat").click(); p.wait_for_timeout(300)
    dogru(not js, "sayfa hatası yok: " + " | ".join(js[:3]))
    print(f"bilge sesi ({gen} px): " + (str(len(hat)) + " hata" if hat else "sorun yok") + f"; kurulum {kurulum:.1f} sn, yanıttan ilk sese {ilkSes:.1f} sn, {ses:.1f} sn'lik yanıt {toplam:.1f} sn'de söylendi; yenilenen sayfada dokunuştan ilk sese {ikinci:.1f} sn")
    b.close()
sys.exit(1 if hat else 0)
