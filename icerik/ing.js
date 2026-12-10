/* İngilizce 2-4. sınıf. Her tema için öğretim programındaki hedef sözcük ve kalıplardan oyunlar üretilir.
   Aynı temadaki 23 öğrenme çıktısı beceriye göre ayrışır: dinleme (L), sesletim (P), okuma (R), sözcük (V), dil yapısı (G), yazma (W), konuşma (S).
   Seslendirme İngilizce sesle yapılır. Taslak: uzman onayı bekliyor. */
(function () {
  const R = n => Math.floor(Math.random() * n), pick = a => a[R(a.length)];
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function many(n, fn) { const out = [], seen = new Set(); for (let t = 0; out.length < n && t < n * 40; t++) { const x = fn(); if (!x) continue; const k = x.q + "|" + x.e + "|" + x.o[0]; if (seen.has(k)) continue; seen.add(k); out.push(x); } return out; }
  // w: [sözcük, görsel, kategori]  ph: [durum, görsel, kalıp]  s: cümleler  ord: [yönerge, öğeler]
  const T = {
    "2.1": { c: [["People", "🧑"], ["Places", "🏫"]], w: [["teacher", "🧑‍🏫", 0], ["pupil", "🧒", 0], ["friend", "👫", 0], ["boy", "👦", 0], ["girl", "👧", 0], ["headmaster", "👨‍💼", 0], ["library", "📚", 1], ["canteen", "🥪", 1], ["sports hall", "🏀", 1], ["garden", "🌳", 1], ["playground", "🛝", 1], ["classroom", "🏫", 1]],
      ph: [["You meet your teacher in the morning.", "🌞", "Good morning!"], ["You meet a friend.", "👋", "Hello!"], ["You leave school.", "🚪", "Goodbye!"], ["You tell your name.", "🏷️", "My name is Elif."], ["You ask a new friend's name.", "❓", "What's your name?"], ["You meet someone new.", "🤝", "Nice to meet you!"]],
      s: ["I am a pupil.", "This is my teacher.", "My name is Ali.", "This is the library."] },
    "2.2": { c: [["Classroom objects", "✏️"], ["Colours", "🎨"]], w: [["pencil", "✏️", 0], ["book", "📕", 0], ["notebook", "📒", 0], ["scissors", "✂️", 0], ["crayon", "🖍️", 0], ["chair", "🪑", 0], ["clock", "🕒", 0], ["computer", "💻", 0], ["red", "🟥", 1], ["blue", "🟦", 1], ["green", "🟩", 1], ["yellow", "🟨", 1], ["orange", "🟧", 1], ["purple", "🟪", 1], ["brown", "🟫", 1], ["black", "⬛", 1]],
      ph: [["Your teacher wants you to open the book.", "📖", "Open your book, please!"], ["Your teacher wants you to sit.", "🪑", "Sit down, please!"], ["Your teacher wants you to stand.", "🧍", "Stand up, please!"], ["Your teacher wants you to listen.", "👂", "Listen, please!"], ["Your teacher wants you to look at the board.", "👀", "Look at the board, please!"], ["It is hot. The teacher points at the window.", "🪟", "Open the window, please!"]],
      s: ["This is a red pencil.", "I have a blue book.", "Open the window, please."], ord: ["Count from one to five.", ["one", "two", "three", "four", "five"]] },
    "2.3": { c: [["Body", "🙂"], ["Clothes", "👕"]], w: [["eye", "👁️", 0], ["ear", "👂", 0], ["nose", "👃", 0], ["mouth", "👄", 0], ["hand", "✋", 0], ["arm", "💪", 0], ["leg", "🦵", 0], ["face", "😊", 0], ["T-shirt", "👕", 1], ["trousers", "👖", 1], ["dress", "👗", 1], ["coat", "🧥", 1], ["shoes", "👟", 1], ["scarf", "🧣", 1], ["glasses", "👓", 1], ["gloves", "🧤", 1]],
      ph: [["Someone asks: How old are you?", "🎂", "I'm seven."], ["It is your friend's birthday.", "🎉", "Happy birthday!"], ["It is snowing outside.", "❄️", "It's cold."], ["Look outside. Water falls from the sky.", "🌧️", "It's raining."], ["The sun is very strong.", "☀️", "It's hot."], ["You give a gift.", "🎁", "This is for you!"]],
      s: ["I have two eyes.", "It is cold today.", "I am seven years old.", "This is my hat."], ord: ["Put the days in order.", ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]] },
    "2.4": { c: [["Boys and men", "👨"], ["Girls and women", "👩"]], w: [["father", "👨", 0], ["brother", "👦", 0], ["grandfather", "👴", 0], ["mother", "👩", 1], ["sister", "👧", 1], ["grandmother", "👵", 1], ["baby", "👶", 2], ["family", "👨‍👩‍👧‍👦", 2], ["friend", "👫", 2]],
      ph: [["You show your mother's photo.", "👩", "This is my mother."], ["You talk about your brother.", "👦", "He is my brother."], ["You talk about your sister.", "👧", "She is my sister."], ["You tell how you feel about your family.", "❤️", "I love my family."], ["You ask about a person in a photo.", "❓", "Who is this?"], ["You describe your tall father.", "🦒", "My father is tall."]],
      s: ["This is my father.", "My sister is tall.", "I love my family.", "She is my grandmother."] },
    "2.5": { c: [["Rooms", "🏠"], ["Pets", "🐾"]], w: [["bedroom", "🛏️", 0], ["bathroom", "🛁", 0], ["kitchen", "🍳", 0], ["living room", "📺", 0], ["garden", "🌳", 0], ["dining room", "🍽️", 0], ["sofa", "🛋️", 2], ["doorbell", "🔔", 2], ["dog", "🐶", 1], ["cat", "🐱", 1], ["rabbit", "🐰", 1], ["bird", "🐦", 1], ["fish", "🐟", 1], ["tail", "🐾", 2]],
      ph: [["You can't find the cat.", "❓", "Where is the cat?"], ["The cat is in the kitchen.", "🍳", "It's in the kitchen."], ["You talk about your pet.", "🐶", "I have a dog."], ["The cat sleeps on the sofa.", "🛋️", "The cat is on the sofa."], ["Someone is at the door.", "🔔", "Ring the doorbell!"]],
      s: ["The dog is in the garden.", "I have a cat.", "My bed is in the bedroom."] },
    "2.6": { c: [["Fruits", "🍎"], ["Vegetables", "🥕"]], w: [["apple", "🍎", 0], ["banana", "🍌", 0], ["orange", "🍊", 0], ["pear", "🍐", 0], ["strawberry", "🍓", 0], ["grapes", "🍇", 0], ["cherry", "🍒", 0], ["potato", "🥔", 1], ["carrot", "🥕", 1], ["pepper", "🫑", 1], ["lettuce", "🥬", 1], ["cucumber", "🥒", 1], ["broccoli", "🥦", 1], ["garlic", "🧄", 1], ["milk", "🥛", 2], ["water", "💧", 2], ["bread", "🍞", 2], ["egg", "🥚", 2]],
      ph: [["You want to eat something.", "😋", "I'm hungry."], ["You want to drink water.", "💧", "I'm thirsty."], ["Apples are your favourite.", "🍎", "I like apples."], ["You don't want garlic.", "🧄", "I don't like garlic."], ["You have bread in your bag.", "🍞", "I've got some bread."]],
      s: ["I like bananas.", "I have got some milk.", "She likes cherries."] },
    "3.1": { c: [["People at school", "🧑"], ["Places at school", "🏫"]], w: [["classmate", "👫", 0], ["librarian", "📚", 0], ["school nurse", "👩‍⚕️", 0], ["headteacher", "👨‍💼", 0], ["caretaker", "🧹", 0], ["art room", "🎨", 1], ["music room", "🎵", 1], ["gym", "🤸", 1], ["office", "🗄️", 1], ["sports field", "⚽", 1], ["cake", "🎂", 2], ["candle", "🕯️", 2], ["balloon", "🎈", 2], ["gift", "🎁", 2]],
      ph: [["You ask how your friend is.", "🙂", "How are you?"], ["You are fine.", "😊", "I'm good, thanks!"], ["You meet your teacher after lunch.", "🌤️", "Good afternoon!"], ["You go to bed.", "🌙", "Good night!"], ["You ask your friend's birthday.", "🎂", "When is your birthday?"], ["Your birthday is in May.", "🌸", "It's in May."]],
      s: ["My birthday is in May.", "She is the school nurse.", "We are in the music room."], ord: ["Put the months in order.", ["January", "February", "March", "April", "May"]] },
    "3.2": { c: [["School subjects", "📚"], ["Seasons", "🌦️"]], w: [["Maths", "➗", 0], ["English", "🔤", 0], ["Turkish", "📖", 0], ["Science", "🔬", 0], ["Music", "🎵", 0], ["Art", "🎨", 0], ["P.E.", "⚽", 0], ["spring", "🌸", 1], ["summer", "☀️", 1], ["autumn", "🍂", 1], ["winter", "❄️", 1], ["ruler", "📏", 2], ["map", "🗺️", 2], ["globe", "🌍", 2]],
      ph: [["The lesson starts. Open your books.", "📖", "Open your books, please!"], ["Your teacher wants you to sit.", "🪑", "Take your seat, please!"], ["You didn't hear the word.", "🔁", "Say it again, please!"], ["You are late. You knock on the door.", "🚪", "May I come in?"], ["You work with a friend.", "👫", "Work in pairs, please!"], ["Your teacher says a word. You say it too.", "👂", "Listen and repeat!"]],
      s: ["I like Maths.", "My favourite season is summer.", "We have Music on Monday."], ord: ["Put the seasons in order.", ["spring", "summer", "autumn", "winter"]] },
    "3.3": { c: [["Weather", "🌦️"], ["Clothes", "🧥"]], w: [["sunny", "☀️", 0], ["rainy", "🌧️", 0], ["snowy", "🌨️", 0], ["windy", "🌬️", 0], ["cloudy", "☁️", 0], ["jacket", "🧥", 1], ["jeans", "👖", 1], ["boots", "🥾", 1], ["dress", "👗", 1], ["sweater", "🧶", 1], ["foot", "🦶", 2], ["tooth", "🦷", 2], ["happy", "😀", 2], ["sad", "😢", 2]],
      ph: [["You ask about the weather.", "🌦️", "What's the weather like?"], ["The sun is shining.", "☀️", "It's sunny."], ["The wind is strong.", "🌬️", "It's windy."], ["It is snowing. Tell your friend.", "🥾", "Wear your boots!"], ["You are happy today.", "😀", "I'm happy."]],
      s: ["It is sunny today.", "I wear boots in winter.", "My brother is hardworking."] },
    "3.4": { c: [["Daily routines", "⏰"], ["Hobbies", "🎸"]], w: [["wake up", "⏰", 0], ["brush teeth", "🪥", 0], ["have breakfast", "🍳", 0], ["go to school", "🏫", 0], ["do homework", "📝", 0], ["go to bed", "🛏️", 0], ["swim", "🏊", 1], ["play football", "⚽", 1], ["play chess", "♟️", 1], ["play the guitar", "🎸", 1], ["play the piano", "🎹", 1], ["cousin", "🧒", 2], ["aunt", "👩", 2], ["uncle", "👨", 2]],
      ph: [["You ask about waking up.", "⏰", "What time do you wake up?"], ["You wake up at seven.", "🕖", "I wake up at seven."], ["You ask if your friend can swim.", "🏊", "Can you swim?"], ["You can swim.", "👍", "Yes, I can."], ["You can't play the piano.", "👎", "No, I can't."]],
      s: ["I wake up at seven.", "My uncle can play chess.", "I brush my teeth."], ord: ["Put the morning routine in order.", ["wake up", "brush teeth", "have breakfast", "go to school"]] },
    "3.5": { c: [["Farm animals", "🐄"], ["Farm work", "🚜"]], w: [["cow", "🐄", 0], ["donkey", "🫏", 0], ["hen", "🐔", 0], ["goat", "🐐", 0], ["horse", "🐴", 0], ["sheep", "🐑", 0], ["duck", "🦆", 0], ["turkey", "🦃", 0], ["feed the animals", "🥕", 1], ["milk the cows", "🥛", 1], ["collect eggs", "🥚", 1], ["water the plants", "💦", 1], ["plant trees", "🌳", 1], ["tractor", "🚜", 2], ["barn", "🛖", 2], ["village", "🏘️", 2]],
      ph: [["You want to give food to the animals.", "🥕", "Let's feed the animals!"], ["You see a duck.", "🦆", "Look at the duck!"], ["You talk about where you live.", "🏘️", "I live in a village."], ["You ask what a hen gives.", "🐔", "Hens give eggs."], ["You ask what a cow gives.", "🐄", "Cows give milk."]],
      s: ["The cow is in the barn.", "I feed the hens.", "We collect eggs."] },
    "3.6": { c: [["Food", "🍽️"], ["Drinks", "🥤"]], w: [["bread", "🍞", 0], ["cheese", "🧀", 0], ["cake", "🍰", 0], ["butter", "🧈", 0], ["soup", "🍲", 0], ["rice", "🍚", 0], ["salad", "🥗", 0], ["sandwich", "🥪", 0], ["pancake", "🥞", 0], ["olive", "🫒", 0], ["water", "💧", 1], ["milk", "🥛", 1], ["tea", "🍵", 1], ["juice", "🧃", 1], ["bill", "🧾", 2], ["waiter", "🤵", 2]],
      ph: [["You want to see the menu.", "📋", "Can I have the menu, please?"], ["You order a sandwich.", "🥪", "I'd like a sandwich, please."], ["You give something to someone.", "🤲", "Here you are."], ["You want to pay.", "🧾", "Can I have the bill, please?"], ["You ask about juice.", "🧃", "Is there any juice?"]],
      s: ["I want some soup, please.", "We eat lunch at school.", "Is there any milk?"], ord: ["Put the meals in order.", ["breakfast", "lunch", "dinner"]] },
    "4.1": { c: [["School events", "🎭"], ["Daily activities", "🏫"]], w: [["school play", "🎭", 0], ["sports day", "🏅", 0], ["talent show", "🎤", 0], ["field trip", "🚌", 0], ["club meeting", "👥", 0], ["arrive at school", "🏫", 1], ["attend lessons", "📚", 1], ["have a break", "⏸️", 1], ["have lunch", "🍽️", 1], ["do sports", "⚽", 1], ["leave school", "🚶", 1], ["parent", "👪", 2], ["school counsellor", "🧑‍💼", 2]],
      ph: [["You ask what your friend is doing.", "❓", "What are you doing now?"], ["You are reading a book now.", "📖", "I'm reading a book."], ["You love June the most.", "🌞", "My favourite month is June."], ["You tell about Friday.", "🚌", "We have a field trip on Friday."], ["You tell about the break time.", "⏸️", "We have a break at ten."]],
      s: ["We have a break at ten.", "I am doing sports now.", "My favourite month is April."], ord: ["Put the school day in order.", ["arrive at school", "attend lessons", "have lunch", "leave school"]] },
    "4.2": { c: [["Classroom devices", "💻"], ["School subjects", "📚"]], w: [["projector", "📽️", 0], ["speakers", "🔊", 0], ["printer", "🖨️", 0], ["headphones", "🎧", 0], ["calculator", "🧮", 0], ["computer", "💻", 0], ["Maths", "➗", 1], ["Science", "🔬", 1], ["Music", "🎵", 1], ["English", "🔤", 1], ["Turkish", "📖", 1], ["Visual Arts", "🎨", 1], ["folder", "📁", 2], ["poster", "🖼️", 2], ["chart", "📊", 2]],
      ph: [["You ask the time.", "⏰", "What time is it?"], ["It is three o'clock.", "🕒", "It's three o'clock."], ["You ask about your friend's favourite lesson.", "📚", "What's your favourite subject?"], ["You love Science.", "🔬", "My favourite subject is Science."], ["You are listening to music now.", "🎧", "I'm listening to music now."]],
      s: ["It is nine o'clock.", "My favourite subject is Maths.", "We use the printer."], ord: ["Put the ordinal numbers in order.", ["first", "second", "third", "fourth", "fifth"]] },
    "4.3": { c: [["Body parts", "🦵"], ["Personality", "😊"]], w: [["beard", "🧔", 0], ["tongue", "👅", 0], ["finger", "☝️", 0], ["knee", "🦵", 0], ["toe", "🦶", 0], ["shoulder", "🤷", 0], ["angry", "😠", 1], ["kind", "🤗", 1], ["funny", "😂", 1], ["clever", "🧠", 1], ["quiet", "🤫", 1], ["brave", "🦁", 1], ["blouse", "👚", 2], ["shorts", "🩳", 2], ["hoodie", "🧥", 2]],
      ph: [["You ask about someone's looks.", "👀", "What does she look like?"], ["She has wavy hair.", "👩‍🦱", "She has got wavy hair."], ["He is not afraid.", "🦁", "He is brave."], ["You like shorts more.", "🩳", "I prefer wearing shorts."], ["You talk about the past.", "🚲", "I could ride a bike when I was six."]],
      s: ["My brother is funny.", "She has got long hair.", "I prefer wearing hoodies."] },
    "4.4": { c: [["Jobs", "👷"], ["Places", "🏙️"]], w: [["doctor", "🩺", 0], ["farmer", "🧑‍🌾", 0], ["dentist", "🦷", 0], ["police officer", "👮", 0], ["scientist", "🧑‍🔬", 0], ["singer", "🎤", 0], ["chef", "🧑‍🍳", 0], ["driver", "🚕", 0], ["hospital", "🏥", 1], ["museum", "🏛️", 1], ["bank", "🏦", 1], ["library", "📚", 1], ["theatre", "🎭", 1], ["park", "🌳", 1]],
      ph: [["You ask about your friend's mother's job.", "❓", "What does your mother do?"], ["Your mother helps sick people.", "🩺", "She is a doctor."], ["You ask about a nurse's workplace.", "🏥", "Where does a nurse work?"], ["You talk about a chef.", "🧑‍🍳", "A chef cooks food."], ["You talk about a farmer.", "🌾", "A farmer grows vegetables."]],
      s: ["My father is a farmer.", "A dentist checks teeth.", "The library is next to the bank."] },
    "4.5": { c: [["Sea animals", "🐬"], ["Dangers for sea animals", "⚠️"]], w: [["whale", "🐋", 0], ["shark", "🦈", 0], ["dolphin", "🐬", 0], ["sea turtle", "🐢", 0], ["jellyfish", "🪼", 0], ["octopus", "🐙", 0], ["crab", "🦀", 0], ["seal", "🦭", 0], ["plastic", "🧴", 1], ["fishing net", "🕸️", 1], ["pollution", "🏭", 1], ["waste", "🗑️", 1], ["ocean", "🌊", 2], ["beach house", "🏖️", 2]],
      ph: [["You talk about dolphins.", "🐬", "Dolphins can jump."], ["You talk about crabs.", "🦀", "Crabs crawl on the sand."], ["You see plastic on the beach.", "🧴", "Don't throw plastic into the sea!"], ["You talk about octopuses.", "🐙", "Octopuses can hide."], ["You talk about whales.", "🐋", "Whales live in the ocean."]],
      s: ["The whale lives in the ocean.", "Plastic is dangerous for turtles.", "Dolphins can swim fast."] },
    "4.6": { c: [["Healthy food", "🥗"], ["Unhealthy food", "🍟"]], w: [["salad", "🥗", 0], ["fish", "🐟", 0], ["eggs", "🥚", 0], ["soup", "🍲", 0], ["nuts", "🥜", 0], ["broccoli", "🥦", 0], ["apple", "🍎", 0], ["chips", "🍟", 1], ["sweets", "🍬", 1], ["biscuits", "🍪", 1], ["soda", "🥤", 1], ["burger", "🍔", 1], ["chocolate", "🍫", 1], ["kebab", "🥙", 2], ["tacos", "🌮", 2], ["pizza", "🍕", 2]],
      ph: [["You eat lots of vegetables.", "🥦", "I eat a lot of vegetables."], ["Your friend eats many sweets.", "🍬", "Don't eat too many sweets!"], ["You talk about pizza.", "🍕", "Pizza is from Italy."], ["You talk about kebab.", "🥙", "Kebab is a Turkish dish."], ["You talk about tacos.", "🌮", "Tacos are from Mexico."]],
      s: ["Fruit is healthy food.", "I don't eat many sweets.", "Pizza comes from Italy."] }
  };
  const lead = w => w.split(" ").sort((a, b) => b.length - a.length)[0];
  function misspell(word) {
    const out = new Set(), base = lead(word);
    for (let t = 0; out.size < 2 && t < 60; t++) {
      let s = base.split(""); const k = R(4);
      if (k === 0 && s.length > 3) { const i = 1 + R(s.length - 2); [s[i], s[i + 1]] = [s[i + 1], s[i]]; }
      else if (k === 1 && s.length > 3) s.splice(1 + R(s.length - 2), 1);
      else if (k === 2) { const i = R(s.length); s.splice(i, 0, s[i]); }
      else { const V = "aeiou"; const idx = s.map((c, i) => V.includes(c) ? i : -1).filter(i => i >= 0); if (idx.length) { const i = pick(idx); s[i] = pick(V.replace(s[i], "").split("")); } }
      const v = word.replace(base, s.join(""));
      if (v !== word) out.add(v);
    }
    return [...out];
  }
  function scramble(sent) {
    const ws = sent.replace(/[.?!]$/, "").split(" "), end = sent.slice(-1);
    for (let t = 0; t < 40; t++) { const x = shuf(ws); if (x[0] !== ws[0] && x[x.length - 1] !== ws[ws.length - 1]) return x.join(" ") + end; }
    return ws.slice().reverse().join(" ") + end;
  }
  /* Beceriye göre havuz: sözcük-resim eşleri dinleme, sesletim, okuma ve sözcük çalışmasında; sınıflama (gruplar) programın
     sınıflama istediği dinleme/okuma 3 ve sözcük çıktısında; cümle kurma sıralaması dil yapısı, yazma ve konuşmanın kurma
     aşamalarında (S3-S5); temanın sıralı sözcükleri (günler, aylar...) sözcük çıktısında kullanılır. */
  function build(th, sk) {
    const skill = sk[0], no = +sk.slice(1) || 0;
    const W = th.w.filter((x, i, A) => A.findIndex(y => y[1] === x[1]) === i);
    const others = (w, n, key) => shuf(W.filter(x => x[key] !== w[key])).slice(0, n);
    const vocab = n => many(n, () => { const w = pick(W); return { q: "What is this?", e: w[1], o: [w[0]].concat(others(w, 2, 0).map(x => x[0])) }; });
    const listen = n => many(n, () => { const w = pick(W); return { q: "Listen and choose: " + w[0], e: "🔊", o: [w[1]].concat(others(w, 2, 1).map(x => x[1])) }; });
    const read = n => many(n, () => { const w = pick(W); return { q: "Read and choose the picture: " + w[0], e: "📖", o: [w[1]].concat(others(w, 2, 1).map(x => x[1])) }; });
    const spell = n => many(n, () => { const w = pick(W); const m = misspell(w[0]); return m.length < 2 ? null : { q: "Choose the correct spelling.", e: w[1], o: [w[0]].concat(m), so: 0 }; });
    const initial = n => many(n, () => { const w = pick(W); const L = w[0][0].toLowerCase(); const d = shuf(W.filter(x => x[0][0].toLowerCase() !== L)).slice(0, 2); return d.length < 2 ? null : { q: "Which word starts with the letter " + L.toUpperCase() + " " + L + "?", e: "🔤", o: [w[0]].concat(d.map(x => x[0])) }; });
    const phrase = n => many(n, () => { const p = pick(th.ph); return { q: p[0] + " What do you say?", e: p[1], o: [p[2]].concat(shuf(th.ph.filter(x => x !== p)).slice(0, 2).map(x => x[2])) }; });
    const sentence = n => many(n, () => { const s = pick(th.s); const a = scramble(s); let b = scramble(s); for (let t = 0; t < 10 && b === a; t++) b = scramble(s); return a === b ? null : { q: "Which sentence is correct?", e: "✍️", o: [s, a, b], so: 0 }; });
    const mix = { L: [listen(8), vocab(4)], P: [initial(8), listen(4)], R: [read(8), phrase(4)], V: [vocab(8), listen(4)], G: [sentence(6), phrase(5)], W: [spell(8), sentence(4)], S: [phrase(8), vocab(4)] }[skill] || [vocab(8)];
    const quiz = mix[0].concat(mix[1]);
    const c0 = shuf(W.filter(x => x[2] === 0)).slice(0, 4), c1 = shuf(W.filter(x => x[2] === 1)).slice(0, 4);
    const sent = "GW".includes(skill) || (skill === "S" && no >= 3 && no <= 5);
    const orders = sent ? th.s.map(s => ({ t: "Put the words in order to make a sentence.", i: s.replace(/[.?!]$/, "").split(" ").map(x => [x, ""]) })) : [];
    if (th.ord && skill === "V") orders.unshift({ t: th.ord[0], i: th.ord[1].map(x => [x, ""]) });
    const pairs = "LPRV".includes(skill) ? shuf(W).slice(0, 6).map(w => [w[0], w[1]]) : [];
    const sort = skill === "V" || ((skill === "L" || skill === "R") && no === 3);
    return { quiz, pairs, pairHint: pairs.length ? "Match the word with the picture." : "",
      groups: sort && c0.length >= 2 && c1.length >= 2 ? [{ t: th.c[0][0] + " or " + th.c[1][0] + "?", c: th.c, i: c0.map(x => [x[0], x[1], 0]).concat(c1.map(x => [x[0], x[1], 1])) }] : [],
      orders: orders.filter(o => o.i.length >= 3 && new Set(o.i.map(x => x[0])).size === o.i.length) };
  }
  const NOTE = {
    L: "Dinleme çalışması: sözcükler ve kalıplar İngilizce seslendirilir; hoparlörü açın.",
    P: "Sesletim çalışması: harf-ses ilişkisini destekler; doğru telaffuz sınıfta sözlü çalışılmalı.",
    R: "Okuma çalışması: sözcük ve kalıpları okuyup resimle eşleştirmeyi destekler.",
    V: "Sözcük çalışması: temanın hedef sözcükleri resimlerle çalışılır.",
    G: "Dil yapısı çalışması: cümle kurma ve kalıpları kullanmayı destekler.",
    W: "Yazma sınıfta defterde yapılmalı; oyun yazım ve cümle kurmayı destekler.",
    L4: "Dinlediklerine ilişkin duygu ve düşünceleri aktarma sınıfta sözlü yapılmalı; oyun temanın sözcük ve kalıplarını tanımayı destekler.",
    R4: "Okuduklarına ilişkin duygu ve düşünceleri aktarma sınıfta yapılmalı; oyun temanın sözcük ve kalıplarını okumayı destekler.",
    S: "Konuşma sınıfta sözlü yapılmalı; oyun kalıp ifadeleri tanımayı destekler."
  };
  Object.keys(T).forEach(k => {
    const [g, t] = k.split(".");
    ["L1", "L2", "L3", "L4", "P1", "R1", "R2", "R3", "R4", "V1", "G1", "W1", "W2", "W3", "W4", "W5", "W6", "S1", "S2", "S3", "S4", "S5", "S6"].forEach(sk => {
      const code = "ENG." + g + "." + t + "." + sk, s = sk[0];
      // Yazma, konuşma ve duygu-düşünce aktarma (L4, R4) üretim becerisidir: oyun yalnızca dil bilgisini destekler.
      const part = s === "W" || s === "S" || sk === "L4" || sk === "R4";
      BANK.gen(code, () => build(T[k], sk), part ? "k" : "u", NOTE[sk] || NOTE[s]);
      BANK.put(code, { lang: "en" });
    });
  });
  // Programda yazım hatasıyla geçen kod
  BANK.gen("ENG.4.3.W.6", () => build(T["4.3"], "W6"), "k", NOTE.W); BANK.put("ENG.4.3.W.6", { lang: "en" });
})();
