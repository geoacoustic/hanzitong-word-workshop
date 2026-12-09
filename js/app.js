/* ============================================================
   韩梓桐的单词学习工坊 · 主逻辑
   发音：Web Speech API（英式 en-GB / 美式 en-US）
   跟读打分：Safari SpeechRecognition（iPad 支持麦克风授权）
   存储：IndexedDB（js/db.js，本地保存，无需登录；localStorage 仅作即时镜像/降级）
   ============================================================ */

// ---------------- 全局状态 ----------------
// 数据层：IndexedDB（js/db.js）为主存储，localStorage 仅作即时镜像与降级。
// 首屏先同步读镜像渲染，随后异步从 IndexedDB 载入权威数据并重新渲染。
const DB_KEY = 'htww_v1';
let S = loadState();
function defaultState(){
  return {
    points: 0,
    checkins: [],            // 签到日期数组 'YYYY-MM-DD'
    records: {},             // wordId -> {c:对,w:错,last:ts}
    rootLearned: {},         // rootId -> ts
    pet: { active:'cat', sat:70, owned:['cat'], clothes:[], wearing:{hat:false,glasses:false,scarf:false}, float3d:true },
    daily: {},               // 'YYYY-MM-DD' -> 学习次数
    timeline: [],            // {ts,text}
    readScores: {},          // wordId -> [跟读分数...]（周报用）
    totalLearned: 0
  };
}
function mergeState(raw){
  if(!raw || !raw.pet) return defaultState();
  const merged = Object.assign(defaultState(), raw, {pet:Object.assign(defaultState().pet, raw.pet)});
  // 从旧版本 idx 迁移到 active
  if(!merged.pet.active || merged.pet.active.indexOf('__')===0){
    merged.pet.active = PETS[merged.pet.idx||0] ? PETS[merged.pet.idx||0].id : 'cat';
  }
  if(!merged.pet.owned.includes(merged.pet.active)) merged.pet.owned.push(merged.pet.active);
  return merged;
}
function loadState(){
  try{ return mergeState(JSON.parse(localStorage.getItem(DB_KEY))); }catch(e){ return defaultState(); }
}
function save(){
  if(window.HTWW) HTWW.save(S);                       // 同步镜像 + 防抖写 IndexedDB
  else { try{ localStorage.setItem(DB_KEY, JSON.stringify(S)); }catch(e){} }
  refreshChips();
}
function todayStr(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function addPoints(n, why){
  S.points += n; save();
  toast('⭐ +'+n+' 积分'+(why?'（'+why+'）':''));
  checkEvolution();
}
function logT(text){ S.timeline.unshift({ts:Date.now(),text:text}); S.timeline=S.timeline.slice(0,80); save(); }
function toast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),1800);
}

// ---------------- 顶部状态 ----------------
function activePet(){ return PETS.find(p=>p.id===S.pet.active) || PETS[0]; }
function float3dOn(){ return S.pet.float3d!==false; }
window.onPet3DHide=function(){ S.pet.float3d=false; save(); const pv=document.getElementById('float3d-toggle'); if(pv) pv.textContent='💤 开启悬浮 3D 小宠'; };
function toggle3D(){ S.pet.float3d=!float3dOn(); save(); if(window.Pet3D) window.Pet3D.sync(); render(); toast(float3dOn()?'3D 小宠已悬浮到页面，拖动旋转、轻点互动～':'3D 小宠已收起'); }
function refreshChips(){
  document.getElementById('chip-points').innerHTML='⭐ <b>'+S.points+'</b> 积分';
  document.getElementById('chip-streak').innerHTML='🔥 <b>'+streak()+'</b> 天连续';
  const p=activePet();
  document.getElementById('chip-pet').innerHTML=p.emoji+' '+p.name;
}
function streak(){
  const set=new Set(S.checkins); let n=0; const d=new Date();
  for(;;){ const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    if(set.has(k)){n++; d.setDate(d.getDate()-1);} else break; }
  return n;
}

// ---------------- 语音 ----------------
let voices=[], currentAccent='en-GB';
function loadVoices(){ voices=speechSynthesis.getVoices(); }
if('speechSynthesis' in window){ loadVoices(); speechSynthesis.onvoiceschanged=loadVoices; }
function speak(text, lang, rate){
  lang = lang || currentAccent;
  if(!('speechSynthesis' in window)){ toast('此设备不支持发音'); return; }
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang=lang; u.rate=rate||0.82;
  const v=voices.find(v=>v.lang===lang) || voices.find(v=>v.lang.indexOf(lang.split('-')[0])===0);
  if(v) u.voice=v;
  speechSynthesis.speak(u);
}
/** 0.8x 慢读：整词放慢，便于听清每个音 */
function speakSlow(id,lang){
  const w=WORDS.find(x=>x.id===id);
  if(w) speak(w.w,lang||currentAccent,0.8);
}
/** 逐音节重复：把音节一个一个读出来，读得出就写得出 */
function speakSyllables(id,lang){
  const w=WORDS.find(x=>x.id===id); if(!w) return;
  const L=lang||currentAccent;
  const syl=(w.syllables&&w.syllables.length)?w.syllables:[w.w];
  let i=0;
  const next=()=>{
    if(i>=syl.length) return;
    const u=new SpeechSynthesisUtterance(syl[i]);
    u.lang=L; u.rate=0.7;
    const v=voices.find(v=>v.lang===L)||voices.find(v=>v.lang.indexOf(L.split('-')[0])===0);
    if(v) u.voice=v;
    u.onend=()=>{ i++; setTimeout(next,200); };
    u.onerror=()=>{ i++; setTimeout(next,200); };
    speechSynthesis.speak(u);
  };
  speechSynthesis.cancel(); next();
}
/** 单独重复某一个音节 */
function speakSyllable(id,i,lang){
  const w=WORDS.find(x=>x.id===id); if(!w) return;
  const s=(w.syllables||[w.w])[i];
  if(s) speak(s,lang||currentAccent,0.7);
}
// 跟读双通道：语音识别（准确度） + 本地音量分析（表现分，识别失败也能评分）
function speechSupported(){ return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
function micSupported(){ return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext||window.webkitAudioContext)); }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }

// ---- 通道 B：本地麦克风音量采样（离线可用，是超时兜底的核心）----
let audioCtx=null, analyser=null, micStream=null, sampleTimer=null, samples=[];
// 录音回放（MediaRecorder，全程本地，不上传）
let mediaRecorder=null, recChunks=[], lastRecUrl=null;
function startRecording(){
  if(!micStream || typeof MediaRecorder==='undefined') return false;
  try{
    const mime=MediaRecorder.isTypeSupported('audio/webm')?'audio/webm'
      :(MediaRecorder.isTypeSupported('audio/mp4')?'audio/mp4':'');
    recChunks=[];
    mediaRecorder=mime?new MediaRecorder(micStream,{mimeType:mime}):new MediaRecorder(micStream);
    mediaRecorder.ondataavailable=e=>{ if(e.data&&e.data.size) recChunks.push(e.data); };
    mediaRecorder.start();
    return true;
  }catch(e){ return false; }
}
function stopRecording(cb){
  if(!mediaRecorder){ cb&&cb(null); return; }
  try{
    mediaRecorder.onstop=()=>{
      if(lastRecUrl){ try{URL.revokeObjectURL(lastRecUrl);}catch(e){} lastRecUrl=null; }
      if(recChunks.length){
        const blob=new Blob(recChunks,{type:mediaRecorder.mimeType||'audio/webm'});
        lastRecUrl=URL.createObjectURL(blob);
        cb&&cb(lastRecUrl);
      }else cb&&cb(null);
    };
    if(mediaRecorder.state!=='inactive') mediaRecorder.stop(); else cb&&cb(null);
  }catch(e){ cb&&cb(null); }
}
function playbackHTML(url){
  if(!url) return '';
  return '<div class="playback-row"><div class="muted" style="margin:8px 0 4px">🎧 回放对比：先听标准音，再听自己的录音</div>'
    +'<button class="btn small blue" onclick="speak(WORDS.find(w=>w.id===wordFocusId).w)">🔊 标准发音</button> '
    +'<audio controls src="'+url+'" style="width:100%;max-width:300px;height:40px;vertical-align:middle"></audio>'
    +'<div class="muted" style="font-size:12px;margin-top:4px">录音只在本机回放，不会上传；关掉页面就没啦。</div></div>';
}
async function startMeter(){
  if(!micSupported()) return false;
  try{
    micStream=await navigator.mediaDevices.getUserMedia({audio:true});
    const AC=window.AudioContext||window.webkitAudioContext;
    audioCtx=new AC(); if(audioCtx.state==='suspended'){ try{ await audioCtx.resume(); }catch(e){} }
    const src=audioCtx.createMediaStreamSource(micStream);
    analyser=audioCtx.createAnalyser(); analyser.fftSize=1024; analyser.smoothingTimeConstant=.2;
    src.connect(analyser);
    samples=[];
    const buf=new Uint8Array(analyser.fftSize);
    sampleTimer=setInterval(()=>{
      analyser.getByteTimeDomainData(buf);
      let sum=0,peak=0;
      for(let i=0;i<buf.length;i++){ const v=(buf[i]-128)/128; sum+=v*v; if(Math.abs(v)>peak) peak=Math.abs(v); }
      const rms=Math.sqrt(sum/buf.length);
      samples.push({rms:rms,peak:peak});
      drawWave(rms);
    },50);
    return true;
  }catch(e){ return false; }
}
function stopMeter(){
  if(sampleTimer){ clearInterval(sampleTimer); sampleTimer=null; }
  if(micStream){ try{ micStream.getTracks().forEach(t=>t.stop()); }catch(e){} micStream=null; }
  if(audioCtx){ try{ audioCtx.close(); }catch(e){} audioCtx=null; }
  analyser=null;
}
function drawWave(rms){
  const box=document.getElementById('wave-box'); if(!box||!box.children.length) return;
  const bars=box.children, lvl=Math.min(1,rms*6);
  for(let i=0;i<bars.length-1;i++) bars[i].style.height=bars[i+1].style.height;
  bars[bars.length-1].style.height=(6+lvl*30)+'px';
}
function waveHTML(){
  let h='<div class="wave-box" id="wave-box">';
  for(let i=0;i<24;i++) h+='<i></i>';
  return h+'</div>';
}
function analyzeMeter(){
  if(!samples.length) return null;
  const n=samples.length, rms=samples.map(s=>s.rms);
  const peak=Math.max.apply(null,samples.map(s=>s.peak));
  const sorted=rms.slice().sort((a,b)=>a-b), med=sorted[Math.floor(n/2)];
  const thr=Math.max(0.02,med*0.6,0.015);
  const voiced=rms.filter(v=>v>thr).length, ratio=voiced/n;
  let seg=0,prev=false;
  rms.forEach(v=>{ const on=v>thr; if(on&&!prev) seg++; prev=on; });
  const dur=n*0.05;
  const loud=clamp(Math.round((peak-0.05)/0.5*100),0,100);
  const sustain=clamp(Math.round(ratio*100),0,100);
  const fluency=clamp(Math.round(100-Math.max(0,seg-2)*18),0,100);
  const complete=clamp(Math.round(dur/1.2*100),0,100);
  const score=Math.round(loud*.3+sustain*.3+fluency*.2+complete*.2);
  return {loud:loud,sustain:sustain,fluency:fluency,complete:complete,score:score,dur:Math.round(dur*10)/10,voiced:voiced};
}

