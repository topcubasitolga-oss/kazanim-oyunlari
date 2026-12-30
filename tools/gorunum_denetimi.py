# -*- coding: utf-8 -*-
"""Görünüm denetimi: sayfaları birkaç pencere genişliğinde açar, ölçülebilir tasarım kusurlarını sayar.

Kullanım: python3 tools/gorunum_denetimi.py [--url http://127.0.0.1:8765/index.html] [--gen 320,390,768,1280,1440,1920]

Bakılanlar:
  taşma     : sayfa yatayda kayıyor mu, pencereden geniş öğe var mı
  kırık     : yüklenmeyen resim
  küçük yazı: 12 pikselden küçük görünen yazı
  karşıtlık : yazı ile zemini arasında 4,5:1 (iri yazıda ve yıldız simgelerinde 3:1) altında kalan çiftler (resim üstündeki yazılar atlanır)
  dokunma   : 768 piksele kadar olan pencerelerde 44 pikselden küçük düğme ve bağlantı
  kırılan   : etiketi iki satıra düşen düğme
  kapak     : 1280x800 pencerede başlık, arama, sınıf düğmeleri ve karakterlerin başı kaydırmadan görünüyor mu
Çıkış kodu kusur varsa 1 olur."""
import argparse
import asyncio
import json
import sys

from playwright.async_api import async_playwright

