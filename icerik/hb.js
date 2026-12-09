/* Hayat Bilgisi 1-3. sınıf (HB.1.1.1-4 pilot havuzları data.js içindedir). Taslak: uzman onayı bekliyor. */
BANK.dsl(`
#HB.1.2.1 u
q Sağlıklı büyümek için gece ne yapmalıyız? | 😴 | Erken yatıp uyumalıyız | Geç saate kadar oyun oynamalıyız | Hiç uyumamalıyız
q Kahvaltıda hangisini yemek daha sağlıklıdır? | 🍳 | Peynir, yumurta ve ekmek~🧀 | Şeker ve cips~🍬 | Sadece gazlı içecek~🥤
q Yemekten önce ne yaparız? | 🍽️ | Ellerimizi yıkarız~🧼 | Koşarız~🏃 | Uyuruz~😴
q Dişlerimizi günde en az kaç kez fırçalarız? | 🪥 | 2 kez | Hiç | Haftada 1 kez
q Büyümemize yardım eden hareket hangisidir? | 🤸 | Açık havada oyun oynamak | Bütün gün ekran izlemek | Hep oturmak
q Susadığımızda en iyi içecek hangisidir? | 💧 | Su~💧 | Gazlı içecek~🥤 | Çok şekerli şurup~🍭
q Meyve ve sebze yemek bize ne kazandırır? | 🥕 | Sağlıklı büyürüz | Hasta oluruz | Uykumuz kaçar
q Banyo yapmak neden önemlidir? | 🛁 | Vücudumuzu temiz tutar | Bizi acıktırır | Saçımızı uzatır
p Uyku~😴 | Dinlenmek
p Su~💧 | Susuzluğu gidermek
p Diş fırçası~🪥 | Ağız temizliği
p Sabun~🧼 | El temizliği
p Meyve~🍎 | Vitamin
p Top~⚽ | Hareket etmek
g Sağlıklı mı, sağlıksız mı? | Sağlıklı~💚 | Sağlıksız~🚫 | 0:Meyve yemek~🍎 | 0:Su içmek~💧 | 0:Erken uyumak~😴 | 0:Oyun oynamak~⚽ | 1:Çok şeker yemek~🍬 | 1:Gece geç yatmak~🌙 | 1:Ellerini yıkamamak~🦠 | 1:Bütün gün ekran izlemek~📺
s Sabah hazırlığını sırala. | Uyanırım~⏰ | Yüzümü yıkarım~🚿 | Kahvaltı yaparım~🍳 | Dişlerimi fırçalarım~🪥
s Elimizi yıkama sırası | Elimizi ıslatırız~💧 | Sabunlarız~🧼 | Durularız~🚿 | Kurularız~🧻

#HB.1.2.2 k Kişisel alan sınıfta canlandırma ile çalışılmalı; oyun "hayır" deme ve güvenilir yetişkine söyleme davranışlarını pekiştirir.
q Kişisel alan nedir? | 🫧 | Bedenimizin çevresindeki bize ait alan | Sınıftaki tahta | Okulun bahçesi
q Biri izinsiz sana dokunursa ne dersin? | ✋ | "Hayır, istemiyorum!" derim | Hiçbir şey demem | Gülerim
q Rahatsız olduğun bir durumu kime anlatırsın? | 👩‍🏫 | Güvendiğim bir büyüğe~🤝 | Hiç kimseye~🤐 | Tanımadığım birine~❓
q Arkadaşına sarılmadan önce ne yaparsın? | 🤗 | İzin isterim | Hemen sarılırım | Onu iterim
q Sırada beklerken nasıl durursun? | 🧍 | Arkadaşımla arama biraz mesafe bırakırım | Arkadaşımı iterim | Arkadaşımın sırtına çıkarım
q Tanımadığın biri seni çağırırsa ne yaparsın? | 🚶 | Gitmem, ailemin yanına dönerim | Hemen yanına giderim | Ona adresimi söylerim
q Bedenimizle ilgili karar kime aittir? | 💪 | Bize | Herkese | Yalnızca arkadaşlarımıza
p "Hayır!"~✋ | İstemediğimi söylerim
p Güvendiğim büyük~🧑‍🏫 | Ona anlatırım
p İzin istemek~🙋 | Saygı göstermek
p Mesafe bırakmak~↔️ | Kişisel alana saygı
p Sarılmak~🤗 | Önce sorarım
p Tanımadığım kişi~❓ | Yanına gitmem
g Kişisel alana saygı var mı? | Saygılı~👍 | Saygısız~👎 | 0:Sarılmadan önce sormak~🙋 | 0:Sırada mesafe bırakmak~🧍 | 0:Kapıyı çalıp girmek~🚪 | 0:Eşyayı izin alıp kullanmak~✏️ | 1:İzinsiz dokunmak~🫵 | 1:Arkadaşını itmek~💥 | 1:Çantasını izinsiz karıştırmak~🎒 | 1:Kulağına bağırmak~📢

#HB.1.2.3 u
q Karşıdan karşıya nereden geçeriz? | 🚸 | Yaya geçidinden | Araçların arasından | Köşeden koşarak
q Yayalar için hangi ışık yanınca geçeriz? | 🚦 | Yeşil~🟢 | Kırmızı~🔴 | Sarı~🟡
q Kırmızı ışık ne anlama gelir? | 🔴 | Dur | Geç | Koş
q Yayalar nerede yürür? | 🚶 | Kaldırımda | Yolun ortasında | Araçların arasında
q Otomobilde çocuklar nerede oturur? | 🚗 | Arka koltukta | Sürücünün kucağında | Ön camın önünde
q Araca binince ilk ne yaparız? | 🚙 | Emniyet kemerimizi takarız | Camdan sarkarız | Ayağa kalkarız
q Karşıya geçmeden önce ne yaparız? | 👀 | Sola, sağa, yeniden sola bakarız | Gözümüzü kapatırız | Koşarak geçeriz
q Okul servisinden nasıl ineriz? | 🚌 | Araç tam durunca, sırayla | Araç giderken atlayarak | Arkadaşımızı iterek
p Kırmızı ışık~🔴 | Dur
p Yeşil ışık~🟢 | Geç
p Sarı ışık~🟡 | Hazırlan
p Kaldırım~🚶 | Yaya yolu
p Emniyet kemeri~🚗 | Güvenli yolculuk
p Yaya geçidi~🚸 | Karşıya geçiş yeri
g Güvenli mi, tehlikeli mi? | Güvenli~✅ | Tehlikeli~⚠️ | 0:Yaya geçidinden geçmek~🚸 | 0:Kaldırımda yürümek~🚶 | 0:Emniyet kemeri takmak~🚗 | 0:Yeşil ışıkta geçmek~🟢 | 1:Yolda top oynamak~⚽ | 1:Kırmızıda geçmek~🔴 | 1:Araçların arasından koşmak~🏃 | 1:Camdan sarkmak~🪟
s Karşıdan karşıya geçme sırası | Yaya geçidine gelirim~🚸 | Dururum~✋ | Sola, sağa, yeniden sola bakarım~👀 | Yol boşsa geçerim~🚶

#HB.1.2.4 u
q Acil durumda hangi numarayı ararız? | ☎️ | 112 | 155 | 100
q Deprem anında ne yaparız? | 🌍 | Çök, kapan, tutun | Merdivenden koşarız | Pencereye gideriz
q Evde yangın görürsek ne yaparız? | 🔥 | Bir büyüğe haber veririz, 112'yi ararız | Saklanırız | Su yerine yağ dökeriz
q Kalabalıkta kaybolursan ne yaparsın? | 🧒 | Görevli birine ya da bir güvenlik görevlisine söylerim | Tanımadığım biriyle giderim | Ağlayarak koşarım
q 112'yi aradığımızda ne söyleriz? | 📞 | Ne olduğunu ve adresimizi | Şarkı söyleriz | Hemen kapatırız
q Acil durum numarası ne zaman aranır? | ⚠️ | Gerçekten yardım gerektiğinde | Şaka yapmak için | Canımız sıkılınca
q Okulda yangın alarmı çalınca ne yaparız? | 🔔 | Öğretmenimizi izleyip sakince dışarı çıkarız | Sınıfta saklanırız | Çantamızı toplamaya başlarız
p 112~☎️ | Acil çağrı numarası
p Deprem~🌍 | Çök, kapan, tutun
p Yangın~🔥 | Bir büyüğe haber ver
p Kaybolmak~🧒 | Görevliye söyle
p Toplanma alanı~🟩 | Güvenli buluşma yeri
p Adres~🏠 | Yardım gelsin diye söylenir
g Acil durum mu? | Acil durum~🚨 | Acil değil~🙂 | 0:Evde yangın çıkması~🔥 | 0:Birinin yere düşüp kalkamaması~🩹 | 0:Deprem olması~🌍 | 0:Kalabalıkta kaybolmak~🧒 | 1:Oyuncağın kırılması~🧸 | 1:Kalemin bitmesi~✏️ | 1:Yemeğin soğuması~🍲 | 1:Topun ağaca takılması~⚽
s Deprem anında ne yaparız? | Çök~⬇️ | Kapan~🙇 | Tutun~✊ | Sarsıntı bitince dışarı çık~🚪

#HB.1.3.1 u
q Aile bireyleri birbirine nasıl davranır? | 👨‍👩‍👧 | Sevgi ve saygıyla | Kabaca | Umursamadan
q Annemizin ya da babamızın annesi kimdir? | 👵 | Büyükannemiz (nenemiz, anneannemiz, babaannemiz) | Teyzemiz | Kuzenimiz
q Annemizin kız kardeşi kimdir? | 👩 | Teyzemiz | Halamız | Ablamız
q Babamızın kız kardeşi kimdir? | 👩 | Halamız | Teyzemiz | Yengemiz
q Annemizin erkek kardeşi kimdir? | 👨 | Dayımız | Amcamız | Eniştemiz
q Babamızın erkek kardeşi kimdir? | 👨 | Amcamız | Dayımız | Dedemiz
q Aileler hakkında hangisi doğrudur? | 🏡 | Her aile farklıdır, hepsi değerlidir | Bütün aileler aynıdır | Sadece büyük aileler önemlidir
p Annenin kız kardeşi | Teyze
p Babanın kız kardeşi | Hala
p Annenin erkek kardeşi | Dayı
p Babanın erkek kardeşi | Amca
p Annenin ya da babanın babası | Dede
p Amcanın çocuğu | Kuzen
g Annenin mi, babanın mı akrabası? | Anne tarafı~👩 | Baba tarafı~👨 | 0:Teyze | 0:Dayı | 0:Anneanne | 0:Teyzenin çocuğu | 1:Hala | 1:Amca | 1:Babaanne | 1:Amcanın çocuğu
s Büyüme sırasına göre sırala. | Bebek~👶 | Çocuk~🧒 | Genç~🧑 | Yetişkin~🧔 | Yaşlı~🧓

#HB.1.3.2 k Nezaket kuralları evde uygulamayla kazanılır; oyun doğru davranışı seçmeyi pekiştirir.
q Bir şey isterken hangi sözcüğü kullanırız? | 🙏 | Lütfen | Ver şunu | Hemen
q Biri sana yardım edince ne dersin? | 💐 | Teşekkür ederim | Hiçbir şey demem | Sana ne
q Odasına girmeden önce ne yaparız? | 🚪 | Kapıyı çalarız | Bağırarak gireriz | Kapıyı tekmeleriz
q Sofrada yemeğe nasıl başlarız? | 🍽️ | Herkes oturunca, afiyet olsun diyerek | Herkesten önce kapıp | Ayakta yiyerek
q Büyüklerimiz konuşurken ne yaparız? | 🗣️ | Sözlerini kesmeden dinleriz | Bağırırız | Sözlerini keseriz
q Yanlışlıkla kardeşine çarptın. Ne dersin? | 🙇 | Özür dilerim | Önüne bak | Bir şey olmaz
q Misafir gelince ne yaparız? | 🛋️ | Güler yüzle "Hoş geldiniz" deriz | Odaya kapanırız | Selam vermeyiz
q Yemekten sonra ne deriz? | 😋 | Elinize sağlık | Bu ne böyle | Hiçbir şey demeyiz
p İstemek~🙏 | Lütfen
p Yardım almak~🤝 | Teşekkür ederim
p Hata yapmak~🙇 | Özür dilerim
p Misafir gelmesi~🛋️ | Hoş geldiniz
p Yemeğe başlamak~🍽️ | Afiyet olsun
p Yemek bitince~😋 | Elinize sağlık
g Kibar mı, kaba mı? | Kibar~🌸 | Kaba~🌵 | 0:Lütfen demek | 0:Kapıyı çalmak | 0:Teşekkür etmek | 0:Sırayla konuşmak | 1:Bağırmak | 1:Söz kesmek | 1:Ağzı dolu konuşmak | 1:İzinsiz eşya almak
s Sofra sırası | Ellerimi yıkarım~🧼 | Sofraya otururum~🪑 | Afiyet olsun derim~🍽️ | Yemekten sonra teşekkür ederim~💐

#HB.1.3.3 u
q Evde sana düşen bir görev hangisidir? | 🧸 | Oyuncaklarımı toplamak | Faturaları ödemek | Arabayı sürmek
q Aile içinde görevleri neden paylaşırız? | 🤝 | İşler kolaylaşsın, birbirimize yardım edelim diye | Kimse çalışmasın diye | Kavga edelim diye
q Sofrayı kurarken sen ne yapabilirsin? | 🍽️ | Peçeteleri ve kaşıkları koyabilirim | Ocağı yakabilirim | Bıçakla et kesebilirim
q Kendi yatağını toplamak kimin sorumluluğudur? | 🛏️ | Benim | Yalnızca annemin | Komşunun
q Ödevini yapmak kimin sorumluluğudur? | 📒 | Benim | Babamın | Kardeşimin
q Bitkileri sulamaya yardım etmek nasıl bir davranıştır? | 🪴 | Sorumluluk sahibi bir davranış | Gereksiz bir davranış | Kaba bir davranış
q Sorumluluğunu yapmazsan ne olur? | 🤔 | İşler aksar, aile üzülür | Hiçbir şey olmaz | Herkes sevinir
p Oyuncak~🧸 | Toplamak
p Yatak~🛏️ | Düzeltmek
p Çiçek~🪴 | Sulamak
p Sofra~🍽️ | Kurmaya yardım etmek
p Çanta~🎒 | Hazırlamak
p Kirli çorap~🧦 | Sepete atmak
g Kim yapar? | Ben yapabilirim~🧒 | Büyükler yapar~🧑 | 0:Oyuncak toplamak~🧸 | 0:Çantamı hazırlamak~🎒 | 0:Yatağımı düzeltmek~🛏️ | 0:Çiçek sulamak~🪴 | 1:Araba sürmek~🚗 | 1:Ocakta yemek pişirmek~🍳 | 1:Fatura ödemek~🧾 | 1:Elektrik tamir etmek~🔌
s Okul çantası hazırlama sırası | Ders programına bakarım~📅 | Kitap ve defterlerimi koyarım~📚 | Kalem kutumu koyarım~✏️ | Çantamı kapı yanına bırakırım~🎒

#HB.1.4.1 u
q Ülkemizin adı nedir? | 🇹🇷 | Türkiye | İtalya | Japonya
q Ülkemizin başkenti neresidir? | 🏛️ | Ankara | İstanbul | İzmir
q Ülkemizin üç tarafı neyle çevrilidir? | 🌊 | Denizlerle | Çöllerle | Buzullarla
q Yaşadığımız yerin adresini neden bilmeliyiz? | 🏠 | Kaybolursak ya da yardım gerekirse söyleriz | Kimseye söylemek için | Gerek yoktur
q Köyde yaşayan insanlar çoğunlukla hangi işi yapar? | 🌾 | Tarım ve hayvancılık | Uçak pilotluğu | Metro sürücülüğü
q Şehirlerin özelliği hangisidir? | 🏙️ | Çok sayıda bina ve insan vardır | Hiç araç yoktur | Hiç okul yoktur
q Ülkemizin dili nedir? | 🗣️ | Türkçe | Fransızca | Çince
p Türkiye~🇹🇷 | Ülkemiz
p Ankara~🏛️ | Başkentimiz
p Türkçe~🗣️ | Dilimiz
p Köy~🌾 | Tarlalar ve hayvanlar
p Şehir~🏙️ | Yüksek binalar
p Mahalle~🏘️ | Komşularımızın olduğu yer
g Köyde mi, şehirde mi daha çok görülür? | Köy~🌾 | Şehir~🏙️ | 0:Tarla~🌾 | 0:Ahır~🐄 | 0:Traktör~🚜 | 0:Bahçeli tek katlı ev~🏡 | 1:Yüksek bina~🏢 | 1:Metro~🚇 | 1:Büyük alışveriş merkezi~🛍️ | 1:Trafik ışıkları çok~🚦

#HB.1.4.2 u
q Türk bayrağının renkleri nelerdir? | 🇹🇷 | Kırmızı ve beyaz | Mavi ve sarı | Yeşil ve siyah
q Türk bayrağında hangi şekiller vardır? | 🌙 | Ay ve yıldız | Güneş ve bulut | Kalp ve çiçek
q İstiklâl Marşı'nın şairi kimdir? | ✍️ | Mehmet Akif Ersoy | Yunus Emre | Nasreddin Hoca
q İstiklâl Marşı okunurken nasıl dururuz? | 🧍 | Hazır ol durumunda, saygıyla | Oturarak | Konuşarak
q Bayrağımızı nasıl korumalıyız? | 🇹🇷 | Yere düşürmeden, temiz ve saygıyla | Oyuncak gibi kullanarak | Yırtarak
q Bayrağımız neyin simgesidir? | 🇹🇷 | Bağımsızlığımızın ve vatanımızın | Bir oyunun | Bir takımın
q İstiklâl Marşı'nın anlamı nedir? | 🎶 | Bağımsızlık Marşı | Çocuk Şarkısı | Ninni
p Kırmızı~🟥 | Bayrağımızın zemin rengi
p Beyaz~⬜ | Ay ve yıldızın rengi
p Mehmet Akif Ersoy~✍️ | İstiklâl Marşı'nın şairi
p İstiklâl~🎶 | Bağımsızlık
p Hazır ol~🧍 | Marş okunurken duruş
p Ay yıldız~🌙 | Bayrağımızdaki şekiller
g Saygılı davranış mı? | Saygılı~🇹🇷 | Saygısız~🚫 | 0:Marşta hazır ol durmak | 0:Bayrağı temiz tutmak | 0:Marşı birlikte okumak | 0:Bayrağı yüksekte asmak | 1:Marş okunurken konuşmak | 1:Bayrağı yere atmak | 1:Marşta oturmak | 1:Bayrağı yırtmak

#HB.1.4.3 u
q Mustafa Kemal nerede doğmuştur? | 📍 | Selanik | Ankara | İzmir
q Mustafa Kemal'in annesinin adı nedir? | 👩 | Zübeyde Hanım | Makbule Hanım | Latife Hanım
q Mustafa Kemal'in babasının adı nedir? | 👨 | Ali Rıza Efendi | Mehmet Efendi | Ahmet Bey
q Mustafa Kemal hangi yıl doğmuştur? | 📅 | 1881 | 1923 | 1938
q Atatürk 23 Nisan'ı kimlere armağan etmiştir? | 🎈 | Çocuklara | Askerlere | Öğretmenlere
q Türkiye Cumhuriyeti'nin kurucusu kimdir? | 🇹🇷 | Mustafa Kemal Atatürk | Mehmet Akif Ersoy | Mimar Sinan
q Mustafa Kemal'in kız kardeşinin adı nedir? | 👧 | Makbule | Zübeyde | Ayşe
p Selanik~📍 | Doğduğu şehir
p Zübeyde Hanım~👩 | Annesi
p Ali Rıza Efendi~👨 | Babası
p Makbule~👧 | Kız kardeşi
p 1881~📅 | Doğum yılı
p 23 Nisan~🎈 | Çocuklara armağanı
s Atatürk'ün hayatından olayları sırala. | Selanik'te doğdu~👶 | Okula başladı~🏫 | Kurtuluş Savaşı'nı yönetti~⚔️ | Cumhuriyeti kurdu~🇹🇷

#HB.1.4.4 k Duygular sınıfta paylaşılarak ifade edilir; oyun gün ve bayramları tanımayı destekler.
q Çocuklara armağan edilen bayram hangisidir? | 🎈 | 23 Nisan Ulusal Egemenlik ve Çocuk Bayramı | 30 Ağustos Zafer Bayramı | 29 Ekim Cumhuriyet Bayramı
q Cumhuriyet Bayramı hangi gün kutlanır? | 🇹🇷 | 29 Ekim | 23 Nisan | 19 Mayıs
q 19 Mayıs hangi bayramdır? | 🏃 | Atatürk'ü Anma, Gençlik ve Spor Bayramı | Çocuk Bayramı | Zafer Bayramı
q Zafer Bayramı hangi gün kutlanır? | 🎖️ | 30 Ağustos | 29 Ekim | 1 Ocak
q Bayram kutlamalarında genellikle ne hissederiz? | 😊 | Sevinç ve gurur | Korku | Öfke
q Bayramlarda okulumuzu nasıl süsleriz? | 🇹🇷 | Bayraklarla | Çöplerle | Hiç süslemeyiz
q Millî bayramlarda hangi marşı hep birlikte okuruz? | 🎶 | İstiklâl Marşı | Ninni | Tekerleme
p 23 Nisan~🎈 | Ulusal Egemenlik ve Çocuk Bayramı
p 19 Mayıs~🏃 | Gençlik ve Spor Bayramı
p 30 Ağustos~🎖️ | Zafer Bayramı
p 29 Ekim~🇹🇷 | Cumhuriyet Bayramı
p Bayrak~🇹🇷 | Bayramda evleri süsler
p Gösteri~💃 | Okulda yapılan kutlama
s Bayramları yıl içindeki sırasına göre diz (Ocak'tan başla). | 23 Nisan~🎈 | 19 Mayıs~🏃 | 30 Ağustos~🎖️ | 29 Ekim~🇹🇷

#HB.1.4.5 k Duygular sınıfta paylaşılarak ifade edilir; oyun dinî gün ve bayramları tanımayı destekler.
q Dinî bayramlarımız hangileridir? | 🌙 | Ramazan Bayramı ve Kurban Bayramı | 23 Nisan ve 29 Ekim | Yılbaşı ve Doğum günü
q Bayramda büyüklerimize ne yaparız? | 🤲 | Onları ziyaret eder, bayramlarını kutlarız | Onları unuturuz | Kapıyı açmayız
q Ramazan Bayramı'nın diğer adı nedir? | 🍬 | Şeker Bayramı | Çocuk Bayramı | Zafer Bayramı
q Bayramda insanlar birbirine ne der? | 💬 | "Bayramınız mübarek olsun" | "Hoşça kal" | "Günaydın"
q Bayramlarda nasıl duygular yaşarız? | 😊 | Sevinç ve paylaşma | Kıskançlık | Korku
q Bayramlarda küs olanlar ne yapar? | 🤝 | Barışır | Daha çok küser | Hiç konuşmaz
q Kurban Bayramı'nda yapılan güzel davranış hangisidir? | 🤲 | İhtiyacı olanlarla paylaşmak | Komşuları unutmak | Kavga etmek
p Ramazan Bayramı~🍬 | Şeker Bayramı
p Kurban Bayramı~🤲 | Paylaşma
p Bayramlaşmak~🤝 | Bayramı kutlamak
p Ziyaret~🏠 | Büyükleri görmeye gitmek
p Barışmak~🕊️ | Küslüğü bitirmek
p Paylaşmak~🎁 | İhtiyacı olana yardım
g Bayram davranışı mı? | Bayramda yapılır~🎉 | Uygun değil~🚫 | 0:Büyükleri ziyaret etmek | 0:Bayramlaşmak | 0:Küslerin barışması | 0:Paylaşmak | 1:Kimseyi aramamak | 1:Küs kalmak | 1:Bencil davranmak | 1:Misafiri kapıda bekletmek

#HB.1.5.1 u
q Hangisi canlıdır? | 🌱 | Ağaç~🌳 | Taş~🪨 | Su~💧
q Hangisi cansızdır? | 🪨 | Kaya~🪨 | Kedi~🐈 | Çiçek~🌷
q Canlılar nelere ihtiyaç duyar? | 🌞 | Su, hava ve besine | Sadece taşa | Hiçbir şeye
q Bitkiler nasıl beslenir? | 🌻 | Güneş ışığı, su ve topraktan yararlanarak | Et yiyerek | Hiç beslenmez
q Doğayı gözlemlerken neyi kullanırız? | 🔍 | Duyu organlarımızı | Sadece telefonu | Hiçbir şeyi
q Hangisi bir hayvanın yaşam alanıdır? | 🐦 | Yuva | Buzdolabı | Kalem kutusu
q Doğada gördüğümüz bir böceğe nasıl davranırız? | 🐞 | Zarar vermeden izleriz | Ezeriz | Kutuya hapsederiz
p Kuş~🐦 | Yuva
p Arı~🐝 | Kovan
p Balık~🐟 | Deniz
p Tavşan~🐇 | Yuva (in)
p Ağaç~🌳 | Bitki
p Kaya~🪨 | Cansız varlık
g Canlı mı, cansız mı? | Canlı~🌱 | Cansız~🪨 | 0:Kedi~🐈 | 0:Ağaç~🌳 | 0:Kelebek~🦋 | 0:Mantar~🍄 | 1:Taş~🪨 | 1:Bulut~☁️ | 1:Su~💧 | 1:Kum~⏳
s Bir bitkinin büyümesini sırala. | Tohum~🌰 | Filiz~🌱 | Fide~🪴 | Çiçekli bitki~🌻

#HB.1.5.2 u
q Hangisi ısı ve ışık verir? | ☀️ | Güneş | Ay | Dünya
q Biz hangi gök cisminde yaşıyoruz? | 🌍 | Dünya | Ay | Güneş
q Gece gökyüzünde parlayan, Dünya'nın çevresinde dolanan gök cismi hangisidir? | 🌙 | Ay | Güneş | Bulut
q Hangisi en büyüktür? | 📏 | Güneş~☀️ | Dünya~🌍 | Ay~🌙
q Hangisi en küçüktür? | 📏 | Ay~🌙 | Dünya~🌍 | Güneş~☀️
q Güneş'e neden çıplak gözle bakmamalıyız? | 😎 | Gözlerimize zarar verir | Güneş söner | Güneş küçülür
q Dünya'nın şekline en çok hangisi benzer? | ⚽ | Top | Kare | Üçgen
p Güneş~☀️ | Isı ve ışık verir
p Dünya~🌍 | Üzerinde yaşarız
p Ay~🌙 | Dünya'nın çevresinde dolanır
p Gündüz~🌞 | Güneş görünür
p Gece~🌃 | Ay ve yıldızlar görünür
p Yıldız~⭐ | Gece parlar
s Küçükten büyüğe sırala. | Ay~🌙 | Dünya~🌍 | Güneş~☀️

#HB.1.5.3 u
q Yerin sarsılmasına ne ad verilir? | 🌍 | Deprem | Sel | Çığ
q Çok yağmur yağınca suların taşmasına ne denir? | 🌊 | Sel | Deprem | Kuraklık
q Dağdan büyük kar kütlesinin kaymasına ne denir? | 🏔️ | Çığ | Sel | Fırtına
q Ormanda ağaçların yanmasına ne denir? | 🔥 | Orman yangını | Dolu | Sis
q Toprağın yamaçtan kaymasına ne denir? | ⛰️ | Heyelan | Çığ | Deprem
q Çok güçlü rüzgâra ne denir? | 🌪️ | Fırtına | Çiğ | Gökkuşağı
q Afetlere karşı ne yapmalıyız? | 🎒 | Önceden hazırlıklı olmalıyız | Hiç düşünmemeliyiz | Korkup saklanmalıyız
p Deprem~🌍 | Yer sarsılır
p Sel~🌊 | Sular taşar
p Çığ~🏔️ | Kar kayar
p Heyelan~⛰️ | Toprak kayar
p Yangın~🔥 | Ağaçlar yanar
p Fırtına~🌪️ | Rüzgâr çok sert eser
g Su ile mi ilgili? | Su ya da kar ile ilgili~💧 | Su ile ilgisi yok~🌍 | 0:Sel~🌊 | 0:Çığ~🏔️ | 0:Su baskını~🏠 | 0:Kar fırtınası~❄️ | 1:Deprem~🌍 | 1:Orman yangını~🔥 | 1:Heyelan~⛰️ | 1:Kuraklık~🏜️

#HB.1.5.4 u
q Kâğıt atıkları hangi kutuya atarız? | 📄 | Kâğıt geri dönüşüm kutusuna | Cam kutusuna | Doğaya
q Plastik şişeyi nereye atarız? | 🧴 | Plastik geri dönüşüm kutusuna | Bahçeye | Denize
q Cam şişeyi nereye atarız? | 🍾 | Cam geri dönüşüm kutusuna | Kâğıt kutusuna | Yola
q Atık piller nereye atılır? | 🔋 | Atık pil kutusuna | Çöpe | Toprağa
q Geri dönüşüm neden önemlidir? | ♻️ | Doğayı korur, kaynakları boşa harcamayız | Daha çok çöp olur | Önemi yoktur
q Meyve kabukları ne olabilir? | 🍌 | Kompost yapılıp toprağa gübre olur | Cama dönüşür | Pil olur
q Metal içecek kutusu nereye atılır? | 🥫 | Metal geri dönüşüm kutusuna | Kâğıt kutusuna | Ormana
p Gazete~📰 | Kâğıt kutusu
p Su şişesi~🧴 | Plastik kutusu
p Kavanoz~🫙 | Cam kutusu
p Konserve kutusu~🥫 | Metal kutusu
p Pil~🔋 | Atık pil kutusu
p Elma kabuğu~🍎 | Kompost
g Kâğıt mı, plastik mi? | Kâğıt~📄 | Plastik~🧴 | 0:Gazete~📰 | 0:Karton kutu~📦 | 0:Dergi~📖 | 0:Eski defter~📒 | 1:Su şişesi~🧴 | 1:Yoğurt kabı~🥛 | 1:Plastik poşet~🛍️ | 1:Şampuan şişesi~🧴

#HB.1.6.1 k Soru sorma sınıfta yaşanarak gelişir; oyun bilimsel merakı ve soru sözcüklerini pekiştirir.
q Merak ettiğimizi öğrenmek için ne yaparız? | 🤔 | Soru sorarız | Susarız | Uyuruz
q Hangisi bir soru sözcüğüdür? | ❓ | Neden | Güzel | Koştu
q Bilim insanları ne yapar? | 🔬 | Gözlem ve deney yaparak araştırır | Sadece uyur | Hiç soru sormaz
q Gözlem yaparken neyi kullanırız? | 👀 | Duyularımızı | Sadece hayalimizi | Hiçbir şeyi
q "Gökyüzü neden mavi?" nasıl bir sorudur? | 🌤️ | Bilimle ilgili merak sorusu | Şarkı sözü | Tekerleme
q Büyüteç ne işe yarar? | 🔍 | Küçük şeyleri büyük gösterir | Ses çıkarır | Işık söndürür
q Merak ettiğimiz bir soruyu kime sorabiliriz? | 👩‍🏫 | Öğretmenimize ve ailemize | Hiç kimseye | Sadece oyuncağımıza
p Büyüteç~🔍 | Küçükleri büyütür
p Mıknatıs~🧲 | Demiri çeker
p Termometre~🌡️ | Sıcaklığı ölçer
p Mikroskop~🔬 | Çok küçükleri gösterir
p Dürbün~🔭 | Uzakları gösterir
p Neden?~❓ | Sebebi sorar
s Bir merakın peşinden gitme sırası | Merak ederim~🤔 | Soru sorarım~❓ | Gözlem yaparım~🔍 | Öğrendiğimi anlatırım~🗣️

#HB.1.6.2 k Soru sorma sınıfta yaşanarak gelişir; oyun teknolojik ürünleri ve ne işe yaradıklarını tanımayı destekler.
q Hangisi teknolojik bir üründür? | 🔌 | Buzdolabı~🧊 | Taş~🪨 | Yaprak~🍃
q Çamaşır makinesi ne işe yarar? | 🧺 | Çamaşırları yıkar | Yemek pişirir | Saçı kurutur
q Telefon ne işe yarar? | 📱 | Uzaktakilerle konuşmamızı sağlar | Yemek yapar | Ekmek pişirir
q Teknolojik ürünleri kullanırken nelere dikkat ederiz? | ⚠️ | Büyüklerin izniyle ve güvenli kullanırız | Prizle oynarız | Islak elle tutarız
q Ampul ne işe yarar? | 💡 | Ortamı aydınlatır | Isıtır ve pişirir | Müzik çalar
q Bilgisayarı uzun süre kullanmak bize nasıl etki eder? | 💻 | Gözlerimizi yorar | Bizi hiç yormaz | Boyumuzu uzatır
q Teknoloji ile ilgili hangisi bir merak sorusudur? | ❓ | Telefon sesimizi nasıl iletir? | Telefon kırmızı mı? | Telefon güzel mi?
p Buzdolabı~🧊 | Yiyecekleri soğuk tutar
p Fırın~♨️ | Yemek pişirir
p Ampul~💡 | Aydınlatır
p Telefon~📱 | Haberleşmeyi sağlar
p Saç kurutma makinesi~💨 | Saçı kurutur
p Süpürge~🧹 | Temizlik yapar
g Elektrikle mi çalışır? | Elektrikle çalışır~🔌 | Elektrik gerekmez~🍃 | 0:Buzdolabı~🧊 | 0:Ampul~💡 | 0:Bilgisayar~💻 | 0:Çamaşır makinesi~🧺 | 1:Kalem~✏️ | 1:Makas~✂️ | 1:Bisiklet~🚲 | 1:Kitap~📘

#HB.1.6.3 k Soru sorma sınıfta yaşanarak gelişir; oyun sanat dallarını tanımayı destekler.
q Resim yapan kişiye ne denir? | 🎨 | Ressam | Aşçı | Pilot
q Müzik besteleyen kişiye ne denir? | 🎼 | Besteci | Terzi | Fırıncı
q Heykel yapan kişiye ne denir? | 🗿 | Heykeltıraş | Doktor | Çiftçi
q Sahnede rol yapan kişiye ne denir? | 🎭 | Oyuncu | Postacı | Bahçıvan
q Hangisi bir sanat dalıdır? | 🎨 | Resim | Çamaşır yıkama | Uyumak
q Tiyatroya gittiğimizde nasıl davranırız? | 🎭 | Sessizce izleriz, sonunda alkışlarız | Yüksek sesle konuşuruz | Sahneye çıkarız
q Sanatla ilgili hangisi bir merak sorusudur? | ❓ | Renkler nasıl karıştırılır? | Fırça kaç kilo? | Boya yenir mi?
p Ressam~🎨 | Resim
p Müzisyen~🎻 | Müzik
p Heykeltıraş~🗿 | Heykel
p Oyuncu~🎭 | Tiyatro
p Dansçı~💃 | Dans
p Şair~✍️ | Şiir
g Görerek mi, dinleyerek mi? | Görerek~👀 | Dinleyerek~👂 | 0:Resim~🖼️ | 0:Heykel~🗿 | 0:Fotoğraf~📷 | 0:Mimari yapı~🕌 | 1:Şarkı~🎵 | 1:Türkü~🎶 | 1:Piyano dinletisi~🎹 | 1:Marş~🎺

#HB.2.1.1 u
q Planlı olmak bize ne kazandırır? | 📅 | İşlerimizi zamanında bitiririz | Hep geç kalırız | Her şeyi unuturuz
q Ödevini zamanında yapmak için ne yapmalısın? | 📝 | Bir zaman planı hazırlamalıyım | Son dakikaya bırakmalıyım | Hiç düşünmemeliyim
q Planlı bir öğrenci okul çantasını ne zaman hazırlar? | 🎒 | Akşamdan | Sabah okul kapısında | Hiç hazırlamaz
q Günlük plan yaparken nelere yer veririz? | 🗓️ | Ders, oyun, dinlenme ve uykuya | Sadece oyuna | Sadece ekran izlemeye
q Planlı olmayan biri hangi sorunu yaşayabilir? | ⏰ | Okula geç kalabilir | Daha çok dinlenir | İşlerini erken bitirir
q Plan yaptıktan sonra ne yaparız? | ✅ | Plana uymaya çalışırız | Planı hemen unuturuz | Planı yırtarız
q Oyun ve ders arasında denge nasıl kurulur? | ⚖️ | İkisine de zaman ayırarak | Sadece oyun oynayarak | Hiç oyun oynamayarak
p Ajanda~📒 | Planlarımızı yazarız
p Takvim~🗓️ | Günleri gösterir
p Saat~⏰ | Zamanı gösterir
p Plan~📋 | Yapılacakların sırası
p Dinlenme~😌 | Yorgunluğu giderir
p Hazırlık~🎒 | Akşamdan çanta
g Planlı mı, plansız mı? | Planlı~📅 | Plansız~🌀 | 0:Çantasını akşamdan hazırlamak | 0:Ödevini zamanında yapmak | 0:Erken yatmak için saat kurmak | 0:Yapılacaklar listesi yazmak | 1:Ödevi son dakikaya bırakmak | 1:Sabah kitabını aramak | 1:Okula geç kalmak | 1:Ne yapacağını bilmemek
s Okul sonrası planını sırala. | Eve gelip dinlenirim~🏠 | Ödevimi yaparım~📝 | Oyun oynarım~⚽ | Çantamı hazırlarım~🎒 | Uyurum~😴

#HB.2.1.2 k İletişim sınıfta uygulamayla gelişir; oyun etkili iletişim kurallarını tanımayı destekler.
q Arkadaşın konuşurken ne yaparsın? | 👂 | Göz teması kurup dinlerim | Sözünü keserim | Başka yere bakarım
q Derste söz almak için ne yaparız? | ✋ | Parmak kaldırırız | Bağırırız | Sıraya vururuz
q Bir arkadaşınla anlaşamadığında ne yaparsın? | 🗣️ | Sakin bir sesle düşüncemi söylerim | Bağırırım | Küserim
q Etkili iletişimde ses tonumuz nasıl olmalı? | 🔉 | Anlaşılır ve sakin | Çok yüksek | Fısıltı gibi
q "Bence…" diye başlayan cümle neyi anlatır? | 💭 | Kendi düşüncemi | Bir emri | Bir şarkıyı
q Öğretmenine bir şey sormak istiyorsun. Nasıl sorarsın? | 🙋 | "Öğretmenim, sorabilir miyim?" diyerek | Bağırarak | Arkadaşımı dürterek
q Karşımızdakini anladığımızı nasıl gösteririz? | 🙂 | Başımızı sallayıp soru sorarak | Esneyerek | Arkamızı dönerek
p Dinlemek~👂 | Göz teması kurmak
p Söz almak~✋ | Parmak kaldırmak
p Kibar istek~🙏 | Lütfen demek
p Teşekkür~💐 | Yardım edene söylenir
p Özür~🙇 | Hata yapınca söylenir
p Sakin ses~🔉 | Anlaşılır konuşma
g Etkili iletişim mi? | Etkili~💬 | Etkisiz~🚫 | 0:Göz teması kurmak | 0:Sırayla konuşmak | 0:Sakin sesle konuşmak | 0:Soru sorarak anlamak | 1:Söz kesmek | 1:Bağırmak | 1:Telefonla oynarken dinlemek | 1:Alay etmek

#HB.2.1.3 k Arkadaşlık ilişkileri sınıfta yaşanarak düzenlenir; oyun olumlu ve olumsuz davranışları ayırt etmeyi destekler.
q İyi bir arkadaş nasıl davranır? | 🤝 | Yardımlaşır ve paylaşır | Alay eder | Hep kendi bilir
q Arkadaşınla küsünce ne yaparsın? | 🕊️ | Konuşup barışırım | Herkese şikâyet ederim | Hiç konuşmam
q Arkadaşın oyunda kaybetti. Ne dersin? | 🙂 | "Bir dahakine sen kazanırsın" | "Sen hiç kazanamazsın" | Gülerim
q Arkadaşlığı bozan davranış hangisidir? | 💔 | Sır tutmamak ve alay etmek | Yardım etmek | Paylaşmak
q Yeni gelen bir öğrenciye nasıl davranırsın? | 👋 | Oyuna davet ederim | Onu görmezden gelirim | Ona lakap takarım
q Arkadaşının eşyasını kullanmak istersen ne yaparsın? | ✏️ | İzin isterim | Habersiz alırım | Saklarım
q Arkadaşın üzgünse ne yaparsın? | 😢 | Yanına gidip neyi olduğunu sorarım | Onunla dalga geçerim | Uzaklaşırım
p Paylaşmak~🍎 | Arkadaşlığı güçlendirir
p Alay etmek~😝 | Arkadaşı üzer
p Özür dilemek~🙇 | Barışmayı kolaylaştırır
p Yardım etmek~🤝 | Dostluğu artırır
p İzin istemek~🙋 | Saygıyı gösterir
p Teselli etmek~🤗 | Üzgün arkadaşa iyi gelir
g Arkadaşlığı güçlendirir mi? | Güçlendirir~💚 | Zayıflatır~💔 | 0:Paylaşmak | 0:Yardım etmek | 0:Sözünü tutmak | 0:Özür dilemek | 1:Alay etmek | 1:Lakap takmak | 1:Yalan söylemek | 1:Oyundan dışlamak

#HB.2.1.4 k Karar alma sınıf içinde uygulanarak öğrenilir; oyun ortak karar verme yollarını tanımayı destekler.
q Sınıfta ortak bir karar alırken ne yaparız? | 🗳️ | Herkesin fikrini dinleriz | Sadece birinin dediğini yaparız | Kimseye sormayız
q Oylama sonucunda hangi seçenek kabul edilir? | ✋ | En çok oy alan | En az oy alan | Kimsenin istemediği
q Kararımız kabul edilmezse ne yaparız? | 🙂 | Çoğunluğun kararına saygı duyarız | Küseriz | Bağırırız
q Sınıf başkanını nasıl seçeriz? | 🗳️ | Seçim yaparak | Kura çekmeden öğretmen seçer | En güçlü olan olur
q Grup çalışmasında görevleri nasıl paylaşırız? | 🧩 | Herkese bir görev vererek | Tek kişi her şeyi yapar | Kimse bir şey yapmaz
q Bir arkadaşımız fikrini söylerken ne yaparız? | 👂 | Saygıyla dinleriz | Güleriz | Sözünü keseriz
q Sınıf kurallarını kim belirler? | 📜 | Öğretmen ve öğrenciler birlikte | Yalnızca bir öğrenci | Hiç kimse
p Oylama~🗳️ | Seçim yapmanın yolu
p Çoğunluk~✋ | En çok oyu alan
p Fikir~💡 | Düşüncemiz
p Görev paylaşımı~🧩 | Grup çalışması
p Sınıf başkanı~🎖️ | Seçimle belirlenir
p Saygı~🙂 | Farklı fikirleri dinlemek
s Sınıfta oylama sırası | Seçenekleri belirleriz~📝 | Herkes fikrini söyler~🗣️ | Oy veririz~🗳️ | Oyları sayarız~🔢 | Sonuca uyarız~✅

#HB.2.2.1 u
q Hangisi sağlıklı bir alışkanlıktır? | 💚 | Her gün meyve yemek | Her gün cips yemek | Gece geç yatmak
q Uzun süre ekran karşısında kalmak hangisine yol açar? | 📺 | Göz yorgunluğuna | Daha iyi uykuya | Güçlü kaslara
q Düzenli spor yapmak neyi sağlar? | 🏃 | Bedenimizin güçlenmesini | Hastalanmamızı | Yorgun kalmamızı
q Ellerimizi neden sık sık yıkarız? | 🧼 | Mikroplardan korunmak için | Ellerimiz büyüsün diye | Su harcamak için
q Hangisi sağlıksız bir alışkanlıktır? | 🚫 | Öğün atlamak | Su içmek | Sebze yemek
q Uykusuz kalan bir çocuk ertesi gün nasıl olur? | 😴 | Yorgun ve dikkatsiz | Çok dinç | Daha uzun boylu
q Dengeli beslenmek ne demektir? | 🥗 | Her besin grubundan yeterince yemek | Sadece tatlı yemek | Hiç yememek
p Spor~🏃 | Güçlü kaslar
p Uyku~😴 | Dinlenmiş beden
p Su~💧 | Vücudun ihtiyacı
p El yıkama~🧼 | Mikroplardan korunma
p Ekran~📺 | Süresi sınırlı olmalı
p Kahvaltı~🍳 | Güne enerjiyle başlamak
g Sağlıklı alışkanlık mı? | Sağlıklı~💚 | Sağlıksız~🚫 | 0:Düzenli uyumak | 0:Kahvaltı yapmak | 0:Spor yapmak | 0:Su içmek | 1:Çok tatlı yemek | 1:Gece geç yatmak | 1:Saatlerce ekran izlemek | 1:Öğün atlamak

#HB.2.2.2 u
q İnternette tanımadığın biri adresini sorarsa ne yaparsın? | 🌐 | Söylemem, aileme haber veririm | Hemen söylerim | Fotoğrafımı da gönderirim
q Şifreni kimlerle paylaşabilirsin? | 🔑 | Sadece ailemle | Tüm arkadaşlarımla | İnternette herkesle
q Çevrim içi bir oyunda rahatsız edici bir mesaj aldın. Ne yaparsın? | 💬 | Cevap vermem, bir büyüğe gösteririm | Cevap yazarım | Kimseye söylemem
q İnternette bir şey indirmeden önce ne yaparız? | ⬇️ | Ailemize sorarız | Hemen indiririz | Arkadaşa göndeririz
q Hangisi kişisel bilgidir? | 🪪 | Ev adresim | En sevdiğim renk | Hava durumu
q Ekranda uzun süre kalmamak için ne yaparız? | ⏰ | Aile ile süre belirleriz | Gece boyu oynarız | Hiç ara vermeyiz
q İnternette gördüğümüz her bilgi doğru mudur? | 🤔 | Hayır, büyüklere danışarak kontrol ederiz | Evet, hepsi doğrudur | Sadece reklamlar doğrudur
p Şifre~🔑 | Gizli tutulur
p Adres~🏠 | Paylaşılmaz
p Rahatsız edici mesaj~💬 | Büyüğe gösterilir
p Ekran süresi~⏰ | Sınırlı olmalı
p Bilinmeyen bağlantı~🔗 | Tıklanmaz
p Aile~👨‍👩‍👧 | İlk danışılacak kişiler
g Paylaşılır mı? | Paylaşılabilir~👍 | Paylaşılmaz~🔒 | 0:En sevdiğim renk | 0:Sevdiğim çizgi film | 0:Hayvan çizimim | 0:Sevdiğim oyun | 1:Ev adresim | 1:Şifrem | 1:Telefon numaram | 1:Okulumun adı ve sınıfım

#HB.2.2.3 u
q Dur levhasının şekli nasıldır? | 🛑 | Sekizgen | Üçgen | Daire
q Uyarı levhaları genellikle hangi şekildedir? | ⚠️ | Üçgen | Sekizgen | Yıldız
q Yasaklama levhaları genellikle hangi şekildedir? | ⛔ | Daire | Üçgen | Kare
q Bilgi veren levhalar genellikle hangi renktedir? | 🟦 | Mavi | Siyah | Mor
q İçinde iki çocuk resmi olan üçgen levha neyi gösterir? | 🚸 | Okul geçidi | Hastane | Benzinlik
q "P" harfli mavi levha neyi gösterir? | 🅿️ | Park yeri | Polis | Pazar
q "H" harfli levha neyi gösterir? | 🏥 | Hastane | Hamam | Havuz
p Dur levhası~🛑 | Sekizgen ve kırmızı
p Okul geçidi~🚸 | Yavaşla, çocuklar var
p Park yeri~🅿️ | Araç bırakılır
p Hastane~🏥 | H harfi
p Girilmez~⛔ | Bu yöne gidilmez
p Bisiklet yolu~🚲 | Bisikletliler için
g Şekline göre levhalar | Üçgen uyarı levhası~⚠️ | Daire yasak levhası~⛔ | 0:Okul geçidi~🚸 | 0:Kaygan yol~🛣️ | 0:Yol çalışması~🚧 | 0:Hayvan çıkabilir~🐄 | 1:Girilmez~⛔ | 1:Bisiklet giremez~🚳 | 1:Yayalar giremez~🚷 | 1:Park etmek yasak~🚫

#HB.2.2.4 k Yetkililerle iletişim canlandırmayla çalışılmalı; oyun doğru bilgileri sırayla vermeyi pekiştirir.
q 112 aranınca önce ne söylenir? | 📞 | Ne olduğu | En sevdiğim yemek | Oyuncaklarım
q Görevliye adresimizi neden söyleriz? | 🏠 | Yardım doğru yere gelsin diye | Oyun olsun diye | Gerek yok
q Görevliyle konuşurken nasıl konuşuruz? | 🔉 | Sakin ve açık | Bağırarak ve hızlı | Hiç konuşmadan
q Görevli telefonu kapatmanı söyleyene kadar ne yaparsın? | ☎️ | Hatta beklerim | Hemen kapatırım | Başkasını ararım
q Acil durumda kimden yardım isteriz? | 👮 | Polis, itfaiyeci ya da sağlık görevlisinden | Tanımadığım herhangi birinden | Hiç kimseden
q Hangi durumda 112 aranır? | 🚑 | Biri yaralandığında | Ödevim bitmediğinde | Canım sıkıldığında
q Acil numarayı şaka için aramak neden yanlıştır? | 🚫 | Gerçek ihtiyacı olanların yardımı gecikir | Telefon bozulur | Numara değişir
p Ne oldu?~❓ | Olayı anlatırım
p Nerede?~📍 | Adresi söylerim
p Kim?~🧑 | Adımı söylerim
p Sakin ses~🔉 | Anlaşılır konuşma
p 112~☎️ | Acil çağrı
p Beklemek~⏳ | Görevli söyleyene kadar
s 112'yi arayınca konuşma sırası | 112'yi ararım~📞 | Ne olduğunu söylerim~❓ | Adresi söylerim~📍 | Soruları cevaplarım~🗣️ | Görevli söyleyince kapatırım~☎️

#HB.2.3.1 u
q Aile bize neler sağlar? | 🏡 | Sevgi, güven ve bakım | Sadece oyuncak | Hiçbir şey
q Ailemizde sorun olunca ne yaparız? | 🗣️ | Konuşarak çözeriz | Kapıyı çarparız | Kimseyle konuşmayız
q Aile bireyleri birbirine nasıl destek olur? | 🤝 | Yardımlaşarak | Kıskanarak | Kavga ederek
q Aile neden önemlidir? | 💞 | Bizi korur ve büyütür | Önemli değildir | Sadece yemek yapar
q Ailecek yapılabilecek güzel etkinlik hangisidir? | 🧺 | Birlikte piknik yapmak | Herkesin odasına kapanması | Hiç konuşmamak
q Büyükanne ve büyükbabalarımıza nasıl davranırız? | 👵 | Saygı ve sevgiyle | Umursamadan | Kabaca
q Aile içinde güven nasıl oluşur? | 🤞 | Doğru söyleyerek ve sözümüzü tutarak | Yalan söyleyerek | Sır saklamayarak
p Sevgi~💞 | Aileyi bağlar
p Güven~🤞 | Doğru söylemek
p Yardımlaşma~🤝 | İşleri kolaylaştırır
p Saygı~🙇 | Büyüklerimize
p Bakım~🍼 | Küçüklere
p Konuşmak~🗣️ | Sorunları çözer
g Aileyi güçlendirir mi? | Güçlendirir~💚 | Zayıflatır~💔 | 0:Birlikte sofraya oturmak | 0:Yardımlaşmak | 0:Doğru söylemek | 0:Birlikte oyun oynamak | 1:Hiç konuşmamak | 1:Yalan söylemek | 1:Sürekli kavga etmek | 1:Sözünü tutmamak

#HB.2.3.2 k Nezaket kuralları toplum içinde uygulanarak kazanılır; oyun doğru davranışı seçmeyi pekiştirir.
q Toplu taşımada yaşlı birini görünce ne yaparız? | 🚌 | Yerimizi veririz | Görmezden geliriz | Çantamızı koltuğa koyarız
q Kütüphanede nasıl davranırız? | 📚 | Sessiz oluruz | Şarkı söyleriz | Koşarız
q Asansöre binerken ne yaparız? | 🛗 | Önce inenleri bekleriz | İtişerek gireriz | Kapıyı tutup oynarız
q Sinemada ne yapılmaz? | 🎬 | Yüksek sesle konuşulmaz | Film izlenmez | Oturulmaz
q Sırada beklerken ne yaparız? | 🧍 | Sıramızı bekleriz | Öne geçeriz | Arkadakini iteriz
q Komşumuzla karşılaşınca ne yaparız? | 👋 | Selam veririz | Başımızı çeviririz | Kaçarız
q Parkta salıncağı kullanmak isteyen başkaları da varsa ne yaparız? | 🛝 | Sırayla kullanırız | Hiç inmeyiz | Kavga ederiz
p Toplu taşıma~🚌 | Yaşlıya yer vermek
p Kütüphane~📚 | Sessiz olmak
p Asansör~🛗 | Önce inenleri beklemek
p Sıra~🧍 | Sıramızı beklemek
p Komşu~🏘️ | Selam vermek
p Sinema~🎬 | Sessizce izlemek
g Nezaketli mi? | Nezaketli~🌸 | Nezaketsiz~🌵 | 0:Yer vermek | 0:Selam vermek | 0:Sıra beklemek | 0:Teşekkür etmek | 1:Sıraya kaynak yapmak | 1:Yere çöp atmak | 1:Yüksek sesle telefonla konuşmak | 1:Kapıyı yüzüne kapatmak

#HB.2.3.3 u
q Okulda hangi görev senin sorumluluğundur? | 🏫 | Sıramı temiz tutmak | Okulu boyamak | Öğretmeni seçmek
q Mahallemizde bize düşen sorumluluk hangisidir? | 🏘️ | Çöpleri çöp kutusuna atmak | Duvarlara yazı yazmak | Gürültü yapmak
q Sınıf nöbetçisi ne yapar? | 🧹 | Sınıfın düzenine yardım eder | Ders anlatır | Not verir
q Ortak kullanılan eşyaları nasıl kullanırız? | 🛝 | Özenle ve paylaşarak | Kırarak | Saklayarak
q Ödevlerini zamanında yapmak neyi gösterir? | 📒 | Sorumluluk sahibi olduğumuzu | Tembel olduğumuzu | Önemsiz olduğunu
q Evde hangi görevi üstlenebilirsin? | 🐟 | Balığımı beslemek | Arabayı tamir etmek | Faturaları ödemek
q Sorumluluklarımızı yerine getirince ne olur? | 😊 | Çevremizdekiler bize güvenir | Kimse bize güvenmez | Her şey bozulur
p Sınıf~🏫 | Sıramı temiz tutarım
p Ev~🏠 | Odamı toplarım
p Mahalle~🏘️ | Çöpümü kutuya atarım
p Park~🌳 | Çiçekleri koparmam
p Kütüphane~📚 | Kitabı zamanında iade ederim
p Evcil hayvan~🐱 | Mamasını veririm
g Sorumlu davranış mı? | Sorumlu~✅ | Sorumsuz~❌ | 0:Kitabı zamanında iade etmek | 0:Musluğu kapatmak | 0:Sırasını temiz bırakmak | 0:Ödevini yapmak | 1:Parkta çöp bırakmak | 1:Ödevi kopyalamak | 1:Eşyaları kırmak | 1:Söz verip yapmamak

#HB.2.4.1 u
q Tarihî mekân hangisidir? | 🏛️ | Eski bir cami, kale ya da han | Yeni açılan market | Otopark
q Doğal güzellik hangisidir? | 🏞️ | Şelale | Alışveriş merkezi | Otoyol
q Tarihî yerleri gezerken ne yapmamalıyız? | 🚫 | Duvarlara yazı yazmamalıyız | Fotoğraf çekmemeliyiz | Yürümemeliyiz
q Göl, dağ ve orman nasıl oluşmuştur? | ⛰️ | Doğal olarak | İnsanlar yapmıştır | Fabrikada
q Kale, köprü ve saray nasıl oluşmuştur? | 🏰 | İnsanlar tarafından yapılmıştır | Kendiliğinden | Rüzgârla
q Doğal güzellikleri nasıl koruruz? | 🌳 | Çöplerimizi bırakmayız | Ağaçları keseriz | Çiçek koparırız
q Müzede neleri görebiliriz? | 🏺 | Eski eşyaları ve eserleri | Sadece oyuncakları | Hiçbir şeyi
p Kale~🏰 | Tarihî mekân
p Şelale~🏞️ | Doğal güzellik
p Müze~🏺 | Eski eserler
p Mağara~🕳️ | Doğal oluşum
p Köprü~🌉 | İnsan yapımı
p Göl~🌊 | Doğal güzellik
g Doğal mı, insan yapımı mı? | Doğal güzellik~🏞️ | Tarihî mekân~🏛️ | 0:Şelale | 0:Göl | 0:Mağara | 0:Orman | 1:Kale | 1:Eski köprü | 1:Saray | 1:Han

#HB.2.4.2 u
q Mahallenin yöneticisi kimdir? | 🏘️ | Muhtar | Vali | Kaymakam
q İlin yöneticisi kimdir? | 🏛️ | Vali | Muhtar | Okul müdürü
q İlçenin yöneticisi kimdir? | 🏢 | Kaymakam | Vali | Muhtar
q Şehrin temizliği, parkları ve yolları ile hangi kurum ilgilenir? | 🧹 | Belediye | Hastane | Okul
q Köyün yöneticisi kimdir? | 🌾 | Muhtar | Kaymakam | Belediye başkanı
q Bilgi toplarken hangi kaynaklardan yararlanırız? | 📚 | Kitap, güvenilir internet siteleri ve büyüklere sorma | Sadece tahmin | Hiçbiri
q Yönetim birimlerini küçükten büyüğe sıralarsak hangisi en büyüktür? | 📏 | İl | Mahalle | İlçe
p Mahalle~🏘️ | Muhtar
p Köy~🌾 | Muhtar
p İlçe~🏢 | Kaymakam
p İl~🏛️ | Vali
p Belediye~🏙️ | Belediye başkanı
p Okul~🏫 | Okul müdürü
s Küçükten büyüğe sırala. | Mahalle~🏘️ | İlçe~🏢 | İl~🏛️ | Ülke~🇹🇷

#HB.2.4.3 u
q Mustafa Kemal'e "Kemal" adını kim vermiştir? | ✍️ | Matematik öğretmeni | Annesi | Bir arkadaşı
q Mustafa Kemal'in en sevdiği derslerden biri hangisiydi? | ➗ | Matematik | Hiç ders sevmezdi | Resim yapmamak
q Mustafa Kemal ilk hangi okula başlamıştır? | 🏫 | Mahalle Mektebi | Harp Akademisi | Üniversite
q Mustafa Kemal'in babası onu hangi okula yazdırmak istemiştir? | 📘 | Şemsi Efendi Okulu | Harbiye | Askerî Rüştiye
q Mustafa Kemal hangi okulda okurken askerlik eğitimine başlamıştır? | 🎖️ | Selanik Askerî Rüştiyesi | Mahalle Mektebi | Şemsi Efendi Okulu
q Mustafa Kemal nasıl bir öğrenciydi? | 📚 | Çalışkan ve meraklı | Tembel | Derse gelmeyen
q Mustafa Kemal Harbiye'yi hangi şehirde okumuştur? | 🌉 | İstanbul | Ankara | Bursa
p Mahalle Mektebi~🏫 | İlk okulu
p Şemsi Efendi Okulu~📘 | Babasının seçtiği okul
p Askerî Rüştiye~🎖️ | Kemal adını aldığı okul
p Manastır~⛰️ | Askerî İdadi
p İstanbul~🌉 | Harbiye
p Matematik~➗ | Sevdiği ders
s Mustafa Kemal'in okullarını sırala. | Mahalle Mektebi~🏫 | Şemsi Efendi Okulu~📘 | Selanik Askerî Rüştiyesi~🎖️ | Manastır Askerî İdadisi~⛰️ | Harbiye~🌉

#HB.2.4.4 u
q 23 Nisan 1920'de ne açılmıştır? | 🏛️ | Türkiye Büyük Millet Meclisi | İlk okul | İlk hastane
q 29 Ekim 1923'te ne ilan edilmiştir? | 🇹🇷 | Cumhuriyet | Bayram tatili | Yeni yıl
q 30 Ağustos neyin yıldönümüdür? | 🎖️ | Büyük Zafer'in | Cumhuriyet'in | Meclis'in
q 19 Mayıs 1919'da Mustafa Kemal nereye çıkmıştır? | ⛴️ | Samsun'a | İzmir'e | Trabzon'a
q 15 Temmuz neyin günüdür? | 🇹🇷 | Demokrasi ve Millî Birlik Günü | Çocuk Bayramı | Zafer Bayramı
q Millî bayramlar neden önemlidir? | 🎉 | Bağımsızlığımızı ve birliğimizi hatırlatır | Sadece tatil içindir | Önemsizdir
q 18 Mart'ta hangi zafer anılır? | ⚓ | Çanakkale Zaferi | Malazgirt Zaferi | Sakarya Zaferi
p 23 Nisan 1920~🏛️ | Meclis açıldı
p 19 Mayıs 1919~⛴️ | Samsun'a çıkış
p 30 Ağustos 1922~🎖️ | Büyük Zafer
p 29 Ekim 1923~🇹🇷 | Cumhuriyet ilan edildi
p 18 Mart 1915~⚓ | Çanakkale Deniz Zaferi
p 15 Temmuz~🤝 | Demokrasi ve Millî Birlik Günü
s Olayları tarih sırasına diz. | Çanakkale Zaferi (1915)~⚓ | Samsun'a çıkış (1919)~⛴️ | Meclis'in açılışı (1920)~🏛️ | Büyük Zafer (1922)~🎖️ | Cumhuriyet'in ilanı (1923)~🇹🇷

#HB.2.4.5 u
q Dinî bayramlarda en çok hangi duygular paylaşılır? | 🤝 | Sevgi, kardeşlik ve yardımlaşma | Kıskançlık | Öfke
q Ramazan Bayramı'ndan önce hangi ay gelir? | 🌙 | Ramazan ayı | Şubat ayı | Muharrem ayı
q Bayramlarda yaşlıları ziyaret etmek neyi güçlendirir? | 👵 | Aile ve toplum bağlarını | Kavgaları | Yalnızlığı
q Bayramda kırgın olanlar ne yapmalıdır? | 🕊️ | Barışmalıdır | Küs kalmalıdır | Hiç görüşmemelidir
q Kurban Bayramı'nın önemli bir özelliği nedir? | 🤲 | Paylaşma ve yardımlaşma | Sadece tatil | Alışveriş
q Kandil gecelerinde komşulara ne ikram edilir? | 🍪 | Kandil simidi ya da tatlı | Hiçbir şey | Çöp
q Dinî bayramlar topluma ne kazandırır? | 💞 | Birlik ve beraberlik | Ayrılık | Bencillik
p Ramazan Bayramı~🍬 | Şeker Bayramı
p Kurban Bayramı~🤲 | Paylaşma
p Kandil~🕯️ | Mübarek gece
p Bayram ziyareti~🏠 | Büyükleri ziyaret
p Barışmak~🕊️ | Küslüğü bitirmek
p Yardım~🎁 | İhtiyacı olanlara

#HB.2.5.1 u
q Kar en çok hangi mevsimde yağar? | ❄️ | Kış | Yaz | İlkbahar
q Yaprakların döküldüğü mevsim hangisidir? | 🍂 | Sonbahar | Yaz | Kış
q Çiçeklerin açtığı mevsim hangisidir? | 🌸 | İlkbahar | Kış | Sonbahar
q En sıcak mevsim hangisidir? | ☀️ | Yaz | Kış | Sonbahar
q Yağmur yağarken yanımıza ne alırız? | ☔ | Şemsiye | Güneş gözlüğü | Mayo
q Hava durumunu öğrenmek bize ne sağlar? | 🌦️ | Uygun giyinmemizi | Daha çok uyumamızı | Hiçbir şey
q Bir yılda kaç mevsim vardır? | 🗓️ | 4 | 2 | 12
p Kış~❄️ | Kar ve soğuk
p Yaz~☀️ | Sıcak ve güneşli
p İlkbahar~🌸 | Çiçekler açar
p Sonbahar~🍂 | Yapraklar dökülür
p Yağmur~🌧️ | Şemsiye
p Rüzgâr~💨 | Uçurtma uçar
g Kış mı, yaz mı? | Kış~❄️ | Yaz~☀️ | 0:Kardan adam~⛄ | 0:Atkı ve bere~🧣 | 0:Kayak~⛷️ | 0:Sobalı oda~🔥 | 1:Deniz tatili~🏖️ | 1:Dondurma~🍦 | 1:Şort ve tişört~👕 | 1:Karpuz~🍉
s Mevsimleri sırala (ilkbahardan başla). | İlkbahar~🌸 | Yaz~☀️ | Sonbahar~🍂 | Kış~❄️

#HB.2.5.2 u
q Güneş hangi yönden doğar? | 🌅 | Doğu | Batı | Kuzey
q Güneş hangi yönde batar? | 🌇 | Batı | Doğu | Güney
q Kutup Yıldızı hangi yönü gösterir? | ⭐ | Kuzey | Güney | Doğu
q Ana yönler hangileridir? | 🧭 | Kuzey, güney, doğu, batı | Sağ, sol, ön, arka | Aşağı, yukarı
q Ağaç gövdelerindeki yosunlar genellikle hangi tarafta daha fazladır? | 🌳 | Kuzey | Güney | Doğu
q Yön bulmak için kullanılan araç hangisidir? | 🧭 | Pusula | Termometre | Terazi
q Sabah okula giderken güneş sağımızdaysa hangi yöne gidiyoruz? | 🚶 | Kuzeye | Doğuya | Batıya
p Doğu~🌅 | Güneş doğar
p Batı~🌇 | Güneş batar
p Kuzey~⭐ | Kutup Yıldızı
p Pusula~🧭 | Yön gösterir
p Yosun~🌳 | Ağacın kuzey tarafı
p Güney~☀️ | Öğlen güneş bu yönde
s Ana yönleri saat yönünde sırala (kuzeyden başla). | Kuzey~⬆️ | Doğu~➡️ | Güney~⬇️ | Batı~⬅️

#HB.2.5.3 u
q Deprem çantasına ne koyarız? | 🎒 | Su, el feneri ve ilk yardım malzemesi | Oyuncak araba | Ders kitabı
q Depreme karşı evde ne yapılır? | 🛋️ | Dolaplar duvara sabitlenir | Ağır eşyalar yükseğe konur | Hiçbir şey yapılmaz
q Toplanma alanı nedir? | 🟩 | Afetten sonra güvenle toplanılan açık alan | Oyun salonu | Bodrum katı
q Sel riskine karşı ne yapılmalıdır? | 🌊 | Dere yataklarına ev yapılmamalıdır | Dere kenarında oyun oynanmalıdır | Hiçbir şey
q Orman yangınlarını önlemek için ne yapmalıyız? | 🔥 | Ormanda ateş yakmamalıyız | Cam şişe bırakmalıyız | Ateşle oynamalıyız
q Afet planını kimlerle hazırlarız? | 👨‍👩‍👧 | Ailemizle | Tek başımıza | Hiç kimseyle
q Bilgi toplarken hangi kaynak güvenilirdir? | 📚 | Resmî kurumların yayınları | Bilinmeyen mesajlar | Söylentiler
p Deprem çantası~🎒 | Afete hazırlık
p Toplanma alanı~🟩 | Güvenli buluşma yeri
p Dolabı sabitlemek~🔩 | Depreme önlem
p El feneri~🔦 | Karanlıkta ışık
p Düdük~📯 | Yerimizi bildirmek
p Afet planı~📋 | Ailecek hazırlık
g Afet çantasına konur mu? | Konur~🎒 | Konmaz~🚫 | 0:Su~💧 | 0:El feneri~🔦 | 0:İlk yardım çantası~🩹 | 0:Düdük~📯 | 1:Oyun konsolu~🎮 | 1:Ağır kitaplar~📚 | 1:Cam vazo~🏺 | 1:Dondurma~🍦

#HB.2.5.4 k Tasarruf davranışları günlük yaşamda uygulanarak kazanılır; oyun doğru davranışı seçmeyi pekiştirir.
q Dişlerimizi fırçalarken suyu ne yaparız? | 🚰 | Musluğu kapatırız | Akmaya bırakırız | Sonuna kadar açarız
q Odadan çıkarken ışığı ne yaparız? | 💡 | Söndürürüz | Açık bırakırız | Hep açık tutarız
q Kâğıt tasarrufu için ne yapabiliriz? | 📄 | Kâğıdın iki yüzünü de kullanırız | Her çizim için yeni kâğıt alırız | Kâğıtları buruşturup atarız
q Hangisi doğal kaynaktır? | 🌳 | Su | Plastik oyuncak | Televizyon
q Buzdolabının kapağını neden uzun süre açık bırakmayız? | 🧊 | Elektrik boşa harcanır | Yiyecekler büyür | Kapak kırılır
q Musluk damlatıyorsa ne yaparız? | 💧 | Bir büyüğe haber veririz | Görmezden geliriz | Daha çok açarız
q Tasarruf neden önemlidir? | 🌍 | Kaynaklar gelecekte de olsun diye | Önemi yoktur | Daha çok harcayalım diye
p Su~💧 | Musluğu kapatmak
p Elektrik~💡 | Işığı söndürmek
p Kâğıt~📄 | İki yüzünü kullanmak
p Ekmek~🍞 | İsraf etmemek
p Şarj aleti~🔌 | Prizden çıkarmak
p Yiyecek~🍎 | Tabağa yetecek kadar almak
g Tasarruf mu, israf mı? | Tasarruf~🌱 | İsraf~🗑️ | 0:Musluğu kapatmak | 0:Işığı söndürmek | 0:Kâğıdın arkasını kullanmak | 0:Yemeği bitirmek | 1:Suyu boşa akıtmak | 1:Boş odada ışık yakmak | 1:Ekmeği atmak | 1:Televizyonu açık unutmak

#HB.2.6.1 u
q Gökyüzünü incelemek için gözlemevi kuran bilim insanı kimdir? | 🔭 | Uluğ Bey | Mimar Sinan | Yunus Emre
q Tıp alanında ünlü kitaplar yazmış bilim insanı kimdir? | 🩺 | İbn-i Sina | Piri Reis | Hezarfen Ahmet Çelebi
q Ünlü dünya haritasını çizen denizci kimdir? | 🗺️ | Piri Reis | Uluğ Bey | Cahit Arf
q DNA onarımı çalışmalarıyla Nobel Ödülü alan Türk bilim insanı kimdir? | 🧬 | Aziz Sancar | İbn-i Sina | Cezeri
q Kendi kendine çalışan makineler tasarlayan bilim insanı kimdir? | ⚙️ | Cezeri | Piri Reis | Ali Kuşçu
q Matematik alanındaki buluşlarıyla tanınan Türk bilim insanı kimdir? | ➗ | Cahit Arf | Aziz Sancar | Uluğ Bey
q Bilim insanları hakkında bilgi toplarken neyi kullanırız? | 📚 | Ansiklopedi ve güvenilir kaynakları | Söylentileri | Tahminleri
p Uluğ Bey~🔭 | Gökbilim
p İbn-i Sina~🩺 | Tıp
p Piri Reis~🗺️ | Harita
p Aziz Sancar~🧬 | DNA onarımı
p Cezeri~⚙️ | Otomatik makineler
p Cahit Arf~➗ | Matematik

#HB.2.6.2 u
q Eskiden aydınlanmak için ne kullanılırdı? | 🕯️ | Mum ve gaz lambası | Akıllı telefon | LED ekran
q Telefonun değişimine göre en yeni olan hangisidir? | 📱 | Akıllı telefon | Çevirmeli telefon | Tuşlu ev telefonu
q Eskiden çamaşırlar nasıl yıkanırdı? | 🧺 | Elde | Robotla | Hiç yıkanmazdı
q Teknolojik ürünler zamanla nasıl değişir? | 📈 | Daha kullanışlı hâle gelir | Hep aynı kalır | Kullanılmaz olur
q Bir ürünün geçmişini öğrenmek için ne yaparız? | 🔎 | Eski fotoğraflara bakar, büyüklere sorarız | Hiçbir şey yapmayız | Tahmin ederiz
q Gelecekte telefonların nasıl olacağını tahmin ederken neye dayanırız? | 🔮 | Geçmişteki değişimlere | Rastgele hayallere | Hiçbir şeye
q Hangisi ulaşımda eskiden kullanılan bir araçtır? | 🐎 | At arabası | Elektrikli tren | Uçak
p Mum~🕯️ | Ampul~💡
p Çevirmeli telefon~☎️ | Akıllı telefon~📱
p At arabası~🐎 | Otomobil~🚗
p Daktilo~⌨️ | Bilgisayar~💻
p Mektup~✉️ | E-posta~📧
p Leğen~🧺 | Çamaşır makinesi
s Telefonun değişimini eskiden yeniye sırala. | Çevirmeli telefon~☎️ | Tuşlu ev telefonu~📞 | Cep telefonu~📟 | Akıllı telefon~📱
s Aydınlatmanın değişimini eskiden yeniye sırala. | Meşale~🔥 | Mum~🕯️ | Gaz lambası~🏮 | Ampul~💡

#HB.2.6.3 u
q Evimizdeki halı ve kilimler hangi sanatla ilgilidir? | 🧶 | El sanatları (dokuma) | Heykel | Tiyatro
q Suyun üzerine boyayla desen yapma sanatı hangisidir? | 🌀 | Ebru | Çini | Hat
q Güzel yazı yazma sanatına ne denir? | ✒️ | Hat | Ebru | Dans
q Binaların tasarımı hangi sanatla ilgilidir? | 🏛️ | Mimarlık | Müzik | Şiir
q Boyalı karolarla yapılan süsleme sanatı hangisidir? | 🔷 | Çini | Ebru | Bale
q Günlük yaşamda müzik nerelerde karşımıza çıkar? | 🎵 | Düğünlerde, bayramlarda, okulda | Hiçbir yerde | Sadece hastanede
q Sanat günlük yaşamımıza ne katar? | 🌈 | Güzellik ve neşe | Gürültü | Sıkıntı
p Ebru~🌀 | Su üzerinde desen
p Hat~✒️ | Güzel yazı
p Çini~🔷 | Boyalı karo
p Halı~🧶 | Dokuma
p Mimarlık~🏛️ | Bina tasarımı
p Ninni~🎵 | Müzik
g Görsel sanat mı, ses sanatı mı? | Görsel sanat~🎨 | Ses sanatı~🎵 | 0:Ebru~🌀 | 0:Çini~🔷 | 0:Resim~🖼️ | 0:Hat~✒️ | 1:Türkü~🎶 | 1:Ninni~🎵 | 1:Marş~🎺 | 1:Bağlama çalmak~🪕

#HB.3.1.1 k Güçlü ve gelişime açık alanlar öğrencinin kendini değerlendirmesiyle belirlenir; oyun kavramları ve örnek davranışları tanımayı destekler.
q "Güçlü olduğum alan" ne demektir? | 💪 | Kolayca ve iyi yapabildiğim şey | Hiç yapamadığım şey | Başkasının işi
q "Gelişime açık alan" ne demektir? | 🌱 | Çalışarak daha iyi yapabileceğim şey | Asla öğrenemeyeceğim şey | Sevmediğim kişi
q Gelişime açık bir alanımı geliştirmek için ne yaparım? | 📈 | Düzenli çalışır, yardım isterim | Vazgeçerim | Hiç denemem
q Arkadaşım resimde güçlü, ben matematikte güçlüyüm. Bu neyi gösterir? | 🧩 | Herkesin güçlü alanı farklıdır | Biri daha değerlidir | Kimse güçlü değildir
q Hata yaptığımda ne düşünmeliyim? | 🙂 | Hatalarımdan öğrenebilirim | Hiçbir şey yapamam | Bir daha denemem
q Güçlü alanımı nasıl kullanabilirim? | 🤝 | Arkadaşlarıma yardım ederek | Onlarla alay ederek | Saklayarak
q Kendimizi tanımak bize ne kazandırır? | 🔍 | Doğru hedefler koymamızı | Hiçbir şey | Sadece övünmeyi
p Güçlü alan~💪 | İyi yaptığım şey
p Gelişime açık alan~🌱 | Çalışarak gelişir
p Hedef~🎯 | Ulaşmak istediğim yer
p Çaba~🏃 | Gelişmenin anahtarı
p Hata~🙂 | Öğrenme fırsatı
p Yardım istemek~🙋 | Güçlü bir adım
s Bir beceriyi geliştirme sırası | Ne geliştireceğimi belirlerim~🔍 | Hedef koyarım~🎯 | Düzenli çalışırım~📅 | Gelişimimi kontrol ederim~✅

#HB.3.1.2 k Hak ve sorumluluklar okul yaşamında uygulanarak kazanılır; oyun hak ile sorumluluğu ayırt etmeyi destekler.
q Okulda eğitim almak bizim neyimizdir? | 🏫 | Hakkımız | Cezamız | Ödevimiz değil
q Okul eşyalarını korumak bizim neyimizdir? | 🪑 | Sorumluluğumuz | Hakkımız değil, isteğimiz | Önemsiz bir iş
q Teneffüste oyun oynamak hangisidir? | ⚽ | Hak | Ceza | Yasak
q Sınıf kurallarına uymak hangisidir? | 📜 | Sorumluluk | Hak değil, ceza | Gereksiz
q Hakkımızı kullanırken neye dikkat ederiz? | ⚖️ | Başkalarının hakkına saygı duymaya | Kimseyi düşünmemeye | Kuralları çiğnemeye
q Sorumluluğunu yerine getirmeyen biri ne yapmalıdır? | 🔁 | Eksiğini tamamlamalıdır | Başkasını suçlamalıdır | Hiçbir şey yapmamalıdır
q Söz alarak düşüncemizi söylemek hangisidir? | 🗣️ | Hak | Ceza | Yasak
p Eğitim hakkı~🏫 | Okulda öğrenmek
p Oyun hakkı~⚽ | Teneffüste oynamak
p İfade hakkı~🗣️ | Söz alıp konuşmak
p Temizlik sorumluluğu~🧹 | Sınıfı temiz tutmak
p Ödev sorumluluğu~📝 | Ödevini zamanında yapmak
p Kural sorumluluğu~📜 | Kurallara uymak
g Hak mı, sorumluluk mu? | Hak~⚖️ | Sorumluluk~✅ | 0:Eğitim almak | 0:Oyun oynamak | 0:Fikrini söylemek | 0:Kütüphaneden yararlanmak | 1:Ödevini yapmak | 1:Okulu temiz tutmak | 1:Derse zamanında gelmek | 1:Eşyaları korumak

#HB.3.1.3 k Fikirleri eyleme dönüştürmek sınıf projesi olarak yapılmalı; oyun çocuk haklarını tanımayı destekler.
q Her çocuğun okula gitme hakkı hangi haktır? | 🏫 | Eğitim hakkı | Oyun hakkı | Seçme hakkı
q Çocukların oyun oynaması neden önemlidir? | ⚽ | Oyun çocukların hakkıdır, gelişimini destekler | Zaman kaybıdır | Yasaktır
q Hasta olan çocuğun tedavi edilmesi hangi haktır? | 🏥 | Sağlık hakkı | Oyun hakkı | Eğitim hakkı
q Her çocuğun bir adı olması hangi haktır? | 🪪 | Kimlik hakkı | Oyun hakkı | Dinlenme hakkı
q Çocukların fikirlerini söyleyebilmesi hangi haktır? | 🗣️ | Düşünce ifade hakkı | Sağlık hakkı | Beslenme hakkı
q Çocuk haklarını tanıtmak için ne yapabiliriz? | 🖍️ | Afiş hazırlayıp okulda sergileriz | Kimseye söylemeyiz | Hakları gizleriz
q Çocuk Haklarına Dair Sözleşme hangi kuruluşça kabul edilmiştir? | 🌐 | Birleşmiş Milletler | Bir spor kulübü | Bir şirket
p Eğitim hakkı~🏫 | Okula gitmek
p Sağlık hakkı~🏥 | Tedavi olmak
p Oyun hakkı~⚽ | Oynamak ve dinlenmek
p Kimlik hakkı~🪪 | Ad ve vatandaşlık
p Korunma hakkı~🛡️ | Zarardan korunmak
p İfade hakkı~🗣️ | Fikrini söylemek
s Çocuk hakları afişi hazırlama sırası | Hakkı seçeriz~🔍 | Bilgi toplarız~📚 | Afişi çizeriz~🖍️ | Okulda sergileriz~📌

#HB.3.2.1 k Sağlığı koruyan davranışlar günlük yaşamda uygulanarak düzenlenir; oyun doğru davranışları ayırt etmeyi destekler.
q Hasta olduğumuzda ne yapmalıyız? | 🤒 | Dinlenip doktora gitmeliyiz | Okulda koşmalıyız | Kimseye söylememeliyiz
q Öksürürken ne yaparız? | 😷 | Ağzımızı dirseğimizle kapatırız | Arkadaşımızın yüzüne öksürürüz | Elimizi sallarız
q İlacı kimin önerisiyle kullanırız? | 💊 | Doktorun | Arkadaşımızın | Kendi isteğimizle
q Güneşli günlerde nelere dikkat ederiz? | 😎 | Şapka takar, bol su içeriz | Öğlen güneşinde uzun süre kalırız | Su içmeyiz
q Mevsime uygun giyinmek neden önemlidir? | 🧥 | Hastalıklardan korunmak için | Moda olsun diye | Önemli değildir
q Sağlığımızı korumak için ne kadar uyumalıyız? | 😴 | Yaşımıza uygun yeterli süre | Hiç uyumamalıyız | Sadece hafta sonu
q Ağır çantayı nasıl taşırız? | 🎒 | İki askısını da takarak | Tek omzumuza asarak | Yerde sürükleyerek
p Öksürük~😷 | Dirsekle kapatmak
p İlaç~💊 | Doktor önerisi
p Güneş~😎 | Şapka takmak
p Çanta~🎒 | İki askılı taşımak
p Diş~🪥 | Günde iki kez fırçalamak
p Mikrop~🦠 | El yıkamayla uzaklaşır
g Sağlığı korur mu? | Korur~💚 | Zarar verir~🚫 | 0:Dirseğe öksürmek | 0:Bol su içmek | 0:Mevsime uygun giyinmek | 0:Düzenli spor | 1:Çantayı tek omuzda taşımak | 1:Başkasının ilacını içmek | 1:Islak saçla soğukta çıkmak | 1:Uykusuz kalmak

#HB.3.2.2 k Güvenliği tehdit eden durumlar canlandırma ile sorgulanmalı; oyun doğru tepkiyi seçmeyi pekiştirir.
q Tanımadığın biri seni arabasına çağırıyor. Ne yaparsın? | 🚗 | Uzaklaşır, bir büyüğe haber veririm | Arabaya binerim | Adresimi söylerim
q Yerde bulduğun ilaç gibi bir şeyi ne yaparsın? | 💊 | Dokunmadan bir büyüğe söylerim | Ağzıma alırım | Cebime koyarım
q Kapı çalındı, evde yalnızsın. Ne yaparsın? | 🚪 | Kapıyı açmam, ailemi ararım | Hemen açarım | Kim olduğuna bakmadan açarım
q Prizle oynayan kardeşini görünce ne yaparsın? | 🔌 | Uyarır ve bir büyüğe haber veririm | Ben de oynarım | Hiçbir şey yapmam
q Biri seni sürekli rahatsız ediyorsa ne yaparsın? | 🗣️ | Güvendiğim bir büyüğe anlatırım | Susarım | Kendimi suçlarım
q İnternette tanımadığın biri buluşmak isterse ne yaparsın? | 💻 | Kabul etmem, ailemle konuşurum | Gizlice buluşurum | Fotoğrafımı gönderirim
q Tehlikeli bir durumda kimlerden yardım isteriz? | 👮 | Ailemizden, öğretmenimizden, polisten | Tanımadığımız birinden | Kimseden
p Tanımadık araç~🚗 | Uzaklaşmak
p Kimsesiz ilaç~💊 | Dokunmamak
p Yalnızken kapı~🚪 | Açmamak
p Priz~🔌 | Oynamamak
p Rahatsız edici kişi~🗣️ | Büyüğe anlatmak
p Tehlike~🆘 | 112'yi aramak
g Güvenli mi, riskli mi? | Güvenli~✅ | Riskli~⚠️ | 0:Ailemden izin almak | 0:Tanıdık yolu kullanmak | 0:Büyüğe danışmak | 0:Kapıyı yalnızken açmamak | 1:Tanımadık araca binmek | 1:İlaç sanılan şeyi yemek | 1:Yabancıyla buluşmak | 1:Elektrik teliyle oynamak

#HB.3.2.3 k Özgün ürün sınıfta hazırlanmalı (afiş, slogan, maket); oyun trafik kurallarını ve önemini pekiştirir.
q Trafik kurallarına neden uyarız? | 🚦 | Kazaları önlemek ve güvende olmak için | Ceza almamak için sadece | Önemi yoktur
q Bisiklete binerken ne takarız? | 🚲 | Kask | Güneş gözlüğü | Kulaklık
q Trafik polisi el işaretiyle durmamızı söylerse ne yaparız? | 👮 | Dururuz | Koşarak geçeriz | Işığa bakarız
q Toplu taşımada nasıl davranırız? | 🚌 | Tutunarak ve sırayla | Kapıya yaslanarak | Şoförle konuşarak
q Hangi davranış kazaya yol açabilir? | ⚠️ | Telefonla oynarken karşıya geçmek | Yaya geçidini kullanmak | Kaldırımda yürümek
q Gece yürürken neden açık renkli giysi giyeriz? | 🌙 | Sürücüler bizi görsün diye | Moda olduğu için | Isınmak için
q Trafik güvenliği için hazırlanabilecek özgün ürün hangisidir? | 🖍️ | "Önce Güvenlik" afişi | Ödev kopyası | Boş kâğıt
p Kask~🪖 | Bisiklet
p Emniyet kemeri~🚗 | Otomobil
p Yaya geçidi~🚸 | Karşıya geçiş
p Reflektör~✨ | Gece görünür olmak
p Trafik polisi~👮 | Trafiği yönetir
p Afiş~🖍️ | Kuralları duyurur
g Kurala uygun mu? | Uygun~✅ | Uygun değil~❌ | 0:Kask takmak | 0:Kemer bağlamak | 0:Yaya geçidinden geçmek | 0:Işıkta beklemek | 1:Kırmızıda geçmek | 1:Camdan sarkmak | 1:Yolda top oynamak | 1:Telefona bakarak yürümek

#HB.3.3.1 u
q Aileler bir araya gelince ne oluşur? | 🏘️ | Toplum | Okul | Sınıf
q Ailede kazandığımız saygı ve sevgi toplumda neyi sağlar? | 🤝 | Uyumlu bir yaşamı | Kavgayı | Yalnızlığı
q Toplumun en küçük birimi hangisidir? | 🏡 | Aile | Şehir | Ülke
q Komşuluk ilişkileri neden önemlidir? | 🏘️ | Yardımlaşma ve dayanışmayı artırır | Önemi yoktur | Kavgaya yol açar
q Aile ve toplum arasındaki ilişki nasıldır? | 🔗 | Birbirini etkiler | Hiç ilgisi yoktur | Sadece tatilde ilişkilidir
q Toplumda düzen için ne gereklidir? | 📜 | Kurallara uymak | Herkesin istediğini yapması | Kuralsızlık
q Ailemizden öğrendiğimiz bir değer hangisidir? | 💞 | Yardımseverlik | Bencillik | Kabalık
p Aile~🏡 | Toplumun en küçük birimi
p Toplum~🏘️ | Ailelerin oluşturduğu bütün
p Komşuluk~🤝 | Yardımlaşma
p Kurallar~📜 | Düzen
p Değerler~💞 | Ailede öğrenilir
p Dayanışma~🫶 | Zor günde birlik
s Küçükten büyüğe sırala. | Birey~🧒 | Aile~🏡 | Mahalle~🏘️ | Toplum~🏙️

#HB.3.3.2 k Fikirleri eyleme dönüştürmek sınıf projesiyle yapılmalı; oyun yardımlaşma yollarını tanımayı destekler.
q Görme engelli bireyler için hangi düzenleme kolaylık sağlar? | 🦯 | Kabartma yazı ve hissedilebilir yol | Merdiven | Karanlık yollar
q Tekerlekli sandalye kullananlar için ne gereklidir? | ♿ | Rampa ve asansör | Daha çok merdiven | Dar kapılar
q Yaşlı komşumuza nasıl yardım edebiliriz? | 👵 | Alışverişini taşımasına yardım ederek | Onu görmezden gelerek | Kapısını çalıp kaçarak
q İşitme engelli bireylerle iletişim için ne öğrenebiliriz? | 🤟 | İşaret dilini | Bağırmayı | Hiçbir şeyi
q Okulda ihtiyacı olan bir arkadaşa yardım için ne yapabiliriz? | 🎒 | Kırtasiye yardımı kampanyası | Onunla alay etmek | Görmezden gelmek
q Yardım ederken nasıl davranırız? | 🙂 | Kibar davranır, önce yardım isteyip istemediğini sorarız | Zorla yardım ederiz | Başkalarına anlatırız
q Yardımlaşma topluma ne kazandırır? | 💞 | Dayanışma ve mutluluk | Kavga | Yalnızlık
p Rampa~♿ | Tekerlekli sandalye
p Kabartma yazı~🦯 | Görme engelli birey
p İşaret dili~🤟 | İşitme engelli birey
p Alışveriş yardımı~🛍️ | Yaşlı komşu
p Kampanya~📦 | İhtiyaç sahibi
p Önce sormak~🙋 | Saygılı yardım
s Yardım projesi sırası | İhtiyacı belirleriz~🔍 | Fikir üretiriz~💡 | Plan yaparız~📋 | Uygularız~🤝 | Sonucu değerlendiririz~✅

#HB.3.3.3 u
q Hastalarımızı tedavi eden meslek hangisidir? | 🩺 | Doktor | Mimar | Pilot
q Yangınları söndüren meslek hangisidir? | 🚒 | İtfaiyeci | Aşçı | Terzi
q Tarlada ürün yetiştiren meslek hangisidir? | 🚜 | Çiftçi | Postacı | Bankacı
q Binaları tasarlayan meslek hangisidir? | 📐 | Mimar | Fırıncı | Kaptan
q Bütün meslekler toplum için nasıldır? | 🤝 | Hepsi önemli ve birbirine bağlıdır | Sadece bazıları önemlidir | Hiçbiri önemli değildir
q Ekmeğimizi yapan meslek hangisidir? | 🥖 | Fırıncı | Doktor | Öğretmen
q Mektup ve kargoları getiren meslek hangisidir? | 📮 | Postacı | Polis | Hemşire
p Doktor~🩺 | Hastane
p Öğretmen~🧑‍🏫 | Okul
p Çiftçi~🚜 | Tarla
p İtfaiyeci~🚒 | Yangın
p Pilot~✈️ | Uçak
p Aşçı~🧑‍🍳 | Mutfak
g Hangi alanda çalışır? | Sağlık~🏥 | Güvenlik~🛡️ | 0:Doktor~🩺 | 0:Hemşire~💉 | 0:Eczacı~💊 | 0:Diş hekimi~🦷 | 1:Polis~👮 | 1:İtfaiyeci~🚒 | 1:Asker~🎖️ | 1:Bekçi~🔦

#HB.3.4.1 u
q Tarihî mekânları neden korumalıyız? | 🏰 | Geçmişimizi gelecek kuşaklara aktarmak için | Yıkılsınlar diye | Önemi yoktur
q Doğal güzellikleri korumak için ne yapmalıyız? | 🌲 | Çöp bırakmamalı, ağaçlara zarar vermemeliyiz | Ateş yakmalıyız | Çiçekleri koparmalıyız
q Tarihî bir yapının duvarına yazı yazmak nasıl bir davranıştır? | 🚫 | Yanlış ve zarar verici | Doğru | Güzel
q Tarihî eserleri koruyan kurum hangisidir? | 🏺 | Müze | Market | Garaj
q Tarihî yerler bize ne anlatır? | 📜 | Geçmişte yaşayanların hayatını | Geleceği | Hiçbir şeyi
q Doğal bir alan korunmazsa ne olur? | 🌱 | Bitki ve hayvanlar zarar görür | Daha güzel olur | Hiçbir şey olmaz
q Korunan doğal alanlara ne ad verilir? | 🏞️ | Millî park | Otopark | Lunapark
p Müze~🏺 | Eserleri korur
p Millî park~🏞️ | Doğayı korur
p Duvar yazısı~🖍️ | Tarihî eseri bozar
p Çöp~🗑️ | Doğayı kirletir
p Restorasyon~🧱 | Eski yapıyı onarmak
p Rehber~🧑‍🏫 | Ziyaretçilere bilgi verir
g Korur mu, zarar verir mi? | Korur~🛡️ | Zarar verir~💥 | 0:Çöpünü geri götürmek | 0:Patikadan yürümek | 0:Eserlere dokunmamak | 0:Ağaç dikmek | 1:Duvara yazı yazmak | 1:Ateş yakmak | 1:Çiçek koparmak | 1:Taşları sökmek

#HB.3.4.2 u
q Ülkemizin yönetim şekli nedir? | 🇹🇷 | Cumhuriyet | Krallık | Padişahlık
q Cumhuriyet hangi tarihte ilan edilmiştir? | 📅 | 29 Ekim 1923 | 23 Nisan 1920 | 30 Ağustos 1922
q Türkiye Büyük Millet Meclisi ne zaman açılmıştır? | 🏛️ | 23 Nisan 1920 | 29 Ekim 1923 | 19 Mayıs 1919
q Cumhuriyette yöneticiler nasıl belirlenir? | 🗳️ | Seçimle | Babadan oğula | Kura ile
q Kanunları yapan kurum hangisidir? | 🏛️ | Türkiye Büyük Millet Meclisi | Belediye | Okul aile birliği
q Türkiye Cumhuriyeti'nin ilk cumhurbaşkanı kimdir? | 🇹🇷 | Mustafa Kemal Atatürk | İsmet İnönü | Mehmet Akif Ersoy
q "Egemenlik kayıtsız şartsız milletindir." sözü ne anlatır? | 📜 | Yönetme gücü milletindir | Yönetim tek kişinindir | Kural yoktur
p Cumhuriyet~🇹🇷 | Yönetim şeklimiz
p TBMM~🏛️ | Kanunları yapar
p Seçim~🗳️ | Yöneticileri belirler
p 29 Ekim 1923~📅 | Cumhuriyet'in ilanı
p 23 Nisan 1920~🎈 | Meclis'in açılışı
p Atatürk~🇹🇷 | İlk cumhurbaşkanı

#HB.3.4.3 u
q Atatürk'ün geleceği önceden görebilmesine ne denir? | 🔭 | İleri görüşlülük | Unutkanlık | Kararsızlık
q Atatürk'ün vatanını çok sevmesi hangi özelliğini gösterir? | 🇹🇷 | Vatanseverlik | Bencillik | Tembellik
q Atatürk'ün zor durumlarda korkmadan karar alması hangi özelliğidir? | 🦁 | Cesaret | Korkaklık | Sabırsızlık
q Atatürk'ün kitap okumayı sevmesi neyi gösterir? | 📚 | Bilgiye önem verdiğini | Sıkıldığını | Vakit öldürdüğünü
q Atatürk'ün başlattığı işi sonuna kadar götürmesi hangi özelliğidir? | 🎯 | Kararlılık | Vazgeçme | Dalgınlık
q Atatürk'ün askerlerini ve milletini yönetebilmesi hangi özelliğidir? | 🎖️ | Liderlik | Utangaçlık | Kıskançlık
q Atatürk'ün düşüncesini açıkça söylemesi hangi özelliğidir? | 🗣️ | Açık sözlülük | Gizlilik | Çekingenlik
p İleri görüşlülük~🔭 | Geleceği önceden görmek
p Vatanseverlik~🇹🇷 | Vatanını sevmek
p Cesaret~🦁 | Korkmadan karar almak
p Kararlılık~🎯 | Vazgeçmemek
p Liderlik~🎖️ | Yol göstermek
p Okuma sevgisi~📚 | Bilgiye önem vermek
g Atatürk'ün özelliği mi? | Atatürk'ün özelliği~⭐ | Onun özelliği değil~🚫 | 0:Cesaret | 0:Kararlılık | 0:İleri görüşlülük | 0:Vatanseverlik | 1:Korkaklık | 1:Kararsızlık | 1:Tembellik | 1:Bencillik

#HB.3.4.4 u
q Millî birlik ve beraberlik ne demektir? | 🤝 | Milletçe bir arada ve dayanışma içinde olmak | Herkesin ayrı düşünmesi | Kavga etmek
q Kurtuluş Savaşı nasıl kazanılmıştır? | 🎖️ | Milletin birlik ve beraberliğiyle | Tek bir kişinin çabasıyla | Şans eseri
q Afetlerde yardımlaşmak neyi gösterir? | 🫶 | Birlik ve beraberliğimizi | Bencilliği | Umursamazlığı
q Millî birliği güçlendiren ortak değerlerimiz hangileridir? | 🇹🇷 | Bayrak, dil ve İstiklâl Marşı | Farklı takımlar | Kavgalar
q Birlik ve beraberlik ülkemize ne kazandırır? | 💪 | Güç ve huzur | Zayıflık | Kargaşa
q Çanakkale'de kazanılan zafer neyi gösterir? | ⚓ | Milletimizin birlikte direndiğini | Savaşın kolay olduğunu | Hiçbir şeyi
q 15 Temmuz'da millet neyi korumuştur? | 🇹🇷 | Demokrasiyi | Bir binayı | Bir takımı
p Birlik~🤝 | Güç
p Dayanışma~🫶 | Zor günde yardım
p Bayrak~🇹🇷 | Ortak değer
p Türkçe~🗣️ | Ortak dil
p Kurtuluş Savaşı~🎖️ | Birlikte kazanıldı
p 15 Temmuz~🇹🇷 | Demokrasiyi koruma

#HB.3.5.1 u
q Bitkiler bize neler sağlar? | 🌳 | Oksijen, besin ve gölge | Sadece gürültü | Hiçbir şey
q Arılar insanlara nasıl yarar sağlar? | 🐝 | Bal yapar ve bitkileri tozlaştırır | Ev yapar | Elektrik üretir
q Su olmasaydı ne olurdu? | 💧 | Canlılar yaşayamazdı | Hiçbir şey değişmezdi | Daha iyi olurdu
q Toprak neden önemlidir? | 🌱 | Bitkiler onda yetişir | Sadece toz yapar | Önemi yoktur
q İnekten hangi besin elde edilir? | 🐄 | Süt | Bal | Yumurta
q Güneş canlılar için neden önemlidir? | ☀️ | Işık ve ısı verir | Gölge yapar | Yağmur yağdırır
q Ağaçlardan elde edilen hangisidir? | 🪵 | Kâğıt ve kereste | Cam | Plastik
p Arı~🐝 | Bal
p İnek~🐄 | Süt
p Tavuk~🐔 | Yumurta
p Ağaç~🌳 | Oksijen
p Koyun~🐑 | Yün
p İpek böceği~🐛 | İpek
g Bitkiden mi, hayvandan mı? | Bitkiden~🌿 | Hayvandan~🐾 | 0:Elma~🍎 | 0:Pamuk~☁️ | 0:Buğday~🌾 | 0:Zeytinyağı~🫒 | 1:Süt~🥛 | 1:Bal~🍯 | 1:Yün~🧶 | 1:Yumurta~🥚

#HB.3.5.2 u
q Kroki nasıl çizilir? | 🗺️ | Kuş bakışı ve basitçe | Yandan, ayrıntılı | Sadece yazıyla
q Krokide yönleri göstermek için ne kullanılır? | 🧭 | Yön oku | Renkli çiçek | Hiçbir şey
q Krokide küçük çizimlerle gösterilen işaretlere ne denir? | 🔣 | Sembol | Fotoğraf | Paragraf
q Krokiyi okurken neye bakarız? | 🔍 | Sembollere ve yön okuna | Sadece renklere | Kâğıdın arkasına
q "Okul, parkın karşısındadır." cümlesi neyi anlatır? | 📍 | Konumu | Zamanı | Rengi
q Evimizden okula giden yolu çizdiğimiz çizim nedir? | ✏️ | Kroki | Portre | Takvim
q Kuş bakışı ne demektir? | 🐦 | Yukarıdan bakış | Yandan bakış | Alttan bakış
p Kroki~🗺️ | Basit kuş bakışı çizim
p Sembol~🔣 | Küçük işaret
p Yön oku~🧭 | Kuzeyi gösterir
p Kuş bakışı~🐦 | Yukarıdan görünüş
p Konum~📍 | Bir yerin bulunduğu yer
p Açıklama kutusu~📋 | Sembollerin anlamı
s Kroki çizme sırası | Çizeceğim yeri belirlerim~🔍 | Yön okunu çizerim~🧭 | Yapıları sembollerle çizerim~🏠 | Açıklama kutusu eklerim~📋

#HB.3.5.3 u
q Deprem öncesinde ne yapılır? | 🎒 | Deprem çantası hazırlanır | Çök, kapan, tutun yapılır | Enkaza girilir
q Deprem anında ne yapılır? | 🌍 | Çök, kapan, tutun | Asansöre binilir | Merdivenlere koşulur
q Deprem sonrasında ne yapılır? | 🟩 | Toplanma alanına gidilir | Hemen eve geri girilir | Asansör kullanılır
q Sel sırasında nereye gitmeliyiz? | 🌊 | Yüksek yerlere | Dere kenarına | Bodruma
q Yangın anında dumandan korunmak için nasıl hareket ederiz? | 🔥 | Eğilerek, ağzımızı ıslak bezle kapatarak | Dik durup koşarak | Pencereyi kapatıp saklanarak
q Afetten sonra resmî duyurular nereden takip edilir? | 📻 | Yetkili kurumlardan | Söylentilerden | Tanımadık mesajlardan
q Afet sırasında hangi araç kullanılmaz? | 🛗 | Asansör | Merdiven | El feneri
p Afet öncesi~🎒 | Hazırlık yapmak
p Afet anı~🌍 | Çök, kapan, tutun
p Afet sonrası~🟩 | Toplanma alanı
p Sel~🌊 | Yüksek yere çıkmak
p Yangın~🔥 | Eğilerek ilerlemek
p Çığ~🏔️ | Riskli yamaçlara gitmemek
g Afet öncesi mi, sonrası mı? | Afet öncesi~🎒 | Afet sonrası~🟩 | 0:Deprem çantası hazırlamak | 0:Dolapları sabitlemek | 0:Aile afet planı yapmak | 0:Tatbikata katılmak | 1:Toplanma alanına gitmek | 1:Hasarlı binaya girmemek | 1:Yetkilileri dinlemek | 1:Yaralılar için yardım istemek

#HB.3.5.4 u
q Sürdürülebilirlik ne demektir? | 🌍 | Kaynakları gelecek kuşakları da düşünerek kullanmak | Her şeyi hemen tüketmek | Hiçbir şey kullanmamak
q Hangisi yenilenebilir enerji kaynağıdır? | ☀️ | Güneş | Kömür | Petrol
q Toplu taşıma kullanmak çevreye nasıl katkı sağlar? | 🚌 | Hava kirliliğini azaltır | Kirliliği artırır | Etkisi yoktur
q Bez çanta kullanmak neyi azaltır? | 👜 | Plastik atığı | Kâğıt kullanımını artırır | Hiçbir şeyi
q Ağaç dikmek çevreye ne katar? | 🌳 | Temiz hava ve yeşil alan | Gürültü | Kirlilik
q Bilgi toplarken güvenilir kaynak hangisidir? | 📚 | Bakanlık ve belediye yayınları | Bilinmeyen paylaşımlar | Söylentiler
q Kompost nedir? | 🍂 | Organik atıklardan yapılan gübre | Plastik bir eşya | Bir enerji türü
p Güneş paneli~☀️ | Yenilenebilir enerji
p Rüzgâr türbini~🌬️ | Yenilenebilir enerji
p Bez çanta~👜 | Daha az plastik
p Kompost~🍂 | Doğal gübre
p Toplu taşıma~🚌 | Daha temiz hava
p Geri dönüşüm~♻️ | Atıkları yeniden kullanmak
g Yenilenebilir mi? | Yenilenebilir~♻️ | Yenilenemez~⛽ | 0:Güneş~☀️ | 0:Rüzgâr~🌬️ | 0:Akarsu~🌊 | 0:Jeotermal~♨️ | 1:Kömür~🪨 | 1:Petrol~🛢️ | 1:Doğal gaz~🔥 | 1:Benzin~⛽

#HB.3.6.1 u
q Aşıların bulunması günlük yaşamımızı nasıl etkilemiştir? | 💉 | Pek çok hastalıktan korunmamızı sağlamıştır | Hastalıkları artırmıştır | Etkisi olmamıştır
q Buzdolabının icadı neyi kolaylaştırmıştır? | 🧊 | Yiyecekleri saklamayı | Çamaşır yıkamayı | Yolculuğu
q Mikroskobun bulunması neyi sağlamıştır? | 🔬 | Mikropları görebilmeyi | Uzaktaki yıldızları görmeyi | Ses kaydetmeyi
q Bilimsel gelişmeler yaşamımıza genellikle ne katar? | 📈 | Kolaylık ve sağlık | Zorluk | Hiçbir şey
q Elektriğin kullanılmasıyla hangisi mümkün olmuştur? | 💡 | Geceleri evleri aydınlatmak | Taştan alet yapmak | Ateş yakmak
q Bilimsel bir gelişmenin olumsuz etkisi olabilir mi? | ⚖️ | Evet, yanlış kullanılırsa | Asla | Sadece hafta sonu
q Gözlük hangi bilimsel gelişmeyle ilgilidir? | 👓 | Işık ve görme bilgisi | Ses bilgisi | Toprak bilgisi
p Aşı~💉 | Hastalıktan korunma
p Buzdolabı~🧊 | Yiyecek saklama
p Mikroskop~🔬 | Küçük canlıları görme
p Gözlük~👓 | Daha iyi görme
p Ampul~💡 | Aydınlanma
p Uydu~🛰️ | Hava tahmini ve iletişim

#HB.3.6.2 u
q İnternet günlük yaşamımızı nasıl etkilemiştir? | 🌐 | Bilgiye hızlı ulaşmayı sağlamıştır | Hiç etkilememiştir | Bilgiye ulaşmayı zorlaştırmıştır
q Teknolojinin olumsuz etkisi hangisidir? | 📱 | Uzun süre ekran başında kalmak | Hızlı haberleşmek | Bilgiye ulaşmak
q Uçakların yaygınlaşması neyi değiştirmiştir? | ✈️ | Uzak yerlere kısa sürede gitmeyi | Yürüyüş süresini | Hiçbir şeyi
q Akıllı telefonlar hangi işleri bir araya getirmiştir? | 📱 | Konuşma, fotoğraf, mesaj | Sadece saat | Sadece radyo
q Teknolojiyi nasıl kullanmalıyız? | ⚖️ | Bilinçli ve dengeli | Sınırsız | Hiç kullanmamalıyız
q Çamaşır makinesi kimin işini kolaylaştırmıştır? | 🧺 | Evdeki herkesin | Sadece çiftçilerin | Hiç kimsenin
q Teknolojik atıklar nereye atılır? | 🔋 | Elektronik atık toplama noktalarına | Doğaya | Denize
g Olumlu mu, olumsuz mu? | Olumlu etki~👍 | Olumsuz etki~👎 | 0:Hızlı haberleşme | 0:Uzaktan eğitim | 0:Hastalıkların teşhisi | 0:Kolay ulaşım | 1:Göz yorgunluğu | 1:Hareketsizlik | 1:Elektronik atık | 1:Uykusuzluk
p İnternet~🌐 | Hızlı bilgi
p Telefon~📱 | Hızlı haberleşme
p Uçak~✈️ | Hızlı ulaşım
p Robot süpürge~🤖 | Kolay temizlik
p Ekran~📺 | Süre sınırı
p E-atık~🔋 | Toplama noktası

#HB.3.6.3 u
q Selimiye Camii'ni yapan mimar kimdir? | 🕌 | Mimar Sinan | Osman Hamdi Bey | Âşık Veysel
q "Kaplumbağa Terbiyecisi" tablosunun ressamı kimdir? | 🐢 | Osman Hamdi Bey | Mimar Sinan | Itri
q "Uzun ince bir yoldayım" türküsünün sahibi halk ozanı kimdir? | 🪕 | Âşık Veysel | Mimar Sinan | Leyla Gencer
q Opera sanatçısı olarak dünyaca tanınan Türk sanatçı kimdir? | 🎤 | Leyla Gencer | Osman Hamdi Bey | Piri Reis
q Sanatçıların eserleri bize ne kazandırır? | 🌈 | Kültürümüzü ve estetik zevkimizi geliştirir | Hiçbir şey | Sıkılmamızı
q Sanatçılar hakkında bilgiyi nereden toplarız? | 📚 | Müze, kitap ve güvenilir kaynaklardan | Söylentilerden | Hiçbir yerden
q Mimar Sinan'ın "ustalık eserim" dediği yapı hangisidir? | 🕌 | Selimiye Camii | Galata Kulesi | Anıtkabir
p Mimar Sinan~🕌 | Mimarlık
p Osman Hamdi Bey~🖼️ | Resim
p Âşık Veysel~🪕 | Halk müziği
p Leyla Gencer~🎤 | Opera
p Itri~🎼 | Besteci
p Selimiye Camii~🕌 | Edirne
`);
