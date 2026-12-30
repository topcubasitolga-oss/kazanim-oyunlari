# -*- coding: utf-8 -*-
"""Siteyi "cross-origin isolated" olarak sunan yerel sunucu: her yanıta COOP ve COEP başlıklarını ekler.
    python3 tools/yalitik_sunucu.py [kapı]        (varsayılan 8765; depo kökünü sunar)
Ne için: sitede bu başlıkları sw.js yalnızca belge ve işçi yanıtlarına ekler; tarayıcı denetimlerinde service worker kapalıdır.
Sitenin yalıtık hâlini bütünüyle denemek için olağan sunucu (python3 -m http.server 8765) yerine bu açılır ve denetimler
(asistan_denet, sinif_denet, gorunum_denetimi, oyun_testi) aynen çalıştırılır."""
import functools, http.server, os, sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Yalitik(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        super().end_headers()

    def log_message(self, *a):
        pass


if __name__ == "__main__":
    kapi = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    http.server.ThreadingHTTPServer(("127.0.0.1", kapi), functools.partial(Yalitik, directory=KOK)).serve_forever()
