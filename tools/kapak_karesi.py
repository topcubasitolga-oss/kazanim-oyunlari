# Ana sayfa kapağındaki sıra (Bilge ve arkadaşları) için resimleri hazırlar: python3 tools/kapak_karesi.py <çizim klasörü>
# Girdi (kaynak/3b/hayvan.py ile çizilir, 732 px): <tür>_selam.png, <tür>_sevinc.png ve bilge_selam.png, bilge_sevinc.png.
# Çıktı: img/a/<ad>.webp (kenarı kırpılmış, çizim boyunda) ve img/a/<ad>-k.webp (yarı boy; küçük ve tek yoğunluklu ekranlar için).
# Hepsi aynı çizim ölçeğinde kalır: karakterlerin boyları birbirine göre doğrudur. Ölçüler app.js içindeki KAPAK_SIRA listesine yazılır.
import sys, pathlib
from PIL import Image
kok = pathlib.Path(__file__).resolve().parent.parent
giris = pathlib.Path(sys.argv[1]); cikti = kok / 'img' / 'a'; cikti.mkdir(parents=True, exist_ok=True)
SIRA = [('aslan', 'aslan_selam'), ('fil_z', 'fil_sevinc'), ('tilki', 'tilki_selam'), ('panda_z', 'panda_sevinc'), ('bilge', 'bilge_selam'), ('bilge_z', 'bilge_sevinc'),
        ('tavsan_z', 'tavsan_sevinc'), ('penguen', 'penguen_selam'), ('kurbaga_z', 'kurbaga_sevinc'), ('baykus', 'baykus_selam')]
def duzgun(k, boyut):   # saydam kenarda koyu saçak kalmasın diye önce çarpılmış alfa ile küçültülür
    return k.convert("RGBa").resize(boyut, Image.LANCZOS).convert("RGBA")
toplam = 0
for ad, kaynak in SIRA:
    k = Image.open(giris / (kaynak + '.png')).convert('RGBA')
    x0, y0, x1, y1 = k.split()[3].point(lambda v: 255 if v > 20 else 0).getbbox()
    k = k.crop((max(0, x0 - 5), max(0, y0 - 5), min(k.width, x1 + 5), min(k.height, y1 + 5)))
    k.save(cikti / (ad + '.webp'), 'WEBP', quality=84, method=6)
    y = duzgun(k, (round(k.width / 2), round(k.height / 2))); y.save(cikti / (ad + '-k.webp'), 'WEBP', quality=86, method=6)
    b, kb = (cikti / (ad + '.webp')).stat().st_size, (cikti / (ad + '-k.webp')).stat().st_size; toplam += b
    print(f'["{ad}", {k.width}, {k.height}]', b // 1024, 'KB; küçük', y.size, kb // 1024, 'KB')
print('büyüklerin toplamı', toplam // 1024, 'KB')
