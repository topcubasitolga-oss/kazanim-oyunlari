// Sınıf modunun hesaplarını dener (sinif.js):  node tools/sinif_testi.js
// Kod üretimi, öğrenci ve bölüm kayıtları, sonuç yazma, puan, rozetler, durum eşikleri, sınıf ve okul raporu, örnek veri, kalıcılık.
const fs = require('fs'), vm = require('vm');
const SRC = fs.readFileSync(__dirname + '/../sinif.js', 'utf8');
function yukle(kayitli) {
  const kutu = Object.assign({}, kayitli);
  const localStorage = { getItem: k => (k in kutu ? kutu[k] : null), setItem: (k, v) => { kutu[k] = String(v); }, removeItem: k => { delete kutu[k]; } };
  const ctx = { console, Math, JSON, Date, localStorage };
  vm.createContext(ctx);
  vm.runInContext(SRC + '\n;globalThis.__S = SINIF;', ctx);
  return { S: ctx.__S, kutu };
}
let hata = 0, say = 0;
function esit(a, b, ad) { say++; if (JSON.stringify(a) !== JSON.stringify(b)) { hata++; console.log('HATA', ad, '\n  beklenen', JSON.stringify(b), '\n  bulunan ', JSON.stringify(a)); } }
function dogru(x, ad) { say++; if (!x) { hata++; console.log('HATA', ad); } }

const GUN = 864e5, T0 = Date.UTC(2026, 11, 29, 9, 0, 0);
let { S } = yukle();
let simdi = T0;
S._.saat(() => simdi);

// 1 Kodlar
{
  const kodlar = new Set();
  for (let i = 0; i < 400; i++) kodlar.add(S.sinifAc({ ad: 'S' + i, duzey: 2 }).kod);
  esit(kodlar.size, 400, 'kodlar birbirinden farklı');
  dogru([...kodlar].every(k => /^[BCDFGHKLMNPRSTVYZ]{3}[2-9]{3}$/.test(k)), 'kod biçimi: üç ünsüz, üç rakam');
  dogru(![...kodlar].some(k => ['PKK', 'YPG', 'KKK', 'DHK', 'SKM', 'SKT', 'SKS'].includes(k.slice(0, 3))), 'yasak harf üçlüsü yok');
  const k = [...kodlar][7];
  esit(S.kodDuz(k.slice(0, 3).toLowerCase() + ' - ' + k.slice(3)), k, 'kod yazımı düzeltilir');
  esit(S.sinifKod(k.toLowerCase()).kod, k, 'küçük harfle yazılan kod bulunur');
  esit(S.kodYaz('KTR482'), 'KTR 482', 'kod aralıklı gösterilir');
  S._.sifirla();
}

// 2 Sınıf ve öğrenci
const sn = S.sinifAc({ ad: '  2-A  ', duzey: 2, ogretmen: 'Deniz' });
esit([sn.ad, sn.duzey, sn.kilit], ['2-A', 2, false], 'sınıf açılır, ad kırpılır');
esit(S.sinifAc({ ad: '', duzey: 9 }).duzey, 4, 'sınıf düzeyi 1-4 arasına çekilir');
{
  const r = S.ogrenciEkle(sn.id, ['Ali K.', 'Ece', '  ', 'ALİ K.', 'Mert', 'ece']);
  esit(r.eklenen.map(o => o.ad), ['Ali K.', 'Ece', 'Mert'], 'öğrenciler eklenir, boş satır atlanır');
  esit(r.atlanan, ['ALİ K.', 'ece'], 'aynı ad ikinci kez eklenmez (büyük küçük harf ayrımı yok)');
  esit(r.eklenen.map(o => o.kisi), S.KISILER.slice(0, 3), 'karakterler sırayla verilir');
  const cok = S.sinifAc({ ad: 'kalabalık', duzey: 1 });
  const e = S.ogrenciEkle(cok.id, Array.from({ length: 60 }, (_, i) => 'Öğrenci ' + i));
  esit([e.eklenen.length, e.atlanan.length], [S.EN_COK, 10], 'bir sınıfa en çok ' + S.EN_COK + ' öğrenci');
  S.sinifSil(cok.id);
  esit(S.ogrenciler(cok.id).length, 0, 'sınıf silinince öğrencileri de silinir');
}
const [ali, ece, mert] = S.ogrenciler(sn.id);

