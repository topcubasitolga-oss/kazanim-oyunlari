/* Deneme içeriği: soru türleri (düzey etiketli, bağlam temelli, sözlü ve açık uçlu). Taslak: uzman onayı bekliyor.
   Yalnızca deneme modunda (adreste ?deneme) havuza katılır; öbür ziyaretçiler bu soruları görmez.
   Yazım kuralları kayit.js başındadır: q1 ... q6 düzey etiketi, b satırı bağlam, a satırı sözlü ve açık uçlu soru.

   Kapsam: 2. sınıf Hayat Bilgisi'nin 23 öğrenme çıktısı. Her çıktıda her soru türü bulunmak zorunda değildir:
   tür, çıktının doğasına uyuyorsa yazılır (ör. levha tanıma çıktısında değerlendirme sorusu azdır; iletişim çıktılarında
   sözlü canlandırma soruları öndedir; yön bulma bağlamlarında üçüncü soru da çıkarım sorusudur).

   Etiketleme ölçütü (sorunun öğrenciden istediği zihinsel iş):
     1 hatırlama      öğrenilen bilgiyi ya da kuralı tanır, söyler
     2 anlama         nedenini açıklar, sonucunu kestirir, örneği ayırt eder, metinde verilen bilgiyi bulur
     3 uygulama       bildiğini belirli bir günlük durumda kullanır
     4 çözümleme      iki durumu karşılaştırır, neden ile sonucu ilişkilendirir, veriden örüntü çıkarır
     5 değerlendirme  bir düşünceyi ya da öneriyi ölçüte göre yargılar, en uygun çözümü seçer
     6 yaratma        çoktan seçmeliyle ölçülmez: sözlü ve açık uçlu sorularla (a satırları) çalışılır
   Bağlamın soruları basamak basamak ilerler: bilgiyi bul (2), ilişkiyi kur (4), karar ver (5).
   Sözlü soruda dikey çizgiden sonrakiler öğretmen içindir: yanıtta aranacak ölçütler. */

/* ---------- 2. sınıf Hayat Bilgisi, 1. öğrenme alanı: Ben ve Okulum ---------- */
BANK.deneme(`
#HB.2.1.1
q2 Planlı olmak bize ne kazandırır? | 📅 | İşlerimizi zamanında bitiririz | Hep geç kalırız | Her şeyi unuturuz
q2 Ödevini zamanında yapmak için ne yapmalısın? | 📝 | Bir zaman planı hazırlamalıyım | Son dakikaya bırakmalıyım | Hiç düşünmemeliyim
q1 Planlı bir öğrenci okul çantasını ne zaman hazırlar? | 🎒 | Akşamdan | Sabah okul kapısında | Hiç hazırlamaz
q1 Günlük plan yaparken nelere yer veririz? | 🗓️ | Ders, oyun, dinlenme ve uykuya | Sadece oyuna | Sadece ekran izlemeye
q2 Planlı olmayan biri hangi sorunu yaşayabilir? | ⏰ | Okula geç kalabilir | Daha çok dinlenir | İşlerini erken bitirir
q1 Plan yaptıktan sonra ne yaparız? | ✅ | Plana uymaya çalışırız | Planı hemen unuturuz | Planı yırtarız
q1 Yapacağımız işleri sıraya koymaya ne denir? | 📋 | Plan yapmak | Oyun oynamak | Dinlenmek
q1 Ödevlerimizi ne zaman yaparız? | 📝 | Planımızda ayırdığımız zamanda | Aklımıza geldiği zaman | Hiçbir zaman
q2 Oyun ve ders arasında denge nasıl kurulur? | ⚖️ | İkisine de zaman ayırarak | Sadece oyun oynayarak | Hiç oyun oynamayarak
q3 Yarın resim dersi var. Boya kalemlerini çantana ne zaman koyarsın? | 🎨 | Bu akşam | Yarın derste | Hafta sonu
q3 Hafta sonu hem ödevin hem bir doğum günü partisi var. Ne yaparsın? | 🎂 | Önce ödevimi yapar, sonra partiye giderim | Partiye gider, ödevimi hiç yapmam | İkisini de bırakır, bütün gün uyurum
q4 Ali çantasını akşam hazırlıyor. Veli sabah hazırlıyor ve kitabını unutuyor. Bu fark nereden kaynaklanır? | 🎒 | Ali işini önceden planlıyor | Veli'nin çantası daha büyük | Ali'nin kitabı daha az
q4 Selin bu hafta plan yaptı ve ödevlerini bitirdi. Geçen hafta plan yapmamış, ödevleri yetişmemişti. Bu durum neyi gösterir? | 📅 | Plan yapmak işleri yetiştirmeyi kolaylaştırır | Plan yapmak yalnızca zaman kaybına yol açar | Ödevler plansız daha çabuk biter
q5 Emre "Plan yapmak oyun zamanımı azaltır." diyor. Bu düşünce için ne söylenir? | 🤔 | Katılmam; planda oyuna da yer verilir | Katılırım; planlı çocuk hiç oynamaz | Katılırım; plan yalnızca ders içindir
q5 Cumartesi için en dengeli plan hangisidir? | ⚖️ | Sabah ödev, öğleden sonra oyun, akşam kitap | Sabahtan akşama kadar yalnızca tablet | Bütün gün ödev, hiç dinlenmeden
a Yarın için kendi planını yap. Sırayla neler yapacağını anlat. | En az üç işi sırayla söyler | Ders, oyun ve dinlenmeye yer verir | Planın işini nasıl kolaylaştıracağını söyler
a Sabahları okula geç kalan bir arkadaşına nasıl bir plan önerirsin? Anlat. | Akşamdan yapılacak bir hazırlık önerir | Yatma ya da kalkma saatine değinir | Önerisinin nedenini açıklar
b Defne'nin akşam planı¶5'te: Ödevini yapar.¶6'da: Oyun oynar.¶7'de: Yemek yer.¶8'de: Çantasını hazırlar.¶9'da: Yatar.
q2 Defne saat 6'da ne yapar? | | Oyun oynar | Yemek yer | Yatar
q4 Defne sabah kitaplarını aramıyor. Planındaki hangi iş bunu sağlar? | | Çantasını akşamdan hazırlaması | Saat 6'da oyun oynaması | Saat 7'de yemek yemesi
q5 Bu akşam Defne'nin misafiri gelecek. Planını nasıl değiştirmesi en uygundur? | | Ödevini daha erken bitirir | Ödevini hiç yapmaz | Çantasını hazırlamaz
b İki arkadaşın sabahı¶Can çantasını akşamdan hazırladı. Sabah rahatça kahvaltı yaptı.¶Ege sabah defterini aradı. Servisi kaçırdı.
q2 Servisi kim kaçırdı? | | Ege | Can | İkisi de
q4 Ege'nin servisi kaçırmasının nedeni nedir? | | Hazırlığını son ana bırakması | Sabah uzun uzun kahvaltı yapması | Bir gece önce erken yatması
q5 Ege'ye en yararlı öneri hangisidir? | | Çantanı akşamdan hazırla | Sabah daha hızlı koş | Kahvaltı yapma

#HB.2.1.2
q1 Arkadaşın konuşurken ne yaparsın? | 👂 | Göz teması kurup dinlerim | Sözünü keserim | Başka yere bakarım
q1 Derste söz almak için ne yaparız? | ✋ | Parmak kaldırırız | Bağırırız | Sıraya vururuz
q3 Bir arkadaşınla anlaşamadığında ne yaparsın? | 🗣️ | Sakin bir sesle düşüncemi söylerim | Bağırırım | Küserim
q1 Etkili iletişimde ses tonumuz nasıl olmalı? | 🔉 | Anlaşılır ve sakin | Çok yüksek | Fısıltı gibi
q1 Birinden bir şey isterken hangi sözcüğü kullanırız? | 🙏 | Lütfen | Hemen | Çabuk
q1 Bize yardım eden birine ne deriz? | 😊 | Teşekkür ederim | Hoşça kal | Günaydın
q2 "Bence…" diye başlayan cümle neyi anlatır? | 💭 | Kendi düşüncemi | Bir emri | Bir şarkıyı
q3 Öğretmenine bir şey sormak istiyorsun. Nasıl sorarsın? | 🙋 | "Öğretmenim, sorabilir miyim?" diyerek | Bağırarak | Arkadaşımı dürterek
q2 Karşımızdakini anladığımızı nasıl gösteririz? | 🙂 | Başımızı sallayıp soru sorarak | Esneyerek | Arkamızı dönerek
q3 Arkadaşın sana resmini göstermek istiyor ama o an işin var. Ne dersin? | 🖼️ | "Birazdan bakabilir miyim?" | "Bana ne!" | Hiçbir şey demeden arkamı dönerim
q4 Ayşe göz teması kurup dinliyor. Mert konuşurken pencereden bakıyor. Konuşan kişi kimin dinlediğini düşünür? | 👀 | Ayşe'nin | Mert'in | İkisinin de
q4 Bir grupta herkes aynı anda konuşuyor ve kimse anlaşamıyor. Sorunun nedeni nedir? | 🗣️ | Sırayla konuşulmaması | Konunun zor olması | Sınıfın sıcak olması
q5 Kalem isteyen üç çocuktan hangisi en etkili iletişimi kurmuştur? | ✏️ | "Kalemini kullanabilir miyim, lütfen?" diyen | Hiçbir şey demeden kalemi elinden çeken | "Ver şunu, hemen lazım!" diye bağıran
q5 Efe öğretmenin sözünü kesip sorusunu sordu. Bu davranışı nasıl değerlendirirsin? | ✋ | Uygun olmadı; parmak kaldırıp beklemeliydi | Uygundu; akla gelen soru hemen sorulmalı | Uygundu; öğretmen konuşmayı bırakmalıydı
a Arkadaşından silgisini isteyeceksin. Ona ne söylersin? Canlandır. | Kibar bir istek cümlesi kurar | "Lütfen" ya da "teşekkür ederim" der | Sakin ve anlaşılır bir sesle konuşur
a Öğretmenine anlamadığın bir konuyu soracaksın. Nasıl sorarsın? Canlandır. | Söz ister | Sorusunu açık bir cümleyle söyler | Öğretmenine hitap eder ve teşekkür eder
a Bir arkadaşın seni yanlış anladı ve üzüldü. Ona ne söylersin? | Duygusunu ve düşüncesini "ben" diliyle söyler | Arkadaşını dinlediğini gösterir | Sorunu çözmek için bir öneri sunar
b Teneffüste bir konuşma¶Elif: "Dün bahçede bir kedi gördüm."¶Kaan çantasını karıştırıyor, Elif'e bakmıyor.¶Elif: "Beni dinlemiyorsun."
q2 Elif ne anlatıyor? | | Gördüğü kediyi | Yaptığı ödevi | Yeni çantasını
q4 Elif neden "Beni dinlemiyorsun." dedi? | | Kaan ona bakmadığı için | Kaan çok soru sorduğu için | Kaan güldüğü için
q5 Kaan iyi bir dinleyici olmak için ne yapmalı? | | İşini bırakıp Elif'e bakarak dinlemeli | Çantasını karıştırmayı sürdürmeli | Elif'in sözünü kesmeli
b Sınıfta söz alma¶Öğretmen bir soru sordu.¶Zeynep parmak kaldırdı ve bekledi.¶Burak cevabı bağırarak söyledi.¶Deniz arkadaşıyla konuşuyordu.
q2 Parmak kaldırıp bekleyen kim? | | Zeynep | Burak | Deniz
q4 Hangi iki öğrenci dersin akışını zorlaştırdı? | | Burak ve Deniz | Zeynep ve Burak | Zeynep ve Deniz
q5 Bu sınıf için en uygun kural hangisidir? | | Söz almak için parmak kaldırırız | Cevabı ilk bilen bağırır | Herkes istediği zaman konuşur

#HB.2.1.3
q1 İyi bir arkadaş nasıl davranır? | 🤝 | Yardımlaşır ve paylaşır | Alay eder | Hep kendi bilir
q3 Arkadaşınla küsünce ne yaparsın? | 🕊️ | Konuşup barışırım | Herkese şikâyet ederim | Hiç konuşmam
q3 Arkadaşın oyunda kaybetti. Ne dersin? | 🙂 | "Bir dahakine sen kazanırsın" | "Sen hiç kazanamazsın" | Gülerim
q1 Arkadaşlığı bozan davranış hangisidir? | 💔 | Sır tutmamak ve alay etmek | Yardım etmek | Paylaşmak
q3 Yeni gelen bir öğrenciye nasıl davranırsın? | 👋 | Oyuna davet ederim | Onu görmezden gelirim | Ona lakap takarım
q1 Arkadaşının eşyasını kullanmak istersen ne yaparsın? | ✏️ | İzin isterim | Habersiz alırım | Saklarım
q1 Arkadaşımıza verdiğimiz sözü ne yaparız? | 🤝 | Tutarız | Unuturuz | Değiştiririz
q1 Arkadaşımızı kırdığımızda ne yaparız? | 💛 | Özür dileriz | Güleriz | Uzaklaşırız
q3 Arkadaşın üzgünse ne yaparsın? | 😢 | Yanına gidip neyi olduğunu sorarım | Onunla dalga geçerim | Uzaklaşırım
q2 Arkadaşımızdan özür dilemek neden önemlidir? | 🙇 | Kırgınlığı gidermeye yardım eder | Bir sonraki oyunu bize kazandırır | Arkadaşımızı kızdırır
q2 Sözünü tutan bir arkadaşa neden güveniriz? | 🤞 | Dediğini yaptığı için | Çok oyuncağı olduğu için | Hızlı koştuğu için
q4 Ece oyuncağını paylaşıyor, Onur paylaşmıyor. Teneffüste Ece'nin yanında daha çok arkadaş var. Bunun nedeni ne olabilir? | 🧸 | Paylaşmak arkadaşlığı güçlendirir | Ece'nin oyuncağı daha büyüktür | Onur daha hızlı koşar
q4 İki arkadaş aynı topla oynamak istiyor ve tartışıyor. Sorun nereden kaynaklanıyor? | ⚽ | Topu sırayla kullanmayı konuşmamalarından | Topun renginin ikisinin de hoşuna gitmesinden | Bahçenin oyun için çok büyük olmasından
q5 Bir arkadaşın sana lakap takıyor. Ona söylenecek en uygun söz hangisidir? | 💬 | "Bu beni üzüyor, lütfen adımı söyle." | "Ben de sana daha kötü bir lakap takarım." | "Seninle bir daha konuşmam."
q5 Oyuna alınmayan bir çocuk gördün. En iyi davranış hangisidir? | 🤝 | Onu oyuna çağırmak | Görmezden gelmek | Ona gülmek
a Arkadaşınla bir oyuncak yüzünden tartıştın. Barışmak için ona ne söylersin? | Özür diler ya da duygusunu söyler | Paylaşmayı ya da sırayla kullanmayı önerir | Sakin bir dille konuşur
a Sınıfa yeni bir öğrenci geldi. Kendini iyi hissetmesi için bir plan yap ve anlat. | En az iki davranış söyler | Onu oyuna ya da gruba katmayı önerir | Davranışın arkadaşına nasıl iyi geleceğini açıklar
b Bahçede bir oyun¶Dört arkadaş ip atlıyor.¶Yeni gelen Nil kenarda tek başına duruyor.¶Arda: "Nil'i de çağıralım mı?"¶Sude: "Olmaz, yerimiz yok."
q2 Kenarda tek başına duran kim? | | Nil | Arda | Sude
q4 Arda'nın sözü neyi gösterir? | | Nil'i oyuna katmak istediğini | Oyunu bitirmek istediğini | Nil'e kızdığını
q5 Arkadaşlığı güçlendiren çözüm hangisidir? | | Sırayla atlayıp Nil'i de oyuna almak | Yer yok deyip Nil'i kenarda bırakmak | Tartışmamak için oyunu bırakıp gitmek
b Kırılan kalem¶Berk, Ali'nin kalemini izinsiz aldı.¶Kalem yere düştü ve kırıldı.¶Ali çok üzüldü.¶Berk ne yapacağını düşünüyor.
q2 Kalem kimindi? | | Ali'nin | Berk'in | Öğretmenin
q4 Ali'nin üzülmesine yol açan ilk hata hangisidir? | | Kalemin izinsiz alınması | Kalemin yere düşmesi | Ali'nin kalem getirmesi
q5 Berk için en doğru davranış hangisidir? | | Özür dilemek ve olanı anlatmak | Kırık kalemi çantasına saklamak | Suçu başkasına atmak
a Berk'in yerinde olsan Ali'ye ne söylerdin? Canlandır. | Özür diler | Hatasını kabul eder | Telafi için bir öneri sunar

#HB.2.1.4
q1 Sınıfta ortak bir karar alırken ne yaparız? | 🗳️ | Herkesin fikrini dinleriz | Sadece birinin dediğini yaparız | Kimseye sormayız
q1 Oylama sonucunda hangi seçenek kabul edilir? | ✋ | En çok oy alan | En az oy alan | Kimsenin istemediği
q2 Kararımız kabul edilmezse ne yaparız? | 🙂 | Çoğunluğun kararına saygı duyarız | Küseriz | Bağırırız
q1 Sınıf başkanını nasıl seçeriz? | 🗳️ | Seçim yaparak | Kura çekmeden öğretmen seçer | En güçlü olan olur
q1 Grup çalışmasında görevleri nasıl paylaşırız? | 🧩 | Herkese bir görev vererek | Tek kişi her şeyi yapar | Kimse bir şey yapmaz
q1 Bir arkadaşımız fikrini söylerken ne yaparız? | 👂 | Saygıyla dinleriz | Güleriz | Sözünü keseriz
q1 Sınıf kurallarını kim belirler? | 📜 | Öğretmen ve öğrenciler birlikte | Yalnızca bir öğrenci | Hiç kimse
q2 Karar alırken herkesin fikrini dinlemek neden önemlidir? | 👂 | Herkes kararda söz sahibi olur | Toplantı uzasın diye | Tek kişi karar versin diye
q3 Sınıf gezisi için iki öneri var ve anlaşamıyorsunuz. Ne yaparsınız? | 🗳️ | Oylama yaparız | En yüksek sesle konuşanı dinleriz | Geziden vazgeçeriz
q3 Grubunda sessiz kalan bir arkadaşın var. Ne yaparsın? | 🙋 | "Sen ne düşünüyorsun?" diye sorarım | Onu görmezden gelirim | Onun yerine her şeyi ben anlatırım
q4 Bir grupta görevler paylaşıldı, öbür grupta her işi tek kişi yaptı. İlk grup işini daha erken bitirdi. Neden? | 🧩 | İş bölümü yaptıkları için | Daha çok konuştukları için | Daha geç başladıkları için
q5 Oylamayı kaybeden Tuna "Ben oynamıyorum." dedi. Bu davranışı nasıl değerlendirirsin? | 🙂 | Uygun olmadı; çoğunluğun kararına uymalıydı | Uygundu; herkes kendi istediğini yapar | Uygundu; oylama yeniden yapılmalı
q5 Sınıf kitaplığı için kural seçilecek. Hangi öneri herkes için en adildir? | 📚 | Herkes sırayla bir kitap alır | Kitapları yalnızca ilk gelen alır | Kitapları yalnızca başkan okur
a Sınıfınız için yeni bir kural öner. Bu kuralın neden gerekli olduğunu anlat. | Uygulanabilir bir kural söyler | Kuralın nedenini açıklar | Kuralın herkese yararına değinir
a Sınıfça teneffüste hangi oyunu oynayacağınıza karar vereceksiniz. Kararı nasıl alırsınız? Adım adım anlat. | Önerilerin toplanmasından söz eder | Oylama ya da ortak karar yolunu söyler | Sonuca uymaya değinir
b Gezi oylaması¶Sınıf gezi yerini oylamayla seçiyor.¶Hayvanat bahçesi: 12 oy¶Müze: 9 oy¶Park: 4 oy
q2 En çok oyu hangi yer aldı? | | Hayvanat bahçesi | Müze | Park
q4 Müzeyi isteyen dokuz öğrencinin isteği neden seçilmedi? | | Öbür seçenek daha çok oy aldığı için | Dokuz oy hiç sayılmadığı için | Müze o gün ziyarete kapalı olduğu için
q5 Müzeyi isteyenler için en uygun davranış hangisidir? | | Sonuca uyup bir dahaki gezi için müzeyi önermek | Geziye katılmayıp evde oturmayı seçmek | Hayvanat bahçesini isteyenlere küsüp konuşmamak
b Grup çalışması¶Dört arkadaş bir afiş hazırlıyor.¶İpek başlığı yazdı.¶Mert resim çizdi.¶Sena boyadı.¶Kerem yalnızca izledi.
q2 Resmi kim çizdi? | | Mert | İpek | Sena
q4 Kerem'in yalnızca izlemesi grubu nasıl etkiler? | | Onun işi öbürlerine kalır | Afiş daha çabuk biter | Boyalar azalır
q5 Kerem'i işe katmak için en iyi söz hangisidir? | | "Kerem, kenar süslerini sen yapar mısın?" | "Kerem, sen karışma, biz hallederiz." | "Kerem, sen yine yalnızca izle, olur mu?"
`);

