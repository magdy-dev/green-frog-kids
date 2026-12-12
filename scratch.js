/* Scratch Studio — kids pick blocks, run a mini game or story. 10 levels, no media files. */
(function(){
  const DATA = window.CR_SCRATCH;
  if(!DATA){ return; }
  const I18N = DATA.i18n, LEVELS = DATA.LEVELS;
  const KEY = "cq_scratch";
  const $ = id => document.getElementById(id);
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  let lang = localStorage.getItem("cq_lang") || "en";
  if(!I18N[lang]) lang = "en";
  let progress = {stars:{}, unlocked:0};
  try{
    const saved = JSON.parse(localStorage.getItem(KEY));
    if(saved && typeof saved === "object"){
      progress.stars = saved.stars || {};
      progress.unlocked = Math.min(9, Math.max(0, saved.unlocked || 0));
    }
  }catch(e){}
  let cur = 0, workspace = null, running = false;

  function t(k){ return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  function wt(obj){ return (obj && (obj[lang] || obj.en)) || ""; }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(progress)); }catch(e){} }

  function applyLang(){
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.getAttribute("data-i18n")); });
    const msgs = (window.BLOCKLY_MSGS && (window.BLOCKLY_MSGS[lang] || window.BLOCKLY_MSGS.en)) || {};
    if(Blockly.setLocale){ try{ Blockly.setLocale(msgs); }catch(e){ Object.assign(Blockly.Msg, msgs); } }
    if(workspace && workspace.updateToolbox) workspace.updateToolbox(toolbox());
    renderLevels(); renderLevel();
  }

  /* ---------- blocks ---------- */
  function defineBlocks(){
    if(Blockly.Blocks.scratch_start) return;
    Blockly.Blocks.scratch_start = {init:function(){
      this.appendDummyInput().appendField("🏁 Start");
      this.appendStatementInput("DO");
      this.setColour(40);
      this.setTooltip("Put your blocks inside me.");
    }};
    Blockly.Blocks.scratch_say = {init:function(){
      this.appendDummyInput().appendField("💬").appendField(new Blockly.FieldTextInput("Hello!"), "TEXT");
      this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(160);
    }};
    Blockly.Blocks.scratch_move = {init:function(){
      this.appendDummyInput().appendField("🏃").appendField(new Blockly.FieldDropdown([["→","right"],["←","left"],["↑","up"],["↓","down"]]), "DIR");
      this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(210);
    }};
    Blockly.Blocks.scratch_repeat = {init:function(){
      this.appendDummyInput().appendField("🔁").appendField(new Blockly.FieldNumber(3,1,10,1), "TIMES").appendField("×");
      this.appendStatementInput("DO");
      this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(120);
    }};
    Blockly.Blocks.scratch_if = {init:function(){
      this.appendDummyInput().appendField("❓").appendField(new Blockly.FieldDropdown([["⭐ star","star"],["📦 score 3","score"]]), "COND");
      this.appendStatementInput("DO").appendField("✓");
      this.appendStatementInput("ELSE").appendField("↺");
      this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(290);
    }};
    Blockly.Blocks.scratch_score = {init:function(){
      this.appendDummyInput().appendField("📦 score =").appendField(new Blockly.FieldNumber(0,0,9,1), "VAL");
      this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(330);
    }};
    Blockly.Blocks.scratch_star = {init:function(){
      this.appendDummyInput().appendField("⭐ Star");
      this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(50);
    }};
    Blockly.Blocks.scratch_scene = {init:function(){
      this.appendDummyInput().appendField("🎨").appendField(new Blockly.FieldDropdown([["🏞️ park","park"],["🚀 space","space"],["🏖️ beach","beach"],["🏰 castle","castle"]]), "SCENE");
      this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(260);
    }};
    Blockly.Blocks.scratch_wait = {init:function(){
      this.appendDummyInput().appendField("⏳ Wait");
      this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(190);
    }};
  }

  function toolbox(){
    const cat = (name, colour, types) => ({kind:"category", name:name, colour:colour, contents:types.map(type => ({kind:"block", type:type}))});
    return {kind:"categoryToolbox", contents:[
      cat(t("catStart"), "#f2b134", ["scratch_start"]),
      cat(t("catStory"), "#5ba55b", ["scratch_say","scratch_scene","scratch_wait"]),
      cat(t("catMove"), "#4b6cff", ["scratch_move"]),
      cat(t("catLogic"), "#9b59b6", ["scratch_repeat","scratch_if"]),
      cat(t("catGame"), "#f1c40f", ["scratch_star","scratch_score"])
    ]};
  }

  function initWorkspace(){
    const msgs = (window.BLOCKLY_MSGS && (window.BLOCKLY_MSGS[lang] || window.BLOCKLY_MSGS.en)) || {};
    if(Blockly.setLocale){ try{ Blockly.setLocale(msgs); }catch(e){ Object.assign(Blockly.Msg, msgs); } }
    else { Object.assign(Blockly.Msg, msgs); }
    defineBlocks();
    workspace = Blockly.inject($("blocklyDiv"), {toolbox:toolbox(), renderer:"zelos", trashcan:true, scrollbars:true, zoom:{controls:true, wheel:false, startScale:0.9}});
    workspace.addChangeListener(() => {
      const n = workspace.getAllBlocks(false).length;
      $("blockCount").textContent = n ? (n + " 🧱") : "";
    });
  }

  /* ---------- sample programs ---------- */
  function xmlFor(cmds){
    const blockWithNext = (c, nextXml) => {
      const type = "scratch_" + c[0];
      let inner = "";
      if(c[0] === "repeat") inner += '<field name="TIMES">' + c[1] + '</field><statement name="DO">' + chain(c[2]) + '</statement>';
      else if(c[0] === "if") inner += '<field name="COND">' + c[1] + '</field><statement name="DO">' + chain(c[2]) + '</statement><statement name="ELSE">' + chain(c[3]) + '</statement>';
      else if(c[0] === "say") inner += '<field name="TEXT">' + String(c[1]).replace(/&/g,"&amp;").replace(/</g,"&lt;") + '</field>';
      else if(c[0] === "move") inner += '<field name="DIR">' + c[1] + '</field>';
      else if(c[0] === "score") inner += '<field name="VAL">' + c[1] + '</field>';
      else if(c[0] === "scene") inner += '<field name="SCENE">' + c[1] + '</field>';
      if(nextXml) inner += '<next>' + nextXml + '</next>';
      return '<block type="' + type + '">' + inner + '</block>';
    };
    const chain = list => {
      if(!list || !list.length) return "";
      return blockWithNext(list[0], chain(list.slice(1)));
    };
    return '<xml><block type="scratch_start"><statement name="DO">' + chain(cmds) + '</statement></block></xml>';
  }

  function loadSample(){
    const lv = LEVELS[cur];
    Blockly.Events.disable();
    workspace.clear();
    const dom = Blockly.utils.xml.textToDom(xmlFor(lv.sample || []));
    Blockly.domToWorkspace ? Blockly.domToWorkspace(dom, workspace) : Blockly.Xml.domToWorkspace(dom, workspace);
    Blockly.Events.enable();
    clearStage();
    $("blockCount").textContent = workspace.getAllBlocks(false).length + " 🧱";
  }

  /* ---------- stage ---------- */
  const SCENES = {park:"🏞️", space:"🚀", beach:"🏖️", castle:"🏰"};
  function clearStage(){
    $("scratchActor").style.left = "12px";
    $("scratchActor").style.bottom = "12px";
    $("scratchBubble").hidden = true;
    $("scratchStar").hidden = true;
    $("scratchLog").textContent = "";
    $("scratchResult").textContent = "";
    $("scratchResult").className = "code-result";
    $("scratchScene").textContent = "🏞️";
  }
  function bubble(text){ const b = $("scratchBubble"); b.textContent = text; b.hidden = false; }
  function log(text){ const el = $("scratchLog"); el.textContent = (el.textContent ? el.textContent + "\n" : "") + text; }

  function move(ctx, dir){
    if(dir === "right") ctx.x = Math.min(4, ctx.x + 1);
    if(dir === "left") ctx.x = Math.max(0, ctx.x - 1);
    if(dir === "up") ctx.y = Math.min(2, ctx.y + 1);
    if(dir === "down") ctx.y = Math.max(0, ctx.y - 1);
    $("scratchActor").style.left = (12 + ctx.x * 62) + "px";
    $("scratchActor").style.bottom = (12 + ctx.y * 52) + "px";
    if(ctx.star && !ctx.starGot && ctx.x === 4 && ctx.y === 0){
      ctx.starGot = true; ctx.score += 1;
      $("scratchStar").hidden = true;
      bubble("⭐!"); log("⭐ " + ctx.score);
    }
  }

  async function exec(block, ctx, depth){
    let guard = 0;
    while(block && depth < 8 && guard++ < 80){
      const type = block.type;
      if(type === "scratch_say"){
        const text = block.getFieldValue("TEXT") || "...";
        ctx.trace.push({t:"say", v:text}); bubble(text); log("💬 " + text); await sleep(260);
      } else if(type === "scratch_move"){
        const dir = block.getFieldValue("DIR");
        ctx.trace.push({t:"move", v:dir}); move(ctx, dir); log("🏃 " + dir); await sleep(170);
      } else if(type === "scratch_repeat"){
        const n = Number(block.getFieldValue("TIMES")) || 3;
        ctx.trace.push({t:"repeat", v:n});
        const inner = block.getInputTargetBlock("DO");
        for(let i=0;i<n;i++) await exec(inner, ctx, depth+1);
      } else if(type === "scratch_if"){
        const cond = block.getFieldValue("COND");
        const ok = cond === "star" ? ctx.starGot : ctx.score >= 3;
        ctx.trace.push({t:"if", v:cond});
        await exec(block.getInputTargetBlock(ok ? "DO" : "ELSE"), ctx, depth+1);
      } else if(type === "scratch_score"){
        const v = Number(block.getFieldValue("VAL")) || 0;
        ctx.score = v; ctx.trace.push({t:"score", v:v}); log("📦 " + v); await sleep(150);
      } else if(type === "scratch_star"){
        ctx.star = true; ctx.starGot = false; ctx.trace.push({t:"star"});
        $("scratchStar").hidden = false; log("⭐"); await sleep(150);
      } else if(type === "scratch_scene"){
        const s = block.getFieldValue("SCENE");
        ctx.scene = s; ctx.trace.push({t:"scene", v:s});
        $("scratchScene").textContent = SCENES[s] || "🏞️"; log("🎨 " + s); await sleep(200);
      } else if(type === "scratch_wait"){
        await sleep(300);
      }
      block = block.getNextBlock();
    }
  }

  function passed(rule, ctx){
    const tr = ctx.trace;
    const says = tr.filter(c => c.t === "say");
    const moves = tr.filter(c => c.t === "move");
    switch(rule){
      case "say": return says.length >= 1;
      case "move3": return moves.filter(c => c.v === "right").length >= 3;
      case "repeat3": return tr.some(c => c.t === "repeat" && c.v >= 3) && moves.length >= 3;
      case "sayMove": return says.length >= 1 && moves.length >= 1 && tr.indexOf(says[0]) < tr.indexOf(moves[0]);
      case "scene": return tr.some(c => c.t === "scene");
      case "star": return ctx.starGot;
      case "score3": return ctx.score >= 3;
      case "sayTwice": return says.length >= 2;
      case "ifStar": return tr.some(c => c.t === "if" && c.v === "star") && says.some(c => tr.indexOf(c) > tr.findIndex(x => x.t === "if" && x.v === "star"));
      case "final": return tr.some(c => c.t === "scene") && says.length >= 1 && moves.length >= 3 && ctx.starGot && ctx.score >= 1;
      case "sceneSay": return tr.some(c => c.t === "scene") && says.length >= 1;
      case "repeat5star": return tr.some(c => c.t === "repeat" && c.v >= 5) && ctx.starGot && moves.length >= 5;
      default: return false;
    }
  }

  function chime(ok){
    if(localStorage.getItem("cq_sound") === "0") return;
    try{
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = new AC(), o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination);
      o.frequency.value = ok ? 660 : 220; g.gain.value = 0.05;
      o.start(); o.stop(ac.currentTime + 0.18);
    }catch(e){}
  }
  function burst(anchor){
    const layer = $("fxLayer"); if(!layer) return;
    for(let i=0;i<5;i++){
      const s = document.createElement("span");
      s.className = "fx-star"; s.textContent = "⭐";
      const r = anchor.getBoundingClientRect();
      s.style.left = (r.left + r.width/2 + (i-2)*22) + "px";
      s.style.top = (r.top - 10) + "px";
      layer.appendChild(s);
      setTimeout(() => s.remove(), 1000);
    }
  }

  async function run(){
    if(running) return;
    running = true;
    $("runBtn").disabled = true;
    clearStage();
    const start = workspace.getTopBlocks(true).find(b => b.type === "scratch_start");
    if(!start){
      $("scratchResult").textContent = t("needStart");
      $("scratchResult").className = "code-result no";
      running = false; $("runBtn").disabled = false; return;
    }
    const ctx = {x:0, y:0, score:0, star:false, starGot:false, scene:"park", trace:[]};
    await exec(start.getInputTargetBlock("DO"), ctx, 0);
    const ok = passed(LEVELS[cur].rule, ctx);
    const res = $("scratchResult");
    res.textContent = ok ? t("resultOk") : t("resultNo");
    res.className = "code-result " + (ok ? "ok" : "no");
    $("scoreShow").textContent = "📦 " + ctx.score;
    if(ok){
      progress.stars[LEVELS[cur].id] = 3;
      progress.unlocked = Math.max(progress.unlocked, Math.min(9, cur+1));
      save(); renderLevels(); renderLevel();
      burst($("runBtn"));
    }
    chime(ok);
    running = false; $("runBtn").disabled = false;
  }

  /* ---------- level UI ---------- */
  function renderLevels(){
    const box = $("levelList"); if(!box) return;
    box.innerHTML = "";
    LEVELS.forEach((lv, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sc-level" + (i === cur ? " active" : "") + (i > progress.unlocked ? " locked" : "");
      b.disabled = i > progress.unlocked;
      b.innerHTML = '<span class="sc-level-n">' + (i+1) + '</span><span class="sc-level-e">' + lv.emoji + '</span><span class="sc-level-st">' + (progress.stars[lv.id] ? "⭐⭐⭐" : "") + '</span>';
      b.title = i > progress.unlocked ? t("locked") : wt(lv.name);
      b.addEventListener("click", () => select(i));
      box.appendChild(b);
    });
  }
  function renderLevel(){
    const lv = LEVELS[cur];
    $("levelNum").textContent = (cur+1) + " " + t("ofTen");
    $("levelKind").textContent = t(lv.kind);
    $("levelName").textContent = wt(lv.name);
    $("goalText").textContent = wt(lv.goal);
    $("hintText").textContent = wt(lv.hint);
    $("levelStars").textContent = progress.stars[lv.id] ? "⭐⭐⭐" : "☆☆☆";
    $("nextBtn").disabled = cur >= 9 || cur >= progress.unlocked;
  }
  function select(i){
    if(i > progress.unlocked){ $("scratchResult").textContent = t("locked"); return; }
    cur = i;
    workspace.clear(); clearStage();
    $("scoreShow").textContent = "📦 0";
    renderLevels(); renderLevel();
  }

  /* ---------- boot ---------- */
  const sel = $("langSelect");
  if(sel){
    sel.value = lang;
    sel.addEventListener("change", () => { lang = sel.value; localStorage.setItem("cq_lang", lang); applyLang(); });
  }
  const sbtn = $("soundToggle");
  if(sbtn){
    const apply = () => { sbtn.textContent = localStorage.getItem("cq_sound") === "0" ? "🔇" : "🔊"; };
    apply();
    sbtn.addEventListener("click", () => { const off = localStorage.getItem("cq_sound") === "0"; localStorage.setItem("cq_sound", off ? "1" : "0"); apply(); });
  }
  $("runBtn").addEventListener("click", run);
  $("clearBtn").addEventListener("click", () => { workspace.clear(); clearStage(); $("scoreShow").textContent = "📦 0"; });
  $("exampleBtn").addEventListener("click", loadSample);
  $("nextBtn").addEventListener("click", () => { if(cur < 9) select(cur+1); });
  $("resetBtn").addEventListener("click", () => {
    if(!window.confirm("Reset all Scratch Studio stars?")) return;
    progress = {stars:{}, unlocked:0}; save(); select(0);
  });
  initWorkspace();
  applyLang();
  select(Math.min(progress.unlocked, 9));
})();