// 3 Bölüm gönderme
const g1 = S.gorevGonder(sn.id, { key: 'HB.2.2.1', ders: 'hayat' });
esit(S.gorevGonder(sn.id, { key: 'HB.2.2.1', ders: 'hayat' }).id, g1.id, 'aynı bölüm ikinci kez gönderilince yeni kayıt açılmaz');
const g2 = S.gorevGonder(sn.id, { key: 'HB.2.2.1', ders: 'hayat', tur: 'b' });
dogru(g2.id !== g1.id, 'soru türü farklıysa ayrı bölüm');
const g3 = S.gorevGonder(sn.id, { key: 'MAT.2.1.1', ders: 'matematik', oyun: 'balon' });
S.gorevDurum(g2.id, false);
esit(S.gorevler(sn.id, true).map(g => g.id), [g1.id, g3.id], 'kapatılan bölüm açık listesinde görünmez');
dogru(S.gorev(g2.id).kt === simdi, 'kapanış zamanı yazılır');

// 4 Oturum ve sonuç
esit(S.sonucYaz({ key: 'HB.2.2.1', d: 5, n: 6, y: 2 }), null, 'oturum yokken sonuç yazılmaz');
esit(S.oturumAc('yok'), null, 'olmayan öğrenciyle oturum açılmaz');
S.oturumAc(ali.id);
esit(S.oturum().sinif.id, sn.id, 'oturum sınıfı bulur');
{
  let r = S.sonucYaz({ key: 'HB.2.2.1', ders: 'hayat', oyun: 'test', d: 5, n: 6, y: 2, kume: { 1: [2, 2], 2: [2, 2], 3: [1, 2] } });
  esit([r.puan, r.toplam, r.yeni, r.gorev && r.gorev.id], [5 * 10 + 2 * 5 + 20, 80, ['ilk', 'gorev'], g1.id], 'ilk sonuç: puan, bölüm armağanı ve rozetler');
  esit(r.sonuc.kume, { 1: [2, 2], 2: [2, 2], 3: [1, 2] }, 'düzey kümeleri saklanır');
  simdi += 6e4;
  r = S.sonucYaz({ key: 'HB.2.2.1', ders: 'hayat', oyun: 'test', d: 6, n: 6, y: 3 });
  esit([r.puan, r.yeni, r.gorev], [75, ['yildiz', 'isabet', 'azim'], null], 'ikinci sonuç: bölüm armağanı bir kez verilir; yeni rozetler');
  simdi += 6e4;
  r = S.sonucYaz({ key: 'MAT.2.1.1', ders: 'matematik', oyun: 'test', d: 3, n: 6, y: 1 });
  esit(r.sonuc.gorev, undefined, 'şablonu belli bölüm, başka şablonla oynanınca sayılmaz');
  r = S.sonucYaz({ key: 'MAT.2.1.1', ders: 'matematik', oyun: 'balon', d: 3, n: 6, y: 1 });
  esit(r.sonuc.gorev, g3.id, 'şablonu belli bölüm, o şablonla oynanınca sayılır');
  r = S.sonucYaz({ key: 'HB.2.2.1', ders: 'hayat', oyun: 'test', tur: 'b', d: 3, n: 3, y: 3, bag: [3, 3] });
  esit(r.sonuc.gorev, g1.id, 'kapalı bölüm sayılmaz; türü serbest olan açık bölüm sayılır');
  r = S.sonucYaz({ key: 'HB.2.2.1', oyun: 'hafiza', d: 9, n: 6, y: 7, olc: false });
  esit([r.sonuc.d, r.sonuc.y, r.sonuc.olc], [6, 3, 0], 'doğru sayısı soru sayısını, yıldız üçü aşamaz; ölçmeyen oyun işaretlenir');
}

