# Bilge Baykuş'un konuşma kareleri (canlı konuşmadaki büst). Gaga ve göz kapağı ortam değişkeniyle verilir: GAGA_AC (0-1), KIRP (0-1).
# kullanım: GAGA_AC=1 python bilge_kare.py <çıktı.png> <px> <örnek> [tel]
from hayvan import *
ortam(); hayvan('bilge', POZ['dur'], TEL=float(sys.argv[4]) if len(sys.argv) > 4 else 1.0, AG=.55)
cek(sys.argv[1], -24, int(sys.argv[2]), sm=int(sys.argv[3]), ort=3.25, hz=2.86)
