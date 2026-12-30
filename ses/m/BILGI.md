# Bilge'nin sesi: model dosyaları

Bu klasördeki dosyalar Supertonic 3 konuşma sentezi modelidir (Supertone Inc.). Sitede Bilge Baykuş'un sesli yanıtları için,
tarayıcının içinde çalıştırılır (`bilge-ses-isci.js`, `asistan.js`); metin cihazdan çıkmaz. Dosyalar siteyi açıp
"Bilge'nin kendi sesi"ni seçen ziyaretçinin tarayıcısına iner; bu yüzden lisansın kopyası ve aşağıdaki bildirim burada durur.

## Lisans

- **Model**: BigScience Open RAIL-M License (18 Ağustos 2022). Tam metni: `LICENSE-model-OpenRAIL-M.txt`
  (asıl depodaki `LICENSE` dosyasıyla bayt bayt aynıdır; SHA-256 `0d944a9110fed9a9602d60e0423a272903e7bd21ab060490774efc77c2275e9f`).
- **Bildirim**: Bu model, lisansın 5. maddesindeki ve A ekindeki kullanım kısıtlarına tabidir. Dosyaları kopyalayan, kullanan ya da
  başkasına veren herkes o koşullara uymak ve aynı kısıtları kendi dağıtımına da koymak zorundadır (lisansın 4. maddesi). Kısıtların
  bu siteyle en ilgili olanları: model bir kişiyi rızası olmadan taklit etmek için kullanılamaz; üretilen içeriğin yapay zekâ ürünü
  olduğu açıkça belirtilmelidir (sitede: alt bilgi, asistan penceresi ve ses seçimi); çocuklara zarar verecek, yanıltıcı, hakaret
  içeren ya da ayrımcı kullanım yasaktır; tıbbi öneri ve kolluk, yargı, göç işleri için kullanılamaz. Tam liste A ekindedir.
- **Örnek kod**: MIT (`LICENSE-kod-MIT.txt`); sitedeki çalıştırma kodu (`bilge-ses-isci.js`) Supertone'un örnek kodundaki
  akışı izler.

## Kaynak

- Model: <https://huggingface.co/Supertone/supertonic-3>. Kod: <https://github.com/supertone-inc/supertonic>.
  Supertone 23 Temmuz 2026'da açık modeller için geliştirmenin ve resmî desteğin bittiğini duyurdu; GitHub deposu 9 Eylül 2026'da
  arşivlendi (salt okunur). Model güncellenmeyecek; bu klasördeki dosyalar kendi başına çalışır, bağlantılar kalkarsa lisans
  metni yine buradadır.
- Dosyalar k2-fsa/sherpa-onnx projesinin 8 bitlik dönüşümüdür (`sherpa-onnx-supertonic-3-tts-int8-2026-05-11`, "tts-models" sürümü).
  Dönüşümü (ONNX'e 8 bit nicemleme, `voice.bin` ve `unicode_indexer.bin` paketlemesi) k2-fsa yaptı; biz dosyaları değiştirmeden kopyaladık.
- Sitede kullanılan ses: 5 numara (M1, genç erkek sesi), hız 0,95. Oyunların hazır seslendirmesinde 7 numara (M3) kullanılır (`tools/ses_c.py`).
- Sesler yapay zekâ ile üretilir.

| Dosya | Boyut |
|---|---|
| `duration_predictor.int8.onnx` | 3,7 MB |
| `text_encoder.int8.onnx` | 36,4 MB |
| `vector_estimator.int8.onnx` | 78,4 MB |
| `vocoder.int8.onnx` | 26,0 MB |
| `voice.bin` (on hazır ses) | 0,5 MB |
| `unicode_indexer.bin`, `tts.json` | 0,3 MB |
