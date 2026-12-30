# Siteyi Claude artifact'ı için hazırlar: python3 tools/tek_dosya.py <çıktı klasörü>
# index.html: bütün betikler ve stil içine gömülü tek sayfa.
# emo-1.js ... emo-4.js: 3B çizimler (data: adresleri; bir dosyada birkaç yüzden fazla olmasın diye bölünür).
# Sesler (ses/i, ses/p) artifact'a dosya olarak ayrıca yüklenir; sayfa onları göreli yoldan okur.
# 3B sahneler, karakterler, kapak sırası, Bilge çizimleri, şablon resimleri ve rozetler (img/s, img/k, img/a, img/b, img/b/c, img/o, img/r) çıktı klasörüne kopyalanır; onlar da ayrı dosya olarak yüklenir.
# Bilge'nin ses modeli (ses/m, ses/ort, bilge-ses-isci.js) kopyaya girmez: Claude'daki kopyada yanıtı sayfanın kendi "tts" yeteneği okur.
import base64, json, re, shutil, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/artifact')
out.mkdir(parents=True, exist_ok=True)
idx = (root / 'index.html').read_text()
css = (root / 'style.css').read_text()
scripts = re.findall(r'<script src="([^"?]+)', idx)
# 3B çizim demetleri
webp = sorted((root / 'img' / 'e').glob('*.webp'))
N = 4
per = (len(webp) + N - 1) // N
emo_files = []
for i in range(N):
    chunk = webp[i * per:(i + 1) * per]
    d = {p.stem: 'data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode() for p in chunk}
    name = f'emo-{i + 1}.js'
    (out / name).write_text('window.EMO_DATA = Object.assign(window.EMO_DATA || {}, ' + json.dumps(d, separators=(',', ':')) + ');\n')
    emo_files.append(name)
parts = ['<script src="' + f + '"></script>' for f in emo_files]
for s in scripts:
    t = (root / s).read_text()
    assert '</script' not in t.lower(), s
    parts.append('<script>\n' + t + '\n</script>')
head = idx.split('<link rel="stylesheet"')[0]
if 'claude:search' not in head:
    head = head.replace('</title>', '</title>\n<meta name="claude:search" content="İlkokul 1-4. sınıf öğrenme çıktılarına göre hazırlanmış WordWall tarzı eğitsel oyun sitesi. Öğretmen sınıf, ders, tema ve öğrenme çıktısını seçer; çıktıya uygun şablonlardan biriyle soru, eşleştirme, gruplama ve sıralama oyunları başlar. Jokerli Zirve Yarışması ve tek ekranda takımlarla oynanan süreli Bilgi Yarışması vardır. Sesli okuma, 3B sahneler ve 3B karakterler içerir. Ana sayfada güneş sarısı kapakta gözlüklü, kepli Bilge Baykuş ve sekiz hayvan arkadaşı yan yana durur; dersler kapağın altındaki kartlardadır. Bilge Baykuş aynı zamanda soru soran çocuğa ipucu veren yapay zekâ asistanıdır. Zemin krem, yazılar lacivert, kartlar pastel renklidir.">', 1)
html = head + '<style>\n' + css + '\n</style>\n</head>\n<body>\n<div id="app"></div>\n' + '\n'.join(parts) + '\n</body>\n</html>\n'
(out / 'index.html').write_text(html)
resim = []
for d in ('s', 'k', 'a', 'b', 'b/c', 'o', 'r'):   # b/c: Bilge'nin konuşan büstü (canlı konuşma)
    (out / 'img' / d).mkdir(parents=True, exist_ok=True)
    for f in sorted(p for p in (root / 'img' / d).iterdir() if p.suffix in ('.webp', '.png', '.jpg')):
        shutil.copyfile(f, out / 'img' / d / f.name); resim.append(f)
print('3B sahne, karakter, Bilge, şablon ve rozet resimleri:', len(resim), 'dosya', sum(f.stat().st_size for f in resim) // 1024, 'KB')
print(out / 'index.html', len(html.encode()) // 1024, 'KB', len(scripts), 'betik;', len(emo_files), 'çizim demeti', sum((out / f).stat().st_size for f in emo_files) // 1024, 'KB')
