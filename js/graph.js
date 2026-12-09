/* 力导向知识图谱模块 · 纯前端 SVG，无外部库
 * 依赖全局：WORDS, ROOTS, PREFIXES, SUFFIXES, PHONICS, PARTICLES, GRAPH_PREFIX_LINKS, S
 * 提供：Graph.mount(el) 在元素内挂载可缩放/可拖动/可按教材单元过滤的力导向图
 */
(function(){
  'use strict';
  const NS='http://www.w3.org/2000/svg';
  let nodes=[], edges=[], W=900, H=620;
  let scale=1, tx=0, ty=0;
  let drag=null, pan=null, raf=null, alpha=1;
  let filterUnit='全部单元';

  function el(tag,attrs){
    const e=document.createElementNS(NS,tag);
    for(const k in attrs) e.setAttribute(k,attrs[k]);
    return e;
  }
  function mastered(id){
    const r=(S&&S.records&&S.records[id]); if(!r) return 0;
    const t=(r.c||0)+(r.w||0); if(!t) return 0;
    return Math.round((r.c/t)*70+Math.min(t,5)*6);
  }
  function inUnit(w){
    if(filterUnit==='全部单元') return true;
    return (w.src||[]).some(s=>s.indexOf(filterUnit)>=0);
  }

  // 构建节点与边
  function build(){
    nodes=[]; edges=[];
    const ws=WORDS.filter(inUnit);
    const usedRoots=new Set(ws.map(w=>w.rootId).filter(Boolean));
    // 词根节点
    ROOTS.filter(r=>usedRoots.has(r.id)||filterUnit==='全部单元').forEach(r=>{
      nodes.push({id:'r:'+r.id, t:r.root.split(' / ')[0], cls:'root', r:26, ref:"openRoot('"+r.id+"')",
                  x:W/2+(Math.random()-.5)*120, y:H/2+(Math.random()-.5)*120, fx:null});
    });
    // 单词节点 + 构词/词族边
    ws.forEach(w=>{
      const id='w:'+w.id;
      nodes.push({id:id,t:w.w,cls:(mastered(w.id)>50?'word done':'word'),r:12,ref:"openWord('"+w.id+"','graph')",
                  x:W/2+(Math.random()-.5)*360, y:H/2+(Math.random()-.5)*300});
      if(w.rootId) edges.push({a:'r:'+w.rootId,b:id,kind:'family'});
      // 前缀节点 + 构词边
      const pre=GRAPH_PREFIX_LINKS[w.id];
      if(pre){
        const pid='p:'+pre;
        if(!nodes.find(n=>n.id===pid)) nodes.push({id:pid,t:pre,r:14,cls:'pre',ref:"showAffix('pre','"+pre+"')",
          x:W/2+(Math.random()-.5)*200,y:H/2+(Math.random()-.5)*200});
        edges.push({a:pid,b:id,kind:'build'});
      }
      // 后缀节点
      if(w.suffix){
        const sf=w.suffix.split('（')[0].replace(/[- ]/g,'');
        const sid='s:'+sf;
        if(sf && !nodes.find(n=>n.id===sid)) nodes.push({id:sid,t:sf,r:12,cls:'suf',ref:"showAffix('suf','"+sid.slice(2)+"')",
          x:W/2+(Math.random()-.5)*200,y:H/2+(Math.random()-.5)*200});
        if(sf) edges.push({a:'s:'+sf,b:id,kind:'build'});
      }
      // 易混词边
      (w.confuse||[]).forEach(c=>{
        const other=WORDS.find(x=>x.w===c);
        if(other&&ws.some(x=>x.id===other.id)) edges.push({a:id,b:'w:'+other.id,kind:'confuse'});
      });
      // 教材课次节点
      (w.src||[]).forEach(s=>{
        const tid='t:'+s;
        if(!nodes.find(n=>n.id===tid)) nodes.push({id:tid,t:s.replace(/新概念|课本|PEP|三年级起点/g,'').slice(0,8)||s,r:13,cls:'text',ref:"nav('levels')",
          x:W/2+(Math.random()-.5)*300,y:H/2+(Math.random()-.5)*260});
        edges.push({a:tid,b:id,kind:'text'});
      });
    });
    // 短语节点（小品词核心义）+ 拼读规则节点
    if(filterUnit==='全部单元'){
      PARTICLES.forEach(p=>{
        nodes.push({id:'ph:'+p.id,t:p.w,r:15,cls:'particle',ref:"nav('particles')",
          x:W/2+(Math.random()-.5)*200,y:H/2+(Math.random()-.5)*200});
      });
      PHONICS.slice(0,6).forEach(p=>{
        const pid='f:'+(p.id||p.rule);
        nodes.push({id:pid,t:(p.rule||'').slice(0,6),r:13,cls:'phon',ref:"nav('phonics')",
          x:W/2+(Math.random()-.5)*200,y:H/2+(Math.random()-.5)*200});
      });
    }
    // 去重边
    const seen=new Set();
    edges=edges.filter(e=>{
      if(e.a===e.b) return false;
      const k=[e.a,e.b].sort().join('|')+e.kind;
      if(seen.has(k)) return false; seen.add(k); return true;
    });
    // 邻接表
    nodes.forEach(n=>n.deg=0);
    edges.forEach(e=>{ const a=nodes.find(n=>n.id===e.a),b=nodes.find(n=>n.id===e.b); if(a&&b){a.deg++;b.deg++;} });
  }

  function tick(){
    // 斥力
    for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
      const a=nodes[i],b=nodes[j];
      let dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy; if(d2<1){dx=Math.random();dy=Math.random();d2=1;}
      const d=Math.sqrt(d2), rep=2600/d2;
      const fx=dx/d*rep, fy=dy/d*rep;
      a.x-=fx; a.y-=fy; b.x+=fx; b.y+=fy;
    }
    // 弹簧引力
    edges.forEach(e=>{
      const a=nodes.find(n=>n.id===e.a),b=nodes.find(n=>n.id===e.b); if(!a||!b)return;
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.max(1,Math.sqrt(dx*dx+dy*dy));
      const target=e.kind==='family'?95:(e.kind==='confuse'?160:120);
      const k=(d-target)*0.012;
      const fx=dx/d*k, fy=dy/d*k;
      a.x+=fx;a.y+=fy;b.x-=fx;b.y-=fy;
    });
    // 向心力
    nodes.forEach(n=>{ n.x+=(W/2-n.x)*0.006; n.y+=(H/2-n.y)*0.006; });
    // 边界
    nodes.forEach(n=>{ n.r=n.r||12; n.x=Math.max(n.r,Math.min(W-n.r,n.x)); n.y=Math.max(n.r,Math.min(H-n.r,n.y)); });
    alpha*=0.985;
  }

  function render(svg){
    // 清空
    while(svg.firstChild) svg.removeChild(svg.firstChild);
    const g=el('g',{transform:'translate('+tx+','+ty+') scale('+scale+')'});
    // 边
    edges.forEach(e=>{
      const a=nodes.find(n=>n.id===e.a),b=nodes.find(n=>n.id===e.b); if(!a||!b)return;
      const colors={family:'#ffc9d6',build:'#bcd7ff',confuse:'#ffd08a',text:'#cfe9c9'};
      g.appendChild(el('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:colors[e.kind]||'#ddd','stroke-width':e.kind==='family'?2:1.2,'stroke-dasharray':e.kind==='confuse'?'5 3':'none'}));
    });
    // 节点
    nodes.forEach(n=>{
      const grp=el('g',{class:'gnode gnode-'+n.cls,style:'cursor:pointer'});
      const colors={root:'#ff8fab',word:'#fff',done:'#ffd76e',pre:'#7aa7ff',suf:'#8fd6a0',particle:'#b39bff',phon:'#ffb08a',text:'#66c2a5'};
      grp.appendChild(el('circle',{cx:n.x,cy:n.y,r:n.r,fill:colors[n.cls]||'#fff',stroke:'#ff8fab','stroke-width':n.cls==='root'?2:1}));
      const t=el('text',{x:n.x,y:n.y+4,'text-anchor':'middle','font-size':n.cls==='root'?13:11,fill:n.cls==='root'||n.cls==='word'||n.cls==='done'?'#fff':'#444'});
      t.textContent=n.t; grp.appendChild(t);
      grp.addEventListener('click',()=>{ try{ eval(n.ref); }catch(e){} });
      grp.addEventListener('pointerdown',e=>{ e.stopPropagation(); drag={n:n,sx:e.clientX,sy:e.clientY}; });
      g.appendChild(grp);
    });
    svg.appendChild(g);
  }

  function loop(svg){
    tick(); render(svg);
    if(alpha>0.02) raf=requestAnimationFrame(()=>loop(svg));
  }

  function mount(container, units){
    filterUnit=units||'全部单元';
    build();
    const svg=el('svg',{viewBox:'0 0 '+W+' '+H,style:'width:100%;height:min(70vh,620px);display:block;touch-action:none;background:#fffdf9;border-radius:14px'});
    container.innerHTML=''; container.appendChild(svg);
    scale=1;tx=0;ty=0;alpha=1;
    // 缩放（滚轮 + 双指）
    svg.addEventListener('wheel',e=>{
      e.preventDefault();
      const f=e.deltaY>0?0.92:1.08; scale=Math.max(.4,Math.min(3,scale*f)); render(svg);
    },{passive:false});
    // 拖动节点 / 平移画布
    svg.addEventListener('pointerdown',e=>{ pan={sx:e.clientX,sy:e.clientY,tx:tx,ty:ty}; svg.setPointerCapture(e.pointerId); });
    svg.addEventListener('pointermove',e=>{
      if(drag){ drag.n.x+=(e.clientX-drag.sx)/scale; drag.n.y+=(e.clientY-drag.sy)/scale; drag.sx=e.clientX;drag.sy=e.clientY;render(svg); }
      else if(pan){ tx=pan.tx+(e.clientX-pan.sx); ty=pan.ty+(e.clientY-pan.sy); render(svg); }
    });
    svg.addEventListener('pointerup',()=>{drag=null;pan=null;});
    svg.addEventListener('pointercancel',()=>{drag=null;pan=null;});
    loop(svg);
    return svg;
  }

  window.Graph={ mount:mount, build:build };
})();
