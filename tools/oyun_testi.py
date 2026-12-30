# -*- coding: utf-8 -*-
"""Bütün oyunları gerçek dokunuşlarla baştan sona oynatan test.
Kullanım: python3 tools/oyun_testi.py --url http://127.0.0.1:8765/index.html --boyut 768x1024 [--her 1] [--oyun cark,test] [--cikti sonuc.json]
Soru türü seçimi: --sec b --anahtar HB.2.2.1  (sec: 1, 2, 3, b ya da a; adresin beşinci parçası). Deneme modu: --sorgu deneme
Her ders-sınıf için öğrenme çıktıları seçer, her açık oyunu başlatır ve tools/oyun_botu.js ile sonuna kadar oynar.
Dokunmadan önce öğenin ortasında başka bir öğe var mı (üstü kapalı mı), ekranda mı diye bakar; sayfa hatalarını,
yatay taşmayı, kesilen yazıları, bitmeyen oyunları raporlar. Zaman 4 kat hızlı akar, ses taklit edilir.
Sesin kaynağını da sınar: hazır sesi olmayan metin ve yeni sesli derste (ses.js: SES_C) şimdiki sesin paketinden,
öbür derslerde yeni sesin paketinden gelen ses kusur sayılır; sonunda istenen paketler yazılır."""
import argparse, asyncio, collections, json, os, re, time
from playwright.async_api import async_playwright

BOT = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "oyun_botu.js"), encoding="utf-8").read()


class Kusur(dict):
    def __missing__(self, k):
        print("   KUSUR:", " ".join(x for x in k if x), flush=True)
        v = self[k] = []
        return v


async def tap(pg, kusur, yer):
    r = await pg.evaluate("__bot.hit()")
    if not r.get("vis"):
        kusur[("görünmüyor", r.get("el", "?"), "")].append(yer); await pg.evaluate("__bot.jsclick()"); return
    if not r.get("inView"):
        kusur[("ekran dışında", r["el"], "")].append(yer); await pg.evaluate("__bot.jsclick()"); return
    if not r.get("ok"):
        kusur[("üstü kapalı", r["el"], r["top"])].append(yer); await pg.evaluate("__bot.jsclick()"); return
    await pg.mouse.click(r["x"], r["y"])


async def mark_and_tap(pg, sel, kusur, yer):
    ok = await pg.evaluate("s => { const e = document.querySelector(s); document.querySelectorAll('[data-bot]').forEach(x => x.removeAttribute('data-bot')); if (e) e.setAttribute('data-bot', '1'); return !!e; }", sel)
    if ok:
        await tap(pg, kusur, yer)
    return ok


async def oyna(pg, url, key, yol, gid, kusur, sonuc, n, sorgu=""):
    yer = f"{key} {gid}"
    await pg.goto(f"{url}?{sorgu + '&' if sorgu else ''}r={n}#/{yol}")
    await pg.wait_for_selector("#games .game", timeout=15000)
    if not await pg.query_selector(f"#games .game.{gid}:not(:disabled)"):
        return None
    await mark_and_tap(pg, f"#games .game.{gid}", kusur, yer)
    await pg.wait_for_selector(".startcard .go", timeout=5000)
    await mark_and_tap(pg, ".startcard .go", kusur, yer)
    t0 = time.time(); adim = 0; tahmin = 0; dinle = False
    while time.time() - t0 < 60:
        await asyncio.sleep(0.05)
        r = await pg.evaluate("([g, k]) => __bot.next(g, k)", [gid, key])
        if r["act"] == "done":
            sonuc.append({"yer": yer, "sure": round(time.time() - t0, 1), "adim": adim, "yildiz": r.get("yildiz"), "tahmin": tahmin, "bitti": True})
            if gid == "test":   # bitiş düğmeleri
                await mark_and_tap(pg, ".end .endbtns .go", kusur, yer + " (Tekrar oyna)")
                await asyncio.sleep(0.4)
                if not await pg.query_selector(".frame .stage.test"):
                    kusur[("Tekrar oyna çalışmadı", "", "")].append(yer)
            return True
        if r["act"] == "click":
            if not dinle and await pg.query_selector(".frame .stage .listen"):   # ilk soruda dinle ve seçenek hoparlörünü de dene
                dinle = True
                await mark_and_tap(pg, ".frame .stage .listen", kusur, yer + " (Dinle)")
                await mark_and_tap(pg, ".frame .stage .ospk", kusur, yer + " (seçenek sesi)")
                o = await pg.evaluate("__bot.overflow()")
                if o["sw"] > o["iw"] + 1:
                    kusur[("yatay taşma", f"{o['sw']}>{o['iw']}", "")].append(yer)
                for k in o["kesik"][:3]:
                    kusur[("kesik yazı", k.split(":")[0], "")].append(yer + " " + k)
                await pg.evaluate("([g, k]) => __bot.next(g, k)", [gid, key])
            if r.get("bilgi") == "tahmin":
                tahmin += 1
            await tap(pg, kusur, yer)
            await pg.evaluate("__bot.commit()")
            adim += 1
    sonuc.append({"yer": yer, "sure": 60, "adim": adim, "bitti": False})
    kusur[("bitmedi (takıldı)", "", "")].append(yer)
    durum = await pg.evaluate("() => { const s = document.querySelector('.frame .stage'); return s ? s.innerText.replace(/\\s+/g, ' ').slice(0, 160) : 'yok'; }")
    print("   TAKILDI:", yer, "|", durum, flush=True)
    await pg.screenshot(path=f"/tmp/takildi_{key}_{gid}.png".replace("@", "_"))
    return False


