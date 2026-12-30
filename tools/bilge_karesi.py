# Bilge Baykuş (yapay zekâ asistanı) çizimlerinden sitedeki resimleri hazırlar: python3 tools/bilge_karesi.py <çizim klasörü>
# Girdi (kaynak/3b/hayvan.py ve bilge_yuz.py ile çizilir): bilge_selam.png (732 px, tam boy), bilge_yuz.png (640 px, baş yakın çekim).
# Çıktı: img/b/bilge.webp (tam boy, kenarı kırpılmış, 360 px yükseklik), img/b/yuz.webp (düğme ve pencere başlığındaki yuvarlak yüz, 176 px).
import sys, pathlib
from PIL import Image
kok = pathlib.Path(__file__).resolve().parent.parent
giris = pathlib.Path(sys.argv[1]); cikti = kok / 'img' / 'b'; cikti.mkdir(parents=True, exist_ok=True)
def duzgun(k, boyut):   # saydam kenarda koyu saçak kalmasın diye önce çarpılmış alfa ile küçültülür
    return k.convert("RGBa").resize(boyut, Image.LANCZOS).convert("RGBA")
k = Image.open(giris / "bilge_selam.png").convert("RGBA")
x0, y0, x1, y1 = k.split()[3].point(lambda v: 255 if v > 20 else 0).getbbox()
k = k.crop((max(0, x0 - 8), max(0, y0 - 8), min(k.width, x1 + 8), min(k.height, y1 + 8)))
k = duzgun(k, (round(k.width * 360 / k.height), 360)); k.save(cikti / "bilge.webp", "WEBP", quality=90, method=6)
print("bilge.webp", k.size, (cikti / "bilge.webp").stat().st_size // 1024, "KB")
y = Image.open(giris / "bilge_yuz.png").convert("RGBA")
kenar, mx, my = round(y.width * .9125), round(y.width * .503), round(y.height * .4875)   # kepin köşeleri yuvarlak kırpmanın içinde kalsın
y = y.crop((mx - kenar // 2, my - kenar // 2, mx - kenar // 2 + kenar, my - kenar // 2 + kenar))
y = duzgun(y, (176, 176)); y.save(cikti / "yuz.webp", "WEBP", quality=90, method=6)
print("yuz.webp", y.size, (cikti / "yuz.webp").stat().st_size // 1024, "KB")
