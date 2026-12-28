/* Deneme içeriği: düzey etiketli ve bağlam temelli sorular. Taslak: uzman onayı bekliyor.
   Yalnızca deneme modunda (adreste ?deneme) havuza katılır; öbür ziyaretçiler bu soruları görmez.
   Yazım kuralları kayit.js başındadır: q1 ... q6 düzey etiketi, b satırı bağlam.

   HB.2.2.1 (2. sınıf Hayat Bilgisi): Sağlıklı büyüme ve gelişme ile alışkanlıkları arasındaki ilişkiyi çözümleyebilme
   Etiketleme ölçütü (sorunun öğrenciden istediği zihinsel iş):
     1 hatırlama      öğrenilen bilgiyi tanır ya da söyler
     2 anlama         nedenini açıklar, sonucunu kestirir, metinde verilen bilgiyi bulur
     3 uygulama       bildiğini yeni bir günlük durumda kullanır
     4 çözümleme      iki durumu karşılaştırır, neden ile sonucu ilişkilendirir, veriden örüntü çıkarır
     5 değerlendirme  bir düşünceyi ya da öneriyi ölçüte göre yargılar, en uygun çözümü seçer
     6 yaratma        çoktan seçmeli soruyla ölçülmez; açık uçlu ve sözlü sorulara bırakılır
   Her bağlamın üç sorusu basamak basamak ilerler: bilgiyi bul (2), ilişkiyi kur (4), karar ver (5). */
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

b Bir günde içilen su¶Ayşe: 6 bardak¶Burak: 2 bardak¶Cemre: 5 bardak¶Burak öğleden sonra kendini yorgun hissetti.
q2 En çok suyu kim içti? | | Ayşe | Burak | Cemre
q4 Burak'ın yorgun hissetmesi hangisiyle ilgili olabilir? | | Az su içmesiyle | Çok su içmesiyle | Arkadaşlarının su içmesiyle
q5 Burak yarın için bir karar veriyor. En doğru karar hangisidir? | | Suluğumu yanımda taşır, her teneffüs su içerim | Su yerine gazlı içecek içerim | Yalnızca akşam bir bardak su içerim
`);
