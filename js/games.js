/* 新题型模块 · 纯前端，6 种游戏
 * 依赖 app.js 的全局：WORDS, pickWords(n), speak(t), addPoints(n,why), recordWord(id,ok), gameFinish(score,wrong,name)
 * 通过 window.GAMES.xxx() 供 onclick 调用；状态自维护在 GAMES.data
 */
(function(){
  'use strict';
  let data=null;

  const shuffle=a=>a.slice().sort(()=>Math.random()-.5);
  const cnOf=w=>(w.senses&&w.senses[0]&&w.senses[0].cn||w.w).split('；')[0];

  function optsFor(w,n){
    const others=WORDS.filter(x=>x.id!==w.id).sort(()=>Math.random()-.5).slice(0,(n||4)-1);
    return shuffle([w].concat(others));
  }

  // ---------- 1. 拼词积木（按音节顺序点字母块拼词）----------
  function buildStart(){
    data={kind:'build',qs:pickWords(5),qi:0,ok:0,wrong:0,picked:[]};
  }
  function bricksOf(w){
    // 用音节切分当积木（syllables 可能是数组或字符串）；没有就等分字母
    let s=w.syllables;
    let parts=Array.isArray(s)?s.slice():(typeof s==='string'?s.split(/[·\-\s]/).filter(Boolean):[]);
    parts=parts.filter(Boolean);
    if(parts.length<2){
      const mid=Math.ceil(w.w.length/2);
      parts=[w.w.slice(0,mid), w.w.slice(mid)].filter(Boolean);
    }
    return parts;
  }
  function buildView(){
    const d=data,w=d.qs[d.qi];
    if(!w){ gameFinish(d.ok*4,d.wrong,'拼词积木'); return ''; }
    const right=bricksOf(w);                 // 正确顺序
    d.bricks=d.bricks||{}; d.bricks[w.id]=d.bricks[w.id]||shuffle(right);
    const show=d.bricks[w.id];
    return '<button class="back" onclick="backGames()">← 返回游戏乐园</button>'
      +'<div class="game-card"><div class="game-hud"><span>🧱 拼词积木</span><span>✅'+d.ok+' ❌'+d.wrong+'</span></div>'
      +'<div class="cook-step">按顺序点积木，拼成「'+cnOf(w)+'」</div>'
      +'<div class="build-slots">'+d.picked.map(p=>'<span class="build-slot">'+p+'</span>').join('')+'</div>'
      +'<div class="build-bricks">'+show.map((p,i)=>'<button class="brick" onclick="GAMES.buildPick('+i+')" '+(d.used&&d.used.indexOf(i)>=0?'disabled':'')+'>'+p+'</button>').join('')+'</div>'
      +'<div id="build-tip" class="rec-tip">💡 '+w.ipa+' · 读得出就拼得出</div></div>';
  }
  function buildPick(i){
    const d=data,w=d.qs[d.qi];
    d.used=d.used||[]; if(d.used.indexOf(i)>=0) return;
    const right=bricksOf(w);
    const p=d.bricks[w.id][i];
    const expect=right[d.picked.length];
    const t=document.getElementById('build-tip');
    if(p===expect){
      d.picked.push(p); d.used.push(i);
      if(d.picked.length===right.length){
        d.ok++; addPoints(4,'拼词积木'); recordWord(w.id,'c'); speak(w.w);
        if(t)t.textContent='🎉 拼对啦：'+w.w;
        setTimeout(()=>{ d.qi++; d.picked=[]; d.used=[]; document.getElementById('view').innerHTML=GAMES.view(); },700);
        return;
      }
      if(t)t.textContent='✅ 对，接着拼！';
    }else{
      d.wrong++; recordWord(w.id,'w');
      if(t)t.textContent='❌ 这块放错位置啦，换个顺序试试';
    }
    const v=document.getElementById('view'); if(v)v.innerHTML=GAMES.view();
  }

  // ---------- 2. 听音辨词 ----------
  function listenStart(){ data={kind:'listen',qs:pickWords(5),qi:0,ok:0,wrong:0}; }
  function listenView(){
    const d=data,w=d.qs[d.qi];
    if(!w){ gameFinish(d.ok*4,d.wrong,'听音辨词'); return ''; }
    const os=optsFor(w);
    return '<button class="back" onclick="backGames()">← 返回游戏乐园</button>'
      +'<div class="game-card"><div class="game-hud"><span>👂 听音辨词</span><span>✅'+d.ok+' ❌'+d.wrong+'</span></div>'
      +'<button class="btn blue" onclick="speak(\''+w.w+'\')">🔊 再听一遍</button>'
      +'<div class="muted" style="margin-top:8px">听到的是哪个单词？点一点</div>'
      +'<div class="quiz-opts">'+os.map(o=>'<button class="quiz-opt" onclick="GAMS.ans(\''+o.id+'\',\''+w.id+'\',this)">'+o.w+'</button>').join('')+'</div>'
      +'<div id="g-tip" class="rec-tip">听不清可以多听几遍</div></div>';
  }

  // ---------- 3. 看义选词 ----------
  function meaningStart(){ data={kind:'meaning',qs:pickWords(5),qi:0,ok:0,wrong:0}; }
  function meaningView(){
    const d=data,w=d.qs[d.qi];
    if(!w){ gameFinish(d.ok*4,d.wrong,'看义选词'); return ''; }
    const os=optsFor(w);
    return '<button class="back" onclick="backGames()">← 返回游戏乐园</button>'
      +'<div class="game-card"><div class="game-hud"><span>🔤 看义选词</span><span>✅'+d.ok+' ❌'+d.wrong+'</span></div>'
      +'<div class="cook-step">「'+cnOf(w)+'」是哪个单词？</div>'
      +'<div class="quiz-opts">'+os.map(o=>'<button class="quiz-opt" onclick="GAMS.ans(\''+o.id+'\',\''+w.id+'\',this)">'+o.w+'</button>').join('')+'</div>'
      +'<div id="g-tip" class="rec-tip">想不起来可以先去词卡看一看</div></div>';
  }

  // 共用答题判定（听音/看义）
  function ans(pickId, correctId, btn){
    const d=data;
    if(pickId===correctId){
      btn.classList.add('right'); d.ok++; addPoints(4,'选词游戏'); recordWord(correctId,'c');
      const w=WORDS.find(x=>x.id===correctId); if(w) speak(w.w);
      const t=document.getElementById('g-tip'); if(t)t.textContent='🎉 答对啦！';
      setTimeout(()=>{ d.qi++; const v=document.getElementById('view'); if(v)v.innerHTML=GAMES.view(); },650);
    }else{
      btn.classList.add('wrong'); d.wrong++; recordWord(correctId,'w');
      const t=document.getElementById('g-tip'); if(t)t.textContent='❌ 再听听/看看，正确答案等下告诉你';
    }
  }

  // ---------- 4. 拼写填空 ----------
  function spellStart(){ data={kind:'spell',qs:pickWords(5),qi:0,ok:0,wrong:0}; }
  function spellView(){
    const d=data,w=d.qs[d.qi];
    if(!w){ gameFinish(d.ok*5,d.wrong,'拼写填空'); return ''; }
    const blank=w.w.length>4?w.w.slice(0,2)+'_'.repeat(w.w.length-3)+w.w.slice(-1):w.w.slice(0,1)+'_'.repeat(w.w.length-2)+w.w.slice(-1);
    return '<button class="back" onclick="backGames()">← 返回游戏乐园</button>'
      +'<div class="game-card"><div class="game-hud"><span>✍️ 拼写填空</span><span>✅'+d.ok+' ❌'+d.wrong+'</span></div>'
      +'<div class="cook-step">'+cnOf(w)+'</div>'
      +'<div class="spell-word">'+blank+'</div>'
      +'<div class="muted">'+w.ipa+'</div>'
      +'<input id="spell-input" class="spell-input" placeholder="输入完整单词" autocomplete="off" autocapitalize="off">'
      +'<button class="btn blue" onclick="GAMES.spellCheck()">✅ 提交</button> <button class="btn small ghost" onclick="GAMES.spellHint()">💡 提示</button>'
      +'<div id="g-tip" class="rec-tip">读得出就写得出：先按音节读一遍再写</div></div>';
  }
  function spellCheck(){
    const d=data,w=d.qs[d.qi];
    const inp=document.getElementById('spell-input'); const v=(inp&&inp.value||'').trim().toLowerCase();
    const t=document.getElementById('g-tip');
    if(v===w.w.toLowerCase()){ d.ok++; addPoints(5,'拼写填空'); recordWord(w.id,'c'); speak(w.w); if(t)t.textContent='✅ 全对！'; setTimeout(()=>{d.qi++;document.getElementById('view').innerHTML=GAMES.view();},650); }
    else { d.wrong++; recordWord(w.id,'w'); if(t)t.textContent='❌ 再想想，正确拼写：'+w.w.slice(0,2)+'…'; }
  }
  function spellHint(){
    const w=data.qs[data.qi]; const t=document.getElementById('g-tip');
    if(t)t.textContent='💡 音节跟着读：'+w.syllables+'　（'+w.ipa+'）';
    speak(w.w);
  }

  // ---------- 5. 闯关地图 ----------
  function mapStart(){ data={kind:'map',qs:pickWords(8),qi:0,ok:0,wrong:0,map:[]}; }
  function mapView(){
    const d=data,w=d.qs[d.qi];
    const dots=d.qs.map((x,i)=>'<span class="map-dot '+(i<d.qi?'done':(i===d.qi?'now':''))+'">'+(i<d.qi?'✓':(i+1))+'</span>').join('');
    if(!w) return '<button class="back" onclick="backGames()">← 返回游戏乐园</button><div class="game-card"><div class="cook-step">🏁 全部关卡通过！</div>'+dots+'<button class="btn green" onclick="GAMES.done()">领取奖励</button></div>';
    const os=optsFor(w);
    return '<button class="back" onclick="backGames()">← 返回游戏乐园</button>'
      +'<div class="game-card"><div class="game-hud"><span>🗺️ 闯关地图</span><span>第 '+(d.qi+1)+'/'+d.qs.length+' 关</span></div>'
      +'<div class="map-path">'+dots+'</div>'
      +'<div class="cook-step">「'+cnOf(w)+'」点对了才能前进</div>'
      +'<div class="quiz-opts">'+os.map(o=>'<button class="quiz-opt" onclick="GAMS.ans(\''+o.id+'\',\''+w.id+'\',this)">'+o.w+'</button>').join('')+'</div>'
      +'<div id="g-tip" class="rec-tip">答错也没关系，可以再点</div></div>';
  }

  // ---------- 6. 种植类（拼对单词种植物） ----------
  function plantStart(){ data={kind:'plant',qs:pickWords(3),qi:0,ok:0,wrong:0,garden:[]}; }
  function plantView(){
    const d=data,w=d.qs[d.qi];
    const garden=d.garden.map(g=>'<span class="plant">'+g+'</span>').join('')||'<span class="muted">小菜地空空的，种一棵吧</span>';
    if(!w) return '<button class="back" onclick="backGames()">← 返回游戏乐园</button><div class="game-card"><div class="cook-step">🌱 你的小菜地</div><div class="garden">'+garden+'</div><button class="btn green" onclick="GAMES.done()">收菜，领积分</button></div>';
    const os=optsFor(w);
    return '<button class="back" onclick="backGames()">← 返回游戏乐园</button>'
      +'<div class="game-card"><div class="game-hud"><span>🌱 种植小菜地</span><span>已种 '+d.garden.length+'/'+d.qs.length+'</span></div>'
      +'<div class="garden">'+garden+'</div>'
      +'<div class="cook-step">拼对「'+cnOf(w)+'」就能种下一棵：'+w.w+'</div>'
      +'<div class="quiz-opts">'+os.map(o=>'<button class="quiz-opt" onclick="GAMS.plantAns(\''+o.id+'\',\''+w.id+'\',this)">'+o.w+'</button>').join('')+'</div>'
      +'<div id="g-tip" class="rec-tip">像植物大战僵尸一样，选对就把单词「种」进菜地</div></div>';
  }
  function plantAns(pickId,correctId,btn){
    const d=data;
    if(pickId===correctId){
      btn.classList.add('right'); d.ok++; d.garden.push(['🌱','🌿','🌻','🥕','🍎'][d.garden.length%5]);
      addPoints(5,'种植成功'); recordWord(correctId,'c');
      const w=WORDS.find(x=>x.id===correctId); if(w)speak(w.w);
      const t=document.getElementById('g-tip'); if(t)t.textContent='🌱 种下啦！';
      setTimeout(()=>{d.qi++;document.getElementById('view').innerHTML=GAMES.view();},650);
    }else{ btn.classList.add('wrong'); d.wrong++; recordWord(correctId,'w'); const t=document.getElementById('g-tip'); if(t)t.textContent='❌ 这棵没种活，再选一次'; }
  }

  function done(){
    const d=data;
    gameFinish(d.ok*5, d.wrong, ({build:'拼词积木',listen:'听音辨词',meaning:'看义选词',spell:'拼写填空',map:'闯关地图',plant:'种植小菜地'})[d.kind]||'游戏');
  }

  const VIEWS={build:buildView,listen:listenView,meaning:meaningView,spell:spellView,map:mapView,plant:plantView};
  const STARTS={build:buildStart,listen:listenStart,meaning:meaningStart,spell:spellStart,map:mapStart,plant:plantStart};
  const NAMES={build:'拼词积木',listen:'听音辨词',meaning:'看义选词',spell:'拼写填空',map:'闯关地图',plant:'种植小菜地'};

  window.GAMES={
    names:NAMES,
    start(kind){ if(STARTS[kind]) STARTS[kind](); },
    view(){ return data&&VIEWS[data.kind]?VIEWS[data.kind]():''; },
    buildPick:buildPick, ans:ans, spellCheck:spellCheck, spellHint:spellHint, plantAns:plantAns, done:done
  };
  // 简写别名，供 onclick 少打字
  window.GAMS=window.GAMES;
})();
