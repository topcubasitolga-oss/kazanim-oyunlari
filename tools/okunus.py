# -*- coding: utf-8 -*-
"""Ekrandaki metni seslendirme motorunun doğru okuyacağı biçime çevirir (Türkçe ve İngilizce).
Sayılar, kesirler, saatler, birimler, işlem işaretleri, kısaltmalar ve emojiler burada ele alınır."""
import re
import regex

BIR = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
ON = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]
UNLU = "aeıioöuü"
KALIN = "aıou"


def sayi(n):
    n = int(n)
    if n == 0:
        return "sıfır"
    if n < 0:
        return "eksi " + sayi(-n)
    parca = []
    for deger, ad in ((10 ** 9, "milyar"), (10 ** 6, "milyon"), (1000, "bin")):
        if n >= deger:
            k, n = divmod(n, deger)
            parca.append(ad if (deger == 1000 and k == 1) else sayi(k) + " " + ad)
    if n >= 100:
        y, n = divmod(n, 100)
        parca.append("yüz" if y == 1 else BIR[y] + " yüz")
    if n >= 10:
        parca.append(ON[n // 10])
        n %= 10
    if n:
        parca.append(BIR[n])
    return " ".join(parca)


def son_unlu(s):
    for c in reversed(s.lower()):
        if c in UNLU:
            return c
    return "e"


def dort4(s):
    v = son_unlu(s)
    return {"a": "ı", "ı": "ı", "o": "u", "u": "u", "e": "i", "i": "i", "ö": "ü", "ü": "ü"}[v]


def yumusat(kok):
    # sayı adlarında ünlüyle başlayan ekten önce yalnızca "dört" yumuşar
    return kok[:-1] + "d" if kok.endswith("dört") else kok


def ek(kok, e):
    """Yazıda kesme işaretiyle verilen eki, okunan sözcüğe göre yeniden uyumlar."""
    s = e.lower()
    if not s:
        return kok
    v = son_unlu(kok)
    kalin = v in KALIN
    unlu_son = kok[-1].lower() in UNLU
    sert = kok[-1].lower() in "çfhkpsşt"
    A = "a" if kalin else "e"
    I = dort4(kok)
    m = re.fullmatch(r"[dt][ae](n)?", s)                      # bulunma / ayrılma
    if m:
        return kok + ("t" if sert else "d") + A + (m.group(1) or "")
    if re.fullmatch(r"(y)?[ae]", s):                          # yönelme
        return (kok + "y" + A) if unlu_son else yumusat(kok) + A
    if re.fullmatch(r"(y)?[ıiuü]", s):                        # belirtme
        return (kok + "y" + I) if unlu_son else yumusat(kok) + I
    if re.fullmatch(r"s[ıiuü]", s) or (re.fullmatch(r"[ıiuü]", s) and unlu_son):  # iyelik
        return kok + ("s" if unlu_son else "") + I
    if re.fullmatch(r"(n)?[ıiuü]n", s):                       # tamlayan
        return (kok + "n" + I + "n") if unlu_son else yumusat(kok) + I + "n"
    if re.fullmatch(r"(ş)?[ae]r", s):                         # üleştirme
        return kok + ("ş" if unlu_son else "") + A + "r"
    if re.fullmatch(r"[ıiuü]?nc[ıiuü]", s):                   # sıra
        return sira(kok)
    if re.fullmatch(r"l[ae]r", s):
        return kok + "l" + A + "r"
    if re.fullmatch(r"l[ıiuü]k", s):
        return kok + "l" + I + "k"
    if re.fullmatch(r"l[ae]", s):
        return kok + "l" + A
    if re.fullmatch(r"[dt][ae]k[iı]", s):
        return kok + ("t" if sert else "d") + A + "ki"
    return kok + s


def sira(kok):
    I = dort4(kok)
    return (kok + "nc" + I) if kok[-1] in UNLU else yumusat(kok) + I + "nc" + I


def kesir_bulunma(payda_soz):
    son = payda_soz.split()[-1]
    return payda_soz + ("t" if son[-1] in "çfhkpsşt" else "d") + ("a" if son_unlu(son) in KALIN else "e")


BIRIM = {"cm": "santimetre", "mm": "milimetre", "km": "kilometre", "m": "metre", "kg": "kilogram", "g": "gram",
         "mL": "mililitre", "ml": "mililitre", "L": "litre", "l": "litre", "TL": "lira", "ton": "ton", "dk": "dakika",
         "sn": "saniye", "sa": "saat", "°C": "derece", "°": "derece"}
KISA = {"TBMM": "Te Be Me Me", "TRT": "Te Re Te", "TDK": "Te De Ka", "DNA": "De Ne A", "ABS": "A Be Se",
        "KKTC": "Ka Ka Te Ce", "LED": "Led", "AFAD": "Afad", "TEMA": "Tema", "MEB": "Meb", "T.C.": "Te Ce",
        "Hz.": "Hazreti", "vb.": "ve benzeri", "vs.": "vesaire", "örn.": "örneğin", "Dr.": "Doktor", "Prof.": "Profesör",
        "(s.a.v.)": "", "(a.s.)": "", "s.a.v.": "", "a.s.": "", "No.": "Numara", "TV": "Te Ve", "PTT": "Pe Te Te",
        "UNESCO": "Unesko", "UNICEF": "Yunisef", "NASA": "Nasa", "İSO": "İso"}
EMOJI = regex.compile(r"\p{Extended_Pictographic}|\p{Regional_Indicator}|[‍️⃣\U0001F3FB-\U0001F3FF]")
SEKIL = re.compile(r"[‖◖◗▬─┈⬡⌒■□▪▫◼◻●○◆◇▲△▼▽★☆✓✔✘✗⬛⬜◯◐◑◒◓]")
SAYI_EKLI = re.compile(r"(\d[\d ]*\d|\d)'([a-zçğıöşüA-ZÇĞİÖŞÜ]+)")


def _sayi_ek(m):
    return ek(sayi(m.group(1).replace(" ", "")), m.group(2))


def tr(t):
    t = t.replace("’", "'").replace("`", "'")
    # grafik çubukları: "Banyo ▮▮▮" -> "Banyo üç"
    t = re.sub(r"▮+", lambda m: " " + sayi(len(m.group(0))) + " ", t)
    t = EMOJI.sub(" ", t)
    t = SEKIL.sub(" ", t)
    t = t.replace("…", " ")
    # başlık satırları ve satır sonları
    t = re.sub(r"\s*\n\s*", lambda m: ". ", t)
    t = re.sub(r"([.!?:])\s*\.\s", r"\1 ", t)
    for k in sorted(KISA, key=len, reverse=True):
        t = re.sub(r"(?<![\wçğıöşüÇĞİÖŞÜ])" + re.escape(k) + r"(?![\wçğıöşüÇĞİÖŞÜ])", KISA[k], t)
    # binlik ayraçlı sayılar: 80 000 -> 80000
    t = re.sub(r"(?<![\d,.])\d{1,3}(?: \d{3})+(?![\d,])", lambda m: m.group(0).replace(" ", ""), t)
    # yüzde
    t = re.sub(r"%\s?(\d+)", lambda m: "yüzde " + sayi(m.group(1)), t)
    # saat 14.30
    t = re.sub(r"(?<![\d.])(\d{1,2})[.:](\d{2})(?![\d])", lambda m: sayi(m.group(1)) + ("" if m.group(2) == "00" else " " + sayi(m.group(2))), t)
    # ondalık 2,5
    t = re.sub(r"(?<![\d])(\d+),(\d+)(?![\d])", lambda m: sayi(m.group(1)) + " virgül " + sayi(m.group(2)), t)
    # tam sayılı kesir ve kesir (ekli olabilir): 3 tam 1/4, 1/4'ten
    def kesir(m):
        pay, payda, e = m.group(1), m.group(2), m.group(3)
        s = kesir_bulunma(sayi(payda)) + " " + (ek(sayi(pay), e) if e else sayi(pay))
        return " " + s + " "
    t = re.sub(r"(\d+)\s*/\s*(\d+)(?:'([a-zçğıöşü]+))?", kesir, t)
    # sayı dizileri: 62-59-56 -> virgülle
    t = re.sub(r"\d+(?:\s*-\s*\d+){2,}", lambda m: ", ".join(re.split(r"\s*-\s*", m.group(0))), t)
    # birim + ek: 5 cm'lik, TL'ye
    def birim(m):
        b = BIRIM[m.group(2)]
        return m.group(1) + (ek(b, m.group(3)) if m.group(3) else b)
    t = re.sub(r"((?:\d|kaç|Kaç)\s?)(cm|mm|km|kg|mL|ml|TL|°C|dk|sn|m|g|L|l|ton)(?:'([a-zçğıöşü]+))?(?![\wçğıöşü])", birim, t)
    t = re.sub(r"(?<![\wçğıöşü])(cm|mm|km|kg|mL|TL)(?:'([a-zçğıöşü]+))?(?![\wçğıöşü])", lambda m: ek(BIRIM[m.group(1)], m.group(2)) if m.group(2) else BIRIM[m.group(1)], t)
    # sıra sayıları: "5. adım", tek başına "3."
    t = re.sub(r"(?<![\d])(\d+)\.(?=\s+[a-zçğıöşü])", lambda m: sira(sayi(m.group(1))), t)
    t = re.sub(r"^\s*(\d+)\.\s*$", lambda m: sira(sayi(m.group(1))), t)
    # ekli sayı: 5'e, 112'yi, 10'ar
    t = SAYI_EKLI.sub(_sayi_ek, t)
    # işlem işaretleri
    t = re.sub(r"(?<=[\d\s])-(?=\s*\d)", " eksi ", t)
    t = t.replace("−", " eksi ").replace("+", " artı ").replace("×", " çarpı ").replace("÷", " bölü ")
    t = t.replace("≠", " eşit değildir ").replace("=", " eşittir ").replace("<", " küçüktür ").replace(">", " büyüktür ")
    t = t.replace("→", ", ").replace("·", ", ")
    # tek başına soru işareti: "kaç"
    t = re.sub(r"(^|[\s,])\?(?=[\s,.]|$)", r"\1 kaç ", t)
    # kalan sayılar
    t = re.sub(r"\d+", lambda m: " " + sayi(m.group(0)) + " ", t)
    # tireli sözcükler: İbn-i Sina -> İbni Sina, e-posta -> e posta
    t = re.sub(r"(\w)-([iıuü])(?=\s)", r"\1\2", t)
    t = re.sub(r"(?<=\w)[-–](?=\w)", " ", t)
    t = t.replace("–", ", ").replace("—", ", ")
    t = t.replace("(", ", ").replace(")", ", ")
    t = re.sub(r"[.!?][\"”»]\s+(?=[a-zçğıöşü])", ", ", t)
    t = re.sub(r"[\"“”«»]", "", t)
    t = re.sub(r"(?<=[\wçğıöşüÇĞİÖŞÜ])'(?=[\wçğıöşüÇĞİÖŞÜ])", "", t)
    t = t.replace("'", "")
    t = re.sub(r"\s+", " ", t)
    t = re.sub(r"\s+([,.!?:;])", r"\1", t)
    t = re.sub(r"([,:;])(?:\s*[,:;])+", r"\1", t)
    t = re.sub(r"^[\s,.:;]+|[\s,:;]+$", "", t)
    return t.strip()


def en(t):
    t = t.replace("’", "'")
    t = EMOJI.sub(" ", t)
    t = SEKIL.sub(" ", t)
    t = re.sub(r"\s*\n\s*", ". ", t)
    t = re.sub(r"[\"“”«»]", "", t)
    t = t.replace("P.E.", "P E")
    t = re.sub(r"\s+", " ", t)
    t = re.sub(r"\s+([,.!?:;])", r"\1", t)
    return t.strip(" ,;")


def okunus(t, dil):
    return en(t) if dil == "en" else tr(t)


if __name__ == "__main__":
    ornek = ["58 − 7 = 51", "10 → 20 → ?", "33, 41, 49, ?", "Bir pastanın 9/10 kadarı tabakta.", "3 tam 1/3 hangi kesre eşittir?",
             "1/4'ten büyük mü, küçük mü?", "Yalnızca \"4/8'den büyük\" olanlara dokun.", "80 000", "830 943 ile 830 957 arasında olan sayı hangisi?",
             "62-59-56-53", "İbn-i Sina", "E-posta", "Saat 14.30'da", "13.00", "Bir kenarı 10 cm olan karenin çevresi kaç cm?", "45 TL", "40 mm",
             "5 TL'ye", "58 sayısını 2'ye böl, sonuçtan 6 çıkar.", "112'yi ararız", "10'ar azalıyor", "Saat 6'yı çeyrek geçiyor", "4'ü", "Saat 3'te",
             "4. adımda kaç kare olur?", "7.", "🚿 Banyo ▮▮▮▮▮▮\n🍽️ Bulaşık ▮▮▮\n🌱 Bahçe ▮▮", "Kayıp Cüzdan\nAli parkta bir cüzdan buldu.",
             "Yüzme (3)", "sınav – imtihan", "9 × 2 = 18", "48 ÷ 6", "<", "≠", "1 · 2 · 3", "Hz. Muhammed (s.a.v.)", "TBMM 23 Nisan 1920'de açıldı.",
             "🍎🍎🍎 + 🍎🍎", "Kumbaramda 20 TL var.", "400 + 60 + 3", "2 · 4 · 6 · 8", "1 000 000", "Yaklaşık 1 saat", "7 kg", "250 mL", "3'üncü",
             "5'er", "2'şer", "100'ün yarısı", "1/2'si", "Kelime-i şehadet ne anlama gelir?", "%25"]
    for s in ornek:
        print(repr(s), "->", tr(s))
