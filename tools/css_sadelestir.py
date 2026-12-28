# -*- coding: utf-8 -*-
"""style.css içindeki ölü bildirimleri ayıklar: görünümü değiştirmeden dosyayı sadeleştirir.

Kullanım: python3 tools/css_sadelestir.py [--yaz] [style.css]
  --yaz verilmezse yalnızca rapor yazar.

Bir bildirim şu durumda ölüdür: aynı seçici, aynı (ya da koşulsuz) bağlamda daha sonra yeniden yazılmış ve aynı özelliği
(ya da onu sıfırlayan kısaltmayı) en az aynı öncelikle vermiştir. Böyle bir bildirim hiçbir öğede kazanamaz; silinmesi
basamaklamayı değiştirmez. Seçici listelerinde (a, b) listedeki her seçici için bu koşul ayrı ayrı aranır.
Dokunulmayanlar: @keyframes, @font-face, aynı kural içindeki yinelenen özellikler (bilerek yazılmış yedekler),
sonraki değeri yeni birimlerle (dvh, svh...) yazılmış özellikler (eski tarayıcı yedeği olabilir).
Biçim ve yorumlar korunur; yalnızca ölü bildirimlerin ve boş kalan kuralların metni çıkarılır."""
import re
import sys

KISALTMA = {
    'margin': ['margin-top', 'margin-right', 'margin-bottom', 'margin-left'],
    'padding': ['padding-top', 'padding-right', 'padding-bottom', 'padding-left'],
    'inset': ['top', 'right', 'bottom', 'left'],
    'border-radius': ['border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius'],
    'background': ['background-color', 'background-image', 'background-position', 'background-size', 'background-repeat',
                   'background-attachment', 'background-origin', 'background-clip'],
    'font': ['font-size', 'font-weight', 'font-style', 'font-family', 'line-height', 'font-variant', 'font-stretch'],
    'transition': ['transition-property', 'transition-duration', 'transition-timing-function', 'transition-delay'],
    'animation': ['animation-name', 'animation-duration', 'animation-timing-function', 'animation-delay', 'animation-iteration-count',
                  'animation-direction', 'animation-fill-mode', 'animation-play-state'],
    'flex': ['flex-grow', 'flex-shrink', 'flex-basis'],
    'gap': ['row-gap', 'column-gap'],
    'outline': ['outline-width', 'outline-style', 'outline-color'],
    'overflow': ['overflow-x', 'overflow-y'],
    'place-items': ['align-items', 'justify-items'],
    'place-content': ['align-content', 'justify-content'],
    'place-self': ['align-self', 'justify-self'],
    'grid-template': ['grid-template-rows', 'grid-template-columns', 'grid-template-areas'],
    'grid-column': ['grid-column-start', 'grid-column-end'],
    'grid-row': ['grid-row-start', 'grid-row-end'],
    'text-decoration': ['text-decoration-line', 'text-decoration-color', 'text-decoration-style', 'text-decoration-thickness'],
    'list-style': ['list-style-type', 'list-style-position', 'list-style-image'],
    'border-color': ['border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color'],
    'border-width': ['border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width'],
    'border-style': ['border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style'],
}
KENAR = ['top', 'right', 'bottom', 'left']
KISALTMA['border'] = (['border-width', 'border-style', 'border-color'] + ['border-' + k for k in KENAR]
                      + ['border-%s-%s' % (k, t) for k in KENAR for t in ('width', 'style', 'color')])
for _k in KENAR:
    KISALTMA['border-' + _k] = ['border-%s-%s' % (_k, t) for t in ('width', 'style', 'color')]
KAPSAR = {}
for _s, _l in KISALTMA.items():
    for _p in _l:
        KAPSAR.setdefault(_p, set()).add(_s)
YENI_BIRIM = re.compile(r'\d(dvh|svh|lvh|dvw|svw|lvw|cqw|cqh)\b')
ATLA = ('@keyframes', '@-webkit-keyframes', '@font-face', '@page', '@property')


def isaretle(s):
    """Yorum ve dize dışındaki, parantez derinliği 0 olan { } ; işaretlerinin yerlerini verir."""
    i, n, d, out = 0, len(s), 0, []
    while i < n:
        c = s[i]
        if c == '/' and s[i + 1:i + 2] == '*':
            j = s.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        if c in '"\'':
            j = i + 1
            while j < n and s[j] != c:
                j += 2 if s[j] == '\\' else 1
            i = j + 1; continue
        if c == '(':
            d += 1
        elif c == ')':
            d = max(0, d - 1)
        elif d == 0 and c in '{};':
            out.append((i, c))
        i += 1
    return out


def yorumsuz(t):
    return re.sub(r'\s+', ' ', re.sub(r'/\*.*?\*/', ' ', t, flags=re.S)).strip()


def secici_bol(t):
    out, d, a = [], 0, 0
    for i, c in enumerate(t):
        if c == '(':
            d += 1
        elif c == ')':
            d -= 1
        elif c == ',' and d == 0:
            out.append(t[a:i].strip()); a = i + 1
    out.append(t[a:].strip())
    return [x for x in out if x]