// ---- 通道 A：语音识别（拿到文本→算准确度）----
let recog=null, recogBusy=false;
function listen(lang,onText,onEnd,onError){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR||recogBusy){ if(onError) onError(); return null; }
  try{ recog=new SR(); }catch(e){ if(onError) onError(); return null; }
  recog.lang=lang||currentAccent;
  recog.interimResults=true; recog.maxAlternatives=3; recog.continuous=false;
  const texts=[];
  recog.onresult=(e)=>{
    let gotFinal=false;
    for(let i=0;i<e.results.length;i++){
      const r=e.results[i], t=(r[0]&&r[0].transcript||'').trim();
      if(t){ texts.push(t); if(onText) onText(t); if(r.isFinal) gotFinal=true; }
    }
    if(gotFinal&&onEnd) onEnd();
  };
  recog.onerror=()=>{ if(onError) onError(); };
  recog.onend=()=>{ if(onEnd) onEnd(); };
  recogBusy=true;
  try{ recog.start(); }catch(e){ recogBusy=false; if(onError) onError(); return null; }
  return { stop(){ try{ recog.stop(); }catch(e){} recogBusy=false; }, texts(){ return texts.slice(); } };
}
function norm(s){ return (s||'').toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim(); }
function levenshtein(a,b){
  const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=0;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[m][n];
}
function similarity(a,b){
  if(!a) return 0;
  const dist=levenshtein(a,b);
  return Math.max(0, Math.round((1-dist/Math.max(a.length,b.length))*100));
}
function judgeText(alts, target){
  let best=0, heard='';
  (alts||[]).forEach(t=>{
    const s1=similarity(norm(t),norm(target));
    norm(t).split(' ').forEach(w=>{ const s2=similarity(w,norm(target)); if(s2>s1&&s2>best){best=s2;heard=w;} });
    if(s1>best){best=s1;heard=t;}
  });
  return {score:best, heard:heard};
}
function dimRow(label,v){
  const c=v>=75?'good':(v>=45?'mid':'bad');
  return '<div class="dim-row"><span>'+label+'</span><div class="dim-track"><div class="dim-fill '+c+'" style="width:'+v+'%"></div></div><b>'+v+'</b></div>';
}
function renderScore(el,res,id,target){
  const s=res.score;
  const cls=s>=80?'score-hi':(s>=55?'score-mid':'score-lo');
  const word=s>=85?'太棒了！发音超标准 🌟':(s>=55?'不错哦，再接近一点点！💪':'再听一遍标准音，慢慢来～🌱');
  let detail='';
  if(res.meter){
    const m=res.meter;
    detail='<div class="score-dims">'+dimRow('🔊 响亮',m.loud)+dimRow('⏱️ 持续',m.sustain)+dimRow('🎵 流畅',m.fluency)+dimRow('✅ 完整',m.complete)+'</div>';
  }
  const label=res.meterOnly?'跟读表现分':'发音得分';
  const heard=res.heard?'<br>👂 我听到你说：「'+res.heard+'」':'';
  const meterNote=res.meterOnly?'<div class="rec-tip">📱 这次没识别出文字，先按你的声音表现打分。多练几遍，发音会越来越准！</div>':'';
  const accNote=(!res.meterOnly&&res.meter)?'<div class="rec-tip">上面是发音准确度，下面是你读得响亮/流畅程度～</div>':'';
  el.innerHTML='<div class="score-ring '+cls+'">'+s+'<small>'+label+'</small></div>'+
    '<div class="rec-tip">'+word+heard+'</div>'+meterNote+accNote+detail;
  // 记录跟读分数供周报统计
  (S.readScores[id]||(S.readScores[id]=[])).push(s);
  S.readScores[id]=S.readScores[id].slice(-20); save();
  if(s>=80){ addPoints(5,'跟读优秀'); recordWord(id,'c'); }
  else if(s>=55){ addPoints(2,'跟读练习'); recordWord(id,'w'); }
  else { recordWord(id,'w'); }
}
let readSession=null;
function finishRead(reason){
  const s=readSession; if(!s||s.done) return;
  s.done=true; clearInterval(s.tick);
  if(s.rec) s.rec.stop();
  const meter=analyzeMeter();
  const mic=document.getElementById('mic-btn');
  if(mic){ mic.classList.remove('rec'); mic.textContent='🎤'; mic.disabled=false; }
  const box=document.getElementById('rec-result');
  const w=WORDS.find(x=>x.id===wordFocusId);
  // 渲染评分（scoreHtml 交给录音回调，保证回放条追加在评分之后）
  let scoreHtml='';
  if(box&&w){
    const alts=s.alts.slice();
    if(alts.length){
      const j=judgeText(alts,w.w);
      const finalScore=meter?Math.round(j.score*.65+meter.score*.35):j.score;
      const holder=document.createElement('div'); renderScore(holder,{score:finalScore,heard:j.heard,meter:meter},w.id,w.w);
      scoreHtml=holder.innerHTML;
    }else if(meter && meter.voiced>2){
      const holder=document.createElement('div'); renderScore(holder,{score:meter.score,meter:meter,meterOnly:true},w.id,w.w);
      scoreHtml=holder.innerHTML;
    }else{
      const map={
        timeout:'刚才没听到声音。请靠近 iPad，点麦克风后大声读一遍～',
        'not-allowed':'麦克风权限被拒绝。请在 Safari 设置里允许本网站使用麦克风，或用下方自评。',
        unsupported:'这个浏览器不支持语音识别。请用 iPad Safari，或用下方「自己评一评」。'
      };
      scoreHtml='<div class="rec-tip">😥 '+(map[reason]||'没太听清，再大声读一遍，或用下方自评～')+'</div>';
    }
  }
  const finalize=(url)=>{
    stopMeter();                              // 录音停了再关麦克风，避免提前掐断
    if(box) box.innerHTML=scoreHtml+playbackHTML(url);
  };
  // 有录音就等它生成回放链接；否则直接出分
  if(mediaRecorder && mediaRecorder.state!=='inactive') stopRecording(finalize);
  else { stopMeter(); if(box) box.innerHTML=scoreHtml; }
}
function startRead(w){
  if(readSession) return;
  const box=document.getElementById('rec-result'), mic=document.getElementById('mic-btn');
  mic.classList.add('rec'); mic.textContent='⏹'; mic.disabled=false;
  const deadline=Date.now()+15000;
  box.innerHTML='<div class="rec-tip">🎧 大声读「'+w.w+'」…读完点 ⏹ 或等 15 秒自动评分</div>'+waveHTML()+
    '<div class="rec-count" id="rec-count">还有 15 秒</div><div class="rec-tip" id="live-heard"></div>';
  const session={alts:[],done:false,rec:null};
  readSession=session;
  session.tick=setInterval(()=>{
    const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));
    const c=document.getElementById('rec-count'); if(c) c.textContent='还有 '+left+' 秒 · 读完点 ⏹';
    if(left<=0) finishRead('timeout');
  },300);
  // 本地音量采样（先请求麦克风，作为兜底）
  startMeter().then(ok=>{
    if(session.done){ stopMeter(); return; }
    if(!ok){ const lh=document.getElementById('live-heard'); if(lh) lh.textContent='⚠ 没拿到麦克风，只能用语音识别评分'; }
    else { session.recorded=startRecording(); }   // 同步录音，供回放对比
  });
  // 语音识别（并行）
  session.rec=listen(currentAccent,(t)=>{
    session.alts.push(t);
    const lh=document.getElementById('live-heard'); if(lh) lh.textContent='👂 听到：'+t;
  },()=>{ if(session.alts.length) finishRead('recognized'); },()=>{ /* 识别报错不急，等声音分析或超时 */ });
}
function bindMic(){
  const mic=document.getElementById('mic-btn');
  if(!mic || !wordFocusId) return;
  const w=WORDS.find(x=>x.id===wordFocusId);
  mic.onclick=()=>{
    speechSynthesis.cancel();
    if(readSession){ finishRead('manual'); return; }
    startRead(w);
  };
}
function selfScore(level,id){
  if(level==='good'){ addPoints(5,'跟读自评优秀'); recordWord(id,'c'); }
  else if(level==='ok'){ addPoints(2,'跟读自评练习'); recordWord(id,'w'); }
  else recordWord(id,'w');
  toast('已记录，继续保持！');
}

// ---------------- 学习记录 ----------------
function recordWord(id, ok){
  const r=S.records[id]||(S.records[id]={c:0,w:0,last:0});
  if(ok==='c') r.c++; else r.w++;
  r.last=Date.now();
  S.daily[todayStr()]=(S.daily[todayStr()]||0)+1;
  save();
  if(window.HTWW) HTWW.logScore({ wordId:id, ok:ok, c:r.c, w:r.w });  // 答题记录明细
}
function mastery(id){
  const r=S.records[id]; if(!r) return 0;
  const t=r.c+r.w; if(!t) return 0;
  return Math.min(100, Math.round((r.c/t)*70 + Math.min(t,5)*6));
}
function wordLearned(id){ return (S.records[id]&&(S.records[id].c+S.records[id].w))>0; }

// ---------------- 路由 ----------------
const views={};
let currentTab='home';
let rootDetailId=null, wordFocusId=null, activeGame=null, gameData=null;
let currentGrade='全部', wordBackTab='roots', currentSource='全部教材';

function stopReading(){
  if(readSession){ readSession.done=true; clearInterval(readSession.tick); if(readSession.rec) readSession.rec.stop(); readSession=null; }
  stopMeter();
}
function nav(tab){
  currentTab=tab; rootDetailId=null; wordFocusId=null; activeGame=null;
  stopReading();
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  render();
  window.scrollTo(0,0);
}
function render(){
  const v=document.getElementById('view');
  v.innerHTML = views[currentTab] ? views[currentTab]() : '';
  if(views[currentTab+'After']) views[currentTab+'After']();
  bindMic();
  if(window.Pet3D) window.Pet3D.sync();
}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>nav(b.dataset.tab)));