/* ---------- 2. sınıf Hayat Bilgisi, 2. öğrenme alanı: Sağlığım ve Güvenliğim ---------- */
BANK.deneme(`
#HB.2.2.1
q1 Hangisi sağlıklı bir alışkanlıktır? | 💚 | Her gün meyve yemek | Her gün cips yemek | Gece geç yatmak
q1 Düzenli spor yapmak neyi sağlar? | 🏃 | Bedenimizin güçlenmesini | Hastalanmamızı | Yorgun kalmamızı
q1 Hangisi sağlıksız bir alışkanlıktır? | 🚫 | Öğün atlamak | Su içmek | Sebze yemek
q1 Dengeli beslenmek ne demektir? | 🥗 | Her besin grubundan yeterince yemek | Sadece tatlı yemek | Hiç yememek
q1 Büyümemize yardım eden alışkanlık hangisidir? | 🌱 | Düzenli uyumak | Öğün atlamak | Hep oturmak
q1 Hangisini her gün yapmalıyız? | 🪥 | Dişlerimizi fırçalamak | Gece geç yatmak | Öğün atlamak

q2 Uzun süre ekran karşısında kalmak hangisine yol açar? | 📺 | Göz yorgunluğuna | Daha iyi uykuya | Güçlü kaslara
q2 Ellerimizi neden sık sık yıkarız? | 🧼 | Mikroplardan korunmak için | Ellerimiz büyüsün diye | Su harcamak için
q2 Uykusuz kalan bir çocuk ertesi gün nasıl olur? | 😴 | Yorgun ve dikkatsiz | Çok dinç | Daha uzun boylu
q2 Kahvaltı yapmadan okula gelen çocuk derste nasıl olur? | 🍳 | Çabuk yorulur | Daha dikkatli olur | Hiç acıkmaz
q2 Süt ve yoğurt neden büyümemize yardım eder? | 🥛 | Kemiklerimizi güçlendirir | Uykumuzu kaçırır | Bizi yorar

q3 Yarın sabah erken kalkacaksın. Bu akşam ne yaparsın? | 🌙 | Erken yatarım | Geç saate kadar çizgi film izlerim | Yatmadan önce şeker yerim
q3 Okuldan eve geldin ve acıktın. Hangisi sağlıklı bir seçimdir? | 🎒 | Bir meyve ve bir bardak süt | Bir paket cips | Bir kutu gazlı içecek
q3 Teneffüste bedenini en çok hangisi hareket ettirir? | 🤸 | Bahçede ip atlamak | Sırada oturmak | Kitap okumak

q4 Cem her gün yürüyor. Can hep oturuyor. İkisinin bedeni arasında nasıl bir fark oluşur? | 🚶 | Cem'in kasları daha güçlü olur | Can'ın kasları daha güçlü olur | Hiçbir fark oluşmaz
q4 Zeynep bu hafta her sabah kahvaltı yaptı. Derslerde daha dikkatliydi. Bu iki durum arasındaki ilişki nedir? | 🔍 | Kahvaltı ona enerji verdi | Dikkatli olunca acıktı | İkisinin ilgisi yok
q4 Ece'nin dişi ağrıyor. Hangi alışkanlığı buna yol açmış olabilir? | 🦷 | Yatmadan önce şeker yemesi | Her sabah kahvaltı yapması | Her gün su içmesi

q5 Kerem "Hiç uyumasam daha çok oynarım." diyor. Bu düşünce için ne söylenir? | 🤔 | Katılmam; uykusuz beden yorulur | Katılırım; uyku gereksizdir | Katılırım; oyun uykudan önemlidir
q5 Sınıfta sağlıklı beslenme günü yapılacak. Hangi öneri amaca en uygundur? | 👍 | Herkes bir meyve getirsin | Herkes bir paket cips getirsin | Herkes gazlı içecek getirsin
q5 Defne akşamları geç saate kadar tablet kullanıyor ve geç uyuyor. Ona en iyi öneri hangisidir? | 📱 | Tableti yemekten önce kullan, erken yat | Tableti yatakta kullan | Uykun gelince tableti aç

b Elif'in uyku çizelgesi¶Pazartesi: 9'da yattı, dinç uyandı.¶Salı: 11'de yattı, yorgun uyandı.¶Çarşamba: 9'da yattı, dinç uyandı.¶Perşembe: 11'de yattı, yorgun uyandı.
q2 Elif hangi gün geç yattı? | | Salı | Pazartesi | Çarşamba
q4 Çizelgeye göre Elif neden bazı sabahlar yorgun uyanıyor? | | Önceki gece geç yattığı için | Önceki gece erken yattığı için | Sabah kahvaltı yaptığı için
q5 Elif her sabah dinç uyanmak istiyor. Ona hangi öneri verilmeli? | | Her akşam 9'da yat | Her gece 11'de yat | Bir gün erken, bir gün geç yat

b İki beslenme çantası¶Deniz'in çantası: peynirli ekmek, elma, su.¶Ada'nın çantası: cips, çikolata, gazlı içecek.
q2 Deniz'in çantasında hangisi var? | | Elma | Çikolata | Cips
q4 İki çanta arasındaki fark nedir? | | Deniz'in çantasındakiler büyümeye yardım eder | Ada'nın çantasında daha çok meyve var | İki çantada da su var
q5 Ada çantasını daha sağlıklı yapmak istiyor. En uygun değişiklik hangisidir? | | Cips yerine meyve, gazlı içecek yerine su koymak | Çikolata yerine cips koymak | Çantaya hiçbir şey koymamak

b Mert'in bir günü¶Mert sabah kahvaltı yapmadan okula gitti. Teneffüste bahçede top oynadı. Okuldan sonra üç saat tablet oynadı. Akşam sebze yemeği yedi.
q2 Mert teneffüste ne yaptı? | | Bahçede top oynadı | Sınıfta oturdu | Tablet oynadı
q4 Mert'in hangi iki davranışı sağlıklı büyümesine yardım eder? | | Top oynaması ve sebze yemesi | Kahvaltı yapmaması ve tablet oynaması | Tablet oynaması ve top oynaması
q5 Mert yarın daha sağlıklı bir gün geçirmek istiyor. En iyi plan hangisidir? | | Kahvaltı yapar, tableti yarım saat kullanır | Kahvaltı yapmaz, bahçeye de çıkmaz | Tableti beş saat kullanır
a Mert için daha sağlıklı yeni bir gün planı hazırla ve anlat. | Kahvaltıyı plana ekler | Tablet süresini kısaltır | Planı sabah, öğlen ve akşam sırasıyla anlatır

b Bir günde içilen su¶Ayşe: 6 bardak¶Burak: 2 bardak¶Cemre: 5 bardak¶Burak öğleden sonra kendini yorgun hissetti.
q2 En çok suyu kim içti? | | Ayşe | Burak | Cemre
q4 Burak'ın yorgun hissetmesi hangisiyle ilgili olabilir? | | Az su içmesiyle | Çok su içmesiyle | Arkadaşlarının su içmesiyle
q5 Burak yarın için bir karar veriyor. En doğru karar hangisidir? | | Suluğumu yanımda taşır, her teneffüs su içerim | Su yerine gazlı içecek içerim | Yalnızca akşam bir bardak su içerim

b
a Kendin için sağlıklı bir gün planla. Sabah, öğlen ve akşam neler yapacağını anlat. | En az üç sağlıklı alışkanlık söyler | Alışkanlıkları günün bölümlerine yerleştirir | Bir alışkanlığın yararını açıklar
a Sağlıklı bir beslenme çantası hazırlıyorsun. İçine neler koyarsın? Nedenini anlat. | Farklı besin gruplarından yiyecek seçer | Seçimini büyüme ve sağlıkla ilişkilendirir | Sağlıksız bir yiyeceğin yerine ne koyacağını söyler
a Arkadaşların daha çok su içsin istiyorsun. Onlar için bir öneri hazırla ve anlat. | Uygulanabilir bir öneri söyler | Önerinin nasıl işe yarayacağını açıklar | Su içmenin yararına değinir

#HB.2.2.2
q3 İnternette tanımadığın biri adresini sorarsa ne yaparsın? | 🌐 | Söylemem, aileme haber veririm | Hemen söylerim | Fotoğrafımı da gönderirim
q1 Şifreni kimlerle paylaşabilirsin? | 🔑 | Sadece ailemle | Tüm arkadaşlarımla | İnternette herkesle
q3 Çevrim içi bir oyunda rahatsız edici bir mesaj aldın. Ne yaparsın? | 💬 | Cevap vermem, bir büyüğe gösteririm | Cevap yazarım | Kimseye söylemem
q1 İnternette bir şey indirmeden önce ne yaparız? | ⬇️ | Ailemize sorarız | Hemen indiririz | Arkadaşa göndeririz
q1 Hangisi kişisel bilgidir? | 🪪 | Ev adresim | En sevdiğim renk | Hava durumu
q1 Ekranda uzun süre kalmamak için ne yaparız? | ⏰ | Aile ile süre belirleriz | Gece boyu oynarız | Hiç ara vermeyiz
q2 İnternette gördüğümüz her bilgi doğru mudur? | 🤔 | Hayır, büyüklere danışarak kontrol ederiz | Evet, hepsi doğrudur | Sadece reklamlar doğrudur
q2 Şifremizi neden gizli tutarız? | 🔑 | Hesabımıza başkası girmesin diye | Şifremizi çabucak unutalım diye | İnternet hızlansın diye
q2 Tanımadığımız birinin gönderdiği bağlantıya neden tıklamayız? | 🔗 | Zararlı olabilir | Çok uzundur | Renksizdir
q4 Ada oyunda yalnızca takma adını kullanıyor. Cem gerçek adını ve okulunu yazıyor. Hangisi daha güvende? | 🎮 | Ada; kişisel bilgisini paylaşmıyor | Cem; herkes onu tanıyor | İkisi de aynı ölçüde güvende
q4 Bir sitede "Ödül kazandın, adresini yaz!" yazıyor. Bu yazının amacı ne olabilir? | 🎁 | Kişisel bilgini ele geçirmek | Sana gerçekten ödül göndermek | Ödevine yardım etmek
q5 Oyun arkadaşın "Şifreni söylersen sana puan veririm." diyor. En doğru karar hangisidir? | 🎮 | Şifremi vermem, aileme söylerim | Şifremi verir, puanı alırım | Şifremin yarısını söylerim
q5 Kerem "İnternette herkes arkadaşımdır, bilgilerimi yazabilirim." diyor. Bu düşünce için ne söylenir? | 🤔 | Katılmam; tanımadığımız kişilere bilgi verilmez | Katılırım; internetteki herkes iyi niyetlidir | Katılırım; bilgi paylaşmak zararsızdır
a Küçük kardeşine internette güvende kalması için üç öğüt ver. | Kişisel bilgiyi paylaşmamayı söyler | Bir büyüğe haber vermeyi söyler | Öğütlerini nedenleriyle açıklar
a Oyun oynarken tanımadığın biri sana nerede oturduğunu sordu. Ne yaparsın? Adım adım anlat. | Bilgi vermeyeceğini söyler | Bir büyüğe haber verir | Sohbeti kapatmaya ya da kişiyi engellemeye değinir
b Oyundaki mesaj¶Zeynep tablette oyun oynuyor.¶Tanımadığı biri yazıyor: "Kaç yaşındasın? Hangi okula gidiyorsun?"¶Zeynep ne yapacağını düşünüyor.
q2 Mesajı yazan kişi Zeynep'ten ne öğrenmek istiyor? | | Yaşını ve okulunu | En sevdiği oyunu | Ödevini
q4 Bu mesajda Zeynep'i uyarması gereken şey nedir? | | Tanımadığı birinin kişisel bilgi istemesi | Mesajın yalnızca iki sorudan oluşması | Oyunun o gün çok zor ilerlemesi
q5 Zeynep için en doğru karar hangisidir? | | Cevap yazmayıp ailesine göstermek | Yaşını ve okulunu yazmak | Arkadaşının bilgilerini yazmak
b Ailenin ekran kuralları¶Tablet günde en çok 1 saat kullanılır.¶Yeni oyun indirmeden önce izin alınır.¶Şifreler yalnızca aileyle paylaşılır.¶Rahatsız eden bir şey olursa hemen söylenir.
q2 Kurallara göre tablet günde en çok ne kadar kullanılır? | | 1 saat | 3 saat | Bütün gün
q4 Bu kuralların ortak amacı nedir? | | Çocuğun internette güvende olması | Tabletin uzun süre eskimeden kalması | Evdeki oyun sayısının çoğalması
q5 Ali yeni bir oyun indirmek istiyor. Kurallara en uygun davranış hangisidir? | | Önce ailesinden izin ister | Gizlice indirir | Arkadaşının şifresini kullanır
a Kendi evin için üç ekran kuralı öner ve nedenlerini anlat. | Üç kural söyler | Süre ya da izin konusuna değinir | Kuralların nedenini açıklar

#HB.2.2.3
q1 Dur levhasının şekli nasıldır? | 🛑 | Sekizgen | Üçgen | Daire
q1 Uyarı levhaları genellikle hangi şekildedir? | ⚠️ | Üçgen | Sekizgen | Yıldız
q1 Yasaklama levhaları genellikle hangi şekildedir? | ⛔ | Daire | Üçgen | Kare
q1 Bilgi veren levhalar genellikle hangi renktedir? | 🟦 | Mavi | Siyah | Mor
q2 İçinde iki çocuk resmi olan üçgen levha neyi gösterir? | 🚸 | Okul geçidi | Hastane | Benzinlik
q1 "P" harfli mavi levha neyi gösterir? | 🅿️ | Park yeri | Polis | Pazar
q1 "H" harfli levha neyi gösterir? | 🏥 | Hastane | Hamam | Havuz
q2 Sürücüler okul geçidi levhasını görünce ne yapmalıdır? | 🚸 | Yavaşlamalıdır | Hızlanmalıdır | Korna çalmalıdır
q3 Yolun karşısına geçeceksin. Hangi levhanın olduğu yeri seçersin? | 🚶 | Yaya geçidi | Park yeri | Girilmez
q3 Ailenle arabayla hastaneye gidiyorsunuz. Hangi levhayı izlersiniz? | 🏥 | "H" harfli levhayı | "P" harfli levhayı | Dur levhasını
q3 Bisikletini güvenle sürmek için hangi levhanın olduğu yolu seçersin? | 🚲 | Bisiklet yolu | Girilmez | Park etmek yasak
q4 Üçgen bir levha ile kırmızı daire biçimindeki bir levha arasındaki fark nedir? | ⚠️ | Üçgen uyarır, daire yasaklar | İkisi de park yerini gösterir | Üçgen yasaklar, daire uyarır
q4 Bir sokağın başında "Girilmez" levhası var ama bir araç o sokağa giriyor. Bu durum neye yol açabilir? | ⛔ | Kazaya | Yolun kısalmasına | Trafiğin rahatlamasına
q5 Okulun önündeki yola bir levha konacak. En uygun levha hangisidir? | 🏫 | Okul geçidi levhası | Park yeri levhası | Hastane levhası
a Okulunun bahçesi için yeni bir uyarı levhası tasarla. Şeklini, rengini ve ne anlattığını söyle. | Levhanın şeklini ve rengini söyler | Levhanın neyi anlattığını açıklar | Şekil ile anlam arasında bağ kurar (uyarı için üçgen gibi)
a Evden okula giderken gördüğün levhaları ve ne anlama geldiklerini anlat. | En az iki levha söyler | Levhaların anlamını doğru açıklar | Levhaya göre nasıl davranılacağını söyler
b Okul yolu¶Elif evden okula yürüyor.¶Önce yaya geçidi levhasını görüyor.¶Sonra okul geçidi levhasını görüyor.¶Okulun yanında "P" harfli mavi bir levha var.
q2 Elif ilk olarak hangi levhayı görüyor? | | Yaya geçidi levhasını | Okul geçidi levhasını | Park yeri levhasını
q4 Okul geçidi levhası Elif'e neyi haber veriyor? | | Okula yaklaştığını | Hastaneye yaklaştığını | Yolun bittiğini
q5 Elif karşıya geçecek. En güvenli yer neresidir? | | Yaya geçidi levhasının olduğu yer | Park yerinin önündeki boşluk | Duran iki arabanın arasındaki yer
b Levhaların şekilleri¶Üçgen levhalar: uyarır.¶Kırmızı daire levhalar: yasaklar.¶Mavi kare levhalar: bilgi verir.¶Kırmızı sekizgen levha: "Dur" der.
q2 "Dur" levhası hangi şekildedir? | | Sekizgen | Üçgen | Kare
q4 Kaygan yol levhası sürücüyü uyarır. Buna göre şekli nasıldır? | | Üçgen | Daire | Sekizgen
q5 Hastaneyi gösteren levha bilgi verir. Buna en uygun levha hangisidir? | | Mavi kare levha | Kırmızı daire levha | Üçgen levha

#HB.2.2.4
q1 112 aranınca önce ne söylenir? | 📞 | Ne olduğu | En sevdiğim yemek | Oyuncaklarım
q2 Görevliye adresimizi neden söyleriz? | 🏠 | Yardım doğru yere gelsin diye | Oyun olsun diye | Gerek yok
q1 Görevliyle konuşurken nasıl konuşuruz? | 🔉 | Sakin ve açık | Bağırarak ve hızlı | Hiç konuşmadan
q1 Görevli telefonu kapatmanı söyleyene kadar ne yaparsın? | ☎️ | Hatta beklerim | Hemen kapatırım | Başkasını ararım
q1 Acil durumda kimden yardım isteriz? | 👮 | Polis, itfaiyeci ya da sağlık görevlisinden | Tanımadığım herhangi birinden | Hiç kimseden
q2 Hangi durumda 112 aranır? | 🚑 | Biri yaralandığında | Ödevim bitmediğinde | Canım sıkıldığında
q2 Acil numarayı şaka için aramak neden yanlıştır? | 🚫 | Gerçek ihtiyacı olanların yardımı gecikir | Telefon bozulur | Numara değişir
q3 Parkta bir arkadaşın düştü ve ayağa kalkamıyor. Ne yaparsın? | 🚑 | En yakın büyüğe haber veririm | Onu orada bırakıp oynarım | Kolundan çekerek kaldırırım
q3 112'yi aradın. Görevli "Neredesin?" diye sordu. Ne söylersin? | 📍 | Bulunduğum yerin adresini | En sevdiğim oyunu | Kaç yaşında olduğumu
q4 İki çocuk 112'yi arıyor. Biri bağırarak konuşuyor, öbürü sakince adresi söylüyor. Yardım hangisine daha çabuk ulaşır? | 📞 | Adresi sakince söyleyene | Bağırarak konuşana | İkisine de aynı anda
q4 Görevli adresi iki kez sordu. Bunun nedeni ne olabilir? | 🏠 | Adresi doğru anlamak istemesi | Konuşmayı uzatmak istemesi | Çocuğu sınamak istemesi
q5 Deniz "112'yi arayıp hemen kapatırım, onlar beni bulur." diyor. Bu düşünce için ne söylenir? | 🤔 | Katılmam; ne olduğunu ve adresi söylemeli | Katılırım; görevliler her şeyi bilir | Katılırım; konuşmak zaman kaybıdır
a 112'yi aradığını düşün: Parkta bir çocuk düştü ve kalkamıyor. Görevliye neler söylersin? Canlandır. | Ne olduğunu söyler | Bulunduğu yeri söyler | Sakin ve anlaşılır konuşur
a Markette aileni kaybettin. Görevliden nasıl yardım istersin? Canlandır. | Görevliye kibarca seslenir | Adını ve durumunu söyler | Ailesinin adını söyler ya da orada bekleyeceğini belirtir
b Bir telefon konuşması¶Görevli: "112, buyurun."¶Çocuk: "Parkta arkadaşım düştü, kalkamıyor."¶Görevli: "Neredesiniz?"¶Çocuk: "Çınar Parkı'ndayız. Okulun karşısında."
q2 Çocuk nereden arıyor? | | Çınar Parkı'ndan | Okuldan | Evden
q4 Çocuğun verdiği hangi bilgi ekibin yeri bulmasını kolaylaştırır? | | Parkın okulun karşısında olması | Arkadaşının yerde kalkamaması | Parkın kalabalık olması
q5 Çocuk bundan sonra ne yapmalı? | | Görevli söyleyene kadar hatta kalmalı | Adresi söyler söylemez telefonu kapatmalı | Arkadaşını bırakıp parktan uzaklaşmalı
b Kimden yardım isteriz?¶Yangın: itfaiye¶Kaza ve hastalık: sağlık görevlisi¶Kaybolma ve güvenlik: polis¶Hepsi için aranacak numara: 112
q2 Yangında hangi ekip gelir? | | İtfaiye | Polis | Sağlık görevlisi
q4 Üç ekibin ortak yanı nedir? | | Hepsine 112'den ulaşılır | Hepsi yangın söndürür | Hepsi hastanede çalışır
q5 Alışveriş merkezinde aileni kaybettin. Kimden yardım istemek en uygundur? | | Güvenlik görevlisinden ya da polisten | Oradan geçen, tanımadığın bir müşteriden | Hiç kimseden; tek başına dışarı çıkarsın
`);

