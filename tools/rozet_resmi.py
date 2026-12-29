# Rozet resimlerini siteye hazırlar: python3 tools/rozet_resmi.py <cikti klasörü> [rozet ...]
# Girdi: kaynak/3b/ko4_ciz.py ile çizilmiş kare, saydam zeminli r_<ad>.png (384 piksel).
# Çıktı: img/r/<ad>.webp (256 piksel) ve img/r/<ad>-128.webp. Kenardaki boşluk kırpılmaz: bütün rozetler aynı kadrajdadır.
import sys, pathlib
from PIL import Image
kok = pathlib.Path(__file__).resolve().parent.parent
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'cikti')
out = kok / 'img' / 'r'; out.mkdir(parents=True, exist_ok=True)
adlar = sys.argv[2:] or sorted(p.stem[2:] for p in src.glob('r_*.png') if not p.stem.endswith(('_on', '_orta')))
top = 0
for ad in adlar:
    im = Image.open(src / f'r_{ad}.png').convert('RGBA')
    assert im.width == im.height, ad
    for boy, ek in ((256, ''), (128, '-128')):
        f = out / f'{ad}{ek}.webp'
        im.resize((boy, boy), Image.LANCZOS).save(f, 'WEBP', quality=86, method=6)
        top += f.stat().st_size
print(len(adlar), 'rozet,', top // 1024, 'KB:', ' '.join(adlar))