// 5 Durum eşikleri
esit([[4, 4], [4, 5], [3, 5], [2, 5], [5, 10], [8, 10], [79, 100]].map(([d, n]) => S.durum(d, n)), ['az', 'iyi', 'orta', 'zayif', 'orta', 'iyi', 'orta'], 'durum eşikleri');

// 6 Rozetler: her biri ayrı ayrı kazanılır
{
  const dene = (ad, yaz, beklenen) => {
    S.oturumAc(ece.id);
    S._.veri().sonuc = S._.veri().sonuc.filter(r => r.ogr !== ece.id);
    yaz();
    const z = S.ogrenciOzet(ece.id).rozet;
    dogru(beklenen.every(b => z.includes(b)), 'rozet ' + ad + ': ' + beklenen + ' bekleniyordu, bulunan ' + z);
    return z;
  };
  const s = (x, gun) => { simdi = T0 + (gun || 0) * GUN + Math.random() * 1000; return S.sonucYaz(Object.assign({ key: 'TR.2.1.1', ders: 'turkce', oyun: 'test', d: 2, n: 6, y: 1 }, x)); };
  esit(dene('yok', () => {}, []), [], 'sonuç yokken rozet yok');
  esit(dene('ilk', () => s({}), ['ilk']), ['ilk'], 'tek zayıf sonuç yalnızca İlk Oyun verir');
  dene('gezgin', () => { s({ ders: 'turkce' }); s({ ders: 'fen', key: 'F' }); s({ ders: 'hayat', key: 'H' }); }, ['gezgin']);
  dene('duzenli', () => { s({}, 0); s({}, 1); s({}, 2); }, ['duzenli']);
  dogru(!dene('duzenli değil', () => { s({}, 0); s({}, 0); s({}, 1); }, []).includes('duzenli'), 'iki günde Düzenli verilmez');
  dene('caliskan', () => { for (let i = 0; i < 10; i++) s({}); }, ['caliskan']);
  dogru(!dene('caliskan değil', () => { for (let i = 0; i < 9; i++) s({}); }, []).includes('caliskan'), 'dokuz oyunda Çalışkan verilmez');
  dene('zirve', () => s({ oyun: 'zirve', d: 10, n: 10, y: 3 }), ['zirve', 'yildiz', 'isabet']);
  dene('soz', () => s({ oyun: 'anlat', d: 3, n: 3, y: 3, olc: false }), ['soz']);
  dogru(!dene('soz değil', () => s({ oyun: 'anlat', d: 2, n: 3, y: 2, olc: false }), []).includes('soz'), 'bir soru geçilince Söz Ustası verilmez');
  dogru(!dene('isabet değil', () => s({ oyun: 'hafiza', d: 6, n: 6, y: 3, olc: false }), []).includes('isabet'), 'ölçmeyen oyun Tam İsabet vermez');
  dogru(!dene('isabet değil 2', () => s({ d: 3, n: 3, y: 3 }), []).includes('isabet'), 'beşten az soruda Tam İsabet verilmez');
  dene('dusunur', () => { s({ kume: { 3: [3, 3] } }); s({ kume: { 3: [2, 4] } }); }, ['dusunur']);
  dene('okur', () => { s({ bag: [3, 3] }); s({ bag: [3, 3] }); }, ['okur']);
  dene('azim', () => { s({ d: 2, n: 6 }, 0); s({ d: 4, n: 6 }, 1); }, ['azim']);
  dogru(!dene('azim değil', () => { s({ d: 4, n: 6 }, 0); s({ d: 4, n: 6 }, 1); s({ d: 1, n: 6 }, 2); }, []).includes('azim'), 'sonuç yükselmediyse Azimli verilmez');
  esit(S.ROZET.length, 12, 'on iki rozet');
  S._.veri().sonuc = S._.veri().sonuc.filter(r => r.ogr !== ece.id);
  simdi = T0 + 2 * GUN;
}

