# Bilge Baykuş'un baş yakın çekimi (asistan düğmesindeki yüz). kullanım: python bilge_yuz.py <çıktı.png> <px> <örnek> [tel]
from hayvan import *
ortam(); hayvan('bilge', POZ['dur'], TEL=float(sys.argv[4]) if len(sys.argv) > 4 else 1.0, AG=.55)
cek(sys.argv[1], -24, int(sys.argv[2]), sm=int(sys.argv[3]), ort=2.9, hz=2.95)
