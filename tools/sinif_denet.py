# -*- coding: utf-8 -*-
"""Sınıf modunu tarayıcıda uçtan uca dener (deneme modu, ?deneme):
    python3 tools/sinif_denet.py [adres] [--gen 390] [--cek klasör]
Yerel sunucu gerekir: python3 -m http.server 8765 --bind 127.0.0.1   (varsayılan adres http://127.0.0.1:8765)

Akış: öğretmen sınıf açar, öğrenci ekler, bölümü sınıfa ve tek öğrenciye gönderir; öğrenci sınıf koduyla girer, oyunu bitirir,
puan ve rozet kazanır; rapor, sıralama, kilit, okul paneli ve örnek veri denetlenir; en sonda olağan modda (adreste ?deneme yokken)
sınıf modundan hiçbir iz görünmediğine bakılır. Hesapların kendisi tools/sinif_testi.js ile denenir."""
import json, sys
from playwright.sync_api import sync_playwright

arg = sys.argv[1:]
KOK = next((a for a in arg if a.startswith("http")), "http://127.0.0.1:8765").rstrip("/")
GEN = int(arg[arg.index("--gen") + 1]) if "--gen" in arg else 1280
CEK = arg[arg.index("--cek") + 1] if "--cek" in arg else None
HIZLI = """(() => { const st = window.setTimeout.bind(window), si = window.setInterval.bind(window);
  window.setTimeout = (f, ms, ...a) => st(f, Math.max(0, (ms || 0) * .15), ...a); window.setInterval = (f, ms, ...a) => si(f, Math.max(4, (ms || 0) * .15), ...a);
  HTMLMediaElement.prototype.play = function () { const el = this; st(() => el.dispatchEvent(new Event('ended')), 10); return Promise.resolve(); };
  try { if (window.speechSynthesis) window.speechSynthesis.speak = u => st(() => u.onend && u.onend(), 10); } catch (e) {} })();"""
hatalar, say = [], [0]


def dogru(kosul, ad):
    say[0] += 1
    if not kosul:
        hatalar.append(ad); print("HATA", ad, flush=True)