/* ---------- 2. sınıf Hayat Bilgisi, 3. öğrenme alanı: Ailem ve Toplum ---------- */
BANK.deneme(`
#HB.2.3.1
q1 Aile bize neler sağlar? | 🏡 | Sevgi, güven ve bakım | Sadece oyuncak | Hiçbir şey
q1 Ailemizde sorun olunca ne yaparız? | 🗣️ | Konuşarak çözeriz | Kapıyı çarparız | Kimseyle konuşmayız
q1 Aile bireyleri birbirine nasıl destek olur? | 🤝 | Yardımlaşarak | Kıskanarak | Kavga ederek
q2 Aile neden önemlidir? | 💞 | Bizi korur ve büyütür | Önemli değildir | Sadece yemek yapar
q1 Ailecek yapılabilecek güzel etkinlik hangisidir? | 🧺 | Birlikte piknik yapmak | Herkesin odasına kapanması | Hiç konuşmamak
q1 Büyükanne ve büyükbabalarımıza nasıl davranırız? | 👵 | Saygı ve sevgiyle | Umursamadan | Kabaca
q2 Aile içinde güven nasıl oluşur? | 🤞 | Doğru söyleyerek ve sözümüzü tutarak | Yalan söyleyerek | Sır saklamayarak
q2 Hasta olduğumuzda ailemizin bize bakması neyi gösterir? | 🤒 | Bizi sevdiklerini ve koruduklarını | Bizi cezalandırdıklarını | O gün başka hiçbir işlerinin olmadığını
q3 Evde sofra kurulacak ve herkes yorgun. Ne yaparsın? | 🍽️ | Sofranın kurulmasına yardım ederim | Odama gider, kapımı kapatırım | Televizyonu açar, yemeği beklerim
q3 Kardeşin ödevinde zorlanıyor. Ne yaparsın? | 📖 | Ona yardım etmeyi öneririm | Bilemediği için onunla alay ederim | Defterini saklarım
q4 Bir ailede herkes işleri paylaşıyor, öbüründe bütün işleri tek kişi yapıyor. İlk ailede herkes daha az yoruluyor. Neden? | 🧹 | Yardımlaşma işleri kolaylaştırır | Evleri öbür aileninkinden küçüktür | Sabahları daha geç kalkarlar
q5 Ege "Ailede yardım etmek yalnızca büyüklerin işidir." diyor. Bu düşünce için ne söylenir? | 🤔 | Katılmam; çocuklar da gücü yettiğince yardım eder | Katılırım; çocukların evde hiçbir görevi bulunmaz | Katılırım; yardım etmek çocuklar için çok zordur
a Ailenin neden önemli olduğunu kendi cümlelerinle anlat. | En az iki neden söyler | Sevgi, güven ya da bakımdan söz eder | Düşüncesini bir örnekle açıklar
a Ailece birlikte yapılacak bir etkinlik planla. Kim ne yapacak? Anlat. | Etkinliği ve yerini söyler | Aile bireylerine görev verir | Etkinliğin aileye ne katacağını söyler
b Pazar kahvaltısı¶Baba çay demledi.¶Anne yumurta pişirdi.¶Elif sofrayı kurdu.¶Küçük Can ekmekleri taşıdı.¶Hep birlikte kahvaltı ettiler.
q2 Sofrayı kim kurdu? | | Elif | Can | Baba
q4 Bu ailede kahvaltının çabuk hazırlanmasını sağlayan nedir? | | Herkesin bir iş üstlenmesi | Evin büyük olması | Kahvaltının az olması
q5 Bu aile için hangisi söylenebilir? | | Yardımlaşan bir ailedir | Herkes ayrı yemek yer | İşleri tek kişi yapar
b Dedeye ziyaret¶Arda'nın dedesi hastalandı.¶Arda ve ailesi onu ziyaret etti.¶Arda dedesine bir resim yaptı.¶Dedesi çok mutlu oldu.
q2 Arda dedesine ne yaptı? | | Resim | Pasta | Oyuncak
q4 Dedenin mutlu olmasının nedeni nedir? | | Ailesinin onu düşünmesi | Hasta olması | Resmin büyük olması
q5 Bu olay ailenin hangi yönünü en iyi anlatır? | | Zor günde destek olmasını | Birlikte alışveriş yapmasını | Aynı evde oturmasını

#HB.2.3.2
q1 Toplu taşımada yaşlı birini görünce ne yaparız? | 🚌 | Yerimizi veririz | Görmezden geliriz | Çantamızı koltuğa koyarız
q1 Kütüphanede nasıl davranırız? | 📚 | Sessiz oluruz | Şarkı söyleriz | Koşarız
q1 Asansöre binerken ne yaparız? | 🛗 | Önce inenleri bekleriz | İtişerek gireriz | Kapıyı tutup oynarız
q1 Sinemada ne yapılmaz? | 🎬 | Yüksek sesle konuşulmaz | Film izlenmez | Oturulmaz
q1 Sırada beklerken ne yaparız? | 🧍 | Sıramızı bekleriz | Öne geçeriz | Arkadakini iteriz
q1 Komşumuzla karşılaşınca ne yaparız? | 👋 | Selam veririz | Başımızı çeviririz | Kaçarız
q3 Parkta salıncağı kullanmak isteyen başkaları da varsa ne yaparız? | 🛝 | Sırayla kullanırız | Hiç inmeyiz | Kavga ederiz
q2 Sırada beklemek neden önemlidir? | 🧍 | Herkesin hakkı korunur | İşler daha uzun sürer | Kimse alışveriş yapamaz
q2 Kütüphanede sessiz olmamızın nedeni nedir? | 📚 | Okuyanları rahatsız etmemek | Kitapların yıpranmaması | Işıkların sönmemesi
q3 Markette istemeden birinin ayağına bastın. Ne dersin? | 🙇 | "Özür dilerim." | "Dikkat etseydin." | Hiçbir şey demem
q3 Otobüste oturuyorsun. Yaşlı bir yolcu ayakta kaldı. Ne yaparsın? | 🚌 | Yerimi veririm | Camdan dışarı bakarım | Uyuyormuş gibi yaparım
q4 Bir kişi çöpünü yere attı, bir başkası çöp kutusuna attı. Hangisi çevresindekileri düşünmüştür? | 🗑️ | Kutuya atan; ortak alanı temiz tutar | Yere atan; daha hızlıdır | İkisi de aynı ölçüde düşünmüştür
q5 Sinemada biri telefonla yüksek sesle konuşuyor. Bu davranışı nasıl değerlendirirsin? | 🎬 | Nazik olmadı; dışarı çıkıp konuşmalıydı | Uygundu; gelen her telefon çok önemlidir | Uygundu; film zaten seslidir
a Bir komşunuzla kapıda karşılaştın. Onunla nasıl selamlaşırsın? Canlandır. | Selam verir | Hal hatır sorar ya da iyi dilek söyler | Güler yüzlü ve saygılı konuşur
a Kantinde biri sıranın önüne geçti. Ona kibarca ne söylersin? | Kibar bir dille durumu söyler | Sıranın yerini gösterir | Bağırmadan, saygılı konuşur
b Otobüste¶Otobüs kalabalık.¶Yaşlı bir amca ayakta duruyor.¶Selin oturuyor ve kitap okuyor.¶Yanındaki çocuk yüksek sesle müzik dinliyor.
q2 Otobüste ayakta duran kim? | | Yaşlı bir amca | Selin | Şoför
q4 Yüksek sesle müzik dinleyen çocuğun davranışı öbür yolcuları nasıl etkiler? | | Rahatsız eder | Sevindirir | Dinlendirir
q5 Selin için en nazik davranış hangisidir? | | Yerini yaşlı amcaya vermek | Kitabını okumayı sürdürmek | Gözlerini kapatmak
b Fırında sıra¶Fırında beş kişi sırada bekliyor.¶Bir çocuk koşarak geldi ve en öne geçti.¶Sıradaki teyze: "Yavrum, sıra var." dedi.
q2 Sırada kaç kişi bekliyordu? | | Beş | İki | On
q4 Teyze neden "Sıra var." dedi? | | Çocuk sırasını beklemediği için | Fırında ekmek kalmadığı için | Çocuk geç kaldığı için
q5 Çocuk için en doğru davranış hangisidir? | | Özür dileyip sıranın sonuna geçmek | Duymamış gibi önde durmayı sürdürmek | Fırından koşarak çıkmak
a O çocuğun yerinde olsan teyzeye ne söylerdin? Canlandır. | Özür diler | Hatasını kabul eder | Sıraya geçeceğini söyler

#HB.2.3.3
q1 Okulda hangi görev senin sorumluluğundur? | 🏫 | Sıramı temiz tutmak | Okulu boyamak | Öğretmeni seçmek
q1 Mahallemizde bize düşen sorumluluk hangisidir? | 🏘️ | Çöpleri çöp kutusuna atmak | Duvarlara yazı yazmak | Gürültü yapmak
q1 Sınıf nöbetçisi ne yapar? | 🧹 | Sınıfın düzenine yardım eder | Ders anlatır | Not verir
q1 Ortak kullanılan eşyaları nasıl kullanırız? | 🛝 | Özenle ve paylaşarak | Kırarak | Saklayarak
q2 Ödevlerini zamanında yapmak neyi gösterir? | 📒 | Sorumluluk sahibi olduğumuzu | Tembel olduğumuzu | Önemsiz olduğunu
q2 Evde hangi görevi üstlenebilirsin? | 🐟 | Balığımı beslemek | Arabayı tamir etmek | Faturaları ödemek
q2 Sorumluluklarımızı yerine getirince ne olur? | 😊 | Çevremizdekiler bize güvenir | Kimse bize güvenmez | Her şey bozulur
q3 Kütüphaneden aldığın kitabın süresi yarın doluyor. Ne yaparsın? | 📚 | Yarın geri götürürüm | Bir ay daha bende kalır | Arkadaşıma veririm
q3 Sınıf nöbetçisisin ve teneffüs zili çaldı. Ne yaparsın? | 🧹 | Pencereyi açar, tahtayı silerim | Hemen bahçeye koşarım | Arkadaşımın çantasını karıştırırım
q4 Efe çiçeğini her gün suladı, Naz sulamayı unuttu. Efe'nin çiçeği büyüdü, Naz'ınki soldu. Bu durum neyi gösterir? | 🌱 | Görevini yapmanın sonucu etkilediğini | Efe'nin saksısının büyük olduğunu | Çiçeklerin su sevmediğini
q5 Ödevini unutan Can "Defterimi rüzgâr uçurdu." dedi. Bu davranışı nasıl değerlendirirsin? | 📒 | Sorumlu davranmadı; doğruyu söyleyip ödevini yapmalıydı | Sorumlu davrandı; öğretmenini üzmemek için bahane buldu | Sorumlu davrandı; ödev unutmak herkesin başına gelir
q5 Parkta kırık bir salıncak gördün. En sorumlu davranış hangisidir? | 🛝 | Bir büyüğe ya da görevliye haber vermek | Kırık olsa da üstünde sallanmayı denemek | Görmemiş gibi yapıp kimseye söylememek
a Evde ve okulda üstlendiğin görevleri anlat. Birini yapmazsan ne olur? | En az iki görev söyler | Görev yapılmayınca ne olacağını açıklar | Sorumluluk ile güven arasında bağ kurar
a Sınıfınız için bir görev çizelgesi hazırla. Hangi görevler olsun, kimler yapsın? Anlat. | En az üç görev söyler | Görevlerin sırayla ve adil paylaşılmasına değinir | Çizelgenin yararını söyler
b Evdeki görev çizelgesi¶Pazartesi: Ali sofrayı kurar.¶Salı: Ali çiçekleri sular.¶Çarşamba: Ali odasını toplar.¶Not: Salı günü çiçekler sulanmadı.
q2 Ali çarşamba günü hangi görevi yapar? | | Odasını toplar | Sofrayı kurar | Çiçekleri sular
q4 Nota göre Ali hangi görevini aksatmıştır? | | Çiçekleri sulamayı | Sofrayı kurmayı | Odasını toplamayı
q5 Ali için en sorumlu davranış hangisidir? | | Çiçekleri hemen sulamak ve görevlerini not almak | Unutulmasın diye çizelgeyi duvardan indirmek | Bundan sonra bütün görevleri kardeşine bırakmak
b Sınıfın kitaplığı¶Sınıf kitaplığında 20 kitap var.¶Kitap alan, adını deftere yazar.¶Kitap bir hafta içinde geri getirilir.¶Bu hafta 3 kitap geri gelmedi.
q2 Kitap alan öğrenci ne yapar? | | Adını deftere yazar | Kitabı evde bırakır | Kitabı arkadaşına verir
q4 Geri gelmeyen kitaplar sınıfı nasıl etkiler? | | Başkaları o kitapları okuyamaz | Kitaplık daha düzenli olur | Kitaplar çoğalır
q5 Sorunu çözmek için en uygun öneri hangisidir? | | Kitap alanlara süreyi hatırlatmak | Kitaplığı tamamen kapatıp kilitlemek | Kimseye kitap vermemek
`);