// ---------------- 首页 ----------------
views.home=function(){
  if(wordFocusId) return wordCardView(wordFocusId);
  const doneToday=checkinDone();
  const p=activePet();
  const week=weekRow();
  const q=DAILY_QUOTES[new Date().getDate()%DAILY_QUOTES.length];
  return `
  <div class="hero">
    <h2>你好，梓桐！今天也要加油哦 💪</h2>
    <div class="muted">每日一句：${q.en} —— ${q.cn}<br><span style="color:#d64570">${q.rootTip}</span></div>
    <div class="pet-line" onclick="nav('pet')">
      <img class="mini-pet" src="${APP.asset(p.image)}" alt="${p.name}" loading="lazy" decoding="async">
      <div><b>${p.name}</b> 说：「${doneToday?'今天已经签过到啦，去学点新单词吧！':'别忘了先签到哦～'}</div>
    </div>
  </div>
  <div class="card">
    <h2>📅 每日签到 <button class="btn small ${doneToday?'ghost':''}" id="btn-checkin" ${doneToday?'disabled':''}>${doneToday?'✅ 已签到':'签到 +10'}</button></h2>
    <div class="weekrow">${week}</div>
    <div class="muted">连续签到满 7 天额外奖励 30 积分！积分可以喂宠物、买装扮、兑换进化～</div>
  </div>
  <div class="grid2">
    <button class="entry" onclick="nav('roots')"><div class="e-ico">🧩</div><div class="e-t">词根工坊</div><div class="e-d">拆积木·学词根</div></button>
    <button class="entry" onclick="nav('levels')"><div class="e-ico">📚</div><div class="e-t">分级词库</div><div class="e-d">幼儿园→四六级</div></button>
    <button class="entry" onclick="nav('particles')"><div class="e-ico">🔵</div><div class="e-t">小品词</div><div class="e-d">on/over/up 怎么讲</div></button>
    <button class="entry" onclick="nav('graph')"><div class="e-ico">🕸️</div><div class="e-t">知识图谱</div><div class="e-d">单词之间的秘密</div></button>
    <button class="entry" onclick="nav('phonics')"><div class="e-ico">🔤</div><div class="e-t">自然拼读</div><div class="e-d">会读就会写</div></button>
    <button class="entry" onclick="nav('games')"><div class="e-ico">🎮</div><div class="e-t">游戏乐园</div><div class="e-d">连线·打怪兽·小厨房</div></button>
  </div>
  <div class="card" style="margin-top:14px">
    <h2>📌 今日小任务</h2>
    ${todayTasks()}
  </div>
  <div class="card">
    <h2>✨ 学习小口诀</h2>
    <div class="muted" style="font-size:13px">
      ① 别一个字母一个字母背！先找<b style="color:#d64570">词根</b>，再看<b style="color:#3f6bb5">前缀</b>和<b style="color:#1d8a5a">后缀</b>，像拼积木一样拼出单词。<br>
      ② 会拼读就会写：能<b>读出来</b>就能<b>写出来</b>。<br>
      ③ 一个词根一串单词：学 process，顺便记住 success、access，一网打尽！
    </div>
  </div>`;
};
views.homeAfter=function(){
  const b=document.getElementById('btn-checkin');
  if(b) b.addEventListener('click',doCheckin);
};
function checkinDone(){ return S.checkins.indexOf(todayStr())>=0; }
function doCheckin(){
  if(checkinDone()) return;
  S.checkins.push(todayStr());
  const last7=S.checkins.slice(-7);
  logT('每日签到 +10 积分');
  addPoints(10,'签到');
  if(last7.length===7){ addPoints(30,'连续签到7天大奖'); }
  save(); render();
}
function weekRow(){
  const set=new Set(S.checkins); let out='';
  const d=new Date(); const dow=(d.getDay()+6)%7; // 周一=0
  const monday=new Date(d); monday.setDate(d.getDate()-dow);
  for(let i=0;i<7;i++){
    const dd=new Date(monday); dd.setDate(monday.getDate()+i);
    const k=dd.getFullYear()+'-'+String(dd.getMonth()+1).padStart(2,'0')+'-'+String(dd.getDate()).padStart(2,'0');
    const isToday = k===todayStr();
    out+='<div class="daybox '+(set.has(k)?'on':'')+' '+(isToday?'today':'')+'">'+['一','二','三','四','五','六','日'][i]+'<br>'+(set.has(k)?'⭐':'·')+'</div>';
  }
  return out;
}
function todayTasks(){
  const t=[];
  const nLearn=S.daily[todayStr()]||0;
  t.push((nLearn>=5?'✅':'⬜')+' 学满 5 个单词（今天 '+Math.min(nLearn,5)+'/5）');
  t.push((checkinDone()?'✅':'⬜')+' 每日签到');
  t.push((S.rootLearned['cess']?'✅':'⬜')+' 学完词根 cess（走）的全部单词');
  return t.map(x=>'<div class="muted" style="font-size:13.5px;padding:3px 0">'+x+'</div>').join('');
}

// ---------------- 分级选项卡 ----------------
const GRADES=['全部','幼儿园','小学','初中','高中','四六级'];
function gradeTabs(){
  return '<div class="grade-tabs">'+GRADES.map(g=>'<button class="grade-tab '+(currentGrade===g?'active':'')+'" onclick="setGrade(\''+g+'\')">'+g+'</button>').join('')+'</div>';
}
function setGrade(g){ currentGrade=g; render(); window.scrollTo(0,0); }
const FREQ_RANK={'高频':0,'中频':1,'低频':2};
function sortByFreq(list){ return list.slice().sort((a,b)=>(FREQ_RANK[a.freq]||9)-(FREQ_RANK[b.freq]||9)); }

// ---------------- 词根工坊 ----------------
views.roots=function(){
  if(wordFocusId) return wordCardView(wordFocusId);
  if(rootDetailId) return rootView(rootDetailId);
  let h=gradeTabs()+`<div class="grade-hint">当前：${currentGrade} —— 词根按高频 → 中频 → 低频排列</div>
  <input class="searchbar" id="rootsearch" placeholder="🔍 搜索词根或单词，比如：cess / port / 看见">
  <div class="legend"><span><i style="background:#ff8fab"></i>词根家族</span><span>点击任意词根，一起记住它的一串单词！</span></div>`;
  const list=sortByFreq(ROOTS.filter(r=>currentGrade==='全部'||r.level===currentGrade));
  list.forEach(r=>{
    const ws=WORDS.filter(w=>w.rootId===r.id);
    const learnedN=ws.filter(w=>wordLearned(w.id)).length;
    h+=`<button class="root-item" data-id="${r.id}" onclick="openRoot('${r.id}')">
      <span class="r-emoji">${r.emoji}</span>
      <span class="r-main">
        <div class="r-root">${r.root}</div>
        <div class="r-cn">${r.cn} · 来自${r.origin}</div>
        <div class="r-meta">
          <span class="pill ${r.freq==='高频'?'high':(r.freq==='中频'?'mid':'low')}">${r.freq}</span>
          <span class="pill lv">${r.level}</span>
          <span class="pill src">${ws.length} 个单词</span>
          <span class="pill root">已学 ${learnedN}/${ws.length}</span>
        </div>
      </span></button>`;
  });
  // 前后缀速查入口
  h+=`<div class="card"><h2>🔩 前缀 & 后缀工具箱</h2>
    <div class="muted">前缀管方向（pro 向前、re 回、in 进/不、sub 下…），后缀管词性（-tion 名词、-er 人、-able 能…的…）。</div>
    <div style="margin-top:10px">${PREFIXES.map(p=>'<span class="pill root" style="cursor:pointer" onclick="showAffix(\'pre\',\''+p.id+'\')">'+p.p+'</span>').join('')}</div>
    <div style="margin-top:8px">${SUFFIXES.map(p=>'<span class="pill lv" style="cursor:pointer" onclick="showAffix(\'suf\',\''+p.id+'\')">'+p.p+'</span>').join('')}</div>
  </div>`;
  return h;
};
views.rootsAfter=function(){
  const inp=document.getElementById('rootsearch');
  if(!inp) return;
  inp.addEventListener('input',()=>{
    const q=inp.value.trim().toLowerCase();
    document.querySelectorAll('.root-item').forEach((el,i)=>{
      const r=ROOTS[i];
      const ws=WORDS.filter(w=>w.rootId===r.id).map(w=>w.w).join(' ');
      const hay=(r.root+r.cn+r.tip+ws+(ws?'':'')).toLowerCase();
      el.style.display = (!q||hay.indexOf(q)>=0)?'':'none';
    });
  });
};
function openRoot(id,from){ stopReading(); rootDetailId=id; wordFocusId=null; if(from) wordBackTab=from; render(); window.scrollTo(0,0); }
function openWord(id,from){ stopReading(); wordFocusId=id; if(from) wordBackTab=from; render(); window.scrollTo(0,0); }
function backFromWord(){
  stopReading();
  wordFocusId=null;
  if(wordBackTab==='roots' && rootDetailId){ render(); return; }
  if(wordBackTab!==currentTab){
    currentTab=wordBackTab;
    document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===currentTab));
  }
  render();
  window.scrollTo(0,0);
}
function backRoots(){ if(wordFocusId){backFromWord();} else {rootDetailId=null;render();} }

function rootView(id){
  const r=ROOTS.find(x=>x.id===id);
  const ws=WORDS.filter(w=>w.rootId===id);
  const freqRank={高频:0,中频:1,低频:2};
  ws.sort((a,b)=>(freqRank[a.freq]-freqRank[b.freq]));
  const learnedN=ws.filter(w=>wordLearned(w.id)).length;
  let h=`<button class="back" onclick="backRoots()">← 返回词根列表</button>
  <div class="card">
    <h2 style="font-size:22px">${r.emoji} ${r.root} <span class="pill high">${r.freq}</span><span class="pill lv">${r.level}</span></h2>
    <div style="color:#d64570;font-weight:800;font-size:16px;margin:4px 0">=「${r.cn}」</div>
    ${rootScene(r.id)}
    <div class="story-box">📜 <b>词根小故事（来源）</b><br>${r.story}</div>
    <div class="variant-box" style="margin-top:10px">🔁 <b>变体规律（什么时候换衣服）</b><br>${r.variants}</div>
    <div class="muted" style="margin-top:10px">💡 ${r.tip}</div>
    <div class="muted" style="margin-top:6px">已学 ${learnedN}/${ws.length} —— 点开单词开始拆积木！</div>
  </div>`;
  ws.forEach(w=>{
    h+=`<div class="word-chip" onclick="openWord('${w.id}')">
      <span class="wc-emoji">${w.emoji}</span>
      <span style="flex:1"><div class="wc-w">${w.w} <span class="pill ${w.freq==='高频'?'high':(w.freq==='中频'?'mid':'low')}">${w.freq}</span><span class="pill lv">${w.level}</span></div>
      <div class="wc-parse">${w.parse}</div></span>
      ${wordLearned(w.id)?'<span>✅</span>':''}
    </div>`;
  });
  return h;
}

