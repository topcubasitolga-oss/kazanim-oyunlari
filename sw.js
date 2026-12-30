/* Kazanım Oyunları: sayfayı "cross-origin isolated" yapan service worker.

   Neden var: Bilge'nin kendi sesi (bilge-ses-isci.js) tarayıcının içinde bir ses modeli çalıştırır. Modelin birkaç işlemci çekirdeğini
   kullanabilmesi (SharedArrayBuffer) için belgenin ve işçi betiklerinin yanıtında iki başlık gerekir. GitHub Pages başlık ayarlatmaz;
   bu betik, aynı siteden gelen belge ve işçi yanıtlarına o iki başlığı ekler.

   Ne yapmaz: başka hiçbir isteğe dokunmaz (resim, ses, betik, veri olduğu gibi geçer), hiçbir şeyi saklamaz (önbellek tutmaz),
   çevrimdışı çalışma sağlamaz. Sitede başka siteden gelen resim, yazı tipi ya da çerçeve olmadığı için "require-corp" hiçbir şeyi engellemez;
   asistanın sunucu ucuna giden istek CORS ile yapılır, o da engellenmez. Siteye başka siteden resim ya da çerçeve eklenirse bu dosya yeniden düşünülmelidir.

   Kim kaydeder: yalnızca asistanın sitede açık olduğu sayfa (asistan.js: yalit). Kaydolduktan sonra o tarayıcıda sitenin bütün sayfalarını denetler.
   Kapatmak için: bu dosya, içinde yalnızca "self.registration.unregister()" çağıran bir sürümle değiştirilir ve asistan.js'teki kayıt kaldırılır. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || (r.destination !== "document" && r.destination !== "worker")) return;
  let ayni = false;
  try { ayni = new URL(r.url).origin === self.location.origin; } catch (err) {}
  if (!ayni) return;
  e.respondWith(fetch(r).then(y => {
    // Yönlendirme, hata ve 200 dışındaki yanıtlar olduğu gibi geçer (yönlendirmeyi tarayıcı kendisi izler).
    if (!y || y.status !== 200 || y.type === "opaque" || y.type === "opaqueredirect") return y;
    const b = new Headers(y.headers);
    b.set("Cross-Origin-Embedder-Policy", "require-corp");
    b.set("Cross-Origin-Opener-Policy", "same-origin");
    return new Response(y.body, { status: y.status, statusText: y.statusText, headers: b });
  }));
});