/* ---------- 2. sınıf Hayat Bilgisi, 4. öğrenme alanı: Yaşadığım Yer ve Ülkem ---------- */
BANK.deneme(`
#HB.2.4.1
q1 Tarihî mekân hangisidir? | 🏛️ | Eski bir cami, kale ya da han | Yeni açılan market | Otopark
q1 Doğal güzellik hangisidir? | 🏞️ | Şelale | Alışveriş merkezi | Otoyol
q1 Tarihî yerleri gezerken ne yapmamalıyız? | 🚫 | Duvarlara yazı yazmamalıyız | Fotoğraf çekmemeliyiz | Yürümemeliyiz
q2 Göl, dağ ve orman nasıl oluşmuştur? | ⛰️ | Doğal olarak | İnsanlar yapmıştır | Fabrikada
q2 Kale, köprü ve saray nasıl oluşmuştur? | 🏰 | İnsanlar tarafından yapılmıştır | Kendiliğinden | Rüzgârla
q1 Doğal güzellikleri nasıl koruruz? | 🌳 | Çöplerimizi bırakmayız | Ağaçları keseriz | Çiçek koparırız
q1 Müzede neleri görebiliriz? | 🏺 | Eski eşyaları ve eserleri | Sadece oyuncakları | Hiçbir şeyi
q2 Tarihî mekânları neden koruruz? | 🏛️ | Geçmişimizi gelecek kuşaklara aktarmak için | Yerlerine daha yeni binalar yapabilmek için | Daha çok fotoğraf çekmek için
q2 Hangisini bir doğa gezisinde görebilirsin? | 🏞️ | Şelale | Han | Saray
q3 Sınıfça bir mağarayı geziyorsunuz. Ne yaparsın? | 🕳️ | Sarkıtlara dokunmadan gezerim | Duvara adımı yazarım | Taşlardan koparıp alırım
q4 Şelale ile kale arasındaki temel fark nedir? | 🏰 | Şelale doğal, kale insan yapımıdır | İkisi de insanların yaptığı yerlerdir | Şelale eski, kale yenidir
q4 Bir kalenin duvarlarına yazı yazılmış, taşları sökülmüş. Bunun sonucu ne olur? | 🧱 | Tarihî mekân zarar görür | Kale daha güzel görünür | Kale daha sağlam olur
q5 Göl kıyısında piknik yapılacak. Doğayı korumak için en uygun karar hangisidir? | 🧺 | Çöpleri toplayıp yanımızda götürmek | Çöpleri kimse görmeden göle atmak | Ateşi söndürmeden gitmek
a Yaşadığın yerde gezdiğin tarihî bir yeri ya da doğal bir güzelliği tanıt. | Yerin adını ve türünü söyler (tarihî ya da doğal) | Orada neler gördüğünü anlatır | Neden korunması gerektiğini söyler
a Tarihî bir mekânı gezecek arkadaşların için üç kural hazırla ve anlat. | Üç kural söyler | Kuralların korumayla ilgisini açıklar | Kurallara uyulmazsa ne olacağını söyler
b Bir gezi günü¶Sınıf önce eski bir taş köprüyü gezdi.¶Sonra şelaleye yürüdü.¶En son müzede eski paraları gördü.¶Öğretmen: "Bunlara zarar vermeyelim." dedi.
q2 Sınıf müzede ne gördü? | | Eski paraları | Şelaleyi | Köprüyü
q4 Gezilen yerlerden hangisi doğal güzelliktir? | | Şelale | Taş köprü | Müze
q5 Öğretmenin uyarısına en uygun davranış hangisidir? | | Eserlere dokunmadan bakmak | Köprü taşına adını kazımak | Şelaleye çöp atmak
b İki fotoğraf¶Birinci fotoğraf: Yüzlerce yıllık bir han. Taş duvarları ve büyük bir kapısı var.¶İkinci fotoğraf: Bir mağara. İçinde sarkıtlar var.
q2 Hangi fotoğrafta sarkıtlar var? | | İkincisinde | Birincisinde | İkisinde de
q4 Han ile mağarayı birbirinden ayıran özellik nedir? | | Hanı insanlar yapmış, mağara doğal oluşmuştur | İkisi de kendiliğinden, doğal yolla oluşmuştur | İkisini de yüzlerce yıl önce insanlar yapmıştır
q5 İkisini de korumak için ortak kural hangisi olabilir? | | Zarar vermeden gezmek | İçinde ateş yakmak | Duvarlarına resim yapmak

#HB.2.4.2
q1 Mahallenin yöneticisi kimdir? | 🏘️ | Muhtar | Vali | Kaymakam
q1 İlin yöneticisi kimdir? | 🏛️ | Vali | Muhtar | Okul müdürü
q1 İlçenin yöneticisi kimdir? | 🏢 | Kaymakam | Vali | Muhtar
q1 Şehrin temizliği, parkları ve yolları ile hangi kurum ilgilenir? | 🧹 | Belediye | Hastane | Okul
q1 Köyün yöneticisi kimdir? | 🌾 | Muhtar | Kaymakam | Belediye başkanı
q1 Bilgi toplarken hangi kaynaklardan yararlanırız? | 📚 | Kitap, güvenilir internet siteleri ve büyüklere sorma | Sadece tahmin | Hiçbiri
q2 Yönetim birimlerini küçükten büyüğe sıralarsak hangisi en büyüktür? | 📏 | İl | Mahalle | İlçe
q2 Muhtarlık bize hangi konuda yardımcı olur? | 🏘️ | Mahalleyle ilgili işlerde | Hastaları tedavi etmede | Ders anlatmada
q3 Mahallenizdeki parkın lambası yanmıyor. Ailen nereye haber verir? | 💡 | Belediyeye | Hastaneye | Okula
q3 İlçenizin kaymakamının adını öğrenmek istiyorsun. Nereye bakarsın? | 🔎 | Kaymakamlığın resmî internet sitesine | Çok sevdiğin bir oyun sitesine | Televizyondaki bir çizgi film kanalına
q4 Muhtar ile vali arasındaki fark nedir? | 📏 | Muhtar mahalleyi, vali ili yönetir | İkisi de mahalleyi yönetir | Muhtar ili, vali köyü yönetir
q4 Bir yazıda valinin adı geçiyor ama yazıyı kimin yazdığı bilinmiyor. Bu kaynak için ne söylenir? | 🤔 | Güvenilir olmayabilir; resmî kaynaktan doğrulanmalı | Kesin doğrudur; çünkü adı açıkça yazıyor | Doğrudur; internetteki her yazıya güvenilir
q5 Ödevin için belediyenin görevlerini araştırıyorsun. En uygun kaynak hangisidir? | 📚 | Belediyenin resmî internet sitesi | Sınıftaki bir arkadaşının tahmini | Bir reklam broşürü
a Muhtarınızla görüşeceksin. Ona sormak için üç soru hazırla. | Üç soru söyler | Sorular muhtarın görevleriyle ilgilidir | Sorularını kibar bir dille kurar
a Yaşadığın yerin yöneticilerini araştıracaksın. Bilgiyi nereden ve nasıl toplayacağını anlat. | En az iki kaynak söyler | Kaynağın neden güvenilir olduğunu açıklar | Bulduğu bilgiyi nasıl kaydedeceğini söyler
b Kim yönetir?¶Mahalle ve köy: muhtar¶İlçe: kaymakam¶İl: vali¶Şehrin parkı, yolu ve temizliği: belediye
q2 İlçeyi kim yönetir? | | Kaymakam | Muhtar | Vali
q4 Çizelgeye göre en büyük yeri kim yönetir? | | Vali | Muhtar | Kaymakam
q5 Sokaktaki çöpler toplanmıyor. En doğru başvuru yeri neresidir? | | Belediye | Valilik | Okul
b Derin'in araştırması¶Derin valinin adını öğrenmek istiyor.¶Birinci kaynak: Valiliğin resmî internet sitesi.¶İkinci kaynak: Arkadaşının söylediği bir ad.¶Üçüncü kaynak: Tarihi belli olmayan bir yazı.
q2 Derin neyi öğrenmek istiyor? | | Valinin adını | Okulun adresini | Hava durumunu
q4 Üçüncü kaynağın zayıf yanı nedir? | | Bilginin eski olabilmesi | Yazının çok uzun olması | İçinde resim bulunması
q5 Derin hangi kaynağa güvenmeli? | | Valiliğin resmî sitesine | Arkadaşının söylediğine | Tarihi belli olmayan yazıya

#HB.2.4.3
q1 Mustafa Kemal'e "Kemal" adını kim vermiştir? | ✍️ | Matematik öğretmeni | Annesi | Bir arkadaşı
q1 Mustafa Kemal'in en sevdiği derslerden biri hangisiydi? | ➗ | Matematik | Hiç ders sevmezdi | Resim yapmamak
q1 Mustafa Kemal ilk hangi okula başlamıştır? | 🏫 | Mahalle Mektebi | Harp Akademisi | Üniversite
q1 Mustafa Kemal'in babası onu hangi okula yazdırmak istemiştir? | 📘 | Şemsi Efendi Okulu | Harbiye | Askerî Rüştiye
q1 Mustafa Kemal hangi okulda okurken askerlik eğitimine başlamıştır? | 🎖️ | Selanik Askerî Rüştiyesi | Mahalle Mektebi | Şemsi Efendi Okulu
q1 Mustafa Kemal nasıl bir öğrenciydi? | 📚 | Çalışkan ve meraklı | Tembel | Derse gelmeyen
q1 Mustafa Kemal Harbiye'yi hangi şehirde okumuştur? | 🌉 | İstanbul | Ankara | Bursa
q2 Öğretmeni Mustafa'ya neden "Kemal" adını vermiştir? | ✍️ | Derslerindeki başarısı nedeniyle | Yaşı küçük olduğu için | Sınıfın en uzunu olduğu için
q2 Mustafa Kemal'in çok kitap okuması onun hangi özelliğini gösterir? | 📚 | Öğrenmeye meraklı olduğunu | Çok hızlı koştuğunu | Güzel resim yaptığını
q4 Mustafa Kemal'in çalışkan bir öğrenci olması ile ileride başarılı bir lider olması arasında nasıl bir ilişki vardır? | 🌟 | Çalışkanlığı başarısına katkı sağlamıştır | Çalışkan olmak ile başarılı olmak arasında bağ yoktur | Başarılı olmak için okumaya gerek yoktur
q5 Mustafa Kemal'in öğrencilik hayatından kendimiz için çıkarabileceğimiz en uygun ders hangisidir? | 📖 | Çok okuyup çalışırsak başarılı oluruz | Okula gitmek gereksizdir | Yalnızca sevdiğimiz dersi çalışmalıyız
a Mustafa Kemal'in öğrencilik hayatını sırasıyla anlat. Hangi okullarda okudu? | En az üç okulu doğru söyler | Okulları doğru sırayla anlatır | "Kemal" adını nasıl aldığına değinir
a Mustafa Kemal'in öğrenciliğinden örnek aldığın bir özelliği ve nedenini anlat. | Bir özellik söyler (çalışkanlık, merak, okuma sevgisi) | Nedenini açıklar | Kendi öğrenciliğiyle bağ kurar
b Mustafa Kemal'in okulları¶Mustafa Kemal ilk olarak Mahalle Mektebi'ne gitti.¶Sonra Şemsi Efendi Okulu'nda okudu.¶Selanik Askerî Rüştiyesi'nde matematik öğretmeni ona "Kemal" adını verdi.¶Daha sonra Manastır Askerî İdadisi'nde ve İstanbul'da Harbiye'de okudu.
q2 Mustafa Kemal "Kemal" adını hangi okulda aldı? | | Selanik Askerî Rüştiyesi'nde | Mahalle Mektebi'nde | Harbiye'de
q2 Bu metne en uygun başlık hangisidir? | | Mustafa Kemal'in öğrencilik yılları | Selanik şehrinin eski sokakları | Matematik dersinde işlenen konular
q4 Metne göre Mustafa Kemal'in gittiği ikinci okul hangisidir? | | Şemsi Efendi Okulu | Mahalle Mektebi | Manastır Askerî İdadisi
b "Kemal" adı¶Mustafa, Selanik Askerî Rüştiyesi'nde okuyordu.¶Matematik dersinde çok başarılıydı.¶Matematik öğretmeninin adı da Mustafa'ydı.¶Öğretmeni, başarılı öğrencisine "Kemal" adını verdi.¶O günden sonra adı Mustafa Kemal oldu.
q2 Mustafa hangi derste çok başarılıydı? | | Matematik | Resim | Müzik
q4 Metne göre öğretmeni ile Mustafa'nın ortak yanı neydi? | | Adlarının aynı olması | Yaşlarının aynı olması | Aynı sırada oturmaları
q4 Metindeki olayların doğru sırası hangisidir? | | Derste başarılı oldu, sonra "Kemal" adını aldı | "Kemal" adını aldı, sonra okula başladı | Öğretmen oldu, sonra derste başarılı oldu

#HB.2.4.4
q1 23 Nisan 1920'de ne açılmıştır? | 🏛️ | Türkiye Büyük Millet Meclisi | İlk okul | İlk hastane
q1 29 Ekim 1923'te ne ilan edilmiştir? | 🇹🇷 | Cumhuriyet | Bayram tatili | Yeni yıl
q1 30 Ağustos neyin yıldönümüdür? | 🎖️ | Büyük Zafer'in | Cumhuriyet'in | Meclis'in
q1 19 Mayıs 1919'da Mustafa Kemal nereye çıkmıştır? | ⛴️ | Samsun'a | İzmir'e | Trabzon'a
q1 15 Temmuz neyin günüdür? | 🇹🇷 | Demokrasi ve Millî Birlik Günü | Çocuk Bayramı | Zafer Bayramı
q2 Millî bayramlar neden önemlidir? | 🎉 | Bağımsızlığımızı ve birliğimizi hatırlatır | Sadece tatil içindir | Önemsizdir
q1 18 Mart'ta hangi zafer anılır? | ⚓ | Çanakkale Zaferi | Malazgirt Zaferi | Sakarya Zaferi
q2 23 Nisan'ın çocuklara armağan edilmesi neyi gösterir? | 🎈 | Çocuklara verilen değeri | Okulların tatil olduğunu | Havaların ısındığını
q2 Bayramlarda evlere ve okullara neden bayrak asılır? | 🇹🇷 | Bayram coşkusunu ve birliğimizi göstermek için | Rüzgârın hangi yönden estiğini görmek için | Yalnızca duvarlar boş kalmasın diye
q3 Okulda 29 Ekim töreni var. Törende nasıl davranırsın? | 🎉 | İstiklal Marşı'nı saygıyla söylerim | Yanımdaki arkadaşımla şakalaşırım | Tören bitmeden bahçeden ayrılırım
q4 23 Nisan ve 29 Ekim'in ortak yanı nedir? | 🤝 | İkisi de millî bayramdır | İkisi de yazın kutlanır | İkisi de aynı gün kutlanır
q4 Meclis'in açılışı ile Cumhuriyet'in ilanını sıraya koyarsak hangisi önce olmuştur? | 📅 | Meclis'in açılışı (1920) | Cumhuriyet'in ilanı (1923) | İkisi aynı yıl olmuştur
q5 Efe "Millî bayramlar yalnızca tatil günüdür." diyor. Bu düşünce için ne söylenir? | 🤔 | Katılmam; bağımsızlığımızı ve birliğimizi hatırlatır | Katılırım; bayramın tatilden başka anlamı bulunmaz | Katılırım; bu günlerde törene de gerek kalmaz
a 23 Nisan'ın senin için ne anlama geldiğini kendi cümlelerinle anlat. | Bayramın çocuklarla ilgisini söyler | Önemini bir nedenle açıklar | Duygusunu ya da bir anısını paylaşır
a Sınıfınız 29 Ekim için bir kutlama hazırlıyor. Bir program öner ve anlat. | En az üç etkinlik söyler | Etkinlikleri sıraya koyar | Etkinlikleri bayramın anlamıyla ilişkilendirir
b Bayram takvimi¶23 Nisan: Ulusal Egemenlik ve Çocuk Bayramı¶19 Mayıs: Atatürk'ü Anma, Gençlik ve Spor Bayramı¶30 Ağustos: Zafer Bayramı¶29 Ekim: Cumhuriyet Bayramı
q2 30 Ağustos'ta hangi bayram kutlanır? | | Zafer Bayramı | Cumhuriyet Bayramı | Çocuk Bayramı
q4 Takvime göre yıl içinde en son kutlanan bayram hangisidir? | | Cumhuriyet Bayramı | Zafer Bayramı | Gençlik ve Spor Bayramı
q5 Çocuklar için bir şenlik düzenlenecek. Bu şenliğe en uygun gün hangisidir? | | 23 Nisan | 30 Ağustos | 29 Ekim
b Okulda tören¶Bugün 29 Ekim.¶Okul bahçesi bayraklarla süslendi.¶Öğrenciler İstiklal Marşı'nı söyledi.¶2. sınıflar Cumhuriyet şiirleri okudu.
q2 Şiirleri kimler okudu? | | 2. sınıflar | Öğretmenler | Veliler
q4 Okulun bayraklarla süslenmesinin nedeni nedir? | | Cumhuriyet Bayramı'nın kutlanması | Okul duvarlarının yeniden boyanması | Yeni yılın yaklaşıyor olması
q5 Törene en uygun davranış hangisidir? | | Marşı saygıyla ve hep birlikte söylemek | Tören sırasında arkadaşlarla oyun oynamak | Şiir okuyanlara gülmek

#HB.2.4.5
q1 Dinî bayramlarda en çok hangi duygular paylaşılır? | 🤝 | Sevgi, kardeşlik ve yardımlaşma | Kıskançlık | Öfke
q1 Ramazan Bayramı'ndan önce hangi ay gelir? | 🌙 | Ramazan ayı | Şubat ayı | Muharrem ayı
q2 Bayramlarda yaşlıları ziyaret etmek neyi güçlendirir? | 👵 | Aile ve toplum bağlarını | Kavgaları | Yalnızlığı
q1 Bayramda kırgın olanlar ne yapmalıdır? | 🕊️ | Barışmalıdır | Küs kalmalıdır | Hiç görüşmemelidir
q1 Kurban Bayramı'nın önemli bir özelliği nedir? | 🤲 | Paylaşma ve yardımlaşma | Sadece tatil | Alışveriş
q1 Kandil gecelerinde komşulara ne ikram edilir? | 🍪 | Kandil simidi ya da tatlı | Hiçbir şey | Çöp
q2 Dinî bayramlar topluma ne kazandırır? | 💞 | Birlik ve beraberlik | Ayrılık | Bencillik
q2 Bayramlarda ihtiyacı olanlara yardım edilmesi neyi gösterir? | 🤲 | Paylaşmanın önemini | Alışverişin önemini | Tatilin uzunluğunu
q3 Bayram sabahı büyüklerinle karşılaştın. Ne yaparsın? | 🤝 | Bayramlarını kutlarım | Odama giderim | Hiçbir şey demem
q3 Yalnız yaşayan bir komşunuz var. Bayramda ailenle ne yapabilirsiniz? | 🏠 | Onu ziyaret edip bayramını kutlarız | Kapısının önünden sessizce geçeriz | Gürültü yaparız
q4 Bayramda küs olan iki komşu barıştı. Bu durum bayramın hangi yönünü gösterir? | 🕊️ | İnsanları yakınlaştırmasını | Okulların tatil olmasını | Sofrada çok yemek yenmesini
q5 Selim "Bayramda yalnızca harçlık toplamak önemlidir." diyor. Bu düşünce için ne söylenir? | 🤔 | Katılmam; ziyaret, paylaşma ve barış daha önemlidir | Katılırım; bayramın asıl anlamı harçlık toplamaktır | Katılırım; büyükleri ziyaret etmek gereksizdir
a Bayramda yaşlı bir komşunu ziyaret ettiğini düşün. Ona ne söylersin? Canlandır. | Bayramını kutlar | Hal hatır sorar | Saygılı ve güler yüzlü konuşur
a Sınıfınız bayramda ihtiyacı olan çocuklar için bir yardım planlıyor. Bir öneri hazırla ve anlat. | Uygulanabilir bir öneri söyler | Kimin ne yapacağını anlatır | Paylaşmanın önemine değinir
b Bayram sabahı¶Bugün bayram.¶Ayşe ve ailesi önce dedesini ziyaret etti.¶Ayşe büyüklerinin elini öptü.¶Sonra komşularına tatlı götürdüler.¶Küs olan iki komşu da o gün barıştı.
q2 Ayşe ve ailesi önce kimi ziyaret etti? | | Dedesini | Komşularını | Öğretmenini
q4 Küs komşuların barışması bayramın hangi özelliğiyle ilgilidir? | | Birlik ve beraberliği güçlendirmesiyle | Komşulara tatlı ikram edilmesiyle | Bayram sabahı erken kalkılmasıyla
q5 Bu metne göre bayramın en önemli yanı hangisidir? | | Ziyaret, paylaşma ve barışma | Yeni giysi almak | Geç saate kadar uyumak
b Bayram hazırlığı¶Yarın bayram.¶Elif annesiyle evi topladı.¶Babası ihtiyacı olan bir aileye yiyecek götürdü.¶Elif de harçlığının bir kısmını yardım kutusuna attı.
q2 Babası ihtiyacı olan aileye ne götürdü? | | Yiyecek | Oyuncak | Kitap
q4 Babanın ve Elif'in davranışlarının ortak yanı nedir? | | İkisi de paylaşmıştır | İkisi de alışveriş yapmıştır | İkisi de dinlenmiştir
q5 Sen de bayramda paylaşmak istiyorsun. En uygun davranış hangisidir? | | Oyuncaklarımdan birini ihtiyacı olan bir çocuğa vermek | Bütün şekerleri yalnızca kendime saklamak | Bayram boyunca kimseyle görüşmemek
`);

