/* English Quest - content for the English door. Loaded before english.js. */
(function(){
  "use strict";
  const L = (en,ru,ar,es,fr,de) => ({en,ru,ar,es,fr,de});

  const i18n = {
    en: {
      appName:"English Quest", tag:"Ages 6–11 · A1 → C2 · Games + voice · Free",
      heroTitle:"Learn English with animal friends!",
      heroLead:"Tap word cards, hear real English, play memory and quizzes. Collect stars from A1 all the way to C2!",
      startBtn:"Start A1 →", navHome:"Map", navEnglish:"English", navCoding:"💻 Coding", navTiny:"🧸 Tiny Corner",
      mapTitle:"Your English world map", mapSub:"Climb the ladder. Finish a unit to open the next one.",
      myStars:"My stars", locked:"🔒 Locked", comingSoon:"Coming soon!", levelLocked:"Get 3⭐ in {n} units to open this level.", levelLockedOne:"Get 3⭐ in {n} unit to open this level.",
      backMap:"← Back to map", needUnlock:"Finish the unit before this one to open it.",
      cardsTitle:"Word cards", cardsSub:"Tap a card to hear the word. Tap again to see what it means.",
      hear:"🔊 Hear it", showMeaning:"See meaning", hideMeaning:"Hide meaning",
      nextWord:"Next word →", cardsDone:"Cards done!",
      memoryTitle:"Memory game", memorySub:"Flip two tiles. Find the picture and its word!",
      moves:"Moves", matched:"Pairs found", memoryWin:"You found them all!",
      quizTitle:"Quick quiz", quizSub:"Look at the picture. Pick the right word!",
      check:"Check", correct:"Correct! 🌟", notYet:"Try again!",
      quizDone:"You got {n} out of 5 stars!", nextUnit:"Next unit →", unitDone:"Unit complete!",
      spellTitle:"Spell it", spellSub:"Tap the letters in the right order to build the word.",
      listenTitle:"Listen & Pick", listenSub:"Hear the word, then tap the right picture!",
      tapHear:"🔊 Listen", resetBtn:"↺ Reset", tryWord:"Try this word →", spellDone:"Spelling done!", listenDone:"Listening done!",
      spellTitle:"Spell it", spellSub:"Tap the letters in the right order to build the word.",
      listenTitle:"Listen & Pick", listenSub:"Hear the word, then tap the right picture!",
      tapHear:"🔊 Listen", resetBtn:"↺ Reset", tryWord:"Try this word →", spellDone:"Spelling done!", listenDone:"Listening done!",
      soundOn:"🔊 Sound", soundOff:"🔇 Muted", help:"Help",
      praise:["Great job!","Well done!","Awesome!","Brilliant!","Perfect!"],
      steps:[
        {e:"🌍",t:"1. Pick a level",d:"Start with A1. The other levels open as you learn."},
        {e:"🃏",t:"2. Play three games",d:"Word cards, memory and a quiz. Each one helps you remember."},
        {e:"🔊",t:"3. Listen and speak",d:"Tap the sound button on a card to hear real English."},
        {e:"⭐",t:"4. Collect stars",d:"Get 3 or more stars in a quiz to open the next unit."}
      ]
    },
    ru: {
      appName:"Английский квест", tag:"6–11 лет · A1 → C2 · Игры и голос · Бесплатно",
      heroTitle:"Учи английский с друзьями-зверятами!",
      heroLead:"Открывай карточки, слушай настоящий английский, играй в память и викторины. Собирай звёзды от A1 до C2!",
      startBtn:"Начать A1 →", navHome:"Карта", navEnglish:"Английский", navCoding:"💻 Кодинг", navTiny:"🧸 Малышам",
      mapTitle:"Карта английского мира", mapSub:"Поднимайся по лестнице. Заверши раздел — откроется следующий.",
      myStars:"Мои звёзды", locked:"🔒 Закрыто", comingSoon:"Скоро!", levelLocked:"Набери 3⭐ в {n} разделах, чтобы открыть уровень.", levelLockedOne:"Набери 3⭐ в {n} разделе, чтобы открыть уровень.",
      backMap:"← На карту", needUnlock:"Закончи предыдущий раздел, чтобы открыть этот.",
      cardsTitle:"Словарные карточки", cardsSub:"Нажми на карточку, чтобы услышать слово. Ещё раз — чтобы увидеть перевод.",
      hear:"🔊 Послушать", showMeaning:"Показать перевод", hideMeaning:"Скрыть перевод",
      nextWord:"Следующее слово →", cardsDone:"Карточки готовы!",
      memoryTitle:"Игра в память", memorySub:"Переверни две карточки. Найди картинку и её слово!",
      moves:"Ходы", matched:"Найдено пар", memoryWin:"Ты нашёл все пары!",
      quizTitle:"Быстрая викторина", quizSub:"Посмотри на картинку. Выбери правильное слово!",
      check:"Проверить", correct:"Верно! 🌟", notYet:"Попробуй ещё!",
      quizDone:"Ты получил {n} из 5 звёзд!", nextUnit:"Следующий раздел →", unitDone:"Раздел пройден!",
      spellTitle:"Собери слово", spellSub:"Нажимай буквы в правильном порядке, чтобы собрать слово.",
      listenTitle:"Слушай и выбирай", listenSub:"Послушай слово и нажми на правильную картинку!",
      tapHear:"🔊 Слушать", resetBtn:"↺ Сброс", tryWord:"Следующее слово →", spellDone:"Слова собраны!", listenDone:"Слушание готово!",
      spellTitle:"Собери слово", spellSub:"Нажимай буквы в правильном порядке, чтобы собрать слово.",
      listenTitle:"Слушай и выбирай", listenSub:"Послушай слово и нажми на правильную картинку!",
      tapHear:"🔊 Слушать", resetBtn:"↺ Сброс", tryWord:"Следующее слово →", spellDone:"Слова собраны!", listenDone:"Слушание готово!",
      soundOn:"🔊 Звук", soundOff:"🔇 Тишина", help:"Помощь",
      praise:["Отлично!","Молодец!","Супер!","Превосходно!","Идеально!"],
      steps:[
        {e:"🌍",t:"1. Выбери уровень",d:"Начни с A1. Остальные уровни открываются по мере обучения."},
        {e:"🃏",t:"2. Играй в три игры",d:"Карточки, память и викторина. Каждая помогает запомнить."},
        {e:"🔊",t:"3. Слушай и говори",d:"Нажми на звук на карточке, чтобы услышать настоящий английский."},
        {e:"⭐",t:"4. Собирай звёзды",d:"Набери 3+ звезды в викторине, чтобы открыть следующий раздел."}
      ]
    },
    ar: {
      appName:"مغامرة الإنجليزية", tag:"6–11 سنة · A1 → C2 · ألعاب وصوت · مجاني",
      heroTitle:"تعلّم الإنجليزية مع أصدقاء الحيوانات!",
      heroLead:"افتح بطاقات الكلمات، واسمع الإنجليزية الحقيقية، والعب لعبة الذاكرة والاختبارات. اجمع النجوم من A1 إلى C2!",
      startBtn:"ابدأ A1 ←", navHome:"الخريطة", navEnglish:"الإنجليزية", navCoding:"💻 البرمجة", navTiny:"🧸 ركن الصغار",
      mapTitle:"خريطة عالمك الإنجليزي", mapSub:"تقدّم في السلّم. أنهِ وحدةً لتفتح التالية.",
      myStars:"نجومي", locked:"🔒 مغلق", comingSoon:"قريبًا!", levelLocked:"احصل على 3⭐ في {n} وحدات لفتح هذا المستوى.", levelLockedOne:"احصل على 3⭐ في {n} وحدة لفتح هذا المستوى.",
      backMap:"← إلى الخريطة", needUnlock:"أنهِ الوحدة السابقة لفتح هذه.",
      cardsTitle:"بطاقات الكلمات", cardsSub:"اضغط على البطاقة لتسمع الكلمة. اضغط مرة أخرى لترى معناها.",
      hear:"🔊 اسمعها", showMeaning:"اعرض المعنى", hideMeaning:"أخفِ المعنى",
      nextWord:"الكلمة التالية ←", cardsDone:"أُنجزت البطاقات!",
      memoryTitle:"لعبة الذاكرة", memorySub:"اقلب مربعين. ابحث عن الصورة وكلمتها!",
      moves:"النقلات", matched:"الأزواج الموجودة", memoryWin:"وجدتهم جميعًا!",
      quizTitle:"اختبار سريع", quizSub:"انظر إلى الصورة. اختر الكلمة الصحيحة!",
      check:"تحقق", correct:"صحيح! 🌟", notYet:"حاول مرة أخرى!",
      quizDone:"حصلت على {n} من 5 نجوم!", nextUnit:"الوحدة التالية ←", unitDone:"أُنجزت الوحدة!",
      spellTitle:"اكتب الكلمة", spellSub:"اضغط الحروف بالترتيب الصحيح لتكوين الكلمة.",
      listenTitle:"استمع واختر", listenSub:"استمع إلى الكلمة ثم اضغط الصورة الصحيحة!",
      tapHear:"🔊 استمع", resetBtn:"↺ إعادة", tryWord:"الكلمة التالية ←", spellDone:"انتهت الإملاء!", listenDone:"انتهى الاستماع!",
      spellTitle:"اكتب الكلمة", spellSub:"اضغط الحروف بالترتيب الصحيح لتكوين الكلمة.",
      listenTitle:"استمع واختر", listenSub:"استمع إلى الكلمة ثم اضغط الصورة الصحيحة!",
      tapHear:"🔊 استمع", resetBtn:"↺ إعادة", tryWord:"الكلمة التالية ←", spellDone:"انتهت الإملاء!", listenDone:"انتهى الاستماع!",
      soundOn:"🔊 الصوت", soundOff:"🔇 كتم", help:"مساعدة",
      praise:["عمل رائع!","أحسنت!","ممتاز!","رائع جدًا!","مثالي!"],
      steps:[
        {e:"🌍",t:"1. اختر مستوى",d:"ابدأ بـ A1. المستويات الأخرى تُفتح أثناء التعلّم."},
        {e:"🃏",t:"2. العب ثلاث ألعاب",d:"بطاقات وذاكرة واختبار. كل واحدة تساعدك على الحفظ."},
        {e:"🔊",t:"3. اسمع وتكلّم",d:"اضغط زر الصوت على البطاقة لتسمع الإنجليزية الحقيقية."},
        {e:"⭐",t:"4. اجمع النجوم",d:"احصل على 3 نجوم أو أكثر لفتح الوحدة التالية."}
      ]
    },
    es: {
      appName:"Aventura en inglés", tag:"6–11 años · A1 → C2 · Juegos y voz · Gratis",
      heroTitle:"¡Aprende inglés con amigos animales!",
      heroLead:"Toca tarjetas, escucha inglés real, juega al memory y a pruebas. ¡Gana estrellas desde A1 hasta C2!",
      startBtn:"Empezar A1 →", navHome:"Mapa", navEnglish:"Inglés", navCoding:"💻 Programación", navTiny:"🧸 Rincón peque",
      mapTitle:"Tu mapa del mundo inglés", mapSub:"Sube la escalera. Termina una unidad para abrir la siguiente.",
      myStars:"Mis estrellas", locked:"🔒 Bloqueado", comingSoon:"¡Pronto!", levelLocked:"Consigue 3⭐ en {n} unidades para abrir este nivel.", levelLockedOne:"Consigue 3⭐ en {n} unidad para abrir este nivel.",
      backMap:"← Volver al mapa", needUnlock:"Termina la unidad anterior para abrir esta.",
      cardsTitle:"Tarjetas de palabras", cardsSub:"Toca una tarjeta para oír la palabra. Toca otra vez para ver su significado.",
      hear:"🔊 Escuchar", showMeaning:"Ver significado", hideMeaning:"Ocultar significado",
      nextWord:"Siguiente palabra →", cardsDone:"¡Tarjetas listas!",
      memoryTitle:"Juego de memoria", memorySub:"Voltea dos fichas. ¡Encuentra la imagen y su palabra!",
      moves:"Movimientos", matched:"Parejas encontradas", memoryWin:"¡Las encontraste todas!",
      quizTitle:"Prueba rápida", quizSub:"Mira la imagen. ¡Elige la palabra correcta!",
      check:"Comprobar", correct:"¡Correcto! 🌟", notYet:"¡Inténtalo otra vez!",
      quizDone:"¡Tienes {n} de 5 estrellas!", nextUnit:"Siguiente unidad →", unitDone:"¡Unidad completa!",
      spellTitle:"Deletrea", spellSub:"Toca las letras en el orden correcto para formar la palabra.",
      listenTitle:"Escucha y elige", listenSub:"Escucha la palabra y toca la imagen correcta.",
      tapHear:"🔊 Escuchar", resetBtn:"↺ Reiniciar", tryWord:"Siguiente palabra →", spellDone:"¡Deletreo listo!", listenDone:"¡Escucha lista!",
      spellTitle:"Deletrea", spellSub:"Toca las letras en el orden correcto para formar la palabra.",
      listenTitle:"Escucha y elige", listenSub:"Escucha la palabra y toca la imagen correcta.",
      tapHear:"🔊 Escuchar", resetBtn:"↺ Reiniciar", tryWord:"Siguiente palabra →", spellDone:"¡Deletreo listo!", listenDone:"¡Escucha lista!",
      soundOn:"🔊 Sonido", soundOff:"🔇 Silenciado", help:"Ayuda",
      praise:["¡Muy bien!","¡Bien hecho!","¡Genial!","¡Excelente!","¡Perfecto!"],
      steps:[
        {e:"🌍",t:"1. Elige un nivel",d:"Empieza con A1. Los demás niveles se abren mientras aprendes."},
        {e:"🃏",t:"2. Juega tres juegos",d:"Tarjetas, memoria y una prueba. Cada uno te ayuda a recordar."},
        {e:"🔊",t:"3. Escucha y habla",d:"Toca el sonido de una tarjeta para oír inglés real."},
        {e:"⭐",t:"4. Recoge estrellas",d:"Consigue 3 o más estrellas para abrir la siguiente unidad."}
      ]
    },
    fr: {
      appName:"Aventure anglaise", tag:"6–11 ans · A1 → C2 · Jeux et voix · Gratuit",
      heroTitle:"Apprends l'anglais avec des amis animaux !",
      heroLead:"Touche les cartes, écoute l'anglais réel, joue au memory et aux quiz. Gagne des étoiles de A1 à C2 !",
      startBtn:"Commencer A1 →", navHome:"Carte", navEnglish:"Anglais", navCoding:"💻 Programmation", navTiny:"🧸 Coin des petits",
      mapTitle:"Ta carte du monde anglais", mapSub:"Gravis l'échelle. Termine une unité pour ouvrir la suivante.",
      myStars:"Mes étoiles", locked:"🔒 Verrouillé", comingSoon:"Bientôt !", levelLocked:"Obtiens 3⭐ dans {n} unités pour ouvrir ce niveau.", levelLockedOne:"Obtiens 3⭐ dans {n} unité pour ouvrir ce niveau.",
      backMap:"← Retour à la carte", needUnlock:"Termine l'unité précédente pour ouvrir celle-ci.",
      cardsTitle:"Cartes de mots", cardsSub:"Touche une carte pour entendre le mot. Touche encore pour voir le sens.",
      hear:"🔊 Écouter", showMeaning:"Voir le sens", hideMeaning:"Cacher le sens",
      nextWord:"Mot suivant →", cardsDone:"Cartes terminées !",
      memoryTitle:"Jeu de mémoire", memorySub:"Retourne deux tuiles. Trouve l'image et son mot !",
      moves:"Coups", matched:"Paires trouvées", memoryWin:"Tu les as toutes trouvées !",
      quizTitle:"Petit quiz", quizSub:"Regarde l'image. Choisis le bon mot !",
      check:"Vérifier", correct:"Correct ! 🌟", notYet:"Réessaie !",
      quizDone:"Tu as {n} étoiles sur 5 !", nextUnit:"Unité suivante →", unitDone:"Unité terminée !",
      spellTitle:"Épelle-le", spellSub:"Touche les lettres dans le bon ordre pour former le mot.",
      listenTitle:"Écoute et choisis", listenSub:"Écoute le mot puis touche la bonne image !",
      tapHear:"🔊 Écouter", resetBtn:"↺ Recommencer", tryWord:"Mot suivant →", spellDone:"Orthographe terminée !", listenDone:"Écoute terminée !",
      spellTitle:"Épelle-le", spellSub:"Touche les lettres dans le bon ordre pour former le mot.",
      listenTitle:"Écoute et choisis", listenSub:"Écoute le mot puis touche la bonne image !",
      tapHear:"🔊 Écouter", resetBtn:"↺ Recommencer", tryWord:"Mot suivant →", spellDone:"Orthographe terminée !", listenDone:"Écoute terminée !",
      soundOn:"🔊 Son", soundOff:"🔇 Coupé", help:"Aide",
      praise:["Bravo !","Bien joué !","Génial !","Excellent !","Parfait !"],
      steps:[
        {e:"🌍",t:"1. Choisis un niveau",d:"Commence par A1. Les autres niveaux s'ouvrent en apprenant."},
        {e:"🃏",t:"2. Joue à trois jeux",d:"Cartes, mémoire et quiz. Chaque jeu t'aide à retenir."},
        {e:"🔊",t:"3. Écoute et parle",d:"Touche le son d'une carte pour entendre l'anglais réel."},
        {e:"⭐",t:"4. Collecte des étoiles",d:"Obtiens 3 étoiles ou plus pour ouvrir l'unité suivante."}
      ]
    },
    de: {
      appName:"Englisch-Abenteuer", tag:"6–11 Jahre · A1 → C2 · Spiele & Stimme · Gratis",
      heroTitle:"Lerne Englisch mit Tierfreunden!",
      heroLead:"Tippe Wortkarten an, höre echtes Englisch, spiele Memory und Quizze. Sammle Sterne von A1 bis C2!",
      startBtn:"A1 starten →", navHome:"Karte", navEnglish:"Englisch", navCoding:"💻 Programmieren", navTiny:"🧸 Kleine Ecke",
      mapTitle:"Deine Englisch-Weltkarte", mapSub:"Klettere die Leiter hoch. Schließe eine Einheit ab, um die nächste zu öffnen.",
      myStars:"Meine Sterne", locked:"🔒 Gesperrt", comingSoon:"Bald!", levelLocked:"Erhalte 3⭐ in {n} Einheiten, um dieses Level zu öffnen.", levelLockedOne:"Erhalte 3⭐ in {n} Einheit, um dieses Level zu öffnen.",
      backMap:"← Zurück zur Karte", needUnlock:"Schließe die vorherige Einheit ab, um diese zu öffnen.",
      cardsTitle:"Wortkarten", cardsSub:"Tippe auf eine Karte, um das Wort zu hören. Nochmal für die Bedeutung.",
      hear:"🔊 Anhören", showMeaning:"Bedeutung zeigen", hideMeaning:"Bedeutung verbergen",
      nextWord:"Nächstes Wort →", cardsDone:"Karten fertig!",
      memoryTitle:"Memory-Spiel", memorySub:"Drehe zwei Karten um. Finde das Bild und sein Wort!",
      moves:"Züge", matched:"Gefundene Paare", memoryWin:"Du hast alle gefunden!",
      quizTitle:"Schnellquiz", quizSub:"Sieh dir das Bild an. Wähle das richtige Wort!",
      check:"Prüfen", correct:"Richtig! 🌟", notYet:"Versuch es nochmal!",
      quizDone:"Du hast {n} von 5 Sternen!", nextUnit:"Nächste Einheit →", unitDone:"Einheit abgeschlossen!",
      spellTitle:"Buchstabiere", spellSub:"Tippe die Buchstaben in der richtigen Reihenfolge.",
      listenTitle:"Hör zu und wähle", listenSub:"Höre das Wort und tippe auf das richtige Bild!",
      tapHear:"🔊 Anhören", resetBtn:"↺ Zurücksetzen", tryWord:"Nächstes Wort →", spellDone:"Buchstabieren fertig!", listenDone:"Hören fertig!",
      spellTitle:"Buchstabiere", spellSub:"Tippe die Buchstaben in der richtigen Reihenfolge.",
      listenTitle:"Hör zu und wähle", listenSub:"Höre das Wort und tippe auf das richtige Bild!",
      tapHear:"🔊 Anhören", resetBtn:"↺ Zurücksetzen", tryWord:"Nächstes Wort →", spellDone:"Buchstabieren fertig!", listenDone:"Hören fertig!",
      soundOn:"🔊 Ton", soundOff:"🔇 Stumm", help:"Hilfe",
      praise:["Super!","Gut gemacht!","Toll!","Ausgezeichnet!","Perfekt!"],
      steps:[
        {e:"🌍",t:"1. Wähle ein Level",d:"Beginne mit A1. Die anderen Level öffnen sich beim Lernen."},
        {e:"🃏",t:"2. Spiele drei Spiele",d:"Karten, Memory und ein Quiz. Jedes hilft dir beim Merken."},
        {e:"🔊",t:"3. Höre und sprich",d:"Tippe auf den Ton einer Karte, um echtes Englisch zu hören."},
        {e:"⭐",t:"4. Sammle Sterne",d:"Mindestens 3 Sterne im Quiz öffnen die nächste Einheit."}
      ]
    }
  };

  const LEVELS = [
    {id:"a1", tag:"A1", emoji:"🌱", name:L("First Words","Первые слова","الكلمات الأولى","Primeras palabras","Premiers mots","Erste Wörter"), units:[
      {id:"a1-hello", emoji:"👋", name:L("Hello!","Привет!","مرحبا!","¡Hola!","Bonjour !","Hallo!"), words:[
        {e:"👋",w:"hello",tr:L("hi!","привет","مرحبا","hola","salut","hallo")},
        {e:"🌞",w:"good morning",tr:L("morning greeting","доброе утро","صباح الخير","buenos días","bonjour","guten Morgen")},
        {e:"🌙",w:"good night",tr:L("night greeting","спокойной ночи","تصبح على خير","buenas noches","bonne nuit","gute Nacht")},
        {e:"🙏",w:"please",tr:L("polite word","пожалуйста","من فضلك","por favor","s'il vous plaît","bitte")},
        {e:"😊",w:"thank you",tr:L("you are grateful","спасибо","شكرا","gracias","merci","danke")}
      ]},
      {id:"a1-animals", emoji:"🐾", name:L("Animals","Животные","الحيوانات","Animales","Animaux","Tiere"), words:[
        {e:"🐱",w:"cat",tr:L("a small pet","кошка","قطة","gato","chat","Katze")},
        {e:"🐶",w:"dog",tr:L("a friendly pet","собака","كلب","perro","chien","Hund")},
        {e:"🐦",w:"bird",tr:L("it can fly","птица","طائر","pájaro","oiseau","Vogel")},
        {e:"🐟",w:"fish",tr:L("it swims","рыба","سمكة","pez","poisson","Fisch")},
        {e:"🦊",w:"fox",tr:L("a clever animal","лиса","ثعلب","zorro","renard","Fuchs")}
      ]},
      {id:"a1-colors", emoji:"🎨", name:L("Colors","Цвета","الألوان","Colores","Couleurs","Farben"), words:[
        {e:"🔴",w:"red",tr:L("like an apple","красный","أحمر","rojo","rouge","rot")},
        {e:"🔵",w:"blue",tr:L("like the sky","синий","أزرق","azul","bleu","blau")},
        {e:"🟢",w:"green",tr:L("like grass","зелёный","أخضر","verde","vert","grün")},
        {e:"🟡",w:"yellow",tr:L("like the sun","жёлтый","أصفر","amarillo","jaune","gelb")},
        {e:"🟣",w:"purple",tr:L("like a grape","фиолетовый","بنفسجي","morado","violet","lila")}
      ]},
      {id:"a1-numbers", emoji:"🔢", name:L("Numbers","Числа","الأرقام","Números","Nombres","Zahlen"), words:[
        {e:"1️⃣",w:"one",tr:L("number 1","один","واحد","uno","un","eins")},
        {e:"2️⃣",w:"two",tr:L("number 2","два","اثنان","dos","deux","zwei")},
        {e:"3️⃣",w:"three",tr:L("number 3","три","ثلاثة","tres","trois","drei")},
        {e:"4️⃣",w:"four",tr:L("number 4","четыре","أربعة","cuatro","quatre","vier")},
        {e:"5️⃣",w:"five",tr:L("number 5","пять","خمسة","cinco","cinq","fünf")}
      ]},
      {id:"a1-family", emoji:"👨‍👩‍👧", name:L("Family","Семья","العائلة","Familia","Famille","Familie"), words:[
        {e:"👩",w:"mom",tr:L("mother","мама","أم","mamá","maman","Mama")},
        {e:"👨",w:"dad",tr:L("father","папа","أب","papá","papa","Papa")},
        {e:"👧",w:"sister",tr:L("a girl in your family","сестра","أخت","hermana","sœur","Schwester")},
        {e:"👦",w:"brother",tr:L("a boy in your family","брат","أخ","hermano","frère","Bruder")},
        {e:"👶",w:"baby",tr:L("a very small child","малыш","طفل رضيع","bebé","bébé","Baby")}
      ]},
      {id:"a1-food", emoji:"🍎", name:L("Food","Еда","الطعام","Comida","Nourriture","Essen"), words:[
        {e:"🍎",w:"apple",tr:L("a red fruit","яблоко","تفاحة","manzana","pomme","Apfel")},
        {e:"🍞",w:"bread",tr:L("you eat it with butter","хлеб","خبز","pan","pain","Brot")},
        {e:"🥛",w:"milk",tr:L("a white drink","молоко","حليب","leche","lait","Milch")},
        {e:"🍌",w:"banana",tr:L("a yellow fruit","банан","موز","plátano","banane","Banane")},
        {e:"🥚",w:"egg",tr:L("it comes from a hen","яйцо","بيضة","huevo","œuf","Ei")}
      ]},
      {id:"a1-body", emoji:"🖐️", name:L("Body","Тело","الجسم","Cuerpo","Corps","Körper"), words:[
        {e:"🙂",w:"head",tr:L("the top of you","голова","رأس","cabeza","tête","Kopf")},
        {e:"✋",w:"hand",tr:L("you wave with it","рука","يد","mano","main","Hand")},
        {e:"👁️",w:"eye",tr:L("you see with it","глаз","عين","ojo","œil","Auge")},
        {e:"👂",w:"ear",tr:L("you hear with it","ухо","أذن","oreja","oreille","Ohr")},
        {e:"👃",w:"nose",tr:L("you smell with it","нос","أنف","nariz","nez","Nase")}
      ]},
      {id:"a1-toys", emoji:"🧸", name:L("Toys","Игрушки","الألعاب","Juguetes","Jouets","Spielzeug"), words:[
        {e:"⚽",w:"ball",tr:L("you kick it","мяч","كرة","pelota","balle","Ball")},
        {e:"🧸",w:"teddy bear",tr:L("a soft toy","плюшевый мишка","دببة","oso de peluche","ours en peluche","Teddy")},
        {e:"🚗",w:"car",tr:L("it drives","машина","سيارة","coche","voiture","Auto")},
        {e:"🪁",w:"kite",tr:L("it flies in the wind","воздушный змей","طائرة ورقية","cometa","cerf-volant","Drachen")},
        {e:"👧",w:"doll",tr:L("a toy baby","кукла","دمية","muñeca","poupée","Puppe")}
      ]},
      {id:"a1-clothes", emoji:"👕", name:L("Clothes","Одежда","الملابس","Ropa","Vêtements","Kleidung"), words:[
        {e:"🎩", w:"hat", tr:L("you wear it on your head","шляпа","قبعة","sombrero","chapeau","Hut")},
        {e:"👕", w:"shirt", tr:L("you wear it on your body","рубашка","قميص","camisa","chemise","Hemd")},
        {e:"👟", w:"shoes", tr:L("you wear them on your feet","обувь","أحذية","zapatos","chaussures","Schuhe")},
        {e:"🧦", w:"socks", tr:L("you wear them under shoes","носки","جوارب","calcetines","chaussettes","Socken")},
        {e:"🧥", w:"coat", tr:L("you wear it when it is cold","пальто","معطف","abrigo","manteau","Mantel")}
      ]},
      {id:"a1-pets", emoji:"🐹", name:L("Pets","Домашние животные","حيوانات أليفة","Mascotas","Animaux de compagnie","Haustiere"), words:[
        {e:"🐰", w:"rabbit", tr:L("a long-eared pet","кролик","أرنب","conejo","lapin","Kaninchen")},
        {e:"🐹", w:"hamster", tr:L("a tiny pet that stores food","хомяк","هامستر","hámster","hamster","Hamster")},
        {e:"🐢", w:"turtle", tr:L("a slow pet with a shell","черепаха","سلحفاة","tortuga","tortue","Schildkröte")},
        {e:"🦜", w:"parrot", tr:L("a bird that can talk","попугай","ببغاء","loro","perroquet","Papagei")},
        {e:"🐶", w:"puppy", tr:L("a young dog","щенок","جرو","cachorro","chiot","Welpe")}
      ]}
    ]},
    {id:"a2", tag:"A2", emoji:"🌿", name:L("Around Me","Вокруг меня","من حولي","A mi alrededor","Autour de moi","Um mich herum"), units:[
      {id:"a2-school", emoji:"🏫", name:L("At School","В школе","في المدرسة","En la escuela","À l'école","In der Schule"), words:[
        {e:"📖",w:"book",tr:L("you read it","книга","كتاب","libro","livre","Buch")},
        {e:"✏️",w:"pen",tr:L("you write with it","ручка","قلم","bolígrafo","stylo","Stift")},
        {e:"🪑",w:"chair",tr:L("you sit on it","стул","كرسي","silla","chaise","Stuhl")},
        {e:"👩‍🏫",w:"teacher",tr:L("a person who teaches","учитель","معلم","maestro","enseignant","Lehrer")},
        {e:"🤝",w:"friend",tr:L("a person you like","друг","صديق","amigo","ami","Freund")}
      ]},
      {id:"a2-weather", emoji:"☀️", name:L("Weather","Погода","الطقس","El tiempo","La météo","Wetter"), words:[
        {e:"☀️",w:"sun",tr:L("it is bright in the sky","солнце","شمس","sol","soleil","Sonne")},
        {e:"🌧️",w:"rain",tr:L("water from the sky","дождь","مطر","lluvia","pluie","Regen")},
        {e:"💨",w:"wind",tr:L("you feel it but cannot see it","ветер","ريح","viento","vent","Wind")},
        {e:"☁️",w:"cloud",tr:L("white in the sky","облако","سحابة","nube","nuage","Wolke")},
        {e:"❄️",w:"snow",tr:L("cold white flakes","снег","ثلج","nieve","neige","Schnee")}
      ]},
      {id:"a2-home", emoji:"🏠", name:L("My Home","Мой дом","بيتي","Mi casa","Ma maison","Mein Zuhause"), words:[
        {e:"🏠",w:"house",tr:L("a place to live","дом","بيت","casa","maison","Haus")},
        {e:"🚪",w:"door",tr:L("you open it to go in","дверь","باب","puerta","porte","Tür")},
        {e:"🪟",w:"window",tr:L("you look through it","окно","نافذة","ventana","fenêtre","Fenster")},
        {e:"🛏️",w:"bed",tr:L("you sleep on it","кровать","سرير","cama","lit","Bett")},
        {e:"🍽️",w:"table",tr:L("you eat at it","стол","طاولة","mesa","table","Tisch")}
      ]},
      {id:"a2-transport", emoji:"🚌", name:L("Transport","Транспорт","المواصلات","Transporte","Transports","Verkehr"), words:[
        {e:"🚌",w:"bus",tr:L("a big road vehicle","автобус","حافلة","autobús","bus","Bus")},
        {e:"🚆",w:"train",tr:L("it runs on rails","поезд","قطار","tren","train","Zug")},
        {e:"🚲",w:"bicycle",tr:L("you ride with two wheels","велосипед","دراجة","bicicleta","vélo","Fahrrad")},
        {e:"✈️",w:"plane",tr:L("it flies in the sky","самолёт","طائرة","avión","avion","Flugzeug")},
        {e:"🚢",w:"boat",tr:L("it floats on water","лодка","قارب","barco","bateau","Boot")}
      ]},
      {id:"a2-shopping", emoji:"🛒", name:L("Shopping","Покупки","التسوق","Compras","Courses","Einkaufen"), words:[
        {e:"🏪",w:"shop",tr:L("a place where you buy things","магазин","متجر","tienda","magasin","Geschäft")},
        {e:"💰",w:"money",tr:L("you use it to buy","деньги","مال","dinero","argent","Geld")},
        {e:"🛍️",w:"bag",tr:L("you carry things in it","сумка","حقيبة","bolsa","sac","Tasche")},
        {e:"🏷️",w:"price",tr:L("how much something costs","цена","سعر","precio","prix","Preis")},
        {e:"🛒",w:"buy",tr:L("get something with money","покупать","يشتري","comprar","acheter","kaufen")}
      ]},
      {id:"a2-party", emoji:"🎉", name:L("Party","Праздник","حفلة","Fiesta","Fête","Party"), words:[
        {e:"🎉",w:"party",tr:L("a happy celebration","вечеринка","حفلة","fiesta","fête","Party")},
        {e:"🎂",w:"cake",tr:L("a sweet birthday food","торт","كعكة","pastel","gâteau","Kuchen")},
        {e:"🎁",w:"gift",tr:L("something you give to a friend","подарок","هدية","regalo","cadeau","Geschenk")},
        {e:"🎈",w:"balloon",tr:L("a colourful thing that floats","шар","بالون","globo","ballon","Ballon")},
        {e:"🎵",w:"music",tr:L("sounds you enjoy listening to","музыка","موسيقى","música","musique","Musik")}
      ]},
      {id:"a2-kitchen", emoji:"🍽️", name:L("In the kitchen","На кухне","في المطبخ","En la cocina","Dans la cuisine","In der Küche"), words:[
        {e:"🥄", w:"spoon", tr:L("you eat soup with it","ложка","ملعقة","cuchara","cuillère","Löffel")},
        {e:"🍴", w:"fork", tr:L("you pick food with it","вилка","شوكة","tenedor","fourchette","Gabel")},
        {e:"🍽️", w:"plate", tr:L("food sits on it","тарелка","طبق","plato","assiette","Teller")},
        {e:"🥤", w:"cup", tr:L("you drink from it","чашка","كوب","taza","tasse","Tasse")},
        {e:"💧", w:"water", tr:L("a clear drink","вода","ماء","agua","eau","Wasser")}
      ]},
      {id:"a2-playground", emoji:"🛝", name:L("Playground","Детская площадка","ملعب الأطفال","Parque infantil","Aire de jeux","Spielplatz"), words:[
        {e:"🛝", w:"slide", tr:L("you go down it fast","горка","زلاجة","tobogán","toboggan","Rutsche")},
        {e:"🪁", w:"swing", tr:L("it moves back and forth","качели","أرجوحة","columpio","balançoire","Schaukel")},
        {e:"🏖️", w:"sandbox", tr:L("a box full of sand","песочница","صندوق رمل","arenero","bac à sable","Sandkasten")},
        {e:"🧗", w:"climb", tr:L("you go up","лазить","يتسلق","subir","gravir","klettern")},
        {e:"🏃", w:"run", tr:L("you move fast on foot","бегать","يركض","correr","courir","laufen")}
      ]}
    ]},
    {id:"b1", tag:"B1", emoji:"🌳", name:L("Story Time","Время историй","وقت القصص","Hora de cuentos","Heure des histoires","Geschichtenzeit"), units:[
      {id:"b1-story", emoji:"📖", name:L("Story Words","Слова из сказки","كلمات القصة","Palabras de cuento","Mots d'histoire","Geschichtenwörter"), words:[
        {e:"🏰",w:"castle",tr:L("a big stone home for a king","замок","قلعة","castillo","château","Schloss")},
        {e:"🐉",w:"dragon",tr:L("a big fire-breathing animal","дракон","تنين","dragón","dragon","Drache")},
        {e:"🦸",w:"hero",tr:L("a brave helper","герой","بطل","héroe","héros","Held")},
        {e:"🗝️",w:"key",tr:L("it opens a door","ключ","مفتاح","llave","clé","Schlüssel")},
        {e:"💎",w:"treasure",tr:L("gold and jewels","сокровище","كنز","tesoro","trésor","Schatz")}
      ]},
      {id:"b1-adventure", emoji:"🗺️", name:L("Adventure","Приключение","المغامرة","Aventura","Aventure","Abenteuer"), words:[
        {e:"🗺️",w:"map",tr:L("it shows you the way","карта","خريطة","mapa","carte","Karte")},
        {e:"🌉",w:"bridge",tr:L("it crosses a river","мост","جسر","puente","pont","Brücke")},
        {e:"🕵️",w:"secret",tr:L("something only you know","секрет","سر","secreto","secret","Geheimnis")},
        {e:"🚶",w:"journey",tr:L("a long trip","путешествие","رحلة","viaje","voyage","Reise")},
        {e:"🆘",w:"rescue",tr:L("to save someone","спасение","إنقاذ","rescate","sauvetage","Rettung")}
      ]},
      {id:"b1-feelings", emoji:"😊", name:L("Feelings","Чувства","المشاعر","Sentimientos","Sentiments","Gefühle"), words:[
        {e:"🦁",w:"brave",tr:L("not afraid","храбрый","شجاع","valiente","courageux","tapfer")},
        {e:"🤩",w:"excited",tr:L("very happy and eager","взволнованный","متحمس","emocionado","excité","aufgeregt")},
        {e:"🔎",w:"curious",tr:L("you want to know more","любопытный","فضولي","curioso","curieux","neugierig")},
        {e:"😟",w:"worried",tr:L("a little afraid","обеспокоенный","قلق","preocupado","inquiet","besorgt")},
        {e:"🌟",w:"proud",tr:L("happy about what you did","гордый","فخور","orgulloso","fier","stolz")}
      ]},
      {id:"b1-time", emoji:"🕰️", name:L("Time Words","Слова времени","كلمات الوقت","Palabras de tiempo","Mots du temps","Zeitwörter"), words:[
        {e:"📅",w:"yesterday",tr:L("the day before today","вчера","أمس","ayer","hier","gestern")},
        {e:"📆",w:"today",tr:L("this day","сегодня","اليوم","hoy","aujourd'hui","heute")},
        {e:"🗓️",w:"tomorrow",tr:L("the day after today","завтра","غدًا","mañana","demain","morgen")},
        {e:"⏮️",w:"before",tr:L("earlier than now","до","قبل","antes","avant","vorher")},
        {e:"⏭️",w:"after",tr:L("later than now","после","بعد","después","après","danach")}
      ]}
    ]},
    {id:"b2", tag:"B2", emoji:"🌲", name:L("Big Ideas","Большие идеи","أفكار كبيرة","Grandes ideas","Grandes idées","Große Ideen"), units:[
      {id:"b2-planet", emoji:"🌍", name:L("Our Planet","Наша планета","كوكبنا","Nuestro planeta","Notre planète","Unser Planet"), words:[
        {e:"🌍",w:"planet",tr:L("a world in space","планета","كوكب","planeta","planète","Planet")},
        {e:"🌲",w:"forest",tr:L("many trees together","лес","غابة","bosque","forêt","Wald")},
        {e:"🌊",w:"ocean",tr:L("a very big sea","океан","محيط","océano","océan","Ozean")},
        {e:"♻️",w:"recycle",tr:L("use again, not throw away","перерабатывать","إعادة تدوير","reciclar","recycler","recyceln")},
        {e:"🛡️",w:"protect",tr:L("keep safe","защищать","حماية","proteger","protéger","schützen")}
      ]},
      {id:"b2-science", emoji:"🧪", name:L("Science","Наука","العلم","Ciencia","Science","Wissenschaft"), words:[
        {e:"🧪",w:"experiment",tr:L("a test to learn something","эксперимент","تجربة","experimento","expérience","Experiment")},
        {e:"🔭",w:"discover",tr:L("to find something new","открывать","يكتشف","descubrir","découvrir","entdecken")},
        {e:"⚡",w:"energy",tr:L("the power to do work","энергия","طاقة","energía","énergie","Energie")},
        {e:"🪐",w:"gravity",tr:L("the force that pulls you down","гравитация","جاذبية","gravedad","gravité","Schwerkraft")},
        {e:"💡",w:"invent",tr:L("to make something new","изобретать","يخترع","inventar","inventer","erfinden")}
      ]},
      {id:"b2-opinions", emoji:"💬", name:L("Opinions","Мнения","الآراء","Opiniones","Opinions","Meinungen"), words:[
        {e:"💭",w:"believe",tr:L("to think something is true","верить","يعتقد","creer","croire","glauben")},
        {e:"👍",w:"agree",tr:L("to have the same idea","соглашаться","يوافق","estar de acuerdo","être d'accord","zustimmen")},
        {e:"📢",w:"explain",tr:L("to make something clear","объяснять","يشرح","explicar","expliquer","erklären")},
        {e:"🤔",w:"reason",tr:L("why something happens","причина","سبب","razón","raison","Grund")},
        {e:"💬",w:"discuss",tr:L("to talk about an idea","обсуждать","يناقش","discutir","discuter","diskutieren")}
      ]},
      {id:"b2-community", emoji:"🤝", name:L("Community","Сообщество","المجتمع","Comunidad","Communauté","Gemeinschaft"), words:[
        {e:"🤝",w:"teamwork",tr:L("working together","командная работа","العمل الجماعي","trabajo en equipo","travail d'équipe","Teamarbeit")},
        {e:"🏡",w:"neighbor",tr:L("a person who lives near you","сосед","جار","vecino","voisin","Nachbar")},
        {e:"🎁",w:"share",tr:L("to let someone use it too","делиться","يشارك","compartir","partager","teilen")},
        {e:"🙏",w:"respect",tr:L("to think highly of someone","уважать","يحترم","respetar","respecter","respektieren")},
        {e:"❤️",w:"volunteer",tr:L("someone who helps for free","доброволец","متطوع","voluntario","bénévole","Freiwilliger")}
      ]}
    ]},
    {id:"b2p", tag:"B2+", emoji:"🏆", name:L("Master","Мастер","ماستر","Maestro","Maître","Meister"), units:[
      {id:"b2p-thinker", emoji:"🧠", name:L("Big Thinker","Мыслитель","مفكّر","Pensador","Penseur","Denker"), words:[
        {e:"🧠",w:"imagination",tr:L("pictures in your head","воображение","خيال","imaginación","imagination","Fantasie")},
        {e:"🔍",w:"curiosity",tr:L("wanting to learn","любознательность","فضول","curiosidad","curiosité","Neugier")},
        {e:"🧩",w:"solution",tr:L("the answer to a problem","решение","حل","solución","solution","Lösung")},
        {e:"⛰️",w:"challenge",tr:L("something hard but fun","вызов","تحدٍ","desafío","défi","Herausforderung")},
        {e:"💡",w:"discovery",tr:L("something you found out","открытие","اكتشاف","descubrimiento","découverte","Entdeckung")}
      ]},
      {id:"b2p-master", emoji:"🏅", name:L("Master Words","Слова мастера","كلمات الماستر","Palabras maestras","Mots de maître","Meisterwörter"), words:[
        {e:"🏆",w:"achievement",tr:L("something you did well","достижение","إنجاز","logro","réussite","Leistung")},
        {e:"🌟",w:"inspire",tr:L("to make someone want to try","вдохновлять","يلهم","inspirar","inspirer","inspirieren")},
        {e:"🚀",w:"improve",tr:L("to make something better","улучшать","يحسّن","mejorar","améliorer","verbessern")},
        {e:"🛠️",w:"create",tr:L("to make something new","создавать","يخلق","crear","créer","erschaffen")},
        {e:"🎯",w:"succeed",tr:L("to reach your goal","добиваться успеха","ينجح","tener éxito","réussir","erfolgreich sein")}
      ]}
    ]},
    {id:"c1", tag:"C1", emoji:"🌟", name:L("Explore","Исследуй","استكشف","Explora","Explore","Entdecken"), units:[
      {id:"c1-nature", emoji:"🌲", name:L("Nature","Природа","الطبيعة","Naturaleza","Nature","Natur"), words:[
        {e:"🌲",w:"forest",tr:L("many trees together","лес","غابة","bosque","forêt","Wald")},
        {e:"🏞️",w:"river",tr:L("water that flows","река","نهر","río","rivière","Fluss")},
        {e:"⛰️",w:"mountain",tr:L("very high land","гора","جبل","montaña","montagne","Berg")},
        {e:"🌊",w:"ocean",tr:L("a very big sea","океан","محيط","océano","océan","Ozean")},
        {e:"🏜️",w:"desert",tr:L("hot land with sand","пустыня","صحراء","desierto","désert","Wüste")}
      ]},
      {id:"c1-travel", emoji:"🧳", name:L("Travel","Путешествия","السفر","Viajes","Voyage","Reisen"), words:[
        {e:"🧳",w:"journey",tr:L("a long trip","путешествие","رحلة","viaje","voyage","Reise")},
        {e:"🎫",w:"ticket",tr:L("you need it to travel","билет","تذكرة","billete","billet","Ticket")},
        {e:"🛂",w:"passport",tr:L("a travel document","паспорт","جواز سفر","pasaporte","passeport","Reisepass")},
        {e:"🏨",w:"hotel",tr:L("a place to sleep on a trip","отель","فندق","hotel","hôtel","Hotel")},
        {e:"🗺️",w:"map",tr:L("a picture of places","карта","خريطة","mapa","carte","Karte")}
      ]}
    ]},
    {id:"c2", tag:"C2", emoji:"👑", name:L("Wise","Мудрый","حكيم","Sabio","Sage","Weise"), units:[
      {id:"c2-ideas", emoji:"💭", name:L("Think Big","Думай широко","فكّر كبيرًا","Piensa en grande","Pense grand","Groß denken"), words:[
        {e:"🔮",w:"future",tr:L("time still to come","будущее","المستقبل","futuro","avenir","Zukunft")},
        {e:"💭",w:"dream",tr:L("what you wish for","мечта","حلم","sueño","rêve","Traum")},
        {e:"📋",w:"plan",tr:L("what you want to do","план","خطة","plan","plan","Plan")},
        {e:"🤔",w:"reason",tr:L("why something happens","причина","سبب","razón","raison","Grund")},
        {e:"🔀",w:"choice",tr:L("when you pick one thing","выбор","اختيار","elección","choix","Wahl")}
      ]},
      {id:"c2-world", emoji:"🌍", name:L("Our World","Наш мир","عالمنا","Nuestro mundo","Notre monde","Unsere Welt"), words:[
        {e:"🪐",w:"planet",tr:L("a world in space","планета","كوكب","planeta","planète","Planet")},
        {e:"🏳️",w:"country",tr:L("a land with its own name","страна","بلد","país","pays","Land")},
        {e:"🎭",w:"culture",tr:L("the way people live","культура","ثقافة","cultura","culture","Kultur")},
        {e:"💬",w:"language",tr:L("words people use","язык","لغة","idioma","langue","Sprache")},
        {e:"🕊️",w:"peace",tr:L("no fighting, only calm","мир","سلام","paz","paix","Frieden")}
      ]}
    ]}
  ];

  /* ---------- baby voice + silly lines (English door) ---------- */
  const FUN_I18N = {
    en: { funnyBtn:"😂 Say something funny", funny:["You are a superstar!","High five, little hero!","Wow! My hat just flew off!","Boing! You got it!","Even the fox says wow!","My brain just did a happy dance!","You are smarter than a sleepy snail!","Oops! The fox ate my homework. Just kidding!","Tiny steps make a big brain!","High five! Or low five? You pick!"] },
    ru: { funnyBtn:"😂 Скажи что-то смешное", funny:["Ты — суперзвезда!","Давай пять, герой!","Вау! Моя шляпа улетела!","Бух! У тебя получилось!","Даже лисёнок сказал вау!","Мой мозг сейчас танцует!","Ты умнее сонной улитки!","Ой! Лисёнок съел мою домашку. Шучу!","Маленькие шаги — большая умная голова!","Давай пять! Или низкий пять? Выбирай!"] },
    ar: { funnyBtn:"😂 قل شيئًا مضحكًا", funny:["أنت نجم ساطع!","خمسة عالي، يا بطل!","واو! طارت قبعتي!","بونغ! نجحت!","حتى الثعلب قال واو!","دماغي يرقص الآن!","أنت أذكى من حلزون نعسان!","أوه! الثعلب أكل واجبي. أمزح!","الخطوات الصغيرة تصنع عقلاً كبيرًا!","خمسة عالي! أو منخفضة؟ أنت تختار!"] },
    es: { funnyBtn:"😂 Di algo gracioso", funny:["¡Eres una estrella!","¡Choca esos cinco!","¡Guau! Se me voló el sombrero!","¡Pum! Lo lograste!","¡Hasta el zorro dice guau!","¡Mi cerebro está bailando!","¡Eres más listo que un caracol dormido!","¡Ups! La zorra se comió mi tarea. ¡Broma!","Pasos pequeños, cerebro grande.","¡Choca cinco! ¿O abajo? ¡Tú eliges!"] },
    fr: { funnyBtn:"😂 Dis quelque chose de drôle", funny:["Tu es une star !","Tope-là, petit héros !","Waouh ! Mon chapeau s'est envolé !","Bing ! Tu as réussi !","Même le renard dit waouh !","Mon cerveau fait la danse du bonheur !","Tu es plus malin qu'un escargot endormi !","Oups ! Le renard a mangé mes devoirs. Je plaisante !","Petits pas, grand cerveau !","Tope-là ! Ou en bas ? Tu choisis !"] },
    de: { funnyBtn:"😂 Sag was Lustiges", funny:["Du bist ein Superstar!","Gib mir fünf, kleiner Held!","Wow! Mein Hut ist weggeflogen!","Peng! Du hast es geschafft!","Sogar der Fuchs sagt wow!","Mein Gehirn tanzt gerade!","Du bist schlauer als eine schlafende Schnecke!","Hoppla! Der Fuchs hat meine Hausaufgaben gegessen. Spaß!","Kleine Schritte, großes Gehirn!","Gib mir fünf! Oder unten fünf? Du wählst!"] }
  };
  for(const K in FUN_I18N) Object.assign(i18n[K], FUN_I18N[K]);

  /* Scratch Studio nav label (English door) */
  const navScratchLabel = {
    en:{navScratch:"🧩 Create"}, ru:{navScratch:"🧩 Создай"}, ar:{navScratch:"🧩 اصنع"},
    es:{navScratch:"🧩 Crea"}, fr:{navScratch:"🧩 Crée"}, de:{navScratch:"🧩 Erfinde"}
  };
  for(const PK in navScratchLabel){ if(i18n[PK]) Object.assign(i18n[PK], navScratchLabel[PK]); }

  window.CR_ENGLISH = {i18n, LEVELS};
})();