// ---------------- 单词卡 ----------------
function examFreq(w){
  // 生活高频：幼儿园/小学/初中常见词；考试词：高中/四六级或新概念三/四
  const examSrc=(w.src||[]).some(s=>/新概念[三四]/.test(s));
  if(w.level==='高中'||w.level==='四六级'||examSrc) return {tag:'考试常考',cls:'src'};
  return {tag:'生活常用',cls:'lv'};
}
function speakWord(id,lang){ const w=WORDS.find(x=>x.id===id); if(w) speak(w.w,lang); }
function speakSentence(id){ const w=WORDS.find(x=>x.id===id); if(w) speak(w.sent); }
function speakPhrase(id,i){ const w=WORDS.find(x=>x.id===id); if(w&&w.phrases[i]) speak(w.phrases[i].p); }
function speakForm(id,key){ const w=WORDS.find(x=>x.id===id); if(w&&w.forms[key]) speak(w.forms[key]); }
function sceneForWord(w){
  if(w.rootId) return rootScene(w.rootId);
  const p=PARTICLES.find(x=>'particle_'+x.id===w.id);
  return p ? particleScene(p.id) : rootScene('cess');
}
function parseParts(w){
  let h='';
  if(w.prefix){ h+='<span class="parse-part pre">'+w.prefix+'</span><span class="parse-arrow">+</span>'; }
  if(w.rootId){ const r=ROOTS.find(x=>x.id===w.rootId); h+='<span class="parse-part">'+(r?r.root.split(' / ')[0]:w.rootId)+'（'+(r?r.cn:'')+'）</span>'; }
  if(w.suffix){ h+='<span class="parse-arrow">+</span><span class="parse-part suf">'+w.suffix+'</span>'; }
  h+='<span class="parse-arrow">=</span><span class="parse-part mean">'+w.senses[0].cn.split('；')[0]+'</span>';
  return h;
}
/** 拼读卡：音节对齐、英美音标、重音、拼读规则、逐音节跟读 */
function pronView(w){
  const syl=(w.syllables||[w.w]);
  const rules=(w.phonicsRules||[]);
  return `<div class="card">
    <h2>🔤 怎么读出来（读得出就写得出）</h2>
    <div class="pron-grid">
      <div class="pron-cell"><b>🇬🇧 英音</b><span>${w.ipaUk||'—'}</span></div>
      <div class="pron-cell"><b>🇺🇸 美音</b><span>${w.ipaUs||'—'}</span></div>
      <div class="pron-cell"><b>重音</b><span>${w.stress||'—'}</span></div>
    </div>
    <div class="syl-row">${syl.map((s,i)=>'<button class="syl-chip" onclick="speakSyllable(\''+w.id+'\','+i+',\''+currentAccent+'\')">'+s+' 🔊</button>').join('')}</div>
    <div class="muted">👆 点音节可单独听；下面的规则告诉你为什么这样拼。${w.ipaUkBasis||''}</div>
    <div class="rule-list">${rules.map(r=>'<div class="rule-item"><b>'+r.rule+'</b><span class="muted">例：'+r.example+'</span></div>').join('')}</div>
    <button class="btn small ghost" style="margin-top:8px" onclick="speakSyllables('${w.id}','${currentAccent}')">🔁 逐音节连读一遍</button>
  </div>`;
}
/** 构词卡：逐段含义与来源 + 合成逻辑 + 变体就地提示 + 词源状态 */
function morphView(w){
  const parts=w.parts||[];
  const v=w.variant;
  const rows=parts.length?parts.map(p=>`<div class="morph-seg"><span class="seg-role">${p.role}</span><b>${p.seg}</b><span>${p.cn||''}</span><div class="muted">${p.origin||''}${p.originForm?'（原形 '+p.originForm+'）':''}</div>${p.story?'<div class="seg-story">📖 '+p.story+'</div>':''}</div>`).join('')
    :'<div class="muted">这个词没有可拆的前缀 / 词根 / 后缀，按整词记忆即可（详见下方合成逻辑）。</div>';
  return `<div class="card">
    <h2>🧩 逐段拆解 · 为什么拼起来是这个意思</h2>
    <div class="morph-flow">${rows}</div>
    <div class="logic-box">💡 <b>合成逻辑</b>：${w.logic||w.parse}</div>
    ${v?`<div class="variant-note">🔀 <b>这里为什么是 ${v.form}</b>：原本是 ${v.base}，${v.why}</div>`:''}
    <div class="muted etym-note">🏛 ${w.etymologyStatus||''}</div>
  </div>`;
}
/** 易混词 */
function confuseView(w){
  const c=(w.confuse||[]).filter(x=>WORDS.some(y=>y.id===x));
  if(!c.length) return '';
  return `<div class="card"><h2>⚠️ 容易搞混的词</h2><div class="confuse-box">${c.map(x=>'<button class="confuse-chip" onclick="openWord(\''+x+'\',\'roots\')">'+x+' ↔</button>').join('')}</div><div class="muted">点一下跳到那个词，比一比拼写和意思有什么不同。</div></div>`;
}
function wordCardView(id){
  const w=WORDS.find(x=>x.id===id);
  const m=mastery(id);
  const r=w.rootId?ROOTS.find(x=>x.id===w.rootId):null;
  let h=`<button class="back" onclick="backFromWord()">← 返回</button>
  <div class="card word-hero">
    <div class="wh-emoji">${w.emoji}</div>
    <div class="wh-word">${w.w}</div>
    <div class="wh-ipa">🇬🇧 ${w.ipaUk||w.ipa||'—'}　🇺🇸 ${w.ipaUs||'—'}</div>
    <div class="ipa-line">🔤 音节：${(w.syllables||[w.w]).join(' · ')}　·　${w.stress||'重音见音标'}　·　${w.level} / ${w.freq}</div>
    <div class="parse-flow">${parseParts(w)}</div>
    <div class="muted">${w.parse}</div>
    ${(w.src||[]).map(s=>'<span class="pill src">'+s+'</span>').join('')}<span class="pill lv">${w.level}</span><span class="pill ${w.freq==='高频'?'high':(w.freq==='中频'?'mid':'low')}">${w.freq}</span><span class="pill ${examFreq(w).cls}">${examFreq(w).tag}</span><span class="pill lv">掌握度 ${m}%</span>
    <div class="freq-basis">📊 ${w.freqBasis||'教学近似分档'}</div>
    <div class="speak-row">
      <button class="btn small" onclick="speakWord('${w.id}','en-GB')">🇬🇧 英式发音</button>
      <button class="btn small blue" onclick="speakWord('${w.id}','en-US')">🇺🇸 美式发音</button>
      <button class="btn small ghost" onclick="speakSlow('${w.id}','${currentAccent}')">🐢 0.8x 慢读</button>
      <button class="btn small green" onclick="speakSentence('${w.id}')">🔊 读例句</button>
    </div>
  </div>
  ${pronView(w)}
  ${morphView(w)}
  <div class="card">
    <h2>🎬 记忆画面（会动的小剧场）</h2>
    ${sceneForWord(w)}
    ${r?'<div class="muted" style="text-align:center">这是「'+r.root+' = '+r.cn+'」家族的画面。点下面按钮可回到整个家族。</div>':'<div class="muted" style="text-align:center">小词也有画面：记住它的核心方向，短语就好懂了。</div>'}
    ${r?'<button class="btn small ghost" style="margin-top:8px" onclick="openRoot(\''+r.id+'\',\''+wordBackTab+'\')">🌳 回到 '+r.root.split(' / ')[0]+' 家族</button>':''}
  </div>
  <div class="card">
    <h2>🎤 跟读打分（对着 iPad 读，我来评分！）</h2>
    <div class="rec-panel" id="rec-panel">
      <div class="speak-row" style="margin-top:0">
        <button class="btn small ${currentAccent==='en-GB'?'':'ghost'}" onclick="setAccent('en-GB','${w.id}')">🇬🇧 英音跟读</button>
        <button class="btn small ${currentAccent==='en-US'?'':'ghost'}" onclick="setAccent('en-US','${w.id}')">🇺🇸 美音跟读</button>
      </div>
      <button class="mic-btn" id="mic-btn" style="margin-top:10px">🎤</button>
      <div class="rec-tip">点击麦克风，大声读出「${w.w}」</div>
      <div class="mic-support">${micSupported()?'✓ 会同时用「语音识别 + 声音分析」评分：即使没听清文字，也能根据你读的响亮/流畅程度给分。首次请允许麦克风':'⚠ 当前浏览器拿不到麦克风，仍可用下方「自己评一评」'}</div>
      <div class="mic-disclaimer">📌 <b>近似评分，不作音素级纠音</b>：只评估是否读完整、节奏是否接近、音量是否过小、有无明显中断；<b>读完可回放自己的录音，和标准音对比</b>；录音全程留在本机处理，不上传。精细纠音由学而思负责。</div>
      <div id="rec-result"></div>
      <div class="speak-row" style="margin-top:12px">
        <button class="btn small green" onclick="selfScore('good','${w.id}')">👏 我读得很标准 +5</button>
        <button class="btn small ghost" onclick="selfScore('ok','${w.id}')">🙂 差不多 +2</button>
        <button class="btn small ghost" onclick="selfScore('try','${w.id}')">🌱 还要多练</button>
      </div>
    </div>
  </div>
  <div class="card">
    <h2>📖 每个意思都讲清楚（本义 → 引申义）</h2>
    ${w.senses.map(s=>'<div class="sense-row"><span class="sense-pos">'+s.pos+'</span><span><span class="sense-cn">'+s.cn+'</span><div class="sense-chain">🔗 '+(s.chain||'本义 → 引申义')+'</div><div class="sense-note">'+(s.note||'')+'</div></span></div>').join('')}
  </div>
  ${confuseView(w)}
  ${formsView(w)}
  ${phrasesView(w)}
  <div class="card">
    <h2>✏️ 例句</h2>
    <div class="sent-box">${w.sent}<br><button class="btn small ghost" style="margin-top:8px" onclick="speakSentence('${w.id}')">🔊 再听一遍</button></div>
  </div>
  <div class="card">
    <h2>🧪 考考你</h2>
    <div id="mini-quiz">${miniQuiz(w)}</div>
  </div>`;
  return h;
}
function setAccent(lang,id){ currentAccent=lang; speakWord(id); render(); }
const FORM_RULES={
  plural:'一般加 -s；s/x/ch/sh 结尾加 -es；辅音+y 结尾变 y 为 ies',
  past:'规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母',
  pp:'过去分词常与过去式同形（-ed）；不规则动词需单独记忆',
  ing:'一般加 -ing；不发音的 e 结尾去掉 e 再加；重读闭音节双写末字母',
  s:'主语是第三人称单数时，一般加 -s；s/x/ch/sh 结尾加 -es',
  comp:'两者比较用比较级：短词加 -er，长词用 more',
  sup:'三者及以上比较用最高级：短词加 -est，长词用 most'
};
function formsView(w){
  const f=w.forms||{}; const cards=[];
  const add=(label,key)=>{ const val=f[key]; if(val) cards.push('<div class="form-card"><div class="f-label">'+label+'</div><div class="f-val" onclick="speakForm(\''+w.id+'\',\''+key+'\')">'+val+' 🔊</div></div>'); };
  add('名词复数','plural');
  add('过去式','past');
  add('过去分词','pp');
  add('现在分词','ing');
  add('三单形式','s');
  add('比较级','comp');
  add('最高级','sup');
  if(!cards.length) return '';
  const rules=Object.keys(FORM_RULES).filter(k=>f[k]).map(k=>'<div class="muted" style="font-size:11.5px;padding:3px 0">• <b>'+({plural:'复数',past:'过去式',pp:'过去分词',ing:'现在分词',s:'三单',comp:'比较级',sup:'最高级'}[k])+'</b>：'+FORM_RULES[k]+'</div>').join('');
  const meta=w.formsMeta||{};
  const metaLabels={countability:'可数性',pluralType:'复数类型',pluralRule:'复数规则',verbType:'动词三态类型',verbRule:'动词变化规则',compRule:'比较级规则'};
  const metaRows=Object.keys(meta).map(k=>'<div class="muted meta-row">• <b>'+(metaLabels[k]||k)+'</b>：'+meta[k]+'</div>').join('');
  return '<div class="card"><h2>🔄 词形变化（点击可发音）</h2><div class="forms-grid">'+cards.join('')+'</div>'+(rules?'<div class="variant-box" style="margin-top:10px">📐 <b>变化规律</b><br>'+rules+'</div>':'')+(metaRows?'<div class="variant-box" style="margin-top:10px">📐 <b>规则与不规则说明</b><br>'+metaRows+'</div>':'')+'</div>';
}
function phrasesView(w){
  if(!w.phrases||!w.phrases.length) return '';
  let h='<div class="card"><h2>💬 常见短语搭配（为什么是这个意思？）</h2>';
  w.phrases.forEach((p,i)=>{
    h+='<div class="phrase-card"><div class="ph-p" onclick="speakPhrase(\''+w.id+'\','+i+')">🔊 '+p.p+'</div>'+
       '<div class="ph-cn">'+p.cn+'</div><div class="ph-why">🧠 为什么要这样理解：'+p.why+'</div></div>';
  });
  return h+'</div>';
}
function miniQuiz(w){
  const others=WORDS.filter(x=>x.id!==w.id).sort(()=>Math.random()-0.5).slice(0,2);
  const opts=[{c:w.senses[0].cn.split('；')[0],ok:true},...others.map(o=>({c:o.senses[0].cn.split('；')[0],ok:false}))];
  opts.sort(()=>Math.random()-0.5);
  return '<div class="cook-step">「'+w.w+'」是什么意思？</div>'+
    opts.map((o,i)=>'<button class="quiz-opt" onclick="miniAnswer(this,'+o.ok+')">'+String.fromCharCode(65+i)+'. '+o.c+'</button>').join('');
}
function miniAnswer(btn,ok){
  if(ok){ btn.classList.add('right'); addPoints(3,'答对小测'); recordWord(wordFocusId,'c'); toast('🎉 答对啦！'); setTimeout(backFromWord,700); }
  else { btn.classList.add('wrong'); recordWord(wordFocusId,'w'); toast('再想想哦～提示：看词根拆解！'); }
}
views.rootsAfterCheck=true;
// 跟读按钮绑定（词根视图渲染后）
views.rootsAfter=function(){
  const inp=document.getElementById('rootsearch');
  if(!inp) return;
  inp.addEventListener('input',()=>{
    const q=inp.value.trim().toLowerCase();
    document.querySelectorAll('.root-item').forEach(el=>{
      const r=ROOTS.find(x=>x.id===el.dataset.id);
      const ws=WORDS.filter(w=>w.rootId===r.id).map(w=>w.w).join(' ');
      const hay=(r.root+r.cn+r.tip+ws).toLowerCase();
      el.style.display = (!q||hay.indexOf(q)>=0)?'':'none';
    });
  });
};