/* ---------- 2. sınıf Hayat Bilgisi, 5. öğrenme alanı: Doğa ve Çevre ---------- */
BANK.deneme(`
#HB.2.5.1
q1 Kar en çok hangi mevsimde yağar? | ❄️ | Kış | Yaz | İlkbahar
q1 Yaprakların döküldüğü mevsim hangisidir? | 🍂 | Sonbahar | Yaz | Kış
q1 Çiçeklerin açtığı mevsim hangisidir? | 🌸 | İlkbahar | Kış | Sonbahar
q1 En sıcak mevsim hangisidir? | ☀️ | Yaz | Kış | Sonbahar
q1 Yağmur yağarken yanımıza ne alırız? | ☔ | Şemsiye | Güneş gözlüğü | Mayo
q2 Hava durumunu öğrenmek bize ne sağlar? | 🌦️ | Uygun giyinmemizi | Daha çok uyumamızı | Hiçbir şey
q1 Bir yılda kaç mevsim vardır? | 🗓️ | 4 | 2 | 12
q2 Kışın neden kalın giysiler giyeriz? | 🧥 | Hava soğuk olduğu için | Hava sıcak olduğu için | Günler uzun olduğu için
q3 Hava durumu yarın için "karlı" diyor. Okula giderken ne giyersin? | ❄️ | Mont, bere ve eldiven | Şort ve tişört | Mayo
q3 Pencereden baktın: Ağaçların yaprakları sararmış ve dökülüyor. Hangi mevsimdeyiz? | 🍂 | Sonbahar | İlkbahar | Yaz
q4 Dondurma yazın çabuk, kışın geç erir. Bunun nedeni nedir? | 🍦 | Yazın havanın daha sıcak olması | Yazın günlerin kısa olması | Kışın dondurmanın büyük olması
q4 İlkbahar ile sonbaharın benzer yanı nedir? | 🌦️ | İkisinde de hava ılık ve yağmurlu olabilir | İkisinde de her yer karla kaplı olur | İkisinde de hava çok sıcaktır, denize girilir
q5 Piknik için en uygun gün hangisidir? | 🧺 | Güneşli ve ılık bir gün | Fırtınalı bir gün | Karlı bir gün
a En sevdiğin mevsimi anlat. O mevsimde hava nasıl olur, neler giyer, neler yaparsın? | Mevsimin hava olaylarını söyler | Giysiyi ve etkinliği mevsimle ilişkilendirir | Düşüncesini sırayla anlatır
a Yağmurlu bir günde okula gidecek arkadaşına bir hazırlık planı öner. | Uygun giysi ya da eşya söyler (şemsiye, yağmurluk) | Önerisinin nedenini açıklar | Hava durumuna bakmaya değinir
b Haftalık hava çizelgesi¶Pazartesi: güneşli¶Salı: yağmurlu¶Çarşamba: yağmurlu¶Perşembe: rüzgârlı¶Cuma: güneşli
q2 Çizelgeye göre hangi gün rüzgârlı? | | Perşembe | Salı | Cuma
q4 Bu hafta güneşli günler ile yağmurlu günlerin sayısı için hangisi söylenir? | | Sayıları eşittir | Güneşli günler daha çoktur | Yağmurlu günler daha çoktur
q5 Sınıf bahçede uçurtma uçurmak istiyor. En uygun gün hangisidir? | | Perşembe | Salı | Çarşamba
b Dört mevsim, dört fotoğraf¶Birinci fotoğraf: Ağaçlar çiçek açmış.¶İkinci fotoğraf: Çocuklar denize giriyor.¶Üçüncü fotoğraf: Yapraklar sararmış.¶Dördüncü fotoğraf: Her yer karla kaplı.
q2 Çocuklar hangi fotoğrafta denize giriyor? | | İkincisinde | Birincisinde | Dördüncüsünde
q4 Üçüncü fotoğraf hangi mevsimde çekilmiştir? | | Sonbaharda | İlkbaharda | Kışın
q5 Kardan adam yapmak isteyen biri hangi fotoğraftaki mevsimi beklemelidir? | | Dördüncü fotoğraftaki | İkinci fotoğraftaki | Birinci fotoğraftaki

#HB.2.5.2
q1 Güneş hangi yönden doğar? | 🌅 | Doğu | Batı | Kuzey
q1 Güneş hangi yönde batar? | 🌇 | Batı | Doğu | Güney
q1 Kutup Yıldızı hangi yönü gösterir? | ⭐ | Kuzey | Güney | Doğu
q1 Ana yönler hangileridir? | 🧭 | Kuzey, güney, doğu, batı | Sağ, sol, ön, arka | Aşağı, yukarı
q1 Ağaç gövdelerindeki yosunlar genellikle hangi tarafta daha fazladır? | 🌳 | Kuzey | Güney | Doğu
q1 Yön bulmak için kullanılan araç hangisidir? | 🧭 | Pusula | Termometre | Terazi
q3 Sabah okula giderken güneş sağımızdaysa hangi yöne gidiyoruz? | 🚶 | Kuzeye | Doğuya | Batıya
q2 Yüzümüzü güneşin doğduğu yöne döndüğümüzde arkamız hangi yönü gösterir? | 🌅 | Batı | Kuzey | Güney
q3 Yüzünü güneşin doğduğu yöne döndün. Sol kolun hangi yönü gösterir? | 🧭 | Kuzey | Güney | Batı
q3 Gece Kutup Yıldızı'na doğru yürüyorsun. Hangi yöne gidiyorsun? | ⭐ | Kuzeye | Güneye | Batıya
q4 Akşamüstü güneş batarken gölgen önüne düşüyor. Yüzün hangi yöne dönüktür? | 🌇 | Doğuya | Batıya | Kuzeye
q4 Bir ağacın yosunlu yüzüne sırtını dayadın. Yosun kuzeyi gösterdiğine göre yüzün hangi yöne bakar? | 🌳 | Kuzeye | Güneye | Doğuya
q5 Ormanda yönünü bulmak isteyen biri için en güvenilir yol hangisidir? | 🧭 | Pusula kullanmak | Rastgele yürümek | Rüzgârın yönüne bakmak
a Pusulan yok. Gündüz ormanda yönünü nasıl bulursun? Adım adım anlat. | Güneşin doğduğu ya da battığı yönü kullanır | Öbür yönleri buna göre belirler | Yosun gibi ikinci bir ipucu söyler
a Okul bahçesinde arkadaşlarına ana yönleri öğretecek bir oyun tasarla ve anlat. | Oyunun kuralını söyler | Dört ana yönü oyunda kullanır | Yönlerin nasıl bulunacağını açıklar
b Sabah yürüyüşü¶Deniz sabah erkenden yürüyüşe çıktı.¶Güneş tam karşısından doğuyordu.¶Sol tarafında bir göl, sağ tarafında bir tepe vardı.
q2 Deniz'in sol tarafında ne vardı? | | Göl | Tepe | Orman
q4 Güneş karşısından doğduğuna göre Deniz hangi yöne yürüyor? | | Doğuya | Batıya | Kuzeye
q4 Buna göre göl hangi yöndedir? | | Kuzeyde | Güneyde | Batıda
b Kampta gece¶İzciler gece kamp yapıyor.¶Gökyüzünde Kutup Yıldızı parlıyor.¶Çadırın kapısı Kutup Yıldızı'na bakıyor.¶Dere çadırın arkasında kalıyor.
q2 İzciler gökyüzünde hangi yıldızı görüyor? | | Kutup Yıldızı'nı | Kuyruklu yıldızı | Çoban Yıldızı'nı
q4 Çadırın kapısı hangi yöne bakıyor? | | Kuzeye | Güneye | Doğuya
q4 Buna göre dere çadırın hangi yönündedir? | | Güneyinde | Kuzeyinde | Doğusunda

#HB.2.5.3
q1 Deprem çantasına ne koyarız? | 🎒 | Su, el feneri ve ilk yardım malzemesi | Oyuncak araba | Ders kitabı
q1 Depreme karşı evde ne yapılır? | 🛋️ | Dolaplar duvara sabitlenir | Ağır eşyalar yükseğe konur | Hiçbir şey yapılmaz
q1 Toplanma alanı nedir? | 🟩 | Afetten sonra güvenle toplanılan açık alan | Oyun salonu | Bodrum katı
q1 Sel riskine karşı ne yapılmalıdır? | 🌊 | Dere yataklarına ev yapılmamalıdır | Dere kenarında oyun oynanmalıdır | Hiçbir şey
q1 Orman yangınlarını önlemek için ne yapmalıyız? | 🔥 | Ormanda ateş yakmamalıyız | Cam şişe bırakmalıyız | Ateşle oynamalıyız
q1 Afet planını kimlerle hazırlarız? | 👨‍👩‍👧 | Ailemizle | Tek başımıza | Hiç kimseyle
q2 Bilgi toplarken hangi kaynak güvenilirdir? | 📚 | Resmî kurumların yayınları | Bilinmeyen mesajlar | Söylentiler
q2 Dolapları duvara sabitlemek neden önemlidir? | 🔩 | Sarsıntıda devrilmesinler diye | Daha güzel görünsünler diye | Daha çok eşya alsınlar diye
q3 Okulda deprem tatbikatı yapılıyor. Sarsıntı sırasında ne yaparsın? | 🏫 | Çök, kapan, tutun hareketini yaparım | Koşarak merdivenlere doğru giderim | Pencerenin yanında dururum
q3 Afet çantan hazır. Onu evde nereye koyarsın? | 🎒 | Kapıya yakın, kolay alınacak bir yere | Dolabın en üstündeki kutuların arkasına | Bodrumdaki eski eşyaların arasına
q4 İki evden birinde dolaplar duvara sabitlenmiş, öbüründe sabitlenmemiş. Sarsıntıda hangi ev daha güvenlidir? | 🏠 | Dolapları sabitlenmiş olan | Dolapları sabitlenmemiş olan | İkisi de aynı ölçüde güvenlidir
q4 Dere yatağına yapılan bir ev şiddetli yağmurda su altında kaldı. Bunun nedeni nedir? | 🌊 | Evin sel riski olan yere yapılması | Evin çok büyük ve katlı olması | Yağmurun gece saatlerinde yağması
q5 Telefona "Yarın fırtına var, okullar tatil!" yazan bir mesaj geldi. Kimin gönderdiği bilinmiyor. En doğru davranış hangisidir? | 📱 | Resmî kurumların açıklamasına bakmak | Mesajı hemen bütün arkadaşlarına göndermek | Hemen inanıp okula gitmemek
a Ailen için bir afet çantası hazırlıyorsun. İçine neler koyarsın? Nedenlerini anlat. | En az üç uygun malzeme söyler | Malzemelerin ne işe yaradığını açıklar | Çantanın nerede duracağına değinir
a Afetlere hazırlık konusunda sınıf arkadaşların için bir bilgi afişi tasarla. Afişte neler olur? Anlat. | En az iki önlem söyler | Bilgiyi nereden aldığını söyler (resmî kaynak) | Afişin başlığını ya da düzenini anlatır
b Afet çantası listesi¶Su: var¶El feneri: var¶Düdük: yok¶İlk yardım çantası: var¶Yedek pil: yok
q2 Listeye göre çantada hangisi var? | | El feneri | Düdük | Yedek pil
q4 El fenerinin uzun süre çalışması için hangi eksik tamamlanmalı? | | Yedek pil | Düdük | Su
q5 Çantayı hazır duruma getirmek için en doğru karar hangisidir? | | Eksikleri tamamlayıp çantayı kapının yanına koymak | Suyu çıkarıp yerine en sevdiği oyuncakları koymak | Çantayı kimse almasın diye çatı katına kaldırmak
b Okulda tatbikat¶Saat 10'da zil uzun uzun çaldı.¶Öğrenciler sıraların yanına çöktü.¶Sarsıntı bitince sırayla bahçeye çıktılar.¶Toplanma alanında yoklama alındı.
q2 Öğrenciler sarsıntı bitince nereye çıktı? | | Bahçeye | Çatıya | Kantine
q4 Toplanma alanında yoklama alınmasının nedeni nedir? | | Herkesin güvende olduğunu anlamak | Bahçede ders işlemeye başlamak | Teneffüs için oyun grupları kurmak
q5 Tatbikatta en doğru davranış hangisidir? | | Sakin kalıp öğretmenin dediğini yapmak | Koşarak ilk çıkan olmak | Çantasını almak için geri dönmek

#HB.2.5.4
q1 Dişlerimizi fırçalarken suyu ne yaparız? | 🚰 | Musluğu kapatırız | Akmaya bırakırız | Sonuna kadar açarız
q1 Odadan çıkarken ışığı ne yaparız? | 💡 | Söndürürüz | Açık bırakırız | Hep açık tutarız
q1 Kâğıt tasarrufu için ne yapabiliriz? | 📄 | Kâğıdın iki yüzünü de kullanırız | Her çizim için yeni kâğıt alırız | Kâğıtları buruşturup atarız
q1 Hangisi doğal kaynaktır? | 🌳 | Su | Plastik oyuncak | Televizyon
q2 Buzdolabının kapağını neden uzun süre açık bırakmayız? | 🧊 | Elektrik boşa harcanır | Yiyecekler büyür | Kapak kırılır
q3 Musluk damlatıyorsa ne yaparız? | 💧 | Bir büyüğe haber veririz | Görmezden geliriz | Daha çok açarız
q2 Tasarruf neden önemlidir? | 🌍 | Kaynaklar gelecekte de olsun diye | Önemi yoktur | Daha çok harcayalım diye
q3 Ellerini sabunluyorsun ve musluk açık. Ne yaparsın? | 🧼 | Sabunlarken musluğu kapatırım | Suyu akıtmayı sürdürürüm | Musluğu sonuna kadar açarım
q3 Resim yaptığın kâğıdın arkası boş. Yeni bir resim yapacaksın. Ne yaparsın? | 📄 | Kâğıdın arka yüzünü kullanırım | Defterden yeni bir kâğıt koparırım | Kâğıdı çöpe atarım
q4 Bir evde ışıklar gereksiz yere açık kalıyor, öbüründe odadan çıkarken söndürülüyor. Hangi ev daha az elektrik harcar? | 💡 | Işıkları söndüren ev | Işıkları açık bırakan ev | İkisi de aynı ölçüde harcar
q4 Damlayan bir musluk bir günde bir kova su dolduruyor. Bu durum neyi gösterir? | 💧 | Küçük damlaların büyük israfa yol açtığını | Kovanın bir günde dolacak kadar küçük olduğunu | Suyun ne kadar aksa da bitmeyeceğini
q5 Sınıfta kâğıt israfını azaltmak için en etkili öneri hangisidir? | ♻️ | Kâğıdın iki yüzünü kullanmak | Her gün yeni defter almak | Kâğıtları buruşturup atmak
q5 Zeynep "Su hiç bitmez, istediğim kadar harcarım." diyor. Bu düşünce için ne söylenir? | 🤔 | Katılmam; temiz su sınırlıdır, tasarruf gerekir | Katılırım; musluktan su her zaman akar, bitmez | Katılırım; tasarruf yalnızca büyüklerin işidir
a Evinizde su ve elektrik tasarrufu için üç kural öner. Nedenlerini anlat. | Üç uygulanabilir kural söyler | Hem suya hem elektriğe değinir | Tasarrufun nedenini açıklar
a Sınıfınızda bir tasarruf nöbetçisi olsa hangi görevleri yapardı? Anlat. | En az iki görev söyler (ışık, musluk, kâğıt) | Görevin nasıl yapılacağını anlatır | Tasarrufun yararına değinir
b Bir günde harcanan su¶Diş fırçalarken musluk açık: 10 bardak su¶Diş fırçalarken musluk kapalı: 1 bardak su¶Damlayan musluk: bir günde 1 kova su
q2 Musluk kapalıyken diş fırçalamak için ne kadar su harcanır? | | 1 bardak | 10 bardak | 1 kova
q4 Diş fırçalarken musluğu kapatmak kaç bardak su kazandırır? | | 9 bardak | 1 bardak | 11 bardak
q5 Evde su israfını en çok azaltan karar hangisidir? | | Musluğu kapatmak ve damlayan musluğu tamir ettirmek | Diş fırçalarken daha küçük bir bardak kullanmak | Su harcamamak için dişleri daha az fırçalamak
b Sınıfın tasarruf çizelgesi¶Pazartesi: Işıklar teneffüste söndürüldü.¶Salı: Işıklar açık unutuldu.¶Çarşamba: Işıklar söndürüldü.¶Perşembe: Musluk açık unutuldu.
q2 Işıklar hangi gün açık unutuldu? | | Salı | Pazartesi | Çarşamba
q4 Çizelgeye göre sınıf hangi günlerde tasarruflu davrandı? | | Pazartesi ve çarşamba | Salı ve perşembe | Yalnızca perşembe
q5 Unutmaları önlemek için en iyi öneri hangisidir? | | Her gün bir tasarruf nöbetçisi seçmek | Karanlıkta kalsa da ışıkları hiç yakmamak | Kimse görmesin diye çizelgeyi kaldırmak
`);