JS = r"""
(gen) => {
  const out = { tasma: [], kirik: [], kucuk: [], karsitlik: [], dokunma: [], kirilan: [] };
  const de = document.documentElement;
  if (de.scrollWidth > de.clientWidth + 1) out.tasma.push('sayfa ' + de.scrollWidth + ' > ' + de.clientWidth);
  const ad = e => (e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' "' + (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 24) + '"');
  const gorunur = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && r.height > 0 && c.visibility !== 'hidden' && c.display !== 'none' && +c.opacity > 0.05; };
  const rgb = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[,\/\s]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; };
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c.r) + .7152 * f(c.g) + .0722 * f(c.b); };
  const oran = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  // zemin: yukarı doğru ilk saydam olmayan renk; arada resimli zemin varsa ölçülmez
  const zemin = e => { for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const c = getComputedStyle(n); if (c.backgroundImage !== 'none') return null; const k = rgb(c.backgroundColor); if (k && k.a >= .98) return k; if (k && k.a > .05) return null; } return { r: 255, g: 255, b: 255, a: 1 }; };
  document.querySelectorAll('img').forEach(i => { if (i.complete && !i.naturalWidth && gorunur(i)) out.kirik.push(i.getAttribute('src').slice(0, 60)); });
  document.querySelectorAll('body *').forEach(e => {
    if (!gorunur(e) || e.closest('svg, [hidden], .confetti')) return;
    const r = e.getBoundingClientRect();
    const kayar = n => { for (n = n.parentElement; n; n = n.parentElement) if (/auto|scroll/.test(getComputedStyle(n).overflowX)) return true; return false; };   // yatay kayan şeridin içi taşma sayılmaz
    if (r.right > de.clientWidth + 2 && r.left < de.clientWidth && !e.closest('.kapak-daire, .frame') && !kayar(e)) out.tasma.push(ad(e) + ' sağ ' + Math.round(r.right));
    const yazili = [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim().length > 1);
    if (yazili) {
      const c = getComputedStyle(e), px = parseFloat(c.fontSize);
      if (c.clipPath !== 'none' && r.width <= 2) return;
      if (px < 12) out.kucuk.push(ad(e) + ' ' + px + 'px');
      const f = rgb(c.color), z = zemin(e);
      if (f && z && f.a > .9 && !e.closest('.frame')) { const k = oran(f, z), iri = px >= 24 || (px >= 18.66 && +c.fontWeight >= 700) || e.matches('.yildizlar, .bigstars'); if (k < (iri ? 3 : 4.5)) out.karsitlik.push(ad(e) + ' ' + k.toFixed(2) + ' (' + c.color + ' / rgb(' + z.r + ',' + z.g + ',' + z.b + '))'); }
    }
    if (e.matches('button, a[href], input, summary')) {
      if (gen <= 768 && (r.width < 43.5 || r.height < 43.5) && e.tabIndex !== -1 && !e.closest('.frame')) out.dokunma.push(ad(e) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
      if (e.matches('.sinif, .suz, .go, .back, .arama-git, .sesdug, .metindug')) { const lh = parseFloat(getComputedStyle(e).lineHeight) || parseFloat(getComputedStyle(e).fontSize) * 1.5; const ic = [...e.querySelectorAll('span')].concat([e]).filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())); if (ic.some(x => x.getClientRects().length > 1 || x.getBoundingClientRect().height > lh * 1.7 && x !== e)) out.kirilan.push(ad(e)); }
    }
  });
  for (const k in out) out[k] = [...new Set(out[k])];
  return out;
}
"""


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--url', default='http://127.0.0.1:8765/index.html')
    ap.add_argument('--gen', default='320,390,768,1280,1440,1920')
    ap.add_argument('--yol', default='1/turkce/1/T.D.1.1@1')
    a = ap.parse_args()
    toplam = 0
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for gen in [int(x) for x in a.gen.split(',')]:
            yuk = 800 if gen >= 1024 else 844
            pg = await b.new_page(viewport={'width': gen, 'height': yuk})
            await pg.add_init_script("try { localStorage.setItem('ko-tanitim', '1') } catch (e) {}")   # ilk girişteki tanıtım sayfası açılmasın: ana sayfa denetlenir
            hata = []
            pg.on('pageerror', lambda e: hata.append(str(e)[:160]))
            sayfalar = [('ana sayfa', ''), ('seçim', '#/' + a.yol.replace('@', '%40')), ('arama', '?ara')]
            for adi, ek in sayfalar:
                # her sayfa ayrı sorgu ekiyle açılır: yalnızca # değişirse sayfa yeniden yüklenmez
                await pg.goto(a.url + '?d=' + str(sayfalar.index((adi, ek))) + ('' if ek == '?ara' else ek)); await pg.wait_for_timeout(1300)
                if ek == '?ara':
                    await pg.fill('#q', 'kesir'); await pg.wait_for_timeout(300)
                r = await pg.evaluate(JS, gen)
                if adi == 'ana sayfa' and gen == 1280:
                    k = await pg.evaluate("""() => ['.kapak h1', '.arama', '.siniflar', '.ark-balon'].map(s => [s, Math.round(document.querySelector(s).getBoundingClientRect().bottom)])""")
                    r['kapak'] = [s + ' alt ' + str(alt) for s, alt in k if alt > 800]
                yaz(gen, adi, r); toplam += sum(len(v) for v in r.values())
            # oyun ekranı: başlangıç kartı ve ilk soru
            await pg.goto(a.url + '?d=9#/' + a.yol.replace('@', '%40')); await pg.wait_for_selector('#games .game.test'); await pg.click('#games .game.test')
            await pg.wait_for_selector('.startcard .go'); await pg.wait_for_timeout(500)
            r = await pg.evaluate(JS, gen); yaz(gen, 'başlangıç kartı', r); toplam += sum(len(v) for v in r.values())
            if hata:
                print(gen, 'sayfa hatası', hata[:3]); toplam += len(hata)
            await pg.close()
        await b.close()
    print('toplam kusur:', toplam)
    sys.exit(1 if toplam else 0)


def yaz(gen, adi, r):
    dolu = {k: v for k, v in r.items() if v}
    if not dolu:
        print('%5d  %-16s temiz' % (gen, adi)); return
    for k, v in dolu.items():
        print('%5d  %-16s %-9s %d: %s' % (gen, adi, k, len(v), ' | '.join(v[:6])))


if __name__ == '__main__':
    asyncio.run(main())
