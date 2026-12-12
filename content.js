/* Green Frog Kids - extra levels, tutorials and voice text. Loaded before app.js. */
(function(){
  "use strict";
  const L = (en,ru,ar,es,fr,de) => ({en,ru,ar,es,fr,de});
  const C = (en,ru,ar,es,fr,de,ok) => ({en,ru,ar,es,fr,de,ok});

  /* ---------- extra UI text + onboarding + tutorials ---------- */
  const i18n = {
    en: {
      appName:"Green Frog Kids",
      supportBtn:"☕ Say thanks to the maker",
      supportNote:"Green Frog Kids is free for every child. Made by 🐸 Green Frog. If it helped your family, a small thank-you helps me add more levels. Grown-ups: outside Egypt use Boosty; inside Egypt use InstaPay or Orange Cash.",
      supportPrivacy:"No child data is collected here. Grown-ups choose: Boosty abroad, or a small support from inside Egypt.",
      supportThanks:"Thank you — you make new levels possible! 🐾",
      howTitle:"How it works — 3 easy steps",
      help:"Help", soundOn:"🔊 Sound", soundOff:"🔇 Muted",
      tutorial:"Mini lesson", skip:"Skip", next:"Next →", prev:"← Back", letsGo:"Let's go!",
      welcomeTitle:"Welcome, young coder!",
      certLocked:"🔒 Get 4 or 5 stars in each of the first 6 worlds to unlock.",
      certSub:"Get 4 or 5 stars in every core world to unlock.",
      worldsSub:"12 animal worlds. Each teaches one idea. Play, answer, collect stars.",
      heroLead:"Play mini games, follow picture lessons, hear happy praise when you are right, and build real blocks in Python and JavaScript. No sign-up. Grown-ups stay nearby.",
      level:"Level", world:"World", starGot:"You got a star!",
      praise:["Great job!","You did it!","Awesome!","Brilliant!","Perfect!"],
      ob:[
        {e:"🌍",t:"1. Pick your language",d:"Use the box at the top to choose English, Русский, العربية, Español, Français or Deutsch."},
        {e:"🐾",t:"2. Choose an animal world",d:"Tap any animal card. Every world teaches one big coding idea. Start with Level 1: Sequence."},
        {e:"📖",t:"3. Read the mini lesson",d:"Two short picture steps explain the idea before you play. Press Next to go through them."},
        {e:"🎮",t:"4. Play and answer",d:"Do the mini game, then answer the questions. 4 or 5 right = shiny stars!"},
        {e:"🔊",t:"5. Hear praise and stars",d:"When you are right, the app cheers for you and a star pops up. Use the sound button to mute."},
        {e:"🧪",t:"6. Try the three labs",d:"Play with Blocks, then open Python and JavaScript from the menu. Finish with the Final exam."}
      ],
      labSteps:[
        {e:"🧩",t:"Drag a block",d:"Take a block from the left side and snap it under the 🏁 when-start block."},
        {e:"▶",t:"Press Run",d:"Press the Run button to watch the fox follow your commands on the stage."},
        {e:"🐍",t:"Try another lab",d:"Open Python or JavaScript in the menu and type the same commands yourself."}
      ]
    },
    ru: {
      appName:"Green Frog Kids",
      supportBtn:"☕ Сказать спасибо автору",
      supportNote:"Green Frog Kids бесплатен для всех детей. Сделано 🐸 Green Frog. Если он помог вашей семье, небольшое спасибо поможет мне добавлять новые уровни. Взрослые: вне Египта — Boosty, в Египте — InstaPay или Orange Cash.",
      supportPrivacy:"Данные детей здесь не собираются. Взрослые выбирают: Boosty за границей или небольшая поддержка из Египта.",
      supportThanks:"Спасибо! Благодаря вам будут новые уровни. 🐾",
      howTitle:"Как это работает — 3 простых шага",
      help:"Помощь", soundOn:"🔊 Звук", soundOff:"🔇 Тишина",
      tutorial:"Мини-урок", skip:"Пропустить", next:"Дальше →", prev:"← Назад", letsGo:"Поехали!",
      welcomeTitle:"Привет, юный программист!",
      certLocked:"🔒 Набери 4 или 5 звёзд в первых 6 мирах, чтобы открыть.",
      certSub:"Набери 4 или 5 звёзд в каждом основном мире, чтобы открыть.",
      worldsSub:"12 миров со зверятами. Каждый учит одной идее. Играй, отвечай, собирай звёзды.",
      heroLead:"Играй в мини-игры, читай понятные уроки с картинками, слышишь похвалу за верный ответ и собираешь настоящие блоки на Python и JavaScript. Без регистрации. Взрослые рядом.",
      level:"Уровень", world:"Мир", starGot:"Ты получил звезду!",
      praise:["Отлично!","У тебя получилось!","Супер!","Превосходно!","Идеально!"],
      ob:[
        {e:"🌍",t:"1. Выбери язык",d:"Вверху справа выбери English, Русский, العربية, Español, Français или Deutsch."},
        {e:"🐾",t:"2. Выбери мир зверят",d:"Нажми на любую карточку. Каждый мир учит одной важной идее. Начни с уровня 1: Последовательность."},
        {e:"📖",t:"3. Прочитай мини-урок",d:"Два коротких шага с картинками объясняют идею перед игрой. Нажимай «Дальше»."},
        {e:"🎮",t:"4. Играй и отвечай",d:"Выполни задание, потом ответь на вопросы. 4 или 5 верных = блестящие звёзды!"},
        {e:"🔊",t:"5. Слушай похвалу и звёзды",d:"За верный ответ приложение хвалит тебя и появляется звезда. Кнопка звука выключает голос."},
        {e:"🧪",t:"6. Три лаборатории",d:"Поиграй с блоками, потом открой Python и JavaScript в меню. В конце пройди итоговый экзамен."}
      ],
      labSteps:[
        {e:"🧩",t:"Перетащи блок",d:"Возьми блок слева и присоедини его к блоку 🏁 «при старте»."},
        {e:"▶",t:"Нажми «Запуск»",d:"Нажми кнопку запуска и смотри, как лисёнок выполняет твои команды."},
        {e:"🐍",t:"Открой другую лабораторию",d:"Открой Python или JavaScript в меню и напиши те же команды сам."}
      ]
    },
    ar: {
      appName:"Green Frog Kids",
      supportBtn:"☕ قل شكرًا لصانع اللعبة",
      supportNote:"Green Frog Kids مجاني لكل الأطفال. صُنع بواسطة 🐸 Green Frog. إذا ساعد عائلتك، فإن كلمة شكر صغيرة تساعدني على إضافة مستويات جديدة. للكبار: خارج مصر استخدموا Boosty، وداخل مصر استخدموا إنستاباي أو أورانج كاش.",
      supportPrivacy:"لا نجمع بيانات الأطفال هنا. يختار الكبار: Boosty من خارج مصر، أو دعم بسيط من داخل مصر.",
      supportThanks:"شكرًا لك! أنت تساعد في صنع مستويات جديدة. 🐾",
      howTitle:"كيف يعمل — 3 خطوات سهلة",
      help:"مساعدة", soundOn:"🔊 الصوت", soundOff:"🔇 كتم الصوت",
      tutorial:"درس قصير", skip:"تخطي", next:"التالي →", prev:"← رجوع", letsGo:"هيا نبدأ!",
      welcomeTitle:"أهلاً أيها المبرمج الصغير!",
      certLocked:"🔒 احصل على 4 أو 5 نجوم في العوالم الستة الأولى للفتح.",
      certSub:"احصل على 4 أو 5 نجوم في كل عالم أساسي للفتح.",
      worldsSub:"12 عالماً مع حيوانات لطيفة. كل عالم يعلّم فكرة. العب، أجب، واجمع النجوم.",
      heroLead:"العب ألعاباً صغيرة، اتبع الدروس المصورة، واسمع الثناء عندما تجيب بشكل صحيح، وابنِ أوامر حقيقية بـ Python وJavaScript. بدون تسجيل. شخص كبير قريب.",
      level:"مستوى", world:"عالم", starGot:"حصلت على نجمة!",
      praise:["عمل رائع!","أحسنت!","ممتاز!","رائع جداً!","مثالي!"],
      ob:[
        {e:"🌍",t:"1. اختر لغتك",d:"استخدم القائمة في الأعلى لاختيار English أو Русский أو العربية أو Español أو Français أو Deutsch."},
        {e:"🐾",t:"2. اختر عالم حيوان",d:"اضغط على أي بطاقة حيوان. كل عالم يعلّم فكرة كبيرة. ابدأ بالمستوى 1: التسلسل."},
        {e:"📖",t:"3. اقرأ الدرس القصير",d:"خطوتان مصورتان تشرحان الفكرة قبل اللعب. اضغط «التالي»."},
        {e:"🎮",t:"4. العب وأجب",d:"أنجز اللعبة الصغيرة، ثم أجب عن الأسئلة. 4 أو 5 إجابات صحيحة = نجوم لامعة!"},
        {e:"🔊",t:"5. اسمع الثواء والنجوم",d:"عندما تجيب بشكل صحيح يهتف لك التطبيق وتظهر نجمة. زر الصوت يكتم الصوت."},
        {e:"🧪",t:"6. جرّب المختبرات الثلاثة",d:"العب بالكتل، ثم افتح Python و JavaScript من القائمة. أنهِ بالامتحان النهائي."}
      ],
      labSteps:[
        {e:"🧩",t:"اسحب قطعة",d:"خذ قطعة من اليسار وثبّتها تحت قطعة 🏁 عند البدء."},
        {e:"▶",t:"اضغط تشغيل",d:"اضغط زر التشغيل ليقوم الثعلب بتنفيذ أوامرك على المسرح."},
        {e:"🐍",t:"جرّب مختبراً آخر",d:"افتح Python أو JavaScript من القائمة واكتب الأوامر نفسها بنفسك."}
      ]
    },
    es: {
      appName:"Green Frog Kids",
      supportBtn:"☕ Da las gracias al creador",
      supportNote:"Green Frog Kids es gratis para todos los niños. Hecho por 🐸 Green Frog. Si ayudó a tu familia, un pequeño agradecimiento me ayuda a crear más niveles. Adultos: fuera de Egipto usad Boosty; dentro, InstaPay u Orange Cash.",
      supportPrivacy:"Aquí no se recogen datos de niños. Los adultos eligen: Boosty en el extranjero o un pequeño apoyo desde Egipto.",
      supportThanks:"¡Gracias! Gracias a ti habrá nuevos niveles. 🐾",
      howTitle:"Cómo funciona — 3 pasos fáciles",
      help:"Ayuda", soundOn:"🔊 Sonido", soundOff:"🔇 Silenciado",
      tutorial:"Mini lección", skip:"Saltar", next:"Siguiente →", prev:"← Volver", letsGo:"¡Vamos!",
      welcomeTitle:"¡Bienvenido, pequeño programador!",
      certLocked:"🔒 Consigue 4 o 5 estrellas en los primeros 6 mundos para desbloquear.",
      certSub:"Consigue 4 o 5 estrellas en cada mundo principal para desbloquear.",
      worldsSub:"12 mundos de animales. Cada uno enseña una idea. Juega, responde y gana estrellas.",
      heroLead:"Juega minijuegos, sigue lecciones con dibujos, escucha felicitaciones cuando aciertas y crea bloques reales en Python y JavaScript. Sin registro. Un adulto cerca.",
      level:"Nivel", world:"Mundo", starGot:"¡Ganaste una estrella!",
      praise:["¡Muy bien!","¡Lo lograste!","¡Genial!","¡Excelente!","¡Perfecto!"],
      ob:[
        {e:"🌍",t:"1. Elige tu idioma",d:"Usa la lista de arriba para elegir English, Русский, العربية, Español, Français o Deutsch."},
        {e:"🐾",t:"2. Elige un mundo animal",d:"Toca cualquier tarjeta. Cada mundo enseña una idea grande. Empieza por el Nivel 1: Secuencia."},
        {e:"📖",t:"3. Lee la mini lección",d:"Dos pasos cortos con dibujos explican la idea antes de jugar. Pulsa Siguiente."},
        {e:"🎮",t:"4. Juega y responde",d:"Haz el minijuego y luego responde. 4 o 5 aciertos = estrellas brillantes."},
        {e:"🔊",t:"5. Escucha felicitaciones",d:"Cuando aciertas, la app te felicita y aparece una estrella. El botón de sonido la silencia."},
        {e:"🧪",t:"6. Prueba los tres laboratorios",d:"Juega con los bloques, luego abre Python y JavaScript en el menú. Termina con el examen final."}
      ],
      labSteps:[
        {e:"🧩",t:"Arrastra un bloque",d:"Toma un bloque de la izquierda y encájalo bajo el bloque 🏁 al iniciar."},
        {e:"▶",t:"Pulsa Ejecutar",d:"Pulsa el botón Ejecutar para ver al zorro seguir tus órdenes."},
        {e:"🐍",t:"Prueba otro laboratorio",d:"Abre Python o JavaScript en el menú y escribe tú mismo los mismos comandos."}
      ]
    },
    fr: {
      appName:"Green Frog Kids",
      supportBtn:"☕ Remercier le créateur",
      supportNote:"Green Frog Kids est gratuit pour tous les enfants. Réalisé par 🐸 Green Frog. S'il a aidé votre famille, un petit merci m'aide à ajouter de nouveaux niveaux. Adultes : hors d'Égypte, utilisez Boosty ; en Égypte, InstaPay ou Orange Cash.",
      supportPrivacy:"Aucune donnée d'enfant n'est collectée ici. Les adultes choisissent : Boosty à l'étranger ou un petit soutien depuis l'Égypte.",
      supportThanks:"Merci ! Grâce à vous, de nouveaux niveaux arrivent. 🐾",
      howTitle:"Comment ça marche — 3 étapes faciles",
      help:"Aide", soundOn:"🔊 Son", soundOff:"🔇 Silencieux",
      tutorial:"Mini-leçon", skip:"Passer", next:"Suivant →", prev:"← Retour", letsGo:"C’est parti !",
      welcomeTitle:"Bienvenue, jeune codeur !",
      certLocked:"🔒 Obtiens 4 ou 5 étoiles dans les 6 premiers mondes pour débloquer.",
      certSub:"Obtiens 4 ou 5 étoiles dans chaque monde principal pour débloquer.",
      worldsSub:"12 mondes d’animaux. Chacun enseigne une idée. Joue, réponds, gagne des étoiles.",
      heroLead:"Joue à des mini-jeux, suis des leçons en images, entends des félicitations quand tu as raison et construis de vrais blocs en Python et JavaScript. Sans inscription. Un adulte à proximité.",
      level:"Niveau", world:"Monde", starGot:"Tu as gagné une étoile !",
      praise:["Bravo !","Tu as réussi !","Génial !","Excellent !","Parfait !"],
      ob:[
        {e:"🌍",t:"1. Choisis ta langue",d:"Utilise la liste en haut pour choisir English, Русский, العربية, Español, Français ou Deutsch."},
        {e:"🐾",t:"2. Choisis un monde animal",d:"Touche une carte. Chaque monde enseigne une grande idée. Commence par le Niveau 1 : Séquence."},
        {e:"📖",t:"3. Lis la mini-leçon",d:"Deux courtes étapes en images expliquent l’idée avant de jouer. Appuie sur Suivant."},
        {e:"🎮",t:"4. Joue et réponds",d:"Fais le mini-jeu puis réponds aux questions. 4 ou 5 bonnes réponses = étoiles brillantes."},
        {e:"🔊",t:"5. Entends les félicitations",d:"Quand tu as raison, l’app te félicite et une étoile apparaît. Le bouton son la coupe."},
        {e:"🧪",t:"6. Essaie les trois labos",d:"Joue avec les blocs, puis ouvre Python et JavaScript dans le menu. Termine par l’examen final."}
      ],
      labSteps:[
        {e:"🧩",t:"Glisse un bloc",d:"Prends un bloc à gauche et accroche-le sous le bloc 🏁 au démarrage."},
        {e:"▶",t:"Appuie sur Lancer",d:"Appuie sur Lancer pour voir le renard suivre tes ordres."},
        {e:"🐍",t:"Essaie un autre labo",d:"Ouvre Python ou JavaScript dans le menu et écris les mêmes commandes toi-même."}
      ]
    },
    de: {
      appName:"Green Frog Kids",
      supportBtn:"☕ Dem Ersteller danken",
      supportNote:"Green Frog Kids ist für alle Kinder kostenlos. Gemacht von 🐸 Green Frog. Wenn es deiner Familie geholfen hat, hilft ein kleines Dankeschön mir, neue Level hinzuzufügen. Erwachsene: außerhalb Ägyptens Boosty, in Ägypten InstaPay oder Orange Cash.",
      supportPrivacy:"Hier werden keine Daten von Kindern gespeichert. Erwachsene wählen: Boosty im Ausland oder eine kleine Unterstützung aus Ägypten.",
      supportThanks:"Danke! Dank dir gibt es neue Level. 🐾",
      howTitle:"So funktioniert es — 3 einfache Schritte",
      help:"Hilfe", soundOn:"🔊 Ton", soundOff:"🔇 Stumm",
      tutorial:"Mini-Lektion", skip:"Überspringen", next:"Weiter →", prev:"← Zurück", letsGo:"Los geht’s!",
      welcomeTitle:"Willkommen, junger Programmierer!",
      certLocked:"🔒 Sammle 4 oder 5 Sterne in den ersten 6 Welten, um es freizuschalten.",
      certSub:"Sammle 4 oder 5 Sterne in jeder Hauptwelt, um es freizuschalten.",
      worldsSub:"12 Tierwelten. Jede lehrt eine Idee. Spiele, antworte, sammle Sterne.",
      heroLead:"Spiele Minispiele, folge Bilder-Lektionen, höre Lob bei richtigen Antworten und baue echte Blöcke in Python und JavaScript. Ohne Anmeldung. Erwachsene sind in der Nähe.",
      level:"Level", world:"Welt", starGot:"Du hast einen Stern bekommen!",
      praise:["Super!","Du hast es geschafft!","Toll!","Ausgezeichnet!","Perfekt!"],
      ob:[
        {e:"🌍",t:"1. Sprache wählen",d:"Nutze das Feld oben für English, Русский, العربية, Español, Français oder Deutsch."},
        {e:"🐾",t:"2. Tierwelt wählen",d:"Tippe auf eine Tierkarte. Jede Welt lehrt eine große Idee. Starte mit Level 1: Ablauf."},
        {e:"📖",t:"3. Mini-Lektion lesen",d:"Zwei kurze Bilder-Schritte erklären die Idee vor dem Spielen. Drücke Weiter."},
        {e:"🎮",t:"4. Spielen und antworten",d:"Mach das Minispiel und beantworte die Fragen. 4 oder 5 richtige = glänzende Sterne."},
        {e:"🔊",t:"5. Lob und Sterne hören",d:"Bei richtigen Antworten lobt dich die App und ein Stern erscheint. Der Ton-Knopf schaltet stumm."},
        {e:"🧪",t:"6. Drei Labore ausprobieren",d:"Spiele mit Bausteinen, dann öffne Python und JavaScript im Menü. Zum Schluss mach die Abschlussprüfung."}
      ],
      labSteps:[
        {e:"🧩",t:"Block ziehen",d:"Nimm einen Block links und hänge ihn unter den 🏁-Block beim Start."},
        {e:"▶",t:"Start drücken",d:"Drücke Start und sieh, wie der Fuchs deine Befehle ausführt."},
        {e:"🐍",t:"Anderes Labor probieren",d:"Öffne Python oder JavaScript im Menü und schreibe dieselben Befehle selbst."}
      ]
    }
  };

  /* ---------- tutorials: two guided steps for every world ---------- */
  const tutorials = {
    seq:[
      {e:"📖",t:L("Read from top to bottom","Читай сверху вниз","اقرأ من الأعلى للأسفل","Lee de arriba a abajo","Lis de haut en bas","Von oben nach unten lesen"),
       d:L("A computer follows commands one after another. First step first!","Компьютер выполняет команды по порядку. Сначала первый шаг!","يتبع الحاسوب الأوامر واحداً تلو الآخر. الخطوة الأولى أولاً!","La computadora sigue los comandos uno por uno. ¡Primero el primer paso!","L’ordinateur suit les commandes une par une. D’abord la première étape !","Der Computer führt Befehle nacheinander aus. Zuerst der erste Schritt!")},
      {e:"🍎",t:L("Try the breakfast game","Попробуй игру с завтраком","جرّب لعبة الفطور","Prueba el juego del desayuno","Essaie le jeu du petit-déjeuner","Spiel das Frühstücksspiel"),
       d:L("Tap the steps in the right order. Then answer the questions to earn stars.","Нажми шаги в правильном порядке. Потом ответь на вопросы и получи звёзды.","اضغط الخطوات بالترتيب الصحيح. ثم أجب عن الأسئلة لتحصل على نجوم.","Toca los pasos en orden. Luego responde para ganar estrellas.","Appuie sur les étapes dans l’ordre. Puis réponds pour gagner des étoiles.","Tippe die Schritte in die richtige Reihenfolge. Dann antworte für Sterne.")}
    ],
    loop:[
      {e:"🔁",t:L("Repeat saves time","Повтор экономит время","التكرار يوفر الوقت","Repetir ahorra tiempo","Répéter fait gagner du temps","Wiederholen spart Zeit"),
       d:L("Instead of writing jump three times, say: repeat 3 times, jump.","Вместо трёх прыжков напиши: повтори 3 раза — прыжок.","بدل أن تقفز ثلاث مرات قل: كرر 3 مرات — اقفز.","En vez de escribir saltar tres veces, di: repetir 3 veces, saltar.","Au lieu d’écrire sauter trois fois, dis : répète 3 fois, saute.","Statt dreimal zu schreiben: wiederhole 3-mal, springe.")},
      {e:"🐵",t:L("Pick the right count","Выбери нужное число","اختر العدد الصحيح","Elige el número correcto","Choisis le bon nombre","Wähle die richtige Zahl"),
       d:L("Monkey needs exactly 3 jumps. Choose the loop with 3.","Обезьянке нужно ровно 3 прыжка. Выбери цикл с числом 3.","القرد يحتاج 3 قفزات بالضبط. اختر الحلقة مع العدد 3.","Mono necesita exactamente 3 saltos. Elige el bucle con 3.","Singe a besoin de 3 sauts exactement. Choisis la boucle avec 3.","Affe braucht genau 3 Sprünge. Wähle die Schleife mit 3.")}
    ],
    cond:[
      {e:"❓",t:L("IF means maybe","ЕСЛИ — значит может быть","إذا تعني ربما","SI significa quizás","SI veut dire peut-être","WENN heißt vielleicht"),
       d:L("IF it rains, take an umbrella. ELSE take sunglasses.","ЕСЛИ дождь — возьми зонтик. ИНАЧЕ — очки.","إذا تمطر خذ مظلة. وإلا خذ نظارة شمسية.","SI llueve, paraguas. SI NO, gafas de sol.","S’IL pleut, parapluie. SINON, lunettes.","WENN es regnet, Schirm. SONST Sonnenbrille.")},
      {e:"☂️",t:L("Choose for the weather","Выбери по погоде","اختر حسب الطقس","Elige según el tiempo","Choisis selon la météo","Wähle nach dem Wetter"),
       d:L("Look at the picture and pick the right item.","Посмотри на картинку и выбери нужный предмет.","انظر إلى الصورة واختر الشيء المناسب.","Mira la imagen y elige el objeto correcto.","Regarde l’image et choisis le bon objet.","Sieh dir das Bild an und wähle den richtigen Gegenstand.")}
    ],
    var:[
      {e:"📦",t:L("A box with a name","Коробка с именем","صندوق له اسم","Una caja con nombre","Une boîte avec un nom","Eine Box mit Namen"),
       d:L("A variable holds a value, like apples = 5. The value can change.","Переменная хранит значение, например яблоки = 5. Значение может меняться.","المتغير يحمل قيمة مثل تفاح = 5. ويمكن أن تتغير.","Una variable guarda un valor, por ejemplo manzanas = 5. Puede cambiar.","Une variable garde une valeur, par exemple pommes = 5. Elle peut changer.","Eine Variable speichert einen Wert, zum Beispiel Äpfel = 5. Er kann sich ändern.")},
      {e:"🍎",t:L("Count the apples","Считай яблоки","احسب التفاحات","Cuenta las manzanas","Compte les pommes","Zähle die Äpfel"),
       d:L("Press + until the basket has 5 apples.","Нажимай +, пока в корзине не станет 5 яблок.","اضغط + حتى تصبح السلة 5 تفاحات.","Pulsa + hasta tener 5 manzanas.","Appuie sur + jusqu’à 5 pommes.","Drücke + bis 5 Äpfel im Korb sind.")}
    ],
    evt:[
      {e:"⚡",t:L("Something starts the code","Что-то запускает код","شيء يشغّل الكود","Algo inicia el código","Quelque chose lance le code","Etwas startet den Code"),
       d:L("A click, a key or game start can trigger code. That is an event.","Клик, клавиша или старт игры запускают код. Это событие.","النقر أو المفتاح أو بدء اللعبة يشغّل الكود. هذا حدث.","Un clic, una tecla o el inicio activan código. Eso es un evento.","Un clic, une touche ou le début lance du code. C’est un événement.","Ein Klick, eine Taste oder Spielstart löst Code aus. Das ist ein Ereignis.")},
      {e:"🦜",t:L("Tap to hear Parrot","Нажми и послушай Попугая","اضغط لتسمع الببغاء","Toca para oír al Loro","Appuie pour entendre Perroquet","Tippe, um Papagei zu hören"),
       d:L("Press a button and watch what happens.","Нажми кнопку и посмотри, что получится.","اضغط زراً وانظر ماذا يحدث.","Pulsa un botón y mira qué pasa.","Appuie sur un bouton et regarde ce qui se passe.","Drücke einen Knopf und sieh, was passiert.")}
    ],
    fn:[
      {e:"🧾",t:L("A named recipe","Рецепт с именем","وصفة لها اسم","Una receta con nombre","Une recette avec un nom","Ein Rezept mit Namen"),
       d:L("A function is a set of steps with a name. Write once, use many times.","Функция — набор шагов с именем. Написал один раз — используй много раз.","الدالة مجموعة خطوات لها اسم. تكتبها مرة وتستخدمها كثيراً.","Una función son pasos con nombre. Escríbela una vez y úsala mucho.","Une fonction est un ensemble d’étapes nommé. Écris une fois, utilise souvent.","Eine Funktion sind benannte Schritte. Einmal schreiben, oft nutzen.")},
      {e:"🐢",t:L("Call it twice","Вызови её дважды","استدعها مرتين","Llámala dos veces","Appelle-la deux fois","Rufe sie zweimal auf"),
       d:L("Press Call wave() two times to see the function work.","Нажми «Вызвать wave()» дважды, чтобы увидеть работу функции.","اضغط «استدعاء wave()» مرتين لترى الدالة تعمل.","Pulsa Llamar wave() dos veces para ver la función.","Appuie deux fois sur Appeler wave() pour voir la fonction.","Drücke zweimal wave() aufrufen, um die Funktion zu sehen.")}
    ],
    debug:[
      {e:"🐛",t:L("Bugs happen to everyone","Ошибки бывают у всех","الخطأ يحدث للجميع","Los bugs les pasan a todos","Les bugs arrivent à tout le monde","Jeder macht mal Fehler"),
       d:L("A bug is a small mistake in code. Find it, fix it, try again.","Баг — маленькая ошибка в коде. Нашёл, исправил, попробовал снова.","الخطأ خطأ صغير في الكود. ابحث، أصلح، حاول مرة أخرى.","Un bug es un pequeño error. Encúentralo, corrígelo e inténtalo otra vez.","Un bug est une petite erreur. Trouve-la, corrige-la, réessaie.","Ein Bug ist ein kleiner Fehler. Finden, korrigieren, nochmal probieren.")},
      {e:"🔍",t:L("Spot the wrong line","Найди неверную строку","ابحث عن السطر الخاطئ","Encuentra la línea incorrecta","Trouve la mauvaise ligne","Finde die falsche Zeile"),
       d:L("Read the code carefully and choose the line that is wrong.","Внимательно прочитай код и выбери неправильную строку.","اقرأ الكود بعناية واختر السطر الخاطئ.","Lee el código y elige la línea que está mal.","Lis le code et choisis la ligne qui est fausse.","Lies den Code und wähle die falsche Zeile.")}
    ],
    pattern:[
      {e:"🔵",t:L("What comes next?","Что будет дальше?","ماذا يأتي بعدها؟","¿Qué viene después?","Qu’est-ce qui vient ensuite ?","Was kommt als Nächstes?"),
       d:L("A pattern repeats. Look at the colors and guess the next one.","Шаблон повторяется. Посмотри на цвета и угада следующий.","النمط يتكرر. انظر إلى الألوان وخمّن التالي.","Un patrón se repite. Mira los colores y adivina el siguiente.","Un motif se répète. Regarde les couleurs et devine la suite.","Ein Muster wiederholt sich. Sieh dir die Farben an und rate.")},
      {e:"🧩",t:L("Patterns are everywhere","Шаблоны повсюду","الأنماط في كل مكان","Los patrones están en todas partes","Les motifs sont partout","Muster sind überall"),
       d:L("Days of the week and music beats are patterns too.","Дни недели и музыкальный ритм — тоже шаблоны.","أيام الأسبوع وإيقاع الموسيقى أنماط أيضاً.","Los días y el ritmo de la música también son patrones.","Les jours et le rythme de la musique sont des motifs.","Wochentage und Musikrhythmus sind auch Muster.")}
    ],
    algo:[
      {e:"🗺️",t:L("A plan of steps","План из шагов","خطة من الخطوات","Un plan de pasos","Un plan d’étapes","Ein Plan aus Schritten"),
       d:L("An algorithm is a clear step-by-step plan to reach a goal.","Алгоритм — понятный план шагов для достижения цели.","الخوارزمية خطة واضحة خطوة بخطوة للوصول إلى الهدف.","Un algoritmo es un plan claro de pasos para lograr un objetivo.","Un algorithme est un plan clair en étapes pour atteindre un but.","Ein Algorithmus ist ein klarer Schritt-für-Schritt-Plan.")},
      {e:"🐿️",t:L("Help Squirrel","Помоги бельчонку","ساعد السنجاب","Ayuda a la Ardilla","Aide l’Écureuil","Hilf dem Eichhörnchen"),
       d:L("Put the steps in the right order to get the acorn.","Расставь шаги по порядку, чтобы бельчонок получил жёлудь.","رتّب الخطوات لتحصل السنجاب على الجوزة.","Pon los pasos en orden para obtener la bellota.","Mets les étapes en ordre pour obtenir le gland.","Bringe die Schritte in Ordnung, um die Eichel zu bekommen.")}
    ],
    list:[
      {e:"🧺",t:L("Things in order","Вещи по порядку","أشياء بالترتيب","Cosas en orden","Des choses en ordre","Dinge in Reihenfolge"),
       d:L("A list holds many items. Each has a place: first, next, last.","Список хранит много предметов. У каждого есть место: первый, следующий, последний.","القائمة تحمل أشياء كثيرة. لكل شيء مكان: أول، تالٍ، أخير.","Una lista guarda muchos objetos. Cada uno tiene un lugar: primero, siguiente, último.","Une liste contient beaucoup d’objets. Chacun a une place : premier, suivant, dernier.","Eine Liste enthält viele Dinge. Jedes hat einen Platz: erstes, nächstes, letztes.")},
      {e:"🍒",t:L("Find the place","Найди место","ابحث عن المكان","Encuentra el lugar","Trouve la place","Finde den Platz"),
       d:L("Look at the list and answer which item is first or last.","Посмотри на список и скажи, какой предмет первый или последний.","انظر إلى القائمة وأجب 어떤 شيء أول أو أخير.","Mira la lista y di qué objeto es primero o último.","Regarde la liste et dis quel objet est premier ou dernier.","Sieh dir die Liste an und nenne das erste oder letzte Teil.")}
    ],
    compare:[
      {e:"⚖️",t:L("Bigger, smaller, same","Больше, меньше, равно","أكبر، أصغر، مساوٍ","Mayor, menor, igual","Plus grand, plus petit, égal","Größer, kleiner, gleich"),
       d:L("> means bigger, < means smaller, = means the same.","«>» — больше, «<» — меньше, «=» — равно.","«>» أكبر، «<» أصغر، «=» متساوٍ.","«>» mayor, «<» menor, «=» igual.","«>» plus grand, «<» plus petit, «=» égal.","«>» größer, «<» kleiner, «=» gleich.")},
      {e:"🔢",t:L("Pick the sign","Выбери знак","اختر الإشارة","Elige el signo","Choisis le signe","Wähle das Zeichen"),
       d:L("Compare the two numbers, then choose the right sign.","Сравни два числа и выбери правильный знак.","قارن العددين ثم اختر الإشارة الصحيحة.","Compara los dos números y elige el signo correcto.","Compare les deux nombres et choisis le bon signe.","Vergleiche die beiden Zahlen und wähle das richtige Zeichen.")}
    ],
    final:[
      {e:"🏆",t:L("You know the basics!","Ты знаешь основы!","أنت تعرف الأساسيات!","¡Ya conoces lo básico!","Tu connais les bases !","Du kennst die Grundlagen!"),
       d:L("Mix sequences, loops, conditions, events and functions in the final quest.","Смешай последовательности, циклы, условия, события и функции в финальном квесте.","امزج التسلسل والحلقات والشروط والأحداث والدوال في المهمة الأخيرة.","Mezcla secuencias, bucles, condiciones, eventos y funciones en la misión final.","Mélange séquences, boucles, conditions, événements et fonctions dans la quête finale.","Mische Abläufe, Schleifen, Bedingungen, Ereignisse und Funktionen in der Finalquest.")},
      {e:"✨",t:L("Have fun","Получай удовольствие","استمتع","Diviértete","Amuse-toi","Viel Spaß"),
       d:L("Tap the buttons to make your critter act. Then take the quiz.","Нажимай кнопки, чтобы зверёк действовал. Потом пройди викторину.","اضغط الأزرار ليقوم حيوانك بأفعال. ثم أجب عن الأسئلة.","Toca los botones para que tu animal actúe. Luego haz el cuestionario.","Appuie sur les boutons pour faire agir ton animal. Puis fais le quiz.","Tippe auf die Knöpfe, damit dein Tier handelt. Dann mach das Quiz.")}
    ]
  };

  /* ---------- 6 new levels ---------- */
  const worlds = [
    {
      id:"debug", emoji:"🐸", art:"frog", core:false,
      name:L("Bug Hunt","Поиск ошибок","صيد الأخطاء","Caza de errores","Chasse aux bugs","Fehlerjagd"),
      desc:L("Find the mistake and fix it.","Найди ошибку и исправь её.","ابحث عن الخطأ وأصلحه.","Encuentra el error y corrígelo.","Trouve l’erreur et corrige-la.","Finde den Fehler und korrigiere ihn."),
      idea:L("A bug is a small mistake in code. Good programmers test, find it and fix it.","Баг — маленькая ошибка в коде. Хорошие программисты проверяют, находят и исправляют её.","الخطأ خطأ صغير في الكود. المبرمج الجيد يختبر ويجد ويصلح.","Un bug es un pequeño error en el código. Los buenos programadores lo prueban y corrigen.","Un bug est une petite erreur dans le code. Les bons programmeurs testent et corrigent.","Ein Bug ist ein kleiner Fehler im Code. Gute Programmierer testen und korrigieren ihn."),
      activity:{type:"cond",
        prompt:L("The fox must say «Hello». The code says «Bye». Which line is wrong?","Лиса должна сказать «Привет», а в коде «Пока». Какая строка неверная?","يجب أن يقول الثعلب «مرحباً»، لكن الكود يقول «مع السلامة». أي سطر خاطئ؟","El zorro debe decir «Hola», pero el código dice «Adiós». ¿Qué línea está mal?","Le renard doit dire «Bonjour», mais le code dit «Au revoir». Quelle ligne est fausse ?","Der Fuchs soll «Hallo» sagen, aber im Code steht «Tschüss». Welche Zeile ist falsch?"),
        choices:[
          C("say «Bye»","сказать «Пока»","قل «مع السلامة»","decir «Adiós»","dire «Au revoir»","sagen «Tschüss»",true),
          C("say «Hello»","сказать «Привет»","قل «مرحباً»","decir «Hola»","dire «Bonjour»","sagen «Hallo»",false),
          C("move right","двигать вправо","تحرك يميناً","mover a la derecha","bouger à droite","nach rechts",false)
        ]},
      code:{block:L("say «Bye»  ← bug\nsay «Hello»  ← fix","сказать «Пока» ← ошибка\nсказать «Привет» ← исправление","قل «مع السلامة» ← خطأ\nقل «مرحباً» ← إصلاح","decir «Adiós» ← bug\ndecir «Hola» ← arreglo","dire «Au revoir» ← bug\ndire «Bonjour» ← correction","sagen «Tschüss» ← Bug\nsagen «Hallo» ← Fix"),
            py:"say('Bye')  # bug\nsay('Hello')  # fix",
            js:"say('Bye'); // bug\nsay('Hello'); // fix"},
      quiz:[
         {q:L("To fix a bug you...","Чтобы исправить баг, ты...","لإصلاح الخطأ، عليك...","Para arreglar un bug, tú...","Pour corriger un bug, tu...","Um einen Bug zu fixen, du..."), a:1, opts:L(["🙈 ignore it","🔧 test and change","💥 break more"],["🙈 игнорировать","🔧 проверить и изменить","💥 сломать ещё"],["🙈 تتجاهله","🔧 تختبر وتغيّر","💥 تكسر أكثر"],["🙈 lo ignoras","🔧 pruebas y cambias","💥 rompes más"],["🙈 l'ignores","🔧 testes et changes","💥 casses plus"],["🙈 ignorierst ihn","🔧 testest und änderst","💥 machst mehr kaputt"])},
        
         {q:L("A bug is a...","Баг — это...","الخطأ هو...","Un bug es...","Un bug est...","Ein Bug ist..."), a:0, opts:L(["🐛 mistake in code","⭐ sticker","🧱 new block"],["🐛 ошибка в коде","⭐ наклейка","🧱 новый блок"],["🐛 خطأ في الكود","⭐ ملصق","🧱 كتلة جديدة"],["🐛 error en el código","⭐ pegatina","🧱 bloque nuevo"],["🐛 erreur dans le code","⭐ autocollant","🧱 nouveau bloc"],["🐛 Fehler im Code","⭐ Sticker","🧱 neuer Baustein"])},
        
        {q:L("What is a bug?","Что такое баг?","ما هو الخطأ البرمجي؟","¿Qué es un bug?","Qu’est-ce qu’un bug ?","Was ist ein Bug?"),a:0,opts:L(["🐛 mistake in code","🐰 animal","💻 computer"],["🐛 ошибка в коде","🐰 животное","💻 компьютер"],["🐛 خطأ في الكود","🐰 حيوان","💻 حاسوب"],["🐛 error en el código","🐰 animal","💻 computadora"],["🐛 erreur dans le code","🐰 animal","💻 ordinateur"],["🐛 Fehler im Code","🐰 Tier","💻 Computer"])},
        {q:L("What do you do with a bug?","Что делают с багом?","ماذا تفعل مع الخطأ؟","¿Qué haces con un bug?","Que fais-tu d’un bug ?","Was macht man mit einem Bug?"),a:0,opts:L(["🔧 fix it","🙈 ignore it","💥 break more"],["🔧 исправить","🙈 игнорировать","💥 сломать ещё"],["🔧 أصلحه","🙈 تجاهله","💥 اكسر أكثر"],["🔧 arreglarlo","🙈 ignorarlo","💥 romper más"],["🔧 le corriger","🙈 l’ignorer","💥 casser plus"],["🔧 korrigieren","🙈 ignorieren","💥 mehr kaputt machen"])},
        {q:L("Testing means…","Проверка — это…","الاختبار يعني…","Probar significa…","Tester veut dire…","Testen heißt…"),a:1,opts:L(["🎨 drawing","✅ checking if code works","😴 sleeping"],["🎨 рисование","✅ проверка работы кода","😴 сон"],["🎨 رسم","✅ التأكد من عمل الكود","😴 نوم"],["🎨 dibujar","✅ comprobar el código","😴 dormir"],["🎨 dessiner","✅ vérifier le code","😴 dormir"],["🎨 malen","✅ prüfen, ob Code läuft","😴 schlafen"])},
        {q:L("A bug makes code work…","Из-за бага код работает…","الخطأ يجعل الكود يعمل…","Un bug hace que el código funcione…","Un bug fait fonctionner le code…","Ein Bug lässt Code arbeiten…"),a:2,opts:L(["😄 better","🚀 faster","😵 wrong"],["😄 лучше","🚀 быстрее","😵 неправильно"],["😄 أفضل","🚀 أسرع","😵 خطأ"],["😄 mejor","🚀 más rápido","😵 mal"],["😄 mieux","🚀 plus vite","😵 mal"],["😄 besser","🚀 schneller","😵 falsch"])},
        {q:L("Who fixes bugs?","Кто исправляет ошибки?","من يصلح الأخطاء؟","¿Quién corrige los bugs?","Qui corrige les bugs ?","Wer korrigiert Bugs?"),a:0,opts:L(["👩‍💻 programmer","🐛 the bug","👻 nobody"],["👩‍💻 программист","🐛 сам баг","👻 никто"],["👩‍💻 المبرمج","🐛 الخطأ نفسه","👻 لا أحد"],["👩‍💻 programador","🐛 el bug","👻 nadie"],["👩‍💻 programmeur","🐛 le bug","👻 personne"],["👩‍💻 Programmierer","🐛 der Bug","👻 niemand"])}
      ]
    },
    {
      id:"pattern", emoji:"🦉", art:"owl", core:false,
      name:L("Patterns","Шаблоны","الأنماط","Patrones","Motifs","Muster"),
      desc:L("Spot what comes next.","Угадай, что будет дальше.","اكتشف ما يأتي بعدها.","Adivina qué viene después.","Devine la suite.","Errate, was kommt."),
      idea:L("A pattern repeats in a predictable way. Spotting it helps you guess what comes next.","Шаблон повторяется предсказуемо. Это помогает угадать следующий шаг.","النمط يتكرر بطريقة متوقعة. هذا يساعدك على تخمين التالي.","Un patrón se repite de forma predecible. Así puedes adivinar lo siguiente.","Un motif se répète de façon prévisible. Cela aide à deviner la suite.","Ein Muster wiederholt sich vorhersehbar. So kannst du das Nächste erraten."),
      activity:{type:"cond",
        prompt:L("What comes next? 🔴 🔵 🔴 🔵 🔴 ...","Что дальше? 🔴 🔵 🔴 🔵 🔴 ...","ماذا يأتي؟ 🔴 🔵 🔴 🔵 🔴 ...","¿Qué sigue? 🔴 🔵 🔴 🔵 🔴 ...","Qu’est-ce qui suit ? 🔴 🔵 🔴 🔵 🔴 ...","Was kommt? 🔴 🔵 🔴 🔵 🔴 ..."),
        choices:[C("🔵","🔵","🔵","🔵","🔵","🔵",true),C("🔴","🔴","🔴","🔴","🔴","🔴",false),C("🟢","🟢","🟢","🟢","🟢","🟢",false)]},
      code:{block:L("🔴 🔵 🔴 🔵 ...\nnext = 🔵","🔴 🔵 🔴 🔵 ...\nдальше = 🔵","🔴 🔵 🔴 🔵 ...\nالتالي = 🔵","🔴 🔵 🔴 🔵 ...\nsiguiente = 🔵","🔴 🔵 🔴 🔵 ...\nsuite = 🔵","🔴 🔵 🔴 🔵 ...\nnächstes = 🔵"),py:"row = ['red','blue'] * 2\nprint(row[0])",js:"const row = ['red','blue','red','blue'];\nconsole.log(row[0]);"},
      quiz:[
         {q:L("A pattern...","Шаблон...","النمط...","Un patrón...","Un motif...","Ein Muster..."), a:2, opts:L(["😴 sleeps","👋 disappears","🔁 repeats"],["😴 спит","👋 исчезает","🔁 повторяется"],["😴 ينام","👋 يختفي","🔁 يتكرر"],["😴 duerme","👋 desaparece","🔁 se repite"],["😴 dort","👋 disparaît","🔁 se répète"],["😴 schläft","👋 verschwindet","🔁 wiederholt sich"])},
        
         {q:L("🔴 🔵 🔴 🔵 — what is next?","🔴 🔵 🔴 🔵 — что дальше?","🔴 🔵 🔴 🔵 — ماذا بعد؟","🔴 🔵 🔴 🔵 — ¿qué sigue?","🔴 🔵 🔴 🔵 — et ensuite ?","🔴 🔵 🔴 🔵 — was kommt?"), a:0, opts:L(["🔵","🔴","🟢"],["🔵","🔴","🟢"],["🔵","🔴","🟢"],["🔵","🔴","🟢"],["🔵","🔴","🟢"],["🔵","🔴","🟢"])},
        
        {q:L("A pattern is something that…","Шаблон — это то, что…","النمط هو شيء…","Un patrón es algo que…","Un motif est quelque chose qui…","Ein Muster ist etwas, das…"),a:0,opts:L(["repeats","breaks","sleeps"],["повторяется","ломается","спит"],["يتكرر","ينكسر","ينام"],["se repite","se rompe","duerme"],["se répète","se casse","dort"],["sich wiederholt","kaputt geht","schläft"])},
        {q:L("🔴 🔵 🔴 🔵 — what is next?","🔴 🔵 🔴 🔵 — что дальше?","🔴 🔵 🔴 🔵 — ماذا بعد؟","🔴 🔵 🔴 🔵 — ¿qué sigue?","🔴 🔵 🔴 🔵 — et ensuite ?","🔴 🔵 🔴 🔵 — was kommt?"),a:1,opts:L(["🔴","🔵","🟢"],["🔴","🔵","🟢"],["🔴","🔵","🟢"],["🔴","🔵","🟢"],["🔴","🔵","🟢"],["🔴","🔵","🟢"])},
        {q:L("Patterns help us…","Шаблоны помогают…","الأنماط تساعدنا…","Los patrones nos ayudan a…","Les motifs nous aident à…","Muster helfen uns…"),a:0,opts:L(["predict","forget","hide"],["предвидеть","забывать","прятать"],["التنبؤ","النسيان","الإخفاء"],["predecir","olvidar","esconder"],["prévoir","oublier","cacher"],["vorhersagen","vergessen","verstecken"])},
        {q:L("Days of the week are a…","Дни недели — это…","أيام الأسبوع…","Los días de la semana son un…","Les jours de la semaine sont un…","Wochentage sind ein…"),a:1,opts:L(["bug","pattern","color"],["ошибка","шаблон","цвет"],["خطأ","نمط","لون"],["bug","patrón","color"],["bug","motif","couleur"],["Bug","Muster","Farbe"])},
        {q:L("A beat in music is a…","Ритм в музыке — это…","الإيقاع في الموسيقى…","El ritmo musical es un…","Un rythme musical est un…","Ein Takt ist ein…"),a:2,opts:L(["list","variable","pattern"],["список","переменная","шаблон"],["قائمة","متغير","نمط"],["lista","variable","patrón"],["liste","variable","motif"],["Liste","Variable","Muster"])}
      ]
    },
    {
      id:"algo", emoji:"🐿️", art:"squirrel", core:false,
      name:L("Algorithms","Алгоритмы","الخوارزميات","Algoritmos","Algorithmes","Algorithmen"),
      desc:L("Make a step-by-step plan.","Составь план из шагов.","اصنع خطة خطوة بخطوة.","Haz un plan de pasos.","Fais un plan en étapes.","Mach einen Schritt-für-Schritt-Plan."),
      idea:L("An algorithm is a clear plan of steps to solve a problem or reach a goal.","Алгоритм — это понятный план шагов для решения задачи или достижения цели.","الخوارزمية خطة واضحة لحل مشكلة أو الوصول إلى هدف.","Un algoritmo es un plan claro de pasos para resolver un problema.","Un algorithme est un plan clair d’étapes pour résoudre un problème.","Ein Algorithmus ist ein klarer Plan, um ein Problem zu lösen."),
      activity:{type:"order",
        prompt:L("Help Squirrel reach the acorn. Tap the steps in order:","Помоги бельчонку достать жёлудь. Нажми шаги по порядку:","ساعد السنجاب على الوصول للجوزة. اضغط الخطوات بالترتيب:","Ayuda a la Ardilla a llegar a la bellota. Toca en orden:","Aide l’Écureuil à atteindre le gland. Appuie dans l’ordre :","Hilf dem Eichhörnchen zur Eichel. Tippe in der Reihenfolge:"),
        items:L(["Look for a bridge","Walk to the bridge","Cross the river","Get the acorn"],["Искать мост","Идти к мосту","Перейти реку","Взять жёлудь"],["ابحث عن جسر","امشِ إلى الجسر","اعبر النهر","خذ الجوزة"],["Buscar un puente","Caminar al puente","Cruzar el río","Tomar la bellota"],["Chercher un pont","Marcher vers le pont","Traverser la rivière","Prendre le gland"],["Brücke suchen","Zur Brücke gehen","Fluss überqueren","Eichel nehmen"])},
      code:{block:L("1) look\n2) walk\n3) cross\n4) get","1) искать\n2) идти\n3) перейти\n4) взять","1) ابحث\n2) امشِ\n3) اعبر\n4) خذ","1) buscar\n2) caminar\n3) cruzar\n4) tomar","1) chercher\n2) marcher\n3) traverser\n4) prendre","1) suchen\n2) gehen\n3) überqueren\n4) nehmen"),py:"look()\nwalk()\ncross()\nget_acorn()",js:"look();\nwalk();\ncross();\ngetAcorn();"},
      quiz:[
         {q:L("To make a sandwich, first...","Чтобы сделать бутерброд, сначала...","لصنع ساندويتش، أولاً...","Para hacer un sándwich, primero...","Pour faire un sandwich, d'abord...","Um ein Sandwich zu machen, zuerst..."), a:1, opts:L(["😴 sleep","🍞 take bread","😋 eat it"],["😴 спать","🍞 взять хлеб","😋 съесть"],["😴 نم","🍞 خذ خبزًا","😋 كله"],["😴 dormir","🍞 tomar pan","😋 comérselo"],["😴 dormir","🍞 prendre du pain","😋 le manger"],["😴 schlafen","🍞 Brot nehmen","😋 es essen"])},
        
         {q:L("An algorithm is...","Алгоритм — это...","الخوارزمية هي...","Un algoritmo es...","Un algorithme est...","Ein Algorithmus ist..."), a:0, opts:L(["📋 step-by-step plan","🎵 a song","🎨 a colour"],["📋 план из шагов","🎵 песня","🎨 цвет"],["📋 خطة خطوة بخطوة","🎵 أغنية","🎨 لون"],["📋 plan paso a paso","🎵 una canción","🎨 un color"],["📋 plan étape par étape","🎵 une chanson","🎨 une couleur"],["📋 Schritt-für-Schritt-Plan","🎵 ein Lied","🎨 eine Farbe"])},
        
        {q:L("An algorithm is…","Алгоритм — это…","الخوارزمية هي…","Un algoritmo es…","Un algorithme est…","Ein Algorithmus ist…"),a:0,opts:L(["a step-by-step plan","an animal","a bug"],["план из шагов","животное","ошибка"],["خطة خطوة بخطوة","حيوان","خطأ"],["un plan de pasos","un animal","un bug"],["un plan en étapes","un animal","un bug"],["ein Schrittplan","ein Tier","ein Bug"])},
        {q:L("First step to make tea?","Первый шаг, чтобы заварить чай?","أول خطوة لصنع الشاي؟","¿Primer paso para el té?","Première étape pour le thé ?","Erster Schritt für Tee?"),a:1,opts:L(["Drink tea","Boil water","Add sugar"],["Пить чай","Вскипятить воду","Добавить сахар"],["اشرب الشاي","اغلِ الماء","أضف السكر"],["Beber té","Hervir agua","Añadir azúcar"],["Boire le thé","Faire bouillir l’eau","Ajouter du sucre"],["Tee trinken","Wasser kochen","Zucker zugeben"])},
        {q:L("Why does order matter?","Почему важен порядок?","لماذا الترتيب مهم؟","¿Por qué importa el orden?","Pourquoi l’ordre compte ?","Warum ist die Reihenfolge wichtig?"),a:0,opts:L(["Steps depend on each other","Colors are nice","It is faster to sleep"],["Шаги зависят друг от друга","Цвета красивые","Спать быстрее"],["الخطوات تعتمد على بعضها","الألوان جميلة","النوم أسرع"],["Los pasos dependen entre sí","Los colores son bonitos","Dormir es más rápido"],["Les étapes dépendent entre elles","Les couleurs sont jolies","Dormir est plus rapide"],["Schritte hängen zusammen","Farben sind schön","Schlafen ist schneller"])},
        {q:L("A map is like an…","Карта похожа на…","الخريطة تشبه…","Un mapa es como un…","Une carte ressemble à un…","Eine Karte ist wie ein…"),a:2,opts:L(["animal","error","algorithm"],["животное","ошибка","алгоритм"],["حيوان","خطأ","خوارزمية"],["animal","error","algoritmo"],["animal","erreur","algorithme"],["Tier","Fehler","Algorithmus"])},
        {q:L("If you skip a step, the result can be…","Если пропустить шаг, результат может быть…","إذا تخطيت خطوة، قد تكون النتيجة…","Si saltas un paso, el resultado puede ser…","Si tu sautes une étape, le résultat peut être…","Wenn du einen Schritt überspringst, kann das Ergebnis…"),a:1,opts:L(["perfect","wrong","invisible"],["идеальным","неправильным","невидимым"],["مثالياً","خطأ","غير مرئي"],["perfecto","incorrecto","invisible"],["parfait","faux","invisible"],["perfekt","falsch","unsichtbar"])}
      ]
    },
    {
      id:"list", emoji:"🐳", art:"whale", core:false,
      name:L("Lists","Списки","القوائم","Listas","Listes","Listen"),
      desc:L("Items in a row.","Предметы в ряд.","أشياء في صف.","Objetos en fila.","Objets en ligne.","Dinge in einer Reihe."),
      idea:L("A list keeps many things in order. Each thing has a place: first, next, last.","Список хранит много вещей по порядку. У каждой есть место: первый, следующий, последний.","القائمة تحمل أشياء كثيرة بالترتيب. لكل شيء مكان: أول، تالي، أخير.","Una lista guarda muchas cosas en orden. Cada una tiene un lugar: primero, siguiente, último.","Une liste garde beaucoup de choses en ordre. Chacune a une place : premier, suivant, dernier.","Eine Liste speichert viele Dinge in Reihenfolge. Jedes hat einen Platz: erstes, nächstes, letztes."),
      activity:{type:"cond",
        prompt:L("List: 🍎 🍌 🍒. Which fruit is first?","Список: 🍎 🍌 🍒. Какой фрукт первый?","القائمة: 🍎 🍌 🍒. أي فاكهة أولاً؟","Lista: 🍎 🍌 🍒. ¿Qué fruta es primera?","Liste : 🍎 🍌 🍒. Quel fruit est premier ?","Liste: 🍎 🍌 🍒. Welche Frucht ist erste?"),
        choices:[C("🍎 apple","🍎 яблоко","🍎 تفاحة","🍎 manzana","🍎 pomme","🍎 Apfel",true),C("🍒 cherry","🍒 вишня","🍒 كرز","🍒 cereza","🍒 cerise","🍒 Kirsche",false),C("🍌 banana","🍌 банан","🍌 موز","🍌 plátano","🍌 banane","🍌 Banane",false)]},
      code:{block:L("list = [🍎, 🍌, 🍒]\nfirst = list[0]","список = [🍎, 🍌, 🍒]\nпервый = список[0]","قائمة = [🍎, 🍌, 🍒]\nالأول = القائمة[0]","lista = [🍎, 🍌, 🍒]\nprimero = lista[0]","liste = [🍎, 🍌, 🍒]\npremier = liste[0]","liste = [🍎, 🍌, 🍒]\nerste = liste[0]"),py:"fruits = ['apple','banana','cherry']\nprint(fruits[0])",js:"const fruits = ['apple','banana','cherry'];\nconsole.log(fruits[0]);"},
      quiz:[
         {q:L("First item in [apple, banana] is...","Первый элемент в [яблоко, банан] — ...","أول عنصر في [تفاحة، موزة] هو...","El primer elemento en [manzana, plátano] es...","Le premier élément dans [pomme, banane] est...","Das erste Element in [Apfel, Banane] ist..."), a:2, opts:L(["🍌 banana","❌ nothing","🍎 apple"],["🍌 банан","❌ ничего","🍎 яблоко"],["🍌 موزة","❌ لا شيء","🍎 تفاحة"],["🍌 plátano","❌ nada","🍎 manzana"],["🍌 banane","❌ rien","🍎 pomme"],["🍌 Banane","❌ nichts","🍎 Apfel"])},
        
         {q:L("A list keeps things in...","Список хранит вещи в...","القائمة تحفظ الأشياء بـ...","Una lista guarda las cosas en...","Une liste garde les choses dans...","Eine Liste hält Dinge in..."), a:0, opts:L(["📋 order","🎩 a hat","👝 a pocket"],["📋 порядке","🎩 шляпе","👝 кармане"],["📋 ترتيب","🎩 قبعة","👝 جيب"],["📋 orden","🎩 un sombrero","👝 un bolsillo"],["📋 ordre","🎩 un chapeau","👝 une poche"],["📋 Reihenfolge","🎩 einem Hut","👝 einer Tasche"])},
        
        {q:L("A list holds…","Список хранит…","القائمة تحمل…","Una lista guarda…","Une liste contient…","Eine Liste speichert…"),a:0,opts:L(["many items in order","one number only","nothing"],["много предметов по порядку","только одно число","ничего"],["أشياء كثيرة بالترتيب","رقماً واحداً فقط","لا شيء"],["muchos objetos en orden","solo un número","nada"],["beaucoup d’objets en ordre","un seul nombre","rien"],["viele Dinge in Reihenfolge","nur eine Zahl","nichts"])},
        {q:L("In [🐱 🐶 🐦], first is…","В [🐱 🐶 🐦] первый — …","في [🐱 🐶 🐦] الأول هو…","En [🐱 🐶 🐦], el primero es…","Dans [🐱 🐶 🐦], le premier est…","In [🐱 🐶 🐦] ist der erste…"),a:0,opts:L(["🐱","🐶","🐦"],["🐱","🐶","🐦"],["🐱","🐶","🐦"],["🐱","🐶","🐦"],["🐱","🐶","🐦"],["🐱","🐶","🐦"])},
        {q:L("In [🐱 🐶 🐦], last is…","В [🐱 🐶 🐦] последний — …","في [🐱 🐶 🐦] الأخير هو…","En [🐱 🐶 🐦], el último es…","Dans [🐱 🐶 🐦], le dernier est…","In [🐱 🐶 🐦] ist der letzte…"),a:2,opts:L(["🐱","🐶","🐦"],["🐱","🐶","🐦"],["🐱","🐶","🐦"],["🐱","🐶","🐦"],["🐱","🐶","🐦"],["🐱","🐶","🐦"])},
        {q:L("List items have…","У элементов списка есть…","لعناصر القائمة…","Los objetos de una lista tienen…","Les objets d’une liste ont…","Listenelemente haben…"),a:1,opts:L(["wings","positions","voices"],["крылья","позиции","голоса"],["أجنحة","مواضع","أصوات"],["alas","posiciones","voces"],["ailes","positions","voix"],["Flügel","Positionen","Stimmen"])},
        {q:L("Which one is a list?","Что из этого список?","أي منها قائمة؟","¿Cuál es una lista?","Lequel est une liste ?","Was ist eine Liste?"),a:0,opts:L(["[1, 2, 3]","jump()","if rain"],["[1, 2, 3]","jump()","если дождь"],["[1, 2, 3]","اقفز()","إذا مطر"],["[1, 2, 3]","saltar()","si llueve"],["[1, 2, 3]","sauter()","s’il pleut"],["[1, 2, 3]","springen()","wenn Regen"])}
      ]
    },
    {
      id:"compare", emoji:"🦔", art:"hedgehog", core:false,
      name:L("Compare","Сравнение","المقارنة","Comparar","Comparer","Vergleichen"),
      desc:L("Bigger, smaller or the same?","Больше, меньше или равно؟","أكبر أم أصغر أم متساوٍ؟","¿Mayor, menor o igual?","Plus grand, plus petit ou égal ?","Größer, kleiner oder gleich?"),
      idea:L("Compare numbers with > (bigger), < (smaller) and = (the same).","Сравнивай числа: «>» — больше, «<» — меньше, «=» — равно.","قارن الأعداد: «>» أكبر، «<» أصغر، «=» متساوٍ.","Compara números: > mayor, < menor, = igual.","Compare les nombres : > plus grand, < plus petit, = égal.","Vergleiche Zahlen: > größer, < kleiner, = gleich."),
      activity:{type:"cond",
        prompt:L("Which sign is right? 7 _ 3","Какой знак подходит? 7 _ 3","أي إشارة صحيحة؟ 7 _ 3","¿Qué signo va? 7 _ 3","Quel signe ? 7 _ 3","Welches Zeichen? 7 _ 3"),
        choices:[C("> (bigger)","> (больше)","> (أكبر)","> (mayor)","> (plus grand)","> (größer)",true),C("< (smaller)","< (меньше)","< (أصغر)","< (menor)","< (plus petit)","< (kleiner)",false),C("= (same)","= (равно)","= (متساوٍ)","= (igual)","= (égal)","= (gleich)",false)]},
      code:{block:L("if 7 > 3 → yes","если 7 > 3 → да","إذا 7 > 3 → نعم","si 7 > 3 → sí","si 7 > 3 → oui","wenn 7 > 3 → ja"),py:"if 7 > 3:\n    print('yes')",js:"if (7 > 3) {\n  console.log('yes');\n}"},
      quiz:[
         {q:L("Which sign means equal?","Какой знак означает «равно»?","أي رمز يعني «يساوي»؟","¿Qué signo significa igual?","Quel signe veut dire égal ?","Welches Zeichen heißt gleich?"), a:1, opts:L(["➡️ >","🟰 =","⬅️ <"],["➡️ >","🟰 =","⬅️ <"],["➡️ >","🟰 =","⬅️ <"],["➡️ >","🟰 =","⬅️ <"],["➡️ >","🟰 =","⬅️ <"],["➡️ >","🟰 =","⬅️ <"])},
        
         {q:L("5 > 3 means 5 is...","5 > 3 значит 5 ...","5 > 3 يعني أن 5 ...","5 > 3 significa que 5 es...","5 > 3 veut dire que 5 est...","5 > 3 heißt, 5 ist..."), a:1, opts:L(["🐭 smaller","🐘 bigger","🟰 same"],["🐭 меньше","🐘 больше","🟰 одинаковое"],["🐭 أصغر","🐘 أكبر","🟰 متساوي"],["🐭 más pequeño","🐘 más grande","🟰 igual"],["🐭 plus petit","🐘 plus grand","🟰 égal"],["🐭 kleiner","🐘 größer","🟰 gleich"])},
        
        {q:L("> means…","«>» означает…","«>» تعني…","«>» significa…","«>» veut dire…","«>» bedeutet…"),a:0,opts:L(["bigger than","smaller than","the same as"],["больше","меньше","равно"],["أكبر من","أصغر من","يساوي"],["mayor que","menor que","igual a"],["plus grand que","plus petit que","égal à"],["größer als","kleiner als","gleich"])},
        {q:L("5 _ 9. Pick the sign.","5 _ 9. Выбери знак.","5 _ 9. اختر الإشارة.","5 _ 9. Elige el signo.","5 _ 9. Choisis le signe.","5 _ 9. Wähle das Zeichen."),a:0,opts:L(["<",">","="],["<",">","="],["<",">","="],["<",">","="],["<",">","="],["<",">","="])},
        {q:L("8 _ 8. Pick the sign.","8 _ 8. Выбери знак.","8 _ 8. اختر الإشارة.","8 _ 8. Elige el signo.","8 _ 8. Choisis le signe.","8 _ 8. Wähle das Zeichen."),a:2,opts:L(["=",">","<"],["=",">","<"],["=",">","<"],["=",">","<"],["=",">","<"],["=",">","<"])},
        {q:L("10 is … than 3.","10 … чем 3.","10 … من 3.","10 es … que 3.","10 est … que 3.","10 ist … als 3."),a:1,opts:L(["smaller","bigger","the same"],["меньше","больше","равно"],["أصغر","أكبر","متساوٍ"],["menor","mayor","igual"],["plus petit","plus grand","égal"],["kleiner","größer","gleich"])},
        {q:L("Comparing helps code…","Сравнение помогает коду…","المقارنة تساعد الكود…","Comparar ayuda al código a…","Comparer aide le code à…","Vergleichen hilft Code dabei…"),a:2,opts:L(["sing","sleep","make choices"],["петь","спать","делать выбор"],["يغني","ينام","يتخذ قرارات"],["cantar","dormir","tomar decisiones"],["chanter","dormir","choisir"],["singen","schlafen","Entscheidungen treffen"])}
      ]
    },
    {
      id:"final", emoji:"🦋", art:"butterfly", core:false,
      name:L("Final Quest","Финальный квест","المهمة الأخيرة","Misión final","Quête finale","Finale Quest"),
      desc:L("Use everything you learned.","Используй всё, чему научился.","استخدم كل ما تعلمته.","Usa todo lo que aprendiste.","Utilise tout ce que tu as appris.","Nutze alles, was du gelernt hast."),
      idea:L("You know sequences, loops, conditions, variables, events and functions. Now mix them all!","Ты знаешь последовательности, циклы, условия, переменные, события и функции. Смешай их вместе!","أنت تعرف التسلسل والحلقات والشروط والمتغيرات والأحداث والدوال. امزجها كلها!","Ya conoces secuencias, bucles, condiciones, variables, eventos y funciones. ¡Mézclalos!","Tu connais séquences, boucles, conditions, variables, événements et fonctions. Mélange-les !","Du kennst Abläufe, Schleifen, Bedingungen, Variablen, Ereignisse und Funktionen. Misch sie!"),
      activity:{type:"event",
        prompt:L("Tap a button to make your critter act:","Нажми кнопку, чтобы зверёк действовал:","اضغط زراً ليقوم حيوانك بعمل:","Toca un botón para que tu animal actúe:","Appuie sur un bouton pour faire agir ton animal :","Tippe einen Knopf, damit dein Tier handelt:"),
        buttons:[
          {t:L("Collect star ⭐","Собрать звезду ⭐","اجمع نجمة ⭐","Recoger estrella ⭐","Ramasser une étoile ⭐","Stern sammeln ⭐"),say:L("⭐ +1 star! You got it!","⭐ +1 звезда! У тебя получилось!","⭐ +1 نجمة! حصلت عليها!","⭐ +1 estrella! ¡Lo lograste!","⭐ +1 étoile ! Bravo !","⭐ +1 Stern! Super!")},
          {t:L("Open box 📦","Открыть коробку 📦","افتح الصندوق 📦","Abrir caja 📦","Ouvrir la boîte 📦","Kiste öffnen 📦"),say:L("📦 You found a crown! 👑","📦 Ты нашёл корону! 👑","📦 وجدت تاجاً! 👑","📦 ¡Encontraste una corona! 👑","📦 Tu as trouvé une couronne ! 👑","📦 Du hast eine Krone gefunden! 👑")},
          {t:L("Wave hello 👋","Помахать 👋","لوّح 👋","Saludar 👋","Saluer 👋","Winken 👋"),say:L("👋 Hello, friend!","👋 Привет, друг!","👋 مرحباً يا صديق!","👋 ¡Hola, amigo!","👋 Bonjour, ami !","👋 Hallo, Freund!")}
        ]},
      code:{block:L("when start\n  collect star\n  repeat 2: wave","при старте\n  собрать звезду\n  повтори 2: помахать","عند البدء\n  اجمع نجمة\n  كرر 2: لوّح","al iniciar\n  recoger estrella\n  repetir 2: saludar","au début\n  ramasser étoile\n  répéter 2 : saluer","beim Start\n  Stern sammeln\n  2-mal winken"),py:"def on_start():\n    collect_star()\n    for i in range(2):\n        wave()",js:"function onStart(){\n  collectStar();\n  for(let i=0;i<2;i++) wave();\n}"},
      quiz:[
         {q:L("You finished! How do you feel?","Ты закончил! Как ты себя чувствуешь?","أنهيت! كيف تشعر؟","¡Terminaste! ¿Cómo te sientes?","Tu as fini ! Comment te sens-tu ?","Du bist fertig! Wie fühlst du dich?"), a:0, opts:L(["😄 proud","😴 sleepy","😵 lost"],["😄 гордый","😴 сонный","😵 растерянный"],["😄 فخور","😴 نعسان","😵 تائه"],["😄 orgulloso","😴 dormido","😵 perdido"],["😄 fier","😴 endormi","😵 perdu"],["😄 stolz","😴 müde","😵 verwirrt"])},
        
         {q:L("The final quest mixes...","Финальный квест смешивает...","المهمة الأخيرة تخلط...","La misión final mezcla...","La quête finale mélange...","Die finale Quest mischt..."), a:0, opts:L(["🌟 all ideas","🎨 only colours","🎵 only music"],["🌟 все идеи","🎨 только цвета","🎵 только музыку"],["🌟 كل الأفكار","🎨 الألوان فقط","🎵 الموسيقى فقط"],["🌟 todas las ideas","🎨 solo colores","🎵 solo música"],["🌟 toutes les idées","🎨 seulement les couleurs","🎵 seulement la musique"],["🌟 alle Ideen","🎨 nur Farben","🎵 nur Musik"])},
        
        {q:L("Which block repeats actions?","Какой блок повторяет действия?","أي قطعة تكرر الأفعال؟","¿Qué bloque repite acciones?","Quel bloc répète des actions ?","Welcher Block wiederholt?"),a:0,opts:L(["repeat","say","move"],["повторить","сказать","двигать"],["كرر","قل","تحرك"],["repetir","decir","mover"],["répéter","dire","bouger"],["wiederhole","sage","bewege"])},
        {q:L("if / else is a…","if / else — это…","if / else هو…","if / else es un…","if / else est un…","if / else ist eine…"),a:1,opts:L(["list","condition","color"],["список","условие","цвет"],["قائمة","شرط","لون"],["lista","condición","color"],["liste","condition","couleur"],["Liste","Bedingung","Farbe"])},
        {q:L("apples = 5 is a…","apples = 5 — это…","apples = 5 هو…","apples = 5 es una…","apples = 5 est une…","apples = 5 ist eine…"),a:0,opts:L(["variable","bug","loop"],["переменная","ошибка","цикл"],["متغير","خطأ","حلقة"],["variable","bug","bucle"],["variable","bug","boucle"],["Variable","Bug","Schleife"])},
        {q:L("A click is an…","Клик — это…","النقر هو…","Un clic es un…","Un clic est un…","Ein Klick ist ein…"),a:2,opts:L(["error","animal","event"],["ошибка","животное","событие"],["خطأ","حيوان","حدث"],["error","animal","evento"],["erreur","animal","événement"],["Fehler","Tier","Ereignis"])},
        {q:L("You finished! What now?","Ты закончил! Что дальше?","أنهيت! ماذا الآن؟","¡Terminaste! ¿Y ahora?","Tu as fini ! Et maintenant ?","Geschafft! Und jetzt?"),a:1,opts:L(["Stop forever","Keep building and have fun","Delete everything"],["Завершить всё","Продолжай строить и веселиться","Удалить всё"],["توقف للأبد","استمر في البناء واستمتع","احذف كل شيء"],["Parar para siempre","Seguir creando y divirtiéndose","Borrar todo"],["Arrêter à jamais","Continuer à créer et t’amuser","Tout supprimer"],["Für immer aufhören","Weiterbauen und Spaß haben","Alles löschen"])}
      ]
    }
  ];

  /* ---------- "write it myself" practice panel text ---------- */
  const practice = {
    en: {
      tag:"Ages 6–11 · 12 worlds · 6 languages · Free",
      navLearn:"Learn", learnTitle:"Learn coding — simple explanations",
      learnSub:"Short pages like a tiny textbook. Read, copy, then try it in a world.",
      writeTitle:"Write it myself",
      writeSub:"Read the lesson and examples. Now reach the ⭐: type commands and press Run. Try alone first!",
      writePlaceholder:"move right\nmove right",
      runMine:"▶ Run my code", hint:"💡 Show hint", clearMine:"🧹 Clear", showAnswer:"✅ Show answer",
      mineTip:"Words: move, say, repeat, score · right / left / up / down",
      mineGoal:"Goal: bring the fox to the ⭐",
      mineLog:"Your critter is waiting…", mineEmpty:"Type a command first.",
      mineError:"I don’t know this line yet: ",
      mineDone:"Great! Your critter followed {n} commands.",
      mineWin:"You reached the star! {n} commands. Well done!",
      mineRetry:"Not at the star yet. Look where it is and try again.",
      mineHint:"Hint — one way to do it:", answerIs:"One easy answer:",
      stageSay:"💬", stageMove:"➡", stageScore:"📦 score =",
      navBlocks:"Blocks", navPython:"Python", navJS:"JavaScript",
      blocksTitle:"Scratch-style Blocks", blocksSub:"Drag blocks, press Run, and watch the fox reach the star.",
      pythonTitle:"Python Lab", pythonSub:"Type Python commands, press Run, and see what happens.",
      jsTitle:"JavaScript Lab", jsSub:"Type JavaScript commands, press Run, and see what happens.",
      blocksCat:"Critters", runCode:"▶ Run code", result:"Result",
      codeHintPy:"say('Hello')\nmove('right')\nfor i in range(3):\n    move('right')",
      codeHintJs:"say('Hello');\nmove('right');\nfor (let i = 0; i < 3; i++) {\n  move('right');\n}",
      codeDone:"Finished! {n} commands ran.", codeError:"I don’t know this line: ",
      freePlay:"🌟 Free Play", freeMissions:"🎯 Missions", freeSub:"Write your own code. No goal, no wrong answers — just run it!",
      skippedLine:"(I skipped {x} line(s) I didn’t know and ran the rest.)",
      examTitle:"Final exam", examSub:"12 short questions. See what you learned and get your certificate.",
      startExam:"▶ Start exam", examAgain:"↺ Exam again", examScore:"Score: {a}/{b}",
      examPass:"Excellent! You passed the exam.", examTry:"Good try! Look at the answers and try again.",
      examByWorld:"What you know:", examGoCert:"Open certificate"
    },
    ru: {
      tag:"6–11 лет · 12 миров · 6 языков · Бесплатно",
      navLearn:"Уроки", learnTitle:"Учимся программировать — просто",
      learnSub:"Короткие страницы как мини-учебник. Читай, пробуй и переходи в мир.",
      writeTitle:"Напиши сам",
      writeSub:"Прочитай урок и примеры. Теперь дойди до ⭐: напиши команды и нажми «Запуск». Сначала попробуй сам!",
      writePlaceholder:"двигай направо\nдвигай направо",
      runMine:"▶ Запустить мой код", hint:"💡 Показать подсказку", clearMine:"🧹 Очистить", showAnswer:"✅ Показать ответ",
      mineTip:"Слова: двигай, скажи, повтори, счёт · направо / налево / вверх / вниз",
      mineGoal:"Цель: приведи лисёнка к ⭐",
      mineLog:"Твой зверёк ждёт…", mineEmpty:"Сначала напиши команду.",
      mineError:"Я пока не знаю эту строку: ",
      mineDone:"Отлично! Зверёк выполнил команд: {n}.",
      mineWin:"Ты дошёл до звезды! Команд: {n}. Молодец!",
      mineRetry:"Пока не у звезды. Посмотри, где она, и попробуй снова.",
      mineHint:"Подсказка — один из способов:", answerIs:"Один простой ответ:",
      stageSay:"💬", stageMove:"➡", stageScore:"📦 счёт =",
      navBlocks:"Блоки", navPython:"Python", navJS:"JavaScript",
      blocksTitle:"Блоки как в Scratch", blocksSub:"Перетаскивай блоки, жми «Запуск» и смотри, как лисёнок идёт к звезде.",
      pythonTitle:"Python-лаборатория", pythonSub:"Пиши команды Python, жми «Запуск» и смотри, что получилось.",
      jsTitle:"JavaScript-лаборатория", jsSub:"Пиши команды JavaScript, жми «Запуск» и смотри, что получилось.",
      blocksCat:"Зверята", runCode:"▶ Запустить код", result:"Результат",
      codeHintPy:"say('Привет')\nmove('right')\nfor i in range(3):\n    move('right')",
      codeHintJs:"say('Привет');\nmove('right');\nfor (let i = 0; i < 3; i++) {\n  move('right');\n}",
      codeDone:"Готово! Выполнено команд: {n}.", codeError:"Я не знаю эту строку: ",
      freePlay:"🌟 Свободная игра", freeMissions:"🎯 Задания", freeSub:"Придумай свой код. Без цели и без «неправильно» — просто запусти!",
      skippedLine:"(Я пропустил {x} незнакомых строк и выполнил остальное.)",
      examTitle:"Итоговый экзамен", examSub:"12 коротких вопросов. Узнай, что ты выучил, и получи сертификат.",
      startExam:"▶ Начать экзамен", examAgain:"↺ Ещё раз", examScore:"Результат: {a}/{b}",
      examPass:"Отлично! Ты сдал экзамен.", examTry:"Хорошая попытка! Посмотри ответы и попробуй снова.",
      examByWorld:"Что ты знаешь:", examGoCert:"Открыть сертификат"
    },
    ar: {
      tag:"أعمار 6–11 · 12 عالماً · 6 لغات · مجاني",
      navLearn:"تعلّم", learnTitle:"تعلّم البرمجة — شرح بسيط",
      learnSub:"صفحات قصيرة مثل كتاب صغير. اقرأ وجرّب ثم انتقل إلى عالم.",
      writeTitle:"اكتبها بنفسي",
      writeSub:"اقرأ الدرس والأمثلة. الآن اصل إلى ⭐: اكتب أوامرك واضغط تشغيل. حاول بمفردك أولاً!",
      writePlaceholder:"تحرك يميناً\nتحرك يميناً",
      runMine:"▶ شغّل كودي", hint:"💡 أظهر تلميحاً", clearMine:"🧹 مسح", showAnswer:"✅ أظهر الإجابة",
      mineTip:"الكلمات: تحرك، قل، كرر، النقاط · يميناً / يساراً / أعلى / أسفل",
      mineGoal:"الهدف: أوصل الثعلب إلى ⭐",
      mineLog:"حيوانك ينتظر…", mineEmpty:"اكتب أمراً أولاً.",
      mineError:"لا أعرف هذا السطر بعد: ",
      mineDone:"رائع! حيوانك نفّذ {n} أوامر.",
      mineWin:"وصلت إلى النجمة! أوامر: {n}. أحسنت!",
      mineRetry:"لم تصل إلى النجمة بعد. انظر إلى مكانها وحاول مرة أخرى.",
      mineHint:"تلميح — إحدى الطرق:", answerIs:"إجابة سهلة واحدة:",
      stageSay:"💬", stageMove:"➡", stageScore:"📦 النقاط =",
      navBlocks:"الكتل", navPython:"Python", navJS:"JavaScript",
      blocksTitle:"كتل مثل Scratch", blocksSub:"اسحب الكتل واضغط تشغيل وشاهد الثعلب يصل إلى النجمة.",
      pythonTitle:"مختبر Python", pythonSub:"اكتب أوامر Python واضغط تشغيل وشاهد ما يحدث.",
      jsTitle:"مختبر JavaScript", jsSub:"اكتب أوامر JavaScript واضغط تشغيل وشاهد ما يحدث.",
      blocksCat:"الحيوانات", runCode:"▶ شغّل الكود", result:"النتيجة",
      codeHintPy:"say('مرحباً')\nmove('right')\nfor i in range(3):\n    move('right')",
      codeHintJs:"say('مرحباً');\nmove('right');\nfor (let i = 0; i < 3; i++) {\n  move('right');\n}",
      codeDone:"انتهى! تم تنفيذ {n} أوامر.", codeError:"لا أعرف هذا السطر: ",
      freePlay:"🌟 لعب حر", freeMissions:"🎯 المهام", freeSub:"اكتب كودك الخاص. بلا هدف وبلا إجابات خاطئة — فقط شغّله!",
      skippedLine:"(تجاهلت {x} سطراً لم أفهمه ونفّذت الباقي.)",
      examTitle:"الامتحان النهائي", examSub:"12 سؤالاً قصيراً. اعرف ما تعلّمته واحصل على الشهادة.",
      startExam:"▶ ابدأ الامتحان", examAgain:"↺ مرة أخرى", examScore:"النتيجة: {a}/{b}",
      examPass:"ممتاز! نجحت في الامتحان.", examTry:"محاولة جيدة! انظر إلى الإجابات وحاول مرة أخرى.",
      examByWorld:"ما تعرفه:", examGoCert:"افتح الشهادة"
    },
    es: {
      tag:"6–11 años · 12 mundos · 6 idiomas · Gratis",
      navLearn:"Aprender", learnTitle:"Aprende a programar — explicaciones simples",
      learnSub:"Páginas cortas como un mini libro. Lee, prueba y ve a un mundo.",
      writeTitle:"Escríbelo tú",
      writeSub:"Lee la lección y los ejemplos. Ahora llega a la ⭐: escribe comandos y pulsa Ejecutar. ¡Inténtalo solo primero!",
      writePlaceholder:"mueve derecha\nmueve derecha",
      runMine:"▶ Ejecutar mi código", hint:"💡 Mostrar pista", clearMine:"🧹 Borrar", showAnswer:"✅ Mostrar respuesta",
      mineTip:"Palabras: mueve, di, repite, puntos · derecha / izquierda / arriba / abajo",
      mineGoal:"Meta: lleva el zorro a la ⭐",
      mineLog:"Tu animal te espera…", mineEmpty:"Escribe un comando primero.",
      mineError:"Todavía no conozco esta línea: ",
      mineDone:"¡Genial! Tu animal siguió {n} comandos.",
      mineWin:"¡Llegaste a la estrella! {n} comandos. ¡Muy bien!",
      mineRetry:"Aún no llegas a la estrella. Mira dónde está e inténtalo otra vez.",
      mineHint:"Pista — una forma es:", answerIs:"Una respuesta fácil:",
      stageSay:"💬", stageMove:"➡", stageScore:"📦 puntos =",
      navBlocks:"Bloques", navPython:"Python", navJS:"JavaScript",
      blocksTitle:"Bloques tipo Scratch", blocksSub:"Arrastra bloques, pulsa Ejecutar y mira cómo el zorro llega a la estrella.",
      pythonTitle:"Laboratorio de Python", pythonSub:"Escribe comandos Python, pulsa Ejecutar y mira qué pasa.",
      jsTitle:"Laboratorio de JavaScript", jsSub:"Escribe comandos JavaScript, pulsa Ejecutar y mira qué pasa.",
      blocksCat:"Animales", runCode:"▶ Ejecutar código", result:"Resultado",
      codeHintPy:"say('Hola')\nmove('right')\nfor i in range(3):\n    move('right')",
      codeHintJs:"say('Hola');\nmove('right');\nfor (let i = 0; i < 3; i++) {\n  move('right');\n}",
      codeDone:"¡Listo! Se ejecutaron {n} comandos.", codeError:"No conozco esta línea: ",
      freePlay:"🌟 Juego libre", freeMissions:"🎯 Misiones", freeSub:"¡Escribe tu propio código. Sin meta y sin respuestas malas — solo ejecútalo!",
      skippedLine:"(Omití {x} líneas que no conocía y ejecuté el resto.)",
      examTitle:"Examen final", examSub:"12 preguntas cortas. Mira lo que aprendiste y obtén tu certificado.",
      startExam:"▶ Empezar examen", examAgain:"↺ Otra vez", examScore:"Puntuación: {a}/{b}",
      examPass:"¡Excelente! Pasaste el examen.", examTry:"¡Buen intento! Mira las respuestas e inténtalo otra vez.",
      examByWorld:"Lo que sabes:", examGoCert:"Abrir certificado"
    },
    fr: {
      tag:"6–11 ans · 12 mondes · 6 langues · Gratuit",
      navLearn:"Apprendre", learnTitle:"Apprendre à coder — explications simples",
      learnSub:"De courtes pages comme un mini livre. Lis, essaie, puis va dans un monde.",
      writeTitle:"Écris-le toi-même",
      writeSub:"Lis la leçon et les exemples. Maintenant va jusqu’à l’⭐ : écris des commandes et appuie sur Lancer. Essaie seul d’abord !",
      writePlaceholder:"bouge droite\nbouge droite",
      runMine:"▶ Lancer mon code", hint:"💡 Voir un indice", clearMine:"🧹 Effacer", showAnswer:"✅ Voir la réponse",
      mineTip:"Mots : bouge, dis, répète, points · droite / gauche / haut / bas",
      mineGoal:"Objectif : amène le renard à l’⭐",
      mineLog:"Ton animal attend…", mineEmpty:"Écris d’abord une commande.",
      mineError:"Je ne connais pas encore cette ligne : ",
      mineDone:"Bravo ! Ton animal a suivi {n} commandes.",
      mineWin:"Tu as atteint l’étoile ! {n} commandes. Bravo !",
      mineRetry:"Pas encore à l’étoile. Regarde où elle est et réessaie.",
      mineHint:"Indice — une façon de faire :", answerIs:"Une réponse simple :",
      stageSay:"💬", stageMove:"➡", stageScore:"📦 points =",
      navBlocks:"Blocs", navPython:"Python", navJS:"JavaScript",
      blocksTitle:"Blocs façon Scratch", blocksSub:"Glisse les blocs, appuie sur Lancer et regarde le renard atteindre l’étoile.",
      pythonTitle:"Labo Python", pythonSub:"Écris des commandes Python, appuie sur Lancer et vois ce qui se passe.",
      jsTitle:"Labo JavaScript", jsSub:"Écris des commandes JavaScript, appuie sur Lancer et vois ce qui se passe.",
      blocksCat:"Animaux", runCode:"▶ Lancer le code", result:"Résultat",
      codeHintPy:"say('Bonjour')\nmove('right')\nfor i in range(3):\n    move('right')",
      codeHintJs:"say('Bonjour');\nmove('right');\nfor (let i = 0; i < 3; i++) {\n  move('right');\n}",
      codeDone:"Terminé ! {n} commandes exécutées.", codeError:"Je ne connais pas cette ligne : ",
      freePlay:"🌟 Jeu libre", freeMissions:"🎯 Missions", freeSub:"Écris ton propre code. Sans objectif ni mauvaises réponses — lance-le !",
      skippedLine:"(J’ai ignoré {x} ligne(s) inconnue(s) et exécuté le reste.)",
      examTitle:"Examen final", examSub:"12 questions courtes. Découvre ce que tu as appris et obtiens ton certificat.",
      startExam:"▶ Commencer l’examen", examAgain:"↺ Encore", examScore:"Score : {a}/{b}",
      examPass:"Excellent ! Tu as réussi l’examen.", examTry:"Bien essayé ! Regarde les réponses et réessaie.",
      examByWorld:"Ce que tu sais :", examGoCert:"Ouvrir le certificat"
    },
    de: {
      tag:"6–11 Jahre · 12 Welten · 6 Sprachen · Kostenlos",
      navLearn:"Lernen", learnTitle:"Programmieren lernen — einfach erklärt",
      learnSub:"Kurze Seiten wie ein Mini-Lehrbuch. Lesen, ausprobieren, dann in eine Welt gehen.",
      writeTitle:"Selbst schreiben",
      writeSub:"Lies die Lektion und die Beispiele. Jetzt erreiche den ⭐: schreibe Befehle und drücke Start. Versuch es zuerst allein!",
      writePlaceholder:"gehe rechts\ngehe rechts",
      runMine:"▶ Meinen Code starten", hint:"💡 Tipp zeigen", clearMine:"🧹 Löschen", showAnswer:"✅ Antwort zeigen",
      mineTip:"Wörter: gehe, sage, wiederhole, punkte · rechts / links / hoch / runter",
      mineGoal:"Ziel: Bring den Fuchs zum ⭐",
      mineLog:"Dein Tier wartet…", mineEmpty:"Schreibe zuerst einen Befehl.",
      mineError:"Diese Zeile kenne ich noch nicht: ",
      mineDone:"Super! Dein Tier hat {n} Befehle ausgeführt.",
      mineWin:"Du hast den Stern erreicht! {n} Befehle. Super!",
      mineRetry:"Noch nicht am Stern. Schau, wo er ist, und versuch es nochmal.",
      mineHint:"Tipp — eine Möglichkeit ist:", answerIs:"Eine einfache Antwort:",
      stageSay:"💬", stageMove:"➡", stageScore:"📦 punkte =",
      navBlocks:"Bausteine", navPython:"Python", navJS:"JavaScript",
      blocksTitle:"Bausteine wie Scratch", blocksSub:"Ziehe Bausteine, drücke Start und sieh, wie der Fuchs den Stern erreicht.",
      pythonTitle:"Python-Labor", pythonSub:"Schreibe Python-Befehle, drücke Start und sieh, was passiert.",
      jsTitle:"JavaScript-Labor", jsSub:"Schreibe JavaScript-Befehle, drücke Start und sieh, was passiert.",
      blocksCat:"Tiere", runCode:"▶ Code starten", result:"Ergebnis",
      codeHintPy:"say('Hallo')\nmove('right')\nfor i in range(3):\n    move('right')",
      codeHintJs:"say('Hallo');\nmove('right');\nfor (let i = 0; i < 3; i++) {\n  move('right');\n}",
      codeDone:"Fertig! {n} Befehle ausgeführt.", codeError:"Diese Zeile kenne ich nicht: ",
      freePlay:"🌟 Freies Spielen", freeMissions:"🎯 Aufgaben", freeSub:"Schreib deinen eigenen Code. Kein Ziel, keine falschen Antworten — einfach laufen lassen!",
      skippedLine:"(Ich habe {x} unbekannte Zeile(n) übersprungen und den Rest ausgeführt.)",
      examTitle:"Abschlussprüfung", examSub:"12 kurze Fragen. Sieh, was du gelernt hast, und hole dein Zertifikat.",
      startExam:"▶ Prüfung starten", examAgain:"↺ Nochmal", examScore:"Punkte: {a}/{b}",
      examPass:"Super! Du hast die Prüfung bestanden.", examTry:"Guter Versuch! Sieh dir die Antworten an und versuch es nochmal.",
      examByWorld:"Was du weißt:", examGoCert:"Zertifikat öffnen"
    }
  };

  /* translated friendly action names used by the write editor */
  const mineActions = {
    en:{wake_up:"🌅 wake up",wash_face:"🧼 wash face",eat:"🍎 eat",jump:"🐰 jump!",wave:"👋 wave + 😊 smile",collect_star:"⭐ +1 star!",get_acorn:"🌰 acorn!",on_click:"⚡ click!",dance:"💃 dance!",smile:"😊 smile",wave_hand:"👋 wave hand",look:"👀 look",walk:"🚶 walk",cross:"🌉 cross",say_hello:"💬 Hello!",stop:"🛑 stop"},
    ru:{wake_up:"🌅 проснуться",wash_face:"🧼 умыться",eat:"🍎 поесть",jump:"🐰 прыжок!",wave:"👋 помахать + 😊 улыбка",collect_star:"⭐ +1 звезда!",get_acorn:"🌰 жёлудь!",on_click:"⚡ клик!",dance:"💃 танцевать!",smile:"😊 улыбка",wave_hand:"👋 махать рукой",look:"👀 смотреть",walk:"🚶 идти",cross:"🌉 перейти",say_hello:"💬 Привет!",stop:"🛑 стоп"},
    ar:{wake_up:"🌅 استيقظ",wash_face:"🧼 اغسل الوجه",eat:"🍎 كل",jump:"🐰 اقفز!",wave:"👋 لوّح + 😊 ابتسم",collect_star:"⭐ +1 نجمة!",get_acorn:"🌰 جوزة!",on_click:"⚡ نقرة!",dance:"💃 ارقص!",smile:"😊 ابتسم",wave_hand:"👋 لوّح باليد",look:"👀 انظر",walk:"🚶 امشِ",cross:"🌉 اعبر",say_hello:"💬 مرحباً!",stop:"🛑 توقف"},
    es:{wake_up:"🌅 despertar",wash_face:"🧼 lavarse",eat:"🍎 comer",jump:"🐰 ¡saltar!",wave:"👋 saludar + 😊 sonreír",collect_star:"⭐ +1 estrella!",get_acorn:"🌰 bellota!",on_click:"⚡ ¡clic!",dance:"💃 bailar!",smile:"😊 sonreír",wave_hand:"👋 saludar con la mano",look:"👀 mirar",walk:"🚶 caminar",cross:"🌉 cruzar",say_hello:"💬 ¡Hola!",stop:"🛑 alto"},
    fr:{wake_up:"🌅 se réveiller",wash_face:"🧼 se laver",eat:"🍎 manger",jump:"🐰 sauter !",wave:"👋 saluer + 😊 sourire",collect_star:"⭐ +1 étoile !",get_acorn:"🌰 gland !",on_click:"⚡ clic !",dance:"💃 danser !",smile:"😊 sourire",wave_hand:"👋 saluer de la main",look:"👀 regarder",walk:"🚶 marcher",cross:"🌉 traverser",say_hello:"💬 Bonjour !",stop:"🛑 stop"},
    de:{wake_up:"🌅 aufwachen",wash_face:"🧼 waschen",eat:"🍎 essen",jump:"🐰 springen!",wave:"👋 winken + 😊 lächeln",collect_star:"⭐ +1 Stern!",get_acorn:"🌰 Eichel!",on_click:"⚡ Klick!",dance:"💃 tanzen!",smile:"😊 lächeln",wave_hand:"👋 mit der Hand winken",look:"👀 schauen",walk:"🚶 gehen",cross:"🌉 überqueren",say_hello:"💬 Hallo!",stop:"🛑 stopp"}
  };

  /* W3Schools-style mini reference pages */
  const reference = [
    {id:"seq", emoji:"📖", world:"seq",
     title:L("Sequence — steps in order","Последовательность — шаги по порядку","التسلسل — خطوات بالترتيب","Secuencia — pasos en orden","Séquence — étapes dans l’ordre","Ablauf — Schritte der Reihe nach"),
     what:L("A computer follows commands one after another, from top to bottom. Change the order and the result changes.","Компьютер выполняет команды одну за другой, сверху вниз. Поменяешь порядок — изменится результат.","ينفّذ الحاسوب الأوامر واحداً تلو الآخر، من الأعلى للأسفل. تغيير الترتيب يغيّر النتيجة.","La computadora sigue comandos uno por uno, de arriba a abajo. Cambiar el orden cambia el resultado.","L’ordinateur suit les commandes une par une, de haut en bas. Changer l’ordre change le résultat.","Der Computer führt Befehle nacheinander aus, von oben nach unten. Andere Reihenfolge = anderes Ergebnis."),
     py:"wake_up()\nwash_face()\neat()", js:"wakeUp();\nwashFace();\neat();"},
    {id:"loop", emoji:"🔁", world:"loop",
     title:L("Loop — do it again","Цикл — повтори снова","الحلقة — أعد الفعل","Bucle — hazlo otra vez","Boucle — recommencer","Schleife — nochmal"),
     what:L("A loop repeats commands. Write repeat 3 instead of writing the same line three times.","Цикл повторяет команды. Напиши «повтори 3» вместо трёх одинаковых строк.","الحلقة تكرر الأوامر. اكتب «كرر 3» بدل كتابة السطر نفسه ثلاث مرات.","Un bucle repite comandos. Escribe repetir 3 en vez de la misma línea tres veces.","Une boucle répète des commandes. Écris répète 3 au lieu de la même ligne trois fois.","Eine Schleife wiederholt Befehle. Schreibe wiederhole 3 statt derselben Zeile dreimal."),
     py:"for i in range(3):\n    jump()", js:"for (let i = 0; i < 3; i++) {\n  jump();\n}"},
    {id:"if", emoji:"❓", world:"cond",
     title:L("If / else — choose a path","Если / иначе — выбери путь","إذا / وإلا — اختر طريقاً","If / else — elige un camino","Si / sinon — choisis un chemin","Wenn / sonst — einen Weg wählen"),
     what:L("IF asks a yes/no question. If the answer is YES, do the first block. ELSE means «otherwise» — do the second block when the answer is NO.","ЕСЛИ задаёт вопрос «да или нет». Если ответ ДА — выполняй первый блок. ИНАЧЕ значит «в противном случае» — второй блок, когда ответ НЕТ.","IF يسأل سؤالاً بنعم أو لا. إذا كانت الإجابة نعم نفّذ المجموعة الأولى. ELSE يعني «وإلا» — نفّذ المجموعة الثانية عندما تكون الإجابة لا.","IF hace una pregunta de sí o no. Si es SÍ, haz el primer bloque. ELSE significa «si no» — haz el segundo bloque cuando es NO.","IF pose une question oui/non. Si c’est OUI, fais le premier bloc. SINON veut dire «dans le cas contraire» : fais le deuxième bloc.","WENN stellt eine Ja/Nein-Frage. Bei JA läuft der erste Block. SONST heißt «andernfalls»: bei NEIN läuft der zweite Block."),
     py:"if raining:\n    take('umbrella')\nelse:\n    take('sunglasses')", js:"if (raining) {\n  take('umbrella');\n} else {\n  take('sunglasses');\n}"},
    {id:"var", emoji:"📦", world:"var",
     title:L("Variable — a named box","Переменная — коробка с именем","المتغير — صندوق باسم","Variable — una caja con nombre","Variable — une boîte avec un nom","Variable — eine Box mit Namen"),
     what:L("A variable keeps a value, like apples = 5. You can change the value later.","Переменная хранит значение, например яблоки = 5. Потом значение можно изменить.","المتغير يحمل قيمة مثل تفاح = 5. ويمكن تغييرها لاحقاً.","Una variable guarda un valor, por ejemplo manzanas = 5. Puedes cambiarlo después.","Une variable garde une valeur, par exemple pommes = 5. Tu peux la changer plus tard.","Eine Variable speichert einen Wert, z. B. Äpfel = 5. Du kannst ihn später ändern."),
     py:"apples = 5\napples = apples + 1", js:"let apples = 5;\napples = apples + 1;"},
    {id:"evt", emoji:"⚡", world:"evt",
     title:L("Event — something starts code","Событие — что-то запускает код","حدث — شيء يشغّل الكود","Evento — algo inicia el código","Événement — quelque chose lance le code","Ereignis — etwas startet Code"),
     what:L("A click, a key or game start is an event. Code waits, then runs when the event happens.","Клик, клавиша или старт игры — это событие. Код ждёт и выполняется, когда событие случилось.","النقر أو المفتاح أو بدء اللعبة حدث. الكود ينتظر ثم يعمل عند حدوثه.","Un clic, una tecla o el inicio son eventos. El código espera y corre cuando el evento ocurre.","Un clic, une touche ou le début sont des événements. Le code attend puis s’exécute.","Ein Klick, eine Taste oder Spielstart ist ein Ereignis. Der Code wartet und läuft dann los."),
     py:"def on_click():\n    say('Hello')", js:"button.on('click', () => {\n  say('Hello');\n});"},
    {id:"fn", emoji:"🧾", world:"fn",
     title:L("Function — a named recipe","Функция — рецепт с именем","الدالة — وصفة باسم","Función — una receta con nombre","Fonction — une recette avec un nom","Funktion — ein Rezept mit Namen"),
     what:L("Write steps once with a name. Call the name whenever you need those steps.","Напиши шаги один раз и дай им имя. Вызывай это имя, когда шаги нужны снова.","اكتب الخطوات مرة وأعطها اسماً. استدعِ الاسم كلما احتجتها.","Escribe pasos una vez con un nombre. Llama al nombre cuando los necesites.","Écris les étapes une fois avec un nom. Appelle ce nom quand tu en as besoin.","Schreibe Schritte einmal mit einem Namen. Rufe den Namen auf, wann immer du sie brauchst."),
     py:"def wave():\n    wave_hand()\n\nwave()", js:"function wave() {\n  waveHand();\n}\nwave();"},
    {id:"bug", emoji:"🐛", world:"debug",
     title:L("Bug — a little mistake","Баг — маленькая ошибка","الخطأ — خطأ صغير","Bug — un pequeño error","Bug — une petite erreur","Bug — ein kleiner Fehler"),
     what:L("A bug makes code do the wrong thing. Read, test, find it, fix it, try again.","Баг заставляет код работать неправильно. Читай, проверяй, находи, исправляй, пробуй снова.","الخطأ يجعل الكود يعمل بشكل خاطئ. اقرأ، اختبر، ابحث، أصلح، وأعد المحاولة.","Un bug hace que el código haga algo mal. Lee, prueba, encuéntralo, corrígelo e inténtalo otra vez.","Un bug fait faire une erreur au code. Lis, teste, trouve-le, corrige-le, réessaie.","Ein Bug lässt Code falsch laufen. Lesen, testen, finden, korrigieren, nochmal probieren."),
     py:"say('Bye')  # bug\nsay('Hello')  # fix", js:"say('Bye'); // bug\nsay('Hello'); // fix"}
  ];

  /* small labels for the extra labs and the exam */
  const labLabels = {
    en:{navExam:"Exam", codeTip:"Use say() and move(). Reach the ⭐!"},
    ru:{navExam:"Экзамен", codeTip:"Пиши say() и move(). Дойди до ⭐!"},
    ar:{navExam:"الامتحان", codeTip:"استخدم say() و move(). اصل إلى ⭐!"},
    es:{navExam:"Examen", codeTip:"Usa say() y move(). ¡Llega a la ⭐!"},
    fr:{navExam:"Examen", codeTip:"Utilise say() et move(). Atteins l’⭐ !"},
    de:{navExam:"Prüfung", codeTip:"Nutze say() und move(). Erreiche den ⭐!"}
  };
  for(const PK in labLabels){ if(i18n[PK]) Object.assign(i18n[PK], labLabels[PK]); }

  /* Roblox-style obstacle-course builder */
  const obbyLabels = {
    en:{navObby:"Roblox", backToMenu:"← Back to menu", obbyTitle:"Roblox-style Builder", obbySub:"Drag blocks to build an obstacle course. Press Run and watch your blocky hero reach the star.", obbySpawn:"🏁 Spawn", obbyWalk:"🟩 Walk", obbyJump:"🧱 Jump wall", obbyBridge:"🌉 Bridge", obbyGoal:"⭐ Finish", obbyDone:"Your hero finished the course! Well done!", obbyRetry:"Add a ⭐ Finish block at the end, then try again."},
    ru:{navObby:"Roblox", backToMenu:"← Назад в меню", obbyTitle:"Конструктор в стиле Roblox", obbySub:"Перетаскивай блоки и строй полосу препятствий. Нажми «Запуск» — герой пойдёт к звезде.", obbySpawn:"🏁 Старт", obbyWalk:"🟩 Идти", obbyJump:"🧱 Прыжок", obbyBridge:"🌉 Мост", obbyGoal:"⭐ Финиш", obbyDone:"Герой прошёл полосу! Молодец!", obbyRetry:"Добавь в конце блок ⭐ «Финиш» и попробуй снова."},
    ar:{navObby:"Roblox", backToMenu:"← العودة للقائمة", obbyTitle:"بناء على طراز Roblox", obbySub:"اسحب الكتل وابنِ مضمار عوائق. اضغط تشغيل ليصل بطلك إلى النجمة.", obbySpawn:"🏁 البداية", obbyWalk:"🟩 مشي", obbyJump:"🧱 قفز", obbyBridge:"🌉 جسر", obbyGoal:"⭐ النهاية", obbyDone:"أنهى بطلك المضمار! أحسنت!", obbyRetry:"أضف كتلة ⭐ «النهاية» في آخر المضمار وحاول مرة أخرى."},
    es:{navObby:"Roblox", backToMenu:"← Volver al menú", obbyTitle:"Constructor estilo Roblox", obbySub:"Arrastra bloques y construye un circuito de obstáculos. Pulsa Ejecutar y mira cómo tu héroe llega a la estrella.", obbySpawn:"🏁 Inicio", obbyWalk:"🟩 Caminar", obbyJump:"🧱 Saltar muro", obbyBridge:"🌉 Puente", obbyGoal:"⭐ Meta", obbyDone:"¡Tu héroe terminó el circuito! ¡Muy bien!", obbyRetry:"Añade un bloque ⭐ Meta al final e inténtalo otra vez."},
    fr:{navObby:"Roblox", backToMenu:"← Retour au menu", obbyTitle:"Constructeur façon Roblox", obbySub:"Glisse des blocs pour construire un parcours. Appuie sur Lancer et regarde ton héros atteindre l’étoile.", obbySpawn:"🏁 Départ", obbyWalk:"🟩 Marcher", obbyJump:"🧱 Sauter", obbyBridge:"🌉 Pont", obbyGoal:"⭐ Arrivée", obbyDone:"Ton héros a terminé le parcours ! Bravo !", obbyRetry:"Ajoute un bloc ⭐ Arrivée à la fin, puis réessaie."},
    de:{navObby:"Roblox", backToMenu:"← Zurück zum Menü", obbyTitle:"Bauer im Roblox-Stil", obbySub:"Ziehe Bausteine und baue einen Hindernisparcours. Drücke Start und sieh, wie dein Held den Stern erreicht.", obbySpawn:"🏁 Start", obbyWalk:"🟩 Gehen", obbyJump:"🧱 Springen", obbyBridge:"🌉 Brücke", obbyGoal:"⭐ Ziel", obbyDone:"Dein Held hat den Parcours geschafft! Super!", obbyRetry:"Füge am Ende einen ⭐ Ziel-Baustein ein und versuch es nochmal."}
  };
  const obbyHints = {
    en:"Build: Spawn → Walk → Jump → Bridge → Finish",
    ru:"Порядок: Старт → Идти → Прыжок → Мост → Финиш",
    ar:"الترتيب: البداية → مشي → قفز → جسر → النهاية",
    es:"Orden: Inicio → Caminar → Saltar → Puente → Meta",
    fr:"Ordre : Départ → Marcher → Sauter → Pont → Arrivée",
    de:"Reihenfolge: Start → Gehen → Springen → Brücke → Ziel"
  };
  for(const PK in obbyHints){ if(i18n[PK]) i18n[PK].obbyHint = obbyHints[PK]; }
  for(const PK in obbyLabels){ if(i18n[PK]) Object.assign(i18n[PK], obbyLabels[PK]); }

  /* Mission system: 3 levels per lab. Kids build first, example is optional. */
  const missionLabels = {
    en:{mission:"🎯 Mission", missionCount:"Mission {a} / {b}", missionTry:"🧹 Try myself", missionExample:"💡 Show example", missionNext:"Next mission →", missionGoal:"Reach the ⭐ using {tool}. Think first, then build!", missionDone:"Mission complete! Great thinking!", missionLocked:"Reach the star first to unlock the next mission.", missionThink:"Think first: which blocks will you choose?", mTitle1:"First steps", mTitle2:"Use a loop", mTitle3:"Say hello", mToolA:"4 move blocks", mToolB:"a repeat block", mToolC:"a say block", mToolTypedA:"4 move() calls", mToolTypedB:"a loop", mToolTypedC:"a say() call", mTitleObby1:"Short path", mTitleObby2:"Jump over", mTitleObby3:"Full course", mToolObbyA:"Walk blocks and a Finish block", mToolObbyB:"a Jump block", mToolObbyC:"a Jump and a Bridge block"},
    ru:{mission:"🎯 Задание", missionCount:"Задание {a} / {b}", missionTry:"🧹 Попробовать самому", missionExample:"💡 Показать пример", missionNext:"Следующее задание →", missionGoal:"Дойди до ⭐, используя {tool}. Сначала подумай, потом строй!", missionDone:"Задание выполнено! Отличное мышление!", missionLocked:"Сначала дойди до звезды, чтобы открыть следующее задание.", missionThink:"Подумай: какие блоки ты выберешь?", mTitle1:"Первые шаги", mTitle2:"Используй цикл", mTitle3:"Скажи привет", mToolA:"4 блока «двигай»", mToolB:"блок «повтори»", mToolC:"блок «скажи»", mToolTypedA:"4 вызова move()", mToolTypedB:"цикл", mToolTypedC:"вызов say()", mTitleObby1:"Короткий путь", mTitleObby2:"Перепрыгни", mTitleObby3:"Полный маршрут", mToolObbyA:"блоки «Идти» и «Финиш»", mToolObbyB:"блок «Прыжок»", mToolObbyC:"блоки «Прыжок» и «Мост»"},
    ar:{mission:"🎯 مهمة", missionCount:"المهمة {a} / {b}", missionTry:"🧹 جرّب بنفسك", missionExample:"💡 أظهر مثالاً", missionNext:"المهمة التالية ←", missionGoal:"صل إلى ⭐ باستخدام {tool}. فكّر أولاً، ثم ابنِ!", missionDone:"اكتملت المهمة! تفكير رائع!", missionLocked:"صل إلى النجمة أولاً لفتح المهمة التالية.", missionThink:"فكّر أولاً: أي كتل ستختار؟", mTitle1:"الخطوات الأولى", mTitle2:"استخدم حلقة", mTitle3:"قل مرحباً", mToolA:"4 كتل تحرّك", mToolB:"كتلة تكرار", mToolC:"كتلة قول", mToolTypedA:"4 استدعاءات move()", mToolTypedB:"حلقة", mToolTypedC:"استدعاء say()", mTitleObby1:"طريق قصير", mTitleObby2:"قفز فوق", mTitleObby3:"المسار الكامل", mToolObbyA:"كتل مشي وكتلة النهاية", mToolObbyB:"كتلة قفز", mToolObbyC:"كتلتا قفز وجسر"},
    es:{mission:"🎯 Misión", missionCount:"Misión {a} / {b}", missionTry:"🧹 Inténtalo tú", missionExample:"💡 Ver ejemplo", missionNext:"Siguiente misión →", missionGoal:"Llega a la ⭐ usando {tool}. ¡Piensa primero, luego construye!", missionDone:"¡Misión completada! ¡Buen pensamiento!", missionLocked:"Llega a la estrella primero para abrir la siguiente misión.", missionThink:"Piensa primero: ¿qué bloques elegirás?", mTitle1:"Primeros pasos", mTitle2:"Usa un bucle", mTitle3:"Di hola", mToolA:"4 bloques de mover", mToolB:"un bloque repetir", mToolC:"un bloque decir", mToolTypedA:"4 llamadas a move()", mToolTypedB:"un bucle", mToolTypedC:"una llamada a say()", mTitleObby1:"Camino corto", mTitleObby2:"Salta", mTitleObby3:"Circuito completo", mToolObbyA:"bloques Caminar y una Meta", mToolObbyB:"un bloque Saltar", mToolObbyC:"bloques Saltar y Puente"},
    fr:{mission:"🎯 Mission", missionCount:"Mission {a} / {b}", missionTry:"🧹 Essayer moi-même", missionExample:"💡 Voir un exemple", missionNext:"Mission suivante →", missionGoal:"Atteins l’⭐ avec {tool}. Pense d’abord, puis construis !", missionDone:"Mission terminée ! Belle réflexion !", missionLocked:"Atteins l’étoile d’abord pour ouvrir la mission suivante.", missionThink:"Pense d’abord : quels blocs vas-tu choisir ?", mTitle1:"Premiers pas", mTitle2:"Utilise une boucle", mTitle3:"Dis bonjour", mToolA:"4 blocs marcher", mToolB:"un bloc répéter", mToolC:"un bloc dire", mToolTypedA:"4 appels à move()", mToolTypedB:"une boucle", mToolTypedC:"un appel à say()", mTitleObby1:"Court chemin", mTitleObby2:"Saute par-dessus", mTitleObby3:"Parcours complet", mToolObbyA:"des blocs Marcher et un Arrivée", mToolObbyB:"un bloc Sauter", mToolObbyC:"des blocs Sauter et Pont"},
    de:{mission:"🎯 Mission", missionCount:"Mission {a} / {b}", missionTry:"🧹 Selbst probieren", missionExample:"💡 Beispiel zeigen", missionNext:"Nächste Mission →", missionGoal:"Erreiche den ⭐ mit {tool}. Erst denken, dann bauen!", missionDone:"Mission geschafft! Super gedacht!", missionLocked:"Erreiche zuerst den Stern, um die nächste Mission zu öffnen.", missionThink:"Denk zuerst nach: Welche Bausteine wählst du?", mTitle1:"Erste Schritte", mTitle2:"Eine Schleife nutzen", mTitle3:"Sag Hallo", mToolA:"4 Gehen-Bausteine", mToolB:"ein Wiederhole-Baustein", mToolC:"ein Sage-Baustein", mToolTypedA:"4 move()-Aufrufe", mToolTypedB:"eine Schleife", mToolTypedC:"ein say()-Aufruf", mTitleObby1:"Kurzer Weg", mTitleObby2:"Drüberspringen", mTitleObby3:"Vollkurs", mToolObbyA:"Gehen-Bausteine und ein Ziel", mToolObbyB:"ein Springen-Baustein", mToolObbyC:"Springen- und Brücke-Bausteine"}
  };
  for(const PK in missionLabels){ if(i18n[PK]) Object.assign(i18n[PK], missionLabels[PK]); }
  const missionWrong = {
    en:"You reached the star, but this mission needs {tool}. Try again!",
    ru:"Ты дошёл до звезды, но в этом задании нужно {tool}. Попробуй снова!",
    ar:"وصلت إلى النجمة، لكن هذه المهمة تحتاج {tool}. حاول مرة أخرى!",
    es:"¡Llegaste a la estrella, pero esta misión necesita {tool}! ¡Inténtalo otra vez!",
    fr:"Tu as atteint l’étoile, mais cette mission demande {tool}. Réessaie !",
    de:"Du hast den Stern erreicht, aber diese Mission braucht {tool}. Versuch es nochmal!"
  };
  for(const PK in missionWrong){ if(i18n[PK]) i18n[PK].missionWrongTool = missionWrong[PK]; }

  /* Kid-friendly "why" explanations and precise error hints */
  const whyLabels = {
    en:{
      whyBtn:"💡 Why?", whyMove:"The star is 4 steps to the right. Each ➡ move block takes the fox one step. Four steps land right on the star!",
      whyRepeat:"A loop repeats steps for you. Instead of writing move four times, put one move inside 🔁 repeat and set it to 4. Less writing, same result!",
      whySay:"A 💬 say block makes your critter talk. Talking is fun, but it does not move the fox — you still need move blocks to reach the star.",
      whyWalk:"A 🟩 Walk block moves your hero forward one piece of the course.",
      whyJump:"A 🧱 Jump block lifts your hero over a wall. Without it, the hero stops at the wall.",
      whyBridge:"A 🌉 Bridge block lets your hero cross a gap. Without it, the hero cannot reach the finish.",
      whyNoMove:"Add a ➡ move block inside the 🏁 Start block. The fox needs steps to reach the star.",
      whyWrongDir:"The star is to the RIGHT. Use the ➡ move block, not ←, ↑ or ↓.",
      whyTooFew:"You made {n} step(s), but the star is {need} steps away. Add {more} more move block(s) — or set repeat to {need}.",
      whyStartHint:"Put your blocks INSIDE the 🏁 when start block (the empty space under its label). Then press Run.",
      tipStart:"Every program starts here. Put your other blocks inside this one.",
      tipIf:"❓ if asks a yes/no question. Blocks in ✓ run when the answer is yes; blocks in else run when it is no.",
      tipSet:"📦 score stores a number, like a labelled box. You can change it later.",
      tipObbySpawn:"Every course starts here. Add your blocks after this one.",
      tipObbyGoal:"⭐ Finish is the end of the course. Put it last so your hero can win."
    },
    ru:{
      whyBtn:"💡 Почему?", whyMove:"Звезда в 4 шагах направо. Каждый блок ➡ «двигай» — один шаг лисёнка. Четыре шага — и он прямо на звезде!",
      whyRepeat:"Цикл повторяет шаги за тебя. Вместо четырёх блоков «двигай» положи один внутрь 🔁 «повтори» и поставь число 4. Меньше работы — тот же результат!",
      whySay:"Блок 💬 «скажи» заставляет зверёнка говорить. Говорить весело, но лисёнок не двигается — чтобы дойти до звезды, нужны блоки «двигай».",
      whyWalk:"Блок 🟩 «Идти» передвигает героя на один кусок полосы вперёд.",
      whyJump:"Блок 🧱 «Прыжок» переносит героя через стену. Без него герой остановится у стены.",
      whyBridge:"Блок 🌉 «Мост» помогает герою перейти пропасть. Без него он не дойдёт до финиша.",
      whyNoMove:"Добавь блок ➡ «двигай» внутрь блока 🏁 «при старте». Лисёнку нужны шаги, чтобы дойти до звезды.",
      whyWrongDir:"Звезда СПРАВА. Используй блок ➡ «двигай», а не ←, ↑ или ↓.",
      whyTooFew:"Ты сделал шагов: {n}, а звезда в {need} шагах. Добавь ещё {more} блок(ов) «двигай» — или поставь в «повтори» число {need}.",
      whyStartHint:"Клади блоки ВНУТРЬ блока 🏁 «при старте» (пустое место под надписью). Потом жми «Запуск».",
      tipStart:"Каждая программа начинается здесь. Положи остальные блоки внутрь этого блока.",
      tipIf:"❓ «если» задаёт вопрос да/нет. Блоки в ✓ работают, если ответ «да»; блоки в «иначе» — если «нет».",
      tipSet:"📦 «счёт» хранит число, как коробка с надписью. Потом его можно изменить.",
      tipObbySpawn:"Каждая полоса начинается здесь. Добавляй блоки после этого.",
      tipObbyGoal:"⭐ «Финиш» — конец полосы. Поставь его последним, чтобы герой победил."
    },
    ar:{
      whyBtn:"💡 لماذا؟", whyMove:"النجمة على بُعد 4 خطوات إلى اليمين. كل كتلة ➡ «تحرك» خطوة واحدة. أربع خطوات توصل الثعلب إلى النجمة تمامًا!",
      whyRepeat:"الحلقة تكرّر الخطوات عنك. بدل كتابة «تحرك» أربع مرات، ضع كتلة واحدة داخل 🔁 «كرر» واجعل العدد 4. كتابة أقل — نفس النتيجة!",
      whySay:"كتلة 💬 «قل» تجعل مخلوقك يتكلم. الكلام ممتع، لكنه لا يحرّك الثعلب — تحتاج كتل «تحرك» للوصول إلى النجمة.",
      whyWalk:"كتلة 🟩 «مشي» تحرّك بطلك خطوة واحدة في المضمار.",
      whyJump:"كتلة 🧱 «قفز» تنقل البطل فوق الجدار. بدونها يتوقف عند الجدار.",
      whyBridge:"كتلة 🌉 «جسر» تسمح للبطل بعبور الفجوة. بدونها لن يصل إلى النهاية.",
      whyNoMove:"أضف كتلة ➡ «تحرك» داخل كتلة 🏁 «عند البدء». الثعلب يحتاج خطوات للوصول إلى النجمة.",
      whyWrongDir:"النجمة إلى اليمين. استخدم كتلة ➡ «تحرك»، وليس ← أو ↑ أو ↓.",
      whyTooFew:"قمت بـ {n} خطوة، لكن النجمة على بُعد {need} خطوات. أضف {more} كتلة «تحرك» — أو اجعل «كرر» = {need}.",
      whyStartHint:"ضع كتلك داخل كتلة 🏁 «عند البدء» (المساحة الفارغة تحت العنوان). ثم اضغط تشغيل.",
      tipStart:"كل برنامج يبدأ هنا. ضع باقي الكتل داخل هذه الكتلة.",
      tipIf:"❓ «إذا» يسأل سؤالاً بنعم أو لا. الكتل داخل ✓ تعمل إذا كانت الإجابة نعم، وكتل «وإلا» إذا كانت لا.",
      tipSet:"📦 «النقاط» تخزّن رقمًا، مثل صندوق عليه ملصق. يمكنك تغييره لاحقًا.",
      tipObbySpawn:"كل مضمار يبدأ هنا. أضف الكتل بعد هذه الكتلة.",
      tipObbyGoal:"⭐ «النهاية» هي آخر المضمار. ضعها في الأخير ليفوز بطلك."
    },
    es:{
      whyBtn:"💡 ¿Por qué?", whyMove:"La estrella está a 4 pasos a la derecha. Cada bloque ➡ mover da un paso a la zorra. ¡Cuatro pasos llegan justo a la estrella!",
      whyRepeat:"Un bucle repite pasos por ti. En vez de escribir mover cuatro veces, pon un mover dentro de 🔁 repetir y pon el número 4. ¡Menos escritura, mismo resultado!",
      whySay:"Un bloque 💬 decir hace hablar a tu criatura. Hablar es divertido, pero no mueve a la zorra — necesitas bloques mover para llegar a la estrella.",
      whyWalk:"Un bloque 🟩 Caminar mueve a tu héroe un tramo del circuito.",
      whyJump:"Un bloque 🧱 Saltar pasa a tu héroe por encima de un muro. Sin él, el héroe se para en el muro.",
      whyBridge:"Un bloque 🌉 Puente deja a tu héroe cruzar un hueco. Sin él, no llega a la meta.",
      whyNoMove:"Añade un bloque ➡ mover dentro del bloque 🏁 al empezar. La zorra necesita pasos para llegar a la estrella.",
      whyWrongDir:"La estrella está a la DERECHA. Usa el bloque ➡ mover, no ←, ↑ ni ↓.",
      whyTooFew:"Diste {n} paso(s), pero la estrella está a {need} pasos. Añade {more} bloque(s) mover — o pon repetir en {need}.",
      whyStartHint:"Pon tus bloques DENTRO del bloque 🏁 al empezar (el espacio vacío bajo el título). Luego pulsa Ejecutar.",
      tipStart:"Todo programa empieza aquí. Pon los demás bloques dentro de este.",
      tipIf:"❓ si hace una pregunta de sí o no. Los bloques en ✓ se ejecutan si es sí; los de else si es no.",
      tipSet:"📦 score guarda un número, como una caja con etiqueta. Puedes cambiarlo después.",
      tipObbySpawn:"Todo circuito empieza aquí. Añade bloques después de este.",
      tipObbyGoal:"⭐ Meta es el final del circuito. Ponlo al último para que tu héroe gane."
    },
    fr:{
      whyBtn:"💡 Pourquoi ?", whyMove:"L’étoile est à 4 pas à droite. Chaque bloc ➡ marcher avance le renard d’un pas. Quatre pas l’amènent pile sur l’étoile !",
      whyRepeat:"Une boucle répète les étapes à ta place. Au lieu d’écrire marcher quatre fois, mets un marcher dans 🔁 répéter et choisis 4. Moins d’écriture, même résultat !",
      whySay:"Un bloc 💬 dire fait parler ta créature. C’est amusant, mais ça ne déplace pas le renard — il faut des blocs marcher pour atteindre l’étoile.",
      whyWalk:"Un bloc 🟩 Marcher avance ton héros d’un tronçon du parcours.",
      whyJump:"Un bloc 🧱 Sauter fait passer ton héros par-dessus un mur. Sans lui, le héros s’arrête au mur.",
      whyBridge:"Un bloc 🌉 Pont laisse ton héros traverser un trou. Sans lui, il n’atteint pas l’arrivée.",
      whyNoMove:"Ajoute un bloc ➡ marcher dans le bloc 🏁 au départ. Le renard a besoin de pas pour atteindre l’étoile.",
      whyWrongDir:"L’étoile est à DROITE. Utilise le bloc ➡ marcher, pas ←, ↑ ni ↓.",
      whyTooFew:"Tu as fait {n} pas, mais l’étoile est à {need} pas. Ajoute {more} bloc(s) marcher — ou mets répéter à {need}.",
      whyStartHint:"Mets tes blocs DANS le bloc 🏁 au départ (l’espace vide sous le titre). Puis appuie sur Lancer.",
      tipStart:"Tout programme commence ici. Mets les autres blocs dans celui-ci.",
      tipIf:"❓ si pose une question oui/non. Les blocs dans ✓ s’exécutent si c’est oui ; ceux de else si c’est non.",
      tipSet:"📦 score garde un nombre, comme une boîte avec une étiquette. Tu peux le changer après.",
      tipObbySpawn:"Tout parcours commence ici. Ajoute des blocs après celui-ci.",
      tipObbyGoal:"⭐ Arrivée est la fin du parcours. Mets-le en dernier pour que ton héros gagne."
    },
    de:{
      whyBtn:"💡 Warum?", whyMove:"Der Stern ist 4 Schritte nach rechts. Jeder ➡ Gehen-Baustein ist ein Schritt für den Fuchs. Vier Schritte führen genau zum Stern!",
      whyRepeat:"Eine Schleife wiederholt Schritte für dich. Statt viermal Gehen zu schreiben, setze ein Gehen in 🔁 Wiederhole und stelle 4 ein. Weniger Tippen, gleiches Ergebnis!",
      whySay:"Ein 💬 Sage-Baustein lässt dein Tier sprechen. Sprechen macht Spaß, aber es bewegt den Fuchs nicht — du brauchst Gehen-Bausteine für den Stern.",
      whyWalk:"Ein 🟩 Gehen-Baustein bewegt deinen Helden ein Stück des Kurses weiter.",
      whyJump:"Ein 🧱 Springen-Baustein bringt deinen Helden über eine Wand. Ohne ihn bleibt er an der Wand stehen.",
      whyBridge:"Ein 🌉 Brücke-Baustein lässt deinen Helden eine Lücke überqueren. Ohne ihn erreicht er das Ziel nicht.",
      whyNoMove:"Füge einen ➡ Gehen-Baustein in den 🏁 Start-Baustein ein. Der Fuchs braucht Schritte bis zum Stern.",
      whyWrongDir:"Der Stern ist RECHTS. Benutze ➡ Gehen, nicht ←, ↑ oder ↓.",
      whyTooFew:"Du hast {n} Schritt(e) gemacht, der Stern ist aber {need} Schritte entfernt. Füge {more} Gehen-Baustein(e) hinzu — oder stelle Wiederhole auf {need}.",
      whyStartHint:"Setze deine Bausteine IN den 🏁 Start-Baustein (den leeren Platz unter der Beschriftung). Dann klicke auf Start.",
      tipStart:"Jedes Programm beginnt hier. Setze die anderen Bausteine in diesen hinein.",
      tipIf:"❓ wenn stellt eine Ja/Nein-Frage. Bausteine bei ✓ laufen bei Ja, die bei sonst bei Nein.",
      tipSet:"📦 score speichert eine Zahl, wie eine beschriftete Box. Du kannst sie später ändern.",
      tipObbySpawn:"Jeder Kurs beginnt hier. Füge Bausteine nach diesem hinzu.",
      tipObbyGoal:"⭐ Ziel ist das Ende des Kurses. Setze es nach ganz hinten, damit dein Held gewinnt."
    }
  };
  for(const PK in whyLabels){ if(i18n[PK]) Object.assign(i18n[PK], whyLabels[PK]); }

  /* Bonus mission 7 for every lab: two small loops / two steady steps */
  const bonusLabels = {
    en:{mTitle7:"Twin loops", mToolG:"two repeat blocks", mToolTypedG:"two for loops", mTitleObby7:"Two small steps", mToolObbyG:"two Walk blocks", whyLoopTwice:"Two short loops can do the work of one long one. 2 + 2 = 4 steps to the star!", whyRepeatTwice:"Two repeat blocks of 2 steps each move the fox 4 steps. Small loops are easy to read.", whyWalkTwice:"Two Walk blocks move your hero two pieces. Slow and steady wins the race!"},
    ru:{mTitle7:"Два цикла", mToolG:"два блока «повтори»", mToolTypedG:"два цикла for", mTitleObby7:"Два маленьких шага", mToolObbyG:"два блока «Идти»", whyLoopTwice:"Два коротких цикла работают как один длинный. 2 + 2 = 4 шага до звезды!", whyRepeatTwice:"Два блока «повтори» по 2 шага — лисёнок делает 4 шага. Маленькие циклы легко читать.", whyWalkTwice:"Два блока «Идти» двигают героя на две клетки. Тише едешь — больше успеешь!"},
    ar:{mTitle7:"حلقتان", mToolG:"كتلتا تكرار", mToolTypedG:"حلقتا for", mTitleObby7:"خطوتان صغيرتان", mToolObbyG:"كتلتا مشي", whyLoopTwice:"حلقتان قصيرتان تقومان بعمل حلقة طويلة. 2 + 2 = 4 خطوات إلى النجمة!", whyRepeatTwice:"كتلتا تكرار بخطوتين لكل منهما تحرّكان الثعلب 4 خطوات. الحلقات الصغيرة أسهل في القراءة.", whyWalkTwice:"كتلتا مشي تحرّكان بطلك خطوتين. الهدوء يوصلك أبعد!"},
    es:{mTitle7:"Bucles gemelos", mToolG:"dos bloques repetir", mToolTypedG:"dos bucles for", mTitleObby7:"Dos pasos pequeños", mToolObbyG:"dos bloques Caminar", whyLoopTwice:"Dos bucles cortos hacen el trabajo de uno largo. 2 + 2 = 4 pasos hasta la estrella.", whyRepeatTwice:"Dos bloques repetir de 2 pasos mueven a la zorra 4 pasos. Los bucles pequeños se leen fácil.", whyWalkTwice:"Dos bloques Caminar mueven a tu héroe dos tramos. Poco a poco se llega lejos."},
    fr:{mTitle7:"Boucles jumelles", mToolG:"deux blocs répéter", mToolTypedG:"deux boucles for", mTitleObby7:"Deux petits pas", mToolObbyG:"deux blocs Marcher", whyLoopTwice:"Deux petites boucles font le travail d'une grande. 2 + 2 = 4 pas jusqu'à l'étoile !", whyRepeatTwice:"Deux blocs répéter de 2 pas avancent le renard de 4 pas. Les petites boucles sont faciles à lire.", whyWalkTwice:"Deux blocs Marcher avancent ton héros de deux tronçons. Petit à petit, on va loin !"},
    de:{mTitle7:"Zwillingsschleifen", mToolG:"zwei Wiederhole-Bausteine", mToolTypedG:"zwei for-Schleifen", mTitleObby7:"Zwei kleine Schritte", mToolObbyG:"zwei Gehen-Bausteine", whyLoopTwice:"Zwei kurze Schleifen schaffen das gleiche wie eine lange. 2 + 2 = 4 Schritte bis zum Stern!", whyRepeatTwice:"Zwei Wiederhole-Bausteine mit je 2 Schritten bringen den Fuchs 4 Schritte weiter. Kleine Schleifen sind leicht zu lesen.", whyWalkTwice:"Zwei Gehen-Bausteine bewegen deinen Helden zwei Felder. Langsam, aber sicher zum Ziel!"}
  };
  for(const PK in bonusLabels){ if(i18n[PK]) Object.assign(i18n[PK], bonusLabels[PK]); }

  /* Extra missions 4-6, sticker book, parent guide, bug game */
  const upgradeLabels = {
    en:{
      mTitle4:"Score box", mToolD:"a score block", mToolTypedD:"score = 5",
      mTitle5:"Say twice", mToolE:"two say blocks", mToolTypedE:"two say() calls",
      mTitle6:"Mix it all", mToolF:"a say, a score and a loop", mToolTypedF:"say(), score and a loop",
      mTitleObby4:"Double jump", mToolObbyD:"two Jump blocks",
      mTitleObby5:"Two bridges", mToolObbyE:"two Bridge blocks",
      mTitleObby6:"Master builder", mToolObbyF:"Jump, Bridge and Walk blocks",
      whySet:"📦 score is a little box that holds a number. Set it to 5, then still walk to the star.",
      whySayTwice:"Saying hello once is nice. Saying it twice practises repeating steps.",
      whyMix:"Real programs mix ideas: talk, remember a number, and repeat steps.",
      whyJump2:"Two walls need two 🧱 Jump blocks — one jump for each wall.",
      whyBridge2:"Two gaps need two 🌉 Bridge blocks.",
      whyMixObby:"A master builder mixes walks, jumps and bridges.",
      stickersTitle:"My sticker book", stickersSub:"Solve missions to collect stickers — 7 per lab plus a bonus bug sticker (32 total)!", stickerEarned:"stickers collected", stickerLocked:"Not yet — solve this mission",
      guideTitle:"Parent & teacher guide", guideSub:"Answers and explanations for all 28 missions. Use them to help, not to give the answer first.", guideLab:"Lab", guideMission:"Mission", guideGoal:"Goal", guideAnswer:"One easy answer", guideIdea:"What it teaches", guideTip:"Tip: ask your child to explain their blocks before you show the answer.",
      bugBtn:"🐛 Fix the bug", bugTitle:"Oh no — a bug!", bugIntro:"This code has a mistake. Press Run, see what happens, then fix it so the hero reaches the star!"
    },
    ru:{
      mTitle4:"Коробка счёта", mToolD:"блок «счёт»", mToolTypedD:"score = 5",
      mTitle5:"Скажи дважды", mToolE:"два блока «скажи»", mToolTypedE:"два вызова say()",
      mTitle6:"Смешай всё", mToolF:"«скажи», «счёт» и цикл", mToolTypedF:"say(), score и цикл",
      mTitleObby4:"Двойной прыжок", mToolObbyD:"два блока «Прыжок»",
      mTitleObby5:"Два моста", mToolObbyE:"два блока «Мост»",
      mTitleObby6:"Мастер-строитель", mToolObbyF:"блоки «Прыжок», «Мост» и «Идти»",
      whySet:"📦 «счёт» — маленькая коробка для числа. Поставь 5 и всё равно дойди до звезды.",
      whySayTwice:"Один раз сказать «привет» — хорошо. Дважды — уже практика повторения.",
      whyMix:"Настоящие программы смешивают идеи: говорят, запоминают число и повторяют шаги.",
      whyJump2:"Две стены — два блока 🧱 «Прыжок»: по одному на стену.",
      whyBridge2:"Две пропасти — два блока 🌉 «Мост».",
      whyMixObby:"Мастер-строитель смешивает шаги, прыжки и мосты.",
      stickersTitle:"Мой альбом наклеек", stickersSub:"Решай задания и собирай наклейки — 7 за лабораторию плюс бонус за жука (всего 32)!", stickerEarned:"наклеек собрано", stickerLocked:"Пока нет — реши это задание",
      guideTitle:"Руководство для родителей и учителей", guideSub:"Ответы и объяснения ко всем 28 заданиям. Помогайте, но сначала дайте ребёнку попробовать самому.", guideLab:"Лаборатория", guideMission:"Задание", guideGoal:"Цель", guideAnswer:"Один простой ответ", guideIdea:"Чему учит", guideTip:"Совет: попросите ребёнка объяснить свои блоки, прежде чем показать ответ.",
      bugBtn:"🐛 Исправь ошибку", bugTitle:"Ой, ошибка!", bugIntro:"В коде есть ошибка. Нажми «Запуск», посмотри, что получилось, и исправь код так, чтобы герой дошёл до звезды!"
    },
    ar:{
      mTitle4:"صندوق النقاط", mToolD:"كتلة نقاط", mToolTypedD:"score = 5",
      mTitle5:"قل مرتين", mToolE:"كتلتا قول", mToolTypedE:"استدعاءا say()",
      mTitle6:"امزج كل شيء", mToolF:"قول ونقاط وحلقة", mToolTypedF:"say() ونقاط وحلقة",
      mTitleObby4:"قفزة مزدوجة", mToolObbyD:"كتلتا قفز",
      mTitleObby5:"جسران", mToolObbyE:"كتلتا جسر",
      mTitleObby6:"البناء الماهر", mToolObbyF:"كتل قفز وجسر ومشي",
      whySet:"📦 النقاط صندوق صغير يحفظ رقماً. اجعله 5 ثم واصل المشي إلى النجمة.",
      whySayTwice:"قول مرحباً مرة جميل، ومرتين تدريب على تكرار الخطوات.",
      whyMix:"البرامج الحقيقية تمزج الأفكار: تتكلم وتتذكر رقماً وتكرر الخطوات.",
      whyJump2:"جداران يحتاجان كتلتَي 🧱 «قفز» — قفزة لكل جدار.",
      whyBridge2:"فجوتان تحتاجان كتلتَي 🌉 «جسر».",
      whyMixObby:"البناء الماهر يمزج المشي والقفز والجسور.",
      stickersTitle:"دفتر ملصقاتي", stickersSub:"حل المهمات واجمع الملصقات — 7 لكل مختبر وملصق إضافي للخلل (32 ملصقاً)!", stickerEarned:"ملصقاً تم جمعها", stickerLocked:"بعد — حل هذه المهمة",
      guideTitle:"دليل الأهالي والمعلمين", guideSub:"إجابات وشروحات لكل المهمات الـ24. استخدمها للمساعدة، لا لإعطاء الجواب أولاً.", guideLab:"المختبر", guideMission:"المهمة", guideGoal:"الهدف", guideAnswer:"إجابة سهلة واحدة", guideIdea:"ما الذي تعلّمه", guideTip:"نصيحة: اطلب من طفلك شرح كتلته قبل أن تعطيه الجواب.",
      bugBtn:"🐛 أصلح الخلل", bugTitle:"أوه، خلل!", bugIntro:"في هذا الكود خطأ. اضغط تشغيل، انظر ماذا حدث، ثم أصلح الكود ليصل البطل إلى النجمة!"
    },
    es:{
      mTitle4:"Caja de puntos", mToolD:"un bloque puntos", mToolTypedD:"score = 5",
      mTitle5:"Di dos veces", mToolE:"dos bloques decir", mToolTypedE:"dos llamadas a say()",
      mTitle6:"Mezcla todo", mToolF:"un decir, un puntos y un bucle", mToolTypedF:"say(), score y un bucle",
      mTitleObby4:"Doble salto", mToolObbyD:"dos bloques Saltar",
      mTitleObby5:"Dos puentes", mToolObbyE:"dos bloques Puente",
      mTitleObby6:"Maestro constructor", mToolObbyF:"bloques Saltar, Puente y Caminar",
      whySet:"📦 score es una cajita que guarda un número. Pon 5 y aun así llega a la estrella.",
      whySayTwice:"Decir hola una vez está bien. Decirlo dos veces practica repetir pasos.",
      whyMix:"Los programas reales mezclan ideas: hablan, recuerdan un número y repiten pasos.",
      whyJump2:"Dos muros necesitan dos bloques 🧱 Saltar — un salto por muro.",
      whyBridge2:"Dos huecos necesitan dos bloques 🌉 Puente.",
      whyMixObby:"Un maestro constructor mezcla caminar, saltar y puentes.",
      stickersTitle:"Mi álbum de pegatinas", stickersSub:"Resuelve misiones y recoge pegatinas — 7 por laboratorio y una extra del error (¡32 en total)!", stickerEarned:"pegatinas conseguidas", stickerLocked:"Todavía no — resuelve esta misión",
      guideTitle:"Guía para padres y profesores", guideSub:"Respuestas y explicaciones de las 28 misiones. Úsalas para ayudar, no para dar la respuesta primero.", guideLab:"Laboratorio", guideMission:"Misión", guideGoal:"Objetivo", guideAnswer:"Una respuesta fácil", guideIdea:"Qué enseña", guideTip:"Consejo: pide a tu hijo que explique sus bloques antes de mostrar la respuesta.",
      bugBtn:"🐛 Arregla el error", bugTitle:"¡Oh no, un error!", bugIntro:"Este código tiene un fallo. Pulsa Ejecutar, mira qué pasa y arréglerlo para que el héroe llegue a la estrella."
    },
    fr:{
      mTitle4:"Boîte à score", mToolD:"un bloc score", mToolTypedD:"score = 5",
      mTitle5:"Dis deux fois", mToolE:"deux blocs dire", mToolTypedE:"deux appels à say()",
      mTitle6:"Mélange tout", mToolF:"un dire, un score et une boucle", mToolTypedF:"say(), score et une boucle",
      mTitleObby4:"Double saut", mToolObbyD:"deux blocs Sauter",
      mTitleObby5:"Deux ponts", mToolObbyE:"deux blocs Pont",
      mTitleObby6:"Maître constructeur", mToolObbyF:"blocs Sauter, Pont et Marcher",
      whySet:"📦 score est une petite boîte qui garde un nombre. Mets 5, puis avance quand même jusqu’à l’étoile.",
      whySayTwice:"Dire bonjour une fois, c’est bien. Le dire deux fois, c’est s’entraîner à répéter.",
      whyMix:"Les vrais programmes mélangent les idées : parler, mémoriser un nombre et répéter des étapes.",
      whyJump2:"Deux murs demandent deux blocs 🧱 Sauter — un saut par mur.",
      whyBridge2:"Deux trous demandent deux blocs 🌉 Pont.",
      whyMixObby:"Un maître constructeur mélange marche, sauts et ponts.",
      stickersTitle:"Mon carnet d’autocollants", stickersSub:"Résous des missions pour collectionner des autocollants — 7 par laboratoire et un bonus bug (32 au total) !", stickerEarned:"autocollants collectés", stickerLocked:"Pas encore — résous cette mission",
      guideTitle:"Guide pour les parents et enseignants", guideSub:"Réponses et explications des 28 missions. Utilisez-les pour aider, pas pour donner la réponse d’abord.", guideLab:"Laboratoire", guideMission:"Mission", guideGoal:"Objectif", guideAnswer:"Une réponse simple", guideIdea:"Ce que ça enseigne", guideTip:"Conseil : demandez à votre enfant d’expliquer ses blocs avant de montrer la réponse.",
      bugBtn:"🐛 Réparer le bug", bugTitle:"Oh non, un bug !", bugIntro:"Ce code contient une erreur. Appuie sur Lancer, regarde ce qui se passe, puis répare-le pour que le héros atteigne l’étoile."
    },
    de:{
      mTitle4:"Punkte-Box", mToolD:"ein Punkte-Baustein", mToolTypedD:"score = 5",
      mTitle5:"Zweimal sagen", mToolE:"zwei Sage-Bausteine", mToolTypedE:"zwei say()-Aufrufe",
      mTitle6:"Alles mischen", mToolF:"Sagen, Punkte und eine Schleife", mToolTypedF:"say(), score und eine Schleife",
      mTitleObby4:"Doppelsprung", mToolObbyD:"zwei Springen-Bausteine",
      mTitleObby5:"Zwei Brücken", mToolObbyE:"zwei Brücke-Bausteine",
      mTitleObby6:"Meisterbauer", mToolObbyF:"Springen-, Brücken- und Gehen-Bausteine",
      whySet:"📦 score ist eine kleine Box für eine Zahl. Stelle sie auf 5 und gehe trotzdem zum Stern.",
      whySayTwice:"Einmal Hallo sagen ist schön. Zweimal übt es das Wiederholen von Schritten.",
      whyMix:"Echte Programme mischen Ideen: sprechen, eine Zahl merken und Schritte wiederholen.",
      whyJump2:"Zwei Wände brauchen zwei 🧱 Springen-Bausteine — ein Sprung pro Wand.",
      whyBridge2:"Zwei Lücken brauchen zwei 🌉 Brücke-Bausteine.",
      whyMixObby:"Ein Meisterbauer mischt Gehen, Springen und Brücken.",
      stickersTitle:"Mein Stickerheft", stickersSub:"Löse Missionen und sammle Sticker — 7 pro Labor plus ein Bonus-Bug-Sticker (32 insgesamt)!", stickerEarned:"Sticker gesammelt", stickerLocked:"Noch nicht — löse diese Mission",
      guideTitle:"Eltern- und Lehrerhandbuch", guideSub:"Antworten und Erklärungen für alle 28 Missionen. Nutze sie zum Helfen, nicht um zuerst die Antwort zu geben.", guideLab:"Labor", guideMission:"Mission", guideGoal:"Ziel", guideAnswer:"Eine einfache Antwort", guideIdea:"Was es lehrt", guideTip:"Tipp: Lass dein Kind seine Bausteine erklären, bevor du die Antwort zeigst.",
      bugBtn:"🐛 Bug beheben", bugTitle:"Oh nein, ein Bug!", bugIntro:"In diesem Code steckt ein Fehler. Klicke auf Start, sieh, was passiert, und repariere ihn, damit der Held den Stern erreicht."
    }
  };
  for(const PK in upgradeLabels){ if(i18n[PK]) Object.assign(i18n[PK], upgradeLabels[PK]); }

  /* Navigation + bug-game feedback for the new standalone pages */
  const navExtras = {
    en:{navStickers:"Stickers", navGuide:"Guide", bugActive:"🐛 Bug mode: find the mistake, fix it, then press Run.", bugFixed:"Bug fixed! You are a real debugger!", bugNotFixed:"Not yet — the hero still cannot reach the star. Fix the bug and try again.", stickerDone:"Collected", stickerTodo:"Locked"},
    ru:{navStickers:"Наклейки", navGuide:"Гид", bugActive:"🐛 Режим жука: найди ошибку, исправь её и нажми «Запуск».", bugFixed:"Ошибка исправлена! Ты настоящий отладчик!", bugNotFixed:"Пока нет — герой всё ещё не дошёл до звезды. Исправь ошибку и попробуй снова.", stickerDone:"Получено", stickerTodo:"Пока закрыто"},
    ar:{navStickers:"الملصقات", navGuide:"الدليل", bugActive:"🐛 وضع الخلل: ابحث عن الخطأ، أصلحه ثم اضغط تشغيل.", bugFixed:"تم إصلاح الخلل! أنت مبرمج ماهر!", bugNotFixed:"بعد — البطل لم يصل إلى النجمة بعد. أصلح الخلل وحاول مرة أخرى.", stickerDone:"تم جمعها", stickerTodo:"مغلق"},
    es:{navStickers:"Pegatinas", navGuide:"Guía", bugActive:"🐛 Modo error: encuentra el fallo, arréglalo y pulsa Ejecutar.", bugFixed:"¡Error arreglado! Eres un verdadero debugger.", bugNotFixed:"Todavía no — el héroe sigue sin llegar a la estrella. Arregla el error e inténtalo otra vez.", stickerDone:"Conseguida", stickerTodo:"Bloqueada"},
    fr:{navStickers:"Autocollants", navGuide:"Guide", bugActive:"🐛 Mode bug : trouve l’erreur, corrige-la puis appuie sur Lancer.", bugFixed:"Bug corrigé ! Tu es un vrai débogueur !", bugNotFixed:"Pas encore — le héros n’atteint toujours pas l’étoile. Corrige le bug et réessaie.", stickerDone:"Obtenu", stickerTodo:"Verrouillé"},
    de:{navStickers:"Sticker", navGuide:"Ratgeber", bugActive:"🐛 Bug-Modus: Finde den Fehler, behebe ihn und klicke auf Start.", bugFixed:"Bug behoben! Du bist ein echter Debugger!", bugNotFixed:"Noch nicht — der Held erreicht den Stern immer noch nicht. Behebe den Bug und versuche es erneut.", stickerDone:"Gesammelt", stickerTodo:"Gesperrt"}
  };
  for(const PK in navExtras){ if(i18n[PK]) Object.assign(i18n[PK], navExtras[PK]); }

  for(const PK in practice){ if(i18n[PK]) Object.assign(i18n[PK], practice[PK]); }

  /* ---------- subject chooser: English door / Coding door ---------- */
  const SUBJECT_I18N = {
    en: {
      navEnglish:"English", navCoding:"Coding", navTiny:"🧸 Tiny Corner", chooseSwitch:"🌍 Choose subject",
      chooseTitle:"What do you want to study today?",
      chooseSub:"Pick a door. You can switch any time!",
      chooseEnglishTitle:"English Quest",
      chooseEnglishSub:"Words, games and voice — from A1 to C2",
      chooseCodeTitle:"Code Critters",
      chooseCodeSub:"Blocks, Python and JavaScript",
      chooseGo:"Go →"
    },
    ru: {
      navEnglish:"Английский", navCoding:"Программирование", navTiny:"🧸 Малышам", chooseSwitch:"🌍 Выбрать предмет",
      chooseTitle:"Что хочешь изучать сегодня?",
      chooseSub:"Выбери дверь. Потом можно поменять!",
      chooseEnglishTitle:"Английский квест",
      chooseEnglishSub:"Слова, игры и голос — с A1 до C2",
      chooseCodeTitle:"Код-зверята",
      chooseCodeSub:"Блоки, Python и JavaScript",
      chooseGo:"Вперёд →"
    },
    ar: {
      navEnglish:"الإنجليزية", navCoding:"البرمجة", navTiny:"🧸 ركن الصغار", chooseSwitch:"🌍 اختر المادة",
      chooseTitle:"ماذا تريد أن تدرس اليوم؟",
      chooseSub:"اختر بابًا. يمكنك التبديل في أي وقت!",
      chooseEnglishTitle:"مغامرة الإنجليزية",
      chooseEnglishSub:"كلمات وألعاب وصوت — من A1 إلى C2",
      chooseCodeTitle:"مخلوقات الكود",
      chooseCodeSub:"كتل وPython وJavaScript",
      chooseGo:"اذهب ←"
    },
    es: {
      navEnglish:"Inglés", navCoding:"Programación", navTiny:"🧸 Rincón peque", chooseSwitch:"🌍 Elegir materia",
      chooseTitle:"¿Qué quieres estudiar hoy?",
      chooseSub:"Elige una puerta. ¡Puedes cambiar cuando quieras!",
      chooseEnglishTitle:"Aventura en inglés",
      chooseEnglishSub:"Palabras, juegos y voz — de A1 a C2",
      chooseCodeTitle:"Code Critters",
      chooseCodeSub:"Bloques, Python y JavaScript",
      chooseGo:"Ir →"
    },
    fr: {
      navEnglish:"Anglais", navCoding:"Programmation", navTiny:"🧸 Coin des petits", chooseSwitch:"🌍 Choisir la matière",
      chooseTitle:"Que veux-tu étudier aujourd'hui ?",
      chooseSub:"Choisis une porte. Tu peux changer quand tu veux !",
      chooseEnglishTitle:"Aventure anglaise",
      chooseEnglishSub:"Mots, jeux et voix — de A1 à C2",
      chooseCodeTitle:"Code Critters",
      chooseCodeSub:"Blocs, Python et JavaScript",
      chooseGo:"Aller →"
    },
    de: {
      navEnglish:"Englisch", navCoding:"Programmieren", navTiny:"🧸 Kleine Ecke", chooseSwitch:"🌍 Fach wählen",
      chooseTitle:"Was möchtest du heute studieren?",
      chooseSub:"Wähle eine Tür. Du kannst jederzeit wechseln!",
      chooseEnglishTitle:"Englisch-Abenteuer",
      chooseEnglishSub:"Wörter, Spiele und Stimme — von A1 bis C2",
      chooseCodeTitle:"Code Critters",
      chooseCodeSub:"Blöcke, Python und JavaScript",
      chooseGo:"Los →"
    }
  };
  for(const K in SUBJECT_I18N) Object.assign(i18n[K], SUBJECT_I18N[K]);

  /* ---------- baby voice + silly lines ---------- */
  const FUN_I18N = {
    en: {
      funnyBtn:"😂 Say something funny",
      funny:["You are a superstar!","High five, little hero!","Wow! My hat just flew off!","Boing! You got it!","Even the fox says wow!","My brain just did a happy dance!","You are smarter than a sleepy snail!","Oops! The fox ate my homework. Just kidding!","Tiny steps make a big brain!","High five! Or low five? You pick!"]
    },
    ru: {
      funnyBtn:"😂 Скажи что-то смешное",
      funny:["Ты — суперзвезда!","Давай пять, герой!","Вау! Моя шляпа улетела!","Бух! У тебя получилось!","Даже лисёнок сказал вау!","Мой мозг сейчас танцует!","Ты умнее сонной улитки!","Ой! Лисёнок съел мою домашку. Шучу!","Маленькие шаги — большая умная голова!","Давай пять! Или низкий пять? Выбирай!"]
    },
    ar: {
      funnyBtn:"😂 قل شيئًا مضحكًا",
      funny:["أنت نجم ساطع!","خمسة عالي، يا بطل!","واو! طارت قبعتي!","بونغ! نجحت!","حتى الثعلب قال واو!","دماغي يرقص الآن!","أنت أذكى من حلزون نعسان!","أوه! الثعلب أكل واجبي. أمزح!","الخطوات الصغيرة تصنع عقلاً كبيرًا!","خمسة عالي! أو منخفضة؟ أنت تختار!"]
    },
    es: {
      funnyBtn:"😂 Di algo gracioso",
      funny:["¡Eres una estrella!","¡Choca esos cinco!","¡Guau! Se me voló el sombrero!","¡Pum! Lo lograste!","¡Hasta el zorro dice guau!","¡Mi cerebro está bailando!","¡Eres más listo que un caracol dormido!","¡Ups! La zorra se comió mi tarea. ¡Broma!","Pasos pequeños, cerebro grande.","¡Choca cinco! ¿O abajo? ¡Tú eliges!"]
    },
    fr: {
      funnyBtn:"😂 Dis quelque chose de drôle",
      funny:["Tu es une star !","Tope-là, petit héros !","Waouh ! Mon chapeau s'est envolé !","Bing ! Tu as réussi !","Même le renard dit waouh !","Mon cerveau fait la danse du bonheur !","Tu es plus malin qu'un escargot endormi !","Oups ! Le renard a mangé mes devoirs. Je plaisante !","Petits pas, grand cerveau !","Tope-là ! Ou en bas ? Tu choisis !"]
    },
    de: {
      funnyBtn:"😂 Sag was Lustiges",
      funny:["Du bist ein Superstar!","Gib mir fünf, kleiner Held!","Wow! Mein Hut ist weggeflogen!","Peng! Du hast es geschafft!","Sogar der Fuchs sagt wow!","Mein Gehirn tanzt gerade!","Du bist schlauer als eine schlafende Schnecke!","Hoppla! Der Fuchs hat meine Hausaufgaben gegessen. Spaß!","Kleine Schritte, großes Gehirn!","Gib mir fünf! Oder unten fünf? Du wählst!"]
    }
  };
  for(const K in FUN_I18N) Object.assign(i18n[K], FUN_I18N[K]);

  /* Scratch Studio nav label (all 6 languages) */
  const navScratchLabel = {
    en:{navScratch:"🧩 Create"},
    ru:{navScratch:"🧩 Создай"},
    ar:{navScratch:"🧩 اصنع"},
    es:{navScratch:"🧩 Crea"},
    fr:{navScratch:"🧩 Crée"},
    de:{navScratch:"🧩 Erfinde"}
  };
  for(const PK in navScratchLabel){ if(i18n[PK]) Object.assign(i18n[PK], navScratchLabel[PK]); }

  window.CR_CONTENT = {i18n, tutorials, worlds, reference, mineActions};
})();
