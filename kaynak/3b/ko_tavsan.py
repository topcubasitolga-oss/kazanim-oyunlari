# Tavşanın kulakları 364 px'lik kareye sığmıyor: aynı ölçekle, üstten 56 px daha yüksek karede çizilir.
import sys
sys.argv = ['ko_tavsan']
import kisiler, kare
K = kisiler.K
for i in (0, 12):
    p, ac = kare.KR[i]
    K.cek('tavsan', '', f'kare/tavsan_{i:02}.png', aci=ac, px=336, py=420, sm=28, ort=4.9 * 420 / 364, poz_=p, hz=2.08 + 0.377)
print('tavsan_bitti')
