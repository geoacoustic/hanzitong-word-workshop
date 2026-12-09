/* 学情周报模块 · 纯前端，数据本地
 * 依赖全局：WORDS, ROOTS, S（来自 app.js 的内存状态）
 * 提供：Weekly.build(state) 生成当前自然周的周报数据；Weekly.view() 渲染 HTML
 * ——按自然周（周一~周日）统计，含掌握度雷达、薄弱点Top5、可执行改进措施、下周计划、家长视图
 */
(function(){
  'use strict';

  function pad(n){ return String(n).padStart(2,'0'); }
  function dayStr(d){ return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()); }
  // 本周一 00:00
  function weekStart(now){
    const d=new Date(now||Date.now());
    const day=(d.getDay()+6)%7;            // 周一=0
    d.setHours(0,0,0,0); d.setDate(d.getDate()-day);
    return d;
  }
  function inWeek(ts, start){
    const t=new Date(ts);
    return t>=start && t<new Date(start.getTime()+7*86400000);
  }

  // 6 类错因关键词 → 分类
  const CAUSES=['拼写','音形对应','义项混淆','搭配','词形变化','词根认错'];
  function classifyCause(w, rec){
    // 依据词条特征与错误记录推断主因；无法判定归「义项混淆」
    if(rec && rec.w){
      if(w.formation==='本族语基础词' || w.formation==='自然拼读 / 整词记忆') return '音形对应';
      if(w.formsMeta && Object.keys(w.formsMeta).length) return '词形变化';
      if(w.phrases && w.phrases.length) return '搭配';
      if(w.confuse && w.confuse.length) return '义项混淆';
      if(w.rootId) return '词根认错';
    }
    return '义项混淆';
  }

  // 掌握度（与 app.js mastery 同口径）
  function mastery(rec){
    if(!rec) return 0;
    const t=(rec.c||0)+(rec.w||0); if(!t) return 0;
    return Math.min(100, Math.round((rec.c/t)*70 + Math.min(t,5)*6));
  }

  function build(state){
    const S=state||{};
    const start=weekStart();
    const words=(typeof WORDS!=='undefined')?WORDS:[];
    const roots=(typeof ROOTS!=='undefined')?ROOTS:[];
    const recs=S.records||{};
    const timeline=S.timeline||[];

    // 本周答题明细：从 timeline + records.last 估算
    const weekLogs=timeline.filter(t=>inWeek(t.ts,start));
    const practiced=Object.keys(recs).filter(id=>{
      const r=recs[id]; return r && r.last && inWeek(r.last,start);
    });

    // 掌握度雷达：按词根家族
    const radar=roots.slice(0,8).map(r=>{
      const ws=words.filter(w=>w.rootId===r.id);
      const avg=ws.length?Math.round(ws.reduce((s,w)=>s+mastery(recs[w.id]),0)/ws.length):0;
      return {label:r.root.split(' / ')[0].slice(0,6), value:avg};
    }).filter(x=>x.value>0);
    if(!radar.length) radar.push({label:'还没开始',value:0});

    // 薄弱点 Top5：学过且掌握度<60，按 掌握度升序 + 错误次数降序
    const weak=practiced.map(id=>{
      const w=words.find(x=>x.id===id); if(!w) return null;
      const r=recs[id]; const m=mastery(r);
      return {w:w, m:m, wrong:r.w||0, right:r.c||0, cause:classifyCause(w,r)};
    }).filter(x=>x&&x.m<60).sort((a,b)=>a.m-b.m || b.wrong-a.wrong).slice(0,5);

    // 错因分布（6 类）
    const causeCount={}; CAUSES.forEach(c=>causeCount[c]=0);
    practiced.forEach(id=>{
      const w=words.find(x=>x.id===id); const r=recs[id];
      if(w && (r.w||0)>0) causeCount[classifyCause(w,r)]++;
    });
    const causes=CAUSES.map(c=>({name:c, n:causeCount[c]}));

    // 本周学习量
    const daily=S.daily||{};
    let weekDays=0, weekActions=0;
    for(let i=0;i<7;i++){
      const d=new Date(start.getTime()+i*86400000);
      const k=dayStr(d);
      if((daily[k]||0)>0){ weekDays++; weekActions+=daily[k]; }
    }
    const accents=S.accents||{};        // 预留：{wordId:{gb:n,us:n}}
    const readScores=S.readScores||{};  // 预留：{wordId:[score,...]}
    const avgRead=(()=>{
      const vals=Object.values(readScores).flat().filter(v=>typeof v==='number');
      return vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):null;
    })();

    // 可执行改进措施（针对错因 Top1 + 薄弱点）
    const topCause=causes.slice().sort((a,b)=>b.n-a.n)[0];
    const measures=[];
    if(topCause && topCause.n>0){
      const m={
        '音形对应':'`-tion` 读 /ʃən/、`ph` 读 /f/ 这类拼读点不稳：每天 5 分钟 6 词拼读 + 3 组连线，连续 3 天。',
        '拼写':'拼写易错：把错词按音节拆开，边读边写 3 遍，再用「拼写填空」小游戏巩固 2 轮。',
        '词形变化':'词形变化不熟：复数 / 过去式 / 比较级做成对照卡，每天读一遍不规则表（good-better-best 等）。',
        '搭配':'短语搭配记不牢：只挑 3 个高频短语（如 turn on / give up），用小品词核心义讲一遍字面→引申，再各造 1 句。',
        '义项混淆':'义项混淆：把易混词做成对比卡（quite/quiet 等），一词一句，放进生活场景里记。',
        '词根认错':'词根认错：重看本周错得最多的词根页，把同根词连起来读一遍，记住「一个带动一串」。'
      }[topCause.name];
      if(m) measures.push(m);
    }
    if(weak.length) measures.push('薄弱点 '+weak.length+' 个：每个词先听标准音，再跟读 1 次，最后在「打怪兽」里练到连续答对 2 次。');
    if(!measures.length) measures.push('本周表现很稳！下周挑战 3 个新词根，每个词根挑 1 个生词做「拆→读→写」完整练习。');

    // 下周计划
    const unlearned=words.filter(w=>mastery(recs[w.id])===0);
    const plan={
      newWords:Math.min(6, unlearned.length),
      review:Math.min(10, practiced.length),
      focusRoot:(radar.length&&radar[0].label!=='还没开始')?radar[0].label:'词根工坊第 1 个词根'
    };

    return {
      weekLabel:dayStr(start)+' ~ '+dayStr(new Date(start.getTime()+6*86400000)),
      weekDays:weekDays, weekActions:weekActions,
      learnedTotal:Object.keys(recs).filter(id=>mastery(recs[id])>0).length,
      avgMastery:words.length?Math.round(words.reduce((s,w)=>s+mastery(recs[w.id]),0)/words.length):0,
      avgRead:avgRead,
      radar:radar, weak:weak, causes:causes, topCause:topCause,
      measures:measures, plan:plan,
      weekLogs:weekLogs.slice(0,20)
    };
  }

  // 雷达 SVG
  function radarSVG(radar){
    const n=radar.length, cx=110, cy=105, R=78;
    if(n<3) return '<div class="muted">学满 3 个词根家族后显示雷达图；现在先去词根工坊积累吧～</div>';
    const pt=(i,r)=>{
      const a=-Math.PI/2 + i*2*Math.PI/n;
      return [cx+Math.cos(a)*r, cy+Math.sin(a)*r];
    };
    let g='';
    [0.33,0.66,1].forEach(f=>{
      const ps=radar.map((_,i)=>pt(i,R*f).map(v=>v.toFixed(1)).join(',')).join(' ');
      g+='<polygon points="'+ps+'" fill="none" stroke="#eee" stroke-width="1"/>';
    });
    radar.forEach((_,i)=>{ const [x,y]=pt(i,R); g+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="#f0f0f0"/>'; });
    const data=radar.map((d,i)=>pt(i,R*d.value/100).map(v=>v.toFixed(1)).join(',')).join(' ');
    g+='<polygon points="'+data+'" fill="rgba(255,143,171,.45)" stroke="#ff8fab" stroke-width="2"/>';
    radar.forEach((d,i)=>{ const [x,y]=pt(i,R*d.value/100); g+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3" fill="#ff6b8a"/>'; });
    radar.forEach((d,i)=>{ const [x,y]=pt(i,R+16); g+='<text x="'+x.toFixed(1)+'" y="'+(y+4).toFixed(1)+'" font-size="11" text-anchor="middle" fill="#888">'+d.label+'</text>'; });
    return '<svg viewBox="0 0 220 220" style="width:100%;max-width:240px">'+g+'</svg>';
  }

  function view(state){
    const r=build(state);
    const weakHTML=r.weak.length? r.weak.map(x=>
      '<div class="weak-card"><span style="font-size:24px">'+x.w.emoji+'</span><div style="flex:1"><b>'+x.w.w+'</b>（'+x.w.senses[0].cn+'）<div class="muted">掌握度 '+x.m+'% · 错 '+x.wrong+' 次 · 主因「'+x.cause+'」</div></div><button class="btn small" onclick="openWord(\''+x.w.id+'\',\'me\')">去复习</button></div>'
    ).join('') : '<div class="muted">这周没有明显薄弱点，继续加油！</div>';

    const causeHTML=r.causes.map(c=>{
      const mx=Math.max.apply(null,r.causes.map(x=>x.n))||1;
      return '<div class="bar-row"><span class="bar-label">'+c.name+'</span><div class="bar-track"><div class="bar-fill" style="width:'+Math.round(c.n/mx*100)+'%"></div></div><span class="muted">'+c.n+'</span></div>';
    }).join('');

    return '<div class="card"><h2>📅 本周学情周报</h2><div class="muted">'+r.weekLabel+' · 按自然周（周一~周日）自动统计，数据只存在本机</div>'
      +'<div class="stat-grid" style="margin-top:8px">'
      +'<div class="stat-box"><b>'+r.weekDays+'</b><span>本周学习天数</span></div>'
      +'<div class="stat-box"><b>'+r.weekActions+'</b><span>本周练习次数</span></div>'
      +'<div class="stat-box"><b>'+r.avgMastery+'%</b><span>整体掌握度</span></div>'
      +'</div>'
      +(r.avgRead!==null?'<div class="rec-tip" style="margin-top:6px">🎤 本周跟读平均分：'+r.avgRead+'（近似评分，非音素级测评）</div>':'')
      +'</div>'
      +'<div class="card"><h2>🕸️ 词根家族掌握雷达</h2><div style="display:flex;justify-content:center">'+radarSVG(r.radar)+'</div></div>'
      +'<div class="card"><h2>🎯 薄弱点 Top 5</h2>'+weakHTML+'</div>'
      +'<div class="card"><h2>🔍 错因分布（6 类）</h2>'+causeHTML+'<div class="muted" style="margin-top:6px">最多错在：<b>'+(r.topCause?r.topCause.name:'暂无')+'</b></div></div>'
      +'<div class="card"><h2>✅ 这周怎么改进（照着做就行）</h2><ol style="padding-left:20px;line-height:1.9">'+r.measures.map(m=>'<li>'+m+'</li>').join('')+'</ol></div>'
      +'<div class="card"><h2>📆 下周计划</h2><div class="rec-tip">学 '+r.plan.newWords+' 个新词 · 复习 '+r.plan.review+' 个旧词 · 重点词根「'+r.plan.focusRoot+'」</div></div>'
      +'<div class="card"><h2>👨‍👩‍👧 家长视图</h2><div class="muted">坚持 '+r.weekDays+' 天 · 累计学过 '+r.learnedTotal+' 词 · 本周练习 '+r.weekActions+' 次。建议陪练环节：<b>'+(r.topCause?r.topCause.name:'自由阅读')+'</b>。数据本地保存，可在「我的成长」导出备份给妈妈看。</div></div>';
  }

  window.Weekly={ build:build, view:view, weekStart:weekStart, radarSVG:radarSVG };
})();
