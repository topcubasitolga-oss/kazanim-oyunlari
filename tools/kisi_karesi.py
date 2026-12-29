# Yeni karakter çizimlerinden oyun karelerini hazırlar: python3 tools/kisi_karesi.py <çizim klasörü> [çıktı klasörü]
# Çizimler: <ad>_selam.png (duruş karesi) ve <ad>_sevinc.png (sevinç karesi); 732 piksel, dikey görüş 6,2 birim (118 piksel/birim).
# Kare: 202x300, bütün karakterler aynı ölçekte (59 piksel/birim), ayak tabanı 289. satırda, karakter yatayda ortada. Tavus şimdilik eski kareleriyle kalır.
import sys, pathlib, shutil
from PIL import Image
kok = pathlib.Path(__file__).resolve().parent.parent
giris = pathlib.Path(sys.argv[1]); cikti = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else kok / 'img' / 'k2'
cikti.mkdir(parents=True, exist_ok=True)
G, Y, TABAN, OLCEK = 202, 300, 289, 59 / (732 / 6.2)
toplam = 0
for ad in ("aslan", "panda", "kurbaga", "fil", "penguen", "tilki", "tavsan", "baykus"):
    for poz, ek in (("selam", ""), ("sevinc", "_z")):
        k = Image.open(giris / f"{ad}_{poz}.png").convert("RGBA")
        k = k.convert("RGBa").resize((round(k.width * OLCEK), round(k.height * OLCEK)), Image.LANCZOS).convert("RGBA")   # saydam kenarda koyu saçak kalmasın
        x0, y0, x1, y1 = k.split()[3].point(lambda v: 255 if v > 20 else 0).getbbox()
        if x1 - x0 > G or y1 - y0 > TABAN: print("UYARI: kareye sığmıyor", ad, poz, x1 - x0, y1 - y0)
        kare = Image.new("RGBA", (G, Y), (0, 0, 0, 0))
        kare.alpha_composite(k, (0, 0), (0, 0)) if False else kare.paste(k, (round((G - (x1 - x0)) / 2) - x0, TABAN - y1), k)
        hedef = cikti / f"{ad}{ek}.webp"; kare.save(hedef, "WEBP", quality=90, method=6); toplam += hedef.stat().st_size
        print(f"{ad}{ek}: {x1 - x0}x{y1 - y0}, {hedef.stat().st_size // 1024} KB")
for f in ("tavus.webp", "tavus_z.webp"):
    shutil.copyfile(kok / 'img' / 'k' / f, cikti / f); toplam += (cikti / f).stat().st_size
print("toplam", toplam // 1024, "KB,", cikti)
