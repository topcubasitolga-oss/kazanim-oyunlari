/* Görsel Sanatlar, Müzik, Beden Eğitimi ve Oyun 1-4. sınıf.
   Bu derslerin çoğu çıktısı üretim, söyleme ve hareketle çalışılır; bunlar "oyuna uygun değil" olarak işaretlenir.
   Bilgi boyutu olan çıktılara oyun havuzu hazırlanmıştır. Taslak: uzman onayı bekliyor. */
(function () {
  const D = {
    gs: "Bu çıktı resim, çizim ya da üç boyutlu üretimle sınıfta çalışılır; oyun şablonu önerilmiyor.",
    muz: "Bu çıktı şarkı söyleme, çalma ya da hareketle sınıfta çalışılır; oyun şablonu önerilmiyor.",
    beo: "Bu çıktı hareket ve oyunla sınıfta ya da bahçede uygulanır; ekran oyunu önerilmiyor."
  };
  const degil = {
    gs: ["GS.1.2.2", "GS.1.3.2", "GS.1.5.1", "GS.1.6.1", "GS.1.7.2", "GS.2.1.2", "GS.2.2.2", "GS.2.3.2", "GS.2.4.1", "GS.2.5.1", "GS.2.6.1", "GS.2.7.2", "GS.3.1.2", "GS.3.2.2", "GS.3.3.2", "GS.3.4.1", "GS.3.7.2", "GS.4.1.2", "GS.4.2.2", "GS.4.3.2", "GS.4.4.1", "GS.4.5.1", "GS.4.6.1", "GS.4.7.2"],
    muz: [1, 2, 3, 4].flatMap(g => [1, 2].flatMap(t => [3, 4, 5, 6, 7].map(n => "MÜZ." + g + "." + t + "." + n))).filter(c => !["MÜZ.1.1.3"].includes(c)),
    beo: ["BEO.1.1.1", "BEO.1.1.4", "BEO.1.2.1", "BEO.1.2.3", "BEO.1.3.1", "BEO.1.3.2", "BEO.1.3.3", "BEO.1.4.2", "BEO.2.1.1", "BEO.2.1.2", "BEO.2.2.1", "BEO.2.2.3", "BEO.2.3.1", "BEO.2.3.2", "BEO.3.1.2", "BEO.3.1.3", "BEO.3.2.1", "BEO.3.3.1", "BEO.3.3.2", "BEO.3.5.2", "BEO.3.6.1", "BEO.4.1.1", "BEO.4.1.2", "BEO.4.2.1", "BEO.4.3.1", "BEO.4.3.2", "BEO.4.4.2", "BEO.4.5.2", "BEO.4.5.3", "BEO.4.6.1"]
  };
  Object.keys(degil).forEach(k => degil[k].forEach(c => BANK.mark(c, "d", D[k])));

  const RENK = `q Hangisi ana renktir? | 🎨 | Kırmızı~🟥 | Turuncu~🟧 | Mor~🟪
q Sarı ile maviyi karıştırırsak hangi renk oluşur? | 🟨+🟦 | Yeşil~🟩 | Mor~🟪 | Turuncu~🟧
q Kırmızı ile sarıyı karıştırırsak hangi renk oluşur? | 🟥+🟨 | Turuncu~🟧 | Yeşil~🟩 | Mor~🟪
q Kırmızı ile maviyi karıştırırsak hangi renk oluşur? | 🟥+🟦 | Mor~🟪 | Yeşil~🟩 | Turuncu~🟧
q Ana renkler hangileridir? | 🎨 | Kırmızı, sarı, mavi | Yeşil, mor, turuncu | Siyah, beyaz, gri
q Ara renkler nasıl elde edilir? | 🖌️ | İki ana rengin karıştırılmasıyla | Siyahla | Hiç karıştırmadan
q Domatesin rengi hangisidir? | 🍅 | Kırmızı | Mavi | Mor
p Kırmızı + sarı | Turuncu~🟧
p Sarı + mavi | Yeşil~🟩
p Kırmızı + mavi | Mor~🟪
p Muz | Sarı~🟨
p Deniz | Mavi~🟦
p Yaprak | Yeşil~🍃
g Ana renk mi, ara renk mi? | Ana renk~🎨 | Ara renk~🖌️ | 0:Kırmızı~🟥 | 0:Sarı~🟨 | 0:Mavi~🟦 | 1:Turuncu~🟧 | 1:Yeşil~🟩 | 1:Mor~🟪`;
  const SEKIL = `q Topun şekli neye benzer? | ⚽ | Daire~⚪ | Kare~🟥 | Üçgen~🔺
q Pencere hangi şekle benzer? | 🪟 | Kare~🟥 | Daire~⚪ | Üçgen~🔺
q Pizza dilimi hangi şekle benzer? | 🍕 | Üçgen~🔺 | Kare~🟥 | Daire~⚪
q Muzun rengi nedir? | 🍌 | Sarı | Mavi | Kırmızı
q Gökyüzü hangi renktedir? | 🌤️ | Mavi | Kahverengi | Siyah
q Çimenin rengi nedir? | 🌱 | Yeşil | Mor | Turuncu
q Kapı hangi şekle benzer? | 🚪 | Dikdörtgen~▬ | Daire~⚪ | Üçgen~🔺
p Güneş~☀️ | Daire
p Pencere~🪟 | Kare
p Çatı~🏠 | Üçgen
p Kapı~🚪 | Dikdörtgen
p Çilek~🍓 | Kırmızı
p Limon~🍋 | Sarı
g Hangi renk? | Kırmızı~🟥 | Yeşil~🟩 | 0:Domates~🍅 | 0:Çilek~🍓 | 0:Elma~🍎 | 0:Kiraz~🍒 | 1:Yaprak~🍃 | 1:Salatalık~🥒 | 1:Kurbağa~🐸 | 1:Brokoli~🥦`;
  const MALZ = `q Hangisi doğal bir malzemedir? | 🍂 | Yaprak | Plastik şişe | Cam bilye
q Hangisi yapay (insan yapımı) bir malzemedir? | 🧴 | Plastik kapak | Taş | Kozalak
q Kozalak nereden toplanır? | 🌲 | Çam ağacından | Fabrikadan | Marketten
q Sanat çalışmasında atık malzeme kullanmak neye katkı sağlar? | ♻️ | Geri dönüşüme | Kirliliğe | İsrafa
q Taş hangi tür malzemedir? | 🪨 | Doğal | Yapay | Elektronik
q Karton hangi tür malzemedir? | 📦 | Yapay | Doğal | Canlı
p Yaprak~🍂 | Ağaçtan düşer
p Kozalak~🌲 | Çam ağacında yetişir
p Plastik kapak~🧴 | Fabrikada üretilir
p Kumaş~🧵 | Dokunarak yapılır
p Taş~🪨 | Doğada bulunur
p Karton~📦 | Kâğıttan yapılır
g Doğal mı, yapay mı? | Doğal~🌿 | Yapay~🏭 | 0:Yaprak~🍂 | 0:Taş~🪨 | 0:Kozalak~🌲 | 0:Kum~⏳ | 1:Plastik~🧴 | 1:Karton~📦 | 1:Kumaş~🧵 | 1:Cam bilye~🔮`;
  const ISARET = `q Bu işaret ne anlatır? | ♻️ | Geri dönüşüm | Yangın | Hastane
q Bu işaret ne anlatır? | 🚻 | Tuvalet | Kütüphane | Mutfak
q Bu işaret ne anlatır? | 🚭 | Sigara içmek yasak | Su içilir | Park yeri
q Bu işaret ne anlatır? | ⚠️ | Dikkat, tehlike | Tebrikler | Mutluluk
q Bu işaret ne anlatır? | 🚸 | Okul geçidi | Hastane | Havaalanı
q Bu işaret ne anlatır? | 🔇 | Sessiz olun | Müzik açık | Şarkı söyleyin
q Bu işaret ne anlatır? | 🚰 | İçme suyu | Yangın | Tuvalet
q Kırmızı renk işaretlerde genellikle ne anlatır? | 🟥 | Dur, tehlike ya da yasak | Serbest | Mutluluk
p ♻️ | Geri dönüşüm
p 🚻 | Tuvalet
p 🚭 | Sigara yasak
p 🚸 | Okul geçidi
p ⚠️ | Dikkat
p 🔇 | Sessiz olun
g Uyarı mı, bilgi mi? | Uyarı ya da yasak~⚠️ | Bilgi~ℹ️ | 0:🚭 | 0:⚠️ | 0:⛔ | 0:🔇 | 1:🚻 | 1:♻️ | 1:🚰 | 1:🅿️`;
  BANK.dsl(`
#GS.1.1.1 u
${SEKIL}
#GS.1.1.2 k Malzeme ile çalışma sınıfta yapılmalı; oyun doğal ve yapay malzemeleri ayırt etmeyi destekler.
${MALZ}
#GS.1.2.1 u
${ISARET}
#GS.1.3.1 k Eserler sınıfta görsellerle incelenmelidir; oyun peyzaj kavramını tanımayı destekler.
q Doğa manzarasını anlatan resme ne denir? | 🏞️ | Peyzaj | Portre | Natürmort
q Peyzaj resminde en çok ne görürüz? | 🏞️ | Dağ, ağaç, gökyüzü, deniz | Sadece insan yüzü | Sadece meyve tabağı
q Bir resmi incelerken neye bakarız? | 🔍 | Renklere, şekillere ve konusuna | Sadece çerçevesine | Fiyatına
q Ressamlar peyzaj yaparken neyi gözlemler? | 👀 | Doğayı | Sadece televizyonu | Hiçbir şeyi
q Sonbahar peyzajında hangi renkler çoktur? | 🍂 | Sarı, turuncu, kahverengi | Mavi ve mor | Siyah ve beyaz
q Kış peyzajında hangi renk çoktur? | ❄️ | Beyaz | Turuncu | Kırmızı
p Peyzaj~🏞️ | Doğa manzarası
p Portre~🧑 | İnsan yüzü resmi
p Natürmort~🍎 | Cansız nesne resmi
p Ressam~🎨 | Resim yapan kişi
p Sonbahar~🍂 | Sarı ve turuncu
p Kış~❄️ | Beyaz
g Peyzajda görülür mü? | Görülür~🏞️ | Görülmez~🚫 | 0:Dağ~⛰️ | 0:Ağaç~🌳 | 0:Gökyüzü~🌤️ | 0:Göl~🌊 | 1:Meyve tabağı~🍎 | 1:Vazo~🏺 | 1:Masa lambası~💡 | 1:Kalem kutusu~✏️
#GS.1.4.1 k Çizim sınıfta kâğıt üzerinde yapılmalı; oyun çizgi türlerini tanımayı destekler.
q Hangisi düz çizgidir? | ✏️ | ── | 〰️ | 🌀
q Hangisi dalgalı çizgidir? | ✏️ | 〰️ | ── | ⚡
q Hangisi zikzak (kırık) çizgidir? | ✏️ | ⚡ | ── | 🌀
q Hangisi spiral (sarmal) çizgidir? | ✏️ | 🌀 | ── | 〰️
q Deniz dalgalarını hangi çizgiyle çizeriz? | 🌊 | Dalgalı çizgi | Düz çizgi | Noktalı çizgi
q Salyangozun kabuğunu hangi çizgiyle çizeriz? | 🐌 | Spiral çizgi | Zikzak çizgi | Düz çizgi
q Şimşeği hangi çizgiyle çizeriz? | ⚡ | Zikzak çizgi | Dalgalı çizgi | Spiral çizgi
p ── | Düz çizgi
p 〰️ | Dalgalı çizgi
p ⚡ | Zikzak çizgi
p 🌀 | Spiral çizgi
p ┈┈ | Kesik çizgi
p ⌒ | Eğri çizgi
#GS.1.7.1 u
q Tabiat tarihi müzesinde neler sergilenir? | 🏛️ | Fosiller, taşlar, bitkiler, hayvanlar | Arabalar | Giysiler
q Dinozor kemikleri hangi gruba girer? | 🦴 | Fosil | Bitki | Oyuncak
q Kelebek koleksiyonu hangi gruba girer? | 🦋 | Hayvanlar | Taşlar | Fosiller
q Kurutulmuş yapraklar hangi gruba girer? | 🍂 | Bitkiler | Hayvanlar | Taşlar
q Kristal taş hangi gruba girer? | 💎 | Taşlar ve mineraller | Bitkiler | Hayvanlar
q Koleksiyonu sınıflandırırken ne yaparız? | 🗂️ | Benzer olanları bir araya koyarız | Hepsini karıştırırız | Rastgele koyarız
p Fosil~🦴 | Taşlaşmış kalıntı
p Kristal~💎 | Mineral
p Kozalak~🌲 | Bitki
p Deniz kabuğu~🐚 | Hayvan
p Kelebek~🦋 | Böcek
p Etiket~🏷️ | Eserin adı
g Bitki mi, hayvan mı? | Bitki~🌿 | Hayvan~🐾 | 0:Kurutulmuş yaprak~🍂 | 0:Kozalak~🌲 | 0:Tohum~🌰 | 0:Çiçek~🌼 | 1:Deniz kabuğu~🐚 | 1:Kelebek~🦋 | 1:Kuş tüyü~🪶 | 1:Böcek~🐞
#GS.2.1.1 u
${RENK}
#GS.2.2.1 k Bayraklar sınıfta görsellerle incelenmelidir; oyun bayraklardaki sembolleri tanımayı destekler.
q Kırmızı zeminde beyaz ay ve yıldız olan bayrak hangi ülkenindir? | 🇹🇷 | Türkiye | Kazakistan | Kırgızistan
q Mavi zemin üzerinde altın renkli güneş ve kartal bulunan bayrak hangi ülkenindir? | ☀️ | Kazakistan | Türkiye | Azerbaycan
q Kırmızı zeminin ortasında sarı bir güneş bulunan bayrak hangi ülkenindir? | 🌞 | Kırgızistan | Özbekistan | Türkiye
q Mavi, kırmızı ve yeşil şeritli, ortasında hilal ve sekiz köşeli yıldız olan bayrak hangi ülkenindir? | 🌙 | Azerbaycan | Türkmenistan | Kazakistan
q Beyaz zeminde iki kırmızı şerit ve kırmızı ay-yıldız olan bayrak hangisidir? | 🏳️ | KKTC | Türkiye | Özbekistan
q Bayraklardaki ay ve yıldız gibi şekillere ne denir? | ⭐ | Sembol | Peyzaj | Natürmort
p Türkiye~🇹🇷 | Kırmızı zemin, ay-yıldız
p Kazakistan~🇰🇿 | Güneş ve kartal
p Kırgızistan~🇰🇬 | Kırmızı zeminde güneş
p Azerbaycan~🇦🇿 | Üç renkli şerit, hilal ve yıldız
p KKTC~🏳️ | Beyaz zemin, iki kırmızı şerit
p Sembol~⭐ | Bir anlamı temsil eden işaret
#GS.2.3.1 k Eserler sınıfta görsellerle incelenmelidir; oyun natürmort kavramını tanımayı destekler.
q Cansız nesnelerin resmine ne denir? | 🍎 | Natürmort | Peyzaj | Portre
q Natürmortta en çok neler çizilir? | 🏺 | Meyve, vazo, çiçek, kitap | Dağ ve deniz | İnsan yüzü
q Natürmort çizmek için nesneler nasıl yerleştirilir? | 🍐 | Bir masaya düzenli biçimde | Rastgele, gözden uzak | Hiç yerleştirilmez
q Hangisi natürmortta kullanılabilir? | 🍇 | Üzüm tabağı | Koşan bir at | Dağ manzarası
q Natürmortta ışık neden önemlidir? | 💡 | Gölgeleri ve ton farklarını gösterir | Önemsizdir | Resmi siler
q Resmi incelerken neyi konuşuruz? | 🗣️ | Renkleri, biçimleri ve düzeni | Sadece boyutunu | Fiyatını
p Natürmort~🍎 | Cansız nesneler
p Peyzaj~🏞️ | Doğa manzarası
p Portre~🧑 | İnsan yüzü
p Vazo~🏺 | Natürmort nesnesi
p Işık~💡 | Gölge oluşturur
p Ressam~🎨 | Eseri yapan kişi
g Natürmortta olur mu? | Olur~🍎 | Olmaz~🚫 | 0:Meyve tabağı~🍇 | 0:Vazo~🏺 | 0:Kitap~📘 | 0:Çaydanlık~🫖 | 1:Koşan at~🐎 | 1:Dağ~⛰️ | 1:Deniz~🌊 | 1:Uçan kuş~🐦
#GS.2.7.1 u
q Oyuncak müzesinde neler sergilenir? | 🧸 | Eski ve yeni oyuncaklar | Yiyecekler | Arabaların motorları
q Tahta at hangi malzemeden yapılmıştır? | 🐴 | Tahta | Plastik | Cam
q Bez bebek hangi malzemeden yapılmıştır? | 🧸 | Kumaş | Metal | Taş
q Oyuncakları sınıflandırırken neye bakabiliriz? | 🗂️ | Malzemesine, dönemine, türüne | Sadece fiyatına | Hiçbir şeye
q Hangisi eski dönem oyuncağıdır? | 🪀 | Tahta topaç | Tablet oyunu | Uzaktan kumandalı drone
q Müzede eserler nasıl tanıtılır? | 🏷️ | Etiketle | Gizleyerek | Karıştırarak
p Topaç~🪀 | Tahta
p Bez bebek~🧸 | Kumaş
p Oyuncak araba~🚗 | Metal ya da plastik
p Uçurtma~🪁 | Kâğıt ve çıta
p Misket~🔵 | Cam
p Etiket~🏷️ | Eser bilgisi
g Eski mi, yeni mi? | Eski oyuncak~🪀 | Yeni oyuncak~🎮 | 0:Tahta topaç | 0:Bez bebek | 0:Çelik çomak | 0:Tahta at | 1:Oyun konsolu | 1:Robot oyuncak | 1:Uzaktan kumandalı araba | 1:Tablet
#GS.3.1.1 u
q Hangisi sıcak renktir? | 🔥 | Kırmızı | Mavi | Yeşil
q Hangisi soğuk renktir? | ❄️ | Mavi | Turuncu | Sarı
q Sıcak renkler bize neyi hatırlatır? | ☀️ | Güneşi ve ateşi | Buzu ve denizi | Geceyi
q Soğuk renkler bize neyi hatırlatır? | 🌊 | Suyu ve buzu | Ateşi | Güneşi
q Gün batımı resminde hangi renk uyumu vardır? | 🌅 | Sıcak renk uyumu | Soğuk renk uyumu | Renksiz
q Kış manzarasında hangi renk uyumu kullanılır? | ❄️ | Soğuk renk uyumu | Sıcak renk uyumu | Hiçbiri
p Kırmızı~🟥 | Sıcak renk
p Mavi~🟦 | Soğuk renk
p Ateş~🔥 | Sıcak renkler
p Buz~🧊 | Soğuk renkler
p Gün batımı~🌅 | Sıcak uyum
p Deniz~🌊 | Soğuk uyum
g Sıcak mı, soğuk mu? | Sıcak renk~🔥 | Soğuk renk~❄️ | 0:Kırmızı~🟥 | 0:Turuncu~🟧 | 0:Sarı~🟨 | 0:Kahverengi~🟫 | 1:Mavi~🟦 | 1:Yeşil~🟩 | 1:Mor~🟪 | 1:Lacivert~🌌
#GS.3.2.1 k Motifler sınıfta kilim ve halı görselleriyle incelenmelidir; oyun sembollerin anlamlarını tanımayı destekler.
q Anadolu kilimlerinde annelik ve bereketi anlatan motif hangisidir? | 🧶 | Elibelinde | Koçboynuzu | Su yolu
q Güç ve kahramanlığı anlatan motif hangisidir? | 🐏 | Koçboynuzu | Elibelinde | Hayat ağacı
q Sonsuz yaşamı anlatan motif hangisidir? | 🌳 | Hayat ağacı | Kurt ağzı | Su yolu
q Kötülüklerden korunmayı anlatan motif hangisidir? | 🐺 | Kurt ağzı | Bereket | Elibelinde
q Bolluk ve bereketi anlatan motif hangisidir? | 🌾 | Başak (bereket) | Koçboynuzu | Kurt ağzı
q Gölge oyununun iki ünlü karakteri kimlerdir? | 🎭 | Karagöz ile Hacivat | Keloğlan ile Dev | Hacivat ile Nasreddin Hoca
q Fıkralarıyla tanınan halk karakteri kimdir? | 😄 | Nasreddin Hoca | Karagöz | Keloğlan
p Elibelinde~🧶 | Annelik ve bereket
p Koçboynuzu~🐏 | Güç ve kahramanlık
p Hayat ağacı~🌳 | Sonsuz yaşam
p Kurt ağzı~🐺 | Korunma
p Başak~🌾 | Bolluk
p Karagöz~🎭 | Gölge oyunu
#GS.3.3.1 k Eserler sınıfta görsellerle incelenmelidir; oyun figüratif resim kavramını tanımayı destekler.
q İnsan ya da hayvan figürlerinin yer aldığı resme ne denir? | 🧑‍🎨 | Figüratif resim | Natürmort | Soyut resim
q Figüratif resimlerde genellikle ne anlatılır? | 👨‍👩‍👧 | Günlük yaşamdan sahneler | Sadece renk lekeleri | Sadece çizgiler
q Pazar yerinde alışveriş yapan insanları gösteren resim nasıl bir resimdir? | 🛒 | Figüratif | Natürmort | Peyzaj
q Figür ne demektir? | 🧍 | Resimdeki insan ya da hayvan biçimi | Çerçeve | Boya
q Bir resmi incelerken figürlerin neyine bakarız? | 🔍 | Ne yaptıklarına ve duygularına | Sadece boyutuna | Fiyatına
q Hangi resim figüratif değildir? | 🍎 | Sadece meyvelerden oluşan resim | Oyun oynayan çocuklar | Balık tutan dede
p Figüratif~🧑‍🎨 | İnsan ve hayvan figürleri
p Natürmort~🍎 | Cansız nesneler
p Peyzaj~🏞️ | Doğa manzarası
p Portre~🧑 | Tek kişinin yüzü
p Figür~🧍 | İnsan biçimi
p Sahne~🎬 | Bir anın görüntüsü
#GS.3.5.1 k Resim sınıfta yapılmalı; oyun zıt renkleri tanımayı destekler.
q Kırmızının zıt rengi hangisidir? | 🟥 | Yeşil | Turuncu | Pembe
q Mavinin zıt rengi hangisidir? | 🟦 | Turuncu | Mor | Yeşil
q Sarının zıt rengi hangisidir? | 🟨 | Mor | Turuncu | Kahverengi
q Zıt renkler yan yana gelince nasıl görünür? | 👀 | Birbirini daha canlı gösterir | Kaybolur | Griye döner
q Zıt renk çiftlerini nasıl buluruz? | 🎨 | Renk çemberinde karşılıklı bakarak | Rastgele seçerek | Sadece siyah kullanarak
p Kırmızı~🟥 | Yeşil~🟩
p Mavi~🟦 | Turuncu~🟧
p Sarı~🟨 | Mor~🟪
p Renk çemberi~🎨 | Zıt renkler karşılıklıdır
p Canlı görünüm~✨ | Zıt renkler yan yana
p Ana renk~🟥 | Kırmızı, sarı, mavi
q Turuncunun zıt rengi hangisidir? | 🟧 | Mavi | Sarı | Kırmızı
g Zıt renk çifti mi? | Zıt renk çifti~🎨 | Zıt değil~🚫 | 0:Kırmızı – yeşil | 0:Mavi – turuncu | 0:Sarı – mor | 0:Mor – sarı | 1:Kırmızı – turuncu | 1:Mavi – mor | 1:Sarı – turuncu | 1:Yeşil – mavi
#GS.3.6.1 k Bu konu görsellerle ve sınıf tartışmasıyla çalışılmalı; oyun temel bilgileri pekiştirir.
q Cumhuriyet'in ilk yıllarında halkın sanatla buluşması için açılan kurumlar hangisidir? | 🏛️ | Halkevleri | Alışveriş merkezleri | Oyun salonları
q Atatürk'ün isteğiyle İstanbul'da 1937'de açılan müze hangisidir? | 🖼️ | Resim ve Heykel Müzesi | Oyuncak Müzesi | Bilim Müzesi
q Ressamların Anadolu'yu gezip resmettiği etkinliklere ne ad verilmiştir? | 🧳 | Yurt gezileri | Tatil kampları | Maç turları
q Cumhuriyet'in ilk yıllarında sanata neden önem verilmiştir? | 🌱 | Toplumu çağdaş ve kültürlü kılmak için | Sanatı yasaklamak için | Sadece süs için
q Sanatçıların Anadolu'yu resmetmesi neye katkı sağlamıştır? | 🗺️ | Yurdun güzelliklerinin tanıtılmasına | Hiçbir şeye | Unutulmasına
q Atatürk sanat hakkında ne düşünürdü? | 🎨 | Sanatın millet için önemli olduğunu | Sanatın gereksiz olduğunu | Sadece müziğin önemli olduğunu
p Halkevleri~🏛️ | Halkın sanat ve kültür merkezi
p Resim ve Heykel Müzesi~🖼️ | 1937, İstanbul
p Yurt gezileri~🧳 | Ressamların Anadolu gezisi
p Ressam~🎨 | Resim yapan sanatçı
p Heykeltıraş~🗿 | Heykel yapan sanatçı
p Cumhuriyet~🇹🇷 | 1923
#GS.3.7.1 u
q Plaklı gramofonun bugünkü karşılığı hangisidir? | 🎶 | Akıllı telefonda müzik uygulaması | Kalem | Masa
q Eski telefonlar nasıl çalışırdı? | ☎️ | Kablolu ve çevirmeliydi | Dokunmatikti | Hiç çalışmazdı
q Bir ürünün estetik özelliği nedir? | 🎨 | Güzel görünmesi, biçimi ve rengi | Ne işe yaradığı | Fiyatı
q Bir ürünün işlevsel özelliği nedir? | 🔧 | Ne işe yaradığı ve kullanışlılığı | Rengi | Ambalajı
q Kandilin günümüzdeki karşılığı hangisidir? | 🪔 | Elektrikli lamba | Buzdolabı | Bisiklet
q Daktilonun günümüzdeki karşılığı hangisidir? | ⌨️ | Bilgisayar | Saat | Fırın
p Gramofon~🎶 | Akıllı hoparlör
p Çevirmeli telefon~☎️ | Akıllı telefon
p Kandil~🪔 | Elektrikli lamba
p Daktilo~⌨️ | Bilgisayar
p At arabası~🐎 | Otomobil
p Estetik~🎨 | Güzel görünüm
g Eski mi, yeni mi? | Eski teknoloji~🕰️ | Yeni teknoloji~📱 | 0:Gramofon | 0:Daktilo | 0:Çevirmeli telefon | 0:Gaz lambası | 1:Akıllı telefon | 1:Tablet | 1:LED lamba | 1:Dizüstü bilgisayar
#GS.4.1.1 u
q Hangisi en açık tondur? | 🎨 | Bebek mavisi | Lacivert | Siyaha yakın mavi
q Bir renge beyaz eklersek ne olur? | ⬜ | Rengin tonu açılır | Rengin tonu koyulaşır | Renk kaybolur
q Bir renge siyah eklersek ne olur? | ⬛ | Rengin tonu koyulaşır | Rengin tonu açılır | Renk sarı olur
q Resimde gölgeli yerler nasıl boyanır? | 🌑 | Koyu tonlarla | Açık tonlarla | Hiç boyanmaz
q Işığın vurduğu yerler nasıl boyanır? | ☀️ | Açık tonlarla | Koyu tonlarla | Siyahla
q Doğada ton farklarını nerede görürüz? | 🌳 | Ağacın güneşte ve gölgede kalan yapraklarında | Hiçbir yerde | Sadece ekranda
p Beyaz eklemek~⬜ | Açık ton
p Siyah eklemek~⬛ | Koyu ton
p Işık~☀️ | Açık değer
p Gölge~🌑 | Koyu değer
p Orta ton~🩶 | Açık ile koyu arası
p Ton~🎨 | Rengin açıklık koyuluğu
s Tonları açıktan koyuya sırala. | Beyaz~⬜ | Açık gri~🩶 | Koyu gri~◼️ | Siyah~⬛
#GS.4.2.1 k Kültürel göstergeler sınıfta eser görselleriyle incelenmelidir; oyun motif ve sembolleri tanımayı destekler.
q Kütahya hangi el sanatıyla ünlüdür? | 🏺 | Çini | Kayak | Balıkçılık
q Kilim ve halılardaki desenlere ne denir? | 🧶 | Motif | Nota | Harita
q Suyun üzerine boyayla desen yapma sanatı hangisidir? | 🌀 | Ebru | Hat | Çini
q Güzel yazı sanatına ne denir? | ✒️ | Hat | Ebru | Telkâri
q Lale motifi hangi sanatlarda çok kullanılır? | 🌷 | Çini ve kumaş süslemelerinde | Hiçbir sanatta | Sadece heykelde
q Kültürel göstergeler bize ne anlatır? | 📜 | Bir toplumun yaşamını ve değerlerini | Sadece hava durumunu | Hiçbir şeyi
p Çini~🏺 | Kütahya ve İznik
p Ebru~🌀 | Su üzerinde desen
p Hat~✒️ | Güzel yazı
p Kilim~🧶 | Dokuma
p Lale~🌷 | Sık kullanılan motif
p Motif~🔷 | Desen öğesi
#GS.4.3.1 k Eserler sınıfta görsellerle incelenmelidir; oyun heykel sanatının temel kavramlarını destekler.
q Heykel nasıl bir sanat eseridir? | 🗿 | Üç boyutlu | İki boyutlu | Sesli
q Heykel yapan sanatçıya ne denir? | 🧑‍🎨 | Heykeltıraş | Ressam | Besteci
q Hangisi heykel yapımında kullanılan bir malzemedir? | 🪨 | Taş, bronz, ahşap, kil | Sadece su | Sadece kâğıt
q Figüratif heykel neyi gösterir? | 🧍 | İnsan ya da hayvan figürünü | Sadece geometrik şekilleri | Hiçbir şeyi
q Bir heykeli incelerken nereden bakarız? | 🔄 | Etrafında dolaşarak her yönden | Sadece önünden | Sadece üstünden
q Kilden yapılan heykeller nasıl sağlamlaştırılır? | 🔥 | Fırınlanarak | Islatılarak | Dondurularak
p Heykel~🗿 | Üç boyutlu eser
p Heykeltıraş~🧑‍🎨 | Heykel yapan
p Bronz~🥉 | Metal malzeme
p Kil~🏺 | Şekil verilen toprak
p Ahşap~🪵 | Tahta malzeme
p Kaide~⬛ | Heykelin oturduğu taban
#GS.4.7.1 k Etnografik çeşitlilik müze ve görsellerle incelenmelidir; oyun yöresel el sanatlarını tanımayı destekler.
q Etnografya neyi inceler? | 🧶 | Halkların kültürünü, giysilerini ve el sanatlarını | Yıldızları | Dinozorları
q Kütahya hangi el sanatıyla tanınır? | 🏺 | Çini | Oltu taşı | İpek böceği
q Erzurum hangi taşla yapılan takılarla tanınır? | 💍 | Oltu taşı | Mermer | Granit
q Bursa geçmişte hangi ürünle ünlüydü? | 🧵 | İpek | Bakır | Fındık
q Avanos (Kapadokya) hangi el sanatıyla ünlüdür? | 🏺 | Çömlekçilik | Halıcılık | Balıkçılık
q Anadolu'da yöresel giysilerin farklı olması neyi gösterir? | 👘 | Kültürel çeşitliliği | Herkesin aynı olduğunu | Hiçbir şeyi
p Kütahya~🏺 | Çini
p Erzurum~💍 | Oltu taşı
p Bursa~🧵 | İpek
p Avanos~🏺 | Çömlek
p Uşak~🧶 | Halı
p Etnografya~👘 | Halk kültürü
`);

  const IM = `q İstiklâl Marşı'nın şairi kimdir? | ✍️ | Mehmet Akif Ersoy | Yunus Emre | Âşık Veysel
q İstiklâl Marşı'nın bestecisi kimdir? | 🎼 | Osman Zeki Üngör | Itri | Mehmet Akif Ersoy
q İstiklâl Marşı hangi yıl kabul edilmiştir? | 📅 | 1921 | 1923 | 1938
q İstiklâl Marşı'nı söylerken nasıl dururuz? | 🧍 | Hazır ol durumunda, saygıyla | Oturarak | Konuşarak
q İstiklâl Marşı kaç kıtadır? | 🔢 | 10 | 2 | 5
q Törenlerde İstiklâl Marşı'nın kaç kıtası okunur? | 🎶 | İlk 2 kıtası | Tamamı | Hiçbiri
q "İstiklâl" sözcüğünün anlamı nedir? | 🇹🇷 | Bağımsızlık | Bayrak | Şarkı
p Mehmet Akif Ersoy~✍️ | Şair
p Osman Zeki Üngör~🎼 | Besteci
p 1921~📅 | Kabul yılı
p 10 kıta~🔢 | Marşın uzunluğu
p İstiklâl~🇹🇷 | Bağımsızlık
p Hazır ol~🧍 | Saygı duruşu`;
  const SES = (baslik, c0, c1, items, qs) => `${qs}
g ${baslik} | ${c0} | ${c1} | ${items}`;
  BANK.dsl(`
#MÜZ.1.1.1 u
${IM}
#MÜZ.2.2.1 u
${IM}
#MÜZ.3.2.1 u
${IM}
#MÜZ.4.2.1 u
${IM}
#MÜZ.2.1.1 u
q İstiklâl Marşı'nda geçen "sancak" sözcüğünün anlamı nedir? | 🇹🇷 | Bayrak | Ev | Yol
q "Şafak" ne demektir? | 🌅 | Sabahın ilk aydınlığı | Gece yarısı | Öğle vakti
q "Hilal" ne demektir? | 🌙 | Yeni ay, ince ay | Güneş | Yıldız
q "Çehre" ne demektir? | 🙂 | Yüz | El | Ayak
q "Ocak" sözcüğü marşta hangi anlamda kullanılmıştır? | 🏠 | Yurt, ev | Ayın adı | Yemek pişirilen yer
q İstiklâl Marşı'nın ilk sözcüğü hangisidir? | 🎶 | Korkma | Sancak | Hilal
q "Korkma, sönmez bu şafaklarda yüzen al sancak" dizesinde "al" ne demektir? | 🟥 | Kırmızı | Almak | Beyaz
p Sancak~🇹🇷 | Bayrak
p Şafak~🌅 | Sabahın ilk aydınlığı
p Hilal~🌙 | İnce ay
p Çehre~🙂 | Yüz
p Al~🟥 | Kırmızı
p Ocak~🏠 | Yurt
#MÜZ.3.1.1 k Marşı söylemek sınıfta yapılmalı; oyun marşın ögelerini ve sözlerinin anlamını destekler.
${IM}
#MÜZ.4.1.1 k Marşı ritmine uygun söylemek sınıfta yapılmalı; oyun marşın ögelerini destekler.
${IM}
#MÜZ.1.1.2 u
q Hangisinin sesi daha yüksektir? | 🔊 | Davul~🥁 | Fısıltı~🤫 | Yaprak hışırtısı~🍃
q Hangisi doğadan gelen bir sestir? | 🌳 | Kuş cıvıltısı~🐦 | Araba kornası~🚗 | Zil~🔔
q Hangisi bir nesnenin sesidir? | 🔔 | Kapı zili | Kuş cıvıltısı | Rüzgâr
q Hangisinin sesi daha incedir? | 🎵 | Kuş~🐦 | Ayı~🐻 | Davul~🥁
q Hangisinin sesi daha kalındır? | 🎵 | Aslan kükremesi~🦁 | Kuş cıvıltısı~🐦 | Fare cikciki~🐭
q Yağmurun sesini neye benzetebiliriz? | 🌧️ | Tıpırtı | Kükreme | Havlama
p Kedi~🐱 | Miyav
p Köpek~🐶 | Hav hav
p İnek~🐄 | Möö
p Saat~⏰ | Tik tak
p Yağmur~🌧️ | Tıp tıp
p Zil~🔔 | Çın çın
g Doğadan mı, nesneden mi? | Doğadan gelen ses~🌳 | Nesneden gelen ses~🔔 | 0:Kuş cıvıltısı~🐦 | 0:Rüzgâr uğultusu~🌬️ | 0:Yağmur~🌧️ | 0:Dalga~🌊 | 1:Kapı zili~🔔 | 1:Saat tıkırtısı~⏰ | 1:Araba kornası~🚗 | 1:Davul~🥁
#MÜZ.2.1.2 u
q Hangisinin sesi daha incedir? | 🎵 | Kuş~🐦 | Ayı~🐻 | Aslan~🦁
q Hangisinin sesi daha kalındır? | 🎵 | Kurbağa vraklaması~🐸 | Civciv~🐥 | Kuş~🐦
q Hangisi ince seslidir? | 🎶 | Düdük~📯 | Davul~🥁 | Gök gürültüsü~⛈️
q Hangisi kalın seslidir? | 🎶 | Gök gürültüsü~⛈️ | Kuş~🐦 | Çaydanlık düdüğü~🫖
q Bebeğin sesi ile dedenin sesi karşılaştırılırsa hangisi daha incedir? | 👶 | Bebeğin sesi | Dedenin sesi | İkisi aynı
q Sesleri incelik ve kalınlık bakımından karşılaştırmak için ne yaparız? | 👂 | Dikkatle dinleriz | Kulağımızı kapatırız | Bağırırız
g İnce mi, kalın mı? | İnce ses~🐦 | Kalın ses~🐻 | 0:Kuş~🐦 | 0:Civciv~🐥 | 0:Düdük~📯 | 0:Fare~🐭 | 1:Ayı~🐻 | 1:Davul~🥁 | 1:Aslan~🦁 | 1:Gemi düdüğü~🚢
#MÜZ.3.1.2 u
q Hangisinin sesi daha uzun sürer? | ⏱️ | Ambulans sireni~🚑 | El çırpma~👏 | Kapıya bir kez vurma~🚪
q Hangisinin sesi daha kısa sürer? | ⏱️ | Parmak şıklatma~🫰 | Rüzgâr uğultusu~🌬️ | Gemi düdüğü~🚢
q Sesin ne kadar devam ettiğine ne denir? | 🎼 | Sesin süresi | Sesin rengi | Sesin şekli
q Hangisi kısa bir sestir? | 👏 | Bir kez el çırpmak | Uzun bir ıslık | Siren
q Hangisi uzun bir sestir? | 🌬️ | Rüzgârın uğultusu | Bir kez kapı çalmak | Parmak şıklatmak
q Uzun ve kısa sesleri ayırt etmek için ne yaparız? | 👂 | Dikkatle dinleriz | Konuşuruz | Sesimizi kapatırız
g Kısa mı, uzun mu? | Kısa ses~👏 | Uzun ses~🌬️ | 0:El çırpma | 0:Kapıyı bir kez çalmak | 0:Parmak şıklatma | 0:Bir zil tıkı | 1:Siren | 1:Rüzgâr uğultusu | 1:Gemi düdüğü | 1:Uzun ıslık
#MÜZ.4.1.2 u
q Hangisinin sesi daha gürdür? | 🔊 | Davul~🥁 | Fısıltı~🤫 | Kalem tıkırtısı~✏️
q Hangisinin sesi daha hafiftir? | 🔉 | Fısıltı~🤫 | Gök gürültüsü~⛈️ | Siren~🚑
q Sesin gür ya da hafif olmasına ne denir? | 🎚️ | Gürlük | Süre | Renk
q Kütüphanede nasıl bir ses düzeyi uygundur? | 📚 | Hafif (alçak) | Gür (yüksek) | Bağırarak
q Bahçede arkadaşına uzaktan seslenirken sesin nasıl olur? | 📣 | Daha gür | Daha hafif | Hiç ses çıkarmaz
q Çok gür seslerden kulağımızı nasıl koruruz? | 🎧 | Uzaklaşır ya da kulaklarımızı kapatırız | Daha yaklaşırız | Sesi açarız
g Gür mü, hafif mi? | Gür ses~🔊 | Hafif ses~🔉 | 0:Davul | 0:Gök gürültüsü | 0:Siren | 0:Konser hoparlörü | 1:Fısıltı | 1:Yaprak hışırtısı | 1:Kalem tıkırtısı | 1:Kedi mırlaması
#MÜZ.1.1.3 k Müziksel dinleme sınıfta eserlerle yapılmalı; oyun dinleme kurallarını destekler.
q Müzik dinlerken nasıl davranırız? | 🎧 | Sessizce ve dikkatle dinleriz | Konuşuruz | Bağırırız
q Bir eseri dinlerken neye dikkat edebiliriz? | 👂 | Çalgılara ve ezgiye | Hiçbir şeye | Sadece kendi sesimize
q Dinlediğimiz müziğin hızlı ya da yavaş olduğunu nasıl anlarız? | 🎵 | Temposuna dikkat ederek | Rengine bakarak | Tadına bakarak
q Konserde eser bitince ne yaparız? | 👏 | Alkışlarız | Ayağa kalkıp gideriz | Islık çalarız
q Neşeli bir şarkı bize nasıl bir duygu verir? | 😊 | Mutluluk | Korku | Öfke
q Ninni nasıl bir müziktir? | 😴 | Yavaş ve sakin | Hızlı ve gürültülü | Marş gibi
p Ninni~😴 | Sakin
p Marş~🎺 | Coşkulu
p Alkış~👏 | Eser bitince
p Tempo~🎵 | Hız
p Dinlemek~👂 | Dikkat
p Konser~🎻 | Müzik dinletisi
#MÜZ.1.2.1 u
q Şarkı söylerken nasıl dururuz? | 🧍 | Dik ve rahat | Kambur | Yatarak
q Şarkı söylemeden önce ne yaparız? | 🌬️ | Derin nefes alırız | Bağırırız | Koşarız
q Toplu şarkı söylerken ne yaparız? | 👥 | Arkadaşlarımızla aynı anda ve uyumlu söyleriz | Herkesten yüksek bağırırız | Ayrı şarkı söyleriz
q Müzik dinlerken ne yapmayız? | 🤫 | Konuşup başkalarını rahatsız etmeyiz | Dikkatle dinleriz | Eserin bitmesini bekleriz
q Sesimizi korumak için ne yaparız? | 💧 | Bağırmayız, su içeriz | Sürekli bağırırız | Soğuk havada çok konuşuruz
q Öğretmenimiz el işaretiyle durmamızı gösterirse ne yaparız? | ✋ | Söylemeyi bırakırız | Devam ederiz | Daha yüksek söyleriz
p Dik duruş~🧍 | Şarkı söylerken
p Derin nefes~🌬️ | Söylemeden önce
p Uyum~👥 | Toplu söylemek
p Sessizlik~🤫 | Dinlerken
p Su içmek~💧 | Sesi korumak
p Alkış~👏 | Eser bitince
#MÜZ.1.2.2 u
q Hangisi ritim veren vurmalı bir çalgıdır? | 🥁 | Davul | Keman | Flüt
q Tef nasıl çalınır? | 🪘 | Elle vurularak ve sallanarak | Üflenerek | Yay ile
q Hangisi vurmalı çalgı değildir? | 🎻 | Keman | Darbuka | Tef
q Marakas nasıl ses çıkarır? | 🪇 | Sallanınca içindeki taneler ses çıkarır | Üflenince | Telleri çekilince
q Davul nasıl çalınır? | 🥁 | Tokmakla vurularak | Üflenerek | Yay ile
q Zil (zilli maşa) nasıl ses çıkarır? | 🔔 | İki parça birbirine vurunca | Üflenince | Hiç ses çıkarmaz
p Davul~🥁 | Tokmakla vurulur
p Tef~🪘 | Elle vurulur
p Marakas~🪇 | Sallanır
p Darbuka~🪘 | Parmaklarla vurulur
p Üçgen~🔺 | Metal çubukla vurulur
p Kastanyet~👏 | Avuçta tıkırdatılır
g Vurmalı mı? | Vurmalı çalgı~🥁 | Vurmalı değil~🎻 | 0:Davul | 0:Tef | 0:Darbuka | 0:Marakas | 1:Keman | 1:Flüt | 1:Bağlama | 1:Ney
#MÜZ.2.2.2 u
q Hangisi ezgi veren vurmalı bir çalgıdır? | 🎶 | Ksilofon | Davul | Tef
q Ksilofon nasıl çalınır? | 🎵 | Tokmakla tahta çubuklara vurularak | Üflenerek | Yay ile
q Metalofonun çubukları neden yapılmıştır? | 🔩 | Metal | Plastik | Kumaş
q Ezgi veren çalgıların özelliği nedir? | 🎼 | Farklı yükseklikte sesler çıkarır | Tek bir ses çıkarır | Ses çıkarmaz
q Ksilofonda kısa çubuk nasıl ses çıkarır? | 🎵 | İnce ses | Kalın ses | Hiç ses
q Hangisi yalnızca ritim verir, ezgi vermez? | 🥁 | Davul | Ksilofon | Metalofon
p Ksilofon~🎶 | Tahta çubuklar
p Metalofon~🔩 | Metal çubuklar
p Kısa çubuk~🎵 | İnce ses
p Uzun çubuk~🎵 | Kalın ses
p Tokmak~🔨 | Vurmak için
p Davul~🥁 | Sadece ritim
g Ezgi verir mi? | Ezgi veren~🎶 | Ritim veren~🥁 | 0:Ksilofon | 0:Metalofon | 0:Çan seti | 0:Vibrafon | 1:Davul | 1:Tef | 1:Darbuka | 1:Marakas
#MÜZ.3.2.2 u
q Hangisi telli bir çalgıdır? | 🎸 | Bağlama | Davul | Flüt
q Telli çalgılar nasıl ses çıkarır? | 🪕 | Telleri titreşince | Üflenince | Sallanınca
q Hangisi Türk müziğinde kullanılan telli bir çalgıdır? | 🎶 | Ud | Trompet | Davul
q Kanun nasıl çalınır? | 🎵 | Telleri parmaklara takılan mızraplarla çekilerek | Üflenerek | Tokmakla
q Gitar hangi çalgı grubundadır? | 🎸 | Telli çalgılar | Vurmalı çalgılar | Üflemeli çalgılar
q Kalın teller nasıl ses çıkarır? | 🎵 | Kalın ses | İnce ses | Ses çıkarmaz
p Bağlama~🪕 | Halk müziği çalgısı
p Ud~🎶 | Armut biçimli gövde
p Kanun~🎵 | Mızrapla çalınır
p Gitar~🎸 | Altı telli
p Arp~🎼 | Büyük çerçeveli telli çalgı
p Tel~〰️ | Titreşerek ses çıkarır
g Telli mi? | Telli çalgı~🪕 | Telli değil~🥁 | 0:Bağlama | 0:Ud | 0:Kanun | 0:Gitar | 1:Davul | 1:Flüt | 1:Ney | 1:Tef
#MÜZ.4.2.2 u
q Hangisi yaylı bir çalgıdır? | 🎻 | Keman | Bağlama | Davul
q Yaylı çalgılar nasıl çalınır? | 🎻 | Teller yay ile sürtülerek | Üflenerek | Tokmakla
q En büyük yaylı çalgı hangisidir? | 🎻 | Kontrbas | Keman | Viyola
q Türk müziğinde kullanılan yaylı çalgı hangisidir? | 🎶 | Kemençe | Darbuka | Zurna
q Viyolonsel (çello) nasıl tutulur? | 🎻 | Yere dayanarak, oturarak | Omuzda | Ağızda
q Yaylı çalgıların büyüğü genellikle nasıl ses çıkarır? | 🎵 | Daha kalın | Daha ince | Hiç ses çıkarmaz
p Keman~🎻 | Omuzda çalınır
p Viyolonsel~🎻 | Oturarak çalınır
p Kontrbas~🎻 | En büyük yaylı
p Kemençe~🎶 | Türk müziği yaylısı
p Yay~〰️ | Telleri sürter
p Viyola~🎻 | Kemandan biraz büyük
s Yaylı çalgıları küçükten büyüğe sırala. | Keman~🎻 | Viyola~🎻 | Viyolonsel~🎻 | Kontrbas~🎻
`);

  BANK.dsl(`
#BEO.1.1.2 k Güvenli ortam bahçe ve salonda uygulanarak oluşturulur; oyun güvenlik kurallarını tanımayı destekler.
q Oyuna başlamadan önce ne yaparız? | 🔍 | Oyun alanında tehlikeli bir şey var mı bakarız | Hemen koşarız | Ayakkabımızı çıkarırız
q Oyun oynarken arkadaşlarımızla nasıl hareket ederiz? | 🏃 | Çarpışmamak için dikkat ederek | İterek | Gözümüzü kapatarak
q Spor yaparken nasıl giyiniriz? | 👟 | Rahat giysi ve spor ayakkabıyla | Terlikle | Uzun etekle
q Bir arkadaşımız düşerse ne yaparız? | 🩹 | Öğretmenimize haber veririz | Güleriz | Oyuna devam ederiz
q Spor salonunda hangi davranış tehlikelidir? | ⚠️ | Islak zeminde koşmak | Sırayla oynamak | Isınmak
q Spordan önce ne yaparız? | 🤸 | Isınma hareketleri | Uzanıp uyuruz | Bol yemek yeriz
p Isınma~🤸 | Spordan önce
p Spor ayakkabısı~👟 | Kaymayı önler
p Su~💧 | Bol içilir
p Öğretmene haber~🧑‍🏫 | Kaza olunca
p Mesafe~↔️ | Çarpışmayı önler
p Temiz alan~🧹 | Güvenli oyun
#BEO.1.1.3 k Hareketler uygulanarak öğrenilir; oyun temel hareket becerilerini adlandırmayı destekler.
q Yürümek, koşmak ve sıçramak hangi tür hareketlerdir? | 🏃 | Yer değiştirme hareketleri | Nesne kontrolü | Dengeleme
q Topu atmak ve tutmak hangi tür hareketlerdir? | ⚽ | Nesne kontrolü hareketleri | Yer değiştirme | Dengeleme
q Tek ayak üstünde durmak hangi tür harekettir? | 🦩 | Dengeleme hareketi | Nesne kontrolü | Yer değiştirme
q Hangisi bir nesne kontrolü hareketidir? | 🏀 | Topu sektirmek | Koşmak | Tek ayak durmak
q Hangisi bir yer değiştirme hareketidir? | 🐸 | Sıçramak | Topu atmak | Eğilmek
q Hangisi bir dengeleme hareketidir? | 🧘 | Dönmek ve eğilmek | Topa vurmak | Koşmak
g Yer değiştirme mi, nesne kontrolü mü? | Yer değiştirme~🏃 | Nesne kontrolü~⚽ | 0:Yürümek | 0:Koşmak | 0:Sıçramak | 0:Kaymak | 1:Topu atmak | 1:Topu tutmak | 1:Topa vurmak | 1:Topu sektirmek
#BEO.1.2.2 k Oyun kuralları oynanarak uygulanır; oyun kuralların önemini tanımayı destekler.
q Oyunlarda kurallar neden vardır? | 📜 | Oyun adil ve güvenli olsun diye | Oyun sıkıcı olsun diye | Gerek yoktur
q Saklambaçta ebe ne yapar? | 🙈 | Gözlerini kapatıp sayar | Saklanır | Topu atar
q Kurala uymayan oyuncu ne yapmalıdır? | 🔁 | Hatasını kabul edip kurala uymalıdır | Oyunu bozmalıdır | Arkadaşını suçlamalıdır
q Sıra beklemek hangi kuraldır? | 🧍 | Oyunlarda sıra kuralı | Hız kuralı | Renk kuralı
q Oyuna başlamadan önce ne yaparız? | 🗣️ | Kuralları öğreniriz | Hemen bağırırız | Takımı bozarız
q Oyunu kaybedince ne yaparız? | 🤝 | Rakibimizi tebrik ederiz | Küseriz | Ağlarız
p Kural~📜 | Adil oyun
p Ebe~🙈 | Arayan oyuncu
p Sıra~🧍 | Beklemek
p Hakem~🏁 | Kuralları uygular
p Tebrik~🤝 | Saygı
p Başlama işareti~🏳️ | Oyun başlar
#BEO.1.2.4 k Adil oyun davranışı oyun sırasında gelişir; oyun adil davranışları ayırt etmeyi destekler.
q Adil oyun ne demektir? | 🤝 | Kurallara uyarak ve rakibe saygı göstererek oynamak | Her ne olursa kazanmak | Hile yapmak
q Arkadaşın düşünce ne yaparsın? | 🩹 | Oyunu durdurup yardım ederim | Topu kaparım | Gülerim
q Hile yapmak nasıl bir davranıştır? | 🚫 | Adil olmayan | Doğru | Akıllıca
q Maç bitince rakiplerimize ne yaparız? | 🤝 | El sıkışırız | Bağırırız | Arkamızı döneriz
q Kazanınca nasıl davranırız? | 🙂 | Kibirlenmeden sevinçle | Rakibimizle alay ederek | Kavga ederek
q Takımda herkese oynama fırsatı vermek nedir? | ⚽ | Adil oyun | Hile | Kaba davranış
g Adil mi? | Adil davranış~🤝 | Adil olmayan~🚫 | 0:El sıkışmak | 0:Kurala uymak | 0:Düşene yardım etmek | 0:Herkese pas vermek | 1:Hile yapmak | 1:Rakiple alay etmek | 1:Kuralları çiğnemek | 1:Topu kapıp kaçmak
#BEO.1.4.1 u
q Düzenli spor yapmak bize ne kazandırır? | 💪 | Sağlıklı ve güçlü bir beden | Hastalık | Yorgunluk
q Hangisi bir fiziksel aktivitedir? | 🚴 | Bisiklete binmek | Uzun süre televizyon izlemek | Uyumak
q Çocuklar her gün yaklaşık ne kadar hareket etmelidir? | ⏰ | Yaklaşık 1 saat | 1 dakika | Hiç
q Hareketsiz kalmak bize nasıl etki eder? | 🛋️ | Sağlığımızı olumsuz etkiler | Bizi güçlendirir | Hiç etkilemez
q Spordan sonra ne yaparız? | 💧 | Su içip dinleniriz | Hemen yatarız | Bol tatlı yeriz
q Hangisi sağlıklı bir alışkanlıktır? | 🏃 | Her gün açık havada oynamak | Bütün gün oturmak | Gece geç uyumak
p Bisiklet~🚴 | Fiziksel aktivite
p İp atlama~🪢 | Fiziksel aktivite
p Su~💧 | Spordan sonra
p Isınma~🤸 | Spordan önce
p Uyku~😴 | Dinlenme
p Güçlü kas~💪 | Düzenli spor
g Aktif mi, hareketsiz mi? | Aktif~🏃 | Hareketsiz~🛋️ | 0:Bisiklete binmek | 0:Yüzmek | 0:Top oynamak | 0:İp atlamak | 1:Saatlerce oyun konsolu | 1:Uzun süre televizyon | 1:Bütün gün oturmak | 1:Gece geç yatıp yatakta kalmak
#BEO.2.4.1 u
q Koştuktan sonra kalbimiz nasıl atar? | ❤️ | Daha hızlı | Daha yavaş | Durur
q Fiziksel aktivite sırasında nefesimiz nasıl olur? | 🌬️ | Hızlanır | Yavaşlar | Durur
q Uzun süre koşunca vücudumuzda ne olur? | 💦 | Terleriz | Üşürüz | Uykumuz gelir
q Spordan sonra yüzümüz neden kızarır? | 😊 | Kan dolaşımımız hızlandığı için | Utandığımız için | Soğuk olduğu için
q Dinlenince kalp atışımız ne olur? | 💓 | Yavaşlar, normale döner | Daha da hızlanır | Durur
q Terlediğimizde ne yapmalıyız? | 💧 | Su içmeliyiz | Su içmemeliyiz | Kalın giyinmeliyiz
p Kalp~❤️ | Hızlı atar
p Nefes~🌬️ | Hızlanır
p Ter~💦 | Vücudu serinletir
p Su~💧 | Kaybedileni tamamlar
p Dinlenme~😌 | Kalp yavaşlar
p Yüz kızarması~😊 | Kan dolaşımı hızlanır
#BEO.2.4.2 k Katılım günlük yaşamda gözlenir; oyun fiziksel aktivite türlerini ve önemini tanımayı destekler.
q Ailecek yapılabilecek fiziksel aktivite hangisidir? | 👨‍👩‍👧 | Yürüyüşe çıkmak | Televizyon izlemek | Uyumak
q Okulda fiziksel aktiviteye nasıl katılırız? | 🏫 | Teneffüste ve beden eğitimi dersinde hareket ederek | Sınıfta oturarak | Hiç katılmayız
q Hangisi bir fiziksel aktivitedir? | 🏊 | Yüzmek | Ekran başında oturmak | Uyumak
q Fiziksel aktiviteye düzenli katılmak neden önemlidir? | 💪 | Sağlığımızı korur | Gereksizdir | Bizi yorar sadece
q Arkadaşlarımızla oynanan hareketli oyun hangisidir? | 🙈 | Saklambaç | Satranç | Bulmaca
q Yakın çevremizde hareket için hangi yerleri kullanabiliriz? | 🌳 | Park ve okul bahçesi | Sadece odamız | Asansör
#BEO.2.4.3 k Hedefler öğrencinin kendisiyle birlikte belirlenir; oyun hedef belirleme adımlarını destekler.
q Fiziksel aktivite hedefi nasıl olmalıdır? | 🎯 | Ulaşılabilir ve ölçülebilir | Hiç ulaşılamaz | Belirsiz
q "Her gün 20 dakika ip atlayacağım." nasıl bir ifadedir? | 🪢 | Bir hedef | Bir şarkı | Bir kural değil
q Hedefimize ulaşıp ulaşmadığımızı nasıl anlarız? | 📒 | Yaptıklarımızı kaydederek | Unutarak | Tahmin ederek
q Hedefe ulaşamayınca ne yaparız? | 🔁 | Hedefi gözden geçirip yeniden deneriz | Vazgeçeriz | Kızarız
q Hangisi kısa vadeli bir hedeftir? | 📅 | Bu hafta 3 gün yürüyüş yapmak | 10 yıl sonra şampiyon olmak | Hiçbir şey
q Hedef belirlerken kimden yardım alabiliriz? | 🧑‍🏫 | Öğretmenimiz ve ailemizden | Kimseden | Yabancılardan
s Hedef belirleme adımlarını sırala. | Ne yapmak istediğimi seçerim~🔍 | Ölçülebilir bir hedef yazarım~📝 | Uygularım~🏃 | Sonucu kaydederim~📒
#BEO.2.4.4 u
${`q Düzenli fiziksel aktivite sağlığımıza nasıl etki eder? | 💪 | Kas ve kemiklerimizi güçlendirir | Hasta eder | Etkisi yoktur
q Hareket etmek kalbimize ne kazandırır? | ❤️ | Kalbimizi güçlendirir | Kalbi yorar ve bozar | Hiçbir şey
q Fiziksel aktivite uykumuzu nasıl etkiler? | 😴 | Daha iyi uyumamıza yardım eder | Uykusuz bırakır | Etkilemez
q Hangisi sağlıklı yaşam için gereklidir? | 🏃 | Hareket, dengeli beslenme ve uyku | Sadece tatlı yemek | Sadece uyumak
q Fiziksel aktivite ruh hâlimizi nasıl etkiler? | 😊 | Mutlu ve enerjik hissettirir | Üzgün hissettirir | Hiç etkilemez
q Hareketsizlik hangi soruna yol açabilir? | 🛋️ | Aşırı kilo ve halsizlik | Güçlü kaslar | Daha çok enerji
p Kas~💪 | Güçlenir
p Kalp~❤️ | Sağlıklı çalışır
p Uyku~😴 | Kaliteli olur
p Mutluluk~😊 | Hareketle artar
p Kemik~🦴 | Sağlamlaşır
p Hareketsizlik~🛋️ | Halsizlik`}
#BEO.2.4.5 k Güvenli ortam uygulama sırasında oluşturulur; oyun güvenlik kurallarını tanımayı destekler.
q Oyun alanında cam kırığı görürsek ne yaparız? | ⚠️ | Dokunmadan öğretmene haber veririz | Elimizle toplarız | Üstünden atlarız
q Sıcak havada spor yaparken ne yaparız? | ☀️ | Gölgede dinlenir, su içeriz | Hiç su içmeyiz | Güneşte uzun kalırız
q Top oynarken nereden uzak dururuz? | 🚗 | Trafikten ve yoldan | Bahçeden | Spor salonundan
q Spor araçlarını kullandıktan sonra ne yaparız? | 🧺 | Yerine kaldırırız | Ortalıkta bırakırız | Saklarız
q Ayakkabı bağcığımız çözülürse ne yaparız? | 👟 | Durup bağlarız | Koşmaya devam ederiz | Çıkarıp atarız
q Kalabalık oyunda nasıl hareket ederiz? | 👥 | Çevremize dikkat ederek | Gözümüzü kapatarak | İterek
#BEO.2.2.2 k Oyun kuralları oynanarak uygulanır; oyun kuralların önemini tanımayı destekler.
q Oyun kurallarını kim belirler? | 📜 | Oyunu oynayanlar ve öğretmen birlikte | Sadece en güçlü oyuncu | Hiç kimse
q Kuralları bilmeden oynarsak ne olur? | 🌀 | Oyun karışır ve anlaşmazlık çıkar | Oyun daha iyi olur | Hiçbir şey olmaz
q Yakar topta topla vurulan oyuncu ne yapar? | 🏐 | Oyun dışında bekler | Oynamaya devam eder | Topu alıp kaçar
q Kuralı çiğneyen arkadaşımıza ne söyleriz? | 🗣️ | Kuralı nazikçe hatırlatırız | Bağırırız | Onu iteriz
q İp atlarken sırayı kim belirler? | 🪢 | Oyuncular birlikte | Sadece biri | Kimse
q Oyunun sonunda ne yaparız? | 🤝 | Rakibimizi tebrik ederiz | Kavga ederiz | Küseriz
#BEO.3.1.1 k Adil oyun davranışı oyun sırasında gelişir; oyun adil davranışları ayırt etmeyi destekler.
q İş birlikli oyunda en önemli şey nedir? | 🤝 | Birlikte çalışmak ve herkesi katmak | Tek başına kazanmak | Arkadaşları dışlamak
q Takımda top hep aynı kişide kalırsa ne olur? | ⚽ | Diğerleri oyundan zevk almaz | Takım daha iyi oynar | Hiçbir şey olmaz
q Adil oyunda hakemin kararına nasıl davranırız? | 🏁 | Saygı duyarız | İtiraz edip bağırırız | Oyunu bırakırız
q Rakip takımdan biri düşerse ne yaparız? | 🩹 | Yardım ederiz | Görmezden geliriz | Güleriz
q Kazanmak için kural dışı davranmak doğru mu? | 🚫 | Hayır | Evet | Bazen
q İş birlikli oyunda başarı kimindir? | 👥 | Bütün takımın | Sadece kaptanın | Sadece golcünün
#BEO.3.2.2 k Kuralları yeniden belirleme oyun içinde yapılır; oyun kuralların amacını tartışmayı destekler.
q Bir oyunun kuralını değiştirmek isteyince ne yaparız? | 🗣️ | Herkesle konuşup birlikte karar veririz | Gizlice değiştiririz | Tek başımıza karar veririz
q Kurallar neden yeniden düzenlenebilir? | 🔁 | Oyunu daha adil ve eğlenceli yapmak için | Arkadaşları üzmek için | Oyunu bozmak için
q Tekerlekli sandalye kullanan bir arkadaşımız için kuralı nasıl düzenleriz? | ♿ | Onun da katılabileceği biçimde | Onu dışarıda bırakarak | Hiç düzenlemeyiz
q Yeni kuralı uygulamadan önce ne yaparız? | 📝 | Herkesin anladığından emin oluruz | Kimseye söylemeyiz | Hemen başlarız
q Yeni kural işe yaramazsa ne yaparız? | 🔄 | Yeniden konuşup düzenleriz | Kavga ederiz | Oyunu bırakırız
q İyi bir oyun kuralı nasıl olmalıdır? | ⚖️ | Herkes için adil ve anlaşılır | Karışık | Bir kişiyi kayıran
#BEO.3.4.1 u
q Koşu sırasında kalbimiz neden hızlı atar? | ❤️ | Kaslara daha çok kan ve oksijen göndermek için | Uyuduğumuz için | Hiçbir nedeni yoktur
q Fiziksel aktivite sırasında neden terleriz? | 💦 | Vücudumuz serinlemek için | Üşüdüğümüz için | Su içtiğimiz için
q Egzersiz sırasında nefes alışımız neden hızlanır? | 🌬️ | Vücudun daha çok oksijene ihtiyacı olduğu için | Korktuğumuz için | Hiçbir nedeni yoktur
q Uzun bir aktiviteden sonra kaslarımızda ne hissedebiliriz? | 💪 | Yorgunluk | Soğukluk | Hiçbir şey
q Nabzımızı nereden ölçebiliriz? | ⌚ | Bileğimizden ya da boynumuzdan | Saçımızdan | Tırnağımızdan
q Aktiviteden sonra soğuma hareketleri neden yapılır? | 🧘 | Vücudun yavaşça dinlenmesi için | Daha çok yorulmak için | Gereksizdir
p Kalp~❤️ | Daha hızlı atar
p Ter~💦 | Vücudu serinletir
p Nefes~🌬️ | Hızlanır
p Nabız~⌚ | Bilekten ölçülür
p Soğuma~🧘 | Aktivite sonrası
p Kas~💪 | Yorulabilir
#BEO.3.4.2 u
q Uzun süre hareketsiz kalmak hangi soruna yol açabilir? | 🛋️ | Aşırı kilo ve halsizlik | Güçlü kaslar | Daha iyi uyku
q Saatlerce ekran karşısında oturmak vücudumuzu nasıl etkiler? | 📺 | Duruş bozukluğu ve göz yorgunluğu yapar | Güçlendirir | Hiç etkilemez
q Hareketsizliği azaltmak için ne yapabiliriz? | 🚶 | Her gün yürüyüş ve oyun | Daha çok oturmak | Gece geç yatmak
q Hareketsiz kalan kaslara ne olur? | 💪 | Zayıflar | Güçlenir | Büyür
q Hareketsizlik ruh hâlimizi nasıl etkileyebilir? | 😔 | Halsiz ve isteksiz yapabilir | Çok mutlu eder | Hiç etkilemez
q Ders arasında kısa hareket molası vermek ne sağlar? | 🤸 | Dikkatimizi toplar, bizi canlandırır | Yorar | Uykumuzu getirir
g Hareketsizliği azaltır mı? | Azaltır~🏃 | Artırır~🛋️ | 0:Merdiven çıkmak | 0:Okula yürümek | 0:Teneffüste oynamak | 0:Bisiklet sürmek | 1:Saatlerce ekran | 1:Asansörü her zaman kullanmak | 1:Bütün gün uzanmak | 1:Teneffüste sınıfta oturmak
#BEO.3.5.1 u
q Kışın karda hangi aktivite yapılabilir? | ⛷️ | Kayak | Yüzme | Sörf
q Denizde hangi aktivite yapılabilir? | 🏊 | Yüzme | Kayak | Bisiklet
q Parkta hangi aktivite yapılabilir? | 🌳 | Koşu ve bisiklet | Kayak | Dalış
q Dağda hangi aktivite yapılabilir? | ⛰️ | Doğa yürüyüşü | Sörf | Yüzme
q Spor salonunda hangi aktivite yapılır? | 🏀 | Basketbol | Kayak | Kano
q Farklı çevrelerde etkinlik yaparken neye dikkat ederiz? | ⚠️ | Hava durumuna ve güvenlik kurallarına | Hiçbir şeye | Sadece kıyafetin rengine
p Kar~⛷️ | Kayak
p Deniz~🏊 | Yüzme
p Park~🚴 | Bisiklet
p Dağ~🥾 | Doğa yürüyüşü
p Salon~🏀 | Basketbol
p Göl~🛶 | Kano
g Açık alan mı, kapalı alan mı? | Açık alan~🌳 | Kapalı alan~🏟️ | 0:Doğa yürüyüşü | 0:Kayak | 0:Bisiklet | 0:Uçurtma uçurmak | 1:Basketbol salonu | 1:Kapalı havuz | 1:Jimnastik salonu | 1:Masa tenisi salonu
#BEO.3.6.2 u
q Üç olimpiyat altın madalyası kazanan, "Cep Herkülü" olarak bilinen halterci kimdir? | 🏋️ | Naim Süleymanoğlu | Mete Gazoz | Taha Akgül
q Tokyo 2020 Olimpiyatları'nda okçulukta altın madalya kazanan sporcumuz kimdir? | 🏹 | Mete Gazoz | Naim Süleymanoğlu | Rıza Kayaalp
q Tokyo 2020 Olimpiyatları'nda boksta altın madalya kazanan kadın sporcumuz kimdir? | 🥊 | Busenaz Sürmeneli | Nur Tatar | Neslihan Yiğit
q Rio 2016 Olimpiyatları'nda güreşte altın madalya kazanan sporcumuz kimdir? | 🤼 | Taha Akgül | Mete Gazoz | Naim Süleymanoğlu
q "Filenin Sultanları" hangi sporla ilgilidir? | 🏐 | Voleybol | Futbol | Yüzme
q Başarılı sporcuların ortak özelliği nedir? | 🏆 | Düzenli çalışmak ve disiplin | Hiç antrenman yapmamak | Şans
p Naim Süleymanoğlu~🏋️ | Halter
p Mete Gazoz~🏹 | Okçuluk
p Busenaz Sürmeneli~🥊 | Boks
p Taha Akgül~🤼 | Güreş
p Filenin Sultanları~🏐 | Voleybol
p Nur Tatar~🥋 | Tekvando
#BEO.3.6.3 u
q Atatürk'ün çok sevdiği ve iyi yaptığı spor hangisidir? | 🐎 | Binicilik (ata binmek) | Kayak | Okçuluk
q Atatürk denize girmeyi sever miydi? | 🏊 | Evet, yüzmeyi severdi | Hayır, hiç sevmezdi | Hiç denizi görmemişti
q Atatürk'ün izlemekten hoşlandığı geleneksel sporumuz hangisidir? | 🤼 | Güreş | Golf | Beyzbol
q Atatürk'e göre spor neden önemlidir? | 💪 | Sağlıklı ve güçlü bir nesil için | Sadece eğlence için | Önemsizdir
q Atatürk gençlere hangi bayramı armağan etmiştir? | 🏃 | 19 Mayıs Gençlik ve Spor Bayramı | 23 Nisan | 30 Ağustos
q Atatürk'ün sevdiği halk dansı hangisidir? | 💃 | Zeybek | Vals | Tango
p Binicilik~🐎 | Ata binmek
p Yüzme~🏊 | Denizde
p Güreş~🤼 | Geleneksel spor
p 19 Mayıs~🏃 | Gençlik ve Spor Bayramı
p Zeybek~💃 | Halk dansı
p Sağlıklı nesil~💪 | Sporun amacı
#BEO.4.2.2 u
q Atatürk'ün spor hakkındaki ünlü sözü hangisidir? | 💬 | "Ben sporcunun zeki, çevik ve aynı zamanda ahlaklısını severim." | "Spor gereksizdir." | "Sadece kazanmak önemlidir."
q Atatürk 19 Mayıs'ı kimlere armağan etmiştir? | 🏃 | Gençlere | Askerlere | Öğretmenlere
q Atatürk'e göre sporcu nasıl olmalıdır? | 🧠 | Zeki, çevik ve ahlaklı | Kaba ve kibirli | Hileci
q Atatürk sporu neden önemsemiştir? | 💪 | Sağlıklı ve güçlü bir millet için | Sadece eğlence için | Hiçbir nedenle
q 19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı'nda neler yapılır? | 🎉 | Spor gösterileri ve törenler | Sınavlar | Hiçbir şey
q Atatürk'ün spora verdiği önemi en iyi nasıl gösterebiliriz? | 🏅 | Düzenli spor yapıp ahlaklı sporcu olarak | Hiç spor yapmayarak | Hile yaparak
p 19 Mayıs~🏃 | Gençlik ve Spor Bayramı
p Zeki~🧠 | Sporcunun özelliği
p Çevik~🤸 | Sporcunun özelliği
p Ahlaklı~🤝 | Sporcunun özelliği
p Spor~💪 | Sağlıklı millet
p Tören~🎉 | Bayram kutlaması
#BEO.4.4.1 u
q Spordan önce nasıl beslenmeliyiz? | 🍌 | Hafif ve enerji veren besinlerle | Çok ağır yemeklerle | Hiç yemeyerek
q Spor sırasında ve sonrasında neyi ihmal etmemeliyiz? | 💧 | Su içmeyi | Uyumayı | Tatlı yemeyi
q Kaslarımızın onarımı için hangi besinler önemlidir? | 🥚 | Protein içeren besinler (yumurta, et, süt, baklagil) | Sadece şeker | Gazlı içecek
q Enerji veren besin grubu hangisidir? | 🍞 | Karbohidratlar (ekmek, makarna, pirinç) | Su | Mineral
q Bol hareket eden bir çocuk ne yapmalıdır? | 🥗 | Dengeli ve yeterli beslenmeli | Öğün atlamalı | Sadece abur cubur yemeli
q Gazlı ve şekerli içecekler yerine ne içmeliyiz? | 💧 | Su ve ayran | Daha çok gazlı içecek | Hiçbir şey
p Muz~🍌 | Spordan önce enerji
p Su~💧 | Kaybedilen sıvı
p Yumurta~🥚 | Kas onarımı (protein)
p Makarna~🍝 | Enerji (karbohidrat)
p Süt~🥛 | Güçlü kemik
p Meyve~🍎 | Vitamin
g Spordan önce mi, sonra mı? | Spordan önce~🍌 | Spordan sonra~🥛 | 0:Hafif bir muz yemek | 0:Isınma hareketleri | 0:Bir bardak su içmek | 0:Rahat giysiler giymek | 1:Soğuma hareketleri | 1:Kaybedilen suyu tamamlamak | 1:Proteinli bir ara öğün | 1:Dinlenmek
#BEO.4.4.3 k Beslenme programı öğrenciyle birlikte, ailenin katılımıyla hazırlanmalı; oyun dengeli beslenme bilgisini destekler.
q Günün ilk öğünü hangisidir? | 🍳 | Kahvaltı | Öğle yemeği | Akşam yemeği
q Dengeli bir tabakta neler bulunur? | 🥗 | Sebze, meyve, protein ve tahıl | Sadece tatlı | Sadece kızartma
q Ara öğünde hangisini tercih ederiz? | 🍎 | Meyve ya da kuruyemiş | Cips | Gazlı içecek
q Beslenme programı hazırlarken neye dikkat ederiz? | 📋 | Her besin grubuna yer vermeye | Sadece sevdiğimiz yiyeceklere | Öğün atlamaya
q Kahvaltı yapmadan okula gelen bir öğrenci ne yaşayabilir? | 😴 | Dikkat dağınıklığı ve yorgunluk | Daha çok enerji | Hiçbir şey
q Bir günde en az kaç ana öğün yapılmalıdır? | 🍽️ | 3 | 1 | 6
s Öğünleri günün sırasına diz. | Kahvaltı~🍳 | Ara öğün~🍎 | Öğle yemeği~🍲 | Akşam yemeği~🍽️
p Kahvaltı~🍳 | Sabah öğünü
p Ara öğün~🍎 | Meyve ya da süt
p Öğle yemeği~🍲 | Gün ortası
p Akşam yemeği~🍽️ | Ailecek sofra
p Su~💧 | Her öğünde
p Tabak~🥗 | Dengeli dağılım
#BEO.4.5.1 k Güvenli ortam açık alanda uygulanarak oluşturulur; oyun macera etkinliklerinde güvenlik kurallarını destekler.
q Doğa yürüyüşüne çıkmadan önce ne yaparız? | 🥾 | Hava durumunu kontrol eder, uygun giyiniriz | Kimseye haber vermeyiz | Terlik giyeriz
q Açık alanda kaybolursak ne yaparız? | 🧭 | Olduğumuz yerde kalıp yardım isteriz | Rastgele koşarız | Saklanırız
q Doğa yürüyüşünde yanımıza ne alırız? | 🎒 | Su, şapka ve ilk yardım çantası | Cam eşya | Ağır kitaplar
q Macera parkurunda nasıl hareket ederiz? | 🧗 | Eğitmenin kurallarına uyarak | Yarışarak, itişerek | Gözümüzü kapatarak
q Güneşli havada açık alanda ne kullanırız? | 🧢 | Şapka ve güneş kremi | Kalın mont | Hiçbir şey
q Açık alanda ateş yakmak neden tehlikelidir? | 🔥 | Orman yangınına yol açabilir | Hiç tehlikeli değildir | Güzel görünür
#BEO.4.6.2 k Kapsayıcı çözümler oyun içinde birlikte geliştirilir; oyun uyarlanmış etkinlikleri tanımayı destekler.
q Görme engelli arkadaşlarımızla oynayabileceğimiz top hangisidir? | 🔔 | İçinde zil olan sesli top | Çok küçük top | Işıklı top
q Tekerlekli sandalye kullanan arkadaşımız hangi sporu yapabilir? | ♿ | Tekerlekli sandalye basketbolu | Hiçbir sporu | Sadece izler
q Oturarak oynanan voleybola ne denir? | 🏐 | Oturarak voleybol | Plaj voleybolu | Su topu
q Kapsayıcılık ne demektir? | 🤝 | Herkesin katılabileceği düzenlemeler yapmak | Bazılarını dışlamak | Sadece güçlülerin oynaması
q Oyunu herkese uygun hâle getirmek için ne yapabiliriz? | 🔧 | Kuralları ve araçları uyarlarız | Oyunu iptal ederiz | Kimseye sormayız
q Paralimpik Oyunlar nedir? | 🏅 | Engelli sporcuların yarıştığı uluslararası oyunlar | Bir video oyunu | Bir okul gezisi
p Sesli top~🔔 | Görme engelli oyuncular
p Tekerlekli sandalye basketbolu~♿ | Uyarlanmış spor
p Oturarak voleybol~🏐 | Uyarlanmış spor
p Paralimpik~🏅 | Engelli sporcular
p Kapsayıcılık~🤝 | Herkesin katılımı
p Uyarlama~🔧 | Kuralı değiştirmek
`);
})();