// 7 Sınıf raporu: son üç oyun, eksik kuralı, toplamlar
{
  const V = S._.veri();
  V.sonuc = [];
  const ekle = (o, key, d, n, gun, ek) => V.sonuc.push(Object.assign({ id: 'r' + V.sonuc.length, ogr: o.id, sinif: sn.id, key, ders: 'hayat', oyun: 'test', tur: '', d, n, y: 1, olc: 1, t: T0 + gun * GUN }, ek));
  ekle(ali, 'A', 0, 6, -9); ekle(ali, 'A', 6, 6, -3); ekle(ali, 'A', 5, 6, -2); ekle(ali, 'A', 6, 6, -1);      // ilk kötü oyun dışarıda kalır
  ekle(ece, 'A', 2, 6, -1); ekle(mert, 'A', 3, 4, -1);                                                       // ece zayıf, mert veri az
  ekle(ali, 'B', 2, 6, -1); ekle(ece, 'B', 1, 6, -1); ekle(mert, 'B', 5, 6, -1);                              // B: sınıf ortalaması düşük
  ekle(ali, 'C', 6, 6, -8, { oyun: 'hafiza', olc: 0 });                                                      // ölçmeyen oyun durumlara girmez
  const R = S.sinifRapor(sn.id);
  esit(R.hucre[ali.id].A, { d: 17, n: 18, oran: 17 / 18, durum: 'iyi', oyun: 4, t: T0 - GUN }, 'hücre: son üç oyun');
  esit([R.hucre[ece.id].A.durum, R.hucre[mert.id].A.durum], ['zayif', 'az'], 'hücre durumları');
  esit(R.ciktilar.map(c => c.key), ['B', 'A'], 'çıktılar başarıya göre artan sırada');
  esit([R.ciktilar[0].eksik, R.ciktilar[1].eksik], [true, false], 'eksik: yalnızca ortalaması düşük olan çıktı');
  esit(R.ciktilar[1].dagilim, { iyi: 1, orta: 0, zayif: 1, az: 1 }, 'çıktıdaki öğrenci dağılımı');
  esit([R.d, R.n], [R.ciktilar.reduce((t, c) => t + c.d, 0), R.ciktilar.reduce((t, c) => t + c.n, 0)], 'sınıf toplamı çıktı toplamlarına eşit');
  esit([R.oyun, R.oynayan, R.etkin], [10, 3, 3], 'oyun ve öğrenci sayıları');
  dogru(!R.hucre[ali.id].C, 'ölçmeyen oyun hücre açmaz');
  esit(R.ogrenciler.find(o => o.ogrenci.id === ali.id).durumlar, { iyi: 1, orta: 0, zayif: 1, az: 0 }, 'öğrencinin çıktı durumları');
  esit(R.gunler.length, 14, 'son on dört gün');
  esit(R.gunler.reduce((t, g) => t + g.oyun, 0), 10, 'günlük oyun sayıları toplamı');
  // dörtte bir kuralı: ortalama yüksek ama dört öğrenciden ikisi zayıf
  const ek4 = S.ogrenciEkle(sn.id, ['D1', 'D2', 'D3', 'D4', 'D5']).eklenen;
  [[6, 6], [6, 6], [6, 6], [6, 6], [1, 6]].forEach(([d, n], i) => ekle(ek4[i], 'D', d, n, -1));
  ekle(ali, 'D', 2, 6, -1); ekle(ece, 'D', 6, 6, -1); ekle(mert, 'D', 6, 6, -1);
  const c = S.sinifRapor(sn.id).ciktilar.find(x => x.key === 'D');
  esit([c.oran > S.EKSIK, c.dagilim.zayif, c.eksik], [true, 2, true], 'eksik: sekiz öğrenciden ikisi destek gerektiriyor');
  V.sonuc = [];
}