const SOURCES=['全部教材','新概念英语','课本','生活高频小词'];
let currentUnit='全部单元';
function unitOptions(){
  const set=new Set();
  WORDS.forEach(w=>(w.src||[]).forEach(s=>{ if(s) set.add(s); }));
  return ['全部单元',...Array.from(set).sort()];
}
function unitSelect(){
  return '<div class="grade-tabs" style="margin-top:2px"><select class="unit-select" onchange="setUnit(this.value)">'+
    unitOptions().map(u=>'<option value="'+u+'" '+(currentUnit===u?'selected':'')+'>'+u+'</option>').join('')+'</select></div>';
}
function setUnit(u){ currentUnit=u; render(); }
function sourceTabs(){
  return '<div class="grade-tabs" style="margin-top:2px">'+SOURCES.map(s=>'<button class="grade-tab '+(currentSource===s?'active':'')+'" onclick="setSource(\''+s+'\')">'+s+'</button>').join('')+'</div>';
}
function setSource(s){ currentSource=s; currentUnit='全部单元'; render(); }
function matchSource(w){
  if(currentUnit!=='全部单元') return (w.src||[]).indexOf(currentUnit)>=0;
  if(currentSource==='全部教材') return true;
  if(currentSource==='新概念英语') return (w.src||[]).some(x=>/新概念/.test(x));
  if(currentSource==='课本') return (w.src||[]).some(x=>/课本|PEP|三年级起点/.test(x));
  if(currentSource==='生活高频小词') return (w.src||[]).some(x=>/生活高频/.test(x));
  return true;
}
// ---------------- 分级词库 ----------------
views.levels=function(){
  if(wordFocusId) return wordCardView(wordFocusId);
  const list=sortByFreq(WORDS.filter(w=>(currentGrade==='全部'||w.level===currentGrade)&&matchSource(w)));
  let h=gradeTabs()+sourceTabs()+unitSelect()+`<div class="grade-hint">${currentGrade} · ${currentSource} · ${currentUnit} 共 ${list.length} 个单词 · 按高频 → 中频 → 低频排列 · 每个词都有画面和跟读</div>`;
  ['高频','中频','低频'].forEach(f=>{
    const group=list.filter(w=>w.freq===f);
    if(!group.length) return;
    h+='<div class="card"><h2>'+(f==='高频'?'🔥':(f==='中频'?'⭐':'💎'))+' '+f+'词（'+group.length+'）</h2>';
    group.forEach(w=>{
      h+=`<div class="word-chip" onclick="openWord('${w.id}','levels')">
        <span class="wc-emoji">${w.emoji}</span>
        <span style="flex:1"><div class="wc-w">${w.w} <span class="pill lv">${w.level}</span></div>
        <div class="wc-parse">${w.parse||w.senses[0].cn}</div></span>
        ${wordLearned(w.id)?'<span>✅</span>':''}</div>`;
    });
    h+='</div>';
  });
  return h;
};

// ---------------- 小品词：on / over / up 等 ----------------
views.particles=function(){
  if(wordFocusId) return wordCardView(wordFocusId);
  let h=`<div class="card"><h2>🔵 小品词大学问</h2>
  <div class="muted">on、over、up、out 这些词拼得很短，却是英语短语的"方向钥匙"。<br>
  先记住它们的<b>核心画面</b>，再看短语就不再是死记硬背——比如 over = 从上方越过，所以 get over = 从困难上面跨过去。</div></div>`;
  PARTICLES.forEach(p=>{
    h+=`<div class="card">
      <h2>${p.emoji} ${p.w} <span class="pill lv">${p.level}</span><span class="pill high">${p.freq}</span></h2>
      ${particleScene(p.scenes)}
      <div class="story-box">🎯 <b>核心含义：</b>${p.core}<br><b>为什么能解释短语：</b>${p.why}</div>
      ${p.uses.map(u=>`<div class="phrase-card"><div class="ph-p" onclick="speak('${u.p.replace(/'/g,'')}')">🔊 ${u.p}</div><div class="ph-cn">${u.cn}</div><div class="ph-why">🧠 ${u.why}</div></div>`).join('')}
      <button class="btn small" onclick="openWord('particle_${p.id}','particles')">📖 进入 ${p.w} 单词卡（含跟读）</button>
    </div>`;
  });
  return h;
};

// ---------------- 前后缀弹窗 ----------------
function showAffix(kind,id){
  const a=(kind==='pre'?PREFIXES:SUFFIXES).find(x=>x.id===id);
  const div=document.createElement('div');
  div.className='reward-pop';
  div.onclick=()=>div.remove();
  div.innerHTML=`<div class="reward-box" onclick="event.stopPropagation()">
    <div style="font-size:30px;font-weight:900;color:${kind==='pre'?'#3f6bb5':'#1d8a5a'}">${a.p}</div>
    <div class="muted" style="margin:6px 0">来源：${a.src}</div>
    <div style="font-weight:800;font-size:15px">意思：${a.mean}</div>
    <div class="muted" style="margin:6px 0">核心画面：${a.core}</div>
    ${a.variants.map(v=>'<div class="variant-box" style="margin:5px 0;padding:8px 10px">🔁 '+v+'</div>').join('')}
    <div style="margin-top:8px">${a.ex.map(e=>'<span class="pill root" style="cursor:pointer" onclick="checkWord(\''+e+'\')">'+e+'</span>').join('')}</div>
    <button class="btn small" style="margin-top:12px" onclick="this.closest(\'.reward-pop\').remove()">知道啦！</button>
  </div>`;
  document.body.appendChild(div);
}
function checkWord(wname){
  const w=WORDS.find(x=>x.w===wname);
  if(w){ document.querySelectorAll('.reward-pop').forEach(d=>d.remove()); nav('roots'); openWord(w.id); }
  else speak(wname);
}

