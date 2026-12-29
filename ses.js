/* Hazır seslendirme için metin anahtarı. Derleme aracı (tools/ses_topla.js) da aynı işlevi kullanır.
   Her ses, dili ve metniyle bulunur: ses/<paket>.mp3 içinde, ses/<paket>.json dizinindeki sırayla durur. */
function sesMetin(t) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim(); }
function sesKey(lang, t) {
  const s = lang + "|" + sesMetin(t);
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
// İçerik metninin dili: İngilizce derste Türkçe harf geçmeyen metinler İngilizce okunur.
function sesDil(lang, t) { return lang === "en" && !/[çğıöşüÇĞİÖŞÜ]/.test(t) ? "en" : "tr"; }
/* Yeni sesle (C sesi: Supertonic 3, M3) okunan ders-sınıflar. Bu derslerin çıktılarında her ses önce ses/i/c.json dizininde
   aranır (paketler ses/p/c-*.mp3); orada bulunmayan ses şimdiki sesin (Piper) dizinlerinden gelir.
   tools/ses_topla.js aynı listeyi kullanır: bu dersler olağan listeye girmez, --c listesine girer. */
const SES_C = ["hayat-2"];