// 7b Sıralama, kişiye özel ve son günlü bölüm
{
  const V = S._.veri();
  V.sonuc = []; V.gorev = [];
  const os = S.ogrenciler(sn.id);   // ali, ece, mert, D1..D5
  const pazartesi = S.haftaBasi(T0 + 2 * GUN);
  simdi = pazartesi + 2 * GUN + 36e5;            // çarşamba
  const yaz = (o, d, y, t, ek) => V.sonuc.push(Object.assign({ id: 'q' + V.sonuc.length, ogr: o.id, sinif: sn.id, key: 'A', ders: 'hayat', oyun: 'test', tur: '', d, n: 6, y, olc: 1, t }, ek));
  yaz(os[0], 6, 3, pazartesi - GUN);             // ali: geçen hafta 75
  yaz(os[0], 2, 1, pazartesi + GUN);             // ali: bu hafta 25
  yaz(os[1], 4, 2, pazartesi + GUN);             // ece: bu hafta 50
  yaz(os[2], 4, 2, pazartesi + 2 * GUN);         // mert: bu hafta 50
  yaz(os[3], 1, 1, pazartesi - 3 * GUN);         // D1: geçen hafta 15
  const tum = S.siralama(sn.id, 'tum'), hafta = S.siralama(sn.id, 'hafta');
  esit(tum.slice(0, 5).map(x => [x.ogrenci.ad, x.puan, x.sira]), [['Ali K.', 100, 1], ['Ece', 50, 2], ['Mert', 50, 2], ['D1', 15, 4], ['D2', 0, null]], 'sıralama: eşit puan aynı sıra, sonraki sıra atlanır, puansız sırasız');
  esit(hafta.slice(0, 4).map(x => [x.ogrenci.ad, x.puan, x.sira]), [['Ece', 50, 1], ['Mert', 50, 1], ['Ali K.', 25, 3], ['D1', 0, null]], 'haftalık sıralama pazartesiden başlar');
  esit(new Date(pazartesi).getDay(), 1, 'hafta başı pazartesi');
  S.sinifGuncelle(sn.id, { siralama: false });
  esit(S.sinif(sn.id).siralama, false, 'sıralama öğrencilere kapatılabilir');
  // öğrencinin kendi yolculuğu: haftalar, ilk ve son oyun, kilometre taşları
  V.sonuc = [];
  yaz(os[4], 2, 1, pazartesi - 20 * GUN, { key: 'Y' });            // üç hafta önce: 2 / 6
  yaz(os[4], 3, 1, pazartesi - 6 * GUN, { key: 'Y' });             // geçen hafta: 3 / 6
  yaz(os[4], 6, 3, pazartesi + GUN, { key: 'Y' });                 // bu hafta: 6 / 6
  yaz(os[4], 6, 3, pazartesi + GUN + 5, { key: 'Y' });             // bu hafta: 6 / 6  -> son üç oyun 15 / 18, iyi düzey
  yaz(os[4], 6, 3, pazartesi + 2 * GUN, { key: 'Z', oyun: 'hafiza', olc: 0 });
  const Y = S.yolculuk(os[4].id);
  esit(Y.haftalar.map(h => h.puan), [0, 0, 25, 0, 35, 225], 'yolculuk: altı haftanın puanı');
  esit([Y.buHafta, Y.gecenHafta, Y.enIyi, Y.oyun], [225, 35, 225, 5], 'yolculuk: bu hafta, geçen hafta, en iyi hafta');
  esit(Y.haftalar[5].oran, 1, 'yolculuk: haftanın doğru oranı yalnızca ölçen oyunlardan');
  esit(Y.ciktilar.map(c => [c.key, c.ilk.d, c.son.d, c.oyun, Math.round(c.fark * 100)]), [['Y', 2, 6, 4, 67]], 'yolculuk: çıktıda ilk ve son oyun');
  esit(Y.olaylar.map(e => e.tur + ':' + (e.id || e.key)).sort(), ['iyi:Y', 'rozet:azim', 'rozet:duzenli', 'rozet:ilk', 'rozet:isabet', 'rozet:yildiz'], 'yolculuk: kilometre taşları');
  dogru(Y.olaylar.every((e, i) => !i || e.t <= Y.olaylar[i - 1].t), 'yolculuk: olaylar yeniden eskiye');
  esit(S.yolculuk(os[5].id).ciktilar.length + S.yolculuk(os[5].id).olaylar.length, 0, 'yolculuk: oynamamış öğrencide boş');
  // kişiye özel bölüm
  V.sonuc = [];
  const herkes = S.gorevGonder(sn.id, { key: 'A', ders: 'hayat' });
  const ozel = S.gorevGonder(sn.id, { key: 'A', ders: 'hayat', ogr: [os[1].id, 'yok'], bitis: S.gunSonu(2) });
  esit([ozel.ogr, ozel.id !== herkes.id, ozel.bitis > simdi], [[os[1].id], true, true], 'kişiye özel bölüm ayrı kayıttır; sınıfta olmayan kimlik atılır');
  esit(S.gorevGonder(sn.id, { key: 'A', ders: 'hayat', ogr: os[1].id }).id, ozel.id, 'aynı kişiye aynı bölüm yeniden gönderilince yeni kayıt açılmaz');
  esit([S.gorevler(sn.id, true, os[0].id).length, S.gorevler(sn.id, true, os[1].id).length], [1, 2], 'öğrenci yalnızca kendisine ve bütün sınıfa gönderileni görür');
  S.oturumAc(os[1].id);
  esit(S.sonucYaz({ key: 'A', ders: 'hayat', oyun: 'test', d: 3, n: 6, y: 1 }).sonuc.gorev, ozel.id, 'kişiye özel bölüm önce eşleşir');
  S.oturumAc(os[0].id);
  esit(S.sonucYaz({ key: 'A', ders: 'hayat', oyun: 'test', d: 3, n: 6, y: 1 }).sonuc.gorev, herkes.id, 'öbür öğrencinin sonucu sınıf bölümüne yazılır');
  const RG = S.sinifRapor(sn.id).gorevler;
  esit(RG.map(z => [z.hedef, z.yapan, z.durum]).sort(), [[1, 1, 'acik'], [8, 1, 'acik']], 'bölüm ilerlemesi: hedef ve oynayan');
  // son gün
  const sureli = S.gorevGonder(sn.id, { key: 'B', ders: 'hayat', bitis: S.gunSonu(0) });
  esit(new Date(sureli.bitis).getHours(), 23, 'son gün o günün sonudur');
  simdi += 2 * GUN;
  esit([S.gorevAcik(sureli), S.gorevler(sn.id, true).some(g => g.id === sureli.id), S.sinifRapor(sn.id).gorevler.find(z => z.gorev.id === sureli.id).durum], [false, false, 'doldu'], 'son günü geçen bölüm kapanır');
  esit(S.sonucYaz({ key: 'B', ders: 'hayat', oyun: 'test', d: 3, n: 6, y: 1 }).sonuc.gorev, undefined, 'süresi dolan bölüme sonuç yazılmaz');
  esit(S.gorevGonder(sn.id, { key: 'B', ders: 'hayat', bitis: 5 }).bitis, null, 'geçmiş bir son gün yazılmaz');
  S.ogrenciSil(os[1].id);
  esit(S.gorev(ozel.id), null, 'tek öğrencisi silinen kişiye özel bölüm de silinir');
  S.ogrenciEkle(sn.id, ['Ece']);
  V.sonuc = []; V.gorev = [];
  S.sinifGuncelle(sn.id, { siralama: true });
  S.oturumKapat();
}

