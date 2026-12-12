/* Tiny Corner - big-button tap games for ages 3+. Free, offline, no tracking. */
(function(){
  "use strict";
  const DATA = window.CR_TINY;
  if(!DATA){ console.error("Tiny Corner: content not loaded"); return; }
  const I18N = DATA.i18n, WORDS = DATA.WORDS;
  const GAMES = ["animal","abc","color","deed","clap","shape","count","size","same","odd","daynight","weather","feeling"];
  const LIST_KEY = {animal:"animals", abc:"letters", color:"colors", deed:"deeds", shape:"shapes", count:"counts", same:"animals", size:"animals", odd:"animals", daynight:"animals", weather:"weather", feeling:"feelings"};
  const TOTAL_GEMS = GAMES.length + 1;
  const MAX_LEVEL = 3;
  const ABC_CAPS = [5,10,15,20,26];
  const ROUNDS = 2;
  const ICONS = {animal:"🐾",abc:"🔤",color:"🌈",deed:"💛",clap:"👏",shape:"🔺",count:"🔢",size:"🐘",same:"🎯",odd:"🔀",daynight:"☀️",weather:"🌦️",feeling:"😊"};

  let lang = localStorage.getItem("cq_lang") || "en";
  if(!I18N[lang]) lang = "en";
  let soundEnabled = localStorage.getItem("cq_sound") !== "0";
  let gems = 0;
  try{ gems = Number(localStorage.getItem("cq_gems")) || 0; }catch(e){ gems = 0; }
  let done = {};
  try{ done = JSON.parse(localStorage.getItem("cq_tiny")) || {}; }catch(e){ done = {}; }

  const speechLangs = {en:"en-US", ru:"ru-RU", ar:"ar-SA", es:"es-ES", fr:"fr-FR", de:"de-DE"};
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

  const view = document.getElementById("tinyView");
  let game = null;

  function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  function esc(s){ return String(s).replace(/[&<>\"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'\"':"&quot;"}[c])); }
  function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
  function maxLevel(type){ return type === "abc" ? ABC_CAPS.length : MAX_LEVEL; }
  function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
  function fill(s, map){ return String(s).replace(/\{(\w+)\}/g, (_,k)=> (map[k] !== undefined ? map[k] : "")); }
  function save(){ localStorage.setItem("cq_tiny", JSON.stringify(done)); localStorage.setItem("cq_lang", lang); }
  function addGem(){ gems += 1; localStorage.setItem("cq_gems", String(gems)); }
  function tinyCount(){ return GAMES.filter(g=>done[g]).length + (done.bonus ? 1 : 0); }
  /* first two games are always open; each next one opens when the game before it is finished */
  function gameOpen(i){ return i <= 1 || !!done[GAMES[i-1]]; }

  /* ---------- voice + sound ---------- */
  function speak(text){
    if(!soundEnabled || !window.speechSynthesis) return;
    try{
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = speechLangs[lang] || "en-US";
      if(chosenVoice) u.voice = chosenVoice;
      u.rate = 0.8; u.pitch = chosenVoice ? 1.6 : 1.85; u.volume = 1;
      window.speechSynthesis.speak(u);
    }catch(e){}
  }
  function stopVoice(){ try{ if(window.speechSynthesis) window.speechSynthesis.cancel(); }catch(e){} }

  /* ---------- animal voice for correct answers ---------- */
  const ANIMAL_SOUNDS = {
    "🐱":{f:640,to:380,type:"sine",dur:0.34},
    "🐶":{f:230,to:120,type:"sawtooth",dur:0.16},
    "🐰":{f:900,to:1300,type:"sine",dur:0.12},
    "🐻":{f:120,to:80,type:"sawtooth",dur:0.34},
    "🦊":{f:520,to:300,type:"triangle",dur:0.16},
    "🐸":{f:180,to:130,type:"square",dur:0.22},
    "🦆":{f:440,to:260,type:"square",dur:0.14},
    "🐮":{f:160,to:110,type:"sine",dur:0.5},
    "🐦":{f:1200,to:1800,type:"sine",dur:0.1}
  };
  const CHEER_ANIMALS = ["🐱","🐶","🐸","🦆","🐮","🐦"];
  function playAnimalVoice(emoji){
    if(!soundEnabled) return;
    const s = ANIMAL_SOUNDS[emoji]; if(!s) return;
    try{
      const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      const ac = new AC(), o = ac.createOscillator(), g = ac.createGain(), now = ac.currentTime;
      o.type = s.type;
      o.frequency.setValueAtTime(s.f, now);
      o.frequency.exponentialRampToValueAtTime(Math.max(60, s.to), now + s.dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + s.dur);
      o.connect(g); g.connect(ac.destination);
      o.start(now); o.stop(now + s.dur + 0.02);
    }catch(e){}
  }
  function correctEmoji(){
    if(!game) return null;
    if(game.type === "odd") return game.oddFace;
    if(game.type === "animal" || game.type === "same") return WORDS[lang].animals[game.target].e;
    return null;
  }
  function animalCheer(){
    const emoji = correctEmoji() || pick(CHEER_ANIMALS);
    playAnimalVoice(emoji);
    const old = document.getElementById("tinyCheer"); if(old) old.remove();
    const box = document.createElement("div");
    box.id = "tinyCheer"; box.className = "tiny-cheer";
    box.innerHTML = '<span class="tiny-cheer-animal">'+emoji+'</span>'
      + '<span class="tiny-cheer-words">'+esc(pick(I18N[lang].praise))+'</span>';
    document.body.appendChild(box);
    setTimeout(()=>{ if(box.parentNode) box.remove(); }, 850);
  }
  function chime(){
    if(!soundEnabled) return;
    try{
      const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      const ac = new AC(), o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      const now = ac.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(720, now);
      o.frequency.exponentialRampToValueAtTime(1080, now + 0.12);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.13, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      o.start(now); o.stop(now + 0.32);
    }catch(e){}
  }
  function prompt(){
    if(!game || game.done) return;
    let msg;
    if(game.type === "abc"){
      const item = WORDS[lang].letters[game.target];
      msg = fill(t("abcFind"), {e:item.e, w:item.w});
    }else if(game.type === "clap"){
      msg = fill(t("tapTimes"), {n:game.need});
    }else if(game.type === "count"){
      msg = t("howMany");
    }else if(game.type === "size"){
      msg = t(game.big ? "big" : "small");
    }else if(game.type === "same"){
      msg = t("findSame");
    }else if(game.type === "odd"){
      msg = t("odd");
    }else if(game.type === "daynight"){
      msg = t(game.isDay ? "day" : "night");
    }else{
      const item = WORDS[lang][LIST_KEY[game.type]][game.target];
      msg = fill(t((game.type === "deed" || game.type === "shape") ? "which" : "where"), {w:item.w});
    }
    speak(msg);
  }

  /* ---------- chrome ---------- */
  function applyLang(){
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el=>{
      const k = el.getAttribute("data-i18n");
      if(I18N[lang] && I18N[lang][k]) el.textContent = I18N[lang][k];
    });
    const sb = document.getElementById("soundToggle");
    if(sb) sb.textContent = soundEnabled ? "🔊" : "🔇";
    const sel = document.getElementById("langSelect"); if(sel) sel.value = lang;
  }
  function showPick(){ stopVoice(); game = null; renderPick(); }
  function gemLine(){
    return '<p class="tiny-gems">'+esc(t("gems"))+': <strong>💎 '+gems+'</strong> · '
      + esc(t("tinyGems"))+' <strong>'+tinyCount()+'/'+TOTAL_GEMS+'</strong></p>';
  }

  /* ---------- picker ---------- */
  function renderPick(){
    const cards = GAMES.map((type,idx)=>{
      const open = gameOpen(idx);
      const ok = done[type] ? ' <span class="tiny-done">✓</span>' : '';
      return '<button class="tiny-card'+(open?"":" tiny-locked")+'" type="button" data-act="game" data-game="'+type+'"'+(open?"":" disabled")+'>'
        + '<span class="tiny-card-icon">'+ICONS[type]+'</span>'
        + '<strong>'+esc(t("g"+type[0].toUpperCase()+type.slice(1)))+'</strong>'
        + '<span class="tiny-card-sub">'+(open ? esc(t("g"+type[0].toUpperCase()+type.slice(1)+"Sub")) : esc(t("locked")))+'</span>'
        + ok + (open?"":' <span class="tiny-lock">🔒</span>') + '</button>';
    }).join("");
    view.innerHTML = '<section class="section tiny-pick">'
      + '<div class="section-head"><h1>'+esc(t("pickTitle"))+'</h1><p class="sub">'+esc(t("pickSub"))+'</p></div>'
      + '<div class="tiny-jar"><span class="tiny-jar-title">'+esc(t("gemJar"))+'</span>'
      +   '<span class="tiny-jar-dots">'+Array.from({length:TOTAL_GEMS},(_,i)=>'<span class="'+(i<tinyCount()?"tiny-gem on":"tiny-gem")+'">💎</span>').join("")+'</span>'
      + '</div>' + gemLine()
      + '<div class="tiny-grid">'+cards+'</div></section>';
  }

  /* ---------- questions ---------- */
  function needFor(level){ return 1 + Math.floor(Math.random()*3) + (level - 1); }
  function makeQuestion(){
    if(game.type === "odd"){
      const list = WORDS[lang].animals;
      game.baseFace = pick(list).e;
      game.oddFace = pick(list.filter(x=>x.e !== game.baseFace)).e;
      game.oddIdx = Math.floor(Math.random()*3);
      game.choiceFaces = [0,1,2].map(i=> i === game.oddIdx ? game.oddFace : game.baseFace);
      return;
    }
    if(game.type === "daynight"){
      game.isDay = Math.random() < 0.5;
      return;
    }
    if(game.type === "size"){
      const list = WORDS[lang].animals;
      const a = pick(list).e;
      let b = pick(list).e;
      while(b === a) b = pick(list).e;
      game.faces = [a,b];
      game.big = Math.random() < 0.5;
      game.bigFirst = Math.random() < 0.5;
      return;
    }
    const list = WORDS[lang][LIST_KEY[game.type]];
    const cap = game.type === "count" ? [3,5,6][game.level-1] : game.type === "abc" ? ABC_CAPS[game.level-1] : list.length;
    game.target = Math.floor(Math.random()*cap);
    const others = shuffle(list.map((_,i)=>i).filter(i=>i!==game.target && i<cap)).slice(0,2);
    game.choices = shuffle([game.target].concat(others));
  }
  function setupLevel(){
    if(game.type === "clap"){ game.need = needFor(game.level); game.taps = 0; }
    else makeQuestion();
  }
  function startGame(type){
    const idx = GAMES.indexOf(type);
    if(idx < 0 || !gameOpen(idx)) return;
    game = {type:type, level:1, round:0, need:0, taps:0, done:false, got:0,
            target:0, choices:[], faces:[], big:false, bigFirst:false,
            baseFace:"", oddFace:"", oddIdx:0, choiceFaces:[], isDay:false};
    setupLevel();
    renderGame();
    prompt();
  }
  function renderGame(){
    if(!game) return renderPick();
    const titleKey = "g"+game.type[0].toUpperCase()+game.type.slice(1);
    let body = "";
    if(game.type === "clap"){
      body = '<div class="tiny-clap-stars">'+Array.from({length:game.need},(_,i)=>
          '<span class="'+(i<game.taps?"tiny-clap-on":"")+'">⭐</span>').join("")+'</div>'
        + '<button class="tiny-tap" type="button" data-act="tap">'+esc(t("tapMe"))+'</button>'
        + '<p class="tiny-count">'+game.taps+' / '+game.need+'</p>';
    }else if(game.type === "abc"){
      const item = WORDS[lang].letters[game.target];
      body = '<p class="tiny-caption">'+esc(fill(t("abcFind"), {e:item.e, w:item.w}))+'</p>'
        + '<div class="tiny-model abc-model" dir="ltr">'+item.p+' '+esc(item.w)+'</div>'
        + '<div class="tiny-choices abc-choices">'+game.choices.map(idx=>
            '<button class="tiny-choice abc-choice" type="button" data-act="choice" data-idx="'+idx+'" dir="ltr">'
            + WORDS[lang].letters[idx].e + '</button>').join("")+'</div>';
    }else if(game.type === "count"){
      const dots = Array.from({length:game.target+1},()=>'<span class="tiny-dot-big">🔵</span>').join("");
      body = '<p class="tiny-caption">'+esc(t("howMany"))+'</p>'
        + '<div class="tiny-dot-row">'+dots+'</div>'
        + '<div class="tiny-choices">'+game.choices.map(idx=>
            '<button class="tiny-choice" type="button" data-act="choice" data-idx="'+idx+'">'
            + WORDS[lang].counts[idx].e + '</button>').join("")+'</div>';
    }else if(game.type === "size"){
      const bigIdx = game.bigFirst ? 0 : 1;
      body = '<p class="tiny-caption">'+esc(t(game.big ? "big" : "small"))+'</p>'
        + '<div class="tiny-choices">'+game.faces.map((face,i)=>
            '<button class="tiny-choice '+(bigIdx===i ? "tiny-big" : "tiny-small")+'" type="button" '
            + 'data-act="size" data-big="'+(bigIdx===i)+'">'+face+'</button>').join("")+'</div>';
    }else if(game.type === "same"){
      body = '<p class="tiny-caption">'+esc(t("findSame"))+'</p>'
        + '<div class="tiny-model">'+WORDS[lang].animals[game.target].e+'</div>'
        + '<div class="tiny-choices">'+game.choices.map(idx=>
            '<button class="tiny-choice" type="button" data-act="choice" data-idx="'+idx+'">'
            + WORDS[lang].animals[idx].e + '</button>').join("")+'</div>';
    }else if(game.type === "odd"){
      body = '<p class="tiny-caption">'+esc(t("odd"))+'</p>'
        + '<div class="tiny-choices">'+game.choiceFaces.map((face,i)=>
            '<button class="tiny-choice" type="button" data-act="odd" data-idx="'+i+'">'
            + face + '</button>').join("")+'</div>';
    }else if(game.type === "daynight"){
      body = '<p class="tiny-caption">'+esc(t(game.isDay ? "day" : "night"))+'</p>'
        + '<div class="tiny-choices tiny-scenes">'
        + '<button class="tiny-choice tiny-scene" type="button" data-act="daynight" data-day="true">☀️</button>'
        + '<button class="tiny-choice tiny-scene" type="button" data-act="daynight" data-day="false">🌙</button>'
        + '</div>';
    }else{
      const promptKey = (game.type === "deed" || game.type === "shape" || game.type === "weather" || game.type === "feeling") ? "which" : "where";
      const item = WORDS[lang][LIST_KEY[game.type]][game.target];
      body = '<p class="tiny-caption">'+esc(fill(t(promptKey), {w:item.w}))+'</p>'
        + '<div class="tiny-choices">'+game.choices.map(idx=>
            '<button class="tiny-choice" type="button" data-act="choice" data-idx="'+idx+'">'
            + WORDS[lang][LIST_KEY[game.type]][idx].e + '</button>').join("")+'</div>';
    }
    view.innerHTML = '<section class="section tiny-game">'
      + '<div class="tiny-game-top">'
      +   '<button class="btn btn-small btn-ghost" type="button" data-act="home">'+esc(t("back"))+'</button>'
      +   '<h2>'+esc(t(titleKey))+'</h2>'
      +   '<button class="btn btn-small btn-ghost" type="button" data-act="listen">'+esc(t("listen"))+'</button>'
      + '</div>'
      + '<div class="tiny-level">'+esc(fill(t("level"), {n:game.level, total:maxLevel(game.type)}))+' '
      +   Array.from({length:maxLevel(game.type)},(_,i)=>'<span class="'+(i<game.level?"tiny-lv on":"tiny-lv")+'">⭐</span>').join("")+'</div>'
      + '<div class="tiny-stage">'+body+'</div>'
      + '<div class="tiny-dots">'+Array.from({length:ROUNDS},(_,i)=>
          '<span class="'+(i<game.round?"tiny-dot on":"tiny-dot")+'"></span>').join("")+'</div>'
      + gemLine()
      + '</section>';
  }
  function renderFinish(){
    if(!game) return;
    const bonus = game.got === 2;
    const title = bonus ? t("bonusTitle") : t("doneTitle");
    const text = bonus ? t("bonusText") : t("doneText");
    const idx = GAMES.indexOf(game.type);
    const next = GAMES[idx + 1];
    const hasNext = !!next && gameOpen(idx + 1);
    view.innerHTML = '<section class="section tiny-finish">'
      + '<div class="tiny-finish-card"><div class="tiny-finish-gem">💎</div>'
      + '<h2>'+esc(title)+'</h2><p>'+esc(text)+'</p>'
      + '<p class="tiny-finish-count">'+esc(t("gems"))+': <strong>💎 '+gems+'</strong></p>'
      + '<div class="en-card-actions">'
      +   (hasNext ? '<button class="btn btn-primary" type="button" data-act="nextgame" data-game="'+next+'">'+esc(fill(t("nextGame"),{n:idx+2}))+'</button>' : '')
      +   '<button class="btn '+(hasNext?"btn-ghost":"btn-primary")+'" type="button" data-act="again">'+esc(t("again"))+'</button>'
      +   '<button class="btn btn-ghost" type="button" data-act="home">'+esc(t("back"))+'</button>'
      + '</div></div></section>';
    chime();
  }
  function advance(){
    game.round += 1;
    animalCheer();
    if(game.round >= ROUNDS){
      if(game.level < maxLevel(game.type)){
        game.level += 1; game.round = 0;
        setupLevel(); renderGame(); prompt();
        return;
      }
      completeGame(); return;
    }
    setupLevel(); renderGame(); prompt();
  }
  function wrong(b){
    speak(t("try"));
    if(b){ b.classList.add("tiny-shake"); setTimeout(()=>b.classList.remove("tiny-shake"), 420); }
  }
  function choose(idx, btn){
    if(!game || game.done || game.type === "clap") return;
    if(Number(idx) === game.target) advance();
    else wrong(btn);
  }
  function chooseSize(big, btn){
    if(!game || game.done || game.type !== "size") return;
    if(big === game.big) advance();
    else wrong(btn);
  }
  function chooseOdd(idx, btn){
    if(!game || game.done || game.type !== "odd") return;
    if(Number(idx) === game.oddIdx) advance();
    else wrong(btn);
  }
  function chooseDayNight(isDay, btn){
    if(!game || game.done || game.type !== "daynight") return;
    if(isDay === game.isDay) advance();
    else wrong(btn);
  }
  function tap(){
    if(!game || game.done || game.type !== "clap") return;
    game.taps += 1;
    if(game.taps >= game.need){ advance(); return; }
    renderGame();
  }
  function completeGame(){
    const type = game.type;
    let got = 0;
    if(!done[type]){ done[type] = 1; addGem(); got = 1; }
    if(GAMES.every(g=>done[g]) && !done.bonus){ done.bonus = 1; addGem(); got = 2; }
    save();
    game.done = true; game.got = got;
    renderFinish();
  }

  /* ---------- wire + init ---------- */
  view.addEventListener("click", e=>{
    const b = e.target.closest("[data-act]");
    if(!b) return;
    const act = b.getAttribute("data-act");
    if(act === "game") startGame(b.getAttribute("data-game"));
    else if(act === "nextgame") startGame(b.getAttribute("data-game"));
    else if(act === "home") showPick();
    else if(act === "listen") prompt();
    else if(act === "choice") choose(b.getAttribute("data-idx"), b);
    else if(act === "size") chooseSize(b.getAttribute("data-big") === "true", b);
    else if(act === "odd") chooseOdd(b.getAttribute("data-idx"), b);
    else if(act === "daynight") chooseDayNight(b.getAttribute("data-day") === "true", b);
    else if(act === "tap") tap();
    else if(act === "again") startGame(game.type);
  });
  const sel = document.getElementById("langSelect");
  if(sel) sel.addEventListener("change", ()=>{
    lang = sel.value; pickVoice(); save(); applyLang();
    if(game && !game.done) setupLevel();
    if(game) renderGame(); else renderPick();
    prompt();
  });
  const sb = document.getElementById("soundToggle");
  if(sb) sb.addEventListener("click", ()=>{
    soundEnabled = !soundEnabled;
    localStorage.setItem("cq_sound", soundEnabled ? "1" : "0");
    applyLang();
    if(soundEnabled) prompt();
  });

  applyLang();
  const startParam = new URLSearchParams(location.search).get("game");
  if(startParam && GAMES.includes(startParam) && gameOpen(GAMES.indexOf(startParam))) startGame(startParam);
  else renderPick();
})();
