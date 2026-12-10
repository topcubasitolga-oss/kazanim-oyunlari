/* Din Kültürü ve Ahlak Bilgisi 4. sınıf. Dua ve sure okuma sınıfta öğretmen rehberliğinde yapılır; oyunlar anlam ve kavram boyutunu destekler.
   Taslak: alan uzmanı onayı bekliyor. */
BANK.dsl(`
#DKAB.4.1.1 u
q Bir işe başlarken hangi ifade söylenir? | 🌱 | Bismillah | Elhamdülillah | Maşallah
q Bir nimete şükrederken hangi ifade söylenir? | 🤲 | Elhamdülillah | İnşallah | Bismillah
q Gelecekte yapmayı düşündüğümüz bir iş için hangi ifade söylenir? | 📅 | İnşallah | Maşallah | Elhamdülillah
q Güzel bir şey gördüğümüzde beğenimizi hangi ifadeyle belirtiriz? | 🌸 | Maşallah | Bismillah | Estağfirullah
q "Selamünaleyküm" diyen birine nasıl karşılık verilir? | 👋 | Aleykümselam | Bismillah | İnşallah
q Hasta olan birine ne deriz? | 🤒 | Geçmiş olsun | Kolay gelsin | Hayırlı olsun
q Çalışan birine ne deriz? | 🛠️ | Kolay gelsin | Geçmiş olsun | Afiyet olsun
p Bismillah~🌱 | İşe başlarken
p Elhamdülillah~🤲 | Şükrederken
p İnşallah~📅 | Gelecek planında
p Maşallah~🌸 | Beğenirken
p Selamünaleyküm~👋 | Selam verirken
p Aleykümselam~🤝 | Selam alırken
g Ne zaman söylenir? | Başlarken~🌱 | Bitirince ya da sevinince~🤲 | 0:Yemeğe başlarken "Bismillah" | 0:Derse başlarken "Bismillah" | 0:Yola çıkarken "Bismillah" | 0:Ödeve başlarken "Bismillah" | 1:Yemekten sonra "Elhamdülillah" | 1:İyileşince "Elhamdülillah" | 1:Sınav bitince "Elhamdülillah" | 1:Bir nimete kavuşunca "Elhamdülillah"

#DKAB.4.1.2 u
q İslam temizliğe neden önem verir? | 🧼 | Temizlik sağlığı korur ve ibadetin şartıdır | Önem vermez | Sadece süs içindir
q Namazdan önce alınan temizliğe ne denir? | 💧 | Abdest | Oruç | Zekât
q "Temizlik imandandır." sözü neyi anlatır? | ✨ | Temizliğin inancın bir parçası olduğunu | Temizliğin gereksiz olduğunu | Sadece evin temizlenmesini
q Beden temizliğine örnek hangisidir? | 🛁 | Düzenli banyo yapmak | Odayı süpürmek | Çöpü dökmek
q Çevre temizliğine örnek hangisidir? | 🗑️ | Çöpü çöp kutusuna atmak | Dişleri fırçalamak | Saç taramak
q Giysi temizliğine örnek hangisidir? | 👕 | Kirli giysileri yıkamak | Elleri yıkamak | Bahçe sulamak
q Temiz bir insan çevresine nasıl etki eder? | 😊 | Örnek olur, sağlığı korur | Rahatsız eder | Etkisi olmaz
p Abdest~💧 | Namaz öncesi temizlik
p Banyo~🛁 | Beden temizliği
p Yıkanmış giysi~👕 | Giysi temizliği
p Çöp kutusu~🗑️ | Çevre temizliği
p Diş fırçası~🪥 | Ağız temizliği
p Süpürge~🧹 | Ev temizliği
g Hangi temizlik? | Beden temizliği~🛁 | Çevre temizliği~🌳 | 0:Ellerimizi yıkamak | 0:Dişlerimizi fırçalamak | 0:Tırnaklarımızı kesmek | 0:Banyo yapmak | 1:Parkı temiz bırakmak | 1:Sınıfı süpürmek | 1:Çöpü ayırmak | 1:Sokağı kirletmemek

#DKAB.4.1.3 k Şükrü hayata yansıtmak günlük davranışlarla gerçekleşir; oyun şükür kavramını ve örneklerini tanımayı destekler.
q Şükür ne demektir? | 🤲 | Verilen nimetler için Allah'a teşekkür etmek | Nimetleri israf etmek | Sürekli şikâyet etmek
q Nimetlere şükretmenin bir yolu hangisidir? | 🍞 | Nimetleri israf etmemek | Ekmeği çöpe atmak | Nimetleri küçümsemek
q Hangisi Allah'ın bize verdiği nimetlerdendir? | 🌍 | Sağlık, aile, su ve yiyecek | Kavga | Tembellik
q Yemekten sonra şükrümüzü nasıl dile getiririz? | 😋 | "Elhamdülillah" deriz | Hiçbir şey demeyiz | Yemeği beğenmeyiz
q Sağlığımıza şükrümüzü nasıl gösterebiliriz? | 💪 | Sağlığımızı koruyarak | Sağlığımıza zarar vererek | Hiç önemsemeyerek
q Şükreden insan nasıl biridir? | 😊 | Halinden memnun ve paylaşmayı seven | Sürekli şikâyet eden | Kıskanç
q İnsanlara teşekkür etmek neyi gösterir? | 💐 | Vefayı ve şükür bilincini | Kabalığı | Gururu
p Şükür~🤲 | Nimete teşekkür
p Elhamdülillah~😋 | Şükür sözü
p İsraf etmemek~🍞 | Nimete saygı
p Sağlık~💪 | Büyük nimet
p Paylaşmak~🎁 | Şükrün göstergesi
p Teşekkür~💐 | İnsanlara vefa
g Şükre uygun mu? | Şükre uygun~🤲 | Şükre uygun değil~🚫 | 0:Yemeği bitirmek | 0:Suyu boşa akıtmamak | 0:Nimeti paylaşmak | 0:Teşekkür etmek | 1:Ekmeği çöpe atmak | 1:Sürekli şikâyet etmek | 1:Nimeti küçümsemek | 1:İsraf etmek

#DKAB.4.1.4 u
q Helal ne demektir? | ✅ | Dinimizin izin verdiği | Dinimizin yasakladığı | Bozulmuş yiyecek
q Haram ne demektir? | 🚫 | Dinimizin yasakladığı | Dinimizin izin verdiği | Pahalı olan
q Sağlıklı beslenmek için ne yapılır? | 🥗 | Dengeli ve ölçülü yenir | Çok fazla yenir | Hiç sebze yenmez
q Yemekte israf etmemek için ne yaparız? | 🍽️ | Tabağımıza yiyebileceğimiz kadar alırız | Tabağı doldurup bırakırız | Yemeği çöpe atarız
q Helal ve sağlıklı beslenme hakkında bilgi toplarken hangi kaynak güvenilirdir? | 📚 | Diyanet ve sağlık kurumlarının yayınları | Kaynağı belirsiz paylaşımlar | Reklamlar
q Yiyecek alırken nelere dikkat ederiz? | 🏷️ | Temiz, taze ve helal olmasına | Sadece rengine | Sadece ambalajına
q Ölçülü beslenmek ne demektir? | ⚖️ | Ne az ne çok, ihtiyaç kadar yemek | Hiç yememek | Doyunca da yemeye devam etmek
p Helal~✅ | İzin verilen
p Haram~🚫 | Yasaklanan
p Ölçülü beslenmek~⚖️ | İhtiyaç kadar yemek
p İsraf~🗑️ | Nimeti boşa harcamak
p Temiz besin~🍎 | Sağlık
p Taze besin~🥬 | Bozulmamış yiyecek
g Sağlıklı beslenmeye uygun mu? | Uygun~🥗 | Uygun değil~🚫 | 0:Meyve ve sebze yemek | 0:Ölçülü yemek | 0:Su içmek | 0:Taze yiyecek seçmek | 1:Aşırı yemek | 1:Bozulmuş yiyecek yemek | 1:Yemeği israf etmek | 1:Sürekli abur cubur yemek

#DKAB.4.1.5 k Sübhaneke duası sınıfta öğretmen rehberliğinde okunur; oyun duanın anlamını ve yerini tanımayı destekler.
q Sübhaneke duası hangi ibadette okunur? | 🕌 | Namazda | Yemekten önce | Yolculukta
q Sübhaneke duasının anlamında Allah için ne söylenir? | ✨ | Eksik sıfatlardan uzak olduğu | Unutkan olduğu | Yorulduğu
q Sübhaneke duasının anlamına göre Allah'ın adı nasıldır? | 🌟 | Mübarektir | Sıradandır | Bilinmez
q Sübhaneke duasının anlamına göre Allah'ın varlığı nasıldır? | ⛰️ | Her şeyden üstündür | Bazı şeylerden küçüktür | Başkasına bağlıdır
q Sübhaneke duası hangi cümleyle sona erer? | ☝️ | Senden başka ilah yoktur | Ben her şeyi bilirim | Yarın görüşürüz
q Duayı okurken nasıl davranırız? | 🤲 | Saygıyla ve anlamını düşünerek | Gülerek | Acele ederek
q Sübhaneke duasında Allah'a ne yapılır? | 🙏 | Övülür ve yüceltilir | Şikâyet edilir | Unutulur
p Sübhaneke~🕌 | Namazda okunur
p Eksik sıfatlardan uzak~✨ | Allah'ı tenzih etmek
p Adın mübarektir~🌟 | Allah'ın adı
p Varlığın üstündür~⛰️ | Allah'ın yüceliği
p Senden başka ilah yoktur~☝️ | Tevhit
p Övmek~🙏 | Hamd etmek
s Sübhaneke duasının anlamını sırala. | Allah'ım, sen eksik sıfatlardan uzaksın~✨ | Seni överim~🙏 | Senin adın mübarektir~🌟 | Varlığın her şeyden üstündür~⛰️ | Senden başka ilah yoktur~☝️

#DKAB.4.2.1 u
q Tevhit ne demektir? | ☝️ | Allah'ın bir olduğuna inanmak | Birçok ilaha inanmak | Hiçbir şeye inanmamak
q Allah'ın bir benzeri var mıdır? | ✨ | Yoktur, O eşsizdir | Vardır | Bazen vardır
q Evreni ve içindekileri kim yaratmıştır? | 🌌 | Allah | İnsanlar | Hayvanlar
q Allah'ın her şeyi bilmesi hangi özelliğini gösterir? | 📖 | Her şeyi bilen olduğunu | Unutkan olduğunu | Sınırlı olduğunu
q Allah'ın her şeyi işitmesi ve görmesi neyi gösterir? | 👁️ | Yüceliğini | Zayıflığını | Uzaklığını
q Doğadaki düzen bize neyi düşündürür? | 🌿 | Allah'ın yüceliğini ve kudretini | Her şeyin tesadüf olduğunu | Hiçbir şeyi
q Allah'ın birliğini ifade eden kavram hangisidir? | ☝️ | Tevhit | Şükür | Selam
p Tevhit~☝️ | Allah'ın birliği
p Yaratıcı~🌌 | Her şeyi yaratan
p Eşsiz~✨ | Benzeri olmayan
p Her şeyi bilen~📖 | Alîm
p Her şeyi gören~👁️ | Basîr
p Her şeyi işiten~👂 | Semî

#DKAB.4.2.2 u
q Allah'ın kullarına sevgisini gösteren nimetlerden biri hangisidir? | 🌍 | Hayat, sağlık, su ve yiyecek | Kavga | Hastalık
q "Rahmân" ve "Rahîm" isimleri Allah'ın hangi özelliğini anlatır? | 💗 | Çok merhametli ve esirgeyici olduğunu | Kızgın olduğunu | Uzak olduğunu
q Allah'ın sevgisini çevremizde nasıl gözlemleriz? | 🌸 | Doğadaki güzelliklerde ve nimetlerde | Hiçbir yerde | Sadece kitaplarda
q Bize iyiliği öğreten peygamberlerin gönderilmesi neyi gösterir? | 📜 | Allah'ın insanlara olan sevgisini | Allah'ın ilgisizliğini | Hiçbir şeyi
q Allah'ın sevgisine karşılık biz ne yapabiliriz? | 🤲 | O'nu sever, emirlerine uyar, şükrederiz | Nimetleri israf ederiz | Şikâyet ederiz
q Anne babamızın bizi sevmesi bize neyi hatırlatır? | 👨‍👩‍👧 | Sevginin büyük bir nimet olduğunu | Sevginin önemsiz olduğunu | Hiçbir şeyi
q Allah'ın kullarını sevdiğine dair tahminimizi neye dayandırırız? | 🔍 | Gözlemlediğimiz nimetlere | Söylentilere | Rastgele düşüncelere
p Rahmân~💗 | Çok merhametli
p Rahîm~🤲 | Çok esirgeyici
p Nimet~🍎 | Allah'ın verdiği güzellik
p Peygamber~📜 | Doğru yolu gösteren
p Şükür~🙏 | Sevgiye karşılık
p Doğa~🌸 | Allah'ın eseri

#DKAB.4.2.3 u
q Dua ne demektir? | 🤲 | Allah'a yalvarmak, istekte bulunmak ve şükretmek | Bir oyun | Bir spor
q Dua etmek için belirli bir dil gerekir mi? | 🗣️ | Hayır, her dilde dua edilebilir | Evet, sadece bir dilde | Dua edilemez
q Ne zaman dua edebiliriz? | ⏰ | Her zaman | Sadece bayramlarda | Sadece yılda bir kez
q Dua eden insan ne hisseder? | 😌 | Huzur ve güven | Korku | Öfke
q Dua ettikten sonra ne yapmalıyız? | 💪 | Çalışmalı ve elimizden geleni yapmalıyız | Hiçbir şey yapmadan beklemeliyiz | Pes etmeliyiz
q Başkaları için de dua edebilir miyiz? | 💞 | Evet, ailemiz ve tüm insanlar için | Hayır | Sadece kendimiz için
q İnsan neden dua etme ihtiyacı duyar? | 🌟 | Allah'a sığınmak ve O'ndan yardım istemek için | Gösteriş için | Hiçbir nedenle
p Dua~🤲 | Allah'a yönelmek
p Huzur~😌 | Duanın kazandırdığı his
p Her dil~🗣️ | Dua edilebilir
p Her zaman~⏰ | Dua edilebilir
p Çalışmak~💪 | Duadan sonra
p Başkaları için dua~💞 | Sevginin göstergesi

#DKAB.4.2.4 u
q Kelime-i tevhit hangisidir? | ☝️ | Lâ ilâhe illallah Muhammedün Resûlullah | Sübhaneke | Elhamdülillah
q Kelime-i tevhidin anlamı nedir? | 📜 | Allah'tan başka ilah yoktur, Muhammed O'nun elçisidir | Allah her şeyi bilir | Allah'a şükürler olsun
q Kelime-i şehadet ne anlama gelir? | 🙋 | Allah'ın bir olduğuna ve Hz. Muhammed'in O'nun kulu ve elçisi olduğuna şahitlik etmek | Bir dua isteği | Bir teşekkür sözü
q "Eşhedü" sözcüğü ne demektir? | 🗣️ | Şahitlik ederim | Teşekkür ederim | Özür dilerim
q Kelime-i tevhit hangi inancı ifade eder? | ☝️ | Allah'ın birliğini | Meleklerin varlığını | Ahiret gününü
q Kelime-i şehadette Hz. Muhammed için ne söylenir? | 🌹 | Allah'ın kulu ve elçisi olduğu | Bir hükümdar olduğu | Bir melek olduğu
q Bu sözler hakkında bilgi toplarken hangi kaynak güvenilirdir? | 📚 | Din kültürü ders kitabı ve Diyanet yayınları | Kaynağı belirsiz paylaşımlar | Tahminler
p Kelime-i tevhit~☝️ | Allah'ın birliği
p Kelime-i şehadet~🙋 | Şahitlik etmek
p Eşhedü~🗣️ | Şahitlik ederim
p Resûlullah~🌹 | Allah'ın elçisi
p İlah~✨ | İbadet edilen
p Abduhû~🤲 | O'nun kulu

#DKAB.4.2.5 k Amentü duası sınıfta öğretmen rehberliğinde okunur; oyun iman esaslarını ve duanın anlamını tanımayı destekler.
q Amentü duası neyi anlatır? | 📜 | İmanın esaslarını | Namazın vakitlerini | Bayram günlerini
q İmanın ilk esası hangisidir? | ☝️ | Allah'a inanmak | Kadere inanmak | Ahirete inanmak
q Amentü'ye göre kaç iman esası vardır? | 🔢 | 6 | 3 | 10
q Allah'ın emirlerini insanlara ileten varlıklar kimlerdir? | 🕊️ | Peygamberler | Hayvanlar | Bitkiler
q Kur'an-ı Kerim neye inanmanın örneğidir? | 📖 | Kitaplara | Meleklere | Kadere
q Öldükten sonra dirilmeye inanmak hangi esasla ilgilidir? | 🌅 | Ahiret gününe iman | Kitaplara iman | Meleklere iman
q Amentü "inandım" anlamına mı gelir? | ✅ | Evet | Hayır, "teşekkür ederim" demektir | Hayır, "selam" demektir
p Allah'a iman~☝️ | Birinci esas
p Meleklere iman~🕊️ | Görünmeyen varlıklar
p Kitaplara iman~📖 | Kur'an-ı Kerim
p Peygamberlere iman~🌹 | Allah'ın elçileri
p Ahirete iman~🌅 | Öldükten sonra dirilme
p Kadere iman~📜 | Her şeyin bir ölçüyle yaratılması
s İman esaslarını Amentü'deki sırayla diz. | Allah~☝️ | Melekler~🕊️ | Kitaplar~📖 | Peygamberler~🌹 | Ahiret günü~🌅 | Kader~📜

#DKAB.4.3.1 u
q Hz. Muhammed çocuklara nasıl davranırdı? | 🧒 | Onları sever, selam verir, onlarla şakalaşırdı | Onlarla hiç konuşmazdı | Onlara kızardı
q Hz. Muhammed'in çok sevdiği torunları kimlerdir? | 👦 | Hz. Hasan ve Hz. Hüseyin | Hz. Yusuf ve Hz. Yakup | Hz. Musa ve Hz. Harun
q Kuşu ölen küçük bir çocuğun gönlünü alan peygamber kimdir? | 🐦 | Hz. Muhammed | Hz. Nuh | Hz. Eyüp
q Oğlu Hz. Yusuf'u çok seven peygamber kimdir? | 💞 | Hz. Yakup | Hz. Musa | Hz. Davud
q Peygamberlerin çocuk sevgisinden ne öğreniriz? | 🌱 | Çocuklara sevgi ve saygıyla davranmayı | Çocukları küçümsemeyi | Hiçbir şey
q Hz. Muhammed çocuklara selam verir miydi? | 👋 | Evet, onlara da selam verirdi | Hayır, sadece büyüklere | Hiç selam vermezdi
q Bu konuda bilgi toplarken nereye başvururuz? | 📚 | Güvenilir din kültürü kaynaklarına | Söylentilere | Uydurma hikâyelere
p Hz. Muhammed~🌹 | Çocuklara selam verirdi
p Hz. Hasan ve Hz. Hüseyin~👦 | Sevgili torunları
p Hz. Yakup~💞 | Oğlu Hz. Yusuf'u severdi
p Selam~👋 | Sevginin göstergesi
p Şakalaşmak~😊 | Çocukları mutlu etmek
p Şefkat~🤗 | Peygamberlerin özelliği

#DKAB.4.3.2 u
q Peygamberler toplumlarına nasıl davranmıştır? | 🤝 | Sevgi, sabır ve merhametle | Kabalıkla | İlgisizlikle
q Kavmini yıllarca sabırla doğruya çağıran peygamber kimdir? | ⛵ | Hz. Nuh | Hz. Yusuf | Hz. İdris
q Mısır'da kıtlık yıllarında halkın yiyecek ihtiyacını planlayan peygamber kimdir? | 🌾 | Hz. Yusuf | Hz. Nuh | Hz. Adem
q Kavmini zulümden kurtarmak için çalışan peygamber kimdir? | 🌊 | Hz. Musa | Hz. Davud | Hz. Eyüp
q Hz. Muhammed insanlara nasıl davranırdı? | 🌹 | Güler yüzlü, merhametli ve adaletli | Sert ve kaba | Kayıtsız
q Peygamberlerin toplum sevgisinden ne öğreniriz? | 💞 | İnsanlara yardım etmeyi ve iyilik yapmayı | Herkesten uzak durmayı | Sadece kendimizi düşünmeyi
q Hz. Muhammed'in güvenilirliği nedeniyle aldığı ünvan nedir? | 🤞 | Muhammedü'l-Emin (güvenilir) | Kral | Komutan
p Hz. Nuh~⛵ | Sabırla davet
p Hz. Yusuf~🌾 | Kıtlıkta halkı doyurdu
p Hz. Musa~🌊 | Kavmini kurtardı
p Hz. Muhammed~🌹 | Güler yüz ve merhamet
p Muhammedü'l-Emin~🤞 | Güvenilir
p Merhamet~💞 | İnsanlara sevgi

#DKAB.4.3.3 u
q Hz. Muhammed fidan dikmeyi nasıl teşvik etmiştir? | 🌱 | Elindeki fidanı dikmeyi öğütleyerek | Ağaç kesmeyi önererek | Bahçeleri yasaklayarak
q Akan bir nehirde bile suyu israf etmemeyi öğütleyen kimdir? | 💧 | Hz. Muhammed | Bir kral | Bir tüccar
q Tufan sırasında gemisine hayvanları alan peygamber kimdir? | ⛵ | Hz. Nuh | Hz. Yusuf | Hz. İsa
q Karıncaları ezmemek için ordusunu durdurduğu anlatılan peygamber kimdir? | 🐜 | Hz. Süleyman | Hz. Musa | Hz. Davud
q Susuz bir hayvana su vermek nasıl bir davranıştır? | 🐕 | Merhametli ve değerli bir davranış | Gereksiz | Yanlış
q Peygamberlerin çevre sevgisinden hangi sonucu çıkarırız? | 🌍 | Doğayı ve canlıları korumalıyız | Doğayı kirletebiliriz | Hayvanlara zarar verebiliriz
q Çevreyi korumak için ne yapabiliriz? | ♻️ | Ağaç dikmek ve israf etmemek | Çöpleri doğaya atmak | Suyu boşa harcamak
p Fidan dikmek~🌱 | Hz. Muhammed'in öğüdü
p Suyu israf etmemek~💧 | Akan nehirde bile
p Hz. Nuh~⛵ | Hayvanları gemiye aldı
p Hz. Süleyman~🐜 | Karıncaları korudu
p Hayvana su vermek~🐕 | Merhamet
p Ağaç~🌳 | Gölge ve nimet
g Çevre sevgisine uygun mu? | Uygun~🌳 | Uygun değil~🚫 | 0:Fidan dikmek | 0:Hayvanlara su vermek | 0:Suyu tasarruflu kullanmak | 0:Kuş yemi koymak | 1:Dalları koparmak | 1:Hayvanlara eziyet etmek | 1:Çöpü doğaya atmak | 1:Suyu boşa akıtmak

#DKAB.4.3.4 u
q Gemi yapan ve marangozlukla anılan peygamber kimdir? | 🪚 | Hz. Nuh | Hz. Davud | Hz. Musa
q Demircilikle uğraşıp zırh yaptığı anlatılan peygamber kimdir? | ⚒️ | Hz. Davud | Hz. Nuh | Hz. Âdem
q Hz. Muhammed gençliğinde hangi işi yapmıştır? | 🐑 | Çobanlık ve ticaret | Pilotluk | Mühendislik
q Hz. Musa hangi işi yapmıştır? | 🐐 | Çobanlık | Demircilik | Terzilik
q Terzilikle anılan peygamber kimdir? | 🧵 | Hz. İdris | Hz. Yusuf | Hz. Nuh
q Peygamberlerin çalışmayı sevmesinden hangi sonucu çıkarırız? | 💪 | Emek vermek ve helal kazanmak değerlidir | Çalışmak gereksizdir | Başkasının emeğine ortak olunmalıdır
q Kendi emeğiyle kazanmak hakkında hangisi doğrudur? | 🍞 | En güzel kazanç insanın kendi emeğidir | Emek önemsizdir | Başkasının kazancı daha iyidir
p Hz. Nuh~🪚 | Marangozluk
p Hz. Davud~⚒️ | Demircilik
p Hz. İdris~🧵 | Terzilik
p Hz. Musa~🐐 | Çobanlık
p Hz. Muhammed~🐑 | Çobanlık ve ticaret
p Hz. Âdem~🌾 | Çiftçilik

#DKAB.4.3.5 k Salli ve Barik duaları sınıfta öğretmen rehberliğinde okunur; oyun duaların anlamını tanımayı destekler.
q Salli ve Barik dualarına genel olarak ne ad verilir? | 🌹 | Salavat duaları | Kunut duaları | Yemek duası
q Salavat ne demektir? | 🤲 | Hz. Muhammed'e ve ailesine rahmet ve esenlik dilemek | Bir oyun adı | Bir bayram
q Salli duasında Allah'tan ne istenir? | 💗 | Hz. Muhammed'e ve ailesine rahmet etmesi | Zenginlik | Tatil
q Barik duasında Allah'tan ne istenir? | 🌾 | Hz. Muhammed'e ve ailesine bereket vermesi | Yağmur | Oyuncak
q Salli ve Barik dualarında hangi peygamberin adı da geçer? | 🌟 | Hz. İbrahim | Hz. Nuh | Hz. Musa
q Bu dualar hangi ibadette okunur? | 🕌 | Namazda | Oruçta | Hacda
q Dualarda Allah için hangi sıfatlar söylenir? | ✨ | Övülmeye layık ve şanı yüce | Unutkan | Uzak
p Salli~💗 | Rahmet dilemek
p Barik~🌾 | Bereket dilemek
p Salavat~🤲 | Hz. Muhammed'e dua
p Hz. İbrahim~🌟 | Dualarda adı geçer
p Namaz~🕌 | Bu duaların okunduğu yer
p Övülmeye layık~✨ | Allah'ın sıfatı

#DKAB.4.4.1 u
q Adalet ne demektir? | ⚖️ | Herkese hakkını vermek | Güçlü olanın kazanması | Arkadaşını kayırmak
q Adaletli bir insan nasıl davranır? | 🤝 | Doğruyu söyler, kimseyi kayırmaz | Sadece kendini düşünür | Haksızlık yapar
q Adaletiyle tanınan İslam halifesi kimdir? | 🏛️ | Hz. Ömer | Hz. Nuh | Hz. Yusuf
q Oyunda kuralı herkese aynı uygulamak nedir? | ⚖️ | Adaletli davranmak | Kayırmak | Haksızlık
q Arkadaşının hakkını yemek nasıl bir davranıştır? | 🚫 | Kul hakkına girmek, haksızlık | Adalet | Yardımseverlik
q Paylaşırken herkesin ihtiyacını düşünmek neyi gösterir? | 🍰 | Adaleti | Bencilliği | İlgisizliği
q Haksızlık gördüğümüzde ne yaparız? | 🗣️ | Uygun şekilde doğruyu savunuruz | Seyirci kalırız | Haksızlığa katılırız
p Adalet~⚖️ | Herkese hakkını vermek
p Kul hakkı~🚫 | Başkasının hakkı
p Hz. Ömer~🏛️ | Adaletiyle tanınır
p Tarafsızlık~⚖️ | Kayırmamak
p Doğruluk~🤞 | Adaletin temeli
p Haksızlık~💔 | Adaletin zıddı
g Adaletli mi? | Adaletli~⚖️ | Adaletsiz~🚫 | 0:Herkese eşit söz hakkı | 0:Hakkı sahibine vermek | 0:Kuralı herkese uygulamak | 0:Dinleyip karar vermek | 1:Arkadaşını kayırmak | 1:Başkasının hakkını almak | 1:Yalan söylemek | 1:Suçu başkasına atmak

#DKAB.4.4.2 u
q Sabır ne demektir? | ⏳ | Zorluklara katlanıp acele etmeden doğru davranmak | Hemen kızmak | Vazgeçmek
q Hastalığına büyük sabır gösteren peygamber kimdir? | 🌿 | Hz. Eyüp | Hz. Yusuf | Hz. Süleyman
q Sırada beklerken sabırlı olmak nasıl bir davranıştır? | 🧍 | Güzel ve saygılı | Gereksiz | Kaba
q Sabırlı bir öğrenci zor bir soruyla karşılaşınca ne yapar? | 📒 | Tekrar dener, vazgeçmez | Kitabı fırlatır | Hemen pes eder
q Öfkelendiğimizde sabırlı olmak için ne yapabiliriz? | 😌 | Derin nefes alıp sakinleşmek | Bağırmak | Kavga etmek
q Tohumun ağaç olmasını beklemek bize neyi öğretir? | 🌳 | Sabrı | Aceleciliği | Tembelliği
q Sabır insana ne kazandırır? | 🌟 | Huzur ve başarı | Kavga | Pişmanlık
p Sabır~⏳ | Acele etmemek
p Hz. Eyüp~🌿 | Sabrın örneği
p Sırada beklemek~🧍 | Sabır
p Derin nefes~😌 | Sakinleşmek
p Tekrar denemek~🔁 | Vazgeçmemek
p Tohum~🌳 | Zamanla büyür
g Sabırlı mı, sabırsız mı? | Sabırlı~⏳ | Sabırsız~😤 | 0:Sırasını beklemek | 0:Zor işi tekrar denemek | 0:Sakin kalmak | 0:Arkadaşını sonuna kadar dinlemek | 1:Söz kesmek | 1:Hemen kızmak | 1:İlk denemede vazgeçmek | 1:Sıraya kaynak yapmak

#DKAB.4.4.3 u
q Yardımseverlik ne demektir? | 🤝 | İhtiyacı olanlara karşılık beklemeden yardım etmek | Sadece kendine yardım etmek | Yardımı reddetmek
q "Komşusu açken tok yatan bizden değildir." sözü neyi öğütler? | 🍲 | Komşulara yardım etmeyi | Yemekleri saklamayı | Komşuları unutmayı
q Misafirperverliğiyle tanınan peygamber kimdir? | 🏠 | Hz. İbrahim | Hz. Nuh | Hz. Musa
q Yardım ederken nasıl davranırız? | 🙂 | Yardım edilenin gönlünü kırmadan | Herkese anlatarak | Onu küçümseyerek
q Yardımlaşan bir toplumda ne olur? | 💞 | İnsanlar arasında sevgi ve güven artar | Kavgalar artar | Herkes yalnızlaşır
q Okulda yapabileceğimiz bir yardım hangisidir? | 📚 | Ders çalışmakta zorlanan arkadaşa destek olmak | Arkadaşın kalemini saklamak | Kimseyle konuşmamak
q Yardımseverliğin önemini gözlemlerken neye bakarız? | 🔍 | Yardım alanın ve verenin mutluluğuna | Sadece eşyalara | Hiçbir şeye
p Yardımseverlik~🤝 | Karşılıksız iyilik
p Komşuluk~🍲 | Komşuyu gözetmek
p Hz. İbrahim~🏠 | Misafirperverlik
p Paylaşmak~🎁 | Yardımın yolu
p Gönül almak~🙂 | Yardımda incelik
p Güven~💞 | Yardımlaşmanın sonucu
g Yardımseverlik mi? | Yardımsever~🤝 | Yardımsever değil~🚫 | 0:Yaşlı komşunun pazar çantasını taşımak | 0:Arkadaşına ders anlatmak | 0:Kırtasiye kampanyasına katılmak | 0:Kaybolan çocuğu görevliye götürmek | 1:İhtiyaç sahibini görmezden gelmek | 1:Yardımı başa kakmak | 1:Paylaşmamak | 1:Yardım isteyenle alay etmek

#DKAB.4.4.4 k Fatiha suresi sınıfta öğretmen rehberliğinde okunur; oyun surenin anlamını ve özelliklerini tanımayı destekler.
q Fatiha suresi Kur'an-ı Kerim'in kaçıncı suresidir? | 📖 | Birinci | Sonuncu | Onuncu
q Fatiha suresi kaç ayettir? | 🔢 | 7 | 3 | 10
q Fatiha suresi hangi ibadette her rekâtta okunur? | 🕌 | Namazda | Oruçta | Zekâtta
q Fatiha suresinin anlamına göre hamd kime mahsustur? | 🤲 | Âlemlerin Rabbi Allah'a | İnsanlara | Meleklere
q Fatiha suresinde Allah'tan ne istenir? | 🛤️ | Bizi doğru yola iletmesi | Zengin olmak | Oyuncak
q "Yalnız sana kulluk eder, yalnız senden yardım dileriz." cümlesi neyi anlatır? | ☝️ | Yalnızca Allah'a ibadet etmeyi | Herkese ibadet etmeyi | Hiç ibadet etmemeyi
q Fatiha'nın anlamına göre Allah hangi günün sahibidir? | 🌅 | Din (hesap) gününün | Pazar gününün | Doğum gününün
p Fatiha~📖 | Kur'an'ın ilk suresi
p 7 ayet~🔢 | Fatiha'nın uzunluğu
p Âlemlerin Rabbi~🌌 | Allah
p Doğru yol~🛤️ | Fatiha'daki dilek
p Din günü~🌅 | Hesap günü
p Namaz~🕌 | Her rekâtta okunur
s Fatiha suresinin anlamını sırala. | Rahmân ve Rahîm olan Allah'ın adıyla~🌱 | Hamd âlemlerin Rabbi Allah'a mahsustur~🤲 | Yalnız sana kulluk eder, yalnız senden yardım dileriz~☝️ | Bizi doğru yola ilet~🛤️

#DKAB.4.5.1 u
q Kişisel haklardan biri hangisidir? | 🧍 | Yaşama hakkı | Başkasının eşyasını alma hakkı | Kuralları çiğneme hakkı
q Eşyalarımız üzerindeki hakkımıza ne denir? | 🎒 | Mülkiyet hakkı | Eğitim hakkı | Oyun hakkı
q Okula gitmek hangi haktır? | 🏫 | Eğitim hakkı | Mülkiyet hakkı | Seyahat hakkı
q İnancımıza göre ibadet edebilmek hangi haktır? | 🕌 | Din ve vicdan özgürlüğü | Mülkiyet hakkı | Sağlık hakkı
q Kişisel haklarımızı kullanırken neye dikkat ederiz? | ⚖️ | Başkalarının haklarına | Sadece kendimize | Hiçbir şeye
q Dinimiz başkasının hakkına girmeyi nasıl değerlendirir? | 🚫 | Kul hakkı olarak görür, yasaklar | Önemsiz görür | Teşvik eder
q Haklarımızı bir arada düşünürsek hangi sonuca ulaşırız? | 🧩 | Haklar insan onurunu korur | Haklar gereksizdir | Haklar sadece büyüklere aittir
p Yaşama hakkı~❤️ | En temel hak
p Mülkiyet hakkı~🎒 | Eşyalarımız
p Eğitim hakkı~🏫 | Öğrenmek
p Sağlık hakkı~🏥 | Tedavi olmak
p Din ve vicdan özgürlüğü~🕌 | İnanç ve ibadet
p Kul hakkı~🚫 | Başkasının hakkı

#DKAB.4.5.2 u
q Mahremiyet ne demektir? | 🔒 | Kişinin özel alanı ve başkalarının bilmesini istemediği şeyler | Herkese açık bilgi | Bir oyun
q Bir odaya girmeden önce ne yaparız? | 🚪 | Kapıyı çalıp izin isteriz | Hemen gireriz | Bağırarak gireriz
q Arkadaşımızın günlüğünü izinsiz okumak nasıl bir davranıştır? | 📔 | Mahremiyete saygısızlık | Doğru bir davranış | Yardımseverlik
q Birinin fotoğrafını paylaşmadan önce ne yapmalıyız? | 📷 | İzin almalıyız | Hemen paylaşmalıyız | Değiştirmeliyiz
q Başkalarının konuşmalarını gizlice dinlemek nasıl bir davranıştır? | 👂 | Mahremiyeti ihlal etmek | Saygı | Nezaket
q Kur'an-ı Kerim izin almadan başkalarının evine girmek hakkında ne öğütler? | 🏠 | İzin alıp selam vermeden girilmemesini | İstediğimiz gibi girmeyi | Kapıyı kırmayı
q Mahremiyete saygı neden önemlidir? | 🤝 | Güveni ve huzuru korur | Önemi yoktur | Sadece büyükler için önemlidir
p Mahremiyet~🔒 | Özel alan
p İzin istemek~🚪 | Kapıyı çalmak
p Günlük~📔 | İzinsiz okunmaz
p Fotoğraf~📷 | İzinle paylaşılır
p Şifre~🔑 | Gizli tutulur
p Güven~🤝 | Saygının sonucu
g Mahremiyete saygı var mı? | Saygılı~🔒 | Saygısız~🚫 | 0:Kapıyı çalmak | 0:Fotoğraf için izin almak | 0:Telefonu izinsiz karıştırmamak | 0:Sır saklamak | 1:Günlüğü izinsiz okumak | 1:Gizlice dinlemek | 1:İzinsiz fotoğraf paylaşmak | 1:Çantayı karıştırmak

#DKAB.4.5.3 u
q Allah'a karşı sorumluluklarımızdan biri hangisidir? | 🤲 | O'na inanmak ve ibadet etmek | Nimetleri israf etmek | Doğayı kirletmek
q Allah'ın verdiği nimetlere karşı sorumluluğumuz nedir? | 🍞 | Şükretmek ve israf etmemek | Nimetleri küçümsemek | Çöpe atmak
q Bedenimizi korumak neden bir sorumluluktur? | 💪 | Sağlık Allah'ın bize emanetidir | Önemsizdir | Sadece spor için
q Doğayı korumak hangi sorumluluğumuzla ilgilidir? | 🌍 | Yaratılana saygı gösterme sorumluluğu | Hiçbir sorumlulukla | Sadece belediyenin işi
q Namaz kılmak ve oruç tutmak nedir? | 🕌 | İbadettir | Oyundur | Spordur
q Allah'ın emirlerine uymak neyi gösterir? | ☝️ | O'na olan sevgi ve bağlılığımızı | İlgisizliği | Korkuyu sadece
q Sorumluluklarımızı çözümlerken neyi ayırt ederiz? | 🔍 | Allah'a, insanlara ve çevreye karşı sorumlulukları | Sadece oyunları | Hiçbir şeyi
p İman~☝️ | Allah'a inanmak
p İbadet~🕌 | Kulluk görevi
p Şükür~🤲 | Nimetlere karşılık
p Emanet~💪 | Sağlığımız
p Doğa~🌍 | Yaratılana saygı
p İsraf etmemek~🍞 | Nimete saygı

#DKAB.4.5.4 u
q Anne babamıza karşı sorumluluğumuz nedir? | 👨‍👩‍👧 | Onlara saygı göstermek ve yardım etmek | Onları dinlememek | Onlara kaba davranmak
q Komşularımıza karşı sorumluluğumuz nedir? | 🏘️ | Onları rahatsız etmemek ve yardım etmek | Gürültü yapmak | Onları görmezden gelmek
q Bize emanet edilen bir eşyayı ne yaparız? | 🎒 | Korur ve sahibine geri veririz | Kendimize alırız | Kaybederiz
q Doğru sözlü olmak kime karşı sorumluluğumuzdur? | 🤞 | Bütün insanlara | Sadece arkadaşlarımıza | Hiç kimseye
q Yaşlılara karşı sorumluluğumuz nedir? | 👵 | Saygı göstermek ve yardımcı olmak | Onlarla alay etmek | Onları dinlememek
q Arkadaşımızın hakkını yememek nedir? | ⚖️ | Kul hakkına saygı | Gereksiz bir davranış | Haksızlık
q İnsanlara karşı sorumluluklarımızı özetleyen sözcük hangisidir? | 💞 | Saygı ve iyilik | Bencillik | Kayıtsızlık
p Anne baba~👨‍👩‍👧 | Saygı ve itaat
p Komşu~🏘️ | Rahatsız etmemek
p Emanet~🎒 | Korumak ve geri vermek
p Doğruluk~🤞 | Yalan söylememek
p Yaşlılar~👵 | Yardım etmek
p Kul hakkı~⚖️ | Başkasının hakkını yememek
g Sorumluluğa uygun mu? | Uygun~✅ | Uygun değil~❌ | 0:Emaneti geri vermek | 0:Doğru söylemek | 0:Komşuya yardım etmek | 0:Anne babaya saygı göstermek | 1:Yalan söylemek | 1:Kul hakkı yemek | 1:Komşuyu rahatsız etmek | 1:Büyüklere kaba davranmak

#DKAB.4.5.5 k Rabbena duaları sınıfta öğretmen rehberliğinde okunur; oyun duaların anlamını tanımayı destekler.
q "Rabbena" ne demektir? | 🤲 | Rabbimiz | Selam olsun | Teşekkürler
q Rabbena dualarında dünya ve ahiret için ne istenir? | 🌍 | İyilik | Zenginlik | Oyuncak
q Rabbena dualarında anne baba için ne dilenir? | 👨‍👩‍👧 | Bağışlanmaları | Unutulmaları | Uzaklaşmaları
q Rabbena dualarında hangi günde bağışlanma dilenir? | 🌅 | Hesap gününde | Bayram gününde | Doğum gününde
q Rabbena dualarında kimler için bağışlanma dilenir? | 💞 | Kendimiz, anne babamız ve bütün müminler için | Sadece kendimiz için | Hiç kimse için
q Rabbena duaları hangi ibadette okunur? | 🕌 | Namazda | Alışverişte | Oyunda
q Bu duaları okurken nasıl davranırız? | 🙏 | Saygıyla ve anlamını düşünerek | Acele ederek | Gülerek
p Rabbena~🤲 | Rabbimiz
p Dünya ve ahiret~🌍 | İyilik istenir
p Anne baba~👨‍👩‍👧 | Bağışlanma dilenir
p Hesap günü~🌅 | Ahiret
p Müminler~💞 | Bütün inananlar
p Namaz~🕌 | Duaların okunduğu yer
`);