// 8 Örnek veri ve okul raporu
{
  const gercek = S.sonucYaz ? S.siniflar().length : 0;
  const ciktilar = [];
  [1, 2, 3, 4].forEach(dz => { for (let i = 1; i <= 9; i++) ciktilar.push({ key: 'X.' + dz + '.' + i, ders: i % 3 ? 'hayat' : 'matematik', duzey: dz, oyunlar: ['test', 'balon', 'dy', 'hafiza', 'zirve', 'anlat'], etiketli: dz === 2, baglam: dz === 2 }); });
  simdi = T0;
  const a = S.ornekKur(ciktilar), V = S._.veri();
  esit(V.sinif.filter(s => s.ornek).length, 6, 'altı örnek sınıf');
  esit(a.sinif.ad, '2-A', 'örnek sınıf: 2-A');
  dogru(V.sinif.filter(s => s.ornek).every(s => { const n = S.ogrenciler(s.id).length; return n >= 19 && n <= 24; }), 'her örnek sınıfta 19-24 öğrenci');
  const rs = V.sonuc.filter(r => S.sinif(r.sinif).ornek);
  dogru(rs.length > 600 && rs.length < 2500, 'örnek sonuç sayısı makul: ' + rs.length);
  dogru(rs.every(r => r.d >= 0 && r.d <= r.n && r.n > 0 && r.y >= 1 && r.y <= 3 && r.t <= simdi && r.t > simdi - 40 * GUN), 'örnek sonuçlar tutarlı');
  dogru(rs.filter(r => r.kume).every(r => { let d = 0, n = 0; [1, 2, 3].forEach(i => { if (r.kume[i]) { d += r.kume[i][0]; n += r.kume[i][1]; } }); return d === r.d && n === r.n; }), 'düzey kümeleri toplamı sonuca eşit');
  dogru(rs.filter(r => r.gorev).every(r => { const g = S.gorev(r.gorev); return g && g.key === r.key && r.t >= g.t; }), 'bölüm sonuçları bölümün gönderilmesinden sonra');
  const say1 = rs.length, kod1 = a.sinif.kod;
  const R = S.sinifRapor(a.sinif.id);
  dogru(R.eksikler.length >= 1 && R.eksikler.length <= 4, 'örnek sınıfta bir iki eksik çıktı var: ' + R.eksikler.length);
  dogru(R.oran > 0.55 && R.oran < 0.85, 'örnek sınıf ortalaması makul: ' + R.oran.toFixed(2));
  dogru(R.kume[1][1] && R.kume[3][1] && R.kume[1][0] / R.kume[1][1] > R.kume[3][0] / R.kume[3][1], 'hatırlama, üst düzey düşünmeden yüksek');
  esit(R.gorevler.map(z => z.durum), ['acik', 'acik', 'acik', 'kapali'], 'dört bölüm: üçü açık (biri kişiye özel), biri kapalı');
  const ozel = R.gorevler.find(z => z.kime);
  dogru(ozel && ozel.hedef === ozel.kime.length && ozel.hedef >= 2 && ozel.hedef <= 3 && ozel.gorev.bitis > simdi, 'kişiye özel bölüm: iki üç öğrenciye, son günlü');
  dogru(R.gorevler.filter(z => !z.kime).every(z => z.hedef === R.ogrenciSay) && R.gorevler.find(z => !z.kime && z.acik).yapan > 10, 'sınıfa gönderilen bölümün hedefi bütün sınıf; çoğu öğrenci oynamış');
  esit(a.sinif.ornek, 'benim', 'öğretmenin örnek sınıfı işaretli');
  const SR = S.siralama(a.sinif.id, 'tum'), SH = S.siralama(a.sinif.id, 'hafta');
  dogru(SR.length === R.ogrenciSay && SR[0].sira === 1 && SR.every((x, i) => !i || x.puan <= SR[i - 1].puan), 'sıralama: puana göre azalan, ilk sıra 1');
  esit(SR.reduce((t, x) => t + x.puan, 0), R.ogrenciler.reduce((t, o) => t + o.puan, 0), 'sıralamadaki puanlar öğrenci özetleriyle aynı');
  dogru(SH.reduce((t, x) => t + x.puan, 0) === R.haftaPuan && R.haftaPuan > 0 && R.haftaPuan < SR.reduce((t, x) => t + x.puan, 0), 'haftalık puan toplam puandan az: ' + R.haftaPuan);
  const rozetli = R.ogrenciler.filter(o => o.rozet.length >= 3).length;
  dogru(rozetli >= 5, 'rozet kazanan öğrenciler var: ' + rozetli);
  const K = S.kurumRapor(a.kurum.id);
  esit(K.siniflar.map(r => r.sinif.ad), ['1-A', '2-A', '2-B', '3-A', '3-B', '4-A'], 'okul raporu: sınıflar düzeye göre sıralı');
  esit([K.d, K.n, K.oyun, K.ogrenci], [K.siniflar.reduce((t, r) => t + r.d, 0), K.siniflar.reduce((t, r) => t + r.n, 0), say1, K.siniflar.reduce((t, r) => t + r.ogrenciSay, 0)], 'okul toplamları sınıf toplamlarına eşit');
  esit(K.duzeyler.map(z => z.sinif), [1, 2, 2, 1], 'sınıf düzeyine göre sınıf sayıları');
  dogru(K.sinifSira.length === 6 && K.sinifSira[0].sira === 1 && K.sinifSira.every((x, i) => !i || x.ort <= K.sinifSira[i - 1].ort), 'okulda sınıf sıralaması: öğrenci başına haftalık puana göre');
  esit(K.duzeyler.reduce((t, z) => t + z.n, 0), K.n, 'düzey toplamları okul toplamına eşit');
  esit(K.dersler.reduce((t, z) => t + z.n, 0), K.n, 'ders toplamları okul toplamına eşit');
  // aynı saatle yeniden kurulunca aynı veri çıkar (kodlar ve kimlikler dışında)
  const iz = () => S._.veri().sonuc.filter(r => S.sinif(r.sinif).ornek).map(r => [r.key, r.oyun, r.d, r.n, r.y]).join(';');
  const iz1 = iz(); S.ornekKur(ciktilar);
  dogru(iz() === iz1, 'örnek veri sabit tohumla üretilir');
  S.ornekSil();
  esit([S.ornekVar(), S.kurumlar().length, S.siniflar().length >= 2, S.ogrenciler(sn.id).length], [false, 0, true, 8], 'örnek veri silinir, gerçek sınıflar kalır');
}

