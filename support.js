/* Green Frog Kids - a kind, grown-up-only "say thanks" note.
   No tracking. No auto-open. No pressure on children.
   Two routes: Boosty (outside Egypt) + InstaPay / Orange Cash (inside Egypt only).
   Payment details live ONLY in this gated modal, never on a kid screen. */
(function(){
  "use strict";

  var LINK = "https://boosty.to/codecritterskids/donate";
  var EG_NUMBER = "01285262004";

  var T = {
    en:{
      btn:"☕ Say thanks", badge:"FOR GROWN-UPS 💛", title:"If this app helped your family…",
      note:"Green Frog Kids is free for every child. Made by 🐸 Green Frog. If it helped your family, a small thank-you helps me add more levels.",
      privacy:"No child data is collected. Grown-ups pick how to say thanks — payment details stay inside this note.",
      go:"☕ Say thanks on Boosty", close:"Not now", thanks:"Thank you — you make new levels possible! 🐾", open:"Open support note",
      worldTitle:"🌍 Outside Egypt", worldNote:"For everyone else: a small one-time thank-you on Boosty.",
      egTitle:"🇪🇬 Inside Egypt only", egNote:"If you like the app and feel it helped you, maybe you can support us with any amount you like — even a little helps. Inside Egypt only for now; the money stays in Egypt.",
      egCopy:"Copy number", egCopied:"Copied! 01285262004", egWarn:"Never send anyone your wallet PIN or SMS code."
    },
    ru:{
      btn:"☕ Сказать спасибо", badge:"ДЛЯ ВЗРОСЛЫХ 💛", title:"Если приложение помогло вашей семье…",
      note:"Green Frog Kids бесплатен для всех детей. Сделано 🐸 Green Frog. Если он помог вашей семье, небольшое спасибо поможет мне добавлять новые уровни.",
      privacy:"Данные детей не собираются. Взрослые выбирают, как сказать спасибо — платёжные данные остаются только здесь.",
      go:"☕ Сказать спасибо на Boosty", close:"Не сейчас", thanks:"Спасибо! Благодаря вам будут новые уровни. 🐾", open:"Открыть сообщение",
      worldTitle:"🌍 Вне Египта", worldNote:"Для всех остальных — небольшое спасибо один раз через Boosty.",
      egTitle:"🇪🇬 Только внутри Египта", egNote:"Если приложение вам понравилось и вы почувствовали пользу, вы можете поддержать нас любой суммой — даже совсем небольшой. Пока только из Египта — деньги остаются в Египте.",
      egCopy:"Скопировать номер", egCopied:"Скопировано! 01285262004", egWarn:"Никому не сообщайте PIN кошелька или код из SMS."
    },
    ar:{
      btn:"☕ قل شكرًا", badge:"للكبار 💛", title:"إذا ساعد التطبيق عائلتك…",
      note:"Green Frog Kids مجاني لكل الأطفال. صُنع بواسطة 🐸 Green Frog. إذا ساعد عائلتك، فإن كلمة شكر صغيرة تساعدني على إضافة مستويات جديدة.",
      privacy:"لا نجمع بيانات الأطفال. يختار الكبار طريقة الشكر، وتبقى بيانات الدفع داخل هذه الرسالة فقط.",
      go:"☕ قل شكرًا على Boosty", close:"ليس الآن", thanks:"شكرًا لك! أنت تساعد في صنع مستويات جديدة. 🐾", open:"فتح رسالة الشكر",
      worldTitle:"🌍 من خارج مصر", worldNote:"للبقية في كل مكان — كلمة شكر صغيرة مرة واحدة على Boosty.",
      egTitle:"🇪🇬 من داخل مصر فقط", egNote:"إذا أعجبك التطبيق وشعرت أنه ساعدك، يمكنك دعمنا بأي مبلغ تحبّه، حتى لو كان صغيرًا. من داخل مصر فقط الآن — المبلغ يبقى في مصر.",
      egCopy:"نسخ الرقم", egCopied:"تم النسخ! 01285262004", egWarn:"لا ترسل أبدًا رقم PIN أو رمز التحقق لأي شخص."
    },
    es:{
      btn:"☕ Da las gracias", badge:"PARA MAYORES 💛", title:"Si esta app ayudó a tu familia…",
      note:"Green Frog Kids es gratis para todos los niños. Hecho por 🐸 Green Frog. Si ayudó a tu familia, un pequeño agradecimiento me ayuda a crear más niveles.",
      privacy:"Aquí no se recogen datos de niños. Los adultos eligen cómo dar las gracias; los datos de pago quedan solo aquí.",
      go:"☕ Dar las gracias en Boosty", close:"Ahora no", thanks:"¡Gracias! Gracias a ti habrá nuevos niveles. 🐾", open:"Abrir la nota",
      worldTitle:"🌍 Fuera de Egipto", worldNote:"Para todos los demás: un pequeño agradecimiento en Boosty.",
      egTitle:"🇪🇬 Solo dentro de Egipto", egNote:"Si te gusta la app y sientes que te ha ayudado, puedes apoyarnos con cualquier cantidad que quieras, aunque sea pequeña. Por ahora solo desde Egipto: el dinero se queda en Egipto.",
      egCopy:"Copiar número", egCopied:"¡Copiado! 01285262004", egWarn:"Nunca envíes tu PIN ni tu código SMS a nadie."
    },
    fr:{
      btn:"☕ Remercier", badge:"POUR LES GRANDS 💛", title:"Si cette appli a aidé votre famille…",
      note:"Green Frog Kids est gratuit pour tous les enfants. Réalisé par 🐸 Green Frog. S'il a aidé votre famille, un petit merci m'aide à ajouter de nouveaux niveaux.",
      privacy:"Aucune donnée d'enfant n'est collectée. Les adultes choisissent comment remercier ; les coordonnées de paiement restent ici.",
      go:"☕ Remercier sur Boosty", close:"Pas maintenant", thanks:"Merci ! Grâce à vous, de nouveaux niveaux arrivent. 🐾", open:"Ouvrir la note",
      worldTitle:"🌍 Hors d'Égypte", worldNote:"Pour tous les autres : un petit merci sur Boosty.",
      egTitle:"🇪🇬 Uniquement en Égypte", egNote:"Si l'appli vous plaît et que vous avez le sentiment qu'elle vous a aidé, vous pouvez nous soutenir avec le montant de votre choix, même minime. Pour l'instant depuis l'Égypte seulement : l'argent reste en Égypte.",
      egCopy:"Copier le numéro", egCopied:"Copié ! 01285262004", egWarn:"Ne donnez jamais votre code PIN ou votre code SMS."
    },
    de:{
      btn:"☕ Danke sagen", badge:"FÜR ERWACHSENE 💛", title:"Wenn diese App deiner Familie geholfen hat…",
      note:"Green Frog Kids ist für alle Kinder kostenlos. Gemacht von 🐸 Green Frog. Wenn es deiner Familie geholfen hat, hilft ein kleines Dankeschön mir, neue Level hinzuzufügen.",
      privacy:"Hier werden keine Daten von Kindern gespeichert. Erwachsene wählen, wie sie danken; Zahlungsdaten bleiben nur hier.",
      go:"☕ Danke sagen auf Boosty", close:"Später", thanks:"Danke! Dank dir gibt es neue Level. 🐾", open:"Notiz öffnen",
      worldTitle:"🌍 Außerhalb Ägyptens", worldNote:"Für alle anderen: ein kleines Dankeschön auf Boosty.",
      egTitle:"🇪🇬 Nur innerhalb Ägyptens", egNote:"Wenn dir die App gefällt und du das Gefühl hast, dass sie dir geholfen hat, kannst du uns mit einem beliebigen Betrag unterstützen — auch mit einem kleinen. Im Moment nur aus Ägypten — das Geld bleibt in Ägypten.",
      egCopy:"Nummer kopieren", egCopied:"Kopiert! 01285262004", egWarn:"Gib niemals deine PIN oder deinen SMS-Code weiter."
    }
  };

  function cur(){
    var l = "en";
    try{ l = localStorage.getItem("cq_lang") || "en"; }catch(e){}
    return T[l] ? l : "en";
  }
  function txt(k){ return T[cur()][k]; }
  function byId(id){ return document.getElementById(id); }

  var overlay = null, opener = null;

  function showThanks(){
    var th = byId("supportThanks");
    if(th){ th.textContent = txt("thanks"); th.hidden = false; }
  }

  function copyNumber(btn){
    var num = byId("supportEgNumber");
    if(num){ num.textContent = EG_NUMBER; num.style.display = "block"; }
    var done = function(){
      btn.textContent = txt("egCopied");
      if(btn._reset) clearTimeout(btn._reset);
      btn._reset = setTimeout(function(){ btn.textContent = txt("egCopy"); }, 2500);
      showThanks();
    };
    var fallback = function(){
      var tmp = document.createElement("textarea");
      tmp.value = EG_NUMBER;
      tmp.setAttribute("readonly", "");
      tmp.style.position = "fixed";
      tmp.style.top = "-1000px";
      document.body.appendChild(tmp);
      tmp.select();
      try{ document.execCommand("copy"); done(); }
      catch(e){ btn.textContent = txt("egCopy"); }
      document.body.removeChild(tmp);
    };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(EG_NUMBER).then(done, fallback);
    }else{
      fallback();
    }
  }

  function build(){
    overlay = document.createElement("div");
    overlay.id = "supportOverlay";
    overlay.className = "overlay support-overlay";
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="support-card" role="dialog" aria-modal="true" aria-labelledby="supportTitle">' +
        '<button class="icon-btn support-x" type="button" aria-label="Close">✕</button>' +
        '<div class="support-emoji" aria-hidden="true">☕</div>' +
        '<span class="support-badge" id="supportBadge"></span>' +
        '<h2 id="supportTitle"></h2>' +
        '<p class="support-note" id="supportNote"></p>' +
        '<p class="support-privacy" id="supportPrivacy"></p>' +
        '<div class="support-option">' +
          '<div class="support-option-head"><strong id="supportWorldTitle"></strong></div>' +
          '<p class="support-option-note" id="supportWorldNote"></p>' +
          '<a class="btn btn-primary" id="supportGo" href="' + LINK + '" target="_blank" rel="noopener noreferrer"></a>' +
        '</div>' +
        '<div class="support-option">' +
          '<div class="support-option-head"><strong id="supportEgTitle"></strong></div>' +
          '<p class="support-option-note" id="supportEgNote"></p>' +
          '<div class="support-number" id="supportEgNumber" dir="ltr" style="display:none"></div>' +
          '<div class="support-eg-actions"><button class="btn btn-ghost" type="button" id="supportCopy"></button></div>' +
          '<p class="support-warn" id="supportEgWarn"></p>' +
        '</div>' +
        '<div class="support-actions">' +
          '<button class="btn btn-ghost" type="button" id="supportClose" data-support-close></button>' +
        '</div>' +
        '<p class="support-thanks" id="supportThanks" hidden></p>' +
      '</div>';
    document.body.appendChild(overlay);

    overlay.addEventListener("click", function(e){
      if(e.target === overlay){ close(); return; }
      if(e.target.closest && e.target.closest("[data-support-close]")) close();
    });
    overlay.querySelector(".support-x").addEventListener("click", close);
    document.addEventListener("keydown", function(e){
      if(e.key === "Escape" && overlay && !overlay.hidden) close();
    });
    byId("supportGo").addEventListener("click", showThanks);
    byId("supportCopy").addEventListener("click", function(){ copyNumber(this); });
  }

  function fill(){
    if(!overlay) return;
    overlay.setAttribute("dir", cur() === "ar" ? "rtl" : "ltr");
    byId("supportBadge").textContent = txt("badge");
    byId("supportTitle").textContent = txt("title");
    byId("supportNote").textContent = txt("note");
    byId("supportPrivacy").textContent = txt("privacy");
    byId("supportWorldTitle").textContent = txt("worldTitle");
    byId("supportWorldNote").textContent = txt("worldNote");
    byId("supportEgTitle").textContent = txt("egTitle");
    byId("supportEgNote").textContent = txt("egNote");
    byId("supportEgWarn").textContent = txt("egWarn");
    byId("supportGo").textContent = txt("go");
    var cp = byId("supportCopy");
    if(cp){ if(cp._reset) clearTimeout(cp._reset); cp.textContent = txt("egCopy"); }
    var num = byId("supportEgNumber");
    if(num){ num.textContent = ""; num.style.display = "none"; }
    byId("supportClose").textContent = txt("close");
    var th = byId("supportThanks");
    if(th && !th.hidden) th.textContent = txt("thanks");
  }

  function open(e){
    if(!overlay) build();
    opener = (e && e.currentTarget) ? e.currentTarget : null;
    fill();
    overlay.hidden = false;
    try{ document.body.style.overflow = "hidden"; }catch(e){}
    var x = overlay.querySelector(".support-x");
    if(x && x.focus) x.focus();
  }
  function close(){
    if(!overlay) return;
    overlay.hidden = true;
    try{ document.body.style.overflow = ""; }catch(e){}
    if(opener && opener.focus){ try{ opener.focus(); }catch(e){} }
    opener = null;
  }

  function setLabel(btn){
    var t = txt("btn").replace(/^☕\s*/, ""), s = btn.querySelector(".support-open-label");
    if(s) s.textContent = t;
    btn.setAttribute("aria-label", t);
  }

  function init(){
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "support-open";
    btn.id = "supportOpen";
    btn.innerHTML = '<span aria-hidden="true">☕</span> <span class="support-open-label"></span>';
    setLabel(btn);

    // On the coding pages, turn the old direct payment link into the gentle button.
    var direct = document.querySelector('a[href*="boosty.to"]');
    if(direct && direct.parentNode){
      direct.parentNode.replaceChild(btn, direct);
    }else{
      var footer = document.querySelector("footer.footer");
      if(!footer){
        footer = document.createElement("footer");
        footer.className = "footer";
        document.body.appendChild(footer);
      }
      var p = document.createElement("p");
      p.appendChild(btn);
      footer.appendChild(p);
    }
    btn.addEventListener("click", open);

    var sel = byId("langSelect");
    if(sel){
      sel.addEventListener("change", function(){ setLabel(btn); fill(); });
    }
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  }else{
    init();
  }
})();
