# -*- coding: utf-8 -*-
"""Bilge'nin kendi sesini tarayıcıda uçtan uca dener (deneme adresi): ses seçimi, indirme, modelin kurulması, cümlelerin
üretilip çalınması, canlı konuşmadaki sahne ve oynayan gaga.
    python3 tools/bilge_ses_denet.py [genişlik] [ekran görüntüsü klasörü] [--tek]
Yerel sunucu gerekir: python3 -m http.server 8765 --bind 127.0.0.1
Olağan çalışmada sayfa yalıtımı da denenir: asistan sw.js'i kaydeder, sayfa bir kez kendiliğinden yenilenir, model birkaç iş parçacığıyla kurulur.
--tek: service worker kapalı; yalıtımsız yol (tek iş parçacığı) denenir.
Gerçek model indirilir ve çalıştırılır (yaklaşık 160 MB; yerelde birkaç saniye). Asistanın sunucu ucu ve ses tanıma taklit edilir;
ses gerçek Audio öğesiyle çalınır (başsız tarayıcıda duyulmaz, ama gerçek süresinde akar)."""
import json, sys, time
from playwright.sync_api import sync_playwright

tek = "--tek" in sys.argv
arg = [a for a in sys.argv[1:] if not a.startswith("--")]
gen = int(arg[0]) if arg else 1280
cek = arg[1] if len(arg) > 1 else None
YANIT = "Gökyüzü mavi görünür, çünkü güneş ışığı havada saçılır. Sence gün batarken gökyüzü neden kızarır?"
ON = """try { localStorage.setItem('ko-tanitim', '1'); localStorage.setItem('ko-asistan', '2') } catch (e) {}
window.__tanima = []; window.__soz = ''; window.__cal = []; window.__biten = 0; window.__gaga = 0;
class SahteTanima {
  constructor() { window.__tanima.push(this); }
  start() { setTimeout(() => { this.onstart && this.onstart(); const soz = window.__soz; window.__soz = '';
    setTimeout(() => { if (soz && this.onresult) { window.__kesin = performance.now(); this.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: soz, confidence: 0.9 }], { isFinal: true })] }); } this.onend && this.onend(); }, 600); }, 10); }
  stop() {} abort() {}
}
window.SpeechRecognition = window.webkitSpeechRecognition = SahteTanima;
window.SpeechSynthesisUtterance = function (t) { this.text = t; };
Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { getVoices: () => [{ lang: 'tr-TR', name: 'Google Türkçe' }], cancel() {}, speak(u) { setTimeout(() => { u.onstart && u.onstart(); setTimeout(() => u.onend && u.onend(), 30); }, 10); } } });
// Çalınan sesleri say: her çalmanın süresi (başladığı anda) ve biten çalma sayısı
const oyna = HTMLMediaElement.prototype.play, izlenen = new WeakSet();
HTMLMediaElement.prototype.play = function () { const el = this;
  if (!izlenen.has(el)) { izlenen.add(el); el.addEventListener('ended', () => { window.__biten++; });
    el.addEventListener('playing', () => { window.__cal.push({ sn: el.duration, uretilen: String(el.src).startsWith('blob:'), t: performance.now() }); }); }
  return oyna.apply(el, arguments); };
// Gaga katmanlarının açıldığı kareleri say
setInterval(() => { const k = [...document.querySelectorAll('.bilge-bust .bk-kat:not(.bk-goz)')]; if (k.some(e => e.style.opacity === '1')) window.__gaga++; }, 40);"""
hat = []


def dogru(kosul, ad):
    if not kosul:
        hat.append(ad); print("HATA", ad, flush=True)