/* ---------- 2. sınıf Hayat Bilgisi, 6. öğrenme alanı: Bilim, Teknoloji ve Sanat ---------- */
BANK.deneme(`
#HB.2.6.1
q1 Gökyüzünü incelemek için gözlemevi kuran bilim insanı kimdir? | 🔭 | Uluğ Bey | Mimar Sinan | Yunus Emre
q1 Tıp alanında ünlü kitaplar yazmış bilim insanı kimdir? | 🩺 | İbn-i Sina | Piri Reis | Hezarfen Ahmet Çelebi
q1 Ünlü dünya haritasını çizen denizci kimdir? | 🗺️ | Piri Reis | Uluğ Bey | Cahit Arf
q1 DNA onarımı çalışmalarıyla Nobel Ödülü alan Türk bilim insanı kimdir? | 🧬 | Aziz Sancar | İbn-i Sina | Cezeri
q1 Kendi kendine çalışan makineler tasarlayan bilim insanı kimdir? | ⚙️ | Cezeri | Piri Reis | Ali Kuşçu
q1 Matematik alanındaki buluşlarıyla tanınan Türk bilim insanı kimdir? | ➗ | Cahit Arf | Aziz Sancar | Uluğ Bey
q1 Bilim insanları hakkında bilgi toplarken neyi kullanırız? | 📚 | Ansiklopedi ve güvenilir kaynakları | Söylentileri | Tahminleri
q2 Piri Reis'in çizdiği harita denizcilere nasıl yardımcı olmuştur? | 🗺️ | Yollarını bulmalarını kolaylaştırmıştır | Gemilerini daha hızlı boyamalarını sağlamıştır | Balık tutmalarını sağlamıştır
q2 Uluğ Bey gözlemevini hangi amaçla kurmuştur? | 🔭 | Gökyüzünü incelemek için | Hastaları tedavi etmek için | Harita çizmek için
q3 Aziz Sancar hakkında ödev hazırlıyorsun. Hangi kaynağı seçersin? | 📚 | Bir çocuk ansiklopedisini | Bir oyun reklamını | Arkadaşının tahminini
q4 İbn-i Sina ve Aziz Sancar'ın çalışmalarının ortak yanı nedir? | 🩺 | İkisi de insan sağlığına katkı sağlamıştır | İkisi de denizciler için harita çizmiştir | İkisi de aynı yüzyılda yaşamıştır
q5 İki kaynak bir bilim insanının doğum yılını farklı yazıyor. En doğru davranış hangisidir? | 🔎 | Güvenilir üçüncü bir kaynaktan doğrulamak | İlk gördüğü kaynaktaki yılı hemen yazmak | İki yılın ortasını tahmin ederek yazmak
a Bir bilim insanıyla konuşma fırsatın olsa ona hangi üç soruyu sorardın? | Üç soru söyler | Sorular bilim insanının çalışmasıyla ilgilidir | Neyi neden merak ettiğini açıklar
a Öğrendiğin bir bilim insanını ve bilime katkısını arkadaşlarına tanıt. Bilgiyi nereden bulduğunu da söyle. | Bilim insanının adını ve alanını doğru söyler | Katkısını açıklar | Kaynağını belirtir
b Aziz Sancar¶Aziz Sancar 1946'da Mardin'in Savur ilçesinde doğdu.¶Çok çalışkan bir öğrenciydi.¶Hücrelerin bozulan DNA'sını nasıl onardığını araştırdı.¶Bu çalışmasıyla 2015'te Nobel Kimya Ödülü'nü aldı.
q2 Aziz Sancar Nobel Ödülü'nü hangi yıl aldı? | | 2015 | 1946 | 2000
q4 Metne göre Aziz Sancar'ın ödül almasını sağlayan nedir? | | DNA onarımı üzerine araştırması | Mardin'in Savur ilçesinde doğması | 1946 yılında dünyaya gelmesi
q5 Bu bilgileri ödevinde kullanacaksın. En doğru yol hangisidir? | | Bilgileri bir ansiklopediyle karşılaştırmak | Hiçbir şeyi kontrol etmeden deftere yazmak | Tarihleri tahmin ederek değiştirmek
b Nehir'in ödevi¶Nehir, Piri Reis'i araştırıyor.¶Birinci kaynak: Okul kütüphanesindeki ansiklopedi.¶İkinci kaynak: Yazarı belli olmayan bir internet yazısı.¶İki kaynak haritanın yılını farklı yazıyor.
q2 Nehir kimi araştırıyor? | | Piri Reis'i | Uluğ Bey'i | Cezeri'yi
q4 İkinci kaynağın zayıf yanı nedir? | | Kimin yazdığının bilinmemesi | Ansiklopediden kısa olması | İçinde resim bulunmaması
q5 Nehir haritanın yılını yazarken hangisine güvenmeli? | | Ansiklopediye | Yazarı belli olmayan yazıya | Kendi tahminine

#HB.2.6.2
q1 Eskiden aydınlanmak için ne kullanılırdı? | 🕯️ | Mum ve gaz lambası | Akıllı telefon | LED ekran
q2 Telefonun değişimine göre en yeni olan hangisidir? | 📱 | Akıllı telefon | Çevirmeli telefon | Tuşlu ev telefonu
q1 Eskiden çamaşırlar nasıl yıkanırdı? | 🧺 | Elde | Robotla | Hiç yıkanmazdı
q2 Teknolojik ürünler zamanla nasıl değişir? | 📈 | Daha kullanışlı hâle gelir | Hep aynı kalır | Kullanılmaz olur
q1 Bir ürünün geçmişini öğrenmek için ne yaparız? | 🔎 | Eski fotoğraflara bakar, büyüklere sorarız | Hiçbir şey yapmayız | Tahmin ederiz
q2 Gelecekte telefonların nasıl olacağını tahmin ederken neye dayanırız? | 🔮 | Geçmişteki değişimlere | Rastgele hayallere | Hiçbir şeye
q1 Hangisi ulaşımda eskiden kullanılan bir araçtır? | 🐎 | At arabası | Elektrikli tren | Uçak
q3 Dedenin çocukluğundaki telefonu merak ediyorsun. Ne yaparsın? | ☎️ | Dedeme sorar, eski fotoğraflara bakarım | Merak etmeyi bırakır, hiçbir şey yapmam | Nasıl olduğunu kendim uydurur, öyle anlatırım
q4 Çevirmeli telefon ile akıllı telefon arasındaki en önemli fark nedir? | 📱 | Akıllı telefon taşınır ve birçok iş yapar | İkisi de yalnızca arama yapar | Çevirmeli telefon fotoğraf çeker, mesaj yollar
q4 Önce mum, sonra gaz lambası, sonra ampul kullanıldı. Bu sıralama neyi gösterir? | 💡 | Aydınlatma araçlarının zamanla geliştiğini | Mumun bu üç araç içinde en yeni olduğunu | Ampulün gaz lambasından daha eski olduğunu
q5 Telefonlar yıllar içinde küçüldü ve daha çok iş yapar oldu. Buna göre en mantıklı öngörü hangisidir? | 🔮 | Gelecekte daha da yetenekli olacaklar | Yeniden evde duran çevirmeli telefon olacaklar | Hiç değişmeyecekler
q5 Ece "Gelecekte arabalar uçacak, çünkü rüyamda gördüm." diyor. Bu öngörü için ne söylenir? | 🤔 | Kanıta dayanmıyor; geçmişteki değişime bakmalı | Kesin doğrudur; rüyada görülen her şey olur | Doğrudur; gelecek hakkında herkes haklıdır
a Gelecekteki okul çantasını tasarla. Bugünkünden farkı ne olur? Neden öyle düşündüğünü anlat. | Yeni bir özellik söyler | Bugünkü çantayla karşılaştırır | Öngörüsünü bir nedene ya da geçmişteki değişime dayandırır
a Bir teknolojik ürün seç. Eskiden nasıldı, şimdi nasıl, gelecekte nasıl olabilir? Anlat. | Ürünün geçmişini ve bugününü söyler | Değişimin yönünü açıklar | Gelecek için gerekçeli bir tahmin yapar
b Telefonun yolculuğu¶Çevirmeli telefon: Evde durur, yalnızca arama yapar.¶Tuşlu cep telefonu: Taşınır, arama ve mesaj yapar.¶Akıllı telefon: Taşınır, arama, mesaj, fotoğraf ve internet.
q2 Hangi telefon yalnızca arama yapar? | | Çevirmeli telefon | Akıllı telefon | Tuşlu cep telefonu
q4 Çizelgeye göre telefonlar zamanla nasıl değişmiştir? | | Yapabildikleri iş artmıştır | Yapabildikleri iş azalmıştır | Hiç değişmemiştir
q5 Bu değişime göre gelecekteki telefon için en uygun tahmin hangisidir? | | Daha çok işi daha kolay yapacak | Yeniden yalnızca arama yapacak | Evden çıkarılamayacak
b Çamaşır yıkamanın değişimi¶Eskiden çamaşırlar derede ya da leğende elde yıkanırdı.¶Sonra merdaneli makineler çıktı.¶Bugün otomatik makineler yıkıyor ve sıkıyor.
q2 Eskiden çamaşırlar nerede yıkanırdı? | | Derede ya da leğende | Otomatik makinede | Bulaşık makinesinde
q4 Bu değişim insanların yaşamını nasıl etkilemiştir? | | İş kolaylaşmış, zaman kazanılmıştır | İş eskisinden çok daha zorlaşmıştır | Hiçbir şey değişmemiştir
q5 Bu değişime göre gelecekteki çamaşır makineleri için en uygun tahmin hangisidir? | | Daha çok işi kendiliğinden yapacaklar | Herkes yeniden leğende yıkamaya dönecek | Çamaşır hiç yıkanmayacak

#HB.2.6.3
q1 Evimizdeki halı ve kilimler hangi sanatla ilgilidir? | 🧶 | El sanatları (dokuma) | Heykel | Tiyatro
q1 Suyun üzerine boyayla desen yapma sanatı hangisidir? | 🌀 | Ebru | Çini | Hat
q1 Güzel yazı yazma sanatına ne denir? | ✒️ | Hat | Ebru | Dans
q1 Binaların tasarımı hangi sanatla ilgilidir? | 🏛️ | Mimarlık | Müzik | Şiir
q1 Boyalı karolarla yapılan süsleme sanatı hangisidir? | 🔷 | Çini | Ebru | Bale
q2 Günlük yaşamda müzik nerelerde karşımıza çıkar? | 🎵 | Düğünlerde, bayramlarda, okulda | Hiçbir yerde | Sadece hastanede
q2 Sanat günlük yaşamımıza ne katar? | 🌈 | Güzellik ve neşe | Gürültü | Sıkıntı
q2 Hangisi günlük yaşamda karşılaştığımız bir sanat ürünüdür? | 🧶 | Evdeki el dokuması kilim | Yolda açılmış bir çukur | Mutfaktaki bozuk musluk
q3 Bir yakınının doğum günü için bir sanat çalışması hazırlayacaksın. Hangisini yaparsın? | 🎨 | Ona bir resim çizerim | Odayı dağıtırım | Televizyon izlerim
q3 Bir düğünde davul ve zurna çalınıyor. Burada hangi sanatla karşılaşırsın? | 🥁 | Müzik | Ebru | Hat
q4 Ebru ile çini sanatının ortak yanı nedir? | 🎨 | İkisi de süsleme sanatıdır | İkisi de müzik sanatıdır | İkisi de yapı sanatıdır
q4 Bir sokağın duvarları resimlerle süslenince insanlar orada daha çok vakit geçirmeye başladı. Bu durum neyi gösterir? | 🖼️ | Sanatın çevreyi güzelleştirdiğini | Resimlerin duvarları eskittiğini | Sokağın eskisinden kısa olduğunu
q5 Sınıfınızın duvarı için hangi çalışma ortamı en çok güzelleştirir? | 🌈 | Hep birlikte yapılan renkli bir pano | Hiçbir şey asılmamış boş bir duvar | Rastgele yapıştırılmış yırtık kâğıtlar
a Evinde ya da çevrende gördüğün sanat ürünlerini anlat. Hangisi hangi sanatla ilgili? | En az iki ürün söyler | Ürünleri sanat dalıyla eşleştirir | Sanatın yaşama ne kattığını söyler
a Odan için bir duvar süsü tasarla. Hangi renkleri ve desenleri kullanırsın? Anlat. | Tasarımını renk ve desenle anlatır | Hangi sanat dalından esinlendiğini söyler | Tasarımın odaya ne katacağını açıklar
b Çarşı gezisi¶Sınıf eski çarşıyı gezdi.¶Bir usta bakır tepsi işliyordu.¶Bir dükkânda el dokuması kilimler vardı.¶Bir sokak sanatçısı bağlama çalıyordu.
q2 Usta ne işliyordu? | | Bakır tepsi | Kilim | Bağlama
q4 Gezide görülenlerden hangisi müzik sanatıyla ilgilidir? | | Bağlama çalan sanatçı | El dokuması kilimler | İşlenen bakır tepsi
q5 Bu gezi sanatla ilgili neyi en iyi gösterir? | | Sanatın günlük yaşamın içinde olduğunu | Sanatın yalnızca müzede olduğunu | Sanatın yalnızca resim olduğunu
b Duru'nun evi¶Salonda dedesinden kalma bir kilim var.¶Duvarda bir ebru tablosu asılı.¶Mutfaktaki tabaklar çini desenli.¶Akşamları evde türkü söyleniyor.
q2 Duvarda ne asılı? | | Ebru tablosu | Kilim | Çini tabak
q4 Evdeki hangi iki ürün görsel sanatla ilgilidir? | | Ebru tablosu ve çini tabaklar | Türkü ve ebru tablosu | Türkü ve dededen kalma kilim
q5 Bu ev için hangisi söylenebilir? | | Sanat günlük yaşamın her köşesinde | Evde hiç sanat ürünü bulunmuyor | Sanat yalnızca duvarda
`);