// ---------------- 知识图谱（v7 力导向可缩放可过滤）----------------
let graphUnit='全部单元';
function setGraphUnit(u){ graphUnit=u; render(); }
views.graph=function(){
  const units=['全部单元',...Array.from(new Set(WORDS.flatMap(w=>w.src||[]))).sort()];
  const sel='<div class="grade-tabs" style="margin-top:2px"><select class="unit-select" onchange="setGraphUnit(this.value)">'+
    units.map(u=>'<option value="'+u+'" '+(graphUnit===u?'selected':'')+'>'+u+'</option>').join('')+'</select></div>';
  const h=`<div class="card"><h2>🕸️ 单词知识图谱</h2>
  <div class="muted">这是一张会自己排好队的<b>词网</b>：粉色是<b>词根</b>（家族的姓），蓝色<b>前缀</b>（方向牌），绿色<b>后缀</b>（词性标签），白/金色<b>单词</b>（金色=学过），还有<b>短语</b>、<b>拼读规则</b>和<b>教材课次</b>。<br>点圆圈进学习卡，<b>滚轮/双指缩放</b>，拖动圆圈或空白处移动。虚线=易混词，浅绿线=教材出处。</div>${sel}</div>
  <div id="graph-mount"></div>`;
  return h;
};
views.graphAfter=function(){
  const mount=document.getElementById('graph-mount');
  if(mount && window.Graph) Graph.mount(mount, graphUnit);
};
// ---------------- 自然拼读 ----------------
views.phonics=function(){
  let h=`<div class="card"><h2>🔤 自然拼读 Phonics</h2>
  <div class="muted">自然拼读 = 看到字母就知道怎么读，能<b>读出来</b>就能<b>写出来</b>！点每一条发音听一听、跟一跟。</div></div>`;
  PHONICS.forEach(p=>{
    h+=`<div class="phon-card"><h3>${p.emoji} ${p.rule}</h3>
    <div class="muted">${p.story}</div>
    ${p.parts.map(pt=>`<div class="phon-row"><span class="phon-txt" onclick="speak('${pt.txt.replace(/'/g,'')}')">🔊 ${pt.txt}</span><span class="phon-note">${pt.note}</span></div>`).join('')}
    </div>`;
  });
  h+=`<div class="card"><h2>🎯 拼读挑战：下面哪个词里 c 发 /s/？</h2><div id="phon-quiz">${phonQuiz()}</div></div>`;
  return h;
};
function phonQuiz(){
  const qs=[
    {q:'cat', opts:['/k/ 硬音','/s/ 软音'], ok:0, why:'c 在 a 前面 → /k/'},
    {q:'city', opts:['/k/ 硬音','/s/ 软音'], ok:1, why:'c 在 i 前面 → /s/'},
    {q:'cape', opts:['a 读 /æ/','a 读 /eɪ/'], ok:1, why:'神奇 e 让 a 喊出自己的名字 /eɪ/'}
  ];
  const q=qs[Math.floor(Math.random()*qs.length)];
  return '<div class="cook-step">「'+q.q+'」</div>'+
    '<button class="btn small blue" onclick="speak(\''+q.q+'\')">🔊 听发音</button>'+
    q.opts.map((o,i)=>'<button class="quiz-opt" onclick="phonAnswer(this,'+(i===q.ok)+',\''+q.why+'\')">'+o+'</button>').join('');
}
function phonAnswer(btn,ok,why){
  if(ok){ btn.classList.add('right'); addPoints(3,'拼读挑战'); toast('🎉 正确！'+why); }
  else { btn.classList.add('wrong'); toast('提示：'+why); }
  setTimeout(()=>{ const el=document.getElementById('phon-quiz'); if(el) el.innerHTML=phonQuiz(); },1300);
}

// ---------------- 游戏乐园 ----------------
views.games=function(){
  if(activeGame==='match') return matchGame();
  if(activeGame==='monster') return monsterGame();
  if(activeGame==='kitchen') return kitchenGame();
  if(activeGame==='market') return marketGame();
  if(window.GAMES && GAMES.names[activeGame]) return GAMES.view();
  if(activeGame==='result') return gameResult();
  return `<div class="card"><h2>🎮 游戏乐园</h2><div class="muted">玩游戏也能学单词！答对就有积分奖励，积分可以喂宠物哦～</div></div>
  <div class="grid2">
    <button class="entry" onclick="startGame('match')"><div class="e-ico">🔗</div><div class="e-t">单词连连看</div><div class="e-d">把单词和意思连起来</div></button>
    <button class="entry" onclick="startGame('monster')"><div class="e-ico">👾</div><div class="e-t">打怪兽闯关</div><div class="e-d">答对一题打一下怪兽</div></button>
    <button class="entry" onclick="startGame('kitchen')"><div class="e-ico">🍳</div><div class="e-t">梓桐的小厨房</div><div class="e-d">按菜谱挑对食材</div></button>
    <button class="entry" onclick="startGame('market')"><div class="e-ico">🏪</div><div class="e-t">超市卖货</div><div class="e-d">帮顾客找对商品</div></button>
    <button class="entry" onclick="startGame('build')"><div class="e-ico">🧱</div><div class="e-t">拼词积木</div><div class="e-d">拼对积木盖小屋</div></button>
    <button class="entry" onclick="startGame('listen')"><div class="e-ico">👂</div><div class="e-t">听音辨词</div><div class="e-d">听声音找单词</div></button>
    <button class="entry" onclick="startGame('meaning')"><div class="e-ico">🔤</div><div class="e-t">看义选词</div><div class="e-d">看意思选单词</div></button>
    <button class="entry" onclick="startGame('spell')"><div class="e-ico">✍️</div><div class="e-t">拼写填空</div><div class="e-d">读得出就写得对</div></button>
    <button class="entry" onclick="startGame('map')"><div class="e-ico">🗺️</div><div class="e-t">闯关地图</div><div class="e-d">一关一关往前走</div></button>
    <button class="entry" onclick="startGame('plant')"><div class="e-ico">🌱</div><div class="e-t">种植小菜地</div><div class="e-d">拼对单词种一棵</div></button>
  </div>
  <div class="card"><h2>🎨 主题皮肤</h2><div class="muted">小厨房 🍳 · 超市卖货 🏪 · 过家家 🧸 · 做手工 ✂️ —— 游戏情境都贴着梓桐的生活，玩着玩着就把词记住啦。</div></div>
  <div class="card"><h2>🏆 游戏积分榜（本地）</h2><div class="muted">当前积分：⭐ ${S.points} —— 快去宠物小屋兑换奖励吧！</div></div>`;
};
function startGame(g){ activeGame=g; gameData=null; if(window.GAMES) GAMES.start(g); render(); }
// 新题型结束回调：进入统一的成绩页
function gameFinish(score,wrong,name){ activeGame='result'; gameData={win:true,score:score,wrong:wrong,game:name}; render(); }
// 薄弱点优先：错得越多，权重越高；没学过的词保底少量混入
function pickWords(n){
  const learned=WORDS.filter(w=>S.records[w.id]);
  const pool=learned.length>=n?learned:WORDS;
  const weight=w=>{
    const r=S.records[w.id]; if(!r) return 1;
    const wrong=r.w||0, correct=r.c||0;
    return 1 + wrong*3 - Math.min(correct,3)*0.5; // 错1次≈多3倍机会，答对越多权重略降
  };
  const chosen=[], rest=pool.slice();
  while(chosen.length<n && rest.length){
    const total=rest.reduce((s,w)=>s+Math.max(0.2,weight(w)),0);
    let r=Math.random()*total, idx=0;
    for(;idx<rest.length;idx++){ r-=Math.max(0.2,weight(rest[idx])); if(r<=0) break; }
    chosen.push(rest.splice(Math.min(idx,rest.length-1),1)[0]);
  }
  return chosen;
}

// ---- 连连看 ----
function matchGame(){
  if(!gameData){
    const ws=pickWords(6);
    gameData={pairs:ws, selL:null, selR:null, okN:0, wrong:0};
  }
  const d=gameData;
  const left=d.pairs.slice(); const right=d.pairs.slice().sort(()=>Math.random()-0.5);
  return `<button class="back" onclick="backGames()">← 返回游戏乐园</button>
  <div class="game-card">
    <div class="game-hud"><span>🔗 连线：左边单词 → 右边意思</span><span>✅ ${d.okN}/6　❌ ${d.wrong}</span></div>
    <div class="match-grid">
      <div>${left.map(w=>'<button class="match-item" id="ml-'+w.id+'" onclick="matchSel(\'L\',\''+w.id+'\')">🔊 '+w.w+'</button>').join('')}</div>
      <div>${right.map(w=>'<button class="match-item" id="mr-'+w.id+'" onclick="matchSel(\'R\',\''+w.id+'\')">'+w.emoji+' '+w.senses[0].cn.split('；')[0]+'</button>').join('')}</div>
    </div>
    <div class="rec-tip">点左边单词，再点右边意思；连对就消失！</div>
  </div>`;
}
function matchSel(side,id){
  const d=gameData;
  if(side==='L'){ d.selL=id; speak(WORDS.find(w=>w.id===id).w); }
  else d.selR=id;
  document.getElementById('ml-'+(d.selL||''))?.classList.add('sel');
  document.getElementById('mr-'+(d.selR||''))?.classList.add('sel');
  if(d.selL&&d.selR){
    if(d.selL===d.selR){
      document.getElementById('ml-'+d.selL).classList.add('ok');
      document.getElementById('mr-'+d.selR).classList.add('ok');
      d.okN++; addPoints(4,'连连看连对');
      d.selL=d.selR=null;
      if(d.okN===6){ setTimeout(()=>{activeGame='result';gameData={win:true,score:d.okN,wrong:d.wrong,game:'单词连连看'};render();},600); }
    }else{
      d.wrong++;
      const L=d.selL,R=d.selR; d.selL=d.selR=null;
      const l=document.getElementById('ml-'+L),r=document.getElementById('mr-'+R);
      l.classList.add('wrong'); r.classList.add('wrong');
      setTimeout(()=>{l.classList.remove('sel','wrong');r.classList.remove('sel','wrong');render();},600);
    }
  }
}
function backGames(){ activeGame=null; gameData=null; render(); }

// ---- 打怪兽 ----
function monsterGame(){
  if(!gameData){
    gameData={hp:100, qn:0, wrong:0, cur:monsterQ(), over:false};
  }
  const d=gameData;
  const q=d.cur;
  return `<button class="back" onclick="backGames()">← 返回游戏乐园</button>
  <div class="game-card">
    <div class="game-hud"><span>👾 第 ${d.qn+1} 关</span><span>❌ ${d.wrong}</span></div>
    <div class="monster-zone" style="text-align:center">
      <span class="monster">👾</span>
      <div style="font-size:12px;color:#ffd76e">单词怪兽 · 打败它救出小狸花！</div>
      <div class="hp-bar"><div class="hp-fill" style="width:${Math.max(0,d.hp)}%"></div></div>
    </div>
    <div class="cook-step">${q.q}</div>
    ${q.opts.map((o,i)=>'<button class="quiz-opt" onclick="monsterAnswer(this,'+(o.ok?'true':'false')+')">'+o+'</button>').join('')}
    <div id="monster-tip" class="rec-tip">答对一次，怪兽掉 20 血！</div>
  </div>`;
}
function monsterQ(){
  const w=pickWords(1)[0];
  const others=WORDS.filter(x=>x.id!==w.id).sort(()=>Math.random()-0.5).slice(0,3);
  const opts=[{c:w.senses[0].cn.split('；')[0],ok:true},...others.map(o=>({c:o.senses[0].cn.split('；')[0],ok:false}))];
  opts.sort(()=>Math.random()-0.5);
  return {q:'「'+w.w+'」 '+w.ipa, w:w.id, opts:opts};
}
function monsterAnswer(btn,ok){
  const d=gameData;
  if(ok){
    btn.classList.add('right');
    d.hp-=20; d.qn++; addPoints(5,'打怪兽'); speak(WORDS.find(w=>w.id===d.cur.w).w);
    document.getElementById('monster-tip').textContent='💥 命中！怪兽掉血 20！';
    if(d.hp<=0){
      setTimeout(()=>{activeGame='result';gameData={win:true,score:100,wrong:d.wrong,game:'打怪兽闯关'};render();},800); return;
    }
    setTimeout(()=>{gameData.cur=monsterQ();render();},700);
  }else{
    btn.classList.add('wrong'); d.wrong++;
    document.getElementById('monster-tip').textContent='😅 怪兽躲开了！提示：'+d.cur.opts.find(o=>o.ok).c+' —— 再试一次！';
    setTimeout(()=>btn.classList.remove('wrong'),700);
  }
}

