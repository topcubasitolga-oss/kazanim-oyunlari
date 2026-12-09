# Siteyi tek bir HTML dosyasına toplar (Claude artifact için): python3 tools/tek_dosya.py <çıktı>
import re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/artifact/index.html')
idx = (root / 'index.html').read_text()
css = (root / 'style.css').read_text()
scripts = re.findall(r'<script src="([^"?]+)', idx)
parts = []
for s in scripts:
    t = (root / s).read_text()
    assert '</script' not in t.lower(), s
    parts.append('<script>\n' + t + '\n</script>')
head = idx.split('<link rel="stylesheet"')[0]
html = head + '<style>\n' + css + '\n</style>\n</head>\n<body>\n<div id="app"></div>\n' + '\n'.join(parts) + '\n</body>\n</html>\n'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html)
print(out, len(html.encode()) // 1024, 'KB', len(scripts), 'betik')
