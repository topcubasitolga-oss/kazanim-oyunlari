/* İnsan Hakları, Yurttaşlık ve Demokrasi 4. sınıf. Taslak: uzman onayı bekliyor. */
BANK.dsl(`
#İHVD.4.1.1 u
q Birleşmiş Milletler Çocuk Haklarına Dair Sözleşme'ye göre kaç yaşından küçükler çocuktur? | 🧒 | 18 | 10 | 25
q Çocukların en önemli ihtiyaçlarından biri hangisidir? | 🧸 | Oyun oynamak ve öğrenmek | Çalışıp para kazanmak | Askere gitmek
q Çocuklar neden büyüklerin korumasına ihtiyaç duyar? | 🛡️ | Büyüme ve gelişme çağında oldukları için | Hiç ihtiyaç duymazlar | Yetişkin oldukları için
q Çocukluk döneminin özelliği hangisidir? | 🌱 | Hızlı büyüme ve öğrenme | Emeklilik | Hiç değişmemek
q Çocukların merak etmesi nasıl karşılanmalıdır? | 🤔 | Doğal ve değerli görülmeli | Yasaklanmalı | Cezalandırılmalı
q Hangisi bir çocuğun sorumluluğu değildir? | 🚫 | Ailesini geçindirmek için çalışmak | Ödevini yapmak | Odasını toplamak
q Her çocuk değerli midir? | 💛 | Evet, ayrım yapılmadan her çocuk değerlidir | Sadece başarılı olanlar | Sadece büyükler
p Oyun~🧸 | Çocuğun ihtiyacı
p Öğrenmek~📚 | Çocuğun hakkı
p Korunmak~🛡️ | Büyüklerin görevi
p 18 yaş~🧒 | Çocukluğun sınırı
p Merak~🤔 | Öğrenmenin başlangıcı
p Sevgi~💛 | Her çocuğun ihtiyacı
g Çocuğa uygun mu? | Uygun~🧒 | Uygun değil~🚫 | 0:Okula gitmek | 0:Oyun oynamak | 0:Dinlenmek | 0:Sağlık kontrolü | 1:Ağır işte çalışmak | 1:Okuldan alınmak | 1:Fikrinin hiç sorulmaması | 1:Gece geç saatlere kadar çalışmak

#İHVD.4.1.2 k Ürün (afiş, sunum) kanıta dayalı olarak sınıfta hazırlanmalı; oyun çocuk haklarını tanımayı destekler.
q Okula gitmek hangi haktır? | 🏫 | Eğitim hakkı | Oyun hakkı | Seyahat hakkı
q Hastalandığında tedavi olmak hangi haktır? | 🏥 | Sağlık hakkı | Eğitim hakkı | Dinlenme hakkı
q Bir ada ve vatandaşlığa sahip olmak hangi haktır? | 🪪 | Kimlik hakkı | Oyun hakkı | Sağlık hakkı
q Fikrini söylemek hangi haktır? | 🗣️ | Düşünce ve ifade hakkı | Beslenme hakkı | Barınma hakkı
q Kötü muameleden korunmak hangi haktır? | 🛡️ | Korunma hakkı | Oyun hakkı | Eğitim hakkı
q Ürün hazırlarken kanıt olarak neyi kullanırız? | 📚 | Güvenilir kaynaklardaki bilgileri | Tahminleri | Söylentileri
q Çocuk haklarını kim korumalıdır? | 🤝 | Aile, okul, devlet ve toplum | Sadece çocuklar | Hiç kimse
p Eğitim~🏫 | Okula gitmek
p Sağlık~🏥 | Tedavi olmak
p Kimlik~🪪 | Ad ve vatandaşlık
p İfade~🗣️ | Fikrini söylemek
p Korunma~🛡️ | Zarardan korunmak
p Oyun~⚽ | Oynamak ve dinlenmek
s Çocuk hakları afişi hazırlama sırası | Hakkı seçerim~🔍 | Güvenilir kaynaktan bilgi toplarım~📚 | Kanıtları düzenlerim~📝 | Afişi hazırlarım~🖍️ | Sınıfta paylaşırım~📢

#İHVD.4.1.3 u
q Temel hak ve özgürlükler kimlere aittir? | 🌍 | Bütün insanlara | Sadece zenginlere | Sadece yetişkinlere
q Temel haklar ne zaman kazanılır? | 👶 | Doğuştan | 18 yaşında | Okul bitince
q En temel insan hakkı hangisidir? | ❤️ | Yaşama hakkı | Oyun oynama hakkı | Seyahat hakkı
q Düşüncelerimizi açıklayabilmemiz hangi özgürlüktür? | 💬 | Düşünce ve ifade özgürlüğü | Seyahat özgürlüğü | Mülkiyet hakkı
q Bir yerden bir yere serbestçe gidebilmek hangi özgürlüktür? | 🧳 | Seyahat özgürlüğü | Eğitim hakkı | Sağlık hakkı
q Temel haklar başkasına devredilebilir mi? | 🚫 | Hayır, devredilemez ve vazgeçilemez | Evet, satılabilir | Sadece arkadaşa verilebilir
q Hakkımızı kullanırken neye dikkat etmeliyiz? | ⚖️ | Başkalarının haklarına zarar vermemeye | Kimseyi düşünmemeye | İstediğimizi yapmaya
p Yaşama hakkı~❤️ | En temel hak
p İfade özgürlüğü~💬 | Düşünceyi açıklamak
p Seyahat özgürlüğü~🧳 | Serbestçe gitmek
p Mülkiyet hakkı~🏠 | Eşyalara sahip olmak
p Eğitim hakkı~🏫 | Öğrenmek
p Doğuştan~👶 | Hakların kazanılması
g Temel hak mı? | Temel hak~⚖️ | Temel hak değil~❓ | 0:Yaşama hakkı | 0:Eğitim hakkı | 0:Sağlık hakkı | 0:İfade özgürlüğü | 1:En yeni telefona sahip olmak | 1:Her gün dondurma yemek | 1:Ödev yapmamak | 1:Sırada öne geçmek

#İHVD.4.2.1 u
q Eşitlik ne demektir? | ⚖️ | Herkesin haklar bakımından aynı değerde olması | Herkesin aynı boyda olması | Herkesin aynı şeyi sevmesi
q Kanunlar karşısında kimler eşittir? | 🏛️ | Bütün vatandaşlar | Sadece yöneticiler | Sadece zenginler
q Bir öğrenciye cinsiyeti yüzünden farklı davranmak nedir? | 🚫 | Ayrımcılık | Eşitlik | Adalet
q Oyunlarda herkese eşit şans vermek için ne yaparız? | 🎲 | Kuralları herkese aynı uygularız | Arkadaşlarımızı kayırırız | Bazılarını dışlarız
q Sınıfta söz hakkı nasıl dağıtılmalıdır? | ✋ | Herkese eşit şekilde | Sadece en çok konuşana | Sadece birine
q Eşitliğe aykırı davranış hangisidir? | 💔 | Birini dili ya da görünüşü yüzünden dışlamak | Sırayla oynamak | Herkesi dinlemek
q "Herkes kanun önünde eşittir." ilkesi nerede yazılıdır? | 📜 | Anayasada | Bir masal kitabında | Bir reklamda
p Eşitlik~⚖️ | Aynı haklar
p Ayrımcılık~🚫 | Haksız farklı davranış
p Anayasa~📜 | Eşitliği güvenceye alır
p Söz hakkı~✋ | Herkese tanınır
p Kurallar~🎲 | Herkese aynı uygulanır
p Saygı~🤝 | Farklılıklara değer vermek
g Eşitliğe uygun mu? | Uygun~⚖️ | Aykırı~🚫 | 0:Herkese söz hakkı vermek | 0:Kuralları herkese aynı uygulamak | 0:Herkesi oyuna almak | 0:Sırayla görev vermek | 1:Arkadaşını kayırmak | 1:Birini görünüşü yüzünden dışlamak | 1:Sadece bir gruba izin vermek | 1:Farklı dil konuşanla alay etmek

#İHVD.4.2.2 u
q Adalet ne demektir? | ⚖️ | Herkese hakkını vermek | Herkese aynı şeyi vermek her zaman | Güçlü olana fazla vermek
q Gözlüğe ihtiyacı olan öğrenciye gözlük verilmesi nedir? | 👓 | İhtiyaca göre adil davranmak | Haksızlık | Ayrıcalık
q Kısa boylu bir çocuğun maçı görebilmesi için ona daha yüksek basamak verilmesi neyi gösterir? | 🧱 | Adil olmak için bazen farklı destek gerekir | Haksızlık yapıldığını | Eşitliğin bozulduğunu
q Bir yarışmada hakem herkese aynı kuralları uygularsa ne olur? | 🏁 | Adil bir yarışma olur | Haksızlık olur | Yarışma iptal olur
q Bir arkadaşın emeğini başkasının üstlenmesi nedir? | 🚫 | Haksızlık | Adalet | Yardımlaşma
q Adaletli bir sınıf başkanı nasıl davranır? | 🎖️ | Herkese aynı ölçüyle yaklaşır | Arkadaşlarını kayırır | Kimseyi dinlemez
q Adalet ve eşitlik arasındaki ilişki nedir? | 🔗 | Adalet bazen ihtiyaca göre farklı destek vermeyi gerektirir | Hiçbir ilişkisi yoktur | Aynı şeylerdir, hiç fark yoktur
p Adalet~⚖️ | Herkese hakkını vermek
p Eşitlik~🟰 | Herkese aynı imkân
p Hakkaniyet~👓 | İhtiyaca göre destek
p Hakem~🏁 | Kuralları herkese uygular
p Haksızlık~🚫 | Hakkı çiğnemek
p Kayırmak~🙈 | Adaletsiz davranış
g Adil mi, adaletsiz mi? | Adil~⚖️ | Adaletsiz~🚫 | 0:Herkese aynı kuralı uygulamak | 0:İhtiyacı olana destek vermek | 0:Emeğe göre takdir etmek | 0:Tarafsız karar vermek | 1:Arkadaşını kayırmak | 1:Başkasının emeğini sahiplenmek | 1:Kuralları birine göre değiştirmek | 1:Dinlemeden karar vermek

#İHVD.4.2.3 u
q Fırsat eşitliği ne demektir? | 🚪 | Herkesin imkânlardan eşit yararlanabilmesi | Herkesin aynı şeyi istemesi | Sadece bazılarının okuması
q Okullara rampa yapılması neyi sağlar? | ♿ | Tekerlekli sandalye kullananların da okula girebilmesini | Okulun süslenmesini | Merdivenlerin artmasını
q Ders kitaplarının ücretsiz dağıtılması neyi sağlar? | 📚 | Her öğrencinin kitaba ulaşabilmesini | Kitapların azalmasını | Sadece bazılarının okumasını
q Uzak köylerdeki öğrencilerin okula servisle taşınması neyi destekler? | 🚌 | Eğitimde fırsat eşitliğini | Okul tatilini | Ayrımcılığı
q Burs vermek hangi amaca hizmet eder? | 🎓 | İhtiyacı olan öğrencilerin okuyabilmesine | Öğrencilerin okulu bırakmasına | Hiçbir amaca
q Sesli kitaplar kimler için fırsat eşitliği sağlar? | 🎧 | Görme engelli bireyler için | Sadece pilotlar için | Hiç kimse için
q Fırsat eşitliğine aykırı durum hangisidir? | 🚫 | Bir çocuğun yoksulluk nedeniyle okula gidememesi | Herkesin kütüphaneyi kullanması | Ücretsiz ders kitabı
p Rampa~♿ | Ulaşılabilirlik
p Ücretsiz kitap~📚 | Eğitime erişim
p Taşımalı eğitim~🚌 | Uzaktaki öğrenciye okul
p Burs~🎓 | Maddi destek
p Sesli kitap~🎧 | Görme engelliye erişim
p Kütüphane~🏛️ | Herkese açık bilgi

#İHVD.4.3.1 u
q Ülkemizde seçimlerde oy kullanma yaşı kaçtır? | 🗳️ | 18 | 12 | 30
q Devletin temel kurallarını içeren en üstün hukuk belgesi hangisidir? | 📜 | Anayasa | Sınıf kuralları | Bir dilekçe
q Vatandaşların resmî kurumlara yazılı başvuru yapma hakkına ne denir? | ✍️ | Dilekçe hakkı | Oyun hakkı | Seyahat hakkı
q Vatandaş olmanın getirdiği haklardan biri hangisidir? | 🇹🇷 | Seçme ve seçilme hakkı | Vergi vermemek | Kuralları çiğnemek
q Devlet okullarında eğitim almak hangi haktır? | 🏫 | Eğitim hakkı | Mülkiyet hakkı | Seçilme hakkı
q Haklarımızı kullanırken hangi kurallara uyarız? | ⚖️ | Kanunlara | Kendi isteğimize | Hiçbir kurala
q Vatandaşlık bize ne kazandırır? | 🪪 | Haklar ve sorumluluklar | Sadece sorumluluk | Hiçbir şey
p Anayasa~📜 | En üstün hukuk belgesi
p Seçme hakkı~🗳️ | Oy kullanmak
p Seçilme hakkı~🙋 | Aday olmak
p Dilekçe~✍️ | Yazılı başvuru
p 18 yaş~🎂 | Oy kullanma yaşı
p Vatandaş~🇹🇷 | Devlete bağlı kişi
g Hak mı, sorumluluk mu? | Hak~⚖️ | Sorumluluk~✅ | 0:Oy kullanmak | 0:Eğitim almak | 0:Sağlık hizmeti almak | 0:Dilekçe vermek | 1:Vergi vermek | 1:Kanunlara uymak | 1:Çevreyi korumak | 1:Kamu malını korumak

#İHVD.4.3.2 u
q Vergi ne işe yarar? | 💰 | Okul, hastane ve yol gibi hizmetlerin yapılmasına | Hiçbir işe yaramaz | Sadece birkaç kişiye
q Etkin vatandaş nasıl davranır? | 🙋 | Toplum sorunlarına çözüm için katkı sunar | Hiçbir şeyle ilgilenmez | Kuralları çiğner
q Kamu malı nedir? | 🏛️ | Hepimizin ortak kullandığı mallar | Bir kişinin özel eşyası | Satılık eşya
q Parktaki bankları korumak hangi sorumluluktur? | 🪑 | Kamu malını korumak | Vergi vermek | Oy kullanmak
q Seçimlerde oy kullanmak etkin vatandaşın neyidir? | 🗳️ | Hem hakkı hem sorumluluğu | Gereksiz bir işi | Cezası
q Mahalledeki bir sorunu belediyeye bildirmek nasıl bir davranıştır? | 📞 | Etkin vatandaşlık | Dedikodu | Umursamazlık
q Alışverişte fiş almak neden önemlidir? | 🧾 | Verginin ödenmesine katkı sağlar | Önemi yoktur | Para kazandırır
p Vergi~💰 | Kamu hizmetlerinin kaynağı
p Fiş~🧾 | Verginin kanıtı
p Kamu malı~🏛️ | Ortak kullanılır
p Oy~🗳️ | Etkin katılım
p Gönüllülük~🙋 | Topluma katkı
p Kanun~📜 | Uyulması gereken kural
g Etkin vatandaş davranışı mı? | Etkin~🙋 | Etkin değil~😶 | 0:Seçimde oy kullanmak | 0:Fiş istemek | 0:Gönüllü ağaç dikmek | 0:Sorunları yetkililere bildirmek | 1:Kamu malına zarar vermek | 1:Kuralları önemsememek | 1:Çevreyi kirletmek | 1:Hiçbir şeyle ilgilenmemek

#İHVD.4.3.3 u
q Dijital vatandaş internette nasıl iletişim kurar? | 💬 | Saygılı ve nazik | Kaba ve kırıcı | Başkası adına
q Başkasının çizimini kendi eseriymiş gibi paylaşmak doğru mudur? | 🎨 | Hayır, eser sahibinin hakkıdır | Evet, sorun yoktur | Sadece hafta sonu
q İnternette bir bilgiyi paylaşmadan önce ne yaparız? | 🔍 | Doğruluğunu kontrol ederiz | Hemen paylaşırız | Değiştirip paylaşırız
q Dijital vatandaş kişisel bilgilerini nasıl korur? | 🔒 | Güçlü şifre kullanır, bilgilerini paylaşmaz | Şifresini herkese söyler | Adresini paylaşır
q Çevrim içi ortamda zorbalığa uğrayan birini görünce ne yaparız? | 🛡️ | Bir büyüğe bildirir, desteğimizi gösteririz | Biz de katılırız | Görmezden geliriz
q Ekran süresini dengeli kullanmak neden önemlidir? | ⏰ | Sağlığımız ve diğer etkinliklerimiz için | Önemi yoktur | Daha çok yorulmak için
q Dijital vatandaşın özelliği hangisidir? | 🌐 | Sorumlu ve bilinçli teknoloji kullanmak | Kuralsız davranmak | Herkesle kavga etmek
p Saygılı iletişim~💬 | Nezaket
p Telif~🎨 | Eser sahibinin hakkı
p Doğrulama~🔍 | Bilgiyi kontrol etmek
p Şifre~🔒 | Güvenlik
p Zorbalığı bildirmek~🛡️ | Dayanışma
p Ekran süresi~⏰ | Denge
g Dijital vatandaşa uygun mu? | Uygun~✅ | Uygun değil~❌ | 0:Kaynağını belirtmek | 0:Nazik yorum yazmak | 0:Bilgiyi doğrulamak | 0:Şifresini gizli tutmak | 1:Başkasının eserini sahiplenmek | 1:Kırıcı yorum yazmak | 1:Yanlış haber yaymak | 1:Başkasının fotoğrafını izinsiz paylaşmak

#İHVD.4.3.4 k Yardımlaşma fikirleri sınıf projesine dönüştürülmeli; oyun yardımlaşma kurumlarını ve faaliyetlerini tanımayı destekler.
q Kan bağışı ve afet yardımı yapan kuruluşumuz hangisidir? | 🩸 | Türk Kızılay | Bir spor kulübü | Bir sinema
q Afetlerde koordinasyonu sağlayan kurumumuz hangisidir? | 🚨 | AFAD | Bir market | Bir müze
q Ağaçlandırma ve erozyonla mücadele eden gönüllü kuruluşlardan biri hangisidir? | 🌳 | TEMA Vakfı | Bir otobüs firması | Bir oyuncakçı
q Bağımlılıklarla mücadele eden kuruluşumuz hangisidir? | 💚 | Yeşilay | Kızılay | AFAD
q Okulda yapılabilecek bir yardımlaşma etkinliği hangisidir? | 📦 | Kitap ve kırtasiye toplama kampanyası | Kavga turnuvası | Kimseye yardım etmemek
q "Askıda ekmek" uygulaması neyi gösterir? | 🥖 | Toplumsal yardımlaşmayı | İsrafı | Bencilliği
q Yardım ederken nelere dikkat ederiz? | 🙂 | Yardım alanın onurunu korumaya | Herkese anlatmaya | Fotoğrafını paylaşmaya
p Kızılay~🩸 | Kan bağışı
p AFAD~🚨 | Afet yönetimi
p TEMA~🌳 | Ağaçlandırma
p Yeşilay~💚 | Bağımlılıkla mücadele
p Askıda ekmek~🥖 | Paylaşma geleneği
p Kampanya~📦 | Okulda yardımlaşma
s Yardım kampanyası düzenleme sırası | İhtiyacı belirleriz~🔍 | Plan yaparız~📋 | Duyuru hazırlarız~📢 | Yardımları toplarız~📦 | İhtiyaç sahiplerine ulaştırırız~🤝

#İHVD.4.4.1 k Grup çalışması sınıfta yapılmalı; oyun ortak karar alma süreçlerini tanımayı destekler.
q Grup çalışmasında karar alırken ne yaparız? | 👥 | Herkesin fikrini dinleriz | Tek kişi karar verir | Kimseye sormayız
q Grup içinde görev dağılımı neden önemlidir? | 🧩 | Herkes katkı sunar, iş kolaylaşır | Gereksizdir | Kavga çıkar
q Grupta fikir ayrılığı olursa ne yaparız? | 🗣️ | Konuşarak ortak noktada buluşuruz | Küseriz | Gruptan ayrılırız
q Grup kararını oylamayla almak ne sağlar? | 🗳️ | Çoğunluğun görüşünü belirler | Kavgayı artırır | Kimseyi dinlemez
q Grup dinamiğini olumlu yapan davranış hangisidir? | 😊 | Birbirini cesaretlendirmek | Eleştirip kırmak | Sessiz kalıp katılmamak
q Grupta söz almak isteyen nasıl davranır? | ✋ | Sırasını bekler | Herkesin sözünü keser | Bağırır
q Grubun ortak ürünü kimindir? | 🤝 | Bütün grubun | Sadece başkanın | Sadece en çok konuşanın
p Görev dağılımı~🧩 | İş birliği
p Oylama~🗳️ | Ortak karar
p Dinlemek~👂 | Saygı
p Cesaretlendirmek~👏 | Olumlu ortam
p Uzlaşma~🤝 | Ortak noktada buluşmak
p Sıra~✋ | Söz alma düzeni
s Grupta karar alma sırası | Sorunu belirleriz~❓ | Fikirleri dinleriz~👂 | Seçenekleri tartışırız~🗣️ | Oylarız~🗳️ | Kararı uygularız~✅

#İHVD.4.4.2 k Müzakere sınıfta canlandırmayla yapılmalı; oyun müzakerede uygun davranışları ayırt etmeyi destekler.
q Müzakere ne demektir? | 🤝 | Farklı fikirleri konuşarak ortak karara varmak | Tartışmayı kazanmak için bağırmak | Konuşmamak
q Arkadaşının fikri seninkinden farklıysa ne yaparsın? | 👂 | Onu dinler, gerekçelerini sorarım | Hemen reddederim | Alay ederim
q Fikrimizi savunurken neye dayanırız? | 📚 | Gerekçelere ve kanıtlara | Ses tonumuza | Arkadaş sayımıza
q Müzakerede ses tonumuz nasıl olmalıdır? | 🔉 | Sakin ve saygılı | Yüksek ve sert | Alaycı
q Herkesin kabul edebileceği çözüme ne denir? | 🧩 | Uzlaşma | Kavga | Küsme
q "Senin fikrinin şu kısmı çok iyi, ben de şunu ekleyebilirim." cümlesi neyi gösterir? | 💬 | Yapıcı müzakereyi | Kabalığı | İlgisizliği
q Müzakere başarılı olunca ne olur? | 😊 | Ortak bir karar alınır | Herkes küser | Hiçbir şey değişmez
p Gerekçe~📚 | Fikri destekler
p Uzlaşma~🧩 | Ortak çözüm
p Dinlemek~👂 | Anlamak
p Saygılı ton~🔉 | İyi iletişim
p Öneri~💡 | Yeni fikir
p Karar~✅ | Müzakerenin sonucu
g Müzakereye uygun mu? | Uygun~🤝 | Uygun değil~🚫 | 0:Gerekçesini söylemek | 0:Karşı fikri dinlemek | 0:Ortak noktayı aramak | 0:Sakin konuşmak | 1:Bağırmak | 1:Alay etmek | 1:Sözü kesmek | 1:Hemen küsmek

#İHVD.4.4.3 k Fikir üretme sınıf tartışmasıyla yapılmalı; oyun seçme ve seçilme hakkını tanımayı destekler.
q Seçme hakkı ne demektir? | 🗳️ | Oy kullanarak yöneticileri belirleme hakkı | Sadece aday olmak | Hiç oy vermemek
q Seçilme hakkı ne demektir? | 🙋 | Aday olup seçilebilme hakkı | Oy sayma işi | Seçimi izlemek
q Seçimlerde oylar nasıl kullanılır? | ✉️ | Gizli oy, açık sayım | Açık oy, gizli sayım | Başkası yerine
q Okulda seçme ve seçilme hakkını nerede kullanırız? | 🏫 | Sınıf başkanı ve okul meclisi seçimlerinde | Kantinde | Teneffüste
q Oy kullanmak neden önemlidir? | 💡 | Yönetime katılmamızı sağlar | Önemsizdir | Sadece süs içindir
q Ülkemizde kadınlara milletvekili seçme ve seçilme hakkı hangi yıl verilmiştir? | 📅 | 1934 | 1950 | 1980
q Oy verirken neye göre karar veririz? | 🤔 | Adayların fikirlerine ve önerilerine | Adayın kıyafetine | Arkadaşımızın baskısına
p Seçmen~🗳️ | Oy kullanan kişi
p Aday~🙋 | Seçilmek isteyen kişi
p Sandık~📦 | Oyların atıldığı yer
p Gizli oy~✉️ | Kimse görmez
p Açık sayım~🔢 | Herkesin önünde sayılır
p 1934~📅 | Kadınlara milletvekili seçme ve seçilme hakkı
`);