// ---- 小厨房 ----
const RECIPES=[
  {dish:'水果沙拉', emoji:'🥗', steps:[{need:'apple', cn:'苹果'},{need:'banana', cn:'香蕉'},{need:'grape', cn:'葡萄'}]},
  {dish:'草莓蛋糕', emoji:'🍰', steps:[{need:'strawberry', cn:'草莓'},{need:'milk', cn:'牛奶'},{need:'egg', cn:'鸡蛋'}]},
  {dish:'蔬菜汤', emoji:'🍲', steps:[{need:'carrot', cn:'胡萝卜'},{need:'potato', cn:'土豆'},{need:'onion', cn:'洋葱'}]}
];
const INGREDIENTS={apple:['🍎','苹果'],banana:['🍌','香蕉'],grape:['🍇','葡萄'],strawberry:['🍓','草莓'],milk:['🥛','牛奶'],egg:['🥚','鸡蛋'],carrot:['🥕','胡萝卜'],potato:['🥔','土豆'],onion:['🧅','洋葱'],fish:['🐟','鱼'],bread:['🍞','面包'],cheese:['🧀','奶酪']};
function kitchenGame(){
  if(!gameData){
    gameData={recipe:RECIPES[Math.floor(Math.random()*RECIPES.length)], step:0, wrong:0, done:false};
  }
  const d=gameData;
  if(d.done) return gameResult();
  const step=d.recipe.steps[d.step];
  const keys=Object.keys(INGREDIENTS).sort(()=>Math.random()-0.5).slice(0,6);
  if(keys.indexOf(step.need)<0) keys[0]=step.need;
  keys.sort(()=>Math.random()-0.5);
  return `<button class="back" onclick="backGames()">← 返回游戏乐园</button>
  <div class="game-card kitchen">
    <div class="game-hud"><span>🍳 今天做：${d.recipe.emoji} ${d.recipe.dish}</span><span>步骤 ${d.step+1}/3</span></div>
    <div class="pot">🍲</div>
    <div class="cook-step">菜谱说：需要 <b style="color:#e5567e">${step.cn}</b> —— 它的英文是什么？从冰箱里选出来！</div>
    <div>${keys.map(k=>'<button class="ingredient" onclick="kitchenPick(this,\''+k+'\')">'+INGREDIENTS[k][0]+' '+k+'</button>').join('')}</div>
    <div id="kitchen-tip" class="rec-tip">选对食材放锅里，注意看英文单词哦！</div>
  </div>`;
}
function kitchenPick(btn,k){
  const d=gameData; const step=d.recipe.steps[d.step];
  if(k===step.need){
    btn.classList.add('ok'); d.step++;
    addPoints(5,'做菜成功'); speak(k);
    document.getElementById('kitchen-tip').textContent='✅ '+k+'（'+step.cn+'）下锅啦！香气扑鼻～';
    if(d.step>=3){
      setTimeout(()=>{activeGame='result';gameData={win:true,score:15,wrong:d.wrong,game:'梓桐的小厨房 · '+d.recipe.dish};render();},900);
    }else setTimeout(render,900);
  }else{
    btn.classList.add('bad'); d.wrong++;
    document.getElementById('kitchen-tip').textContent='😅 这不是'+step.cn+'哦！'+k+' 是别的食材～';
    setTimeout(()=>btn.classList.remove('bad'),600);
  }
}

// ---- 超市卖货 ----
function marketGame(){
  if(!gameData){
    gameData={qn:0, wrong:0, cur:marketQ(), done:false};
  }
  const d=gameData;
  if(d.done) return gameResult();
  const q=d.cur;
  return `<button class="back" onclick="backGames()">← 返回游戏乐园</button>
  <div class="game-card">
    <div class="game-hud"><span>🏪 店长：韩梓桐</span><span>第 ${d.qn+1} 位顾客</span></div>
    <div class="kitchen">
      <div class="cook-step">🧒 顾客说：「${q.ask}」<br>货架上的英文是什么？快找给他！</div>
      <div class="shelf">${q.shelf.map(k=>'<button class="shelf-item" onclick="marketPick(this,\''+k+'\')"><span class="si-emoji">'+INGREDIENTS[k][0]+'</span>'+k+'</button>').join('')}</div>
      <div id="market-tip" class="rec-tip">看懂顾客要什么，再对上英文单词～</div>
    </div>
  </div>`;
}
function marketQ(){
  const keys=Object.keys(INGREDIENTS).sort(()=>Math.random()-0.5).slice(0,6);
  const target=keys[Math.floor(Math.random()*keys.length)];
  return {ask:'我要买 '+INGREDIENTS[target][1]+'（'+target+'）', target:target, shelf:keys};
}
function marketPick(btn,k){
  const d=gameData;
  if(k===d.cur.target){
    btn.classList.add('ok'); d.qn++; addPoints(5,'卖出商品'); speak(k);
    document.getElementById('market-tip').textContent='💰 成交！顾客很开心，'+k+' 是'+INGREDIENTS[k][1];
    if(d.qn>=5){
      setTimeout(()=>{activeGame='result';gameData={win:true,score:25,wrong:d.wrong,game:'超市卖货'};render();},900);
    }else setTimeout(()=>{gameData.cur=marketQ();render();},900);
  }else{
    btn.classList.add('bad'); d.wrong++;
    document.getElementById('market-tip').textContent='😅 '+k+' 不是顾客要的～再看看！';
    setTimeout(()=>btn.classList.remove('bad'),600);
  }
}

// ---- 结算 ----
function gameResult(){
  const d=gameData||{win:true,score:0,wrong:0,game:'游戏'};
  return `<div class="game-card result-hero">
    <div class="big">${d.win?'🎉':'💪'}</div>
    <h2 style="justify-content:center">${d.game} ${d.win?'通关！':'再来一次！'}</h2>
    <div class="muted" style="font-size:15px">答错 ${d.wrong||0} 次 —— 错的题都记进「我的成长」里啦，之后会重点复习！</div>
    <div style="margin-top:14px">
      <button class="btn" onclick="backGames()">🎮 再玩一个</button>
      <button class="btn ghost" onclick="nav('pet')">🐾 去喂宠物</button>
    </div>
  </div>`;
}

// ---------------- 宠物小屋（分阶段解锁，真实图片） ----------------
function checkEvolution(){
  let changed=false;
  PETS.forEach(p=>{
    if(S.points>=p.need && S.pet.owned.indexOf(p.id)<0){
      S.pet.owned.push(p.id); changed=true;
      logT('🎉 解锁新宠物：'+p.name);
      setTimeout(()=>toast('🎉 解锁 '+p.emoji+' '+p.name+'！去宠物小屋看看它吧'),500);
    }
  });
  if(changed) save();
}
function activatePet(id){
  if(!S.pet.owned.includes(id)){
    const p=PETS.find(x=>x.id===id);
    toast('还差 ⭐'+(p.need-S.points)+' 积分才能解锁 '+p.name+'！');
    return;
  }
  S.pet.active=id; save();
  toast('已切换到 '+activePet().name); render();
}
views.pet=function(){
  const p=activePet();
  const sat=Math.max(0,Math.min(100,S.pet.sat));
  const hat=S.pet.wearing.hat?'<span class="pet-hat">🎩</span>':'';
  const gl=S.pet.wearing.glasses?'<span class="pet-hat" style="top:auto;bottom:52px;font-size:28px">👓</span>':'';
  const sc=S.pet.wearing.scarf?'<span class="pet-hat" style="top:auto;bottom:40px;font-size:30px">🧣</span>':'';
  const next=PETS.find(pt=>!S.pet.owned.includes(pt.id));
  return `<div class="pet-stage p3d-home">
    <div class="p3d-stage-label">🪄 3D 立体伙伴 · 拖动可转圈</div>
    <div class="p3d-stage-wrap">
      <canvas id="pet3d-stage" class="p3d-stage-canvas" width="260" height="260"></canvas>
      <div class="p3d-wear">${hat}${gl}${sc}</div>
    </div>
    <div class="p3d-stage-actions">
      <button class="btn small" onclick="Pet3D.spin()">🔄 转一圈</button>
      <button class="btn small blue" onclick="Pet3D.pat()">👋 摸摸它</button>
    </div>
    <div class="pet-name">${p.name} <span class="pill lv">3D</span></div>
    <div class="pet-evo">${p.desc}</div>
    <div class="pet-photo-row">
      <img class="pet-photo-thumb" src="${APP.asset(p.image)}" alt="${p.name}真实照片" loading="lazy" decoding="async">
      <span class="pet-credit">真实原型：${p.photoCredit}</span>
    </div>
    <button class="btn small ghost" id="float3d-toggle" style="margin-top:8px" onclick="toggle3D()">${float3dOn()?'✅ 悬浮中 · 点此收起':'💤 开启悬浮 3D 小宠'}</button>
    <div class="muted" style="margin-top:6px">🍔 饱食度（所有伙伴共用）</div>
    <div class="sat-bar"><div class="sat-fill" style="width:${sat}%"></div></div>
    <div class="muted">${sat>=80?'吃得饱饱的，学习更有劲！':(sat>=40?'有点饿了…喂点吃的吧':'好饿好饿！快喂我～')}</div>
  </div>
  <div class="card"><h2>🐾 我的宠物伙伴（点已解锁的切换）</h2>
    <div class="pet-grid">${PETS.map(pt=>{
      const owned=S.pet.owned.includes(pt.id);
      const on=S.pet.active===pt.id;
      return `<button class="pet-card ${on?'active':''} ${owned?'':'locked'}" onclick="activatePet('${pt.id}')">
        <img src="${APP.asset(pt.image)}" alt="${pt.name}" loading="lazy" decoding="async">
        <div class="pc-name">${pt.name} ${on?'⭐':''}</div>
        <div class="pc-need">${owned?(on?'正在陪你':'点击召唤'):'⭐'+pt.need+' 解锁'}</div>
      </button>`;
    }).join('')}</div>
    <div class="muted" style="text-align:center;margin-top:8px">${next?'再攒 ⭐'+(next.need-S.points)+' 积分解锁 '+next.name:'所有伙伴都已解锁，你已是驯兽大师！'}</div>
  </div>
  <div class="card"><h2>🧬 进化之路（条件全程可见）</h2>
    <div class="evo-chain">${PETS.map(pt=>{
      const owned=S.pet.owned.includes(pt.id);
      const cur=pt.id===S.pet.active;
      return '<div class="evo-step '+(owned?'got':'')+' '+(cur?'now':'')+'"><span class="evo-emoji">'+pt.emoji+'</span><b>'+pt.name+'</b><span class="muted">'+(owned?(cur?'正在陪伴':'已解锁'):'⭐'+pt.need+' 解锁')+'</span></div>';
    }).join('<span class="evo-arrow">→</span>')}</div>
    <div class="muted" style="margin-top:8px">狸花猫 → 大熊猫 → 恐龙 → 麒麟 → 应龙，每进一步都靠你和梓桐一起学习攒下的积分；不隐藏数值，随时看得到还差多少。</div>
  </div>
  <div class="card"><h2>🍖 喂食（用积分买）</h2>
    <div class="shop-row">${FOODS.map(f=>'<button class="shop-item" onclick="buyFood(\''+f.id+'\')">'+f.emoji+' '+f.name+'<br>⭐'+f.price+'（+'+f.sat+'饱食）</button>').join('')}</div>
  </div>
  <div class="card"><h2>👗 装扮小屋（买过就能穿脱，所有宠物共享）</h2>
    <div class="shop-row">${CLOTHES.map(c=>{
      const owned=S.pet.clothes.indexOf(c.id)>=0;
      const on=S.pet.wearing[c.id];
      return '<button class="shop-item '+(owned?'owned':'')+'" onclick="toggleCloth(\''+c.id+'\')">'+c.emoji+' '+c.name+'<br>'+(owned?(on?'点击脱下':'点击穿上'):'⭐'+c.price+' 购买')+'</button>';
    }).join('')}</div>
  </div>`;
};
function buyFood(id){
  const f=FOODS.find(x=>x.id===id);
  if(S.points<f.price){ toast('积分不够啦，去学习或玩游戏赚积分吧！'); return; }
  S.points-=f.price; S.pet.sat=Math.min(100,S.pet.sat+f.sat);
  logT('给'+activePet().name+'买了'+f.name);
  save(); toast(f.emoji+' '+activePet().name+'吃得津津有味！'); render();
}
function toggleCloth(id){
  const c=CLOTHES.find(x=>x.id===id);
  if(S.pet.clothes.indexOf(id)<0){
    if(S.points<c.price){ toast('积分不够，继续加油学习！'); return; }
    S.points-=c.price; S.pet.clothes.push(id); S.pet.wearing[id]=true;
    logT('买了新装扮：'+c.name);
    toast(c.emoji+' 买到了 '+c.name+'，已穿上！');
  }else{
    S.pet.wearing[id]=!S.pet.wearing[id];
    toast(S.pet.wearing[id]?'穿上啦～':'脱下来了');
  }
  save(); render();
}

