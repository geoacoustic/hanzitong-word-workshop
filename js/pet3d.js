/* ============================================================
   3D 悬浮宠物 · 纯前端软件 3D 渲染（无外部库，离线可用）
   - 低多边形立体宠物：身体/头/耳朵/眼睛/尾巴/四肢
   - 待机呼吸、眨眼、摇尾；拖拽旋转；轻点跳跃并说话
   - 全站悬浮气泡 + 宠物小屋里的 3D 大舞台
   ============================================================ */
(function(){
  'use strict';

  const TAU=Math.PI*2, CAM=5;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

  // ---------- 基础几何 ----------
  function mesh(){ return {v:[],f:[]}; }
  function addPart(target, part, tx,ty,tz, ry,rx, opt){
    opt=opt||{};
    const base=target.v.length;
    const cy=Math.cos(ry||0), sy=Math.sin(ry||0), cx=Math.cos(rx||0), sx=Math.sin(rx||0);
    part.v.forEach(p=>{
      let x=p[0], y=p[1], z=p[2];
      if(rx){ const y1=y*cx-z*sx, z1=y*sx+z*cx; y=y1; z=z1; }
      if(ry){ const x1=x*cy+z*sy, z1=-x*sy+z*cy; x=x1; z=z1; }
      target.v.push([x+(tx||0), y+(ty||0), z+(tz||0)]);
    });
    part.f.forEach(f=>target.f.push({i:f.i.map(k=>base+k), c:f.c, blink:!!f.blink}));
  }
  function sphere(rx,ry,rz,color,nu,nv){
    nu=nu||12; nv=nv||8; const m=mesh();
    for(let j=0;j<=nv;j++){
      const th=j*Math.PI/nv, y=Math.cos(th), rr=Math.sin(th);
      for(let i=0;i<=nu;i++){
        const ph=i*TAU/nu; m.v.push([rr*Math.cos(ph)*rx, y*ry, rr*Math.sin(ph)*rz]);
      }
    }
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
      const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;
      m.f.push({i:[a,b,d,c],c:color});
    }
    return m;
  }
  function cone(r,h,color,nu){
    nu=nu||10; const m=mesh(); m.v.push([0,h,0]);
    for(let i=0;i<nu;i++){ const ph=i*TAU/nu; m.v.push([Math.cos(ph)*r,0,Math.sin(ph)*r]); }
    for(let i=0;i<nu;i++) m.f.push({i:[0,1+i,1+(i+1)%nu],c:color});
    return m;
  }
  function hex(h){ h=h.replace('#',''); return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]; }
  function shade(c,k){ return 'rgb('+c.map(x=>clamp(Math.round(x*k),0,255)).join(',')+')'; }
  // PBR 风格：高光 + 边缘光，让程序化模型更有质感（不引外部贴图，完全离线）
  function pbrShade(c, ndl, ndv, spec){
    const diff=0.55+0.55*Math.max(0,ndl);            // 漫反射
    const rim=Math.pow(1-Math.max(0,ndv),3)*0.35;     // 边缘光，勾出毛发轮廓
    const specular=Math.pow(Math.max(0,ndl),16)*spec; // 镜面高光，模拟毛发光泽
    return 'rgb('+c.map(x=>clamp(Math.round(x*(diff+rim)+specular*255),0,255)).join(',')+')';
  }
  // 情绪：从饱食度推断（饿了没精神、饱了活蹦乱跳）
  function moodOf(){
    try{ const S=stateNow(); const sat=(S&&S.pet&&typeof S.pet.sat==='number')?S.pet.sat:70;
      return sat<40?'hungry':(sat>=80?'happy':'calm'); }catch(e){ return 'calm'; }
  }

  // ---------- 宠物造型 ----------
  const PALETTES={
    cat:  {body:'#f2a65a',belly:'#fff1dc',head:'#f7b56e',ear:'#e58f3f',inner:'#ff9db4',eye:'#2b2b2b',nose:'#e57373',cheek:'#ff9db4',tail:'#e58f3f',extra:'#d8873f'},
    panda:{body:'#f7f7f7',belly:'#ffffff',head:'#ffffff',ear:'#2f2f35',inner:'#55555c',eye:'#111118',nose:'#2f2f35',cheek:'#ffb3c1',tail:'#2f2f35',extra:'#2f2f35'},
    dino: {body:'#6fc79b',belly:'#d9f5e4',head:'#79d2a6',ear:'#3f9e73',inner:'#3f9e73',eye:'#1f3b32',nose:'#2c6b50',cheek:'#ff9db4',tail:'#4faf84',extra:'#3f9e73'},
    dragon:{body:'#4fb3b8',belly:'#dff7e8',head:'#58c1c4',ear:'#f6c344',inner:'#ffe08a',eye:'#1d3b47',nose:'#d98b3a',cheek:'#ff9db4',tail:'#3d9aa0',extra:'#f6c344'}
  };
  function buildPet(id){
    const P=PALETTES[id]||PALETTES.cat, m=mesh();
    const C={body:hex(P.body),belly:hex(P.belly),head:hex(P.head),ear:hex(P.ear),inner:hex(P.inner),eye:hex(P.eye),nose:hex(P.nose),cheek:hex(P.cheek),tail:hex(P.tail),extra:hex(P.extra)};
    // 身体、肚皮
    addPart(m,sphere(.78,.92,.72,C.body,12,8),0,0,0);
    addPart(m,sphere(.56,.7,.22,C.belly,12,8),0,-.06,.6);
    // 头、脸颊、口鼻
    addPart(m,sphere(.64,.6,.6,C.head,14,9),0,1.08,.06);
    addPart(m,sphere(.32,.24,.26,C.belly,10,7),0,.92,.6);
    addPart(m,sphere(.1,.08,.08,C.nose,8,6),0,1.0,.84);
    // 耳朵 / 角
    if(id==='panda'){
      addPart(m,sphere(.23,.23,.16,C.ear,10,7),-.44,1.54,-.02);
      addPart(m,sphere(.23,.23,.16,C.ear,10,7),.44,1.54,-.02);
    }else if(id==='dino'){
      for(let i=-1;i<=1;i++) addPart(m,cone(.16,.34,C.ear,8),i*.34,1.52,-.08);
      addPart(m,cone(.14,.26,C.extra,8),0,1.02,-.66,0,-0.5);
    }else{
      addPart(m,cone(.24,.46,C.ear,10),-.42,1.48,-.02,0,-.12);
      addPart(m,cone(.24,.46,C.ear,10),.42,1.48,-.02,0,.12);
      addPart(m,cone(.13,.3,C.inner,8),-.42,1.5,.12,0,-.12);
      addPart(m,cone(.13,.3,C.inner,8),.42,1.5,.12,0,.12);
      if(id==='dragon'){
        addPart(m,cone(.12,.42,C.extra,8),-.3,1.66,-.14,0,-.35);
        addPart(m,cone(.12,.42,C.extra,8),.3,1.66,-.14,0,.35);
      }
    }
    // 眼睛（带 blink 标记）+ 高光
    const eyePts=[[-.27,1.15,.56],[.27,1.15,.56]];
    eyePts.forEach((p,i)=>{
      if(id==='panda') addPart(m,sphere(.24,.24,.08,hex('#2f2f35'),10,7),p[0],p[1],p[2]-.02);
      const e=sphere(.13,.13,.09,C.eye,10,7); e.f.forEach(f=>f.blink=true);
      addPart(m,e,p[0],p[1],p[2]);
      addPart(m,sphere(.045,.045,.03,hex('#ffffff'),6,5),p[0]-.035,p[1]+.045,p[2]+.08);
    });
    // 腮红
    addPart(m,sphere(.13,.1,.05,C.cheek,8,6),-.46,.98,.52);
    addPart(m,sphere(.13,.1,.05,C.cheek,8,6),.46,.98,.52);
    // 四肢
    addPart(m,sphere(.22,.13,.3,C.body,10,7),-.38,-.88,.3);
    addPart(m,sphere(.22,.13,.3,C.body,10,7),.38,-.88,.3);
    addPart(m,sphere(.16,.3,.16,C.body,10,7),-.72,-.12,.18,0,.3);
    addPart(m,sphere(.16,.3,.16,C.body,10,7),.72,-.12,.18,0,-.3);
    // 尾巴
    if(id==='dino'){
      addPart(m,cone(.26,.95,C.tail,10),0,-.28,-.78,0,1.35);
    }else{
      addPart(m,sphere(.2,.2,.34,C.tail,10,7),0,-.18,-.78);
      addPart(m,sphere(.16,.16,.3,C.tail,10,7),.12,.08,-1.12);
      addPart(m,sphere(.12,.12,.26,C.extra,10,7),.28,.34,-1.38);
    }
    // 龙的小翅膀
    if(id==='dragon'){
      addPart(m,cone(.3,.52,C.extra,6),-.68,.5,-.3,0,1.2);
      addPart(m,cone(.3,.52,C.extra,6),.68,.5,-.3,0,-1.2);
    }
    return m;
  }

  // ---------- 渲染器 ----------
  class Renderer{
    constructor(canvas,petId){
      this.c=canvas; this.ctx=canvas.getContext('2d'); this.mesh=buildPet(petId);
      this.yaw=0; this.pitch=-.06; this.t=0; this.jump=0; this.blink=0;
      this.dragging=false; this.w=canvas.width; this.h=canvas.height;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=this.w*dpr; canvas.height=this.h*dpr;
      this.ctx.scale(dpr,dpr);
      this.dpr=dpr;
    }
    resize(w,h){
      if(this.w===w&&this.h===h) return;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      this.w=w;this.h=h;this.c.width=w*dpr;this.c.height=h*dpr;
      this.ctx.setTransform(1,0,0,1,0,0);this.ctx.scale(dpr,dpr);
    }
    step(dt){
      this.t+=dt;
      const mood=moodOf();
      const energy=mood==='hungry'?.5:(mood==='happy'?1.4:1);
      if(!this.dragging) this.yaw+=dt*.45*energy;
      if(this.jump>0) this.jump=Math.max(0,this.jump-dt*1.7);
      // 眨眼：开心时更频繁，饿了慢吞吞
      if(this.blink>0) this.blink=Math.max(0,this.blink-dt);
      else if(Math.random()<dt*.35*energy) this.blink=.13;
      // 摸头呼噜：happy 时气泡说悄悄话
      if(mood==='happy' && Math.random()<dt*.08 && window.Pet3D&&Pet3D.say) Pet3D.say(['呼噜呼噜～','好舒服呀～','最喜欢你了！'][Math.floor(Math.random()*3)]);
      this.draw();
    }
    draw(){
      const ctx=this.ctx,w=this.w,h=this.h;
      ctx.clearRect(0,0,w,h);
      const mood=moodOf();                                 // 情绪影响动作与光泽
      const energy=mood==='hungry'?.45:(mood==='happy'?1.35:1);
      const focal=w*1.35, cx=w/2, cy=h*.56;
      // 柔和地面投影，让小宠"站"在舞台上而不是飘着
      ctx.save();
      ctx.beginPath(); ctx.ellipse(cx, h*.88, w*.24, h*.045, 0, 0, TAU);
      ctx.fillStyle='rgba(90,70,80,.12)'; ctx.fill(); ctx.restore();
      const bob=Math.sin(this.t*2.2*energy)*.05*energy + Math.sin((1-this.jump)*Math.PI)*(this.jump>0?.55:0);
      const cyaw=Math.cos(this.yaw), syaw=Math.sin(this.yaw);
      const cp=Math.cos(this.pitch), sp=Math.sin(this.pitch);
      const lid=this.blink>0;
      const faces=[];
      for(const f of this.mesh.f){
        const pts=[], zs=[];
        for(const idx of f.i){
          let p=this.mesh.v[idx].slice();
          if(lid&&f.blink) p[1]*=0.12;
          // 绕 X（点头）再绕 Y（转圈）
          let y=p[1]*cp-p[2]*sp, z=p[1]*sp+p[2]*cp;
          let x=p[0]*cyaw+z*syaw; z=-p[0]*syaw+z*cyaw;
          p=[x,y+bob,z];
          const depth=z+CAM, s=focal/depth;
          pts.push([cx+x*s, cy-y*s]); zs.push(depth);
        }
        // 法线（用于明暗）
        const a=this.mesh.v[f.i[0]],b=this.mesh.v[f.i[1]],c=this.mesh.v[f.i[2]];
        const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2];
        const vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
        let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
        const L=Math.hypot(nx,ny,nz)||1; nx/=L;ny/=L;nz/=L;
        // 把法线也转到世界坐标
        let wy=ny*cp-nz*sp,wz=ny*sp+nz*cp;
        let wx=nx*cyaw+wz*syaw; wz=-nx*syaw+wz*cyaw;
        // 主光 + 补光 + 视线方向，模拟摄影棚柔光
        const ndl=clamp(-.35*wx+.7*wy+.6*wz,-1,1);          // 主光
        const fill=clamp(.3*wx-.2*wy+.5*wz,-1,1);            // 补光
        const ndv=clamp(Math.abs(wz),0,1);                    // 与视线夹角（边缘光用）
        faces.push({pts,z:zs.reduce((s,v)=>s+v,0)/zs.length,
          c:pbrShade(f.c, Math.max(ndl,fill*.5), ndv, mood==='happy'?0.22:0.14)});
      }
      faces.sort((a,b)=>b.z-a.z);
      for(const f of faces){
        ctx.beginPath();ctx.moveTo(f.pts[0][0],f.pts[0][1]);
        for(let i=1;i<f.pts.length;i++)ctx.lineTo(f.pts[i][0],f.pts[i][1]);
        ctx.closePath();ctx.fillStyle=f.c;ctx.fill();
      }
    }
  }

  // ---------- 全局气泡 ----------
  const SAY=['你好呀！','一起学单词！','你真棒！','再读一遍～','加油加油！','摸摸我呀～'];
  let floatR=null, stageR=null, raf=0, last=0, bubblePetId=null, booted=false;
  // 统一从数据层读内存镜像（IndexedDB 为主，localStorage 为镜像），不再各自直读
  function stateNow(){
    if(window.HTWW) return HTWW.state() || {};
    try{ return JSON.parse(localStorage.getItem('htww_v1')||'{}'); }catch(e){ return {}; }
  }
  function activePet(){
    try{ const S=stateNow(); const id=(S.pet&&S.pet.active)||'cat';
      const list=(typeof PETS!=='undefined')?PETS:[]; return list.find(p=>p.id===id)||{id:'cat',name:'小狸花',emoji:'🐱'};
    }catch(e){ return {id:'cat',name:'小狸花',emoji:'🐱'}; }
  }
  function floatEnabled(){
    try{ const S=stateNow(); return S.pet?S.pet.float3d!==false:true; }catch(e){ return true; }
  }
  function say(text){
    const el=document.getElementById('pet3d-speech'); if(!el) return;
    el.textContent=text; el.classList.add('show');
    clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove('show'),1800);
    if('speechSynthesis' in window){ try{
      speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(text); u.lang='zh-CN'; u.rate=1.05; speechSynthesis.speak(u);
    }catch(e){} }
  }
  function tapReact(r){
    if(!r) return; r.jump=1;
    const mood=moodOf();
    if(mood==='hungry') say('咕噜咕噜…我饿了，喂我一点吧～');
    else if(mood==='happy') say(['呼噜呼噜～','好舒服呀～','最喜欢你了！'][Math.floor(Math.random()*3)]);
    else say(SAY[Math.floor(Math.random()*SAY.length)]);
  }
  function bindCanvas(canvas,getR){
    const down=e=>{ const r=getR(); if(!r)return; r.dragging=true; r._x=e.clientX; r._y=e.clientY; r._moved=0;
      canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId); };
    const move=e=>{ const r=getR(); if(!r||!r.dragging)return;
      const dx=e.clientX-r._x, dy=e.clientY-r._y; r._moved+=Math.abs(dx)+Math.abs(dy);
      r.yaw+=dx*.012; r.pitch=clamp(r.pitch+dy*.01,-.55,.55); r._x=e.clientX; r._y=e.clientY; };
    const up=e=>{ const r=getR(); if(!r)return; r.dragging=false;
      if(r._moved<8) tapReact(r); };
    canvas.addEventListener('pointerdown',down);
    canvas.addEventListener('pointermove',move);
    canvas.addEventListener('pointerup',up);
    canvas.addEventListener('pointercancel',()=>{const r=getR();if(r)r.dragging=false;});
  }
  function createBubble(){
    const p=activePet();
    const existing=document.getElementById('pet3d-bubble');
    if(existing && bubblePetId===p.id) return; // 同一宠物，保留气泡（含拖动位置与旋转角度）
    if(existing) existing.remove(); // 宠物已切换，重建气泡以换新造型
    bubblePetId=p.id;
    const div=document.createElement('div'); div.className='pet3d-bubble'; div.id='pet3d-bubble';
    div.innerHTML='<div class="pet3d-head"><span class="pet3d-grip" title="拖动位置">⠿</span><button class="pet3d-x" title="收起">×</button></div>'+
      '<canvas class="pet3d-canvas" width="112" height="112"></canvas>'+
      '<div class="pet3d-name">'+p.emoji+' '+p.name+'</div>'+
      '<div class="pet3d-speech" id="pet3d-speech"></div>';
    document.body.appendChild(div);
    const cv=div.querySelector('canvas');
    floatR=new Renderer(cv,p.id);
    bindCanvas(cv,()=>floatR);
    // 拖动位置
    const grip=div.querySelector('.pet3d-grip');
    grip.addEventListener('pointerdown',e=>{ grip.setPointerCapture(e.pointerId); grip._x=e.clientX;grip._y=e.clientY;grip._on=true; });
    grip.addEventListener('pointermove',e=>{ if(!grip._on)return;
      const rect=div.getBoundingClientRect();
      const right=clamp(window.innerWidth-rect.right+(e.clientX-grip._x),6,window.innerWidth-120);
      const bottom=clamp(window.innerHeight-rect.bottom+(grip._y-e.clientY),90,window.innerHeight-160);
      div.style.right=right+'px';div.style.bottom=bottom+'px';div.style.left='auto';div.style.top='auto';
      grip._x=e.clientX;grip._y=e.clientY; });
    grip.addEventListener('pointerup',()=>{grip._on=false;});
    div.querySelector('.pet3d-x').addEventListener('click',()=>{
      div.remove(); floatR=null;
      // 由 app.js 统一写状态（走 IndexedDB 数据层），避免各处直接写 localStorage
      if(window.onPet3DHide) window.onPet3DHide();
      else { try{ const S=stateNow(); S.pet=S.pet||{}; S.pet.float3d=false;
        if(window.HTWW) HTWW.save(S); }catch(e){} }
      if(typeof toast==='function') toast('已收起 3D 小宠，可在宠物小屋重新打开');
    });
  }
  function mountStage(){
    const cv=document.getElementById('pet3d-stage'); if(!cv) return;
    if(stageR&&stageR.c===cv) return;
    const p=activePet();
    stageR=new Renderer(cv,p.id); stageR.pitch=-.04;
    bindCanvas(cv,()=>stageR);
  }
  function loop(ts){
    const dt=Math.min(.05,(ts-last)/1000||.016); last=ts;
    if(floatR) floatR.step(dt);
    if(stageR){ if(!document.body.contains(stageR.c)) stageR=null; else stageR.step(dt); }
    raf=requestAnimationFrame(loop);
  }
  function sync(){
    // 首屏（尚未 boot）：除用户主动进入宠物页外，一律不构建 3D，等空闲再启动
    if(!booted){
      if(document.getElementById('pet3d-stage')) boot();
      return;
    }
    if(floatEnabled()) createBubble();
    else { const b=document.getElementById('pet3d-bubble'); if(b){b.remove();floatR=null;} }
    mountStage();
  }
  // 3D 引擎懒启动：首屏内容渲染完、浏览器空闲后再起 rAF 循环
  function boot(){
    if(booted) return; booted=true;
    sync();
    if(!raf) raf=requestAnimationFrame(loop);
  }
  function lazyBoot(){
    if('requestIdleCallback' in window) requestIdleCallback(()=>boot(),{timeout:1800});
    else setTimeout(boot,350);
  }
  window.Pet3D={
    sync, boot, lazyBoot, say,
    spin(){ if(stageR){ stageR.yaw+=Math.PI*2; stageR.jump=1; } },
    pat(){ tapReact(stageR); },
    mood: moodOf,
    toggle(){ if(window.toggle3D) window.toggle3D(); else sync(); }
  };
  // 兜底：即使页面没主动调用 lazyBoot，load 后也会在空闲时启动
  window.addEventListener('load',()=>{ lazyBoot(); });
  window.addEventListener('resize',()=>{ if(floatR)floatR.resize(112,112); if(stageR)stageR.resize(260,260); });
})();
