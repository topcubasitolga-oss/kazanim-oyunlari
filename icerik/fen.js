/* Fen Bilimleri 3-4. sınıf. Deney ve gözlem gerektiren çıktılarda oyun bilgi boyutunu destekler. Taslak: uzman onayı bekliyor. */
BANK.dsl(`
#FB.3.1.1 u
q Bilimsel bilgiye ulaşmanın yollarından biri hangisidir? | 🔬 | Gözlem ve deney yapmak | Tahmin edip bırakmak | Söylentiye inanmak
q Merak ettiğimiz bir konuyu araştırırken ilk ne yaparız? | 🤔 | Soru sorarız | Sonucu uydururuz | Vazgeçeriz
q Gözlem yaparken neyi kullanırız? | 👀 | Duyu organlarımızı ve araçları | Sadece hayal gücümüzü | Hiçbir şeyi
q Deney yaparken sonuçları ne yaparız? | 📝 | Kaydederiz | Unuturuz | Değiştiririz
q Güvenilir bilgi kaynağı hangisidir? | 📚 | Bilimsel kitap ve ansiklopedi | Kaynağı belli olmayan mesaj | Söylenti
q Tahmin ile sonuç farklı çıkarsa ne yaparız? | 🔁 | Sonucu kabul eder, yeniden düşünürüz | Sonucu gizleriz | Tahmini doğru sayarız
q Bir bilim insanına soru sormak hangi bilgi yoludur? | 🧑‍🔬 | Uzmana danışmak | Tahmin etmek | Hayal etmek
p Gözlem~👀 | Dikkatle incelemek
p Deney~🧪 | Denemek ve sonucu görmek
p Tahmin~💭 | Sonucu önceden düşünmek
p Kayıt~📝 | Verileri yazmak
p Model~🌍 | Bir şeyin küçük örneği
p Soru~❓ | Araştırmanın başlangıcı
s Bilimsel araştırmanın adımlarını sırala. | Soru sorarım~❓ | Tahmin ederim~💭 | Deney yaparım~🧪 | Sonucu kaydederim~📝 | Sonuç çıkarırım~✅

#FB.3.1.2 u
q Bilim insanlarının ortak özelliği hangisidir? | 🧑‍🔬 | Meraklı ve sabırlı olmak | Hiç soru sormamak | Çabuk vazgeçmek
q Bilim insanı bir deney başarısız olunca ne yapar? | 🔁 | Yeniden dener | Bilimi bırakır | Sonucu saklar
q Bilim insanları neden kayıt tutar? | 📒 | Bulgularını unutmamak ve paylaşmak için | Süs olsun diye | Gerek yoktur
q Bilim insanları birlikte çalışınca ne olur? | 🤝 | Daha hızlı ve güçlü sonuçlara ulaşırlar | Hiçbir şey değişmez | İşler yavaşlar
q Bilim insanının kanıt olmadan sonuç söylememesi hangi özelliğidir? | 🔍 | Kanıta dayalı düşünmek | Acelecilik | Unutkanlık
q Hangisi bir bilim insanının davranışı değildir? | 🚫 | Verileri değiştirmek | Gözlem yapmak | Soru sormak
q Bilim insanları bulgularını nasıl paylaşır? | 📢 | Yazı, sunum ve toplantılarla | Gizli tutarak | Hiç paylaşmayarak
p Merak~🤔 | Soru sormak
p Sabır~⏳ | Tekrar tekrar denemek
p Dürüstlük~🤞 | Verileri değiştirmemek
p İş birliği~🤝 | Birlikte çalışmak
p Dikkat~🔍 | Ayrıntıları görmek
p Paylaşım~📢 | Bulguları anlatmak
g Bilim insanına uygun mu? | Uygun~✅ | Uygun değil~❌ | 0:Merak etmek | 0:Dikkatli gözlem | 0:Sabırla denemek | 0:Dürüst kayıt tutmak | 1:Çabuk vazgeçmek | 1:Sonuçları uydurmak | 1:Soru sormamak | 1:Kanıtsız karar vermek

#FB.3.2.1 u
q Gözle göremediğimiz, mikroskopla görebildiğimiz canlı hangisidir? | 🔬 | Bakteri | Kedi | Papatya
q Şapkalı mantar hangi canlı grubundadır? | 🍄 | Mantarlar | Bitkiler | Hayvanlar
q Ekmek üzerindeki küf hangi canlı grubundadır? | 🍞 | Mantarlar | Hayvanlar | Mikroskobik bitkiler
q Kendi besinini yapan canlılar hangileridir? | 🌿 | Bitkiler | Hayvanlar | Mantarlar
q Yer değiştirebilen canlılar hangi gruptadır? | 🐾 | Hayvanlar | Bitkiler | Mantarlar
q Mikroskop ne işe yarar? | 🔬 | Çok küçük canlıları görmemizi sağlar | Uzaktaki yıldızları gösterir | Sıcaklığı ölçer
q Hangisi bitkidir? | 🌱 | Buğday | Arı | Mantar
p Bakteri~🦠 | Mikroskopla görülür
p Şapkalı mantar~🍄 | Mantarlar
p Elma ağacı~🌳 | Bitkiler
p Kartal~🦅 | Hayvanlar
p Küf~🍞 | Mantarlar
p Mikroskop~🔬 | Küçük canlıları gösterir
g Bitki mi, hayvan mı? | Bitki~🌿 | Hayvan~🐾 | 0:Papatya~🌼 | 0:Çam ağacı~🌲 | 0:Kaktüs~🌵 | 0:Buğday~🌾 | 1:Kurbağa~🐸 | 1:Arı~🐝 | 1:Balık~🐟 | 1:Serçe~🐦
s Canlıları büyüklüğüne göre küçükten büyüğe sırala. | Bakteri~🦠 | Karınca~🐜 | Kedi~🐈 | Fil~🐘

#FB.3.2.2 u
q Görme duyusu hangi organla sağlanır? | 👁️ | Göz | Kulak | Burun
q İşitme duyusu hangi organla sağlanır? | 👂 | Kulak | Dil | Deri
q Tatma duyusu hangi organla sağlanır? | 👅 | Dil | Göz | Burun
q Sıcağı ve soğuğu hangi organımızla hissederiz? | ✋ | Deri | Kulak | Göz
q Yarasalar karanlıkta yönlerini nasıl bulur? | 🦇 | Çıkardıkları seslerin yankısıyla | Gözleriyle | Tatarak
q Köpekler hangi duyusuyla çok iyi iz sürer? | 🐕 | Koklama | Tatma | Görme
q Kediler dar yerleri hangi yardımıyla algılar? | 🐈 | Bıyıkları | Kuyrukları | Pençeleri
p Göz~👁️ | Görme
p Kulak~👂 | İşitme
p Burun~👃 | Koklama
p Dil~👅 | Tatma
p Deri~✋ | Dokunma
p Yarasa~🦇 | Ses yankısı
g Hangi duyu ile algılarız? | Görerek~👁️ | Duyarak~👂 | 0:Gökkuşağı~🌈 | 0:Trafik ışığı~🚦 | 0:Yıldızlar~⭐ | 0:Kitaptaki resim~🖼️ | 1:Kuş cıvıltısı~🐦 | 1:Zil sesi~🔔 | 1:Gök gürültüsü~⛈️ | 1:Şarkı~🎵

#FB.3.2.3 u
q Kelebeğin yaşam döngüsünde yumurtadan ne çıkar? | 🦋 | Tırtıl | Kelebek | İribaş
q Kurbağanın yavrusuna ne denir? | 🐸 | İribaş | Tırtıl | Civciv
q Tırtıl kendini neyin içine kapatır? | 🐛 | Koza (pupa) | Yuva | Kabuk
q Tavuğun yaşam döngüsü neyle başlar? | 🥚 | Yumurta | Civciv | Tüy
q Bitkinin yaşam döngüsü neyle başlar? | 🌰 | Tohum | Çiçek | Meyve
q Bütün canlıların yaşam döngüsünde ortak olan hangisidir? | 🔁 | Doğar, büyür, çoğalır ve ölür | Hiç büyümez | Hep aynı kalır
q İribaş büyüyünce ne olur? | 🐸 | Kurbağa | Balık | Kelebek
p Tırtıl~🐛 | Kelebek
p İribaş~🐸 | Kurbağa
p Civciv~🐥 | Tavuk
p Tohum~🌰 | Bitki
p Bebek~👶 | Yetişkin
p Kuzu~🐑 | Koyun
s Kelebeğin yaşam döngüsünü sırala. | Yumurta~🥚 | Tırtıl~🐛 | Koza~🫘 | Kelebek~🦋
s Kurbağanın yaşam döngüsünü sırala. | Yumurta~🥚 | İribaş~🐟 | Yavru kurbağa~🐸 | Kurbağa~🐸

#FB.3.3.1 u
q Kayaçlar neyden oluşur? | 🪨 | Minerallerden | Plastikten | Sudan
q Demir, bakır ve altın nedir? | ⛏️ | Maden | Bitki | Hayvan
q Elektrik kablolarında çok kullanılan maden hangisidir? | 🔌 | Bakır | Mermer | Tebeşir
q Mermer nerede kullanılır? | 🏛️ | Yapılarda ve heykellerde | Ekmek yapımında | Giysilerde
q Takılarda kullanılan değerli maden hangisidir? | 💍 | Altın | Granit | Kum
q Yemeklerde kullandığımız mineral hangisidir? | 🧂 | Tuz | Demir | Mermer
q Madenler genellikle nereden çıkarılır? | ⛏️ | Yer altındaki kayaçlardan | Ağaçlardan | Denizin yüzeyinden
p Demir~🔩 | Çivi ve araç gereç
p Bakır~🔌 | Elektrik kablosu
p Altın~💍 | Takı
p Mermer~🏛️ | Yapı ve heykel
p Tuz~🧂 | Yemek
p Granit~🪨 | Kayaç
g Maden mi, kayaç mı? | Maden~⛏️ | Kayaç~🪨 | 0:Demir | 0:Bakır | 0:Altın | 0:Gümüş | 1:Mermer | 1:Granit | 1:Kireç taşı | 1:Bazalt

#FB.3.3.2 u
q Fosil nedir? | 🦴 | Eski canlıların taşlaşmış kalıntısı ya da izi | Yeni bir bitki | Bir maden türü
q Fosilleri inceleyen bilim insanına ne denir? | 🧑‍🔬 | Fosil bilimci (paleontolog) | Aşçı | Mimar
q Fosiller bize ne anlatır? | 📜 | Geçmişte yaşamış canlıları | Yarının hava durumunu | Gelecekteki olayları
q Fosil oluşurken canlının üstünü ne örter? | 🏞️ | Çamur ve tortu | Kar | Yaprak
q Fosilleşmede genellikle canlının hangi kısımları korunur? | 🦴 | Kemik ve kabuk gibi sert kısımlar | Sadece tüyler | Hiçbir kısmı
q Fosillerin oluşması ne kadar sürer? | ⏳ | Çok uzun yıllar | Birkaç gün | Bir saat
q Fosil bilimin diğer adı nedir? | 🦕 | Paleontoloji | Astronomi | Meteoroloji
p Fosil~🦴 | Taşlaşmış kalıntı
p Paleontolog~🧑‍🔬 | Fosil bilimci
p Tortu~🏞️ | Canlının üstünü örter
p Sert kısımlar~🐚 | Kabuk ve kemik
p Ayak izi~👣 | İz fosili
p Dinozor~🦕 | Fosillerinden tanırız
s Fosil oluşumunu sırala. | Canlı ölür~🐟 | Üstü çamur ve tortuyla örtülür~🏞️ | Yumuşak kısımlar çürür~⏳ | Sert kısımlar taşlaşır~🦴 | Fosil ortaya çıkar~🔍

#FB.3.4.1 u
q Hangisi katıdır? | 🧊 | Taş | Su | Hava
q Hangisi sıvıdır? | 💧 | Süt | Kalem | Buhar
q Hangisi gazdır? | 🎈 | Balonun içindeki hava | Buz | Zeytinyağı
q Bulunduğu kabın şeklini alan madde hali hangisidir? | 🥛 | Sıvı | Katı | Hiçbiri
q Belirli bir şekli olan madde hali hangisidir? | 🧱 | Katı | Sıvı | Gaz
q Bulunduğu ortama yayılan madde hali hangisidir? | 💨 | Gaz | Katı | Sıvı
q Su buz olunca hangi hâle geçer? | 🧊 | Katı | Gaz | Sıvı
p Buz~🧊 | Katı
p Su~💧 | Sıvı
p Su buharı~♨️ | Gaz
p Kalem~✏️ | Belirli şekil
p Meyve suyu~🧃 | Kabın şeklini alır
p Parfüm kokusu~🌸 | Ortama yayılır
g Katı mı, sıvı mı? | Katı~🧱 | Sıvı~💧 | 0:Taş~🪨 | 0:Kitap~📘 | 0:Buz~🧊 | 0:Kaşık~🥄 | 1:Su~💧 | 1:Süt~🥛 | 1:Zeytinyağı~🫒 | 1:Ayran~🥛

#FB.3.4.2 k Ayırma deneyleri sınıfta yapılmalı; oyun karışıma uygun yöntemi seçmeyi destekler.
q Kum ve çakıl karışımını nasıl ayırırız? | 🪨 | Eleme | Mıknatısla | Yüzdürme
q Demir tozu ve kum karışımını nasıl ayırırız? | 🧲 | Mıknatısla | Eleme | Dinlendirme
q Su ve kum karışımını nasıl ayırırız? | 🫗 | Süzme | Mıknatısla | Eleme
q Makarna ve suyunu nasıl ayırırız? | 🍝 | Süzgeçle süzme | Mıknatısla | Yüzdürme
q Su ve toprak karışımını bekletince toprağın dibe çökmesine ne denir? | ⏳ | Dinlendirme | Eleme | Mıknatısla ayırma
q Su ve tahta talaşı karışımında talaş ne yapar? | 🪵 | Yüzer, üstten alınır | Dibe çöker | Mıknatısa yapışır
q Un ve kepeği ayırmak için ne kullanılır? | 🌾 | Elek | Mıknatıs | Termometre
p Elek~🕳️ | Eleme
p Mıknatıs~🧲 | Demiri çeker
p Süzgeç~🫗 | Süzme
p Bekletmek~⏳ | Dinlendirme
p Yüzen talaş~🪵 | Yüzdürme
p Kum ve çakıl~🪨 | Elemeyle ayrılır
g Hangi yöntemle ayrılır? | Mıknatısla~🧲 | Eleyerek~🕳️ | 0:Demir tozu ve kum | 0:Toplu iğne ve pirinç | 0:Çivi ve talaş | 0:Ataş ve fasulye | 1:Kum ve çakıl | 1:Un ve kepek | 1:Mercimek ve un | 1:Toprak ve taş

#FB.3.4.3 u
q Kâğıt atıklar hangi kutuya atılır? | 📄 | Kâğıt kutusuna | Cam kutusuna | Organik atığa
q Atık pil nereye atılır? | 🔋 | Atık pil kutusuna | Çöp kutusuna | Toprağa
q Kullanılmış yemeklik yağ ne yapılmalıdır? | 🫒 | Şişede biriktirilip toplama noktasına verilmelidir | Lavaboya dökülmelidir | Toprağa dökülmelidir
q Bozuk telefon ve kablolar hangi atıktır? | 📱 | Elektronik atık | Organik atık | Kâğıt atık
q Sebze kabukları hangi atıktır? | 🥕 | Organik atık | Cam atık | Metal atık
q Atıkları ayrıştırmak neden önemlidir? | ♻️ | Geri dönüşüm kolaylaşır, doğa korunur | Daha çok çöp olur | Önemsizdir
q Ayrıştırma sırasında karşılaşılan bir problem hangisidir? | 🧩 | Atığın kirli olması | Kutuların renkli olması | Atıkların hafif olması
p Kâğıt~📄 | Mavi kutu
p Plastik~🧴 | Sarı kutu
p Cam~🍾 | Yeşil kutu
p Metal~🥫 | Gri kutu
p Pil~🔋 | Atık pil kutusu
p Kabuk~🍌 | Organik atık
g Geri dönüşebilir mi, organik mi? | Geri dönüşebilir~♻️ | Organik~🍂 | 0:Gazete~📰 | 0:Cam şişe~🍾 | 0:Plastik şişe~🧴 | 0:Konserve kutusu~🥫 | 1:Elma kabuğu~🍎 | 1:Yumurta kabuğu~🥚 | 1:Çay posası~🍵 | 1:Kuru yaprak~🍂

#FB.3.5.1 u
q Dönme dolap nasıl bir hareket yapar? | 🎡 | Dönme | Sallanma | Hiç hareket etmez
q Salıncak nasıl bir hareket yapar? | 🛝 | Sallanma | Dönme | Yön değiştirmeden düz gitme
q Duraktan kalkan otobüs nasıl hareket eder? | 🚌 | Hızlanır | Yavaşlar | Durur
q Kırmızı ışığa yaklaşan araba nasıl hareket eder? | 🚗 | Yavaşlar | Hızlanır | Döner
q Virajı dönen araç ne yapar? | 🛣️ | Yön değiştirir | Sallanır | Durur
q Rüzgârgülü rüzgârda nasıl hareket eder? | 🌬️ | Döner | Sallanır | Yavaşlar
q Yerde yuvarlanan bir topun hareketi nasıl değişebilir? | ⚽ | Yavaşlayıp durabilir | Hep aynı kalır | Kendiliğinden hızlanır
p Dönme dolap~🎡 | Dönme
p Salıncak~🛝 | Sallanma
p Kalkan uçak~✈️ | Hızlanma
p Durağa yanaşan otobüs~🚌 | Yavaşlama
p Virajdaki bisiklet~🚲 | Yön değiştirme
p Duvar saatinin sarkacı~🕰️ | Sallanma
g Dönme mi, sallanma mı? | Dönme~🔄 | Sallanma~↔️ | 0:Dönme dolap~🎡 | 0:Pervane~🌀 | 0:Topaç~🪀 | 0:Rüzgârgülü~🌬️ | 1:Salıncak~🛝 | 1:Sarkaç~🕰️ | 1:Hamak~🏝️ | 1:Beşik~🛏️

#FB.3.5.2 u
q Kuvvet nedir? | 💪 | İtme ya da çekme | Bir renk | Bir ses
q Kapıyı açmak için ne yaparız? | 🚪 | İter ya da çekeriz | Bakarız | Dinleriz
q Hamuru sıkınca ne değişir? | 🫓 | Şekli | Rengi | Kokusu
q Kaleci topu yakalayınca kuvvet topa ne yapar? | 🧤 | Durdurur | Hızlandırır | Eritir
q Futbolcu topa vurunca top ne olur? | ⚽ | Hareket eder ya da yön değiştirir | Rengi değişir | Erir
q Çekmeceyi açmak hangi kuvvettir? | 🗄️ | Çekme | İtme | Dönme
q Alışveriş arabasını yürütmek hangi kuvvettir? | 🛒 | İtme | Çekme | Hiçbiri
p İtme~👐 | Alışveriş arabası
p Çekme~🪢 | Halat çekme
p Şekil değiştirme~🫓 | Hamur sıkma
p Durdurma~🧤 | Kaleci
p Yön değiştirme~⚽ | Topa kafa vurmak
p Hızlandırma~🚲 | Pedala basmak
g İtme mi, çekme mi? | İtme~👐 | Çekme~🪢 | 0:Bebek arabasını yürütmek | 0:Kapıyı kapatmak | 0:Topa vurmak | 0:Düğmeye basmak | 1:Halat çekmek | 1:Çekmeceyi açmak | 1:Kova ile kuyudan su çekmek | 1:Oyuncak arabayı ipinden çekmek

#FB.3.6.1 u
q Hangisi elektrikle çalışır? | 🔌 | Çamaşır makinesi | Makas | Kalem
q El feneri hangi enerji ile çalışır? | 🔦 | Pil ile | Su ile | Rüzgârla
q Buzdolabı elektriği nereden alır? | 🧊 | Prizden (şehir elektriği) | Pilden | Güneşten doğrudan
q Hem pille hem şarjla çalışan araç hangisidir? | 📱 | Cep telefonu | Bisiklet | Süpürge fırçası
q Elektrikli araçların çoğunda ne bulunur? | 🔌 | Fiş ya da pil yuvası | Tekerlek | Kanat
q Bir aracın elektrikli olduğunu nasıl anlarız? | 🔍 | Fişi, kablosu ya da pili olur | Rengine bakarak | Ağırlığına bakarak
q Hangisi elektrik gerektirmez? | 🚲 | Bisiklet | Televizyon | Bilgisayar
p Buzdolabı~🧊 | Yiyecekleri soğutur
p El feneri~🔦 | Karanlığı aydınlatır
p Telefon~📱 | Haberleşmeyi sağlar
p Uzaktan kumanda~📺 | Televizyonu yönetir
p Çamaşır makinesi~🧺 | Çamaşır yıkar
p Ütü~👕 | Kırışıklığı giderir
g Prizle mi, pille mi? | Prizle~🔌 | Pille~🔋 | 0:Buzdolabı~🧊 | 0:Fırın~♨️ | 0:Çamaşır makinesi~🧺 | 0:Ütü~👕 | 1:El feneri~🔦 | 1:Uzaktan kumanda~📺 | 1:Oyuncak araba~🚗 | 1:Duvar saati~🕰️

#FB.3.6.2 u
q Prize ne sokulmamalıdır? | ⚡ | Metal çatal ya da tel | Fiş | Hiçbir şey kullanılmaz
q Elektrikli aletlere hangi elle dokunulmaz? | 💧 | Islak elle | Kuru elle | Temiz elle
q Fişi prizden nasıl çıkarırız? | 🔌 | Fişten tutarak | Kablodan çekerek | Ayakla iterek
q Kablosu soyulmuş bir aleti görünce ne yaparız? | ⚠️ | Kullanmaz, büyüklere haber veririz | Hemen kullanırız | Kabloya dokunuruz
q Bir prize çok sayıda alet takılırsa ne olabilir? | 🔥 | Isınıp yangına yol açabilir | Daha iyi çalışır | Hiçbir şey olmaz
q Banyoda saç kurutma makinesini küvete yakın kullanmak neden tehlikelidir? | 🛁 | Su elektriği iletir | Makine soğur | Saç uzar
q Elektrik direğine uçurtma takılırsa ne yaparız? | 🪁 | Almaya çalışmaz, büyüklere haber veririz | Direğe tırmanırız | Sopa ile çekeriz
p Islak el~💧 | Elektrikli alete dokunmamak
p Priz~🔌 | Metal sokmamak
p Fiş~🔌 | Fişten tutup çıkarmak
p Soyulmuş kablo~⚠️ | Kullanmamak
p Çoklu priz~🔥 | Aşırı yüklememek
p Elektrik direği~🪁 | Uzak durmak
g Güvenli mi? | Güvenli~✅ | Tehlikeli~⚠️ | 0:Fişi fişten tutup çıkarmak | 0:Kuru elle kullanmak | 0:Büyüklere danışmak | 0:Priz kapağı kullanmak | 1:Islak elle dokunmak | 1:Prize tel sokmak | 1:Soyuk kabloyu kullanmak | 1:Direğe tırmanmak

#FB.3.6.3 u
q Elektrik tasarrufu için ne yaparız? | 💡 | Boş odadaki ışığı söndürürüz | Bütün ışıkları açık tutarız | Televizyonu açık unuturuz
q Hangi ampul daha az elektrik harcar? | 💡 | LED ampul | Eski tip akkor ampul | İkisi aynı
q Şarj dolunca ne yaparız? | 🔋 | Şarj aletini prizden çıkarırız | Prizde bırakırız | Telefonu sürekli şarjda tutarız
q Buzdolabının kapağını uzun süre açık bırakmak ne olur? | 🧊 | Elektrik boşa harcanır | Elektrik tasarrufu olur | Hiçbir şey olmaz
q Çamaşır makinesini ne zaman çalıştırmalıyız? | 🧺 | Tam dolunca | Tek çorap için | Boşken
q Elektrik tasarrufu yapan bir aile faturasında ne görür? | 🧾 | Daha az tutar | Daha çok tutar | Değişiklik olmaz
q Gündüz aydınlanmak için en iyi kaynak hangisidir? | ☀️ | Güneş ışığı | Lamba | Mum
p LED ampul~💡 | Az elektrik harcar
p Güneş ışığı~☀️ | Gündüz aydınlatır
p Şarj aleti~🔌 | Dolunca prizden çıkarılır
p Buzdolabı~🧊 | Kapağı kısa açılır
p Çamaşır makinesi~🧺 | Tam dolunca çalışır
p Televizyon~📺 | İzlenmiyorsa kapatılır
g Tasarruf mu, israf mı? | Tasarruf~💚 | İsraf~🗑️ | 0:Işığı söndürmek | 0:LED ampul kullanmak | 0:Perdeyi açıp güneşten yararlanmak | 0:Şarj aletini çıkarmak | 1:Boş odada ışık yakmak | 1:Buzdolabını açık bırakmak | 1:Televizyonu açık unutmak | 1:Yarım dolu makine çalıştırmak

#FB.3.7.1 k Toprak örnekleri sınıfta incelenmeli; oyun toprağın yapısını ve oluşumunu tanımayı destekler.
q Toprak nasıl oluşur? | ⛰️ | Kayaçların uzun sürede parçalanmasıyla | Bir günde, kendiliğinden | Yağmur damlalarından
q Topraktaki çürümüş bitki ve hayvan kalıntılarına ne denir? | 🍂 | Humus | Kum | Çakıl
q Kayaçları parçalayan etkenlerden biri hangisidir? | 🌊 | Su ve rüzgâr | Ses | Işık
q Toprağın içinde neler bulunur? | 🔍 | Kum, kil, çakıl, humus, su ve hava | Sadece su | Sadece taş
q Toprağa yararlı canlı hangisidir? | 🪱 | Solucan | Sivrisinek | Hiçbiri
q Toprağın oluşması ne kadar sürer? | ⏳ | Çok uzun yıllar | Birkaç dakika | Bir gün
q Kumlu toprak suyu nasıl tutar? | 💧 | Az tutar, suyu hızla geçirir | Hiç geçirmez | Çok tutar
p Humus~🍂 | Çürümüş kalıntılar
p Kum~⏳ | Suyu hızla geçirir
p Kil~🏺 | Suyu tutar
p Çakıl~🪨 | İri taş parçaları
p Solucan~🪱 | Toprağı havalandırır
p Kayaç~⛰️ | Parçalanınca toprak olur
s Toprağın oluşumunu sırala. | Kayaç~⛰️ | Su, rüzgâr ve sıcaklık kayacı parçalar~🌊 | Küçük parçalar oluşur~🪨 | Bitki ve hayvan kalıntıları karışır~🍂 | Toprak oluşur~🌱

#FB.3.7.2 u
q Bitkinin yetişmesi için hangisi gereklidir? | 🌱 | Su, ışık ve uygun toprak | Sadece karanlık | Sadece plastik kap
q Tohumdan çıkan küçük bitkiye ne denir? | 🌱 | Filiz | Meyve | Kök
q Karanlıkta kalan bitki nasıl olur? | 🌑 | Sararır ve zayıflar | Daha yeşil olur | Hızla büyür
q Hiç sulanmayan bitki ne olur? | 🥀 | Kurur | Çiçek açar | Daha çok büyür
q Bitkinin kökü ne işe yarar? | 🌿 | Topraktan su ve mineral alır | Işık yapar | Çiçek açar
q Fide nedir? | 🪴 | Tohumdan yetiştirilen, toprağa dikilecek genç bitki | Bir meyve | Kurumuş yaprak
q Domates bitkisi hangi mevsimde dışarıya dikilir? | 🍅 | İlkbaharda | Kışın ortasında | Hiçbir zaman
p Su~💧 | Bitkiyi canlı tutar
p Işık~☀️ | Bitki besin yapar
p Toprak~🟫 | Mineral sağlar
p Kök~🌿 | Su alır
p Tohum~🌰 | Bitkinin başlangıcı
p Fide~🪴 | Genç bitki
s Bitki yetiştirme adımlarını sırala. | Toprağı hazırlarım~🟫 | Tohumu ekerim~🌰 | Sularım~💧 | Güneşli yere koyarım~☀️ | Filizi izlerim~🌱

#FB.3.8.1 u
q Develerin yaşam alanı neresidir? | 🐪 | Çöl | Kutup | Deniz
q Kutup ayısının yaşam alanı neresidir? | 🐻‍❄️ | Kutup bölgesi | Çöl | Tropik orman
q Yunusların yaşam alanı neresidir? | 🐬 | Deniz | Çöl | Dağ
q Sincabın yaşam alanı neresidir? | 🐿️ | Orman | Deniz | Çöl
q Çölde yaşayan bitki hangisidir? | 🌵 | Kaktüs | Nilüfer | Çam
q Kutup hayvanlarının kalın kürkü ne işe yarar? | 🧥 | Soğuktan korur | Hızlı koşturur | Yüzmeyi engeller
q Bir yaşam alanının özelliğini belirlerken ne gözlenir? | 🔍 | Sıcaklık, su, bitki ve hayvanlar | Sadece renkler | Hiçbir şey
p Deve~🐪 | Çöl
p Kutup ayısı~🐻‍❄️ | Kutup
p Yunus~🐬 | Deniz
p Sincap~🐿️ | Orman
p Yarasa~🦇 | Mağara
p Dağ keçisi~🐐 | Dağ
g Karada mı, suda mı yaşar? | Karada~🌳 | Suda~🌊 | 0:Aslan~🦁 | 0:Tavşan~🐇 | 0:Deve~🐪 | 0:Ayı~🐻 | 1:Balina~🐋 | 1:Yunus~🐬 | 1:Ahtapot~🐙 | 1:Denizyıldızı~⭐

#FB.3.8.2 u
q Canlı çeşitliliği ne demektir? | 🦋 | Bir yerde yaşayan farklı canlı türlerinin çokluğu | Tek bir hayvanın boyu | Toprağın rengi
q Hangi yaşam alanında canlı çeşitliliği daha fazladır? | 🌳 | Yağmur ormanı | Kum çölü | Buzul
q Canlı çeşitliliğini belirlemek için ne yaparız? | 📝 | Farklı canlı türlerini sayıp kaydederiz | Sadece bir canlıya bakarız | Hiçbir şey yapmayız
q Bir parkta 5 kuş, 3 böcek, 8 bitki türü gözledik. Kaç farklı tür vardır? | 🔢 | 16 | 8 | 5
q Canlı çeşitliliği azalırsa ne olur? | ⚠️ | Doğadaki denge bozulur | Hiçbir şey olmaz | Doğa güzelleşir
q Gözlem sırasında canlılara nasıl davranırız? | 🐞 | Zarar vermeden izleriz | Toplayıp eve götürürüz | Yuvalarını bozarız
q Bir göletteki canlılardan hangisi yaşar? | 🐸 | Kurbağa | Deve | Kutup ayısı
p Tür~🦋 | Canlı çeşidi
p Çeşitlilik~🌈 | Türlerin çokluğu
p Gözlem~🔍 | Canlıları izlemek
p Kayıt~📝 | Türleri yazmak
p Yağmur ormanı~🌳 | Çok çeşitli canlı
p Denge~⚖️ | Çeşitlilikle korunur

#FB.3.8.3 u
q Yaşam alanlarını korumak için ne yapabiliriz? | 🌱 | Ağaç dikeriz, çöp bırakmayız | Ağaçları keseriz | Dereye atık dökeriz
q Hayvanların yaşam alanını en çok ne bozar? | 🏗️ | Ormanların yok edilmesi ve kirlilik | Yağmur | Gece olması
q Korunan doğal alanlara ne denir? | 🏞️ | Millî park | Otopark | Pazar yeri
q Denizlere atılan plastikler canlılara ne yapar? | 🐢 | Zarar verir | Yarar sağlar | Etkilemez
q Avlanma yasaklarına neden uyulmalıdır? | 🦌 | Hayvanların nesli tükenmesin diye | Hayvanlar çoğalmasın diye | Gerek yoktur
q Orman yangınlarına karşı ne yaparız? | 🔥 | Ormanda ateş yakmayız | Cam şişe bırakırız | Mangal yakarız
q Yaşam alanlarının korunmasıyla ilgili merak ettiğimiz soruyu nasıl araştırırız? | 🔍 | Güvenilir kaynaklardan bilgi toplarız | Tahminle yetiniriz | Hiç araştırmayız
p Ağaç dikmek~🌳 | Orman korunur
p Çöp toplamak~🗑️ | Doğa temiz kalır
p Millî park~🏞️ | Korunan alan
p Av yasağı~🦌 | Nesil korunur
p Plastik~🐢 | Denizi kirletir
p Ateş yakmamak~🔥 | Yangın önlenir
g Korur mu, zarar verir mi? | Korur~🛡️ | Zarar verir~💥 | 0:Fidan dikmek | 0:Çöpü geri götürmek | 0:Yasak bölgede avlanmamak | 0:Atık yağı toplamak | 1:Dereye atık dökmek | 1:Ormanda ateş yakmak | 1:Yuvalara zarar vermek | 1:Plastiği denize atmak

#FB.4.1.1 u
q Bilimsel bilginin özelliği hangisidir? | 🔬 | Kanıta dayanır | Rastgele söylenir | Hiç değişmez
q Yeni kanıtlar bulununca bilimsel bilgi ne olabilir? | 🔄 | Değişebilir ya da gelişebilir | Asla değişmez | Silinir
q Bilim nasıl ilerler? | 📈 | Merak, gözlem ve deneyle | Tahminle yetinerek | Soru sormadan
q Bilimsel bir deneyi başkaları tekrar yapınca ne olmalıdır? | 🔁 | Benzer sonuçlar çıkmalıdır | Farklı sonuçlar çıkmalıdır | Deney yapılamamalıdır
q Bilim insanları neden birbirinin çalışmasını inceler? | 🤝 | Hataları bulmak ve bilgiyi güçlendirmek için | Kıskandıkları için | Gerek yoktur
q Hangisi bilimsel bir sorudur? | ❓ | Bitkiler ışıksız büyür mü? | En güzel renk hangisi? | Hangi şarkı daha güzel?
q Günlük yaşamda bilimin bize katkısı hangisidir? | 💡 | Aşılar, ilaçlar ve teknolojiler | Hiçbir katkısı yoktur | Sadece oyunlar
p Kanıt~🔍 | Bilimin temeli
p Deney~🧪 | Sınamak
p Gözlem~👀 | Dikkatle bakmak
p Değişebilirlik~🔄 | Yeni kanıtla gelişmek
p Tekrarlanabilirlik~🔁 | Aynı sonucu bulmak
p Merak~🤔 | Bilimin başlangıcı
g Bilimsel mi? | Bilimsel~🔬 | Bilimsel değil~🚫 | 0:Deneyle sınanmış bilgi | 0:Ölçülerek bulunan sonuç | 0:Gözlemle desteklenen fikir | 0:Tekrarlanabilen deney | 1:Kanıtsız söylenti | 1:Kişisel beğeni | 1:Uydurma haber | 1:Batıl inanç

#FB.4.1.2 u
q Hangisi güvenilir bilgi kaynağıdır? | 📚 | Uzmanların yazdığı bilimsel kitap | Kaynağı belli olmayan mesaj | İsimsiz bir paylaşım
q Bir bilginin güvenilirliğini nasıl kontrol ederiz? | 🔍 | Farklı güvenilir kaynaklarla karşılaştırırız | İlk gördüğümüze inanırız | Hiç kontrol etmeyiz
q Bir internet sitesinin güvenilir olduğunu gösteren hangisidir? | 🌐 | Yazarı ve kaynakları belli olması | Çok renkli olması | Çok reklam olması
q "Bu haberi herkes paylaşıyor" demek bilginin doğru olduğunu gösterir mi? | 🤔 | Hayır, kaynağına bakmak gerekir | Evet, kesin doğrudur | Sadece bazen
q Bilginin yazıldığı tarih neden önemlidir? | 📅 | Bilgi güncel olmayabilir | Önemi yoktur | Daha renkli görünür
q Bir ürünü satmak için yazılmış reklam nasıl bir kaynaktır? | 📢 | Taraflı olabilir | Her zaman bilimseldir | En güvenilir kaynaktır
q Bilimsel konularda kime danışabiliriz? | 🧑‍🔬 | Alanında uzman kişilere | Rastgele birine | Sadece reklamlara
p Ansiklopedi~📚 | Güvenilir kaynak
p Uzman~🧑‍🔬 | Konuyu bilen kişi
p Tarih~📅 | Güncellik
p Yazar~✍️ | Kimin yazdığı
p Reklam~📢 | Taraflı olabilir
p Söylenti~🗣️ | Kanıtsız bilgi
g Güvenilir mi? | Güvenilir~✅ | Şüpheli~❓ | 0:Bilimsel dergi | 0:Ansiklopedi | 0:Resmî kurum sitesi | 0:Uzman görüşü | 1:İsimsiz paylaşım | 1:Söylenti | 1:Reklam | 1:Kaynağı belirsiz video

#FB.4.2.1 k Besin deneyleri sınıfta öğretmen gözetiminde yapılmalı; oyun besin içeriklerini ayırt etmeyi destekler.
q Ekmek, pirinç ve patateste en çok hangi besin içeriği bulunur? | 🍞 | Karbohidrat | Protein | Yağ
q Et, yumurta ve kuru baklagillerde en çok hangisi bulunur? | 🥚 | Protein | Karbohidrat | Vitamin C
q Tereyağı ve zeytinyağında en çok hangisi bulunur? | 🧈 | Yağ | Protein | Su
q Kâğıda sürülen besin yarı saydam bir leke bırakıyorsa içinde ne vardır? | 📄 | Yağ | Su | Protein
q İyot çözeltisi damlatılan besin koyu mavi-mor renge dönüyorsa içinde ne vardır? | 🧪 | Nişasta (karbohidrat) | Yağ | Vitamin
q Deney yaparken güvenlik için ne yaparız? | 🥽 | Öğretmenin gözetiminde, eldiven ve gözlükle çalışırız | Kimyasal tadarız | Tek başımıza deneriz
q Deney sonuçlarını nasıl gösterebiliriz? | 📊 | Tablo ile | Hiç göstermeyiz | Uydurarak
p Ekmek~🍞 | Karbohidrat
p Yumurta~🥚 | Protein
p Tereyağı~🧈 | Yağ
p Portakal~🍊 | Vitamin
p Kuru fasulye~🫘 | Protein
p Patates~🥔 | Karbohidrat
g Karbohidrat mı, protein mi? | Karbohidrat~🍞 | Protein~🥚 | 0:Ekmek~🍞 | 0:Pirinç~🍚 | 0:Makarna~🍝 | 0:Patates~🥔 | 1:Yumurta~🥚 | 1:Et~🥩 | 1:Mercimek~🫘 | 1:Peynir~🧀

#FB.4.2.2 u
q Meyve ve sebzelerde bol miktarda ne bulunur? | 🍎 | Vitamin ve mineral | Sadece yağ | Sadece protein
q Portakal ve limonda hangi vitamin boldur? | 🍊 | C vitamini | D vitamini | Hiçbiri
q Süt ve süt ürünlerinde kemikler için gerekli hangi mineral bulunur? | 🥛 | Kalsiyum | Demir | Tuz
q Vitamin ve mineraller vücutta ne işe yarar? | 💪 | Vücut işlevlerini düzenler, hastalıklara karşı korur | Sadece enerji verir | Hiçbir işe yaramaz
q Ispanak gibi yeşil yapraklı sebzelerde hangi mineral bulunur? | 🥬 | Demir | Altın | Bakır tel
q Güneş ışığı vücudumuzda hangi vitaminin oluşmasına yardım eder? | ☀️ | D vitamini | C vitamini | A vitamini
q Vitamin ve minerallerden zengin beslenmek için ne yeriz? | 🥗 | Çeşitli meyve ve sebzeler | Sadece şekerleme | Sadece hamur işi
p Portakal~🍊 | C vitamini
p Süt~🥛 | Kalsiyum
p Ispanak~🥬 | Demir
p Havuç~🥕 | A vitamini
p Güneş~☀️ | D vitamini
p Muz~🍌 | Potasyum
g Meyve mi, sebze mi? | Meyve~🍎 | Sebze~🥦 | 0:Elma~🍎 | 0:Portakal~🍊 | 0:Muz~🍌 | 0:Çilek~🍓 | 1:Ispanak~🥬 | 1:Havuç~🥕 | 1:Brokoli~🥦 | 1:Pırasa~🥒

#FB.4.2.3 u
q Vücudumuza en çok enerji veren besin içeriği hangisidir? | ⚡ | Karbohidrat | Su | Mineral
q Büyümemize ve vücudumuzun onarılmasına yardım eden hangisidir? | 💪 | Protein | Yağ | Şeker
q Su vücudumuzda ne işe yarar? | 💧 | Vücut ısısını düzenler, besinleri taşır | Hiçbir işe yaramaz | Sadece serinletir
q "Protein yemezsek kaslarımız iyi gelişmez." cümlesi nedir? | 💭 | Bir hipotez | Bir şarkı | Bir tekerleme
q Hipotez nedir? | 🔬 | Sınanabilir bir tahmin | Kesin sonuç | Bir şiir
q Yağlar vücudumuzda ne işe yarar? | 🔥 | Enerji depolar ve ısı sağlar | Kemik yapar | Hiçbir işe yaramaz
q Dengeli beslenmek için ne yaparız? | 🥗 | Her besin grubundan yeterince yeriz | Tek bir besin yeriz | Öğün atlarız
p Karbohidrat~🍞 | Enerji verir
p Protein~🥚 | Büyüme ve onarım
p Yağ~🧈 | Isı ve enerji deposu
p Vitamin~🍊 | Düzenleyici
p Mineral~🥛 | Kemik ve kan için
p Su~💧 | Taşıma ve ısı düzeni
s Hipotez kurma adımlarını sırala. | Problemi belirlerim~❓ | Bilgi toplarım~📚 | Hipotez kurarım~💭 | Hipotezi sınarım~🧪

#FB.4.3.1 u
q Dünya'nın şekli neye benzer? | 🌍 | Küreye | Küpe | Diske
q Uzaklaşan geminin önce hangi kısmı gözden kaybolur? | 🚢 | Gövdesi | Direği | Bayrağı
q Dünya'nın şeklini gösteren en güçlü kanıt hangisidir? | 🛰️ | Uzaydan çekilen fotoğraflar | Düz bir masa | Bir resim
q Ay tutulmasında Dünya'nın Ay'a düşen gölgesi nasıldır? | 🌑 | Yuvarlak | Kare | Üçgen
q Yüksek bir yere çıkınca ufuk nasıl görünür? | ⛰️ | Daha uzak ve hafif eğik | Düz bir duvar gibi | Hiç görünmez
q Dünya'nın modeli olarak ne kullanılır? | 🌐 | Küre | Harita | Takvim
q Dünya'nın şekli neden tam bir küre değildir? | 🍊 | Kutuplardan hafifçe basıktır | Köşeleri vardır | Düzdür
p Küre~🌐 | Dünya modeli
p Uzay fotoğrafı~🛰️ | Şeklin kanıtı
p Gemi~🚢 | Önce gövdesi kaybolur
p Ay tutulması~🌑 | Yuvarlak gölge
p Basık kutuplar~🍊 | Tam küre değil
p Ufuk~⛰️ | Eğik görünür

#FB.4.3.2 k Model oluşturma sınıfta yapılmalı (hamur, top); oyun Dünya'nın katmanlarını ve kürelerini tanımayı destekler.
q Dünya'nın en dış katmanına ne denir? | 🪨 | Yer kabuğu (taş küre) | Çekirdek | Manto
q Dünya'nın en iç kısmına ne denir? | 🔴 | İç çekirdek | Manto | Yer kabuğu
q Yer kabuğu ile çekirdek arasındaki katman hangisidir? | 🟠 | Manto | Hava küre | Su küre
q Dünya'yı saran hava katmanına ne denir? | 🌫️ | Hava küre | Su küre | Taş küre
q Okyanuslar, denizler ve göller hangi küreyi oluşturur? | 🌊 | Su küre | Hava küre | Taş küre
q Canlıların yaşadığı alanların bütününe ne denir? | 🌳 | Canlı küre | Taş küre | Manto
q Dünya'nın yapısını göstermek için hangisi iyi bir modeldir? | 🍑 | Katmanları boyanmış kesik bir top | Boş bir kutu | Düz bir kâğıt
p Yer kabuğu~🪨 | En dış katman
p Manto~🟠 | Orta katman
p Dış çekirdek~🟡 | Sıvı katman
p İç çekirdek~🔴 | En iç katman
p Hava küre~🌫️ | Hava katmanı
p Su küre~🌊 | Denizler ve göller
s Dışarıdan içeriye sırala. | Yer kabuğu~🪨 | Manto~🟠 | Dış çekirdek~🟡 | İç çekirdek~🔴

#FB.4.3.3 u
q Dünya'nın kendi ekseni etrafında dönmesi neye yol açar? | 🌗 | Gece ve gündüze | Yıllara | Ay'ın oluşmasına
q Dünya kendi etrafında bir turunu ne kadar sürede tamamlar? | ⏰ | 1 günde (24 saatte) | 1 ayda | 1 yılda
q Dünya'nın Güneş etrafında dolanması ne kadar sürer? | 🗓️ | 1 yıl | 1 gün | 1 hafta
q Güneş'in doğudan doğup batıdan batıyor gibi görünmesinin nedeni nedir? | 🌅 | Dünya'nın dönmesi | Güneş'in Dünya'nın etrafında dönmesi | Bulutlar
q Dünya'nın Güneş'e bakan tarafında ne yaşanır? | ☀️ | Gündüz | Gece | Kış
q Dünya'nın Güneş etrafındaki hareketine ne denir? | 🔄 | Dolanma | Dönme | Kayma
q Gölgemizin gün içinde uzayıp kısalmasının nedeni nedir? | 🧍 | Güneş'in gökyüzündeki konumunun değişmesi | Boyumuzun değişmesi | Rüzgâr
p Dönme~🌗 | Gece ve gündüz
p Dolanma~🔄 | Bir yıl
p 24 saat~⏰ | Bir dönüş
p 365 gün~🗓️ | Bir dolanma
p Güneş'e bakan yüz~☀️ | Gündüz
p Güneş'i görmeyen yüz~🌙 | Gece

#FB.4.4.1 u
q Buzun erimesi hangi hâl değişimidir? | 🧊 | Katıdan sıvıya | Sıvıdan katıya | Gazdan sıvıya
q Suyun buzdolabında buz olmasına ne denir? | ❄️ | Donma | Erime | Buharlaşma
q Islak çamaşırların kurumasına ne denir? | 👕 | Buharlaşma | Donma | Yoğuşma
q Soğuk bardağın dış yüzeyinde su damlacıklarının oluşmasına ne denir? | 🥛 | Yoğuşma | Erime | Donma
q Banyo aynasının buğulanması hangi olaydır? | 🪞 | Yoğuşma | Erime | Donma
q Dondurmanın güneşte akması hangi olaydır? | 🍦 | Erime | Donma | Yoğuşma
q Kaynayan sudan çıkan buhar hangi hâldedir? | ♨️ | Gaz | Katı | Sıvı
p Erime~🧊 | Katıdan sıvıya
p Donma~❄️ | Sıvıdan katıya
p Buharlaşma~♨️ | Sıvıdan gaza
p Yoğuşma~💧 | Gazdan sıvıya
p Kuruyan çamaşır~👕 | Buharlaşma
p Buğulanan ayna~🪞 | Yoğuşma
g Isı alır mı, verir mi? | Isı alınca olur~🔥 | Isı verince olur~❄️ | 0:Erime~🧊 | 0:Buharlaşma~♨️ | 0:Tereyağının tavada erimesi~🧈 | 0:Suyun kaynaması~🫖 | 1:Donma~❄️ | 1:Yoğuşma~💧 | 1:Suyun buz kalıbında donması~🧊 | 1:Camların buğulanması~🪟

#FB.4.4.2 k Isı deneyleri öğretmen gözetiminde yapılmalı; oyun ısı alma ve verme ile değişimleri ayırt etmeyi destekler.
q Çikolata elimizde neden erir? | 🍫 | Elimizden ısı alır | Soğur | Işık alır
q Sıcak çay zamanla neden soğur? | 🍵 | Çevreye ısı verir | Isı alır | Işık verir
q Mum yanarken eriyen kısım neden erir? | 🕯️ | Alevden ısı alır | Soğur | Donar
q Isı alan bir maddenin sıcaklığı genellikle nasıl değişir? | 🌡️ | Artar | Azalır | Değişmez
q Isı veren bir maddenin sıcaklığı genellikle nasıl değişir? | 🌡️ | Azalır | Artar | Değişmez
q Sıcaklığı ölçmek için hangi araç kullanılır? | 🌡️ | Termometre | Cetvel | Terazi
q Deney sırasında sıcak suyla çalışırken ne yaparız? | 🧤 | Öğretmen gözetiminde, dikkatle çalışırız | Hemen dokunuruz | Tek başımıza kaynatırız
p Termometre~🌡️ | Sıcaklık ölçer
p Isı alma~🔥 | Sıcaklık artar
p Isı verme~❄️ | Sıcaklık azalır
p Eriyen çikolata~🍫 | Isı aldı
p Soğuyan çay~🍵 | Isı verdi
p Donan su~🧊 | Isı verdi
s Buzun ısınıp buhar olmasını sırala. | Buz~🧊 | Erime~💧 | Su~🌊 | Buharlaşma~♨️ | Su buharı~☁️

#FB.4.5.1 u
q Mıknatısın kutupları nelerdir? | 🧲 | N (kuzey) ve S (güney) | Sağ ve sol | Ön ve arka
q Aynı kutuplar birbirine yaklaştırılınca ne olur? | ↔️ | Birbirini iter | Birbirini çeker | Hiçbir şey olmaz
q Zıt kutuplar birbirine yaklaştırılınca ne olur? | 🧲 | Birbirini çeker | Birbirini iter | Erir
q Mıknatısın çekim etkisi en çok nerededir? | 🧲 | Kutuplarda | Ortasında | Hiçbir yerde
q N ile N kutbu nasıl etkileşir? | 🚫 | İter | Çeker | Yapışır
q N ile S kutbu nasıl etkileşir? | 🤝 | Çeker | İter | Etkilemez
q Hangisi bir mıknatıs çeşididir? | 🧲 | Çubuk mıknatıs | Plastik cetvel | Tahta kaşık
p N ve S~🧲 | Çeker
p N ve N~↔️ | İter
p S ve S~↔️ | İter
p Kutuplar~🧲 | En güçlü çekim
p Çubuk~➖ | Mıknatıs çeşidi
p At nalı~🧲 | U mıknatıs
g Çeker mi, iter mi? | Çeker~🤝 | İter~↔️ | 0:N ve S | 0:S ve N | 0:Mıknatıs ve demir çivi | 0:Mıknatıs ve ataş | 1:N ve N | 1:S ve S | 1:Aynı kutuplar | 1:İki mıknatısın kuzey kutupları

#FB.4.5.2 u
q Mıknatıs hangisini çeker? | 🧲 | Demir çivi | Tahta kalem | Plastik kaşık
q Mıknatıs hangisini çekmez? | 🧲 | Cam bardak | Demir ataş | Toplu iğne
q Mıknatısın çektiği metaller hangileridir? | ⚙️ | Demir, nikel ve kobalt | Altın ve gümüş | Bakır ve alüminyum
q Alüminyum folyoyu mıknatıs çeker mi? | 🧻 | Çekmez | Çeker | Bazen çeker
q Bir maddenin mıknatısla çekilip çekilmediğini nasıl anlarız? | 🔍 | Mıknatısı yaklaştırarak deneriz | Rengine bakarız | Tadına bakarız
q Mıknatıs çeker mi tahmininden sonra ne yaparız? | 🧪 | Deneyle sınarız | Tahmini doğru kabul ederiz | Hiçbir şey yapmayız
q Ataşın mıknatısa yapışmasının nedeni nedir? | 📎 | İçinde demir olması | Plastik olması | Hafif olması
h Nesneyi yapıldığı maddeyle eşleştir.
p Ataş~📎 | Çelik tel
p Çivi~🔩 | Demir
p Bilye~🔮 | Cam
p Silgi~🧽 | Kauçuk
p Kaşık~🥄 | Tahta
p Folyo~🧻 | Alüminyum
g Mıknatıs çeker mi? | Çeker~🧲 | Çekmez~🚫 | 0:Demir çivi~🔩 | 0:Ataş~📎 | 0:Toplu iğne~📍 | 0:Çelik vida~🪛 | 1:Plastik kaşık~🥄 | 1:Silgi~🧽 | 1:Cam bilye~🔮 | 1:Alüminyum folyo~🧻

#FB.4.5.3 u
q Buzdolabı kapağı nasıl sıkıca kapanır? | 🧊 | Kapak kenarındaki mıknatıslarla | Yapıştırıcıyla | İple
q Pusulanın iğnesi nedir? | 🧭 | Küçük bir mıknatıs | Tahta çubuk | Plastik ok
q Hurdalıkta ağır demirleri kaldıran araç hangisidir? | 🏗️ | Elektromıknatıslı vinç | Süpürge | Kova
q Mıknatısla çalışan hızlı tren hangisidir? | 🚄 | Manyetik tren | Buharlı tren | At arabası
q Hoparlörlerde mıknatıs ne işe yarar? | 🔊 | Ses oluşturmaya yardım eder | Işık verir | Soğutur
q Çanta kapaklarında mıknatıs neden kullanılır? | 👜 | Kolay açılıp kapansın diye | Ağır olsun diye | Renkli olsun diye
q Mıknatısı elektronik eşyaların yanına neden yaklaştırmayız? | 📱 | Zarar verebilir | Mıknatıs erir | Eşya büyür
p Pusula~🧭 | Yön bulma
p Buzdolabı kapağı~🧊 | Sıkı kapanma
p Vinç~🏗️ | Hurda demir kaldırma
p Hoparlör~🔊 | Ses
p Manyetik tren~🚄 | Hızlı ulaşım
p Çanta~👜 | Kolay kapanma

#FB.4.6.1 k Devre sınıfta gerçek malzemeyle kurulmalı; oyun devre elemanlarını ve devrenin çalışmasını tanımayı destekler.
q Basit elektrik devresinde enerji kaynağı hangisidir? | 🔋 | Pil | Ampul | Anahtar
q Devrede ışık veren eleman hangisidir? | 💡 | Ampul | Kablo | Pil
q Devreyi açıp kapatan eleman hangisidir? | 🔘 | Anahtar | Duy | Pil
q Ampulü devreye bağlamak için ne kullanılır? | 🔌 | Duy | Makas | Bant
q Elektriği devre elemanları arasında ileten hangisidir? | ➰ | Kablo | Ampul | Anahtar
q Anahtar açıkken ampul ne olur? | 💡 | Yanmaz | Yanar | Patlar
q Pil bitmişse ampul neden yanmaz? | 🔋 | Enerji kaynağı tükenmiştir | Kablo uzamıştır | Anahtar büyümüştür
p Pil~🔋 | Enerji kaynağı
p Ampul~💡 | Işık verir
p Kablo~➰ | Elektriği iletir
p Anahtar~🔘 | Açar ve kapatır
p Duy~🔩 | Ampulü tutar
p Kapalı devre~✅ | Ampul yanar
s Basit devre kurma sırasını diz. | Pili pil yatağına koyarım~🔋 | Kabloları bağlarım~➰ | Ampulü duya takarım~💡 | Anahtarı kapatırım~🔘 | Ampulün yandığını gözlerim~✨

#FB.4.6.2 u
q Hangisi yenilenebilir enerji kaynağıdır? | ☀️ | Güneş | Kömür | Petrol
q Hangisi yenilenemeyen enerji kaynağıdır? | 🛢️ | Petrol | Rüzgâr | Güneş
q Rüzgârdan elektrik üreten araç hangisidir? | 🌬️ | Rüzgâr türbini | Güneş paneli | Baraj kapağı
q Akarsu üzerine kurulan barajlarda elektrik neyle üretilir? | 🌊 | Suyun hareketiyle | Kömür yakarak | Mumla
q Kömür ve petrol yakılınca ne olur? | 🏭 | Hava kirlenir | Hava temizlenir | Hiçbir şey olmaz
q Yenilenebilir kaynaklar neden tercih edilmelidir? | 🌍 | Tükenmez ve çevreyi daha az kirletir | Daha çok kirletir | Pahalı olsun diye
q Yerin altındaki sıcak sudan elde edilen enerjiye ne denir? | ♨️ | Jeotermal enerji | Nükleer enerji | Kömür enerjisi
p Güneş~☀️ | Güneş paneli
p Rüzgâr~🌬️ | Rüzgâr türbini
p Akarsu~🌊 | Baraj
p Sıcak su kaynağı~♨️ | Jeotermal
p Kömür~🪨 | Yenilenemez
p Petrol~🛢️ | Yenilenemez
g Yenilenebilir mi? | Yenilenebilir~♻️ | Yenilenemez~⛽ | 0:Güneş~☀️ | 0:Rüzgâr~🌬️ | 0:Akarsu~🌊 | 0:Jeotermal~♨️ | 1:Kömür~🪨 | 1:Petrol~🛢️ | 1:Doğal gaz~🔥 | 1:Benzin~⛽

#FB.4.7.1 k Görme deneyi karanlık kutuyla sınıfta yapılmalı; oyun ışığın görmedeki rolünü pekiştirir.
q Tamamen karanlık bir odada neden hiçbir şeyi göremeyiz? | 🌑 | Işık yoktur | Gözümüz kapanır | Eşyalar kaybolur
q Bir cismi görebilmemiz için ne gerekir? | 💡 | Cisimden gözümüze ışık gelmesi | Cismin ses çıkarması | Cismin hareket etmesi
q Işık kaynağından çıkan ışık cisme çarpınca ne olur? | ↩️ | Yansıyıp gözümüze gelir | Kaybolur | Ses olur
q Görme olayında hangi organ görev yapar? | 👁️ | Göz | Kulak | Burun
q Kapalı bir kutunun içindeki oyuncağı deliğinden neden zor görürüz? | 📦 | İçeriye yeterli ışık girmez | Oyuncak küçülür | Delik çok büyüktür
q El fenerini yakınca kutunun içini neden görürüz? | 🔦 | Işık oyuncaktan yansıyıp gözümüze gelir | Oyuncak ışık üretir | Göz ışık üretir
q Ay'ı gece neden görürüz? | 🌙 | Güneş ışığını yansıttığı için | Kendi ışığını ürettiği için | Ses çıkardığı için
p Işık kaynağı~💡 | Işık üretir
p Cisim~🧸 | Işığı yansıtır
p Göz~👁️ | Işığı algılar
p Karanlık~🌑 | Görme olmaz
p Ay~🌙 | Yansıtır
p Ayna~🪞 | Işığı iyi yansıtır
s Görme olayını sırala. | Işık kaynağı ışık yayar~💡 | Işık cisme çarpar~🧸 | Işık yansır~↩️ | Işık gözümüze gelir~👁️ | Cismi görürüz~✨

#FB.4.7.2 u
q Hangisi doğal ışık kaynağıdır? | ☀️ | Güneş | Ampul | El feneri
q Hangisi yapay ışık kaynağıdır? | 💡 | Ampul | Yıldız | Ateş böceği
q Ay bir ışık kaynağı mıdır? | 🌙 | Hayır, Güneş'in ışığını yansıtır | Evet, kendi ışığını üretir | Sadece dolunayda
q Ateş böceği nasıl bir ışık kaynağıdır? | ✨ | Doğal | Yapay | Işık kaynağı değildir
q Yapay ışık kaynaklarını kim yapar? | 🧑‍🔧 | İnsanlar | Doğa | Hayvanlar
q Şimşek nasıl bir ışık kaynağıdır? | ⚡ | Doğal | Yapay | Işık kaynağı değildir
q Doğal ve yapay ışık kaynaklarının ortak özelliği nedir? | 🌟 | İkisi de ışık yayar | İkisi de insan yapımıdır | İkisi de ses çıkarır
p Güneş~☀️ | Gündüzün ışık kaynağı
p Ateş böceği~✨ | Işık saçan böcek
p Şimşek~⚡ | Fırtınada çakar
p Ampul~💡 | Odayı aydınlatır
p El feneri~🔦 | Pille çalışır
p Ay~🌙 | Güneş ışığını yansıtır
g Doğal mı, yapay mı? | Doğal~🌞 | Yapay~💡 | 0:Güneş~☀️ | 0:Yıldızlar~⭐ | 0:Ateş böceği~✨ | 0:Şimşek~⚡ | 1:Ampul~💡 | 1:El feneri~🔦 | 1:Sokak lambası~🏮 | 1:Televizyon ekranı~📺

#FB.4.7.3 u
q Işık kirliliği nedir? | 🌃 | Gereksiz ve aşırı yapay aydınlatma | Güneş ışığı | Yıldızların parlaması
q Işık kirliliği yüzünden geceleri neyi göremeyiz? | ⭐ | Yıldızları | Ampulleri | Binaları
q Deniz kaplumbağası yavruları ışık kirliliğinden nasıl etkilenir? | 🐢 | Denizi bulmakta zorlanır, yönlerini şaşırır | Daha hızlı yüzer | Etkilenmez
q Göçmen kuşlar ışık kirliliğinden nasıl etkilenir? | 🐦 | Yönlerini kaybedebilir | Daha kolay yön bulur | Etkilenmez
q Işık kirliliği insanları nasıl etkiler? | 😴 | Uyku düzenini bozar | Daha iyi uyutur | Etkilemez
q Işık kirliliğini azaltmak için ne yaparız? | 💡 | Gereksiz ışıkları kapatır, ışığı aşağı yönlendiririz | Daha çok lamba yakarız | Işıkları gökyüzüne çeviririz
q Işık kirliliği hangi israfa da yol açar? | ⚡ | Enerji israfına | Su tasarrufuna | Kâğıt tasarrufuna
p Fazla aydınlatma~🌃 | Işık kirliliği
p Yıldızlar~⭐ | Görünmez olur
p Kaplumbağa~🐢 | Yönünü şaşırır
p Göçmen kuş~🐦 | Yolunu kaybeder
p Uyku~😴 | Düzeni bozulur
p Aşağı bakan lamba~💡 | Çözüm
g Işık kirliliğini azaltır mı? | Azaltır~✅ | Artırır~❌ | 0:Gereksiz ışığı kapatmak | 0:Lambayı aşağı yönlendirmek | 0:Perdeyi kapatmak | 0:Hareket sensörlü lamba | 1:Bütün gece reklam panosu yakmak | 1:Işığı gökyüzüne çevirmek | 1:Boş binayı aydınlatmak | 1:Gereğinden parlak lamba

#FB.4.8.1 k Sürdürülebilir yaşam alanı tasarımı proje olarak yapılmalı; oyun sürdürülebilir seçimleri ayırt etmeyi destekler.
q Sürdürülebilir bir evde elektrik nereden sağlanabilir? | ☀️ | Çatıdaki güneş panellerinden | Kömür sobasından | Mumdan
q Yağmur suyunu toplamak ne işe yarar? | 🌧️ | Bahçe sulamada kullanılır, su tasarrufu sağlar | Hiçbir işe yaramaz | Evi ıslatır
q Evin duvarlarına yalıtım yapmak ne sağlar? | 🏠 | Isı kaybını azaltır, enerji tasarrufu sağlar | Evi soğutur | Elektriği artırır
q Mutfak atıklarından ne yapılabilir? | 🍂 | Kompost (doğal gübre) | Plastik | Cam
q Kısa mesafelere nasıl gitmek sürdürülebilirdir? | 🚲 | Yürüyerek ya da bisikletle | Tek kişilik araçla | Uçakla
q Yakındaki çiftçilerden ürün almak neyi azaltır? | 🥕 | Taşıma için harcanan enerjiyi | Besin değerini | Lezzeti
q Sürdürülebilir yaşam alanı kurarken hangi soruyu sorarız? | ❓ | Enerjiyi ve suyu nasıl daha az harcarız? | En pahalı eşya hangisi? | En çok çöp nasıl üretilir?
p Güneş paneli~☀️ | Temiz enerji
p Yağmur suyu~🌧️ | Bahçe sulama
p Yalıtım~🏠 | Isı kaybı azalır
p Kompost~🍂 | Doğal gübre
p Bisiklet~🚲 | Temiz ulaşım
p Yerel ürün~🥕 | Daha az taşıma
g Sürdürülebilir mi? | Sürdürülebilir~🌱 | Sürdürülemez~🏭 | 0:Güneş paneli | 0:Yağmur suyu toplamak | 0:Kompost yapmak | 0:Bisiklet kullanmak | 1:Suyu boşa akıtmak | 1:Tek kullanımlık plastik | 1:Boş odada ışık | 1:Çöpü ayrıştırmamak
`);