// ---------------- 我的成长 ----------------
views.weekly=function(){
  const back='<button class="back" onclick="nav(\'me\')">← 返回我的成长</button>';
  if(!window.Weekly) return back+'<div class="card">周报模块未加载，请刷新页面重试。</div>';
  return back+'<div class="weekly-report">'+Weekly.view(S)+'</div>';
};
views.me=function(){
  const all=WORDS.map(w=>({w:w,m:mastery(w.id)}));
  const learned=all.filter(x=>x.m>0);
  const weak=learned.filter(x=>x.m<50).sort((a,b)=>a.m-b.m).slice(0,6);
  const strong=learned.filter(x=>x.m>=70).length;
  const tl=S.timeline.slice(0,10);
  return `<div class="stat-grid">
    <div class="stat-box"><b>${S.points}</b><span>总积分</span></div>
    <div class="stat-box"><b>${learned.length}</b><span>学过单词</span></div>
    <div class="stat-box"><b>${strong}</b><span>牢牢掌握</span></div>
  </div>
  <div class="card"><h2>📅 学情周报</h2>
    <div class="muted">每周一自动按自然周汇总：掌握度雷达、薄弱点 Top5、错因分布、改进措施和下周计划，给妈妈看一目了然。</div>
    <button class="btn green" style="margin-top:8px" onclick="nav('weekly')">📊 打开本周周报</button>
  </div>
  <div class="card"><h2>📈 词根家族掌握情况</h2>
    ${ROOTS.map(r=>{
      const ws=WORDS.filter(w=>w.rootId===r.id);
      const pct=ws.length?Math.round(ws.reduce((s,w)=>s+mastery(w.id),0)/ws.length):0;
      return '<div class="bar-row"><span class="bar-label">'+r.emoji+' '+r.root.split(' / ')[0]+'（'+r.cn+'）</span><div class="bar-track"><div class="bar-fill '+(pct>=70?'good':(pct>0&&pct<40?'bad':''))+'" style="width:'+pct+'%"></div></div><span class="muted">'+pct+'%</span></div>';
    }).join('')}
  </div>
  <div class="card"><h2>🎯 薄弱点 & 强化训练</h2>
    ${weak.length?weak.map(x=>'<div class="weak-card"><span style="font-size:24px">'+x.w.emoji+'</span><div style="flex:1"><b>'+x.w.w+'</b>（'+x.w.senses[0].cn+'）<div class="muted">掌握度 '+x.m+'% —— 建议重新读一遍词根拆解</div></div><button class="btn small" onclick="openWord(\''+x.w.id+'\',\'me\')">去复习</button></div>').join('')
      :'<div class="muted">暂无薄弱点，继续保持！先去词根工坊学几个新单词吧～</div>'}
    <button class="btn green" style="margin-top:6px" onclick="nav('games')">🎮 开始针对性闯关训练</button>
    <div class="muted" style="margin-top:6px">💡 打怪兽和连连看会优先拿你学过的（尤其是错的多的）单词来出题，错越多练越多！</div>
  </div>
  <div class="card"><h2>🕘 学习轨迹</h2>
    <div class="timeline">${tl.length?tl.map(t=>'<div>・'+new Date(t.ts).toLocaleString('zh-CN')+' —— '+t.text+'</div>').join(''):'还没有记录，快去学习吧！'}</div>
  </div>
  <div class="card"><h2>⚙️ 小工具 · 数据备份</h2>
    <div class="backup-row">
      <button class="btn small blue" onclick="exportBackup()">⬇️ 导出 JSON 备份</button>
      <button class="btn small green" onclick="document.getElementById('backup-file').click()">⬆️ 导入备份</button>
      <input type="file" id="backup-file" accept=".json,application/json" style="display:none" onchange="importBackup(this)">
    </div>
    <div class="muted" style="margin-top:8px">💾 数据保存在本机（IndexedDB），断网也能完整学习。换设备时先导出备份，再到新设备导入即可恢复全部进度。</div>
    <div style="margin-top:10px"><button class="btn small ghost" onclick="resetAll()">🗑️ 清空全部学习记录（重新开始）</button></div>
  </div>
  <div class="card"><h2>ℹ️ 关于 · 资源署名</h2>
    <div class="about-list">
      <p>🌸 本工坊<b>无广告、无外链跳转、无社交、无内购、无账号</b>；除麦克风录音在本机处理外，不上传任何数据。学习进度只存在这台 iPad 的 IndexedDB 里。</p>
      <p>🎤 跟读是<b>近似评分，不作音素级纠音</b>；发音纠音由学而思负责。词源为教学整理，串不起来的义项已标注「整体记忆，不适用构词推导」，不编造记忆故事冒充词源。</p>
      <p>🐾 宠物照片来源与许可证（Wikimedia Commons，按 CC BY-SA 要求在此署名）：</p>
      <ul>
        <li>狸花猫 <code>cat.jpg</code> — CC0（Tabby cat with blue eyes-3336579.jpg）</li>
        <li>大熊猫 <code>panda.jpg</code> — Colegota，CC BY-SA 2.5 es</li>
        <li>恐龙 <code>dino.jpg</code> — Rjcastillo，CC BY-SA 4.0</li>
        <li>上古青龙 <code>dragon.jpg</code> — Wingsancora93，CC BY-SA 4.0</li>
      </ul>
      <p>图片仅用于儿童英语学习工坊的宠物形象展示。当前 3D 为程序化低多边形渲染；后续按已定方案改为<b>真实照片分层 2.5D</b>，不引入外部模型、不依赖境外资源。</p>
    </div>
  </div>`;
};
function resetAll(){
  if(confirm('确定要清空所有学习记录和积分吗？此操作不可恢复。')){
    const done=()=>{ S=defaultState(); save(); nav('home'); };
    if(window.HTWW) HTWW.clearAll().then(done, done); else { localStorage.removeItem(DB_KEY); done(); }
  }
}
function exportBackup(){
  if(!window.HTWW) return toast('数据层未就绪，请稍后再试');
  HTWW.flush()
    .then(()=>HTWW.exportJSON())
    .then((txt)=>{
      const blob=new Blob([txt],{type:'application/json;charset=utf-8'});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download='韩梓桐单词工坊_备份_'+todayStr()+'.json';
      document.body.appendChild(a); a.click();
      setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },1500);
      toast('✅ 备份已开始下载');
    })
    .catch(()=>toast('导出失败，请重试'));
}
function importBackup(input){
  const f=input.files&&input.files[0]; if(!f) return;
  const r=new FileReader();
  r.onload=()=>{
    HTWW.importJSON(String(r.result))
      .then(()=>{ toast('✅ 备份已恢复，进度全部回来啦！'); refreshChips(); nav('me'); render(); })
      .catch((e)=>toast('❌ '+(e.message||'导入失败')));
  };
  r.onerror=()=>toast('❌ 文件读取失败');
  r.readAsText(f,'utf-8');
  input.value='';
}

// ---------------- 启动 ----------------
// 绑定内存状态到数据层（供导入备份 / pet3d 读取）
if(window.HTWW){
  HTWW.bind(()=>S, (st)=>{ S=mergeState(st); refreshChips(); render(); });
  // 异步载入 IndexedDB 权威数据；首屏已用镜像同步渲染，不阻塞
  HTWW.load().then((st)=>{
    if(st){ S=mergeState(st); refreshChips(); render(); }
  }).catch(()=>{});
}
refreshChips();
render();
// 3D 引擎与大图在首屏之后空闲时再启动，不拖慢首屏
if(window.Pet3D && Pet3D.lazyBoot) Pet3D.lazyBoot();
// 每次打开提醒签到
if(!checkinDone() && streak()===0){ setTimeout(()=>toast('🌸 欢迎来到单词工坊！记得签到哦'),800); }