SES_C = json.loads(re.search(r"const SES_C = (\[[^\]]*\])", open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "ses.js"), encoding="utf-8").read()).group(1))


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", default="http://127.0.0.1:8765/index.html")
    ap.add_argument("--boyut", default="768x1024")
    ap.add_argument("--her", type=int, default=1, help="her ders-sınıftan kaç çıktı")
    ap.add_argument("--oyun", default="")
    ap.add_argument("--ders", default="")
    ap.add_argument("--hiz", type=float, default=0.25)
    ap.add_argument("--cikti", default="")
    ap.add_argument("--parca", default="0/1", help="i/n: çıktıların yalnızca bu parçası (paralel koşmak için)")
    ap.add_argument("--anahtar", default="", help="yalnızca bu çıktılar (virgülle; ör. DKAB.4.1.1,T.D.2.3@5)")
    ap.add_argument("--sorgu", default="", help="adrese eklenecek sorgu (ör. deneme)")
    ap.add_argument("--sec", default="", help="soru türü seçimi: 1, 2, 3, b (bağlam temelli), a (sözlü ve açık uçlu)")
    a = ap.parse_args()
    W, H = map(int, a.boyut.split("x"))
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": W, "height": H}, has_touch=False, service_workers="block")   # deneme adresindeki sayfa yalıtımı (sw.js) testi yenilemesin
        hatalar = []
        pg.on("pageerror", lambda e: hatalar.append(str(e)[:300]))
        await pg.add_init_script("window.__HIZ = %s;\n" % a.hiz + BOT)
        await pg.goto(a.url); await pg.wait_for_timeout(400)
        secim = await pg.evaluate("""(her) => { const out = []; MUF.c.forEach(([id, n, gs]) => gs.forEach(([g, us]) => {
            const seen = {}; us.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
            const ks = []; us.forEach((u, ai) => u[1].forEach(o => { const k = seen[o[0]] > 1 ? o[0] + '@' + (ai + 1) : o[0]; if (BANK.info(k).ready) { const x = BANK.get(k, 0); ks.push([ai + 1, k, (x.quiz.length > 3) + (x.pairs.length > 3) + (x.groups.length > 0) + (x.orders.length > 0)]); } }));
            ks.sort((p, q) => q[2] - p[2]);
            const step = Math.max(1, Math.floor(ks.length / her));
            for (let i = 0; i < her && i * step < ks.length; i++) { const z = ks[i * step]; out.push([id, g, z[0], z[1]]); } })); return out; }""", a.her)
        if a.anahtar:
            secim = await pg.evaluate("""(keys) => { const out = []; MUF.c.forEach(([id, n, gs]) => gs.forEach(([g, us]) => {
                const seen = {}; us.forEach(u => u[1].forEach(o => { seen[o[0]] = (seen[o[0]] || 0) + 1; }));
                us.forEach((u, ai) => u[1].forEach(o => { const k = seen[o[0]] > 1 ? o[0] + '@' + (ai + 1) : o[0]; if (keys.includes(k)) out.push([id, g, ai + 1, k]); })); })); return out; }""", a.anahtar.split(","))
        if a.ders:
            secim = [s for s in secim if s[0] in a.ders.split(",")]
        pi, pn = map(int, a.parca.split("/"))
        secim = secim[pi::pn]
        oyunlar = a.oyun.split(",") if a.oyun else ["zirve", "yarisma", "test", "kutu", "balon", "esle", "hafiza", "grup", "cark", "dy", "bul", "kart", "kostebek", "sirala", "labirent", "meyve", "anlat"]
        print(f"{len(secim)} çıktı × {len(oyunlar)} oyun, ekran {W}x{H}", flush=True)
        kusur = Kusur(); sonuc = []; n = 0
        paket = collections.Counter(); cihaz = collections.Counter()
        for ders, g, area, key in secim:
            yol = f"{g}/{ders}/{area}/{key.replace('@', '%40')}" + (f"/{a.sec}" if a.sec else "")
            once = len(hatalar)
            for gid in oyunlar:
                n += 1
                try:
                    await oyna(pg, a.url, key, yol, gid, kusur, sonuc, n, a.sorgu)
                    ses = await pg.evaluate("window.__ses || { paket: {}, cihaz: [] }")
                    paket.update(ses["paket"].keys())
                    for t in ses["cihaz"]:
                        cihaz[t] += 1
                        kusur[("hazır ses yok", t[:70], gid)].append(key)
                    # Ses ayrımı: yeni sesle okunan derste (ses.js: SES_C) her ses yeni sesin paketlerinden (c-*) gelmeli,
                    # öbür derslerde yeni sesin paketi istenmemeli. Denenen çıktılar da yeni sestedir; deneme modunda bakılmaz.
                    if "deneme" not in a.sorgu:
                        csesli = f"{ders}-{g}" in SES_C
                        for pk in ses["paket"]:
                            if csesli != pk.startswith("c-"):
                                kusur[("ses karışıyor", ("şimdiki sesin paketi " if csesli else "yeni sesin paketi ") + pk, gid)].append(key)
                except Exception as e:
                    kusur[("test hatası", type(e).__name__, "")].append(f"{key} {gid}: {str(e)[:120]}")
            yeni = hatalar[once:]
            for h in yeni:
                kusur[("sayfa hatası", h[:120], "")].append(key)
            bit = [s for s in sonuc if s["yer"].startswith(key + " ")]
            print(f"{ders} {g} {key}: {sum(1 for s in bit if s['bitti'])}/{len(bit)} bitti, kusur türü {len(kusur)}", flush=True)
        await b.close()
    print("\n=== KUSURLAR ===")
    for (tur, el, ust), yerler in sorted(kusur.items(), key=lambda x: -len(x[1])):
        print(f"{len(yerler):4d}  {tur}: {el} {('← ' + ust) if ust else ''}\n      örnek: {', '.join(yerler[:3])}")
    yavas = sorted([s for s in sonuc if s["bitti"]], key=lambda s: -s["sure"])[:5]
    print("\nen uzun süren:", [(s["yer"], s["sure"]) for s in yavas])
    print("tahminle oynanan adım:", sum(s.get("tahmin", 0) for s in sonuc), "bitmeyen:", [s["yer"] for s in sonuc if not s["bitti"]])
    # Ses: oyunlar sırasında hangi paketlerden ses istendi; hazır sesi bulunmayan (cihaz sesine düşen) metin oldu mu.
    print("ses paketleri:", ", ".join(sorted(paket)) or "yok")
    print("hazır sesi olmayan metin:", len(cihaz), list(cihaz)[:8] if cihaz else "")
    if a.cikti:
        json.dump({"kusur": {" | ".join(k): v for k, v in kusur.items()}, "sonuc": sonuc}, open(a.cikti, "w"), ensure_ascii=False, indent=1)


asyncio.run(main())