with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={"width": gen, "height": 860 if gen > 600 else 780}, device_scale_factor=1, service_workers="block" if tek else "allow")
    c.add_init_script(ON)
    p = c.new_page(); js = []
    p.on("pageerror", lambda e: js.append(str(e)[:300]))
    p.on("console", lambda m: m.type == "error" and "Failed to load resource" not in m.text and js.append(m.text[:300]))
    CORS = {"access-control-allow-origin": "*", "access-control-allow-headers": "content-type, authorization, apikey, x-client-info", "access-control-allow-methods": "POST, OPTIONS"}
    # Sunucu ucu akışlı yanıt verir (text/event-stream): ilk parça ilk virgülde, sonrakiler cümle sonunda
    PARCA = ["Gökyüzü mavi görünür,", "çünkü güneş ışığı havada saçılır.", "Sence gün batarken gökyüzü neden kızarır?"]
    AKIS = "".join("data: " + json.dumps({"p": x}, ensure_ascii=False) + "\n\n" for x in PARCA) + "data: " + json.dumps({"bitti": True, "yanit": YANIT}, ensure_ascii=False) + "\n\n"
    istek = []
    def uc(r):
        if r.request.method == "OPTIONS": return r.fulfill(status=204, headers=CORS)
        if r.request.method == "GET": return r.fulfill(status=200, headers=CORS, content_type="application/json", body=json.dumps({"hazir": True}))
        istek.append(r.request.post_data_json)
        r.fulfill(status=200, headers=CORS, content_type="text/event-stream; charset=utf-8", body=AKIS)
    p.route("**/functions/v1/tavus-asistan", uc)
    p.goto("http://127.0.0.1:8765/?deneme#/"); p.wait_for_timeout(900)
    # 0 sayfa yalıtımı: ilk girişte service worker kaydolur ve sayfa bir kez yenilenir
    yalitik = False
    if not tek:
        for _ in range(40):
            try:
                if p.evaluate("self.crossOriginIsolated === true && document.readyState === 'complete'"): yalitik = True; break
            except Exception:
                pass
            p.wait_for_timeout(250)
        p.wait_for_timeout(700)
        dogru(yalitik, "sayfa yalıtılır (service worker başlıkları ekler, sayfa bir kez yenilenir)")
        dogru(p.evaluate("sessionStorage.getItem('ko-yalitim')") == "1" and p.evaluate("!!navigator.serviceWorker.controller"), "yenileme bir kez yapılır, sayfa service worker'ın denetimindedir")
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
    isS = p.evaluate("ASISTAN.sesDurum().is"); cekirdek = p.evaluate("navigator.hardwareConcurrency")
    dogru(isS == (1 if tek or not yalitik else min(cekirdek, 4 if cekirdek >= 12 else 2)), f"iş parçacığı sayısı: {isS} (çekirdek {cekirdek}, yalıtık {yalitik})")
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
    hepsi = [x for x in p.evaluate("window.__cal") if x["uretilen"] and x["sn"] > 0.3]   # oyunun kendi ses kilidi (sessiz MP3) sayılmaz
    dolgu = p.evaluate("ASISTAN.sesDurum().dolgu"); kesin = p.evaluate("window.__kesin")
    # Hazır kısa söz (yanıt hazırlanırken söylenen) ilk sırada çalar; gerisi yanıtın parçalarıdır.
    cal = hepsi[dolgu:]; ses = sum(x["sn"] for x in cal)
    ilkHer = (hepsi[0]["t"] - kesin) / 1000 if hepsi else -1; ilkYanit = (cal[0]["t"] - kesin) / 1000 if cal else -1
    dogru(len(cal) == 3 and p.evaluate("window.__biten") >= 3 and 5 < ses < 14, f"yanıt üç parça olarak (sunucudan geldiği gibi) çalınır ve biter: {len(cal)} ses, {ses:.1f} sn; " + ", ".join(f"{x['sn']:.2f}" for x in cal))
    dogru(dolgu in (0, 1) and (dolgu == 0 or (0.3 < hepsi[0]["sn"] < 1.4 and ilkHer < 1.2)), f"yanıt geç hazırlanırsa Bilge önce kısa bir söz söyler: {dolgu} söz, söz kesinleştikten {ilkHer:.2f} sn sonra")
    dogru(istek and istek[-1].get("akis") is True, "yanıt akışlı istenir")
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
    oran = p.evaluate("ASISTAN.sesDurum().oran")
    print(f"bilge sesi ({gen} px{', tek iş parçacığı' if tek else ', ' + str(isS) + ' iş parçacığı'}): " + (str(len(hat)) + " hata" if hat else "sorun yok") + f"; üretim/ses oranı {oran}; söz kesinleştikten ilk sese {ilkHer:.1f} sn, yanıtın ilk sözüne {ilkYanit:.1f} sn; kurulum {kurulum:.1f} sn, yanıttan ilk sese {ilkSes:.1f} sn, {ses:.1f} sn'lik yanıt {toplam:.1f} sn'de söylendi; yenilenen sayfada dokunuştan ilk sese {ikinci:.1f} sn")
    b.close()
sys.exit(1 if hat else 0)
