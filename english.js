/* English Quest - game engine. Free, offline, no tracking. */
(function(){
  "use strict";
  const DATA = window.CR_ENGLISH;
  if(!DATA){ console.error("English Quest: content not loaded"); return; }
  const I18N = DATA.i18n, LEVELS = DATA.LEVELS;

  let lang = localStorage.getItem("cq_lang") || "en";
  if(!I18N[lang]) lang = "en";
  let soundEnabled = localStorage.getItem("cq_sound") !== "0";
  let progress = {};
  try{ progress = JSON.parse(localStorage.getItem("cq_en")) || {}; }catch(e){ progress = {}; }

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
  const view = document.getElementById("enView");
  const fx = document.getElementById("enFx");
  let current = {name:"map", arg:null};

  function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  function wt(obj){ if(!obj) return ""; return obj[lang] || obj.en || ""; }
  function save(){ localStorage.setItem("cq_en", JSON.stringify(progress)); localStorage.setItem("cq_lang", lang); }
  function esc(s){ return String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

  function unitById(id){
    for(const lv of LEVELS) for(const u of lv.units) if(u.id === id) return u;
    return null;
  }
  function unitIndex(u){ return u ? u.words.map(w=>w.w) : []; }
  function starsOf(id){ const p = progress[id]; return p ? (p.quiz||0) : 0; }
  function unitsNeeded(lv){
    const i = LEVELS.indexOf(lv);
    if(i <= 0) return 0;
    const prev = LEVELS[i-1];
    return prev.units.length ? Math.ceil(prev.units.length / 2) : 0;
  }
  function lockLabel(lv){
    const n = unitsNeeded(lv);
    return t(n === 1 ? "levelLockedOne" : "levelLocked").replace("{n}", n);
  }
  function levelOpen(lv){
    const i = LEVELS.indexOf(lv);
    if(i <= 1) return true; /* first two levels are open for every child */
    const prev = LEVELS[i-1];
    if(!prev.units.length) return false;
    const need = unitsNeeded(lv);
    return prev.units.filter(u=>starsOf(u.id) >= 3).length >= need;
  }
  function unlocked(u){
    if(!u) return false;
    for(const lv of LEVELS){
      const i = lv.units.indexOf(u);
      if(i >= 0) return i === 0 || starsOf(lv.units[i-1].id) >= 3;
    }
    return false;
  }
  function totalStars(){
    let n = 0;
    for(const lv of LEVELS) for(const u of lv.units){
      const p = progress[u.id]; if(p) n += (p.quiz||0) + (p.memory||0);
    }
    return n;
  }

  /* ---------- sound + effects ---------- */
  function speak(text, lng, baby){
    if(!soundEnabled || !window.speechSynthesis) return;
    try{
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lng || "en-US";
      if(chosenVoice && baby) u.voice = chosenVoice;
      u.rate = baby ? 0.9 : 0.82;
      u.pitch = baby ? (chosenVoice ? 1.55 : 1.85) : 1.45;
      u.volume = 1;
      window.speechSynthesis.speak(u);
    }catch(e){}
  }
  function funnyLine(){
    const lines = (I18N[lang] && I18N[lang].funny) || I18N.en.funny || [];
    return lines[Math.floor(Math.random()*lines.length)] || "";
  }
  function chime(ok){
    if(!soundEnabled) return;
    try{
      const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
      const ac = new AC(), o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      const now = ac.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(ok ? 660 : 250, now);
      if(ok) o.frequency.exponentialRampToValueAtTime(990, now + 0.12);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (ok ? 0.3 : 0.15));
      o.start(now); o.stop(now + (ok ? 0.32 : 0.17));
    }catch(e){}
  }
  function burst(anchor){
    if(!fx) return;
    let x = window.innerWidth/2, y = window.innerHeight/2;
    if(anchor && anchor.getBoundingClientRect){
      const r = anchor.getBoundingClientRect(); x = r.left + r.width/2; y = r.top + r.height/2;
    }
    for(let i=0;i<6;i++){
      const s = document.createElement("span");
      s.className = "fx-star"; s.textContent = "⭐";
      s.style.left = (x + (Math.random()*120-60)) + "px";
      s.style.top = (y + (Math.random()*30-15)) + "px";
      s.style.animationDelay = (i*70) + "ms";
      fx.appendChild(s);
      setTimeout(()=>s.remove(), 1500);
    }
  }
  function cheer(ok, anchor){
    chime(ok);
    if(ok){
      burst(anchor);
      speak(funnyLine(), speechLangs[lang] || "en-US", true);
    }
  }
  function toast(msg){
    let el = document.getElementById("enToast");
    if(!el){
      el = document.createElement("div"); el.id = "enToast"; el.className = "en-toast";
      document.body.appendChild(el);
    }
    el.textContent = msg; el.classList.add("show");
    setTimeout(()=>el.classList.remove("show"), 2200);
  }

  /* ---------- language bar ---------- */
  function applyLang(){
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el=>{
      const k = el.getAttribute("data-i18n");
      if(I18N[lang] && I18N[lang][k]) el.textContent = I18N[lang][k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
      const k = el.getAttribute("data-i18n-placeholder");
      if(I18N[lang] && I18N[lang][k]) el.placeholder = I18N[lang][k];
    });
    const sb = document.getElementById("soundToggle");
    if(sb){ sb.textContent = soundEnabled ? t("soundOn") : t("soundOff"); sb.setAttribute("aria-pressed", soundEnabled?"true":"false"); }
    const sel = document.getElementById("langSelect"); if(sel) sel.value = lang;
  }

  /* ---------- views ---------- */
  function show(name, arg){
    current = {name:name, arg:arg||null};
    if(name !== "cards" && name !== "memory" && name !== "quiz") window.scrollTo({top:0, behavior:"smooth"});
    render();
  }
  function render(){
    if(!view) return;
    if(current.name === "map") renderMap();
    else if(current.name === "level") renderLevel(current.arg);
    else if(current.name === "unit") renderUnit(current.arg);
    else if(current.name === "cards") renderCards(current.arg);
    else if(current.name === "memory") renderMemory(current.arg);
    else if(current.name === "quiz") renderQuiz(current.arg);
    else if(current.name === "spell") renderSpell(current.arg);
    else if(current.name === "listen") renderListen(current.arg);
  }

  function renderMap(){
    let nodes = "";
    LEVELS.forEach(lv=>{
      const open = lv.units.length > 0 && levelOpen(lv);
      const got = lv.units.reduce((n,u)=>n+starsOf(u.id),0);
      const max = lv.units.length * 5;
      const sub = open ? (got+" / "+max+" ⭐")
        : (lv.units.length ? lockLabel(lv) : t("comingSoon"));
      nodes += '<button class="en-node '+(open?"open":"shut")+'" type="button" data-level="'+lv.id+'">'
        + '<span class="en-node-emoji">'+lv.emoji+'</span>'
        + '<span class="en-node-body"><strong>'+lv.tag+' · '+esc(wt(lv.name))+'</strong>'
        + '<small>'+esc(sub)+'</small></span>'
        + '<span class="en-node-go">'+(open?"▶":"🔒")+'</span></button>';
    });
    view.innerHTML = ''
      + '<section class="en-hero">'
      +   '<div class="en-hero-text"><p class="tag">'+esc(t("tag"))+'</p>'
      +     '<h1>'+esc(t("heroTitle"))+'</h1><p class="lead">'+esc(t("heroLead"))+'</p>'
      +     '<button id="enStart" class="btn btn-primary" type="button">'+esc(t("startBtn"))+'</button>'
      +     '<button id="enFunny" class="btn btn-ghost" type="button">'+esc(t("funnyBtn"))+'</button></div>'
      +   '<div class="en-hero-art"><span class="en-owl">🦉</span><span class="en-cloud c1">☁️</span><span class="en-cloud c2">☁️</span></div>'
      + '</section>'
      + '<section class="section"><div class="section-head"><h2>'+esc(t("mapTitle"))+'</h2>'
      +   '<p class="sub">'+esc(t("mapSub"))+'</p></div>'
      +   '<p class="en-star-total">⭐ '+esc(t("myStars"))+': <strong id="enTotal">'+totalStars()+'</strong></p>'
      +   '<div class="en-map">'+nodes+'</div></section>';
    document.getElementById("enStart").addEventListener("click", ()=>show("level","a1"));
    document.getElementById("enFunny").addEventListener("click", (e)=>{
      chime(true); burst(e.currentTarget); speak(funnyLine(), speechLangs[lang] || "en-US", true);
    });
    view.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click", ()=>{
      const lv = LEVELS.find(x=>x.id === b.getAttribute("data-level"));
      if(lv && lv.units.length && levelOpen(lv)) show("level", lv.id);
      else toast(lv && lv.units.length ? lockLabel(lv) : t("comingSoon"));
    }));
  }

  function renderLevel(levelId){
    const lv = LEVELS.find(x=>x.id === levelId) || LEVELS[0];
    let cards = "";
    lv.units.forEach((u,i)=>{
      const ok = unlocked(u), st = starsOf(u.id), p = progress[u.id]||{};
      cards += '<div class="en-unit '+(ok?"":"dim")+'">'
        + '<div class="en-unit-head"><span class="en-unit-emoji">'+u.emoji+'</span>'
        +   '<div><h3>'+esc(wt(u.name))+'</h3><p class="tiny">'+st+' / 5 ⭐'+(p.cards?" · 🃏":"")+(p.memory?" · 🧠":"")+'</p></div>'
        +   '<span class="en-unit-lock">'+(ok?"✅":"🔒")+'</span></div>'
        + '<div class="en-unit-games">'
        +   '<button class="btn btn-small btn-ghost" type="button" data-game="cards" data-id="'+u.id+'" '+(ok?"":"disabled")+'>🃏 '+esc(t("cardsTitle"))+'</button>'
        +   '<button class="btn btn-small btn-ghost" type="button" data-game="memory" data-id="'+u.id+'" '+(ok?"":"disabled")+'>🧠 '+esc(t("memoryTitle"))+'</button>'
        +   '<button class="btn btn-small btn-ghost" type="button" data-game="spell" data-id="'+u.id+'" '+(ok?"":"disabled")+'>🔤 '+esc(t("spellTitle"))+'</button>'
        +   '<button class="btn btn-small btn-ghost" type="button" data-game="listen" data-id="'+u.id+'" '+(ok?"":"disabled")+'>🎧 '+esc(t("listenTitle"))+'</button>'
        +   '<button class="btn btn-small btn-primary" type="button" data-game="quiz" data-id="'+u.id+'" '+(ok?"":"disabled")+'>✅ '+esc(t("quizTitle"))+'</button>'
        + '</div>'
        + (ok?"":'<p class="tiny en-locked-tip">'+esc(t("needUnlock"))+'</p>')
        + '</div>';
    });
    view.innerHTML = '<section class="section"><button class="btn btn-small btn-ghost" id="enBack" type="button">'+esc(t("backMap"))+'</button>'
      + '<div class="section-head"><h2>'+lv.emoji+' '+lv.tag+' — '+esc(wt(lv.name))+'</h2></div>'
      + '<div class="en-unit-grid">'+cards+'</div></section>';
    document.getElementById("enBack").addEventListener("click", ()=>show("map"));
    view.querySelectorAll("[data-game]").forEach(b=>b.addEventListener("click", ()=>{
      const game = b.getAttribute("data-game"), id = b.getAttribute("data-id");
      if(game === "cards") startCards(id);
      else if(game === "memory") startMemory(id);
      else if(game === "spell") startSpell(id);
      else if(game === "listen") startListen(id);
      else startQuiz(id);
    }));
  }

  function renderUnit(unitId){
    for(const lv of LEVELS) if(lv.units.some(u=>u.id === unitId)) return renderLevel(lv.id);
    renderMap();
  }

  /* ---------- game 1: word cards ---------- */
  function startCards(id){
    const u = unitById(id); if(!u) return;
    const st = {id:id, i:0, show:false};
    current = {name:"cards", arg:st}; renderCards(st);
  }
  function renderCards(st){
    const u = unitById(st.id); if(!u) return;
    const w = u.words[st.i];
    const dots = u.words.map((_,i)=>'<span class="en-dot '+(i<st.i?"done":(i===st.i?"now":""))+'"></span>').join("");
    view.innerHTML = '<section class="section en-game">'
      + '<button class="btn btn-small btn-ghost" id="enBack" type="button">'+esc(t("backMap"))+'</button>'
      + '<div class="section-head"><h2>🃏 '+esc(t("cardsTitle"))+'</h2><p class="sub">'+esc(t("cardsSub"))+'</p></div>'
      + '<div class="en-card-wrap">'
      +   '<div class="en-card" id="enCard">'
      +     '<div class="en-card-emoji">'+w.e+'</div>'
      +     '<div class="en-card-word" dir="ltr">'+esc(w.w)+'</div>'
      +     '<div class="en-card-mean '+(st.show?"show":"")+'">'+esc(wt(w.tr))+'</div>'
      +   '</div>'
      +   '<div class="en-card-actions">'
      +     '<button class="btn btn-ghost" id="enHear" type="button">'+esc(t("hear"))+'</button>'
      +     '<button class="btn btn-ghost" id="enMean" type="button">'+esc(st.show?t("hideMeaning"):t("showMeaning"))+'</button>'
      +     '<button class="btn btn-primary" id="enNext" type="button">'+esc(st.i===u.words.length-1?t("cardsDone"):t("nextWord"))+'</button>'
      +   '</div><div class="en-dots">'+dots+'</div>'
      + '</div></section>';
    document.getElementById("enBack").addEventListener("click", ()=>show("unit", st.id));
    document.getElementById("enHear").addEventListener("click", ()=>speak(w.w, "en-US"));
    document.getElementById("enMean").addEventListener("click", ()=>{ st.show = !st.show; renderCards(st); });
    document.getElementById("enNext").addEventListener("click", ()=>{
      speak(w.w, "en-US");
      if(st.i >= u.words.length-1){
        if(!progress[st.id]) progress[st.id] = {};
        progress[st.id].cards = 1; save(); cheer(true, view);
        show("unit", st.id);
      } else { st.i++; st.show = false; renderCards(st); }
    });
    speak(w.w, "en-US");
  }

  /* ---------- game 2: memory ---------- */
  function startMemory(id){
    const u = unitById(id); if(!u) return;
    const tiles = [];
    u.words.forEach((w,i)=>{ tiles.push({k:i, type:"e", val:w.e}); tiles.push({k:i, type:"w", val:w.w}); });
    for(let i=tiles.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); const tmp=tiles[i]; tiles[i]=tiles[j]; tiles[j]=tmp; }
    const st = {id:id, tiles:tiles, open:[], matched:[], moves:0};
    current = {name:"memory", arg:st}; renderMemory(st);
  }
  function renderMemory(st){
    const done = st.matched.length === st.tiles.length;
    const tiles = st.tiles.map((tl,i)=>{
      const isOpen = st.open.indexOf(i)>=0 || st.matched.indexOf(i)>=0;
      const cls = "en-tile"+(isOpen?" open":"")+(st.matched.indexOf(i)>=0?" matched":"");
      const label = isOpen ? '<span dir="'+(tl.type==="w"?"ltr":"auto")+'">'+esc(tl.val)+'</span>' : "❓";
      return '<button class="'+cls+'" type="button" data-i="'+i+'">'+label+'</button>';
    }).join("");
    view.innerHTML = '<section class="section en-game">'
      + '<button class="btn btn-small btn-ghost" id="enBack" type="button">'+esc(t("backMap"))+'</button>'
      + '<div class="section-head"><h2>🧠 '+esc(t("memoryTitle"))+'</h2><p class="sub">'+esc(t("memorySub"))+'</p></div>'
      + '<p class="en-hud">'+esc(t("moves"))+': <strong>'+st.moves+'</strong> · '+esc(t("matched"))+': <strong>'+(st.matched.length/2)+' / '+(st.tiles.length/2)+'</strong></p>'
      + (done ? '<div class="en-win"><h3>🎉 '+esc(t("memoryWin"))+'</h3><button class="btn btn-primary" id="enWinBack" type="button">'+esc(t("backMap"))+'</button></div>' : '')
      + '<div class="en-memory">'+tiles+'</div></section>';
    document.getElementById("enBack").addEventListener("click", ()=>show("unit", st.id));
    const wb = document.getElementById("enWinBack"); if(wb) wb.addEventListener("click", ()=>show("unit", st.id));
    view.querySelectorAll("[data-i]").forEach(b=>b.addEventListener("click", ()=>{
      const i = parseInt(b.getAttribute("data-i"),10);
      if(done || st.matched.indexOf(i)>=0 || st.open.indexOf(i)>=0 || st.open.length>=2) return;
      st.open.push(i); renderMemory(st);
      if(st.open.length === 2){
        const a = st.tiles[st.open[0]], b2 = st.tiles[st.open[1]];
        st.moves++;
        if(a.k === b2.k && a.type !== b2.type){
          const got = st.open.slice(); st.matched.push(got[0], got[1]); st.open = [];
          chime(true); speak(a.type==="w" ? a.val : b2.val, "en-US");
          const stars = Math.max(1, 5 - Math.max(0, st.moves - 5));
          if(!progress[st.id]) progress[st.id] = {};
          if(stars > (progress[st.id].memory||0)){ progress[st.id].memory = stars; save(); }
          renderMemory(st);
          if(st.matched.length === st.tiles.length) cheer(true, view);
        } else {
          chime(false);
          const pair = st.open.slice();
          setTimeout(()=>{
            pair.forEach(p=>{ const el = view.querySelector('[data-i="'+p+'"]'); if(el) el.classList.remove("open"); });
            st.open = [];
          }, 650);
        }
      }
    }));
  }

  /* ---------- game 3: quiz ---------- */
  function startQuiz(id){
    const u = unitById(id); if(!u) return;
    const qs = u.words.map((w,i)=>{
      const opts = [w.w];
      u.words.forEach((o,j)=>{ if(j !== i && opts.length < 3) opts.push(o.w); });
      for(let k=opts.length-1;k>0;k--){ const r = Math.floor(Math.random()*(k+1)); const tmp=opts[k]; opts[k]=opts[r]; opts[r]=tmp; }
      return {w:w, opts:opts};
    });
    current = {name:"quiz", arg:{id:id, qs:qs, i:0, score:0, locked:false}};
    renderQuiz(current.arg);
  }
  function renderQuiz(st){
    const u = unitById(st.id); if(!u) return;
    if(st.i >= st.qs.length){
      const n = st.score;
      if(!progress[st.id]) progress[st.id] = {};
      if(n > (progress[st.id].quiz||0)){ progress[st.id].quiz = n; save(); }
      const nextUnit = (function(){
        for(const lv of LEVELS){
          const idx = lv.units.findIndex(x=>x.id === st.id);
          if(idx >= 0) return lv.units[idx+1] || null;
        }
        return null;
      })();
      view.innerHTML = '<section class="section en-game en-result">'
        + '<div class="en-result-card"><div class="en-result-stars">'+("⭐".repeat(Math.max(1,n)))+'</div>'
        + '<h2>'+esc(t("quizDone").replace("{n}", n))+'</h2>'
        + '<div class="en-card-actions">'
        + (nextUnit ? '<button class="btn btn-primary" id="enNextUnit" type="button">'+esc(t("nextUnit"))+'</button>' : '')
        + '<button class="btn btn-ghost" id="enBack" type="button">'+esc(t("backMap"))+'</button></div></div></section>';
      cheer(true, view);
      document.getElementById("enBack").addEventListener("click", ()=>show("unit", st.id));
      const nu = document.getElementById("enNextUnit");
      if(nu) nu.addEventListener("click", ()=>show("unit", nextUnit.id));
      return;
    }
    const q = st.qs[st.i];
    const opts = q.opts.map(o=>'<button class="en-opt" type="button" data-w="'+esc(o)+'" dir="ltr">'+esc(o)+'</button>').join("");
    view.innerHTML = '<section class="section en-game">'
      + '<button class="btn btn-small btn-ghost" id="enBack" type="button">'+esc(t("backMap"))+'</button>'
      + '<div class="section-head"><h2>✅ '+esc(t("quizTitle"))+'</h2><p class="sub">'+esc(t("quizSub"))+'</p></div>'
      + '<div class="en-quiz"><div class="en-quiz-pic">'+q.w.e+'</div>'
      + '<p class="en-quiz-count">'+(st.i+1)+' / '+st.qs.length+'</p>'
      + '<div class="en-opts">'+opts+'</div>'
      + '<div id="enFeed" class="en-feed" aria-live="polite"></div></div></section>';
    document.getElementById("enBack").addEventListener("click", ()=>show("unit", st.id));
    view.querySelectorAll("[data-w]").forEach(b=>b.addEventListener("click", ()=>{
      if(st.locked) return;
      const val = b.getAttribute("data-w"), feed = document.getElementById("enFeed");
      if(val === q.w.w){
        st.locked = true; st.score++; b.classList.add("right");
        feed.textContent = t("correct"); feed.className = "en-feed ok";
        cheer(true, b);
        setTimeout(()=>{ st.i++; st.locked = false; renderQuiz(st); }, 750);
      } else {
        b.classList.add("wrong"); feed.textContent = t("notYet"); feed.className = "en-feed no";
        chime(false);
        setTimeout(()=>b.classList.remove("wrong"), 500);
      }
    }));
  }


  /* ---------- game 4: spell it ---------- */
  function shuffle(arr){ const a = arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function startSpell(id){
    const u = unitById(id); if(!u) return;
    const words = u.words.map(w=>w);
    current = {name:"spell", arg:{id:id, words:words, i:0, built:[], pool:[], done:false, score:0}};
    setupSpellWord(current.arg);
  }
  function setupSpellWord(st){
    const w = st.words[st.i];
    const letters = w.w.replace(/[^a-zA-Z]/g,'').toLowerCase().split('');
    let pool = letters.map((ch,idx)=>({ch:ch, id:idx, used:false}));
    // shuffle but avoid same-as-answer when possible
    let tries = 0;
    do { pool = shuffle(pool); tries++; } while(tries<8 && pool.map(x=>x.ch).join('') === letters.join('') && letters.length>1);
    st.pool = pool;
    st.built = [];
    st.done = false;
    st.answer = letters;
    renderSpell(st);
  }
  function renderSpell(st){
    const u = unitById(st.id); if(!u) return;
    const w = st.words[st.i];
    const answerSlots = st.answer.map((_,idx)=>{
      const b = st.built[idx];
      const ch = b ? b.ch : '';
      return '<button class="en-slot '+(b?'filled':'')+'" type="button" data-slot="'+idx+'">'+esc(ch.toUpperCase())+'</button>';
    }).join('');
    const pool = st.pool.map(p=>{
      return '<button class="en-letter '+(p.used?'used':'')+'" type="button" data-pid="'+p.id+'" '+(p.used?'disabled':'')+'>'+esc(p.ch.toUpperCase())+'</button>';
    }).join('');
    const doneWord = st.built.length === st.answer.length && st.built.map(x=>x.ch).join('') === st.answer.join('');
    const wrongFull = st.built.length === st.answer.length && !doneWord;
    view.innerHTML = '<section class="section en-game">'
      + '<button class="btn btn-small btn-ghost" id="enBack" type="button">'+esc(t("backMap"))+'</button>'
      + '<div class="section-head"><h2>🔤 '+esc(t("spellTitle"))+'</h2><p class="sub">'+esc(t("spellSub"))+'</p></div>'
      + '<div class="en-spell"><div class="en-spell-pic">'+w.e+'</div>'
      +   '<p class="en-quiz-count">'+(st.i+1)+' / '+st.words.length+'</p>'
      +   '<button class="btn btn-ghost btn-small" id="enHear" type="button">'+esc(t("tapHear"))+'</button>'
      +   '<div class="en-slots" dir="ltr">'+answerSlots+'</div>'
      +   '<div class="en-letters" dir="ltr">'+pool+'</div>'
      +   '<div class="en-card-actions"><button class="btn btn-ghost" id="enReset" type="button">'+esc(t("resetBtn"))+'</button></div>'
      +   '<div id="enFeed" class="en-feed '+(doneWord?'ok':(wrongFull?'no':''))+'" aria-live="polite">'+(doneWord?esc(t("correct")):(wrongFull?esc(t("notYet")):''))+'</div>'
      + '</div></section>';
    document.getElementById("enBack").addEventListener("click", ()=>show("unit", st.id));
    document.getElementById("enHear").addEventListener("click", ()=>speak(w.w, "en-US"));
    document.getElementById("enReset").addEventListener("click", ()=>setupSpellWord(st));
    view.querySelectorAll('[data-pid]').forEach(b=>b.addEventListener('click', ()=>{
      if(st.done) return;
      const pid = parseInt(b.getAttribute('data-pid'),10);
      const piece = st.pool.find(x=>x.id===pid);
      if(!piece || piece.used) return;
      if(st.built.length >= st.answer.length) return;
      piece.used = true;
      st.built.push(piece);
      const doneNow = st.built.length === st.answer.length && st.built.map(x=>x.ch).join('') === st.answer.join('');
      const fullWrong = st.built.length === st.answer.length && !doneNow;
      if(doneNow){
        st.done = true; st.score++;
        chime(true); burst(b); speak(w.w, "en-US");
        renderSpell(st);
        setTimeout(()=>{
          if(st.i >= st.words.length - 1){
            if(!progress[st.id]) progress[st.id] = {};
            const stars = Math.max(1, Math.round((st.score / st.words.length) * 5));
            if(stars > (progress[st.id].spell||0)){ progress[st.id].spell = stars; save(); }
            view.innerHTML = '<section class="section en-game en-result"><div class="en-result-card"><div class="en-result-stars">'+("⭐".repeat(stars))+'</div>'
              + '<h2>'+esc(t("spellDone"))+'</h2><div class="en-card-actions"><button class="btn btn-primary" id="enBack2" type="button">'+esc(t("backMap"))+'</button></div></div></section>';
            cheer(true, view);
            document.getElementById("enBack2").addEventListener("click", ()=>show("unit", st.id));
          } else {
            st.i++; setupSpellWord(st);
          }
        }, 900);
      } else {
        if(fullWrong){ chime(false); }
        else { chime(true); }
        renderSpell(st);
        if(fullWrong){
          setTimeout(()=>{ // auto reset wrong attempt
            st.pool.forEach(x=>x.used=false); st.built=[]; st.done=false; renderSpell(st);
          }, 700);
        }
      }
    }));
    view.querySelectorAll('[data-slot]').forEach(b=>b.addEventListener('click', ()=>{
      if(st.done) return;
      const idx = parseInt(b.getAttribute('data-slot'),10);
      const piece = st.built[idx];
      if(!piece) return;
      // remove this and all after it
      for(let k=st.built.length-1;k>=idx;k--){ st.built[k].used=false; st.built.pop(); }
      renderSpell(st);
    }));
    if(st.i === 0 && st.built.length === 0) speak(w.w, "en-US");
  }

  /* ---------- game 5: listen & pick ---------- */
  function startListen(id){
    const u = unitById(id); if(!u) return;
    const qs = u.words.map((w,i)=>{
      const opts = [w];
      u.words.forEach((o,j)=>{ if(j !== i && opts.length < 4) opts.push(o); });
      for(let k=opts.length-1;k>0;k--){ const r=Math.floor(Math.random()*(k+1)); const tmp=opts[k]; opts[k]=opts[r]; opts[r]=tmp; }
      return {w:w, opts:opts};
    });
    current = {name:"listen", arg:{id:id, qs:qs, i:0, score:0, locked:false}};
    renderListen(current.arg);
  }
  function renderListen(st){
    const u = unitById(st.id); if(!u) return;
    if(st.i >= st.qs.length){
      const n = st.score;
      if(!progress[st.id]) progress[st.id] = {};
      const stars = Math.max(1, Math.round((n / st.qs.length) * 5));
      if(stars > (progress[st.id].listen||0)){ progress[st.id].listen = stars; save(); }
      view.innerHTML = '<section class="section en-game en-result">'
        + '<div class="en-result-card"><div class="en-result-stars">'+("⭐".repeat(stars))+'</div>'
        + '<h2>'+esc(t("listenDone"))+'</h2>'
        + '<div class="en-card-actions"><button class="btn btn-primary" id="enBack" type="button">'+esc(t("backMap"))+'</button></div></div></section>';
      cheer(true, view);
      document.getElementById("enBack").addEventListener("click", ()=>show("unit", st.id));
      return;
    }
    const q = st.qs[st.i];
    const opts = q.opts.map(o=>'<button class="en-pic-opt" type="button" data-w="'+esc(o.w)+'"><span class="en-pic-emoji">'+o.e+'</span><span class="en-pic-label" dir="ltr">'+esc(o.w)+'</span></button>').join("");
    view.innerHTML = '<section class="section en-game">'
      + '<button class="btn btn-small btn-ghost" id="enBack" type="button">'+esc(t("backMap"))+'</button>'
      + '<div class="section-head"><h2>🎧 '+esc(t("listenTitle"))+'</h2><p class="sub">'+esc(t("listenSub"))+'</p></div>'
      + '<div class="en-quiz"><div class="en-quiz-pic">🔊</div>'
      + '<p class="en-quiz-count">'+(st.i+1)+' / '+st.qs.length+'</p>'
      + '<button class="btn btn-primary" id="enHear" type="button">'+esc(t("tapHear"))+'</button>'
      + '<div class="en-pic-opts">'+opts+'</div>'
      + '<div id="enFeed" class="en-feed" aria-live="polite"></div></div></section>';
    document.getElementById("enBack").addEventListener("click", ()=>show("unit", st.id));
    document.getElementById("enHear").addEventListener("click", ()=>speak(q.w.w, "en-US"));
    setTimeout(()=>speak(q.w.w, "en-US"), 250);
    view.querySelectorAll("[data-w]").forEach(b=>b.addEventListener("click", ()=>{
      if(st.locked) return;
      const val = b.getAttribute("data-w"), feed = document.getElementById("enFeed");
      if(val === q.w.w){
        st.locked = true; st.score++; b.classList.add("right");
        feed.textContent = t("correct"); feed.className = "en-feed ok";
        cheer(true, b);
        setTimeout(()=>{ st.i++; st.locked = false; renderListen(st); }, 750);
      } else {
        b.classList.add("wrong"); feed.textContent = t("notYet"); feed.className = "en-feed no";
        chime(false);
        speak(q.w.w, "en-US");
        setTimeout(()=>b.classList.remove("wrong"), 500);
      }
    }));
  }

  /* ---------- onboarding ---------- */
  function showGuide(){
    const el = document.getElementById("guideOverlay"); if(!el) return;
    const steps = (I18N[lang] && I18N[lang].steps) || I18N.en.steps;
    let i = 0;
    el.hidden = false;
    const title = document.getElementById("guideTitle"), emoji = document.getElementById("guideEmoji");
    const st = document.getElementById("guideStepTitle"), sd = document.getElementById("guideStepText");
    const dots = document.getElementById("guideDots");
    function draw(){
      const s = steps[i];
      title.textContent = t("appName"); emoji.textContent = s.e; st.textContent = s.t; sd.textContent = s.d;
      dots.innerHTML = steps.map((_,k)=>'<span class="guide-dot '+(k===i?"on":"")+'"></span>').join("");
    }
    function close(){ el.hidden = true; localStorage.setItem("cq_en_onboarded","1"); }
    document.getElementById("guidePrev").onclick = ()=>{ if(i>0){ i--; draw(); } };
    document.getElementById("guideNext").onclick = ()=>{ if(i<steps.length-1){ i++; draw(); } else close(); };
    document.getElementById("guideSkip").onclick = close;
    document.getElementById("guideClose").onclick = close;
    el.onclick = (e)=>{ if(e.target === el) close(); };
    draw();
  }

  /* ---------- wire topbar + init ---------- */
  const sel = document.getElementById("langSelect");
  if(sel) sel.addEventListener("change", ()=>{ lang = sel.value; pickVoice(); save(); applyLang(); render(); });
  const sb = document.getElementById("soundToggle");
  if(sb) sb.addEventListener("click", ()=>{
    soundEnabled = !soundEnabled; localStorage.setItem("cq_sound", soundEnabled?"1":"0"); applyLang();
    if(soundEnabled) speak(funnyLine(), speechLangs[lang] || "en-US", true);
  });
  const hb = document.getElementById("helpBtn");
  if(hb) hb.addEventListener("click", showGuide);
  const navMap = document.getElementById("enNavMap");
  if(navMap) navMap.addEventListener("click", ()=>show("map"));

  applyLang();
  show("map");
  if(!localStorage.getItem("cq_en_onboarded")) setTimeout(showGuide, 400);
})();