def coz(s):
    """Kuralları belge sırasıyla döndürür: dict(ctx, sec, bas, son, govde_bas, govde_son, bild=[dict(ad, deger, onem, bas, son)])."""
    isr = isaretle(s)
    kurallar = []

    def blok(k, bas, ctx):          # k: isr içindeki konum, bas: bu bloğun metindeki başlangıcı
        onceki = bas
        while k < len(isr):
            yer, c = isr[k]
            if c == '}':
                return k
            if c == ';':             # blok dışı ifade (@import, @charset)
                onceki = yer + 1; k += 1; continue
            # c == '{': kural ya da kapsayıcı başlıyor
            onluk = s[onceki:yer]; ad = yorumsuz(onluk)
            # eşleşen kapanışı bul
            der, j = 1, k + 1
            ic_blok = False
            while j < len(isr) and der:
                if isr[j][1] == '{':
                    der += 1; ic_blok = True
                elif isr[j][1] == '}':
                    der -= 1
                j += 1
            kapanis = isr[j - 1][0]
            if ad.startswith('@'):
                if not ad.startswith(ATLA) and ic_blok or ad.startswith(('@media', '@supports', '@container', '@layer')):
                    blok(k + 1, yer + 1, ctx + (ad,))
            else:
                # onluk başındaki boşluk ve yorumları kuralın dışında bırak
                m = re.match(r'(?:\s|/\*.*?\*/)*', onluk, flags=re.S)
                kbas = onceki + m.end()
                bild, a = [], yer + 1
                for t in range(k + 1, j):
                    y2, c2 = isr[t]
                    if c2 in ';}':
                        parca = s[a:y2]
                        if ':' in yorumsuz(parca):
                            temiz = yorumsuz(parca); adp, _, deg = temiz.partition(':')
                            onem = bool(re.search(r'!\s*important\s*$', deg))
                            bild.append(dict(ad=adp.strip().lower() if not adp.strip().startswith('--') else adp.strip(),
                                             deger=deg.strip(), onem=onem, bas=a, son=y2 + (1 if c2 == ';' else 0)))
                        a = y2 + 1
                kurallar.append(dict(ctx=ctx, sec=secici_bol(ad), bas=kbas, son=kapanis + 1, govde_bas=yer + 1, govde_son=kapanis, bild=bild))
            onceki = kapanis + 1; k = j
        return k

    blok(0, 0, ())
    return kurallar


def oluleri_bul(kurallar):
    # (ctx, seçici, özellik) -> sonraki kuralların sıra numaraları ve önemleri
    sonra = {}
    for i, k in enumerate(kurallar):
        for b in k['bild']:
            if YENI_BIRIM.search(b['deger']):
                continue
            for sc in k['sec']:
                sonra.setdefault((k['ctx'], sc, b['ad']), []).append((i, b['onem']))
    olu = []
    for i, k in enumerate(kurallar):
        for n, b in enumerate(k['bild']):
            adaylar = {b['ad']} | KAPSAR.get(b['ad'], set())

            def ortulu(sc):
                for ctx in ({k['ctx'], ()} if k['ctx'] else {()}):
                    for ad in adaylar:
                        for (j, onem) in sonra.get((ctx, sc, ad), ()):
                            if j > i and (onem or not b['onem']):
                                return True
                return False
            if k['sec'] and all(ortulu(sc) for sc in k['sec']):
                olu.append((i, n))
    return olu


def sadelestir(s):
    kurallar = coz(s)
    olu = oluleri_bul(kurallar)
    sil = []
    by = {}
    for i, n in olu:
        by.setdefault(i, set()).add(n)
    bos = 0
    for i, ns in by.items():
        k = kurallar[i]
        if len(ns) == len(k['bild']) and k['bild']:
            sil.append((k['bas'], k['son'])); bos += 1
        else:
            for n in ns:
                b = k['bild'][n]; sil.append((b['bas'], b['son']))
    sil.sort()
    out, a = [], 0
    for bas, son in sil:
        if bas < a:
            continue
        out.append(s[a:bas]); a = son
    out.append(s[a:])
    t = ''.join(out)
    t = re.sub(r'\{\s*;', '{', t)
    t = re.sub(r'[ \t]+\n', '\n', t)
    t = re.sub(r'\n{3,}', '\n\n', t)
    t = re.sub(r'\{[ \t]{2,}', '{ ', t)
    t = re.sub(r';[ \t]{2,}(?=\S)', '; ', t)
    return t, len(kurallar), len(olu), bos


if __name__ == '__main__':
    yaz = '--yaz' in sys.argv
    yol = [a for a in sys.argv[1:] if not a.startswith('--')]
    yol = yol[0] if yol else 'style.css'
    s = open(yol, encoding='utf-8').read()
    toplam_olu = toplam_bos = 0
    for tur in range(6):             # bir geçişte açılan yeni ölüler için yinele
        t, nk, no, nb = sadelestir(s)
        toplam_olu += no; toplam_bos += nb
        if t == s:
            break
        s = t
    print('kural: %d, ayıklanan bildirim: %d, boşalan kural: %d, yeni boyut: %d bayt' % (nk, toplam_olu, toplam_bos, len(s.encode('utf-8'))))
    if yaz:
        open(yol, 'w', encoding='utf-8').write(s)