with sync_playwright() as pw:
    b = pw.chromium.launch()
    c = b.new_context(viewport={"width": GEN, "height": 900 if GEN > 600 else 780}, device_scale_factor=1, has_touch=GEN < 600)
    c.add_init_script(HIZLI)
    p = c.new_page()
    p.set_default_timeout(8000)
    js = []
    p.on("pageerror", lambda e: js.append("uncaught: " + str(e)[:300]))
    p.on("console", lambda m: m.type == "error" and "403" not in m.text and "ERR_" not in m.text and "Failed to load resource" not in m.text and js.append(m.text[:300]))
    veri = lambda: json.loads(p.evaluate("localStorage.getItem('ko-sinif') || '{}'"))
    yazi = lambda sec: p.locator(sec).first.inner_text() if p.locator(sec).count() else ""
    tasma = lambda ad: dogru(not p.evaluate("document.documentElement.scrollWidth > innerWidth + 1"), ad + ": sayfa yana taşıyor")

    def cek(ad):
        if CEK:
            p.wait_for_timeout(250); p.screenshot(path=f"{CEK}/{ad}_{GEN}.png", full_page=True)

    def git(yol):
        p.goto(KOK + "/?deneme#/" + yol); p.reload(); p.wait_for_timeout(250)

    # 1 Öğretmen sınıf açar
    git("ogretmen")
    dogru(yazi("h1") == "Öğretmen paneli", "öğretmen paneli açılır")
    p.get_by_role("button", name="Sınıfı aç").click()
    dogru("ad yaz" in yazi(".form-uyari"), "adsız sınıf açılmaz, uyarı çıkar")
    p.fill("#sad", "2-B"); p.locator(".yeni .suz", has_text="2. sınıf").click(); p.fill("#sog", "Deneme Öğretmen")
    p.get_by_role("button", name="Sınıfı aç").click(); p.wait_for_timeout(200)
    dogru("2-B açıldı" in yazi(".bildirim") and yazi(".sekme.on").startswith("Öğrenciler"), "sınıf açılınca öğrenci sekmesine geçilir")
    kod = veri()["sinif"][0]["kod"]
    dogru(kod[:3] + " " + kod[3:] in yazi(".kodkutu"), "sınıf kodu başlıkta yazar")
    # 2 Öğrenci ekler
    p.fill("#adlar", "Ali K.\nEce T.\n\nMert\nali k."); p.get_by_role("button", name="Ekle", exact=True).click(); p.wait_for_timeout(200)
    dogru(p.locator(".ogrliste .ogr").count() == 3 and "3 öğrenci eklendi" in yazi(".bildirim") and "ali k." in yazi(".bildirim"), "üç öğrenci eklenir, yinelenen ad bildirilir")
    tasma("öğrenciler sekmesi"); cek("d1_ogrenciler")
    # 3 Bölüm gönderir: bütün sınıfa (Bil Bakalım, üç gün) ve tek öğrenciye
    p.get_by_role("tab", name="Bölümler").click(); p.get_by_role("button", name="Bölüm gönder").click(); p.wait_for_timeout(300)
    dogru(p.locator(".ogrbant.gonderim").count() == 1 and "2-B için" in yazi(".ogrbant.gonderim"), "gönderme modunda ana sayfada bant çıkar")
    p.locator(".derskart", has_text="Hayat Bilgisi").click(); p.locator("#iz .sinif.s2").click(); p.locator("#iz .temakart").nth(1).click(); p.locator("#iz .cikti.d-hazir").first.click(); p.wait_for_timeout(300)
    key = p.evaluate("location.hash.split('/')[4]")
    dogru(p.locator(".gonder").count() == 1, "çıktı seçilince Sınıfa gönder kutusu çıkar")
    p.select_option("#goyun", "test"); p.select_option("#ggun", "3"); p.locator(".gonder .go").click(); p.wait_for_timeout(150)
    dogru("2-B sınıfına gönderildi" in yazi(".gonder-durum") and "son gün" in yazi(".gonder-durum"), "bölüm sınıfa gönderilir")
    ece = next(o for o in veri()["ogrenci"] if o["ad"] == "Ece T.")
    p.select_option("#gkime", ece["id"]); p.select_option("#goyun", ""); p.select_option("#ggun", ""); p.locator(".gonder .go").click(); p.wait_for_timeout(150)
    dogru("Ece T. için gönderildi" in yazi(".gonder-durum"), "bölüm tek öğrenciye gönderilir")
    tasma("gönder kutusu"); cek("d2_gonder")
    p.locator(".gonder-durum .metindug").click(); p.wait_for_timeout(200)
    bolumler = p.locator(".bolum").all_inner_texts()
    dogru(len(bolumler) == 2 and any("Kime: bütün sınıf" in x and "Bil Bakalım" in x for x in bolumler) and any("Kime: Ece T." in x and "süresiz" in x for x in bolumler), "bölümler sekmesi iki bölümü kime ve son günüyle gösterir")
    g = veri()["gorev"]
    dogru(len(g) == 2 and g[0]["key"] == key and g[0]["oyun"] == "test" and g[0]["bitis"] and g[1]["ogr"] == [ece["id"]], "bölüm kayıtları doğru yazılır")
    # 4 Öğrenci koduyla girer ve oynar
    git("sinif")
    p.fill("#kod", "zzz999"); p.get_by_role("button", name="Devam").click()
    dogru("bulunamadı" in yazi(".form-uyari"), "yanlış kodda uyarı çıkar")
    p.fill("#kod", kod.lower()); p.get_by_role("button", name="Devam").click(); p.wait_for_timeout(200)
    dogru(p.locator(".adkart").count() == 3 and yazi("h1") == "2-B", "kod doğruysa sınıfın adları çıkar")
    cek("d3_adsec")
    p.locator(".adkart", has_text="Ali K.").click(); p.wait_for_timeout(250)
    dogru(yazi("h1") == "Merhaba, Ali K." and p.locator(".gorevkart").count() == 1 and "Bil Bakalım" in yazi(".gorevkart"), "öğrenci sayfasında yalnızca kendisine görünen bölüm var")
    dogru(p.locator(".oduller .odul.yok").count() == 12, "başlangıçta on iki rozet de kazanılmamış")
    p.locator(".gorevkart").click(); p.wait_for_timeout(300)
    dogru(yazi(".startcard h2") == "Bil Bakalım", "şablonu belli bölüm doğrudan o oyunu açar")
    p.get_by_role("button", name="Başla").click()
    for _ in range(80):
        if p.locator(".end").count(): break
        o = p.locator(".opts .opt:not(.bad):not(.ok):not([disabled])")
        if o.count(): o.first.click()
        p.wait_for_timeout(160)
    dogru(p.locator(".end").count() == 1, "oyun biter")
    kz = yazi(".kazanc")
    dogru("puan" in kz and "+" in kz and "Bölüm tamam" in kz and p.locator(".kazanc .odul.yeni").count() >= 2, "bitiş kartında puan, tamamlanan bölüm ve yeni rozetler: " + kz.replace("\n", " ")[:90])
    tasma("bitiş kartı"); cek("d4_bitis")
    r = veri()["sonuc"]
    dogru(len(r) == 1 and r[0]["key"] == key and r[0]["oyun"] == "test" and r[0]["gorev"] == g[0]["id"] and r[0]["n"] == 6 and "kume" in r[0] and r[0]["olc"] == 1, "sonuç bölüme bağlı ve düzey kümeleriyle yazılır")
    p.get_by_role("button", name="Başka oyun seç").click(); p.wait_for_timeout(250)
    dogru("Ali K." in yazi(".ustkisi") and p.locator("#games .oyunkart").count() > 3 and p.locator(".gonder").count() == 0, "öğrenci oturumunda üst çubukta adı yazar, gönder kutusu görünmez")
    # 5 Öbür öğrenci: kendisine özel bölümü görür
    p.locator(".ustkisi").click(); p.wait_for_timeout(200)
    dogru(p.locator(".oduller .odul:not(.yok)").count() >= 2 and p.locator(".yol .tas").count() >= 2, "sayfada kazanılan rozetler ve yol taşları görünür")
    cek("d5_ben")
    p.get_by_role("button", name="Çıkış").click(); p.wait_for_timeout(250)
    dogru(p.locator(".ustdug").count() == 1 and p.locator(".ogrbant.giris-bant").count() == 1, "çıkınca ana sayfada sınıf modu girişleri görünür")
    p.locator(".giris-bant .go", has_text="Sınıfa gir").click(); p.locator(".girisbol .suz", has_text="2-B").click(); p.locator(".adkart", has_text="Ece T.").click(); p.wait_for_timeout(250)
    dogru(p.locator(".gorevkart").count() == 2 and "Sana özel" in p.locator(".gorevkart").first.inner_text(), "kişiye özel bölüm yalnızca o öğrencide ve en başta görünür")
    # 6 Öğretmen raporu, kilit
    git("ogretmen")
    p.locator(".sinifkart", has_text="2-B").click(); p.wait_for_timeout(250)
    dogru("1 / 3" in yazi(".karolar") and p.locator(".rliste .rsatir").count() >= 2 and p.locator(".sira-liste .sira").count() == 1, "rapor: bir öğrenci oynadı, çıktı ve öğrenci satırları, sıralama")
    tasma("rapor"); cek("d6_rapor")
    p.get_by_role("tab", name="Bölümler").click()
    dogru(any("1 / 3 öğrenci oynadı" in x for x in p.locator(".bolum").all_inner_texts()), "bölüm ilerlemesi yazar")
    p.locator(".anahtar-satir input").check(); p.wait_for_timeout(200)
    dogru("yalnızca" in yazi(".bildirim") and veri()["sinif"][0]["kilit"] is True, "kilit açılır")
    p.get_by_role("tab", name="Öğrenciler").click(); p.locator(".ogr", has_text="Ali K.").get_by_role("button", name="Öğrenci olarak gir").click(); p.wait_for_timeout(250)
    dogru(yazi("h1") == "Merhaba, Ali K." and p.get_by_role("button", name="Kendim oyun seçeyim").count() == 0, "kilitli sınıfta öğrenciye serbest oyun düğmesi çıkmaz")
    p.locator(".marka").click(); p.wait_for_timeout(250)
    dogru(yazi("h1") == "Merhaba, Ali K.", "kilitli sınıfta ana sayfaya gidilmez, öğrenci sayfasına dönülür")
    p.locator(".gorevkart").click(); p.wait_for_timeout(300)
    dogru(p.locator(".switch .sw").count() == 1, "kilitli bölümde yalnızca gönderilen şablon açılır")
    p.locator(".playbar .back").first.click(); p.wait_for_timeout(300)
    dogru(p.locator("header.kapak.dar").count() == 1 and p.locator(".dersbolum").count() == 0 and p.locator("#games .oyunkart").count() == 1 and p.locator(".duzsec").count() == 1, "kilitli sayfada yalnızca bölümün oyunu görünür")
    tasma("kilitli bölüm"); cek("d7_kilitli")
    # 7 Sıralama öğrenciye kapatılır
    p.locator(".geridug").click(); p.wait_for_timeout(200)
    dogru(p.locator(".sira-bolum").count() == 1, "öğrenci sayfasında sıralama var")
    git("ogretmen/" + veri()["sinif"][0]["id"] + "/rapor")
    p.locator(".sira-bolum .anahtar-satir input").uncheck(); p.wait_for_timeout(100)
    git("ben")
    dogru(yazi("h1") == "Merhaba, Ali K." and p.locator(".sira-bolum").count() == 0 and p.locator(".yol").count() == 1, "sıralama kapatılınca öğrenci görmez; yolculuğu kalır")
    # 8 Okul paneli
    git("okul")
    p.fill("#oad", "Deneme İlkokulu"); p.get_by_role("button", name="Okulu aç").click(); p.wait_for_timeout(200)
    dogru("açıldı" in yazi(".bildirim") and p.locator(".bos-durum").count() == 1, "okul açılır, bağlı sınıf yokken boş durum görünür")
    p.get_by_role("button", name="Okula bağla").click(); p.wait_for_timeout(200)
    dogru(yazi(".karo b") == "1" and p.locator(".sinifsatir").count() == 1 and veri()["sinif"][0]["kurum"] == veri()["kurum"][0]["id"], "sınıf okula bağlanır, okul raporu açılır")
    tasma("okul paneli"); cek("d8_okul")
    # 9 Örnek veri
    git("ogretmen")
    p.get_by_role("button", name="Örnek sınıfı yükle").click(); p.wait_for_timeout(400)
    dogru(p.locator(".eksik").count() >= 1 and p.locator(".rliste .rsatir.ogr").count() >= 19, "örnek sınıf raporu dolu açılır")
    p.locator(".cizelge-sar summary").click()
    dogru(p.locator(".cizelge tbody tr").count() == p.locator(".rliste .rsatir.ogr").count(), "çizelgede her öğrenciye bir satır")
    p.locator(".rliste details.rsatir summary").first.click()
    dogru(p.locator(".rliste details[open] .rsatir-ic .durum").count() >= 1, "çıktı satırı açılınca adlar durumlarıyla çıkar")
    tasma("örnek rapor"); cek("d9_ornek")
    p.locator(".rsatir.ogr").first.click(); p.wait_for_timeout(250)
    dogru(p.locator(".karo").count() == 4 and p.locator(".haftalar").count() == 1, "öğrenci raporu açılır")
    tasma("öğrenci raporu"); cek("d10_ogrenci")
    git("okul")
    dogru(p.locator(".sinifkart").count() == 2, "iki okul listelenir")
    p.locator(".sinifkart", has_text="Örnek İlkokulu").click(); p.wait_for_timeout(300)
    dogru(p.locator(".sinifsatir").count() == 6 and p.locator(".sira-liste .sira").count() >= 5, "örnek okul: altı sınıf ve sınıf sıralaması")
    tasma("örnek okul"); cek("d11_okul_ornek")
    git("ogretmen")
    p.get_by_role("button", name="Örnek veriyi sil").click(); p.get_by_role("button", name="Evet, sil").click(); p.wait_for_timeout(250)
    v = veri()
    dogru(len(v["sinif"]) == 1 and len(v["kurum"]) == 1 and len(v["sonuc"]) == 1 and len(v["ogrenci"]) == 3, "örnek veri silinir, gerçek kayıtlar kalır")
    # 10 Olağan mod: sınıf modundan iz yok (oturum ve kayıtlar cihazda dursa bile)
    p.goto(KOK + "/#/ogretmen"); p.reload(); p.wait_for_timeout(300)
    dogru(p.evaluate("SINIF.ACIK") is False and p.locator(".ustdug, .ustkisi, .ogrbant").count() == 0 and "Öğrenme çıktısını seç" in yazi("h1"), "olağan modda sınıf modu kapalı, ana sayfa açılır")
    p.goto(KOK + "/#/2/hayat/2/" + key); p.reload(); p.wait_for_timeout(300)
    dogru(p.locator(".gonder").count() == 0 and p.locator("#games .oyunkart").count() > 3, "olağan modda gönder kutusu yok, oyunlar açık")
    p.locator("#games .oyunkart.test").click(); p.get_by_role("button", name="Başla").click()
    for _ in range(80):
        if p.locator(".end").count(): break
        o = p.locator(".opts .opt:not(.bad):not(.ok):not([disabled])")
        if o.count(): o.first.click()
        p.wait_for_timeout(160)
    dogru(p.locator(".end").count() == 1 and p.locator(".kazanc").count() == 0 and len(veri()["sonuc"]) == 1, "olağan modda oyun sonucu sınıf kaydına yazılmaz")
    dogru(not js, "sayfa hatası yok: " + " | ".join(js[:3]))
    b.close()
print((str(len(hatalar)) + " hata, " if hatalar else "sınıf modu (tarayıcı, " + str(GEN) + " px): sorun yok, ") + str(say[0]) + " denetim")
sys.exit(1 if hatalar else 0)