// 9 Silme ve kalıcılık
{
  S.oturumAc(ali.id);
  S.sonucYaz({ key: 'A', d: 3, n: 6, y: 1 });
  const ku = S.kurumAc('Okul');
  S.sinifGuncelle(sn.id, { kurum: ku.id, kilit: true, ad: '2-C' });
  esit([S.sinif(sn.id).kurum, S.sinif(sn.id).kilit, S.sinif(sn.id).ad], [ku.id, true, '2-C'], 'sınıf güncellenir');
  S.sinifGuncelle(sn.id, { kurum: 'yok' });
  esit(S.sinif(sn.id).kurum, null, 'olmayan okula bağlanmaz');
  S.sinifGuncelle(sn.id, { kurum: ku.id });
  S.kurumSil(ku.id);
  esit(S.sinif(sn.id).kurum, null, 'okul silinince sınıf bağımsız kalır');
  S.ogrenciSil(ali.id);
  esit([S.oturum(), S.sonuclar({ ogr: ali.id }).length], [null, 0], 'öğrenci silinince oturumu ve sonuçları gider');
  // kalıcılık: aynı kutudan yeni bir yükleme
  const bir = yukle();
  const s2 = bir.S.sinifAc({ ad: 'kalıcı', duzey: 3 });
  const o2 = bir.S.ogrenciEkle(s2.id, ['Bir', 'İki']).eklenen;
  bir.S.oturumAc(o2[1].id);
  bir.S.sonucYaz({ key: 'K', ders: 'fen', oyun: 'test', d: 4, n: 6, y: 2 });
  const iki = yukle(bir.kutu);
  esit([iki.S.siniflar().map(s => s.ad), iki.S.ogrenciler(s2.id).length, iki.S.oturum().ogrenci.ad, iki.S.sonuclar().length], [['kalıcı'], 2, 'İki', 1], 'kayıtlar ve oturum yeniden yüklenir');
  const bozuk = yukle({ 'ko-sinif': '{bozuk', 'ko-ogr': 'x' });
  esit([bozuk.S.siniflar().length, bozuk.S.oturum()], [0, null], 'bozuk kayıt boş depo gibi açılır');
  const eski = yukle({ 'ko-sinif': JSON.stringify({ v: 99, sinif: [{ id: 'a' }] }) });
  esit(eski.S.siniflar().length, 0, 'bilinmeyen sürüm okunmaz');
}

console.log(hata ? hata + ' hata, ' + say + ' denetim' : 'sınıf modu: ' + say + ' denetim, sorun yok');
process.exit(hata ? 1 : 0);
