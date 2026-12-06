/* Green Frog Kids - simple coding games for kids. Free, no tracking. */
(function(){
  "use strict";

  const CONTACT = {
    email: "markobosh5@gmail.com",
    telegram: "@abc_1_23",
    telegramUrl: "https://t.me/abc_1_23"
  };

  const I18N = {
    en: {
      navHome:"Home", navWorlds:"Worlds", navLab:"Code Lab", navParents:"For parents",
      tag:"Ages 6–11 · 12 worlds · 6 languages · Free",
      heroTitle:"Learn to code with animal friends!",
      heroLead:"Play mini games, then try three separate labs: Blocks, Python and JavaScript. Finish with a fun exam. No sign-up.",
      startBtn:"Start playing →", labBtn:"Open Code Lab",
      worldsTitle:"Coding worlds", worldsSub:"Each world teaches one big idea. Play, quiz, collect stars.",
      back:"Back",
      labTitle:"Code Lab", labSub:"Drag blocks to give commands. See the same idea in JavaScript and Python.",
      run:"▶ Run", clear:"Clear", demo:"Load demo", stage:"Stage",
      labNote:"Same logic, different languages. This is how real programmers think.",
      certTitle:"Certificate", certSub:"Get 4 or 5 stars in every world to unlock.",
      certLocked:"🔒 Finish all 6 worlds with 4+ stars to unlock.",
      certAward:"Certificate of Coding", certThis:"This says that", certName:"write your name",
      certDid:"completed all 12 coding worlds.", print:"Print certificate",
      parentsTitle:"For parents & teachers", parentsSub:"Free, safe, and made for learning.",
      safeTitle:"Safe for kids", safe1:"No accounts, no ads, no tracking.", safe2:"Progress stays only in this browser.", safe3:"10–15 minutes a day with a grown-up nearby.",
      learnTitle:"What kids learn", learn1:"Sequences, loops, conditions, variables, events, functions.", learn2:"How the same idea looks in blocks, JavaScript and Python.", learn3:"Problem solving: try, test, fix.",
      contactTitle:"Contact", liNote:"(send your LinkedIn link to replace this)", coming:"Paid courses and printable packs are coming later. App link after publish.",
      footer:"Made for young coders. Free to use and share for learning.",
      concept:"Idea", tryIt:"Try it", quiz:"Quick quiz", next:"Next", check:"Check", great:"Great job!", tryAgain:"Try again", correct:"Correct!", notYet:"Not quite, try again.",
      score:"Score", stars:"Stars", locked:"Locked", open:"Open",
      worldLocked:"🔒 Finish world {n} first — get 4★ in its quiz.",
      say:"say", move:"move", repeat:"repeat", times:"times", if:"if", else:"else", start:"when start", click:"when click"
    },
    ru: {
      navHome:"Главная", navWorlds:"Миры", navLab:"Лаборатория", navParents:"Родителям",
      tag:"6–11 лет · 12 миров · 6 языков · Бесплатно",
      heroTitle:"Учись программировать с друзьями-зверятами!",
      heroLead:"Играй в мини-игры, потом пробуй три лаборатории: блоки, Python и JavaScript. В конце — весёлый экзамен. Без регистрации.",
      startBtn:"Начать игру →", labBtn:"Открыть лабораторию",
      worldsTitle:"Миры кода", worldsSub:"Каждый мир учит одной важной идее. Играй, отвечай и собирай звёзды.",
      back:"Назад",
      labTitle:"Лаборатория кода", labSub:"Перетаскивай блоки, чтобы дать команды. Смотри одну идею на JavaScript и Python.",
      run:"▶ Запуск", clear:"Очистить", demo:"Пример", stage:"Сцена",
      labNote:"Одна логика — разные языки. Так думают программисты.",
      certTitle:"Сертификат", certSub:"Набери 4 или 5 звёзд в каждом мире, чтобы открыть.",
      certLocked:"🔒 Пройди все 6 миров на 4+ звезды, чтобы открыть.",
      certAward:"Сертификат юного программиста", certThis:"Этот сертификат получает", certName:"напиши имя",
      certDid:"за прохождение всех 12 миров кода.", print:"Распечатать",
      parentsTitle:"Родителям и учителям", parentsSub:"Бесплатно, безопасно и полезно.",
      safeTitle:"Безопасно для детей", safe1:"Нет аккаунтов, рекламы и слежки.", safe2:"Прогресс хранится только в этом браузере.", safe3:"10–15 минут в день рядом со взрослым.",
      learnTitle:"Чему учатся дети", learn1:"Последовательности, циклы, условия, переменные, события, функции.", learn2:"Как одна идея выглядит в блоках, JavaScript и Python.", learn3:"Решение задач: пробуй, проверяй, исправляй.",
      contactTitle:"Контакты", liNote:"(пришлите ссылку на LinkedIn, чтобы заменить)", coming:"Платные курсы и наборы для печати появятся позже. Ссылка на приложение после публикации.",
      footer:"Сделано для юных программистов. Бесплатно для обучения.",
      concept:"Идея", tryIt:"Попробуй", quiz:"Мини-викторина", next:"Дальше", check:"Проверить", great:"Отлично!", tryAgain:"Попробуй ещё", correct:"Верно!", notYet:"Почти, попробуй ещё.",
      score:"Счёт", stars:"Звёзды", locked:"Закрыто", open:"Открыть",
      worldLocked:"🔒 Сначала пройди мир {n} — набери 4★ в викторине.",
      say:"сказать", move:"двигать", repeat:"повторить", times:"раз", if:"если", else:"иначе", start:"при старте", click:"при клике"
    },
    ar: {
      navHome:"الرئيسية", navWorlds:"العوالم", navLab:"مختبر الكود", navParents:"للأهل",
      tag:"6–11 سنة · 12 عوالم · 6 لغات · مجاني",
      heroTitle:"تعلّم البرمجة مع أصدقاء الحيوانات!",
      heroLead:"العب ألعابًا صغيرة، ثم جرّب ثلاثة مختبرات منفصلة: الكتل وPython وJavaScript. أنهِ بامتحان ممتع. بدون تسجيل.",
      startBtn:"ابدأ اللعب ←", labBtn:"افتح المختبر",
      worldsTitle:"عوالم البرمجة", worldsSub:"كل عالم يعلّم فكرة واحدة. العب، أجب، واجمع النجوم.",
      back:"رجوع",
      labTitle:"مختبر الكود", labSub:"اسحب القطع لإعطاء الأوامر. شاهد الفكرة نفسها في JavaScript وPython.",
      run:"▶ تشغيل", clear:"مسح", demo:"مثال", stage:"المسرح",
      labNote:"نفس المنطق بلغات مختلفة. هكذا يفكر المبرمجون.",
      certTitle:"الشهادة", certSub:"احصل على 4 أو 5 نجوم في كل عالم للفتح.",
      certLocked:"🔒 أكمل العوالم الستة بـ 4 نجوم أو أكثر للفتح.",
      certAward:"شهادة البرمجة", certThis:"هذه الشهادة تُمنح لـ", certName:"اكتب اسمك",
      certDid:"لإكمال جميع عوالم البرمجة الاثني عشر.", print:"طباعة الشهادة",
      parentsTitle:"للأهل والمعلمين", parentsSub:"مجاني وآمن ومفيد للتعلّم.",
      safeTitle:"آمن للأطفال", safe1:"لا حسابات، لا إعلانات، لا تتبع.", safe2:"التقدم محفوظ في هذا المتصفح فقط.", safe3:"10–15 دقيقة يوميًا مع شخص كبير قريب.",
      learnTitle:"ماذا يتعلم الأطفال", learn1:"التسلسل، الحلقات، الشروط، المتغيرات، الأحداث، الدوال.", learn2:"كيف تبدو الفكرة نفسها في القطع وJavaScript وPython.", learn3:"حل المشكلات: جرّب، اختبر، أصلح.",
      contactTitle:"تواصل", liNote:"(أرسل رابط LinkedIn لاستبداله)", coming:"دورات مدفوعة وملفات للطباعة قريبًا. رابط التطبيق بعد النشر.",
      footer:"صُمّم للمبرمجين الصغار. مجاني للتعلم والمشاركة.",
      concept:"الفكرة", tryIt:"جرّب", quiz:"اختبار سريع", next:"التالي", check:"تحقق", great:"عمل رائع!", tryAgain:"حاول مرة أخرى", correct:"صحيح!", notYet:"ليس تمامًا، حاول مرة أخرى.",
      score:"النتيجة", stars:"النجوم", locked:"مغلق", open:"افتح",
      worldLocked:"🔒 أكمل العالم {n} أولاً — احصل على 4★ في الاختبار.",
      say:"قل", move:"تحرك", repeat:"كرر", times:"مرات", if:"إذا", else:"وإلا", start:"عند البدء", click:"عند النقر"
    },
    es: {
      navHome:"Inicio", navWorlds:"Mundos", navLab:"Laboratorio", navParents:"Para padres",
      tag:"6–11 años · 12 mundos · 6 idiomas · Gratis",
      heroTitle:"¡Aprende a programar con amigos animales!",
      heroLead:"Juega minijuegos, luego prueba tres laboratorios: bloques, Python y JavaScript. Termina con un examen divertido. Sin registro.",
      startBtn:"Empezar a jugar →", labBtn:"Abrir laboratorio",
      worldsTitle:"Mundos de código", worldsSub:"Cada mundo enseña una idea. Juega, responde y gana estrellas.",
      back:"Volver",
      labTitle:"Laboratorio de código", labSub:"Arrastra bloques para dar órdenes. Mira la misma idea en JavaScript y Python.",
      run:"▶ Ejecutar", clear:"Borrar", demo:"Demo", stage:"Escenario",
      labNote:"La misma lógica, distintos lenguajes. Así piensan los programadores.",
      certTitle:"Certificado", certSub:"Consigue 4 o 5 estrellas en cada mundo para desbloquearlo.",
      certLocked:"🔒 Termina los 6 mundos con 4+ estrellas para desbloquear.",
      certAward:"Certificado de programación", certThis:"Este certificado es para", certName:"escribe tu nombre",
      certDid:"por completar los 12 mundos de código.", print:"Imprimir",
      parentsTitle:"Para padres y docentes", parentsSub:"Gratis, seguro y educativo.",
      safeTitle:"Seguro para niños", safe1:"Sin cuentas, sin anuncios, sin rastreo.", safe2:"El progreso se guarda solo en este navegador.", safe3:"10–15 minutos al día con un adulto cerca.",
      learnTitle:"Qué aprenden", learn1:"Secuencias, bucles, condiciones, variables, eventos, funciones.", learn2:"Cómo se ve la misma idea en bloques, JavaScript y Python.", learn3:"Resolver problemas: probar, revisar, corregir.",
      contactTitle:"Contacto", liNote:"(envía tu enlace de LinkedIn para cambiarlo)", coming:"Cursos de pago y material imprimible llegarán más tarde. Enlace de la app tras la publicación.",
      footer:"Hecho para jóvenes programadores. Gratis para aprender.",
      concept:"Idea", tryIt:"Pruébalo", quiz:"Mini prueba", next:"Siguiente", check:"Comprobar", great:"¡Muy bien!", tryAgain:"Inténtalo otra vez", correct:"¡Correcto!", notYet:"Casi, inténtalo otra vez.",
      score:"Puntos", stars:"Estrellas", locked:"Bloqueado", open:"Abrir",
      worldLocked:"🔒 Termina primero el mundo {n}: consigue 4★ en el quiz.",
      say:"decir", move:"mover", repeat:"repetir", times:"veces", if:"si", else:"sino", start:"al iniciar", click:"al hacer clic"
    },
    fr: {
      navHome:"Accueil", navWorlds:"Mondes", navLab:"Labo", navParents:"Parents",
      tag:"6–11 ans · 12 mondes · 6 langues · Gratuit",
      heroTitle:"Apprends à coder avec des amis animaux !",
      heroLead:"Joue à des mini-jeux, puis essaie trois labos : blocs, Python et JavaScript. Termine par un examen amusant. Sans inscription.",
      startBtn:"Commencer →", labBtn:"Ouvrir le labo",
      worldsTitle:"Mondes du code", worldsSub:"Chaque monde enseigne une grande idée. Joue, réponds, gagne des étoiles.",
      back:"Retour",
      labTitle:"Labo de code", labSub:"Glisse des blocs pour donner des ordres. Vois la même idée en JavaScript et Python.",
      run:"▶ Lancer", clear:"Effacer", demo:"Démo", stage:"Scène",
      labNote:"Même logique, langages différents. C’est ainsi que pensent les programmeurs.",
      certTitle:"Certificat", certSub:"Obtiens 4 ou 5 étoiles dans chaque monde pour débloquer.",
      certLocked:"🔒 Termine les 6 mondes avec 4+ étoiles pour débloquer.",
      certAward:"Certificat de code", certThis:"Ce certificat est décerné à", certName:"écris ton prénom",
      certDid:"pour avoir terminé les 12 mondes du code.", print:"Imprimer",
      parentsTitle:"Pour les parents et enseignants", parentsSub:"Gratuit, sûr et éducatif.",
      safeTitle:"Sûr pour les enfants", safe1:"Pas de compte, pas de pub, pas de suivi.", safe2:"La progression reste dans ce navigateur.", safe3:"10–15 minutes par jour avec un adulte.",
      learnTitle:"Ce que les enfants apprennent", learn1:"Séquences, boucles, conditions, variables, événements, fonctions.", learn2:"La même idée en blocs, JavaScript et Python.", learn3:"Résoudre des problèmes : essayer, tester, corriger.",
      contactTitle:"Contact", liNote:"(envoie ton lien LinkedIn pour le remplacer)", coming:"Cours payants et fiches à imprimer plus tard. Lien de l'appli après publication.",
      footer:"Fait pour les jeunes codeurs. Gratuit pour apprendre.",
      concept:"Idée", tryIt:"Essaie", quiz:"Petit quiz", next:"Suivant", check:"Vérifier", great:"Bravo !", tryAgain:"Réessaie", correct:"Correct !", notYet:"Pas tout à fait, réessaie.",
      score:"Score", stars:"Étoiles", locked:"Verrouillé", open:"Ouvrir",
      worldLocked:"🔒 Termine d’abord le monde {n} : obtiens 4★ au quiz.",
      say:"dire", move:"bouger", repeat:"répéter", times:"fois", if:"si", else:"sinon", start:"au démarrage", click:"au clic"
    },
    de: {
      navHome:"Start", navWorlds:"Welten", navLab:"Code-Labor", navParents:"Für Eltern",
      tag:"6–11 Jahre · 12 Welten · 6 Sprachen · Kostenlos",
      heroTitle:"Lerne Programmieren mit Tierfreunden!",
      heroLead:"Spiele Minispiele, dann probiere drei Labore: Bausteine, Python und JavaScript. Zum Schluss eine spaßige Prüfung. Ohne Anmeldung.",
      startBtn:"Jetzt spielen →", labBtn:"Labor öffnen",
      worldsTitle:"Code-Welten", worldsSub:"Jede Welt lehrt eine große Idee. Spiele, antworte, sammle Sterne.",
      back:"Zurück",
      labTitle:"Code-Labor", labSub:"Ziehe Blöcke, um Befehle zu geben. Sieh dieselbe Idee in JavaScript und Python.",
      run:"▶ Start", clear:"Löschen", demo:"Demo", stage:"Bühne",
      labNote:"Gleiche Logik, verschiedene Sprachen. So denken Programmierer.",
      certTitle:"Zertifikat", certSub:"Sammle 4 oder 5 Sterne in jeder Welt, um es freizuschalten.",
      certLocked:"🔒 Schließe alle 6 Welten mit 4+ Sternen ab.",
      certAward:"Programmier-Zertifikat", certThis:"Dieses Zertifikat erhält", certName:"Name eingeben",
      certDid:"für das Abschließen aller 12 Code-Welten.", print:"Drucken",
      parentsTitle:"Für Eltern und Lehrkräfte", parentsSub:"Kostenlos, sicher und lehrreich.",
      safeTitle:"Sicher für Kinder", safe1:"Keine Konten, keine Werbung, kein Tracking.", safe2:"Fortschritt bleibt nur in diesem Browser.", safe3:"10–15 Minuten pro Tag mit einem Erwachsenen.",
      learnTitle:"Was Kinder lernen", learn1:"Abläufe, Schleifen, Bedingungen, Variablen, Ereignisse, Funktionen.", learn2:"Wie dieselbe Idee in Blöcken, JavaScript und Python aussieht.", learn3:"Probleme lösen: probieren, prüfen, verbessern.",
      contactTitle:"Kontakt", liNote:"(sende deinen LinkedIn-Link zum Ersetzen)", coming:"Bezahlte Kurse und Druckvorlagen kommen später. App-Link nach der Veröffentlichung.",
      footer:"Für junge Programmierer gemacht. Kostenlos zum Lernen.",
      concept:"Idee", tryIt:"Probier es", quiz:"Mini-Quiz", next:"Weiter", check:"Prüfen", great:"Super!", tryAgain:"Nochmal", correct:"Richtig!", notYet:"Noch nicht ganz, versuch es nochmal.",
      score:"Punkte", stars:"Sterne", locked:"Gesperrt", open:"Öffnen",
      worldLocked:"🔒 Schließe zuerst Welt {n} ab — 4★ im Quiz schaffen.",
      say:"sagen", move:"bewegen", repeat:"wiederhole", times:"mal", if:"wenn", else:"sonst", start:"beim Start", click:"beim Klick"
    }
  };

  const WORLDS = [
    { id:"seq", emoji:"🐰", art:"bunny",
      name:{en:"Sequence",ru:"Последовательность",ar:"التسلسل",es:"Secuencia",fr:"Séquence",de:"Ablauf"},
      desc:{en:"Put steps in the right order.",ru:"Расставь шаги по порядку.",ar:"رتب الخطوات بالترتيب.",es:"Pon los pasos en orden.",fr:"Mets les étapes dans l’ordre.",de:"Bringe Schritte in die richtige Reihenfolge."},
      idea:{en:"A computer follows steps one by one, from top to bottom.",ru:"Компьютер выполняет шаги по одному, сверху вниз.",ar:"يتبع الحاسوب الخطوات واحدة تلو الأخرى من الأعلى إلى الأسفل.",es:"Una computadora sigue los pasos uno por uno, de arriba a abajo.",fr:"Un ordinateur suit les étapes une par une, de haut en bas.",de:"Ein Computer folgt Schritten nacheinander von oben nach unten."},
      activity:{type:"order", prompt:{en:"Tap the steps to help Bunny eat breakfast in order:",ru:"Нажми шаги по порядку, чтобы Кролик позавтракал:",ar:"اضغط الخطوات بالترتيب لمساعدة الأرنب على تناول الفطور:",es:"Toca los pasos en orden para que Conejo desayune:",fr:"Appuie sur les étapes dans l’ordre pour le petit-déjeuner de Lapin :",de:"Tippe die Schritte in der richtigen Reihenfolge für Hasis Frühstück:"},
        items:{en:["Wake up","Wash face","Eat carrot","Brush teeth"],ru:["Проснуться","Умыться","Съесть морковку","Почистить зубы"],ar:["استيقظ","اغسل الوجه","كل الجزرة","نظف الأسنان"],es:["Despertar","Lavarse la cara","Comer zanahoria","Cepillarse los dientes"],fr:["Se réveiller","Se laver le visage","Manger une carotte","Se brosser les dents"],de:["Aufwachen","Gesicht waschen","Möhre essen","Zähne putzen"]}},
      quiz:[
         {q:{en:"A recipe is a...",ru:"Рецепт — это...",ar:"الوصفة هي...",es:"Una receta es...",fr:"Une recette est...",de:"Ein Rezept ist..."}, a:0, opts:{en:["📋 list of steps","🐛 bug","🎨 colour"],ru:["📋 список шагов","🐛 ошибка","🎨 цвет"],ar:["📋 قائمة خطوات","🐛 خطأ","🎨 لون"],es:["📋 lista de pasos","🐛 error","🎨 color"],fr:["📋 liste d'étapes","🐛 bug","🎨 couleur"],de:["📋 Schrittliste","🐛 Fehler","🎨 Farbe"]}},
        
         {q:{en:"What comes first in a program?",ru:"Что идёт первым в программе?",ar:"ما أول شيء في البرنامج؟",es:"¿Qué va primero en un programa?",fr:"Qu'est-ce qui vient en premier dans un programme ?",de:"Was kommt zuerst in einem Programm?"}, a:1, opts:{en:["⭐ Star","🏁 Start","💬 Say"],ru:["⭐ Звезда","🏁 Старт","💬 Скажи"],ar:["⭐ النجمة","🏁 البداية","💬 قل"],es:["⭐ Estrella","🏁 Inicio","💬 Di"],fr:["⭐ Étoile","🏁 Départ","💬 Dire"],de:["⭐ Stern","🏁 Start","💬 Sage"]}},
        
         {q:{en:"Which block makes the fox go right?",ru:"Какой блок двигает лисёнка вправо?",ar:"أي كتلة تحرّك الثعلب إلى اليمين؟",es:"¿Qué bloque mueve a la zorra a la derecha?",fr:"Quel bloc fait avancer le renard à droite ?",de:"Welcher Baustein bewegt den Fuchs nach rechts?"}, a:0, opts:{en:["➡","⬅","🔁"],ru:["➡","⬅","🔁"],ar:["➡","⬅","🔁"],es:["➡","⬅","🔁"],fr:["➡","⬅","🔁"],de:["➡","⬅","🔁"]}},
        
        {q:{en:"What is a sequence?",ru:"Что такое последовательность?",ar:"ما هو التسلسل؟",es:"¿Qué es una secuencia?",fr:"Qu’est-ce qu’une séquence ?",de:"Was ist ein Ablauf?"}, a:0, opts:{en:["Steps in order","Random pictures","A loud sound"],ru:["Шаги по порядку","Случайные картинки","Громкий звук"],ar:["خطوات بالترتيب","صور عشوائية","صوت عالٍ"],es:["Pasos en orden","Imágenes al azar","Un sonido fuerte"],fr:["Des étapes dans l’ordre","Des images au hasard","Un son fort"],de:["Schritte in Reihenfolge","Zufällige Bilder","Ein lauter Ton"]}},
        {q:{en:"Which comes first?",ru:"Что будет первым?",ar:"ماذا يأتي أولاً؟",es:"¿Qué va primero?",fr:"Qu’est-ce qui vient en premier ?",de:"Was kommt zuerst?"}, a:1, opts:{en:["Eat then cook","Wake up then eat","Sleep then wake"],ru:["Есть, потом готовить","Проснуться, потом есть","Спать, потом проснуться"],ar:["أكل ثم طبخ","استيقظ ثم كل","نم ثم استيقظ"],es:["Comer luego cocinar","Despertar luego comer","Dormir luego despertar"],fr:["Manger puis cuisiner","Se réveiller puis manger","Dormir puis se réveiller"],de:["Essen dann kochen","Aufwachen dann essen","Schlafen dann aufwachen"]}},
        {q:{en:"If steps are mixed up, the result can be…",ru:"Если шаги перепутаны, результат может быть…",ar:"إذا اختلطت الخطوات، قد تكون النتيجة…",es:"Si los pasos están mezclados, el resultado puede ser…",fr:"Si les étapes sont mélangées, le résultat peut être…",de:"Wenn Schritte durcheinander sind, kann das Ergebnis…"}, a:2, opts:{en:["Perfect","Faster","Wrong"],ru:["Идеальным","Быстрее","Неправильным"],ar:["مثاليًا","أسرع","خطأ"],es:["Perfecto","Más rápido","Incorrecto"],fr:["Parfait","Plus rapide","Faux"],de:["Perfekt","Schneller","Falsch"]}},
        {q:{en:"Computers read code…",ru:"Компьютер читает код…",ar:"يقرأ الحاسوب الكود…",es:"La computadora lee el código…",fr:"L’ordinateur lit le code…",de:"Der Computer liest Code…"}, a:0, opts:{en:["Step by step","Only pictures","Backwards"],ru:["Шаг за шагом","Только картинки","Задом наперёд"],ar:["خطوة بخطوة","صور فقط","بالعكس"],es:["Paso a paso","Solo imágenes","Al revés"],fr:["Étape par étape","Seulement en images","À l’envers"],de:["Schritt für Schritt","Nur Bilder","Rückwärts"]}},
        {q:{en:"A recipe is like…",ru:"Рецепт похож на…",ar:"الوصفة تشبه…",es:"Una receta es como…",fr:"Une recette ressemble à…",de:"Ein Rezept ist wie…"}, a:1, opts:{en:["A game","A sequence","A color"],ru:["Игру","Последовательность","Цвет"],ar:["لعبة","تسلسل","لون"],es:["Un juego","Una secuencia","Un color"],fr:["Un jeu","Une séquence","Une couleur"],de:["Ein Spiel","Ein Ablauf","Eine Farbe"]}}
      ]
    },
    { id:"loop", emoji:"🐵", art:"monkey",
      name:{en:"Loops",ru:"Циклы",ar:"الحلقات",es:"Bucles",fr:"Boucles",de:"Schleifen"},
      desc:{en:"Repeat actions without writing them again.",ru:"Повторяй действия, не записывая их снова.",ar:"كرّر الأفعال دون كتابتها مرة أخرى.",es:"Repite acciones sin escribirlas otra vez.",fr:"Répète des actions sans les réécrire.",de:"Wiederhole Aktionen, ohne sie neu zu schreiben."},
      idea:{en:"A loop repeats the same action many times.",ru:"Цикл повторяет одно и то же действие много раз.",ar:"الحلقة تكرر نفس الفعل عدة مرات.",es:"Un bucle repite la misma acción muchas veces.",fr:"Une boucle répète la même action plusieurs fois.",de:"Eine Schleife wiederholt dieselbe Aktion viele Male."},
      activity:{type:"loop", prompt:{en:"Monkey wants to jump to the banana (3 jumps). Pick the right loop:",ru:"Обезьянке нужно 3 прыжка до банана. Выбери правильный цикл:",ar:"يريد القرد القفز إلى الموز (3 قفزات). اختر الحلقة الصحيحة:",es:"Mono quiere saltar a la banana (3 saltos). Elige el bucle correcto:",fr:"Singe veut sauter jusqu’à la banane (3 sauts). Choisis la bonne boucle :",de:"Affe will zur Banane springen (3 Sprünge). Wähle die richtige Schleife:"},
        choices:[
          {en:"Repeat jump 2 times",ru:"Повторить прыжок 2 раза",ar:"كرر القفز مرتين",es:"Repetir salto 2 veces",fr:"Répéter saut 2 fois",de:"Sprung 2-mal wiederholen",ok:false},
          {en:"Repeat jump 3 times",ru:"Повторить прыжок 3 раза",ar:"كرر القفز 3 مرات",es:"Repetir salto 3 veces",fr:"Répéter saut 3 fois",de:"Sprung 3-mal wiederholen",ok:true},
          {en:"Repeat jump 5 times",ru:"Повторить прыжок 5 раз",ar:"كرر القفز 5 مرات",es:"Repetir salto 5 veces",fr:"Répéter saut 5 fois",de:"Sprung 5-mal wiederholen",ok:false}
        ]},
      quiz:[
         {q:{en:"A loop is like a...",ru:"Цикл — это как...",ar:"الحلقة مثل...",es:"Un bucle es como...",fr:"Une boucle est comme...",de:"Eine Schleife ist wie..."}, a:0, opts:{en:["🎠 carousel","😴 sleeping cat","🍎 red apple"],ru:["🎠 карусель","😴 спящий кот","🍎 красное яблоко"],ar:["🎠 دائرة أرجوحة","😴 قط نائم","🍎 تفاحة حمراء"],es:["🎠 carrusel","😴 gato durmiendo","🍎 manzana roja"],fr:["🎠 manège","😴 chat qui dort","🍎 pomme rouge"],de:["🎠 Karussell","😴 schlafende Katze","🍎 roter Apfel"]}},
        
         {q:{en:"repeat 4 {move} makes...",ru:"повтори 4 {двигай} даёт...",ar:"كرّر 4 {تحرّك} يعطي...",es:"repetir 4 {mover} hace...",fr:"répéter 4 {marcher} fait...",de:"wiederhole 4 {gehe} macht..."}, a:2, opts:{en:["0 steps","1 step","4 steps"],ru:["0 шагов","1 шаг","4 шага"],ar:["0 خطوات","1 خطوة","4 خطوات"],es:["0 pasos","1 paso","4 pasos"],fr:["0 pas","1 pas","4 pas"],de:["0 Schritte","1 Schritt","4 Schritte"]}},
        
         {q:{en:"Which block repeats steps?",ru:"Какой блок повторяет шаги?",ar:"أي كتلة تكرّر الخطوات؟",es:"¿Qué bloque repite pasos?",fr:"Quel bloc répète les étapes ?",de:"Welcher Baustein wiederholt Schritte?"}, a:0, opts:{en:["🔁 repeat","➡ move","📦 score"],ru:["🔁 повтори","➡ двигай","📦 счёт"],ar:["🔁 كرّر","➡ تحرّك","📦 نقاط"],es:["🔁 repetir","➡ mover","📦 puntos"],fr:["🔁 répéter","➡ marcher","📦 score"],de:["🔁 wiederhole","➡ gehe","📦 Punktestand"]}},
        
        {q:{en:"A loop is used to…",ru:"Цикл нужен, чтобы…",ar:"تُستخدم الحلقة لـ…",es:"Un bucle sirve para…",fr:"Une boucle sert à…",de:"Eine Schleife dient dazu…"}, a:1, opts:{en:["Stop code","Repeat actions","Delete files"],ru:["Остановить код","Повторять действия","Удалять файлы"],ar:["إيقاف الكود","تكرار الأفعال","حذف الملفات"],es:["Parar el código","Repetir acciones","Borrar archivos"],fr:["Arrêter le code","Répéter des actions","Supprimer des fichiers"],de:["Code stoppen","Aktionen wiederholen","Dateien löschen"]}},
        {q:{en:"Repeat 4 times means…",ru:"«Повторить 4 раза» значит…",ar:"«كرر 4 مرات» يعني…",es:"«Repetir 4 veces» significa…",fr:"«Répéter 4 fois» veut dire…",de:"„4-mal wiederholen“ heißt…"}, a:0, opts:{en:["Do it 4 times","Do it once","Do it never"],ru:["Сделать 4 раза","Сделать 1 раз","Никогда не делать"],ar:["افعلها 4 مرات","افعلها مرة واحدة","لا تفعلها أبدًا"],es:["Hacerlo 4 veces","Hacerlo una vez","No hacerlo nunca"],fr:["Le faire 4 fois","Le faire une fois","Ne jamais le faire"],de:["4-mal machen","1-mal machen","Nie machen"]}},
        {q:{en:"Loops make code…",ru:"Циклы делают код…",ar:"الحلقات تجعل الكود…",es:"Los bucles hacen el código…",fr:"Les boucles rendent le code…",de:"Schleifen machen Code…"}, a:2, opts:{en:["Longer","Slower","Shorter and easier"],ru:["Длиннее","Медленнее","Короче и проще"],ar:["أطول","أبطأ","أقصر وأسهل"],es:["Más largo","Más lento","Más corto y fácil"],fr:["Plus long","Plus lent","Plus court et facile"],de:["Länger","Langsamer","Kürzer und einfacher"]}},
        {q:{en:"Clap, clap, clap is like…",ru:"Хлоп, хлоп, хлоп — это как…",ar:"صفق، صفق، صفق يشبه…",es:"Aplaudir, aplaudir, aplaudir es como…",fr:"Clap, clap, clap, c’est comme…",de:"Klatsch, klatsch, klatsch ist wie…"}, a:1, opts:{en:["A variable","A loop","A bug"],ru:["Переменная","Цикл","Ошибка"],ar:["متغير","حلقة","خطأ"],es:["Una variable","Un bucle","Un error"],fr:["Une variable","Une boucle","Un bug"],de:["Eine Variable","Eine Schleife","Ein Fehler"]}},
        {q:{en:"Which is a loop?",ru:"Где цикл?",ar:"أيٌّ منها حلقة؟",es:"¿Cuál es un bucle?",fr:"Lequel est une boucle ?",de:"Was ist eine Schleife?"}, a:0, opts:{en:["Repeat 10 times","Say hello once","Turn off"],ru:["Повторить 10 раз","Сказать привет один раз","Выключить"],ar:["كرر 10 مرات","قل مرحبًا مرة واحدة","أطفئ"],es:["Repetir 10 veces","Decir hola una vez","Apagar"],fr:["Répéter 10 fois","Dire bonjour une fois","Éteindre"],de:["10-mal wiederholen","Einmal Hallo sagen","Ausschalten"]}}
      ]
    },
    { id:"cond", emoji:"🐱", art:"cat",
      name:{en:"Conditions",ru:"Условия",ar:"الشروط",es:"Condiciones",fr:"Conditions",de:"Bedingungen"},
      desc:{en:"Make choices: if this, then that.",ru:"Делай выбор: если так, то вот так.",ar:"اتخذ قرارات: إذا كان كذا، فافعل كذا.",es:"Elige: si pasa esto, haz aquello.",fr:"Fais des choix : si ceci, alors cela.",de:"Triff Entscheidungen: wenn dies, dann das."},
      idea:{en:"A condition checks something. IF it is true, do one thing, ELSE do another.",ru:"Условие проверяет что-то. ЕСЛИ правда — делай одно, ИНАЧЕ — другое.",ar:"الشرط يفحص شيئًا. إذا كان صحيحًا افعل شيئًا، وإلا افعل شيئًا آخر.",es:"Una condición comprueba algo. SI es verdad, haz una cosa, SI NO, otra.",fr:"Une condition vérifie quelque chose. SI c’est vrai, fais une chose, SINON une autre.",de:"Eine Bedingung prüft etwas. WENN wahr, tu das eine, SONST das andere."},
      activity:{type:"cond", prompt:{en:"It is raining. What should Cat take?",ru:"Идёт дождь. Что взять Коту?",ar:"إنها تمطر. ماذا يجب أن يأخذ القط؟",es:"Está lloviendo. ¿Qué debe llevar Gato?",fr:"Il pleut. Que doit prendre Chat ?",de:"Es regnet. Was soll Katze nehmen?"},
        rain:true,
        choices:[
          {en:"Umbrella ☂️",ru:"Зонтик ☂️",ar:"مظلة ☂️",es:"Paraguas ☂️",fr:"Parapluie ☂️",de:"Regenschirm ☂️",ok:true},
          {en:"Sunglasses 🕶️",ru:"Солнечные очки 🕶️",ar:"نظارة شمسية 🕶️",es:"Gafas de sol 🕶️",fr:"Lunettes de soleil 🕶️",de:"Sonnenbrille 🕶️",ok:false}
        ]},
      quiz:[
         {q:{en:"Which block makes a choice?",ru:"Какой блок делает выбор?",ar:"أي كتلة تختار؟",es:"¿Qué bloque toma una decisión?",fr:"Quel bloc fait un choix ?",de:"Welcher Baustein trifft eine Entscheidung?"}, a:0, opts:{en:["❓ if","➡ move","🔁 repeat"],ru:["❓ если","➡ двигай","🔁 повтори"],ar:["❓ إذا","➡ تحرّك","🔁 كرّر"],es:["❓ si","➡ mover","🔁 repetir"],fr:["❓ si","➡ marcher","🔁 répéter"],de:["❓ wenn","➡ gehe","🔁 wiederhole"]}},
        
         {q:{en:"if / else asks...",ru:"если / иначе спрашивает...",ar:"إذا / وإلا يسأل...",es:"si / si no pregunta...",fr:"si / sinon demande...",de:"wenn / sonst fragt..."}, a:0, opts:{en:["✅❌ yes or no","🎂 your age","🎨 a colour"],ru:["✅❌ да или нет","🎂 твой возраст","🎨 цвет"],ar:["✅❌ نعم أو لا","🎂 عمرك","🎨 لون"],es:["✅❌ sí o no","🎂 tu edad","🎨 un color"],fr:["✅❌ oui ou non","🎂 ton âge","🎨 une couleur"],de:["✅❌ ja oder nein","🎂 dein Alter","🎨 eine Farbe"]}},
        
         {q:{en:"If it rains, take...",ru:"Если идёт дождь, возьми...",ar:"إذا مطرت، خذ...",es:"Si llueve, lleva...",fr:"S'il pleut, prends...",de:"Wenn es regnet, nimm..."}, a:2, opts:{en:["🔥 fire","🧦 socks","☂️ umbrella"],ru:["🔥 огонь","🧦 носки","☂️ зонт"],ar:["🔥 نار","🧦 جوارب","☂️ مظلة"],es:["🔥 fuego","🧦 calcetines","☂️ paraguas"],fr:["🔥 feu","🧦 chaussettes","☂️ parapluie"],de:["🔥 Feuer","🧦 Socken","☂️ Regenschirm"]}},
        
        {q:{en:"IF it rains, take umbrella. ELSE take…",ru:"ЕСЛИ дождь — взять зонтик. ИНАЧЕ взять…",ar:"إذا أمطرت خذ مظلة. وإلا خذ…",es:"SI llueve, lleva paraguas. SI NO, lleva…",fr:"S’IL pleut, prends un parapluie. SINON prends…",de:"WENN es regnet, nimm Schirm. SONST nimm…"}, a:1, opts:{en:["Snow","Sunglasses","Soup"],ru:["Снег","Очки от солнца","Суп"],ar:["ثلج","نظارة شمسية","حساء"],es:["Nieve","Gafas de sol","Sopa"],fr:["Neige","Lunettes de soleil","Soupe"],de:["Schnee","Sonnenbrille","Suppe"]}},
        {q:{en:"A condition asks a…",ru:"Условие задаёт…",ar:"الشرط يطرح…",es:"Una condición hace una…",fr:"Une condition pose une…",de:"Eine Bedingung stellt eine…"}, a:0, opts:{en:["Yes/No question","Song","Picture"],ru:["Вопрос да/нет","Песню","Картинку"],ar:["سؤال نعم/لا","أغنية","صورة"],es:["Pregunta sí/no","Canción","Imagen"],fr:["Question oui/non","Chanson","Image"],de:["Ja/Nein-Frage","Lied","Bild"]}},
        {q:{en:"IF hungry, eat. What if not hungry?",ru:"ЕСЛИ голоден — ешь. А если не голоден?",ar:"إذا كنت جائعًا فكل. ماذا لو لم تكن جائعًا؟",es:"SI tienes hambre, come. ¿Y si no?",fr:"SI tu as faim, mange. Et sinon ?",de:"WENN hungrig, iss. Und wenn nicht?"}, a:2, opts:{en:["Eat more","Cry","Do not eat"],ru:["Есть больше","Плакать","Не есть"],ar:["كل أكثر","ابكِ","لا تأكل"],es:["Comer más","Llorar","No comer"],fr:["Manger plus","Pleurer","Ne pas manger"],de:["Mehr essen","Weinen","Nicht essen"]}},
        {q:{en:"ELSE means…",ru:"ИНАЧЕ значит…",ar:"وإلا تعني…",es:"SI NO significa…",fr:"SINON veut dire…",de:"SONST bedeutet…"}, a:1, opts:{en:["Always","Otherwise","Never"],ru:["Всегда","В противном случае","Никогда"],ar:["دائمًا","خلاف ذلك","أبدًا"],es:["Siempre","De lo contrario","Nunca"],fr:["Toujours","Sinon/autrement","Jamais"],de:["Immer","Andernfalls","Nie"]}},
        {q:{en:"Which is a condition?",ru:"Где условие?",ar:"أيٌّ منها شرط؟",es:"¿Cuál es una condición?",fr:"Lequel est une condition ?",de:"Was ist eine Bedingung?"}, a:0, opts:{en:["IF score > 5","Repeat 3 times","Say hi"],ru:["ЕСЛИ счёт > 5","Повторить 3 раза","Сказать привет"],ar:["إذا النتيجة > 5","كرر 3 مرات","قل مرحبًا"],es:["SI puntos > 5","Repetir 3 veces","Decir hola"],fr:["SI score > 5","Répéter 3 fois","Dire salut"],de:["WENN Punkte > 5","3-mal wiederholen","Hallo sagen"]}}
      ]
    },
    { id:"var", emoji:"🐻", art:"bear",
      name:{en:"Variables",ru:"Переменные",ar:"المتغيرات",es:"Variables",fr:"Variables",de:"Variablen"},
      desc:{en:"Store a value that can change.",ru:"Храни значение, которое может меняться.",ar:"احفظ قيمة يمكن أن تتغير.",es:"Guarda un valor que puede cambiar.",fr:"Stocke une valeur qui peut changer.",de:"Speichere einen Wert, der sich ändern kann."},
      idea:{en:"A variable is like a box with a name. It holds a value, and the value can change.",ru:"Переменная — как коробка с именем. В ней лежит значение, и оно может меняться.",ar:"المتغير مثل صندوق له اسم. يحمل قيمة ويمكن أن تتغير.",es:"Una variable es como una caja con nombre. Guarda un valor y puede cambiar.",fr:"Une variable est comme une boîte avec un nom. Elle garde une valeur qui peut changer.",de:"Eine Variable ist wie eine Box mit Namen. Sie speichert einen Wert, der sich ändern kann."},
      activity:{type:"var", prompt:{en:"Bear needs 5 apples in the basket. Tap + to add apples until apples = 5.",ru:"Мишке нужно 5 яблок в корзине. Нажимай +, пока яблоки = 5.",ar:"يحتاج الدب إلى 5 تفاحات في السلة. اضغط + حتى التفاح = 5.",es:"Oso necesita 5 manzanas. Toca + hasta que manzanas = 5.",fr:"Ours a besoin de 5 pommes. Appuie sur + jusqu’à pommes = 5.",de:"Bär braucht 5 Äpfel. Tippe + bis Äpfel = 5."},
        target:5},
      quiz:[
         {q:{en:"Can you change a variable later?",ru:"Можно ли потом изменить переменную?",ar:"هل يمكنك تغيير المتغير لاحقًا؟",es:"¿Puedes cambiar una variable después?",fr:"Peux-tu changer une variable plus tard ?",de:"Kannst du eine Variable später ändern?"}, a:1, opts:{en:["❌ no","✅ yes","🗓️ only on Tuesday"],ru:["❌ нет","✅ да","🗓️ только во вторник"],ar:["❌ لا","✅ نعم","🗓️ يوم الثلاثاء فقط"],es:["❌ no","✅ sí","🗓️ solo el martes"],fr:["❌ non","✅ oui","🗓️ seulement le mardi"],de:["❌ nein","✅ ja","🗓️ nur am Dienstag"]}},
        
         {q:{en:"score = 5 stores...",ru:"счёт = 5 хранит...",ar:"النقاط = 5 يخزّن...",es:"puntos = 5 guarda...",fr:"score = 5 garde...",de:"Punktestand = 5 speichert..."}, a:1, opts:{en:["a cat","the number 5","nothing"],ru:["кота","число 5","ничего"],ar:["قطة","الرقم 5","لا شيء"],es:["un gato","el número 5","nada"],fr:["un chat","le nombre 5","rien"],de:["eine Katze","die Zahl 5","nichts"]}},
        
         {q:{en:"A variable is like...",ru:"Переменная — это как...",ar:"المتغير مثل...",es:"Una variable es como...",fr:"Une variable est comme...",de:"Eine Variable ist wie..."}, a:0, opts:{en:["📦 labelled box","🎩 hat","👟 shoe"],ru:["📦 коробка с надписью","🎩 шляпа","👟 ботинок"],ar:["📦 صندوق عليه ملصق","🎩 قبعة","👟 حذاء"],es:["📦 caja con etiqueta","🎩 sombrero","👟 zapato"],fr:["📦 boîte étiquetée","🎩 chapeau","👟 chaussure"],de:["📦 beschriftete Box","🎩 Hut","👟 Schuh"]}},
        
        {q:{en:"A variable stores…",ru:"Переменная хранит…",ar:"المتغير يخزن…",es:"Una variable guarda…",fr:"Une variable stocke…",de:"Eine Variable speichert…"}, a:0, opts:{en:["A value","A picture only","Nothing"],ru:["Значение","Только картинку","Ничего"],ar:["قيمة","صورة فقط","لا شيء"],es:["Un valor","Solo una imagen","Nada"],fr:["Une valeur","Seulement une image","Rien"],de:["Einen Wert","Nur ein Bild","Nichts"]}},
        {q:{en:"Score = 0, then +1. Score is now…",ru:"Счёт = 0, потом +1. Теперь счёт…",ar:"النتيجة = 0 ثم +1. النتيجة الآن…",es:"Puntos = 0, luego +1. Ahora puntos es…",fr:"Score = 0, puis +1. Le score est…",de:"Punkte = 0, dann +1. Jetzt sind es…"}, a:1, opts:{en:["0","1","10"],ru:["0","1","10"],ar:["0","1","10"],es:["0","1","10"],fr:["0","1","10"],de:["0","1","10"]}},
        {q:{en:"Can a variable change?",ru:"Может ли переменная меняться?",ar:"هل يمكن أن يتغير المتغير؟",es:"¿Puede cambiar una variable?",fr:"Une variable peut-elle changer ?",de:"Kann sich eine Variable ändern?"}, a:0, opts:{en:["Yes","No","Only on Sunday"],ru:["Да","Нет","Только в воскресенье"],ar:["نعم","لا","فقط يوم الأحد"],es:["Sí","No","Solo el domingo"],fr:["Oui","Non","Seulement dimanche"],de:["Ja","Nein","Nur sonntags"]}},
        {q:{en:"A variable is like…",ru:"Переменная похожа на…",ar:"المتغير يشبه…",es:"Una variable es como…",fr:"Une variable ressemble à…",de:"Eine Variable ist wie…"}, a:2, opts:{en:["A song","A cloud","A named box"],ru:["Песню","Облако","Коробку с именем"],ar:["أغنية","سحابة","صندوقًا له اسم"],es:["Una canción","Una nube","Una caja con nombre"],fr:["Une chanson","Un nuage","Une boîte nommée"],de:["Ein Lied","Eine Wolke","Eine Box mit Namen"]}},
        {q:{en:"Which is a variable?",ru:"Где переменная?",ar:"أيٌّ منها متغير؟",es:"¿Cuál es una variable?",fr:"Lequel est une variable ?",de:"Was ist eine Variable?"}, a:1, opts:{en:["Jump","apples = 5","The end"],ru:["Прыжок","яблоки = 5","Конец"],ar:["اقفز","تفاح = 5","النهاية"],es:["Saltar","manzanas = 5","Fin"],fr:["Sauter","pommes = 5","Fin"],de:["Springen","Äpfel = 5","Ende"]}}
      ]
    },
    { id:"evt", emoji:"🦜", art:"parrot",
      name:{en:"Events",ru:"События",ar:"الأحداث",es:"Eventos",fr:"Événements",de:"Ereignisse"},
      desc:{en:"Make things happen when something happens.",ru:"Делай действия, когда что-то происходит.",ar:"اجعل الأشياء تحدث عندما يحدث شيء.",es:"Haz que pasen cosas cuando algo ocurre.",fr:"Fais arriver des choses quand quelque chose se passe.",de:"Lass Dinge passieren, wenn etwas passiert."},
      idea:{en:"An event is a trigger: WHEN you click, press a key, or start, the code runs.",ru:"Событие — это триггер: КОГДА кликаешь, нажимаешь клавишу или стартуешь, код запускается.",ar:"الحدث هو مُحفّز: عندما تنقر أو تضغط أو تبدأ، يعمل الكود.",es:"Un evento es un disparador: CUANDO haces clic, pulsas o empiezas, el código se ejecuta.",fr:"Un événement est un déclencheur : QUAND tu cliques ou démarres, le code s’exécute.",de:"Ein Ereignis ist ein Auslöser: WENN du klickst oder startest, läuft der Code."},
      activity:{type:"event", prompt:{en:"Tap a button to trigger an event for Parrot:",ru:"Нажми кнопку, чтобы вызвать событие для Попугая:",ar:"اضغط زرًا لتشغيل حدث للببغاء:",es:"Toca un botón para activar un evento para Loro:",fr:"Appuie sur un bouton pour déclencher un événement pour Perroquet :",de:"Tippe einen Knopf, um ein Ereignis für Papagei auszulösen:"},
        buttons:[
          {en:"Say Hello",ru:"Сказать привет",ar:"قل مرحبًا",es:"Decir hola",fr:"Dire bonjour",de:"Hallo sagen",say:{en:"Hello! 👋",ru:"Привет! 👋",ar:"مرحبًا! 👋",es:"¡Hola! 👋",fr:"Bonjour ! 👋",de:"Hallo! 👋"}},
          {en:"Dance",ru:"Танцевать",ar:"ارقص",es:"Bailar",fr:"Danser",de:"Tanzen",say:{en:"Dance dance! 💃",ru:"Танцую! 💃",ar:"أرقص! 💃",es:"¡A bailar! 💃",fr:"Je danse ! 💃",de:"Tanz! 💃"}},
          {en:"Sing",ru:"Петь",ar:"غنّ",es:"Cantar",fr:"Chanter",de:"Singen",say:{en:"La la la! 🎵",ru:"Ля-ля-ля! 🎵",ar:"لا لا لا! 🎵",es:"¡La la la! 🎵",fr:"La la la ! 🎵",de:"La la la! 🎵"}}
        ]},
      quiz:[
         {q:{en:"You tap, the fox jumps. The tap is the...",ru:"Ты нажал, лисёнок прыгнул. Нажатие — это...",ar:"نقرت، فقفز الثعلب. النقرة هي...",es:"Tocas, la zorra salta. El toque es...",fr:"Tu tapes, le renard saute. Le tap est...",de:"Du tippst, der Fuchs springt. Der Tipp ist..."}, a:0, opts:{en:["⚡ event","🐛 bug","⭐ star"],ru:["⚡ событие","🐛 ошибка","⭐ звезда"],ar:["⚡ حدث","🐛 خطأ","⭐ نجمة"],es:["⚡ evento","🐛 error","⭐ estrella"],fr:["⚡ événement","🐛 bug","⭐ étoile"],de:["⚡ Ereignis","🐛 Fehler","⭐ Stern"]}},
        
         {q:{en:"Which block runs after a click?",ru:"Какой блок работает после клика?",ar:"أي كتلة تعمل بعد النقر؟",es:"¿Qué bloque corre tras un clic?",fr:"Quel bloc s'exécute après un clic ?",de:"Welcher Baustein läuft nach einem Klick?"}, a:1, opts:{en:["🏁 when start","🖱️ when clicked","⭐ finish"],ru:["🏁 при старте","🖱️ при клике","⭐ финиш"],ar:["🏁 عند البدء","🖱️ عند النقر","⭐ النهاية"],es:["🏁 al empezar","🖱️ al hacer clic","⭐ meta"],fr:["🏁 au départ","🖱️ au clic","⭐ arrivée"],de:["🏁 beim Start","🖱️ bei Klick","⭐ Ziel"]}},
        
         {q:{en:"An event is...",ru:"Событие — это...",ar:"الحدث هو...",es:"Un evento es...",fr:"Un événement est...",de:"Ein Ereignis ist..."}, a:0, opts:{en:["⚡ something that happens","✏️ a pencil","🍰 a cake"],ru:["⚡ то, что происходит","✏️ карандаш","🍰 торт"],ar:["⚡ شيء يحدث","✏️ قلم","🍰 كعكة"],es:["⚡ algo que pasa","✏️ un lápiz","🍰 un pastel"],fr:["⚡ quelque chose qui arrive","✏️ un crayon","🍰 un gâteau"],de:["⚡ etwas, das passiert","✏️ ein Stift","🍰 ein Kuchen"]}},
        
        {q:{en:"An event happens when…",ru:"Событие происходит, когда…",ar:"يحدث الحدث عندما…",es:"Un evento ocurre cuando…",fr:"Un événement arrive quand…",de:"Ein Ereignis passiert, wenn…"}, a:2, opts:{en:["Nothing happens","Code sleeps","Something triggers it"],ru:["Ничего не происходит","Код спит","Что-то его запускает"],ar:["لا يحدث شيء","الكود نائم","شيء يفعّله"],es:["No pasa nada","El código duerme","Algo lo activa"],fr:["Rien ne se passe","Le code dort","Quelque chose le déclenche"],de:["Nichts passiert","Code schläft","Etwas es auslöst"]}},
        {q:{en:"Clicking a button is…",ru:"Нажатие кнопки — это…",ar:"النقر على زر هو…",es:"Hacer clic en un botón es…",fr:"Cliquer sur un bouton est…",de:"Einen Knopf klicken ist…"}, a:0, opts:{en:["An event","A variable","A loop"],ru:["Событие","Переменная","Цикл"],ar:["حدث","متغير","حلقة"],es:["Un evento","Una variable","Un bucle"],fr:["Un événement","Une variable","Une boucle"],de:["Ein Ereignis","Eine Variable","Eine Schleife"]}},
        {q:{en:"WHEN game starts is…",ru:"КОГДА игра начинается — это…",ar:"عند بدء اللعبة هو…",es:"CUANDO empieza el juego es…",fr:"QUAND le jeu commence est…",de:"WENN das Spiel startet ist…"}, a:1, opts:{en:["A color","An event","A number"],ru:["Цвет","Событие","Число"],ar:["لون","حدث","رقم"],es:["Un color","Un evento","Un número"],fr:["Une couleur","Un événement","Un nombre"],de:["Eine Farbe","Ein Ereignis","Eine Zahl"]}},
        {q:{en:"Events make games…",ru:"События делают игры…",ar:"الأحداث تجعل الألعاب…",es:"Los eventos hacen los juegos…",fr:"Les événements rendent les jeux…",de:"Ereignisse machen Spiele…"}, a:0, opts:{en:["Interactive","Invisible","Silent"],ru:["Интерактивными","Невидимыми","Тихими"],ar:["تفاعلية","غير مرئية","صامتة"],es:["Interactivas","Invisibles","Silenciosas"],fr:["Interactifs","Invisibles","Silencieux"],de:["Interaktiv","Unsichtbar","Still"]}},
        {q:{en:"Pressing spacebar can…",ru:"Нажатие пробела может…",ar:"الضغط على مسافة يمكن أن…",es:"Pulsar espacio puede…",fr:"Appuyer sur espace peut…",de:"Leertaste drücken kann…"}, a:2, opts:{en:["Cook food","Paint walls","Trigger code"],ru:["Готовить еду","Красить стены","Запустить код"],ar:["يطبخ الطعام","يدهن الجدران","يشغّل الكود"],es:["Cocinar","Pintar paredes","Activar código"],fr:["Cuisiner","Peindre","Déclencher du code"],de:["Kochen","Wände streichen","Code auslösen"]}}
      ]
    },
    { id:"fn", emoji:"🐢", art:"turtle",
      name:{en:"Functions",ru:"Функции",ar:"الدوال",es:"Funciones",fr:"Fonctions",de:"Funktionen"},
      desc:{en:"Name a set of steps and reuse it.",ru:"Назови набор шагов и используй снова.",ar:"سمِّ مجموعة خطوات وأعد استخدامها.",es:"Nombra pasos y reutilízalos.",fr:"Nomme des étapes et réutilise-les.",de:"Benenne Schritte und nutze sie wieder."},
      idea:{en:"A function is a recipe with a name. You write it once, then use it many times.",ru:"Функция — это рецепт с именем. Пишешь один раз, используешь много раз.",ar:"الدالة وصفة لها اسم. تكتبها مرة وتستخدمها كثيرًا.",es:"Una función es una receta con nombre. La escribes una vez y la usas muchas veces.",fr:"Une fonction est une recette avec un nom. Tu l’écris une fois et l’utilises souvent.",de:"Eine Funktion ist ein Rezept mit Namen. Einmal schreiben, oft benutzen."},
      activity:{type:"fn", prompt:{en:"Turtle knows a function: wave() = wave hand + smile. Tap to call wave() twice:",ru:"Черепаха знает функцию: wave() = помахать + улыбнуться. Нажми, чтобы вызвать wave() дважды:",ar:"تعرف السلحفاة دالة: wave() = لوّح + ابتسم. اضغط لاستدعاء wave() مرتين:",es:"Tortuga conoce wave() = saludar + sonreír. Toca para llamar wave() dos veces:",fr:"Tortue connaît wave() = saluer + sourire. Appuie pour appeler wave() deux fois :",de:"Schildkröte kennt wave() = winken + lächeln. Tippe, um wave() zweimal aufzurufen:"},
        calls:2, action:{en:"👋 wave + 😊 smile",ru:"👋 махать + 😊 улыбка",ar:"👋 لوّح + 😊 ابتسم",es:"👋 saludar + 😊 sonreír",fr:"👋 saluer + 😊 sourire",de:"👋 winken + 😊 lächeln"}},
      quiz:[
         {q:{en:"Functions help you...",ru:"Функции помогают...",ar:"الدوال تساعدك...",es:"Las funciones te ayudan a...",fr:"Les fonctions t'aident à...",de:"Funktionen helfen dir,..."}, a:2, opts:{en:["🙈 lose code","🍽️ eat code","♻️ reuse code"],ru:["🙈 терять код","🍽️ есть код","♻️ использовать код снова"],ar:["🙈 تفقد الكود","🍽️ تأكل الكود","♻️ تعيد استخدام الكود"],es:["🙈 perder código","🍽️ comer código","♻️ reutilizar código"],fr:["🙈 perdre du code","🍽️ manger du code","♻️ réutiliser le code"],de:["🙈 Code verlieren","🍽️ Code essen","♻️ Code wiederverwenden"]}},
        
         {q:{en:"Calling wave() twice...",ru:"Вызвать wave() два раза...",ar:"استدعاء wave() مرتين...",es:"Llamar a wave() dos veces...",fr:"Appeler wave() deux fois...",de:"wave() zweimal aufrufen..."}, a:2, opts:{en:["waves once","breaks the fox","waves two times"],ru:["помшет один раз","сломает лисёнка","помшет два раза"],ar:["يلوّح مرة","يكسر الثعلب","يلوّح مرتين"],es:["saluda una vez","rompe la zorra","saluda dos veces"],fr:["salue une fois","casse le renard","salue deux fois"],de:["winkt einmal","zerbricht den Fuchs","winkt zweimal"]}},
        
         {q:{en:"A function is...",ru:"Функция — это...",ar:"الدالة هي...",es:"Una función es...",fr:"Une fonction est...",de:"Eine Funktion ist..."}, a:0, opts:{en:["📋 named recipe","🧸 broken toy","🔴 red ball"],ru:["📋 рецепт с именем","🧸 сломанная игрушка","🔴 красный мяч"],ar:["📋 وصفة باسم","🧸 لعبة مكسورة","🔴 كرة حمراء"],es:["📋 receta con nombre","🧸 juguete roto","🔴 pelota roja"],fr:["📋 recette nommée","🧸 jouet cassé","🔴 balle rouge"],de:["📋 benanntes Rezept","🧸 kaputtes Spielzeug","🔴 roter Ball"]}},
        
        {q:{en:"A function is…",ru:"Функция — это…",ar:"الدالة هي…",es:"Una función es…",fr:"Une fonction est…",de:"Eine Funktion ist…"}, a:1, opts:{en:["A mistake","A named set of steps","A color"],ru:["Ошибка","Именованный набор шагов","Цвет"],ar:["خطأ","مجموعة خطوات لها اسم","لون"],es:["Un error","Pasos con nombre","Un color"],fr:["Une erreur","Des étapes nommées","Une couleur"],de:["Ein Fehler","Benannte Schritte","Eine Farbe"]}},
        {q:{en:"Why use functions?",ru:"Зачем нужны функции?",ar:"لماذا نستخدم الدوال؟",es:"¿Para qué sirven las funciones?",fr:"Pourquoi utiliser des fonctions ?",de:"Warum Funktionen nutzen?"}, a:0, opts:{en:["Reuse code","Make bugs","Delete work"],ru:["Использовать код снова","Делать ошибки","Удалять работу"],ar:["إعادة استخدام الكود","صنع أخطاء","حذف العمل"],es:["Reutilizar código","Crear errores","Borrar trabajo"],fr:["Réutiliser le code","Créer des bugs","Supprimer le travail"],de:["Code wiederverwenden","Fehler machen","Arbeit löschen"]}},
        {q:{en:"Call a function means…",ru:"Вызвать функцию значит…",ar:"استدعاء الدالة يعني…",es:"Llamar una función significa…",fr:"Appeler une fonction veut dire…",de:"Eine Funktion aufrufen heißt…"}, a:2, opts:{en:["Erase it","Rename it","Use it now"],ru:["Стереть её","Переименовать","Использовать сейчас"],ar:["مسحها","إعادة تسميتها","استخدامها الآن"],es:["Borrarla","Renombrarla","Usarla ahora"],fr:["L’effacer","La renommer","L’utiliser maintenant"],de:["Löschen","Umbenennen","Jetzt benutzen"]}},
        {q:{en:"Write once, use many times — this is…",ru:"Написать один раз, использовать много — это…",ar:"اكتب مرة، استخدم كثيرًا — هذا…",es:"Escribir una vez, usar muchas — eso es…",fr:"Écrire une fois, utiliser souvent — c’est…",de:"Einmal schreiben, oft nutzen — das ist…"}, a:1, opts:{en:["A loop only","A function","A variable"],ru:["Только цикл","Функция","Переменная"],ar:["حلقة فقط","دالة","متغير"],es:["Solo un bucle","Una función","Una variable"],fr:["Seulement une boucle","Une fonction","Une variable"],de:["Nur eine Schleife","Eine Funktion","Eine Variable"]}},
        {q:{en:"dance() can be called…",ru:"dance() можно вызвать…",ar:"يمكن استدعاء dance()…",es:"dance() se puede llamar…",fr:"dance() peut être appelée…",de:"dance() kann man aufrufen…"}, a:0, opts:{en:["Many times","Never","Only once ever"],ru:["Много раз","Никогда","Только один раз в жизни"],ar:["عدة مرات","أبدًا","مرة واحدة فقط"],es:["Muchas veces","Nunca","Solo una vez"],fr:["Plusieurs fois","Jamais","Une seule fois"],de:["Oft","Nie","Nur einmal"]}}
      ]
    }
  ];

  /* merge extra content from content.js (new levels, tutorials, voice text) */
  const EXTRA = window.CR_CONTENT || {i18n:{}, tutorials:{}, worlds:[]};
  for(const LK in EXTRA.i18n){ if(I18N[LK]) Object.assign(I18N[LK], EXTRA.i18n[LK]); }
  WORLDS.push(...(EXTRA.worlds || []));
  const TUTORIALS = EXTRA.tutorials || {};
  const REFERENCE = EXTRA.reference || [];
  const MINE_ACTIONS = EXTRA.mineActions || {};
  const CORE_COUNT = 6;

  let lang = localStorage.getItem("cq_lang") || "en";
  if(!I18N[lang]) lang = "en";
  let soundEnabled = localStorage.getItem("cq_sound") !== "0";
  let progress = {};
  try{ progress = JSON.parse(localStorage.getItem("cq_progress")) || {}; }catch(e){ progress = {}; }
  function save(){ localStorage.setItem("cq_progress", JSON.stringify(progress)); localStorage.setItem("cq_lang", lang); }
  function t(key){ return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
  function wt(obj){ if(!obj) return ""; return obj[lang] || obj.en || ""; }

  const grid = document.getElementById("worldGrid");
  const playSection = document.getElementById("play");
  const playArea = document.getElementById("playArea");

  /* ---------- step-by-step guidance, voice praise and star effects ---------- */
  const speechLangs = {en:"en-US", ru:"ru-RU", ar:"ar-SA", es:"es-ES", fr:"fr-FR", de:"de-DE"};
  /* prefer a female voice so the "baby" voice is a girl, not a man */
  const FEMALE_NAME = /female|samantha|victoria|karen|zira|jenny|aria|serena|allison|susan|michelle|moira|tessa|fiona|kate|nora|lucy|google uk english female|google us english/i;
  let chosenVoice = null;
  function pickVoice(){
    if(!window.speechSynthesis || !window.speechSynthesis.getVoices) return;
    const voices = window.speechSynthesis.getVoices();
    if(!voices || !voices.length) return;
    const want = speechLangs[lang] || "en-US";
    chosenVoice = voices.find(v=>v.lang === want && FEMALE_NAME.test(v.name))
      || voices.find(v=>v.lang.slice(0,2) === want.slice(0,2) && FEMALE_NAME.test(v.name))
      || null;
  }
  if(window.speechSynthesis){
    pickVoice();
    if(window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
  }
  let audioCtx = null;
  function getAudio(){
    if(!soundEnabled) return null;
    try{
      if(!audioCtx){ const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return null; audioCtx = new AC(); }
      if(audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    }catch(e){ return null; }
  }
  function chime(ok){
    const ac = getAudio(); if(!ac) return;
    try{
      const o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      const now = ac.currentTime;
      o.type = "sine";
      o.frequency.setValueAtTime(ok ? 660 : 260, now);
      if(ok) o.frequency.exponentialRampToValueAtTime(990, now + 0.12);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (ok ? 0.3 : 0.16));
      o.start(now); o.stop(now + (ok ? 0.32 : 0.18));
    }catch(e){}
  }
  function speak(text){
    if(!soundEnabled || !window.speechSynthesis) return;
    try{
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = speechLangs[lang] || "en-US";
      if(chosenVoice) u.voice = chosenVoice;
      u.rate = 0.9; u.pitch = chosenVoice ? 1.55 : 1.85; u.volume = 1;
      window.speechSynthesis.speak(u);
    }catch(e){}
  }
  function pick(arr){ return (arr && arr.length) ? arr[Math.floor(Math.random()*arr.length)] : ""; }
  function funnyLine(){
    const lines = (I18N[lang] && I18N[lang].funny) || I18N.en.funny || [];
    return pick(lines) || pick((I18N[lang] && I18N[lang].praise) || I18N.en.praise);
  }
  function starBurst(anchor){
    const layer = document.getElementById("fxLayer"); if(!layer) return;
    let x = window.innerWidth/2, y = window.innerHeight/2;
    if(anchor && anchor.getBoundingClientRect){
      const r = anchor.getBoundingClientRect();
      x = r.left + r.width/2; y = r.top + r.height/2;
    }
    for(let i=0;i<5;i++){
      const s = document.createElement("span");
      s.className = "fx-star"; s.textContent = "⭐";
      s.style.left = (x + (Math.random()*100-50)) + "px";
      s.style.top = (y + (Math.random()*30-15)) + "px";
      s.style.animationDelay = (i*70) + "ms";
      layer.appendChild(s);
      setTimeout(()=>s.remove(), 1500);
    }
  }
  function celebrate(ok, anchor){
    chime(ok);
    if(ok){
      starBurst(anchor);
      const praise = funnyLine();
      if(praise) speak(praise);
    }
  }
  function applySoundBtn(){
    const b = document.getElementById("soundToggle"); if(!b) return;
    b.textContent = soundEnabled ? ((I18N[lang]&&I18N[lang].soundOn)||"🔊 Sound") : ((I18N[lang]&&I18N[lang].soundOff)||"🔇 Muted");
    b.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
  }

  const guideState = {open:false, steps:[], i:0, title:"", onDone:null};
  function showGuide(steps, title, onDone){
    if(!steps || !steps.length) return;
    guideState.steps = steps; guideState.i = 0; guideState.title = title || "";
    guideState.onDone = onDone || null; guideState.open = true;
    document.getElementById("guideOverlay").hidden = false;
    renderGuide();
  }
  function closeGuide(){
    guideState.open = false;
    document.getElementById("guideOverlay").hidden = true;
    const cb = guideState.onDone; guideState.onDone = null;
    if(cb) cb();
  }
  function renderGuide(){
    if(!guideState.open) return;
    const s = guideState.steps[guideState.i]; if(!s) return;
    document.getElementById("guideTitle").textContent = guideState.title;
    document.getElementById("guideEmoji").textContent = s.e || "⭐";
    document.getElementById("guideStepTitle").textContent = s.t || "";
    document.getElementById("guideStepText").textContent = s.d || "";
    const dots = document.getElementById("guideDots"); dots.innerHTML = "";
    guideState.steps.forEach((_,i)=>{ const d=document.createElement("span"); d.className="guide-dot"+(i===guideState.i?" on":""); dots.appendChild(d); });
    document.getElementById("guidePrev").textContent = t("prev");
    document.getElementById("guideSkip").textContent = t("skip");
    document.getElementById("guideNext").textContent = (guideState.i === guideState.steps.length-1) ? t("letsGo") : t("next");
  }
  function guideNext(){
    if(guideState.i < guideState.steps.length-1){ guideState.i++; renderGuide(); chime(true); }
    else closeGuide();
  }
  function guidePrev(){ if(guideState.i>0){ guideState.i--; renderGuide(); } }
  function maybeOnboard(){
    if(!localStorage.getItem("cq_onboarded")){
      showGuide((I18N[lang] && I18N[lang].ob) || I18N.en.ob, t("welcomeTitle"), ()=>{ localStorage.setItem("cq_onboarded","1"); });
    }
  }

  /* ---------- two doors: English or Coding (first visit) ---------- */
  function showChooser(){
    const el = document.getElementById("chooseOverlay"); if(el) el.hidden = false;
  }
  function initChooser(){
    const el = document.getElementById("chooseOverlay");
    if(!el || PAGE_LAB || PAGE_GUIDE) return false;
    if(location.hash) return false;
    if(localStorage.getItem("cq_subject")) return false;
    const forced = new URLSearchParams(location.search).get("subject");
    if(forced === "code" || forced === "english") return false;
    el.hidden = false;
    return true;
  }
  const englishDoor = document.getElementById("chooseEnglish");
  if(englishDoor) englishDoor.addEventListener("click", ()=>{
    localStorage.setItem("cq_subject","english");
    window.location.href = "english.html";
  });
  const codeDoor = document.getElementById("chooseCode");
  if(codeDoor) codeDoor.addEventListener("click", ()=>{
    localStorage.setItem("cq_subject","code");
    const el = document.getElementById("chooseOverlay"); if(el) el.hidden = true;
    maybeOnboard();
  });
  const switchBtn = document.getElementById("chooseSwitch");
  if(switchBtn) switchBtn.addEventListener("click", showChooser);

  function renderHow(){
    const box = document.getElementById("howGrid"); if(!box) return;
    const steps = (I18N[lang] && I18N[lang].ob) || I18N.en.ob || [];
    box.innerHTML = "";
    steps.slice(0,3).forEach((s,i)=>{
      const c = document.createElement("div"); c.className = "how-card";
      c.innerHTML = `<span class="how-num">${i+1}</span><div class="how-emoji">${s.e}</div><h3>${s.t}</h3><p>${s.d}</p>`;
      box.appendChild(c);
    });
  }
  function renderLearn(){
    const box = document.getElementById("learnGrid"); if(!box) return;
    box.innerHTML = "";
    REFERENCE.forEach(r=>{
      const c = document.createElement("article"); c.className = "learn-card";
      c.innerHTML = `<div class="learn-emoji">${r.emoji}</div>
        <h3>${wt(r.title)}</h3>
        <p class="learn-what">${wt(r.what)}</p>
        <div class="learn-code"><div><span class="label">Python</span><pre>${r.py}</pre></div><div><span class="label">JavaScript</span><pre>${r.js}</pre></div></div>
        <button class="btn btn-ghost btn-small learn-try" type="button">${t("tryIt")} →</button>`;
      c.querySelector(".learn-try").addEventListener("click", ()=>{
        const idx = WORLDS.findIndex(w=>w.id === r.world);
        if(idx >= 0){ openWorld(idx, true); }
      });
      box.appendChild(c);
    });
  }
  function renderTutorial(w){
    const steps = TUTORIALS[w.id] || [];
    const body = document.getElementById("tutBody"), acts = document.getElementById("tutActions"), cnt = document.getElementById("tutCount");
    if(!body || !acts) return;
    if(!steps.length){ body.textContent = wt(w.idea); acts.innerHTML = ""; if(cnt) cnt.textContent = ""; return; }
    let i = 0;
    function show(){
      const s = steps[i];
      body.innerHTML = `<div class="tut-emoji">${s.e}</div><div><h4>${wt(s.t)}</h4><p>${wt(s.d)}</p></div>`;
      if(cnt) cnt.textContent = (i+1) + " / " + steps.length;
      acts.innerHTML = "";
      if(i>0){
        const b=document.createElement("button"); b.type="button"; b.className="btn btn-ghost btn-small"; b.textContent=t("prev");
        b.addEventListener("click", ()=>{ i--; show(); }); acts.appendChild(b);
      }
      const n=document.createElement("button"); n.type="button"; n.className="btn btn-primary btn-small";
      n.textContent = (i === steps.length-1) ? t("letsGo") : t("next");
      n.addEventListener("click", ()=>{
        chime(true);
        if(i < steps.length-1){ i++; show(); }
        else { const a=document.getElementById("activity"); if(a) a.scrollIntoView({behavior:"smooth", block:"center"}); }
      });
      acts.appendChild(n);
    }
    show();
  }

  /* ---------- write-it-myself: tiny safe command parser (no eval, multilingual) ---------- */
  const MINE_ALIASES = {
    en:{say:["say","print","console.log"],move:["move","go","walk","step"],repeat:["repeat","for"],score:["score","set"]},
    ru:{say:["скажи","print","say"],move:["двигай","иди","шагай","move"],repeat:["повтори","repeat","for"],score:["счёт","счет","score","set"]},
    ar:{say:["قل","print","say"],move:["تحرك","امشِ","امشي","move"],repeat:["كرر","repeat","for"],score:["النقاط","نقاط","score","set"]},
    es:{say:["di","decir","print","say"],move:["mueve","mover","ve","camina","move"],repeat:["repite","repetir","repeat","for"],score:["puntos","puntaje","score","set"]},
    fr:{say:["dis","dire","print","say"],move:["bouge","bouger","vas","marche","move"],repeat:["répète","repeter","repeat","for"],score:["points","score","set"]},
    de:{say:["sage","sagen","print","say"],move:["gehe","gehen","bewege","lauf","move"],repeat:["wiederhole","wiederholen","repeat","for"],score:["punkte","punktestand","score","set"]}
  };
  const MINE_DIRS = {
    en:{right:["right","r"],left:["left","l"],up:["up","u"],down:["down","d"]},
    ru:{right:["направо","вправо","right"],left:["налево","влево","left"],up:["вверх","up"],down:["вниз","down"]},
    ar:{right:["يميناً","يمين","right"],left:["يساراً","يسار","left"],up:["أعلى","فوق","up"],down:["أسفل","تحت","down"]},
    es:{right:["derecha","right"],left:["izquierda","left"],up:["arriba","up"],down:["abajo","down"]},
    fr:{right:["droite","right"],left:["gauche","left"],up:["haut","up"],down:["bas","down"]},
    de:{right:["rechts","right"],left:["links","left"],up:["hoch","oben","up"],down:["runter","unten","down"]}
  };
  function canonMine(line){
    const A = MINE_ALIASES[lang] || MINE_ALIASES.en, low = String(line||"").toLowerCase();
    for(const canon in A){
      for(const a of A[canon]){
        const al = a.toLowerCase();
        if(low.indexOf(al) === 0) return canon + String(line).slice(al.length);
      }
    }
    return String(line||"");
  }
  function canonDir(d){
    const D = MINE_DIRS[lang] || MINE_DIRS.en, v = String(d||"").trim().toLowerCase();
    for(const canon in D){ if(D[canon].some(a=>a.toLowerCase() === v)) return canon; }
    return v;
  }
  function dirWord(d){
    const D = MINE_DIRS[lang] || MINE_DIRS.en;
    return (D[d] && D[d][0]) || d;
  }
  function cleanMineText(s){
    return String(s||"").trim().replace(/^['"`]/,"").replace(/['"`]$/,"").replace(/;$/,"").trim();
  }
  function mineLine(line){
    line = canonMine(String(line||"").trim().replace(/;$/,"").trim());
    if(!line || /^(#|\/\/)/.test(line)) return null;
    let m;
    if((m = line.match(/^say(?:\s+|\s*\(\s*)(.+?)\s*\)?$/i))) return {t:"say", v:cleanMineText(m[1])};
    if((m = line.match(/^move(?:\s+|\s*\(\s*)(.+?)\s*\)?$/i))){
      const dir = canonDir(cleanMineText(m[1]));
      return ["right","left","up","down"].indexOf(dir) >= 0 ? {t:"move", v:dir} : {t:"bad", v:line};
    }
    if((m = line.match(/^(?:score|set(?:\s+score)?)\s*(?:=|\()?\s*(\d+)\s*\)?$/i))){
      return {t:"set", v:Math.min(99,Number(m[1]))};
    }
    const actions = MINE_ACTIONS[lang] || MINE_ACTIONS.en || {};
    if((m = line.match(/^([a-z_]+)\s*(?:\((.*)\))?$/i))){
      const name = m[1].toLowerCase(), arg = cleanMineText(m[2]||"");
      if(name === "take"){
        const low = arg.toLowerCase();
        if(low.indexOf("umbrella") >= 0) return {t:"say", v:"☂️ " + arg};
        if(low.indexOf("sun") >= 0) return {t:"say", v:"🕶️ " + arg};
        if(low.indexOf("crown") >= 0) return {t:"say", v:"👑 " + arg};
        return {t:"say", v:"🎁 " + (arg || "item")};
      }
      if(actions[name]) return {t:"say", v:actions[name]};
      return {t:"bad", v:line};
    }
    return {t:"bad", v:line};
  }
  function parseMine(src){
    const cmds = [], stack = [], skipped = [];
    function parentOfTop(){
      if(!stack.length) return cmds;
      const p = stack[stack.length-1];
      return p.elseOn ? p.elseBody : p.body;
    }
    function closeTop(){
      const top = stack.pop(); if(!top) return;
      const parent = parentOfTop();
      if(top.kind === "if"){
        (top.truthy ? top.body : top.elseBody).forEach(c=>parent.push(Object.assign({},c)));
        return;
      }
      for(let i=0;i<top.times;i++) top.body.forEach(c=>parent.push(Object.assign({},c)));
    }
    String(src||"").split(/\r?\n/).forEach(raw=>{
      if(!raw.trim() || /^\s*(#|\/\/)/.test(raw.trim())) return;
      const indent = ((raw.match(/^\s*/)||[""])[0].replace(/\t/g,"  ")).length;
      const line = canonMine(raw.trim().replace(/;$/,"").trim());
      if(/^end\b/i.test(line)){ if(stack.length) closeTop(); return; }
      if(/^else\b/i.test(line)){
        if(stack.length && stack[stack.length-1].kind === "if") stack[stack.length-1].elseOn = true;
        return;
      }
      while(stack.length && indent <= stack[stack.length-1].indent) closeTop();
      if(/^if\b/i.test(line)){
        const cond = line.replace(/^if\b/i,"").replace(/:\s*$/,"").toLowerCase();
        const truthy = /(apple|sun|true|yes|ok|да|верно|نعم|صحيح|sí|si|oui|ja|1)/.test(cond);
        stack.push({kind:"if", indent, truthy, body:[], elseBody:[], elseOn:false});
        return;
      }
      const target = parentOfTop();
      let m;
      if((m = line.match(/^(?:repeat|for\s+\w+\s+in\s+range\()\s*(\d+)\)?(?:\s*times)?\s*:?\s*(.*)$/i))){
        const times = Math.min(10, Math.max(1, Number(m[1])||1)), inline = m[2].trim();
        if(inline){
          const c = mineLine(inline);
          if(!c || c.t === "bad"){ skipped.push(inline); return; }
          for(let i=0;i<times;i++) target.push(Object.assign({},c));
        } else stack.push({kind:"repeat", indent, times, body:[], elseOn:false});
        return;
      }
      const c = mineLine(line);
      if(!c || c.t === "bad"){ skipped.push(line); return; }
      target.push(c);
    });
    while(stack.length) closeTop();
    cmds.skipped = skipped;
    return {cmds, skipped, error:""};
  }
  function initPractice(w){
    const area = document.getElementById("mineCode"), btn = document.getElementById("mineRun");
    if(!area || !btn) return;
    const msg = document.getElementById("mineMsg"), log = document.getElementById("mineLog");
    const actor = document.getElementById("mineActor"), target = document.getElementById("mineTarget");
    const idx = Math.max(0, WORLDS.indexOf(w));
    const steps = 2 + (idx % 3), targetX = steps * 22;
    if(target){ target.style.left = "calc(50% + " + targetX + "px)"; target.style.top = "50%"; }
    let mineFree = false;
    const wrap = area.closest(".write-card");
    const fbtn = document.getElementById("mineFree");
    const fsub = document.getElementById("mineFreeSub");
    const goalLine = document.getElementById("mineGoalLine");
    if(fbtn) fbtn.addEventListener("click", ()=>{
      mineFree = !mineFree;
      fbtn.textContent = mineFree ? t("freeMissions") : t("freePlay");
      if(wrap) wrap.classList.toggle("free-on", mineFree);
      if(fsub) fsub.hidden = !mineFree;
      if(goalLine) goalLine.hidden = mineFree;
      if(target) target.hidden = mineFree;
      msg.textContent = ""; log.textContent = t("mineLog");
      actor.style.transform = "translate(0px,0px)";
      chime(true);
    });
    btn.addEventListener("click", async ()=>{
      msg.textContent = ""; log.textContent = t("mineLog");
      if(!area.value.trim()){ msg.textContent = t("mineEmpty"); msg.style.color = "#b3214a"; chime(false); return; }
      const parsed = parseMine(area.value);
      if(!parsed.cmds.length){ msg.textContent = t("mineEmpty"); msg.style.color = "#b3214a"; chime(false); return; }
      const note = (parsed.skipped && parsed.skipped.length) ? " " + t("skippedLine").replace("{x}", parsed.skipped.length) : "";
      let x=0, y=0, won=false;
      actor.style.transform = "translate(0px,0px)";
      for(const c of parsed.cmds){
        if(c.t === "say"){ log.textContent = t("stageSay") + " " + c.v; }
        else if(c.t === "move"){
          const step = 22;
          if(c.v === "right") x = Math.min(88, x+step);
          if(c.v === "left") x = Math.max(-88, x-step);
          if(c.v === "up") y = Math.min(28, y+step);
          if(c.v === "down") y = Math.max(-28, y-step);
          actor.style.transform = "translate(" + x + "px," + y + "px)";
          log.textContent = t("stageMove") + " " + dirWord(c.v);
          if(!mineFree && x === targetX && y === 0){ won = true; break; }
        }
        else if(c.t === "set"){ log.textContent = t("stageScore") + c.v; }
        await sleep(330);
      }
      if(mineFree){
        msg.textContent = t("codeDone").replace("{n}", parsed.cmds.length) + " 🌟" + note;
        msg.style.color = "#0c7a55";
        celebrate(true, actor);
      } else if(won){
        msg.textContent = t("mineWin").replace("{n}", parsed.cmds.length) + note;
        msg.style.color = "#0c7a55";
        celebrate(true, actor);
      } else {
        msg.textContent = t("mineRetry") + note;
        msg.style.color = "#b3214a";
        chime(false);
      }
    });
    document.getElementById("mineHint").addEventListener("click", ()=>{
      const example = (w.code && w.code.py) ? w.code.py : pyExample(w);
      msg.textContent = t("mineHint") + "\n" + example;
      msg.style.color = "#3450d6";
      chime(true);
    });
    document.getElementById("mineAnswer").addEventListener("click", ()=>{
      const A = MINE_ALIASES[lang] || MINE_ALIASES.en;
      msg.textContent = t("answerIs") + "\nrepeat " + steps + "\n  " + A.move[0] + " " + dirWord("right");
      msg.style.color = "#3450d6";
      chime(true);
    });
    document.getElementById("mineClear").addEventListener("click", ()=>{
      area.value = ""; msg.textContent = ""; log.textContent = t("mineLog");
      actor.style.transform = "translate(0px,0px)";
    });
  }

  document.getElementById("guideClose").addEventListener("click", closeGuide);
  document.getElementById("guideSkip").addEventListener("click", closeGuide);
  document.getElementById("guideNext").addEventListener("click", guideNext);
  document.getElementById("guidePrev").addEventListener("click", guidePrev);
  document.getElementById("guideOverlay").addEventListener("click", (e)=>{ if(e.target && e.target.id === "guideOverlay") closeGuide(); });
  document.getElementById("soundToggle").addEventListener("click", ()=>{
    soundEnabled = !soundEnabled;
    localStorage.setItem("cq_sound", soundEnabled ? "1" : "0");
    applySoundBtn();
    if(soundEnabled) speak(funnyLine());
  });
  const funnyBtn = document.getElementById("funnyBtn");
  if(funnyBtn) funnyBtn.addEventListener("click", ()=>{
    chime(true); starBurst(funnyBtn); speak(funnyLine());
  });
  document.getElementById("helpBtn").addEventListener("click", ()=>showGuide((I18N[lang]&&I18N[lang].ob)||I18N.en.ob, t("welcomeTitle")));
  document.getElementById("labGuideBtn").addEventListener("click", ()=>showGuide((I18N[lang]&&I18N[lang].labSteps)||I18N.en.labSteps, t("labTitle")));

  function applyLang(){
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => { const k=el.getAttribute("data-i18n"); if(I18N[lang]&&I18N[lang][k]) el.textContent = I18N[lang][k]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { const k=el.getAttribute("data-i18n-placeholder"); if(I18N[lang]&&I18N[lang][k]) el.placeholder = I18N[lang][k]; });
    document.getElementById("langSelect").value = lang;
    renderHow();
    renderLearn();
    applySoundBtn();
    renderGrid();
    renderCert();
    renderExam();
    renderAllMissions();
    renderStickers();
    renderMiniStickers();
    ["lab","pythonLab","jsLab","obbyLab"].forEach(updateBugStatus);
    if(typeof PAGE_GUIDE !== "undefined" && PAGE_GUIDE) renderParentGuide();
    if(currentWorld !== null) openWorld(currentWorld, false);
    applyBlocklyLocale();
    if(guideState.open) renderGuide();
    save();
  }

  function starStr(n){ n = n||0; return "★".repeat(n) + "☆".repeat(5-n); }

  /* first two worlds are always open; each next one needs 4★ in the quiz before it */
  function worldPassed(i){ return (progress[WORLDS[i].id]||0) >= 4; }
  function worldOpen(i){ return i <= 1 || worldPassed(i-1); }

  function renderGrid(){
    grid.innerHTML = "";
    WORLDS.forEach((w,i)=>{
      const n = progress[w.id] || 0;
      const open = worldOpen(i);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "world-card" + (open ? "" : " world-locked");
      if(!open) card.disabled = true;
      card.innerHTML = `<div class="wc-top"><div class="emoji">${w.emoji}</div><div><span class="level-tag">${t("level")} ${i+1}</span><h3>${wt(w.name)}</h3></div><span class="wc-lock">${open?"":"🔒"}</span></div>
        <p>${wt(w.desc)}</p><div class="stars" aria-label="${n} stars">${starStr(n)}</div>`
        + (open ? "" : `<p class="wc-lock-note">${t("worldLocked").replace("{n}", i)}</p>`);
      card.addEventListener("click", ()=>openWorld(i, true));
      grid.appendChild(card);
    });
  }

  let currentWorld = null;
  function openWorld(i, scroll){
    if(i < 0 || i >= WORLDS.length || !worldOpen(i)) return;
    currentWorld = i;
    const w = WORLDS[i];
    playSection.hidden = false;
    playArea.innerHTML = "";
    const card = document.createElement("div");
    card.className = "puzzle-card";
    card.innerHTML = `<h2>${w.emoji} ${wt(w.name)}</h2>
      <div class="concept"><strong>${t("concept")}:</strong> ${wt(w.idea)}</div>
      <div class="tutorial-card">
        <div class="tut-head"><span>📚 ${t("tutorial")}</span><span id="tutCount" class="tut-count"></span></div>
        <div id="tutBody" class="tut-step"></div>
        <div id="tutActions" class="tut-actions"></div>
      </div>
      <h3>${t("tryIt")}</h3>
      <div id="activity"></div>
      <hr style="border:none;border-top:1px solid #e3e8f7;margin:22px 0">
      <h3>${t("quiz")}</h3>
      <div id="quiz"></div>
      <div class="code-snippet"><div><span class="label">Blocks</span><pre>${blockExample(w)}</pre></div><div><span class="label">Python</span><pre>${pyExample(w)}</pre></div><div><span class="label">JavaScript</span><pre>${jsExample(w)}</pre></div></div>
      <div class="write-card">
        <div class="write-head"><span>✍️ ${t("writeTitle")}</span><span class="write-tip">${t("mineTip")}</span></div>
        <p>${t("writeSub")}</p>
        <p id="mineFreeSub" class="tiny free-sub" data-i18n="freeSub" hidden></p>
        <textarea id="mineCode" dir="auto" spellcheck="false" placeholder="${t("writePlaceholder").replace(/\n/g, "&#10;")}"></textarea>
        <p id="mineGoalLine" style="font-weight:900;color:#0f6b45;margin:0 0 8px">🎯 ${t("mineGoal")}</p>
        <div class="write-actions">
          <button id="mineRun" class="btn btn-primary btn-small" type="button">${t("runMine")}</button>
          <button id="mineFree" class="btn btn-free btn-small" type="button">🌟 ${t("freePlay")}</button>
          <button id="mineHint" class="btn btn-ghost btn-small" type="button">${t("hint")}</button>
          <button id="mineAnswer" class="btn btn-ghost btn-small" type="button">${t("showAnswer")}</button>
          <button id="mineClear" class="btn btn-ghost btn-small" type="button">${t("clearMine")}</button>
        </div>
        <div class="mine-stage"><span id="mineTarget">⭐</span><span id="mineActor">🦊</span><div id="mineLog">${t("mineLog")}</div></div>
        <div id="mineMsg" class="puzzle-msg"></div>
      </div>`;
    playArea.appendChild(card);
    renderTutorial(w);
    renderActivity(w);
    renderQuiz(w);
    initPractice(w);
    if(scroll) playSection.scrollIntoView({behavior:"smooth", block:"start"});
  }

  function blockExample(w){
    if(w.code && w.code.block) return wt(w.code.block);
    const m = {
      seq:{en:"1) Wake up\n2) Wash face\n3) Eat",ru:"1) Проснуться\n2) Умыться\n3) Поесть",ar:"1) استيقظ\n2) اغسل الوجه\n3) كل",es:"1) Despertar\n2) Lavarse\n3) Comer",fr:"1) Se réveiller\n2) Se laver\n3) Manger",de:"1) Aufwachen\n2) Waschen\n3) Essen"},
      loop:{en:"repeat 3 times\n  jump",ru:"повторить 3 раза\n  прыжок",ar:"كرر 3 مرات\n  اقفز",es:"repetir 3 veces\n  saltar",fr:"répéter 3 fois\n  sauter",de:"3-mal wiederholen\n  springen"},
      cond:{en:"if raining\n  take umbrella\nelse\n  take sunglasses",ru:"если дождь\n  взять зонтик\nиначе\n  взять очки",ar:"إذا تمطر\n  خذ مظلة\nوإلا\n  خذ نظارة",es:"si llueve\n  paraguas\nsino\n  gafas",fr:"si pluie\n  parapluie\nsinon\n  lunettes",de:"wenn Regen\n  Schirm\nsonst\n  Brille"},
      var:{en:"set apples to 0\napples = apples + 1",ru:"яблоки = 0\nяблоки = яблоки + 1",ar:"تفاح = 0\nتفاح = تفاح + 1",es:"manzanas = 0\nmanzanas = manzanas + 1",fr:"pommes = 0\npommes = pommes + 1",de:"Äpfel = 0\nÄpfel = Äpfel + 1"},
      evt:{en:"when button clicked\n  say \"Hello\"",ru:"при клике\n  сказать \"Привет\"",ar:"عند النقر\n  قل \"مرحبًا\"",es:"al hacer clic\n  decir \"Hola\"",fr:"au clic\n  dire \"Bonjour\"",de:"beim Klick\n  sagen \"Hallo\""},
      fn:{en:"function wave()\n  wave hand\n  smile\nwave()\nwave()",ru:"функция wave()\n  махать\n  улыбаться\nwave()\nwave()",ar:"دالة wave()\n  لوّح\n  ابتسم\nwave()\nwave()",es:"función wave()\n  saludar\n  sonreír\nwave()\nwave()",fr:"fonction wave()\n  saluer\n  sourire\nwave()\nwave()",de:"Funktion wave()\n  winken\n  lächeln\nwave()\nwave()"}
    };
    return wt(m[w.id]||{en:""});
  }
  function pyExample(w){
    if(w.code && w.code.py) return w.code.py;
    const m={seq:"wake_up()\nwash_face()\neat()", loop:"for i in range(3):\n    jump()", cond:"if raining:\n    take('umbrella')\nelse:\n    take('sunglasses')", var:"apples = 0\napples = apples + 1", evt:"def on_click():\n    say('Hello')", fn:"def wave():\n    wave_hand()\n    smile()\n\nwave()\nwave()"};
    return m[w.id]||"";
  }
  function jsExample(w){
    if(w.code && w.code.js) return w.code.js;
    const m={seq:"wakeUp();\nwashFace();\neat();", loop:"for (let i = 0; i < 3; i++) {\n  jump();\n}", cond:"if (raining) {\n  take('umbrella');\n} else {\n  take('sunglasses');\n}", var:"let apples = 0;\napples = apples + 1;", evt:"button.on('click', () => {\n  say('Hello');\n});", fn:"function wave() {\n  waveHand();\n  smile();\n}\nwave();\nwave();"};
    return m[w.id]||"";
  }

  function renderActivity(w){
    const box = document.getElementById("activity");
    box.innerHTML = `<p><strong>${wt(w.activity.prompt)}</strong></p>`;
    const area = document.createElement("div");
    const msg = document.createElement("div");
    msg.className = "puzzle-msg";

    if(w.activity.type === "order"){
      const items = wt(w.activity.items).slice();
      const picked = [];
      const pool = items.map((text, idx)=>({text, idx})).sort(()=>Math.random()-0.5);
      const chosen = document.createElement("div"); chosen.className="order-list";
      const opts = document.createElement("div"); opts.className="opts";
      function redraw(){
        opts.innerHTML="";
        pool.forEach((it,p)=>{
          if(it.used) return;
          const b=document.createElement("button"); b.className="order-item"; b.type="button"; b.textContent=it.text;
          b.addEventListener("click", ()=>{ it.used=true; picked.push(it.idx); const c=document.createElement("span"); c.className="order-item"; c.textContent=it.text; chosen.appendChild(c); redraw(); if(picked.length===items.length) check(); });
          opts.appendChild(b);
        });
      }
      function check(){
        const ok = picked.every((v,i)=>v===i);
        msg.textContent = ok ? "✅ "+t("great") : "↺ "+t("tryAgain");
        msg.style.color = ok ? "#0c7a55" : "#b3214a";
        if(ok) celebrate(true, opts); else chime(false);
        if(!ok){ setTimeout(()=>{ picked.length=0; pool.forEach(x=>x.used=false); chosen.innerHTML=""; msg.textContent=""; redraw(); }, 900); }
      }
      area.appendChild(chosen); area.appendChild(opts); redraw();
    }
    else if(w.activity.type === "loop" || w.activity.type === "cond"){
      const opts = document.createElement("div"); opts.className="opts";
      w.activity.choices.forEach(ch=>{
        const b=document.createElement("button"); b.type="button"; b.className="opt"; b.textContent=wt(ch);
        b.addEventListener("click", ()=>{
          opts.querySelectorAll(".opt").forEach(x=>x.disabled=true);
          b.classList.add(ch.ok?"right":"wrong");
          msg.textContent = ch.ok ? "✅ "+t("correct") : "↺ "+t("notYet");
          msg.style.color = ch.ok ? "#0c7a55" : "#b3214a";
          if(ch.ok) celebrate(true, b); else chime(false);
          if(!ch.ok) setTimeout(()=>{ msg.textContent=""; renderActivity(w); }, 900);
        });
        opts.appendChild(b);
      });
      area.appendChild(opts);
    }
    else if(w.activity.type === "var"){
      let val = 0, done = false; const target = w.activity.target || 5;
      const row = document.createElement("div"); row.style.display="flex"; row.style.alignItems="center"; row.style.gap="12px"; row.style.flexWrap="wrap";
      const minus=document.createElement("button"); minus.className="btn btn-ghost btn-small"; minus.type="button"; minus.textContent="−";
      const plus=document.createElement("button"); plus.className="btn btn-primary btn-small"; plus.type="button"; plus.textContent="+";
      const show=document.createElement("div"); show.style.fontWeight="900"; show.style.fontSize="20px";
      function upd(){
        show.textContent = "🍎 apples = " + val;
        if(val===target){
          msg.textContent="✅ "+t("great")+" (apples = "+target+")"; msg.style.color="#0c7a55";
          if(!done){ done=true; celebrate(true, row); }
        }
        else { msg.textContent = val<target ? "" : "↺"; msg.style.color="#b3214a"; }
      }
      minus.addEventListener("click", ()=>{ if(val>0) val--; upd(); });
      plus.addEventListener("click", ()=>{ val++; upd(); });
      row.append(minus, show, plus); area.appendChild(row); upd();
    }
    else if(w.activity.type === "event"){
      const opts = document.createElement("div"); opts.className="opts";
      w.activity.buttons.forEach(btn=>{
        const b=document.createElement("button"); b.type="button"; b.className="opt"; b.textContent=wt(btn);
        b.addEventListener("click", ()=>{ msg.textContent="🦜 "+wt(btn.say); msg.style.color="#3450d6"; celebrate(true, b); });
        opts.appendChild(b);
      });
      area.appendChild(opts);
    }
    else if(w.activity.type === "fn"){
      let calls=0; const need=w.activity.calls||2;
      const out=document.createElement("div"); out.className="order-list"; out.style.minHeight="48px";
      const b=document.createElement("button"); b.type="button"; b.className="btn btn-primary btn-small"; b.textContent="Call wave()";
      b.addEventListener("click", ()=>{
        if(calls>=need) return;
        calls++;
        const chip=document.createElement("span"); chip.className="order-item"; chip.textContent="#"+calls+" "+wt(w.activity.action); out.appendChild(chip);
        if(calls===need){ msg.textContent="✅ "+t("great"); msg.style.color="#0c7a55"; b.disabled=true; celebrate(true, b); }
      });
      area.append(out,b);
    }

    box.appendChild(area);
    box.appendChild(msg);
  }

  function renderQuiz(w){
    const box = document.getElementById("quiz");
    let qi=0, score=0;
    function show(){
      if(qi>=w.quiz.length){ finish(); return; }
      const q = w.quiz[qi];
      box.innerHTML = `<p><strong>${qi+1}/${w.quiz.length}.</strong> ${wt(q.q)}</p>`;
      const opts=document.createElement("div"); opts.className="opts";
      wt(q.opts).forEach((text,idx)=>{
        const b=document.createElement("button"); b.type="button"; b.className="opt"; b.textContent=text;
        b.addEventListener("click", ()=>{
          opts.querySelectorAll(".opt").forEach(x=>x.disabled=true);
          const ok = idx===q.a;
          b.classList.add(ok?"right":"wrong");
          if(!ok){ opts.children[q.a].classList.add("right"); } else score++;
          if(ok) celebrate(true, b); else chime(false);
          setTimeout(()=>{ qi++; show(); }, ok?850:1100);
        });
        opts.appendChild(b);
      });
      box.appendChild(opts);
    }
    function finish(){
      if(score > (progress[w.id]||0)){ progress[w.id]=score; save(); }
      renderGrid(); renderCert();
      const good = score>=4;
      if(good) starBurst(box);
      box.innerHTML = `<p class="puzzle-msg" style="color:${good?'#0c7a55':'#b3214a'}">${good?t("great"):t("tryAgain")} ${t("score")}: ${score}/${w.quiz.length} — ${starStr(score)}</p>`;
      const again=document.createElement("button"); again.className="btn btn-ghost btn-small"; again.type="button"; again.textContent=t("tryAgain");
      again.addEventListener("click", ()=>{ qi=0; score=0; show(); });
      box.appendChild(again);
    }
    show();
  }

  function renderCert(){
    const done = WORLDS.slice(0, CORE_COUNT).every(w => (progress[w.id]||0) >= 4);
    document.getElementById("certLocked").hidden = done;
    document.getElementById("certCard").hidden = !done;
    if(done) document.getElementById("certDate").textContent = new Date().toLocaleDateString(lang==="en"?"en-GB":(lang||"en"), {day:"numeric",month:"long",year:"numeric"});
  }

  /* ---------- final exam: 2 questions from each core world ---------- */
  function renderExam(){
    const intro = document.getElementById("examIntro");
    const body = document.getElementById("examBody");
    const result = document.getElementById("examResult");
    const startBtn = document.getElementById("startExam");
    if(!intro || !body || !result || !startBtn) return;
    intro.hidden = false; body.hidden = true; result.hidden = true;
    body.innerHTML = ""; result.innerHTML = "";
    startBtn.onclick = startExam;

    function startExam(){
      intro.hidden = true; result.hidden = true; body.hidden = false;
      const list = [];
      WORLDS.slice(0, CORE_COUNT).forEach(w=>{
        (w.quiz||[]).slice(0,2).forEach(q=>list.push({w, q}));
      });
      const perWorld = {}, answers = [];
      let i = 0;
      function show(){
        if(i >= list.length){ finish(); return; }
        const item = list[i];
        body.innerHTML = `<div class="exam-q"><div class="exam-step">${item.w.emoji} ${wt(item.w.name)} · ${i+1}/${list.length}</div><p>${wt(item.q.q)}</p><div id="examOpts" class="opts"></div></div>`;
        const opts = document.getElementById("examOpts");
        wt(item.q.opts).forEach((text, idx)=>{
          const b = document.createElement("button");
          b.type = "button"; b.className = "opt"; b.textContent = text;
          b.addEventListener("click", ()=>{
            opts.querySelectorAll(".opt").forEach(x=>x.disabled = true);
            const ok = idx === item.q.a;
            b.classList.add(ok ? "right" : "wrong");
            if(!ok && opts.children[item.q.a]) opts.children[item.q.a].classList.add("right");
            answers.push(ok);
            if(!perWorld[item.w.id]) perWorld[item.w.id] = {got:0, total:0};
            perWorld[item.w.id].total++;
            if(ok) perWorld[item.w.id].got++;
            if(ok) celebrate(true, b); else chime(false);
            setTimeout(()=>{ i++; show(); }, ok ? 700 : 1000);
          });
          opts.appendChild(b);
        });
      }
      function finish(){
        const score = answers.filter(Boolean).length;
        const pass = score >= Math.ceil(list.length * 0.7);
        const best = Math.max(Number(localStorage.getItem("cq_exam_best")||0), score);
        localStorage.setItem("cq_exam_best", String(best));
        body.innerHTML = "";
        result.hidden = false;
        result.innerHTML = `<p class="exam-score">${t("examScore").replace("{a}",score).replace("{b}",list.length)} — ${starStr(Math.round(score/list.length*5))}</p>
          <p style="color:${pass?'#0c7a55':'#b3214a'};font-weight:800">${pass?t("examPass"):t("examTry")}</p>
          <h3>${t("examByWorld")}</h3><div class="exam-summary"></div>`;
        const sum = result.querySelector(".exam-summary");
        WORLDS.slice(0, CORE_COUNT).forEach(w=>{
          const p = perWorld[w.id] || {got:0, total:2};
          const row = document.createElement("div"); row.className = "exam-row";
          row.innerHTML = `<span>${w.emoji} ${wt(w.name)}</span><strong>${p.got}/${p.total}</strong>`;
          sum.appendChild(row);
        });
        const again = document.createElement("button");
        again.className = "btn btn-ghost btn-small"; again.type = "button";
        again.textContent = t("examAgain");
        again.addEventListener("click", startExam);
        const cert = document.createElement("button");
        cert.className = "btn btn-primary btn-small"; cert.type = "button";
        cert.textContent = t("examGoCert");
        cert.addEventListener("click", ()=>document.getElementById("certificate").scrollIntoView({behavior:"smooth"}));
        const actions = document.createElement("div"); actions.className = "exam-actions";
        actions.appendChild(again); actions.appendChild(cert);
        result.appendChild(actions);
        if(pass){ starBurst(result); speak(funnyLine()); }
      }
      show();
    }
  }

  document.getElementById("backToWorlds").addEventListener("click", ()=>{ playSection.hidden=true; document.getElementById("worlds").scrollIntoView({behavior:"smooth"}); });
  document.getElementById("printCert").addEventListener("click", ()=>window.print());
  document.getElementById("langSelect").addEventListener("change", (e)=>{ lang=e.target.value; pickVoice(); applyLang(); });

  /* ---------- Blockly Lab ---------- */
  let workspace = null;
  let obbyWorkspace = null;
  const blocklyLangMap = {en:"en", ru:"ru", ar:"ar", es:"es", fr:"fr", de:"de"};

  function defineCritterBlocks(){
    if(!window.Blockly || Blockly.Blocks["critter_say"]){
      // already defined, but labels depend on lang? keep generic ids
    }
    Blockly.Blocks['critter_start'] = { init: function(){ this.appendDummyInput().appendField("🏁 "+t("start")); this.appendStatementInput("DO"); this.setNextStatement(true); this.setColour(40); this.setTooltip(t("tipStart")); } };
    Blockly.Blocks['critter_say'] = { init: function(){ this.appendDummyInput().appendField("💬 "+t("say")).appendField(new Blockly.FieldTextInput("Hello!"), "TEXT"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(160); this.setTooltip(t("whySay")); } };
    Blockly.Blocks['critter_move'] = { init: function(){ this.appendDummyInput().appendField("➡ "+t("move")).appendField(new Blockly.FieldDropdown([["→","right"],["←","left"],["↑","up"],["↓","down"]]), "DIR"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(210); this.setTooltip(t("whyMove")); } };
    Blockly.Blocks['critter_repeat'] = { init: function(){ this.appendDummyInput().appendField("🔁 "+t("repeat")).appendField(new Blockly.FieldNumber(3,1,10), "TIMES").appendField(t("times")); this.appendStatementInput("DO"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120); this.setTooltip(t("whyRepeat")); } };
    Blockly.Blocks['critter_if'] = { init: function(){ this.appendDummyInput().appendField("❓ "+t("if")).appendField(new Blockly.FieldDropdown([["apple","apple"],["rain","rain"],["sun","sun"]]), "COND"); this.appendStatementInput("DO").appendField("✓"); this.appendStatementInput("ELSE").appendField(t("else")); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(290); this.setTooltip(t("tipIf")); } };
    Blockly.Blocks['critter_set'] = { init: function(){ this.appendDummyInput().appendField("📦 score =").appendField(new Blockly.FieldNumber(0,0,99), "VAL"); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(330); this.setTooltip(t("tipSet")); } };
  }

  function defineGenerators(){
    const js = Blockly.JavaScript;
    const py = Blockly.Python || Blockly.Python;
    // JS command-queue style
    js.forBlock['critter_start'] = function(block, gen){
      const st = gen.statementToCode(block, 'DO');
      return st;
    };
    js.forBlock['critter_say'] = function(block){ const txt = JSON.stringify(block.getFieldValue('TEXT')); return `cmds.push({t:'say',v:${txt}});\n`; };
    js.forBlock['critter_move'] = function(block){ const d = JSON.stringify(block.getFieldValue('DIR')); return `cmds.push({t:'move',v:${d}});\n`; };
    js.forBlock['critter_repeat'] = function(block, gen){ const n = Number(block.getFieldValue('TIMES'))||1; const st = gen.statementToCode(block,'DO'); return `for(let i=0;i<${n};i++){\n${st}}\n`; };
    js.forBlock['critter_if'] = function(block, gen){ const c = JSON.stringify(block.getFieldValue('COND')); const d1 = gen.statementToCode(block,'DO'); const d2 = gen.statementToCode(block,'ELSE'); return `if(cond(${c})){\n${d1}}else{\n${d2}}\n`; };
    js.forBlock['critter_set'] = function(block){ const v = Number(block.getFieldValue('VAL'))||0; return `cmds.push({t:'set',v:${v}});\nscore=${v};\n`; };

    const pg = Blockly.Python;
    if(pg){
      pg.forBlock['critter_start'] = function(block, gen){ return gen.statementToCode(block,'DO'); };
      pg.forBlock['critter_say'] = function(block){ const txt = JSON.stringify(block.getFieldValue('TEXT')); return `say(${txt})\n`; };
      pg.forBlock['critter_move'] = function(block){ const d = JSON.stringify(block.getFieldValue('DIR')); return `move(${d})\n`; };
      pg.forBlock['critter_repeat'] = function(block, gen){ const n = Number(block.getFieldValue('TIMES'))||1; const st = gen.statementToCode(block,'DO') || '    pass\n'; return `for i in range(${n}):\n${st}`; };
      pg.forBlock['critter_if'] = function(block, gen){ const c = JSON.stringify(block.getFieldValue('COND')); const d1 = gen.statementToCode(block,'DO') || '    pass\n'; const d2 = gen.statementToCode(block,'ELSE') || '    pass\n'; return `if cond(${c}):\n${d1}else:\n${d2}`; };
      pg.forBlock['critter_set'] = function(block){ const v = Number(block.getFieldValue('VAL'))||0; return `score = ${v}\n`; };
    }
  }

  function getToolbox(){
    return {
      kind: "categoryToolbox",
      contents: [
        { kind:"category", name:"Critters", colour:"#5ba55b", contents:[
          {kind:"block", type:"critter_start"},
          {kind:"block", type:"critter_say"},
          {kind:"block", type:"critter_move"},
          {kind:"block", type:"critter_set"}
        ]},
        { kind:"category", name:t("repeat"), colour:"#5b80a5", contents:[
          {kind:"block", type:"critter_repeat"}
        ]},
        { kind:"category", name:t("if"), colour:"#995ba5", contents:[
          {kind:"block", type:"critter_if"}
        ]}
      ]
    };
  }

  /* ---------- Roblox-style obstacle course builder ---------- */
  function defineObbyBlocks(){
    if(!window.Blockly) return;
    Blockly.Blocks['obby_start']  = { init: function(){ this.appendDummyInput().appendField(t("obbySpawn")); this.setNextStatement(true); this.setColour(40); this.setTooltip(t("tipObbySpawn")); } };
    Blockly.Blocks['obby_walk']   = { init: function(){ this.appendDummyInput().appendField(t("obbyWalk")); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120); this.setTooltip(t("whyWalk")); } };
    Blockly.Blocks['obby_jump']   = { init: function(){ this.appendDummyInput().appendField(t("obbyJump")); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(210); this.setTooltip(t("whyJump")); } };
    Blockly.Blocks['obby_bridge'] = { init: function(){ this.appendDummyInput().appendField(t("obbyBridge")); this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(190); this.setTooltip(t("whyBridge")); } };
    Blockly.Blocks['obby_goal']   = { init: function(){ this.appendDummyInput().appendField(t("obbyGoal")); this.setPreviousStatement(true); this.setColour(50); this.setTooltip(t("tipObbyGoal")); } };
  }
  function getObbyToolbox(){
    return {
      kind:"categoryToolbox",
      contents:[{ kind:"category", name:t("navObby"), colour:"#5ba55b", contents:[
        {kind:"block", type:"obby_start"},
        {kind:"block", type:"obby_walk"},
        {kind:"block", type:"obby_jump"},
        {kind:"block", type:"obby_bridge"},
        {kind:"block", type:"obby_goal"}
      ]}]
    };
  }

  function applyBlocklyLocale(){
    if(!window.Blockly) return;
    const bl = blocklyLangMap[lang] || "en";
    const msgs = (window.BLOCKLY_MSGS && window.BLOCKLY_MSGS[bl]) || (window.BLOCKLY_MSGS && window.BLOCKLY_MSGS.en) || {};
    if(Blockly.setLocale) { try{ Blockly.setLocale(msgs); }catch(e){ Object.assign(Blockly.Msg, msgs); } }
    else { Object.assign(Blockly.Msg, msgs); }
    // redefine blocks with translated labels and refresh toolbox/workspace
    defineCritterBlocks();
    defineObbyBlocks();
    defineGenerators();
    if(workspace){
      workspace.updateToolbox(getToolbox());
    }
    if(obbyWorkspace){
      obbyWorkspace.updateToolbox(getObbyToolbox());
    }
    // Rebuild existing blocks so their labels follow the new language,
    // while keeping the child's block layout and field values.
    function refresh(ws, fallback){
      if(!ws) return;
      let state = null;
      try{ state = Blockly.serialization && Blockly.serialization.workspaces ? Blockly.serialization.workspaces.save(ws) : null; }catch(e){}
      if(state){
        try{ ws.clear(); Blockly.serialization.workspaces.load(state, ws); return; }catch(e){}
      }
      fallback(false);
    }
    refresh(workspace, startEmptyBlocks);
    refresh(obbyWorkspace, startEmptyObby);
  }

  function initBlockly(){
    if(!window.Blockly) return;
    applyBlocklyLocale();
    const host = document.getElementById("blocklyDiv");
    workspace = Blockly.inject(host, {
      toolbox: getToolbox(),
      rtl: lang === "ar",
      renderer: "zelos",
      zoom: {controls:true, wheel:false, startScale:0.95},
      trashcan: true,
      scrollbars: true
    });
    workspace.addChangeListener(updateCode);
    startEmptyBlocks();
  }

  function initObby(){
    if(!window.Blockly) return;
    const host = document.getElementById("obbyBlocklyDiv");
    if(!host) return;
    defineObbyBlocks();
    obbyWorkspace = Blockly.inject(host, {
      toolbox: getObbyToolbox(),
      rtl: lang === "ar",
      renderer: "zelos",
      zoom: {controls:true, wheel:false, startScale:0.95},
      trashcan: true,
      scrollbars: true
    });
    startEmptyObby();
  }

  function loadObbyDemo(scroll){ loadObbyChain(scroll); }

  async function runObby(){
    if(!obbyWorkspace) return;
    const segs = [];
    let b = obbyWorkspace.getTopBlocks(true)[0];
    while(b){
      if(b.type === "obby_walk") segs.push("walk");
      else if(b.type === "obby_jump") segs.push("jump");
      else if(b.type === "obby_bridge") segs.push("bridge");
      else if(b.type === "obby_goal") segs.push("goal");
      b = b.getNextBlock();
    }
    const actor = document.getElementById("obbyActor");
    const ground = document.getElementById("obbyGround");
    const target = document.getElementById("obbyTarget");
    const log = document.getElementById("obbyLog");
    const result = document.getElementById("obbyResult");
    if(!actor || !ground) return;
    ground.querySelectorAll(".obby-tile").forEach(el=>el.remove());
    actor.style.left = "12px"; actor.style.bottom = "26px";
    if(target) target.style.left = "12px";
    if(log) log.textContent = "";
    if(result){ result.textContent = ""; result.className = "code-result"; }
    const step = 48;
    let x = 12, hasGoal = false;
    const labelKey = {walk:"obbyWalk", jump:"obbyJump", bridge:"obbyBridge", goal:"obbyGoal"};
    for(const s of segs){
      const tile = document.createElement("span");
      tile.className = "obby-tile" + (s === "jump" ? " jump" : s === "bridge" ? " bridge" : s === "goal" ? " goal" : "");
      tile.style.left = (x+4) + "px";
      ground.appendChild(tile);
      if(log) log.textContent = t(labelKey[s]);
      if(s === "jump"){
        actor.style.bottom = "58px"; await sleep(260);
        x += step; actor.style.left = x+"px";
        await sleep(260); actor.style.bottom = "26px";
      } else {
        x += step; actor.style.left = x+"px";
        await sleep(420);
      }
      if(s === "goal"){ hasGoal = true; break; }
    }
    if(target) target.style.left = x+"px";
    if(result){
      if(hasGoal){ result.textContent = t("obbyDone"); result.className = "code-result ok"; celebrate(true, actor); }
      else { result.textContent = t("obbyRetry"); result.className = "code-result no"; chime(false); }
    }
  }

  function updateCode(){
    // The Blocks lab stays simple: only blocks and the stage.
    // Code text lives in the separate Python and JavaScript labs.
    if(!workspace) return;
  }

  function loadDemo(scroll){
    if(!workspace) return;
    workspace.clear();
    // build a simple starter: start -> say hello -> repeat 2 move right -> if apple say yay else say hmm
    const xml = `<xml xmlns="https://developers.google.com/blockly/xml">
      <block type="critter_start" x="20" y="20">
        <statement name="DO">
          <block type="critter_say">
            <field name="TEXT">Hello!</field>
            <next>
              <block type="critter_repeat">
                <field name="TIMES">4</field>
                <statement name="DO">
                  <block type="critter_move"><field name="DIR">right</field></block>
                </statement>
                <next>
                  <block type="critter_if">
                    <field name="COND">apple</field>
                    <statement name="DO"><block type="critter_say"><field name="TEXT">Yay apple!</field></block></statement>
                    <statement name="ELSE"><block type="critter_say"><field name="TEXT">No apple</field></block></statement>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </statement>
      </block>
    </xml>`;
    try{
      const dom = Blockly.utils.xml.textToDom(xml);
      Blockly.Xml.domToWorkspace(dom, workspace);
    }catch(e){
      // fallback: do nothing
    }
    updateCode();
    if(scroll) document.getElementById("lab").scrollIntoView({behavior:"smooth"});
  }

  /* turn blocks into commands directly - no eval, safe for kids */
  function blocksToCmds(){
    const cmds = [];
    function walk(block){
      while(block){
        const type = block.type;
        if(type === "critter_say") cmds.push({t:"say", v:block.getFieldValue("TEXT") || ""});
        else if(type === "critter_move") cmds.push({t:"move", v:block.getFieldValue("DIR") || "right"});
        else if(type === "critter_set") cmds.push({t:"set", v:Number(block.getFieldValue("VAL"))||0});
        else if(type === "critter_repeat"){
          const n = Math.min(10, Math.max(1, Number(block.getFieldValue("TIMES"))||1));
          for(let i=0;i<n;i++) walk(block.getInputTargetBlock("DO"));
        }
        else if(type === "critter_if"){
          const c = block.getFieldValue("COND");
          walk(block.getInputTargetBlock((c === "apple" || c === "sun") ? "DO" : "ELSE"));
        }
        else if(type === "critter_start") walk(block.getInputTargetBlock("DO"));
        block = block.getNextBlock();
      }
    }
    workspace.getTopBlocks(true).forEach(walk);
    return cmds;
  }

  function sleep(ms){ return new Promise(r=>setTimeout(r, ms)); }

  const STAGES = {
    stage:{stage:"stage",actor:"stageActor",bubble:"stageBubble",log:"stageLog",result:"stageResult",target:"stageTarget"},
    py:{stage:"pyStage",actor:"pyActor",bubble:"pyBubble",log:"pyLog",result:"pyResult",target:"pyTarget"},
    js:{stage:"jsStage",actor:"jsActor",bubble:"jsBubble",log:"jsLog",result:"jsResult",target:"jsTarget"}
  };
  function stageConfig(key){
    const ids = STAGES[key] || STAGES.stage, out = {};
    for(const k in ids) out[k] = document.getElementById(ids[k]);
    return out;
  }
  function resetStage(cfg){
    if(!cfg) return;
    if(cfg.actor){ cfg.actor.style.left="12px"; cfg.actor.style.bottom="12px"; }
    if(cfg.bubble) cfg.bubble.hidden = true;
    if(cfg.log) cfg.log.textContent = "";
    if(cfg.result){ cfg.result.textContent = ""; cfg.result.className = "code-result"; }
  }

  const GOAL_X = 124; // 4 steps of 28px from the starting point
  async function animateCmds(cmds, cfg, free, skipped){
    if(!cfg || !cfg.actor) return;
    const actor = cfg.actor, bubble = cfg.bubble, log = cfg.log, result = cfg.result;
    resetStage(cfg);
    const stage = cfg.stage;
    const maxX = Math.max(12, (stage ? stage.clientWidth : 300) - 60);
    const maxY = Math.max(12, (stage ? stage.clientHeight : 190) - 60);
    let x=12, y=12, won=false, movesRight=0, movesOther=0, said=0;
    for(const c of cmds){
      if(c.t==="say"){
        said++;
        if(bubble){ bubble.textContent = c.v; bubble.hidden = false; }
        if(log) log.textContent = "say: " + c.v;
        await sleep(700);
      }
      else if(c.t==="move"){
        const step = 28;
        if(c.v==="right") movesRight++; else movesOther++;
        if(c.v==="right") x = Math.min(maxX, x+step);
        if(c.v==="left") x = Math.max(12, x-step);
        if(c.v==="up") y = Math.min(maxY, y+step);
        if(c.v==="down") y = Math.max(12, y-step);
        actor.style.left = x+"px"; actor.style.bottom = y+"px";
        if(log) log.textContent = "move: " + dirWord(c.v);
        if(!free && x === GOAL_X && y === 12){ won = true; break; }
        await sleep(420);
      }
      else if(c.t==="set"){
        if(log) log.textContent = "score = " + c.v;
        await sleep(350);
      }
    }
    const note = (skipped && skipped.length) ? " " + t("skippedLine").replace("{x}", skipped.length) : "";
    if(!cmds.length && log) log.textContent = t("mineEmpty");
    if(result){
      if(free){
        result.textContent = t("codeDone").replace("{n}", cmds.length) + " 🌟" + note;
        result.className = "code-result ok";
        celebrate(true, actor);
      } else if(won){
        result.textContent = t("mineWin").replace("{n}", cmds.length) + note;
        result.className = "code-result ok";
        celebrate(true, actor);
      } else {
        let msg = t("mineRetry");
        if(movesRight === 0 && movesOther === 0) msg = t("whyNoMove");
        else if(movesRight === 0 && movesOther > 0) msg = t("whyWrongDir");
        else if(movesRight > 0 && movesRight < 4 && movesOther === 0)
          msg = t("whyTooFew").replace(/\{n\}/g,movesRight).replace(/\{need\}/g,4).replace(/\{more\}/g,4-movesRight);
        result.textContent = msg + note;
        result.className = "code-result no";
        chime(false);
      }
    }
    setTimeout(()=>{ if(bubble) bubble.hidden = true; }, 1200);
  }

  async function runBlocks(free){
    if(!workspace) return;
    await animateCmds(blocksToCmds(), stageConfig("stage"), !!free);
  }

  /* kid Python / JavaScript -> tiny safe command language */
  function normalizeLabCode(src){
    const out = [];
    String(src||"").split(/\r?\n/).forEach(raw=>{
      const line = raw.trim();
      if(!line || /^(#|\/\/)/.test(line)){ out.push(raw); return; }
      if(/^[}\s]*$/.test(line)){ out.push(indent + "end"); return; }
      const indent = (raw.match(/^\s*/)||[""])[0];
      let m = line.match(/^for\s*\(\s*(?:let|var|const)?\s*\w+\s*=\s*\d+\s*;\s*\w+\s*<\s*(\d+)\s*;\s*\w+\+\+\s*\)/i);
      if(!m) m = line.match(/^for\s+\w+\s+in\s+range\(\s*(\d+)\s*\)\s*:/i);
      if(m){ out.push(indent + "repeat " + m[1]); return; }
      out.push(raw);
    });
    return out.join("\n");
  }

  const FREE = {lab:false, pythonLab:false, jsLab:false};
  function initCodeLab(prefix, btn, sectionId, demoKey, missionId){
    const area = document.getElementById(prefix+"Code");
    if(!area) return;
    const cfg = stageConfig(prefix), demo = ()=>t(demoKey);
    area.placeholder = demo().split("\n")[0];
    const run = document.getElementById("run"+btn);
    const clear = document.getElementById("clear"+btn);
    const demoBtn = document.getElementById("demo"+btn);
    if(run) run.addEventListener("click", async ()=>{
      resetStage(cfg);
      if(!area.value.trim()){
        if(cfg.result){ cfg.result.textContent = t("mineEmpty"); cfg.result.className = "code-result no"; }
        chime(false); return;
      }
      const parsed = parseMine(normalizeLabCode(area.value));
      if(!parsed.cmds.length){
        if(cfg.result){ cfg.result.textContent = t("mineEmpty"); cfg.result.className = "code-result no"; }
        chime(false); return;
      }
      if(FREE[sectionId]){
        await animateCmds(parsed.cmds, cfg, true, parsed.skipped);
        return;
      }
      await animateCmds(parsed.cmds, cfg, false, parsed.skipped);
      const ok = cfg.result && cfg.result.className.indexOf("ok") >= 0;
      finishAttempt(missionId, ok, area.value);
      markBug(missionId, ok);
    });
    if(clear) clear.addEventListener("click", ()=>{ area.value=""; resetStage(cfg); bugActive[missionId]=false; updateBugStatus(missionId); });
    if(demoBtn) demoBtn.addEventListener("click", ()=>showExample(missionId));
    area.value = "";
    resetStage(cfg);
  }

  /* ---------- Missions: 7 levels per lab. Kids build first, example is optional ---------- */
  const CODE_MISSIONS = [
    {title:"mTitle1", tool:"mToolTypedA", need:null, why:"whyMove"},
    {title:"mTitle2", tool:"mToolTypedB", need:"loop", why:"whyRepeat"},
    {title:"mTitle3", tool:"mToolTypedC", need:"say", why:"whySay"},
    {title:"mTitle4", tool:"mToolTypedD", need:"set", why:"whySet"},
    {title:"mTitle5", tool:"mToolTypedE", need:"say2", why:"whySayTwice"},
    {title:"mTitle6", tool:"mToolTypedF", need:"mix", why:"whyMix"},
    {title:"mTitle7", tool:"mToolTypedG", need:"loop2", why:"whyLoopTwice"}
  ];
  const BLOCK_MISSIONS = [
    {title:"mTitle1", tool:"mToolA", need:null, why:"whyMove"},
    {title:"mTitle2", tool:"mToolB", need:"repeat", why:"whyRepeat"},
    {title:"mTitle3", tool:"mToolC", need:"say", why:"whySay"},
    {title:"mTitle4", tool:"mToolD", need:"set", why:"whySet"},
    {title:"mTitle5", tool:"mToolE", need:"say2", why:"whySayTwice"},
    {title:"mTitle6", tool:"mToolF", need:"mix", why:"whyMix"},
    {title:"mTitle7", tool:"mToolG", need:"repeat2", why:"whyRepeatTwice"}
  ];
  const OBBY_MISSIONS = [
    {title:"mTitleObby1", tool:"mToolObbyA", need:null, why:"whyWalk"},
    {title:"mTitleObby2", tool:"mToolObbyB", need:"jump", why:"whyJump"},
    {title:"mTitleObby3", tool:"mToolObbyC", need:"jump+bridge", why:"whyBridge"},
    {title:"mTitleObby4", tool:"mToolObbyD", need:"jump2", why:"whyJump2"},
    {title:"mTitleObby5", tool:"mToolObbyE", need:"bridge2", why:"whyBridge2"},
    {title:"mTitleObby6", tool:"mToolObbyF", need:"mixObby", why:"whyMixObby"},
    {title:"mTitleObby7", tool:"mToolObbyG", need:"walk2", why:"whyWalkTwice"}
  ];
  const MISSIONS = {lab:BLOCK_MISSIONS, pythonLab:CODE_MISSIONS, jsLab:CODE_MISSIONS, obbyLab:OBBY_MISSIONS};
  const LAB_PREFIX = {lab:"stage", pythonLab:"py", jsLab:"js"};
  const missionState = {lab:{done:0,cur:0}, pythonLab:{done:0,cur:0}, jsLab:{done:0,cur:0}, obbyLab:{done:0,cur:0}};
  try{
    const saved = JSON.parse(localStorage.getItem("cq_missions")) || {};
    for(const id in missionState){ if(saved[id]) missionState[id] = {done:saved[id].done||0, cur:saved[id].cur||0}; }
  }catch(e){}
  function saveMissions(){ localStorage.setItem("cq_missions", JSON.stringify(missionState)); }

  function renderMission(id){
    const list = MISSIONS[id], st = missionState[id]; if(!list || !st) return;
    const def = list[st.cur];
    const count = document.getElementById("missionCount-"+id);
    if(count) count.textContent = t("missionCount").replace("{a}",st.cur+1).replace("{b}",list.length);
    const title = document.getElementById("missionTitle-"+id); if(title) title.textContent = t(def.title);
    const goal = document.getElementById("missionGoal-"+id);
    if(goal) goal.textContent = t("missionGoal").replace("{tool}", t(def.tool));
    const status = document.getElementById("missionStatus-"+id);
    if(status){ status.className = "mission-status"; status.textContent = (st.cur < st.done) ? t("missionDone") : ""; }
    const why = document.getElementById("missionWhy-"+id);
    if(why){ why.textContent = t(def.why); why.hidden = true; }
    const next = document.getElementById("nextMission-"+id);
    if(next) next.disabled = !(st.cur < list.length-1 && st.done > st.cur);
  }
  function renderAllMissions(){ Object.keys(MISSIONS).forEach(renderMission); }

  function resetObbyStage(){
    const ground = document.getElementById("obbyGround");
    if(ground) ground.querySelectorAll(".obby-tile").forEach(el=>el.remove());
    const actor = document.getElementById("obbyActor");
    if(actor){ actor.style.left="12px"; actor.style.bottom="26px"; }
    const target = document.getElementById("obbyTarget"); if(target) target.style.left="";
    const log = document.getElementById("obbyLog"); if(log) log.textContent="";
    const result = document.getElementById("obbyResult");
    if(result){ result.textContent=""; result.className="code-result"; }
  }
  function startEmptyBlocks(){
    if(!workspace) return;
    workspace.clear();
    try{ Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom('<xml xmlns="https://developers.google.com/blockly/xml"><block type="critter_start" x="20" y="20"></block></xml>'), workspace); }catch(e){}
    updateCode(); resetStage(stageConfig("stage"));
  }
  function startEmptyObby(){
    if(!obbyWorkspace) return;
    obbyWorkspace.clear();
    try{ Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom('<xml xmlns="https://developers.google.com/blockly/xml"><block type="obby_start" x="20" y="20"></block></xml>'), obbyWorkspace); }catch(e){}
    resetObbyStage();
  }
  function clearTyped(id){
    const a = document.getElementById(LAB_PREFIX[id]+"Code"); if(a) a.value="";
    resetStage(stageConfig(LAB_PREFIX[id]));
  }

  function buildObbyChain(blocks, scroll){
    if(!obbyWorkspace) return;
    obbyWorkspace.clear();
    function chain(i){
      if(i>=blocks.length) return "";
      const attrs = i===0 ? ' x="20" y="20"' : '';
      const next = chain(i+1);
      return `<block type="${blocks[i]}"${attrs}>${next ? '<next>'+next+'</next>' : ''}</block>`;
    }
    const xml = '<xml xmlns="https://developers.google.com/blockly/xml">'+chain(0)+'</xml>';
    try{ Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(xml), obbyWorkspace); }catch(e){}
    if(scroll){ const s=document.getElementById("obbyLab"); if(s) s.scrollIntoView({behavior:"smooth"}); }
  }
  function loadObbyChain(scroll){
    buildObbyChain(["obby_start","obby_walk","obby_jump","obby_walk","obby_bridge","obby_goal"], scroll);
  }

  function chainMove(n){
    if(n<=0) return "";
    return '<block type="critter_move"><field name="DIR">right</field>'+(n>1?'<next>'+chainMove(n-1)+'</next>':'')+'</block>';
  }
  function chainDirs(dirs){
    if(!dirs || !dirs.length) return "";
    return '<block type="critter_move"><field name="DIR">'+dirs[0]+'</field>'+(dirs.length>1?'<next>'+chainDirs(dirs.slice(1))+'</next>':'')+'</block>';
  }
  /* One clear answer for every mission, reused by Show example and the parent guide */
  const TYPED_EXAMPLES = {
    pythonLab:[
      "move('right')\nmove('right')\nmove('right')\nmove('right')",
      "for i in range(4):\n    move('right')",
      "say('Hello!')\nfor i in range(4):\n    move('right')",
      "score = 5\nmove('right')\nmove('right')\nmove('right')\nmove('right')",
      "say('Hello!')\nsay('Bye!')\nmove('right')\nmove('right')\nmove('right')\nmove('right')",
      "say('Hello!')\nscore = 5\nfor i in range(4):\n    move('right')"
,
      "for i in range(2):\n    move('right')\nfor i in range(2):\n    move('right')"
    ],
    jsLab:[
      "move('right');\nmove('right');\nmove('right');\nmove('right');",
      "for (let i = 0; i < 4; i++) {\n  move('right');\n}",
      "say('Hello!');\nfor (let i = 0; i < 4; i++) {\n  move('right');\n}",
      "score = 5;\nmove('right');\nmove('right');\nmove('right');\nmove('right');",
      "say('Hello!');\nsay('Bye!');\nmove('right');\nmove('right');\nmove('right');\nmove('right');",
      "say('Hello!');\nscore = 5;\nfor (let i = 0; i < 4; i++) {\n  move('right');\n}"
,
      "for (let i = 0; i < 2; i++) {\n  move('right');\n}\nfor (let i = 0; i < 2; i++) {\n  move('right');\n}"
    ]
  };
  const OBBY_EXAMPLES = [
    ["obby_start","obby_walk","obby_walk","obby_goal"],
    ["obby_start","obby_walk","obby_jump","obby_walk","obby_goal"],
    ["obby_start","obby_walk","obby_jump","obby_walk","obby_bridge","obby_goal"],
    ["obby_start","obby_jump","obby_jump","obby_goal"],
    ["obby_start","obby_bridge","obby_bridge","obby_goal"],
    ["obby_start","obby_walk","obby_jump","obby_bridge","obby_goal"]
,
    ["obby_start","obby_walk","obby_walk","obby_goal"]
  ];
  const BLOCK_EXAMPLE_TEXT = [
    "🏁 → ➡ ➡ ➡ ➡",
    "🏁 → 🔁 repeat 4 { ➡ }",
    "🏁 → 💬 say → 🔁 repeat 4 { ➡ }",
    "🏁 → 📦 score = 5 → ➡ ➡ ➡ ➡",
    "🏁 → 💬 say → 💬 say → ➡ ➡ ➡ ➡",
    "🏁 → 💬 say → 📦 score = 5 → 🔁 repeat 4 { ➡ }"
,
    "🏁 → 🔁 repeat 2 { ➡ } → 🔁 repeat 2 { ➡ }"
  ];
  function loadBlockExample(idx){
    if(!workspace) return;
    workspace.clear();
    let inner = "";
    if(idx===0) inner = chainMove(4);
    else if(idx===1) inner = '<block type="critter_repeat"><field name="TIMES">4</field><statement name="DO">'+chainMove(1)+'</statement></block>';
    else if(idx===2) inner = '<block type="critter_say"><field name="TEXT">Hello!</field><next><block type="critter_repeat"><field name="TIMES">4</field><statement name="DO">'+chainMove(1)+'</statement></block></next></block>';
    else if(idx===3) inner = '<block type="critter_set"><field name="VAL">5</field><next>'+chainMove(4)+'</next></block>';
    else if(idx===4) inner = '<block type="critter_say"><field name="TEXT">Hello!</field><next><block type="critter_say"><field name="TEXT">Bye!</field><next>'+chainMove(4)+'</next></block></next></block>';
    else if(idx===6) inner = '<block type="critter_repeat"><field name="TIMES">2</field><statement name="DO">'+chainMove(2)+'</statement><next><block type="critter_repeat"><field name="TIMES">2</field><statement name="DO">'+chainMove(2)+'</statement></block></next></block>';
    else inner = '<block type="critter_say"><field name="TEXT">Hello!</field><next><block type="critter_set"><field name="VAL">5</field><next><block type="critter_repeat"><field name="TIMES">4</field><statement name="DO">'+chainMove(1)+'</statement></block></next></block></next></block>';
    const xml = '<xml xmlns="https://developers.google.com/blockly/xml"><block type="critter_start" x="20" y="20"><statement name="DO">'+inner+'</statement></block></xml>';
    try{ Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(xml), workspace); }catch(e){}
    updateCode();
  }
  function loadTypedExample(id, idx){
    const a = document.getElementById(LAB_PREFIX[id]+"Code"); if(!a) return;
    const list = TYPED_EXAMPLES[id] || TYPED_EXAMPLES.pythonLab;
    a.value = list[idx] || list[0];
    resetStage(stageConfig(LAB_PREFIX[id]));
  }
  function showExample(id){
    const idx = missionState[id].cur;
    bugActive[id] = false; updateBugStatus(id);
    if(id === "lab") loadBlockExample(idx);
    else if(id === "obbyLab") buildObbyChain(OBBY_EXAMPLES[idx] || OBBY_EXAMPLES[0], true);
    else loadTypedExample(id, idx);
  }

  function blockTypes(){
    const out = [], seen = new Set();
    function walk(b){
      while(b && !seen.has(b)){
        seen.add(b); out.push(b.type);
        (b.inputList||[]).forEach(inp=>{ if(inp.connection && inp.connection.targetBlock()) walk(inp.connection.targetBlock()); });
        b = b.getNextBlock();
      }
    }
    if(workspace) workspace.getTopBlocks(true).forEach(walk);
    return out;
  }
  function obbyTypes(){
    const out = []; let b = obbyWorkspace && obbyWorkspace.getTopBlocks(true)[0];
    while(b){ out.push(b.type); b = b.getNextBlock(); }
    return out;
  }
  function meets(need, id, detail){
    if(!need) return true;
    if(id === "obbyLab"){
      const ty = obbyTypes(), cnt = k => ty.filter(x=>x===k).length;
      if(need === "jump") return cnt("obby_jump") >= 1;
      if(need === "jump+bridge") return cnt("obby_jump") >= 1 && cnt("obby_bridge") >= 1;
      if(need === "jump2") return cnt("obby_jump") >= 2;
      if(need === "bridge2") return cnt("obby_bridge") >= 2;
      if(need === "mixObby") return cnt("obby_jump") >= 1 && cnt("obby_bridge") >= 1 && cnt("obby_walk") >= 1;
      if(need === "walk2") return cnt("obby_walk") >= 2;
    } else if(id === "lab"){
      const ty = blockTypes(), cnt = k => ty.filter(x=>x===k).length;
      if(need === "repeat") return cnt("critter_repeat") >= 1;
      if(need === "say") return cnt("critter_say") >= 1;
      if(need === "set") return cnt("critter_set") >= 1;
      if(need === "say2") return cnt("critter_say") >= 2;
      if(need === "mix") return cnt("critter_say") >= 1 && cnt("critter_set") >= 1 && cnt("critter_repeat") >= 1;
      if(need === "repeat2") return cnt("critter_repeat") >= 2;
    } else {
      const code = String(detail||"");
      if(need === "loop") return /\brepeat\b|\bfor\b/i.test(code);
      if(need === "say") return /\bsay\s*\(/i.test(code);
      if(need === "set") return /\bscore\s*=/i.test(code);
      if(need === "say2") return (code.match(/\bsay\s*\(/gi)||[]).length >= 2;
      if(need === "mix") return /\bsay\s*\(/i.test(code) && /\bscore\s*=/i.test(code) && /\brepeat\b|\bfor\b/i.test(code);
      if(need === "loop2") return (code.match(/\brepeat\b|\bfor\b/gi)||[]).length >= 2;
    }
    return true;
  }
  function finishAttempt(id, ok, detail){
    const list = MISSIONS[id], st = missionState[id]; if(!list || !st) return;
    const def = list[st.cur], status = document.getElementById("missionStatus-"+id);
    if(!ok){ if(status){ status.textContent = t("missionLocked"); status.className = "mission-status no"; } return; }
    if(!meets(def.need, id, detail)){
      if(status){ status.textContent = t("missionWrongTool").replace("{tool}", t(def.tool)); status.className = "mission-status no"; }
      return;
    }
    if(st.done <= st.cur){ st.done = st.cur+1; saveMissions(); }
    if(status){ status.textContent = t("missionDone"); status.className = "mission-status"; }
    renderMission(id);
    renderStickers(); renderMiniStickers();
    celebrate(true);
  }

  /* ---------- Bonus game: fix the bug ---------- */
  const BUG_DONE = {lab:false, pythonLab:false, jsLab:false, obbyLab:false};
  const bugActive = {lab:false, pythonLab:false, jsLab:false, obbyLab:false};
  try{
    const savedBugs = JSON.parse(localStorage.getItem("cq_bugs")) || {};
    for(const k in BUG_DONE) BUG_DONE[k] = !!savedBugs[k];
  }catch(e){}
  function saveBugs(){ localStorage.setItem("cq_bugs", JSON.stringify(BUG_DONE)); }
  function updateBugStatus(id){
    const el = document.getElementById("bugStatus-"+id);
    const panel = document.getElementById("bugPanel-"+id);
    if(panel) panel.hidden = !bugActive[id];
    if(!el) return;
    if(BUG_DONE[id]){ el.textContent = "✓ " + t("bugFixed"); el.className = "bug-status ok"; }
    else if(bugActive[id]){ el.textContent = t("bugActive"); el.className = "bug-status active"; }
    else { el.textContent = ""; el.className = "bug-status"; }
  }
  function loadBug(id){
    bugActive[id] = true;
    if(id === "lab"){
      if(workspace){
        workspace.clear();
        const xml = '<xml xmlns="https://developers.google.com/blockly/xml"><block type="critter_start" x="20" y="20"><statement name="DO">'+chainDirs(["right","right","up","right"])+'</statement></block></xml>';
        try{ Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(xml), workspace); }catch(e){}
        updateCode(); resetStage(stageConfig("stage"));
      }
    } else if(id === "obbyLab"){
      buildObbyChain(["obby_start","obby_walk","obby_jump","obby_walk"], true);
    } else {
      const a = document.getElementById(LAB_PREFIX[id]+"Code");
      if(a){
        a.value = (id === "pythonLab")
          ? "move('right')\nmove('right')\nmove('up')\nmove('right')"
          : "move('right');\nmove('right');\nmove('up');\nmove('right');";
        resetStage(stageConfig(LAB_PREFIX[id]));
      }
    }
    updateBugStatus(id);
  }
  function markBug(id, ok){
    if(!bugActive[id]) return;
    if(ok && !BUG_DONE[id]){
      BUG_DONE[id] = true; saveBugs(); bugActive[id] = false;
      celebrate(true);
    }
    const el = document.getElementById("bugStatus-"+id);
    if(!ok && el){ el.textContent = t("bugNotFixed"); el.className = "bug-status no"; }
    else updateBugStatus(id);
    renderStickers(); renderMiniStickers();
  }
  ["lab","pythonLab","jsLab","obbyLab"].forEach(id=>{
    const b = document.getElementById("bugBtn-"+id);
    if(b) b.addEventListener("click", ()=>loadBug(id));
  });

  function setFree(id, on){
    FREE[id] = on;
    const sec = document.getElementById(id);
    if(sec) sec.classList.toggle("free-on", on);
    const btn = document.getElementById("free-"+id);
    if(btn) btn.textContent = on ? t("freeMissions") : t("freePlay");
    const sub = document.getElementById("freeSub-"+id);
    if(sub) sub.hidden = !on;
    const prefix = LAB_PREFIX[id] || "stage";
    const res = document.getElementById(prefix === "stage" ? "stageResult" : prefix+"Result");
    if(res){ res.textContent = ""; res.className = "code-result"; }
    resetStage(stageConfig(prefix));
    chime(true);
  }
  Object.keys(FREE).forEach(id=>{
    const b = document.getElementById("free-"+id);
    if(b) b.addEventListener("click", ()=>setFree(id, !FREE[id]));
  });

  document.getElementById("runBlocks").addEventListener("click", async ()=>{
    await runBlocks(FREE.lab);
    if(FREE.lab) return;
    const ok = document.getElementById("stageResult").className.indexOf("ok") >= 0;
    finishAttempt("lab", ok);
    markBug("lab", ok);
  });
  document.getElementById("clearBlocks").addEventListener("click", ()=>{ bugActive.lab=false; startEmptyBlocks(); updateBugStatus("lab"); });
  document.getElementById("demoBlocks").addEventListener("click", ()=>showExample("lab"));
  initCodeLab("py", "Py", "pythonLab", "codeHintPy", "pythonLab");
  initCodeLab("js", "Js", "jsLab", "codeHintJs", "jsLab");

  const runObbyBtn = document.getElementById("runObby");
  const clearObbyBtn = document.getElementById("clearObby");
  const demoObbyBtn = document.getElementById("demoObby");
  if(runObbyBtn) runObbyBtn.addEventListener("click", async ()=>{
    await runObby();
    const ok = document.getElementById("obbyResult").className.indexOf("ok") >= 0;
    finishAttempt("obbyLab", ok);
    markBug("obbyLab", ok);
  });
  if(demoObbyBtn) demoObbyBtn.addEventListener("click", ()=>showExample("obbyLab"));
  if(clearObbyBtn) clearObbyBtn.addEventListener("click", ()=>{ bugActive.obbyLab=false; startEmptyObby(); updateBugStatus("obbyLab"); });

  Object.keys(MISSIONS).forEach(id=>{
    const whyBtn = document.getElementById("whyMission-"+id);
    if(whyBtn) whyBtn.addEventListener("click", ()=>{
      const why = document.getElementById("missionWhy-"+id);
      if(why) why.hidden = !why.hidden;
    });
    const btn = document.getElementById("nextMission-"+id);
    if(btn) btn.addEventListener("click", ()=>{
      const st = missionState[id];
      if(st.cur >= MISSIONS[id].length-1 || st.done <= st.cur) return;
      st.cur++; saveMissions(); renderMission(id);
      bugActive[id] = false; updateBugStatus(id);
      if(id === "lab") startEmptyBlocks();
      else if(id === "obbyLab") startEmptyObby();
      else clearTyped(id);
    });
  });

  /* ---------- sticker book (28 mission stickers + 4 bonus bug stickers) ---------- */
  const STICKER_LABS = [
    {id:"lab", nameKey:"navBlocks", icon:"🧩"},
    {id:"pythonLab", nameKey:"navPython", icon:"🐍"},
    {id:"jsLab", nameKey:"navJS", icon:"⚡"},
    {id:"obbyLab", nameKey:"navObby", icon:"🏁"}
  ];
  function renderStickers(){
    const grid = document.getElementById("stickerGrid"); if(!grid) return;
    grid.innerHTML = ""; let got = 0;
    STICKER_LABS.forEach(l=>{
      MISSIONS[l.id].forEach((def,i)=>{
        const has = missionState[l.id].done > i; if(has) got++;
        const d = document.createElement("div");
        d.className = "sticker " + (has ? "got" : "locked");
        d.title = (has ? t("stickerDone") : t("stickerTodo")) + " — " + t(l.nameKey) + " " + t(def.title);
        d.innerHTML = '<span class="sticker-emoji">'+l.icon+'</span><span class="sticker-label">'+(i+1)+'</span>';
        grid.appendChild(d);
      });
      const bhas = BUG_DONE[l.id]; if(bhas) got++;
      const bd = document.createElement("div");
      bd.className = "sticker bug " + (bhas ? "got" : "locked");
      bd.title = (bhas ? t("stickerDone") : t("stickerTodo")) + " — " + t(l.nameKey) + " " + t("bugBtn");
      bd.innerHTML = '<span class="sticker-emoji">🐛</span><span class="sticker-label">★</span>';
      grid.appendChild(bd);
    });
    const cnt = document.getElementById("stickerCount"); if(cnt) cnt.textContent = got;
  }
  function renderMiniStickers(){
    STICKER_LABS.forEach(l=>{
      const el = document.getElementById("labStickers-"+l.id); if(!el) return;
      el.innerHTML = "";
      MISSIONS[l.id].forEach((def,i)=>{
        const s = document.createElement("span");
        s.className = "mini-sticker " + (missionState[l.id].done > i ? "got" : "locked");
        s.textContent = l.icon;
        s.title = t("mission") + " " + (i+1) + ": " + t(def.title);
        el.appendChild(s);
      });
      const b = document.createElement("span");
      b.className = "mini-sticker bug " + (BUG_DONE[l.id] ? "got" : "locked");
      b.textContent = "🐛"; b.title = t("bugBtn");
      el.appendChild(b);
    });
  }

  /* ---------- parent / teacher guide ---------- */
  function guideAnswer(id, idx){
    if(id === "lab") return BLOCK_EXAMPLE_TEXT[idx] || BLOCK_EXAMPLE_TEXT[0];
    if(id === "obbyLab"){
      const icons = {obby_start:"🏁",obby_walk:"🟩",obby_jump:"🧱",obby_bridge:"🌉",obby_goal:"⭐"};
      return (OBBY_EXAMPLES[idx] || OBBY_EXAMPLES[0]).map(b=>icons[b]||"•").join(" → ");
    }
    const list = TYPED_EXAMPLES[id] || TYPED_EXAMPLES.pythonLab;
    return list[idx] || list[0];
  }
  function renderParentGuide(){
    const host = document.getElementById("parentGuideContent"); if(!host) return;
    host.innerHTML = "";
    const table = document.createElement("table"); table.className = "guide-inner";
    const head = document.createElement("tr");
    [t("guideLab"), t("guideMission"), t("guideGoal"), t("guideAnswer"), t("guideIdea")].forEach(h=>{
      const th = document.createElement("th"); th.textContent = h; head.appendChild(th);
    });
    table.appendChild(head);
    STICKER_LABS.forEach(l=>{
      MISSIONS[l.id].forEach((def,i)=>{
        const tr = document.createElement("tr");
        [ t(l.nameKey), (i+1)+". "+t(def.title), t(def.tool), guideAnswer(l.id,i), t(def.why) ].forEach(c=>{
          const td = document.createElement("td"); td.textContent = c; tr.appendChild(td);
        });
        table.appendChild(tr);
      });
    });
    host.appendChild(table);
  }

  /* ---------- lab mode + standalone pages ---------- */
  const LAB_IDS = {lab:"lab", pythonLab:"pythonLab", jsLab:"jsLab", obbyLab:"obbyLab"};
  const PAGE_LAB = window.CR_LAB || null;
  const PAGE_GUIDE = window.CR_PAGE === "guide";
  function setLabMode(id){
    const on = !!LAB_IDS[id];
    document.body.classList.toggle("lab-only", on);
    document.querySelectorAll(".lab-full").forEach(s=>s.classList.toggle("lab-active", s.id===id));
    if(on && window.Blockly){
      requestAnimationFrame(()=>{
        if(workspace) Blockly.svgResize(workspace);
        if(obbyWorkspace) Blockly.svgResize(obbyWorkspace);
      });
    }
    if(!on) window.scrollTo({top:0, behavior:"smooth"});
  }
  function applyStandalone(){
    if(PAGE_LAB){
      document.body.classList.add("standalone");
      document.querySelectorAll("main > section").forEach(s=>{
        if(s.id === PAGE_LAB){ s.hidden = false; s.classList.add("standalone-active"); }
        else s.hidden = true;
      });
      document.querySelectorAll(".lab-back").forEach(b=>{
        b.addEventListener("click", ()=>{ window.location.href = "index.html"; });
      });
      if(window.Blockly) requestAnimationFrame(()=>{
        if(workspace) Blockly.svgResize(workspace);
        if(obbyWorkspace) Blockly.svgResize(obbyWorkspace);
      });
    } else if(PAGE_GUIDE){
      document.body.classList.add("standalone");
      document.querySelectorAll("main > section").forEach(s=>{
        s.hidden = (s.id !== "guidePage");
        if(s.id === "guidePage") s.classList.add("standalone-active");
      });
      renderParentGuide();
    }
  }
  if(!PAGE_LAB && !PAGE_GUIDE){
    document.querySelectorAll(".nav a").forEach(a=>{
      a.addEventListener("click", ()=>{
        const id = (a.getAttribute("href")||"").replace("#","");
        setLabMode(LAB_IDS[id] ? id : null);
      });
    });
    document.querySelectorAll(".lab-back").forEach(b=>{
      b.addEventListener("click", ()=>{ setLabMode(null); history.replaceState(null,"","#home"); });
    });
    window.addEventListener("hashchange", ()=>{
      const id = (location.hash||"").replace("#","");
      setLabMode(LAB_IDS[id] ? id : null);
    });
  }

  /* ---------- SVG assets injection? no, we use files ---------- */
  function ensureAssets(){
    // assets are separate files; nothing to do
  }

  // init
  applyLang();
  renderGrid();
  renderCert();
  ensureAssets();
  if(!initChooser()) maybeOnboard();
  function initAll(){
    initBlockly();
    initObby();
    if(PAGE_LAB || PAGE_GUIDE) applyStandalone();
    else {
      const initial = LAB_IDS[(location.hash||"").replace("#","")];
      if(initial) setLabMode(initial);
    }
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAll);
  else setTimeout(initAll, 0);

})();
