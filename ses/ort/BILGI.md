# ONNX Runtime Web

Bilge'nin ses modelini tarayıcıda çalıştıran kitaplık: ONNX Runtime Web 1.31.1 (Microsoft; MIT lisansı),
<https://github.com/microsoft/onnxruntime>. npm paketindeki (`onnxruntime-web`) `dist/` klasöründen alındı:

- `ort.wasm.min.js` (pakette `ort.wasm.min.mjs`)
- `ort-wasm-simd-threaded.js` (pakette `ort-wasm-simd-threaded.mjs`)
- `ort-wasm-simd-threaded.wasm`

Dosyaların içeriği değişmedi; yalnızca `.mjs` uzantıları `.js` yapıldı (her sunucu doğru türle versin diye).
Yalnızca WebAssembly yolu kullanılır (`bilge-ses-isci.js`): sayfa yalıtıksa (`sw.js`) 2 iş parçacığıyla (çok çekirdekli cihazda 4), değilse tek iş parçacığıyla.
Çok iş parçacığında çalıştırıcı kendi yardımcı işçilerini `ort-wasm-simd-threaded.js` dosyasından açar.
