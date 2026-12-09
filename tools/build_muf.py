import json, re, sys
ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
d = json.load(open(ROOT + '/kaynak/tymm_ilkokul_1_4.json'))
dk = json.load(open(ROOT + '/kaynak/dkab4.json'))
d['courses'] = [c for c in d['courses'] if c['id'] != 'dkab'] + [dk]
SMALL = {'Ve': 've', 'İle': 'ile', 'Ya': 'ya', 'Da': 'da', 'De': 'de'}
def fix_title(t, eng):
    t = re.sub(r'^(\d+)\.\s*', r'\1. ', t.strip())
    t = re.sub(r'\s+', ' ', t)
    if eng:
        return t.replace('ı', 'i').replace('Neighbou ', 'Neighbourhood ')
    parts = t.split(' ')
    out = []
    for i, w in enumerate(parts):
        out.append(SMALL.get(w, w) if i > 2 else w)
    return ' '.join(out)
def fix_text(t):
    t = re.sub(r'\s+', ' ', t.strip()).rstrip('.').strip()
    return t
S, SI = [], {}
def sid(s):
    s = re.sub(r'\s+', ' ', s.strip())
    if s not in SI: SI[s] = len(S); S.append(s)
    return SI[s]
ORDER = ['turkce', 'matematik', 'hayat', 'fen', 'sosyal', 'ingilizce', 'ihvd', 'trafik', 'dkab', 'gorsel', 'muzik', 'beden']
NAME = {'turkce': 'Türkçe', 'matematik': 'Matematik', 'hayat': 'Hayat Bilgisi', 'fen': 'Fen Bilimleri', 'sosyal': 'Sosyal Bilgiler',
        'ingilizce': 'İngilizce', 'ihvd': 'İnsan Hakları, Yurttaşlık ve Demokrasi', 'trafik': 'Trafik Güvenliği',
        'dkab': 'Din Kültürü ve Ahlak Bilgisi', 'gorsel': 'Görsel Sanatlar', 'muzik': 'Müzik', 'beden': 'Beden Eğitimi ve Oyun'}
out = []
n = 0
for cid in ORDER:
    c = next(x for x in d['courses'] if x['id'] == cid)
    eng = cid == 'ingilizce'
    gs = []
    for g in c['grades']:
        us = []
        for u in g['units']:
            os_ = []
            for o in u['outs']:
                os_.append([o['c'].strip().rstrip('.'), fix_text(o['t']), [sid(x) for x in o.get('sb', [])]])
                n += 1
            us.append([fix_title(u['title'], eng), os_])
        gs.append([g['grade'], us])
    out.append([cid, NAME[cid], gs])
js = '/* TYMM ilkokul 1-4. sınıf öğretim programları: temalar, öğrenme alanları, öğrenme çıktıları ve süreç bileşenleri.\n   Kaynak: tymm.meb.gov.tr (taranma: ' + d.get('crawled', '') + '). Otomatik üretildi: tools/build_muf.py */\n'
js += 'const MUF = ' + json.dumps({'s': S, 'c': out}, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(ROOT + '/mufredat.js', 'w').write(js)
print('outcomes', n, 'unique sb', len(S), 'bytes', len(js.encode()))
