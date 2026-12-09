/* Trafik Güvenliği 4. sınıf. Taslak: uzman onayı bekliyor. */
BANK.dsl(`
#TG.4.1.1 u
q Yolda yürüyen kişiye ne denir? | 🚶 | Yaya | Sürücü | Yolcu
q Aracı kullanan kişiye ne denir? | 🧑‍✈️ | Sürücü | Yaya | Yolcu
q Araçta yolculuk eden kişiye ne denir? | 🧳 | Yolcu | Sürücü | Trafik polisi
q Yayaların yürümesi için yapılan yola ne denir? | 🛤️ | Kaldırım | Otoyol | Pist
q Yolun altından geçen yaya yoluna ne denir? | ⬇️ | Alt geçit | Üst geçit | Kavşak
q Okulların yakınında öğrencilerin karşıya geçtiği yere ne denir? | 🚸 | Okul geçidi | Otopark | Durak
q Yolların kesiştiği yere ne denir? | ✚ | Kavşak | Kaldırım | Durak
p Yaya~🚶 | Yolda yürüyen
p Sürücü~🧑‍✈️ | Aracı kullanan
p Yolcu~🧳 | Araçta giden
p Kaldırım~🛤️ | Yaya yolu
p Üst geçit~⬆️ | Yolun üstünden geçiş
p Kavşak~✚ | Yolların kesiştiği yer
g Yayalar için mi, araçlar için mi? | Yayalar için~🚶 | Araçlar için~🚗 | 0:Kaldırım | 0:Yaya geçidi | 0:Üst geçit | 0:Alt geçit | 1:Taşıt yolu | 1:Otopark | 1:Otoyol | 1:Benzin istasyonu

#TG.4.1.2 u
q Trafik kuralları neden vardır? | 🚦 | Can ve mal güvenliğini korumak için | Ceza yazmak için sadece | Trafiği yavaşlatmak için
q Herkes trafik kurallarına uyarsa ne olur? | ✅ | Kazalar azalır | Kazalar artar | Hiçbir şey değişmez
q Trafik kurallarına uymamanın sonucu ne olabilir? | ⚠️ | Kaza ve yaralanma | Daha hızlı varmak | Daha güvenli yolculuk
q Trafik kuralları kimler için geçerlidir? | 👨‍👩‍👧 | Yaya, yolcu ve sürücü herkes için | Sadece sürücüler için | Sadece polisler için
q Trafikte düzeni sağlayan görevli kimdir? | 👮 | Trafik polisi | Aşçı | Kütüphaneci
q Trafik kurallarına uymak hangi değeri gösterir? | 🤝 | Sorumluluğu ve başkalarına saygıyı | Bencilliği | Acelesini
q Trafik kurallarının önemini özetleyen cümle hangisidir? | 📝 | Kurallar hayat kurtarır | Kurallar gereksizdir | Kurallar sadece büyükler içindir
p Kural~🚦 | Güvenlik
p Kaza~⚠️ | Kurala uymamanın sonucu
p Trafik polisi~👮 | Düzeni sağlar
p Saygı~🤝 | Başkalarını düşünmek
p Sorumluluk~✅ | Kurallara uymak
p Can güvenliği~❤️ | Kuralların amacı

#TG.4.1.3 u
q Tehlike uyarı levhaları hangi şekildedir? | ⚠️ | Üçgen | Daire | Kare
q Yasaklama levhaları genellikle hangi şekildedir? | ⛔ | Daire | Üçgen | Altıgen
q Dur levhası hangi şekildedir? | 🛑 | Sekizgen | Üçgen | Daire
q Bilgi veren levhalar genellikle hangi renktedir? | 🟦 | Mavi | Kırmızı | Siyah
q Okul geçidi levhası hangi gruptadır? | 🚸 | Tehlike uyarı levhası | Bilgi levhası | Park levhası
q "P" harfli levha ne bildirir? | 🅿️ | Park yeri | Polis merkezi | Pazar yeri
q İçinde yaya resmi olan mavi kare levha neyi gösterir? | 🚶 | Yaya geçidi | Yayalar giremez | Okul bahçesi
p Üçgen~⚠️ | Tehlike uyarısı
p Daire~⛔ | Yasaklama
p Sekizgen~🛑 | Dur
p Mavi kare~🟦 | Bilgi
p P~🅿️ | Park yeri
p H~🏥 | Hastane
g Uyarı mı, bilgi mi? | Tehlike uyarı levhası~⚠️ | Bilgi levhası~🟦 | 0:Okul geçidi | 0:Kaygan yol | 0:Yol çalışması | 0:Vahşi hayvan çıkabilir | 1:Park yeri | 1:Hastane | 1:Yaya geçidi | 1:Akaryakıt istasyonu
s Levha gruplarını tehlikeden bilgiye sırala. | Dur levhası (sekizgen)~🛑 | Yasaklama levhası (daire)~⛔ | Uyarı levhası (üçgen)~⚠️ | Bilgi levhası (kare)~🟦

#TG.4.1.4 k Kurallara uyma davranışı uygulamalı trafik eğitimiyle kazanılır; oyun doğru davranışı seçmeyi pekiştirir.
q Yaya geçidi olmayan bir yerde karşıya geçmek gerekirse ne yaparız? | 👀 | Görüş alanı açık bir yerden, iyice bakarak geçeriz | Virajdan koşarak geçeriz | Park etmiş araçların arasından çıkarız
q Trafik ışığı yoksa yaya geçidinde ne yaparız? | 🚸 | Araçların durduğundan emin olup geçeriz | Gözümüzü kapatıp geçeriz | Koşarak geçeriz
q Otobüsten indikten sonra karşıya nasıl geçeriz? | 🚌 | Otobüs gittikten sonra, görüş açıkken | Otobüsün önünden hemen | Arkasından koşarak
q Bisikletle hangi tarafta gideriz? | 🚲 | Yolun sağından | Yolun ortasından | Kaldırımdan hızla
q Kaldırım olmayan yolda yayalar nasıl yürür? | 🚶 | Yolun en solundan, karşıdan gelen araçları görerek | Yolun ortasından | Araçlarla aynı yönde sağdan koşarak
q Araçtan inerken hangi kapıyı kullanırız? | 🚗 | Kaldırım tarafındaki kapıyı | Yol tarafındaki kapıyı | Camdan
q Trafikte oyun oynamak nasıl bir davranıştır? | ⚠️ | Tehlikeli | Eğlenceli ve doğru | Kurallara uygun
p Yaya geçidi~🚸 | Güvenli geçiş yeri
p Kask~🪖 | Bisiklet güvenliği
p Kaldırım tarafı~🚪 | Araçtan iniş
p Emniyet kemeri~🚗 | Yolculuk güvenliği
p Yolun solu~🚶 | Kaldırımsız yolda yürüyüş
p Yeşil ışık~🟢 | Yayaların geçişi
g Kurala uygun mu? | Uygun~✅ | Uygun değil~❌ | 0:Kask takmak | 0:Kaldırım tarafından inmek | 0:Yaya geçidini kullanmak | 0:Kemer takmak | 1:Yolda top oynamak | 1:Kırmızıda geçmek | 1:Otobüsün önünden geçmek | 1:Araçların arasından fırlamak

#TG.4.2.1 u
q Hangisi bir kara taşıtıdır? | 🚌 | Otobüs | Vapur | Uçak
q Hangisi bir deniz taşıtıdır? | ⛴️ | Vapur | Tren | Helikopter
q Hangisi bir hava taşıtıdır? | ✈️ | Uçak | Tramvay | Kamyon
q Raylar üzerinde giden taşıt hangisidir? | 🚆 | Tren | Otomobil | Gemi
q Hangisi aynı anda en çok yolcu taşır? | 🚇 | Metro | Bisiklet | Motosiklet
q Hangisi çevreyi en az kirletir? | 🚲 | Bisiklet | Kamyon | Eski otomobil
q Toplu taşıma araçlarının yararı nedir? | 🌍 | Trafiği ve hava kirliliğini azaltır | Trafiği artırır | Daha çok yakıt harcar
p Otobüs~🚌 | Kara
p Vapur~⛴️ | Deniz
p Uçak~✈️ | Hava
p Tren~🚆 | Raylı sistem
p Helikopter~🚁 | Hava aracı
p Bisiklet~🚲 | Çevre dostu
g Kara mı, deniz mi? | Kara~🛣️ | Deniz~🌊 | 0:Otomobil~🚗 | 0:Tren~🚆 | 0:Kamyon~🚚 | 0:Bisiklet~🚲 | 1:Vapur~⛴️ | 1:Yelkenli~⛵ | 1:Feribot~🛳️ | 1:Sandal~🚣
s Taşıtları en hızlıdan en yavaşa sırala. | Uçak~✈️ | Hızlı tren~🚄 | Otomobil~🚗 | Bisiklet~🚲

#TG.4.2.2 u
q Hangi araç geçiş üstünlüğüne sahiptir? | 🚑 | Görevdeki ambulans | Okul servisi | Taksi
q Geçiş üstünlüğü olan araç sesli uyarıyla gelince sürücüler ne yapar? | ↪️ | Sağa çekip yol verir | Hızlanır | Önünü keser
q Hangisi geçiş üstünlüğü olan araçlardan değildir? | 🚕 | Taksi | İtfaiye aracı | Görevdeki polis aracı
q Geçiş üstünlüğü olan araçları nasıl tanırız? | 🚨 | Işıklı ve sesli uyarı işaretlerinden | Renklerinden | Boylarından
q İtfaiye aracına neden yol vermeliyiz? | 🚒 | Bir yangına ya da kurtarmaya yetişmesi için | Gürültü yapmasın diye | Gerek yoktur
q Yaya olarak sirenli bir araç gelirse ne yaparız? | 🚶 | Karşıya geçmeyi bekleriz | Önünden koşarız | Yolda dururuz
q Geçiş üstünlüğü ne zaman geçerlidir? | ⏰ | Araç görevdeyken ve uyarılarını açmışken | Her zaman | Hiçbir zaman
p Ambulans~🚑 | Hasta taşır
p İtfaiye~🚒 | Yangın söndürür
p Polis aracı~🚓 | Güvenliği sağlar
p Siren~🚨 | Sesli uyarı
p Yol vermek~↪️ | Sağa çekmek
p Kurtarma aracı~🚜 | Afette yardım
g Geçiş üstünlüğü var mı? | Var~🚨 | Yok~🚫 | 0:Görevdeki ambulans~🚑 | 0:Görevdeki itfaiye~🚒 | 0:Görevdeki polis aracı~🚓 | 0:Görevdeki kurtarma aracı~🚜 | 1:Taksi~🚕 | 1:Okul servisi~🚌 | 1:Kamyon~🚚 | 1:Özel otomobil~🚗

#TG.4.2.3 u
q Kazada yolcuları korumak için önden açılan güvenlik donanımı hangisidir? | 🎈 | Hava yastığı | Klima | Radyo
q Kaygan yolda tekerleklerin kilitlenmesini önleyen fren sistemi hangisidir? | 🛞 | ABS | Korna | Silecek
q Navigasyon uygulamaları sürücüye nasıl yardım eder? | 📱 | Yol tarifi ve trafik bilgisi verir | Aracı yıkar | Lastiği değiştirir
q Trafik kameraları ne işe yarar? | 📷 | Kurallara uyulmasını ve güvenliği destekler | Fotoğraf albümü yapar | Yolları temizler
q Teknolojinin trafikte olumsuz etkisi hangisidir? | 📵 | Sürücünün telefona bakarak dikkatinin dağılması | Hava yastığı | Akıllı trafik ışığı
q Akıllı trafik ışıkları ne sağlar? | 🚦 | Trafiği akışa göre düzenler | Trafiği tamamen durdurur | Işıkları söndürür
q Elektrikli araçların çevreye etkisi nedir? | 🔌 | Egzoz gazı salmaz | Daha çok duman çıkarır | Etkisi yoktur
p Hava yastığı~🎈 | Yolcuyu korur
p ABS~🛞 | Kaymayı önler
p Navigasyon~📱 | Yol tarifi
p Kamera~📷 | Kural denetimi
p Akıllı ışık~🚦 | Trafik akışı
p Emniyet kemeri~🔒 | En temel güvenlik
g Olumlu mu, olumsuz mu? | Güvenliği artırır~👍 | Güvenliği azaltır~👎 | 0:Hava yastığı | 0:ABS fren | 0:Trafik kamerası | 0:Akıllı trafik ışığı | 1:Sürerken mesajlaşmak | 1:Kulaklıkla karşıya geçmek | 1:Yürürken ekrana bakmak | 1:Yüksek sesli müzikle bisiklet sürmek

#TG.4.2.4 u
q Park etmiş araçların arasından yola çıkmak neden tehlikelidir? | 🚗 | Sürücüler bizi göremez | Araçlar kirlidir | Yol daha uzundur
q Yağmurlu havada yollar nasıl olur? | 🌧️ | Kaygan olur, araçlar geç durur | Daha güvenli olur | Değişmez
q Gece yürürken neden açık renkli ya da yansıtıcılı giysi giyeriz? | 🌙 | Sürücüler bizi görsün diye | Üşümeyelim diye | Moda olduğu için
q Kulaklıkla yolda yürümek neden tehlikelidir? | 🎧 | Araç seslerini duyamayız | Müzik bozulur | Kulaklık düşer
q Büyük araçların sürücülerinin göremediği alana ne denir? | 👁️ | Kör nokta | Kavşak | Kaldırım
q Virajda karşıya geçmek neden tehlikelidir? | ↩️ | Gelen araçlar görünmez | Yol daha geniştir | Işık yoktur
q Sisli havada sürücüler ne yapar? | 🌫️ | Yavaş gider, sis farlarını açar | Hızlanır | Farları kapatır
p Kör nokta~👁️ | Sürücü göremez
p Kaygan yol~🌧️ | Fren mesafesi uzar
p Yansıtıcı~✨ | Gece görünürlük
p Kulaklık~🎧 | Sesleri duyamamak
p Viraj~↩️ | Görüş alanı kısalır
p Sis~🌫️ | Yavaş sürüş
g Tehlikeli mi, güvenli mi? | Tehlikeli~⚠️ | Güvenli~✅ | 0:Park etmiş araçların arasından çıkmak | 0:Virajda karşıya geçmek | 0:Kulaklıkla yolda yürümek | 0:Kamyonun kör noktasında durmak | 1:Yaya geçidinde beklemek | 1:Gece yansıtıcı takmak | 1:Kaldırımda yürümek | 1:Yeşil ışıkta, bakarak geçmek

#TG.4.3.1 k Hak ve sorumluluklar trafik ortamında uygulanarak kazanılır; oyun hak ile sorumluluğu ayırt etmeyi destekler.
q Yaya geçidinde öncelik kimindir? | 🚸 | Yayaların | Sürücülerin | Kimsenin
q Yayaların sorumluluğu hangisidir? | 🚶 | Kaldırımı ve yaya geçidini kullanmak | Yolda oyun oynamak | Kırmızıda geçmek
q Yolcunun sorumluluğu hangisidir? | 🚌 | Emniyet kemerini takmak ve sürücünün dikkatini dağıtmamak | Sürücüyle şakalaşmak | Camdan sarkmak
q Sürücünün sorumluluğu hangisidir? | 🧑‍✈️ | Hız sınırına uymak | Kırmızıda geçmek | Telefona bakmak
q Güvenli yolculuk yapmak kimin hakkıdır? | 🛡️ | Herkesin | Sadece sürücülerin | Sadece yolcuların
q Hakkımızı kullanırken neye dikkat ederiz? | ⚖️ | Başkalarının güvenliğine | Sadece kendi isteğimize | Hiçbir şeye
q Toplu taşımada yaşlı ve engellilere yer vermek nedir? | 💺 | Sorumluluk ve saygı | Gereksiz bir davranış | Haksızlık
p Yaya geçidi önceliği~🚸 | Yayanın hakkı
p Emniyet kemeri~🔒 | Yolcunun sorumluluğu
p Hız sınırı~🚗 | Sürücünün sorumluluğu
p Güvenli yolculuk~🛡️ | Herkesin hakkı
p Yer vermek~💺 | Toplu taşımada saygı
p Sessiz yolculuk~🤫 | Sürücüyü rahatsız etmemek
g Hak mı, sorumluluk mu? | Hak~⚖️ | Sorumluluk~✅ | 0:Yaya geçidinde öncelik | 0:Güvenli yolculuk | 0:Temiz toplu taşıma | 0:Güvenli kaldırım | 1:Kemer takmak | 1:Işıklara uymak | 1:Sürücüyü rahatsız etmemek | 1:Kask takmak

#TG.4.3.2 u
q Sürücünün yol veren yayaya el sallaması neyi gösterir? | 👋 | Nezaketi | Öfkeyi | İlgisizliği
q Gereksiz yere korna çalmak trafiği nasıl etkiler? | 📯 | Gerginlik ve gürültü yaratır | Trafiği rahatlatır | Hiç etkilemez
q Trafikte sabırlı olmak neyi sağlar? | 😌 | Daha sakin ve güvenli bir ortamı | Daha çok kazayı | Daha çok gürültüyü
q Yayanın teşekkür etmesi sürücüyü nasıl etkiler? | 🙂 | Olumlu etkiler | Kızdırır | Hiç etkilemez
q Trafikte öfkeli davranmak neye yol açabilir? | 😠 | Tartışma ve kazaya | Daha güvenli yolculuğa | Hiçbir şeye
q Sinyal vermek nasıl bir iletişimdir? | ↪️ | Sürücünün niyetini diğerlerine bildirmesi | Gereksiz bir hareket | Süsleme
q Trafikte iletişimi güçlendiren davranış hangisidir? | 🤝 | Göz teması kurmak ve işaretlere uymak | Bağırmak | Hızlanmak
p El sallamak~👋 | Teşekkür
p Sinyal~↪️ | Niyeti bildirmek
p Korna~📯 | Sadece tehlikede
p Sabır~😌 | Sakin trafik
p Göz teması~👀 | Yaya ile sürücü iletişimi
p Öfke~😠 | Tartışma
g Olumlu mu, olumsuz mu? | İletişimi güçlendirir~👍 | İletişimi bozar~👎 | 0:Teşekkür etmek | 0:Sinyal vermek | 0:Göz teması kurmak | 0:Yol vermek | 1:Gereksiz korna | 1:Bağırmak | 1:Sollamaya çalışmak | 1:Kaba el hareketi

#TG.4.4.1 u
q Araçlarda bulunması gereken çanta hangisidir? | 🧰 | İlk yardım çantası | Okul çantası | Spor çantası
q Kanayan küçük bir yarayı kapatmak için ne kullanılır? | 🩹 | Yara bandı ya da steril gazlı bez | Kâğıt peçete ve bant | Hiçbir şey
q İlk yardımcı yaralıya dokunmadan önce ne takar? | 🧤 | Tek kullanımlık eldiven | Güneş gözlüğü | Şapka
q Sargı bezini kesmek için ilk yardım çantasında ne bulunur? | ✂️ | Makas | Bıçak | Testere
q Burkulmalarda sarmak için kullanılan malzeme hangisidir? | 🌀 | Elastik bandaj | Yara bandı | Pamuk
q Kaza anında aracın arkasına uyarı için ne konur? | 🔺 | Reflektör (yansıtıcı üçgen) | Çiçek | Taş
q İlk yardım malzemelerinin son kullanma tarihi neden kontrol edilir? | 📅 | Bozulmuş malzeme zarar verebilir | Renkleri değişir | Gerek yoktur
p Eldiven~🧤 | Korunma
p Yara bandı~🩹 | Küçük yaralar
p Steril gazlı bez~⬜ | Yara örtmek
p Elastik bandaj~🌀 | Burkulma
p Makas~✂️ | Sargı kesmek
p Reflektör~🔺 | Uyarı işareti
g İlk yardım çantasında olur mu? | Olur~🧰 | Olmaz~🚫 | 0:Eldiven~🧤 | 0:Yara bandı~🩹 | 0:Sargı bezi~⬜ | 0:Makas~✂️ | 1:Oyuncak araba~🚗 | 1:Kalem kutusu~✏️ | 1:Şemsiye~☂️ | 1:Futbol topu~⚽

#TG.4.4.2 u
q Bir trafik kazası görürsek ilk ne yaparız? | 📞 | Güvenli bir yerde durup 112'yi ararız ya da bir büyüğe haber veririz | Kaza yerine koşarız | Fotoğraf çekeriz
q 112'yi arayınca ne söyleriz? | 📍 | Kazanın yerini ve ne olduğunu | Sadece adımızı | Hiçbir şey
q Yaralıyı gereksiz yere hareket ettirmek neden yanlıştır? | 🩻 | Yaralanması ağırlaşabilir | Yaralı üşür | Doğrudur
q Kaza yerinde çocuklar ne yapmalıdır? | 🧒 | Güvenli yerde kalıp büyüklere haber vermelidir | Yola çıkıp yardım etmelidir | Kalabalık oluşturmalıdır
q Kaza yerinde kalabalık oluşturmak neden yanlıştır? | 🚫 | Yardım ekiplerini engeller | Daha çok yardım eder | Yanlış değildir
q Acil durumda sakin kalmak neden önemlidir? | 😌 | Doğru karar vermemizi sağlar | Önemi yoktur | Daha çok korkarız
q Kaza yeri diğer sürücülere nasıl haber verilir? | 🔺 | Reflektör konarak ve dörtlüler yakılarak | Bağırarak | Hiç bildirmeden
p 112~☎️ | Acil çağrı
p Adres~📍 | Ekipler doğru yere gelsin
p Reflektör~🔺 | Kaza yerini bildirir
p Sakinlik~😌 | Doğru karar
p Kalabalık~🚫 | Ekipleri engeller
p Yaralı~🩹 | Gereksiz yere oynatılmaz
s Kaza gördüğümüzde ne yaparız? | Güvenli bir yerde dururuz~🧍 | Bir büyüğe haber veririz~🗣️ | 112'yi ararız~📞 | Yeri ve durumu söyleriz~📍 | Ekipleri bekleriz~⏳
`);
