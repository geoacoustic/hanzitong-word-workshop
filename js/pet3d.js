/* ============================================================
   3D 宠物 · three.js WebGL 写实渲染（v8）
   - PBR 材质 + 摄影棚三点布光 + 平滑高细分几何 + 地面软阴影
   - 程序化毛发/虹膜纹理（canvas 生成，不加载任何外部图片/模型）
   - 保留 canvas 2D 软件渲染作为 WebGL 不可用时的降级方案
   - API 不变：sync/boot/lazyBoot/say/spin/pat/mood/toggle
   ============================================================ */
(function(){
  'use strict';

  const TAU=Math.PI*2;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const HAS_THREE=(typeof THREE!=='undefined' && !!THREE.WebGLRenderer);

  // ---------- 状态读取（统一走数据层） ----------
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
  // 情绪：从饱食度推断（饿了没精神、饱了活蹦乱跳）
  function moodOf(){
    try{ const S=stateNow(); const sat=(S&&S.pet&&typeof S.pet.sat==='number')?S.pet.sat:70;
      return sat<40?'hungry':(sat>=80?'happy':'calm'); }catch(e){ return 'calm'; }
  }
  function energyOf(){ const m=moodOf(); return m==='hungry'?.5:(m==='happy'?1.35:1); }

  /* ============================================================
     第一部分：three.js WebGL 写实渲染器（主）
     ============================================================ */
  // 调色板：覆盖全部 5 只宠物（含麒麟 unicorn，修复旧版缺失）
  const PALETTES={
    cat:     {body:'#e8954b',belly:'#f6d3a6',head:'#f2a65f',ear:'#d98236',inner:'#f6a3b6',eye:'#2b2b2b',nose:'#e57373',cheek:'#ff9db4',tail:'#d98236',extra:'#b96d2e',iris:'#7bbf5a'},
    panda:   {body:'#f0f0f4',belly:'#fbfbfd',head:'#ffffff',ear:'#303038',inner:'#5a5a63',eye:'#121218',nose:'#2f2f35',cheek:'#ffb3c1',tail:'#303038',extra:'#2f2f35',iris:'#3a2b22'},
    dino:    {body:'#62c295',belly:'#a9e6c8',head:'#6fcda2',ear:'#3f9e73',inner:'#3f9e73',eye:'#1f3b32',nose:'#2c6b50',cheek:'#ff9db4',tail:'#4faf84',extra:'#3f9e73',iris:'#e0a52c'},
    unicorn: {body:'#f3dff6',belly:'#e8cbed',head:'#f7e6fa',ear:'#d8a6e8',inner:'#f3a9cf',eye:'#3a2b4a',nose:'#d98bb3',cheek:'#ffb3c1',tail:'#c48ce0',extra:'#f6c344',iris:'#8e63c9'},
    dragon:  {body:'#43aeb5',belly:'#a7dcd2',head:'#52bfc4',ear:'#f6c344',inner:'#ffe08a',eye:'#1d3b47',nose:'#d98b3a',cheek:'#ff9db4',tail:'#3d9aa0',extra:'#f6c344',iris:'#e8b13a'}
  };
  const KINDS={panda:'panda',dino:'dino',unicorn:'unicorn',dragon:'dragon'};

  // 程序化环境贴图：渐变天空 + 摄影棚柔光箱，给 PBR 提供反射环境
  function makeEnvTexture(TH){
    const c=document.createElement('canvas'); c.width=512; c.height=256;
    const x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,0,256);
    g.addColorStop(0,'#ffffff'); g.addColorStop(.42,'#eef2f7');
    g.addColorStop(.52,'#c9c2bd'); g.addColorStop(1,'#6f625c');
    x.fillStyle=g; x.fillRect(0,0,512,256);
    [[96,54,66],[360,46,58],[248,36,40]].forEach(function(s){
      const r=x.createRadialGradient(s[0],s[1],0,s[0],s[1],s[2]);
      r.addColorStop(0,'rgba(255,255,255,.95)'); r.addColorStop(1,'rgba(255,255,255,0)');
      x.fillStyle=r; x.fillRect(s[0]-s[2],s[1]-s[2],s[2]*2,s[2]*2);
    });
    const t=new TH.CanvasTexture(c);
    t.mapping=TH.EquirectangularReflectionMapping;
    return t;
  }
  // 程序化毛发凹凸贴图：细密斜纹，让皮毛在光下有细微起伏
  function makeFurBump(TH){
    const c=document.createElement('canvas'); c.width=c.height=128;
    const x=c.getContext('2d');
    x.fillStyle='#808080'; x.fillRect(0,0,128,128);
    for(let i=0;i<420;i++){
      const px=Math.random()*128, py=Math.random()*128, len=6+Math.random()*13;
      x.strokeStyle=Math.random()>.5?'rgba(255,255,255,.45)':'rgba(0,0,0,.35)';
      x.lineWidth=.6; x.beginPath(); x.moveTo(px,py); x.lineTo(px+len*.32,py+len); x.stroke();
    }
    const t=new TH.CanvasTexture(c);
    t.wrapS=t.wrapT=TH.RepeatWrapping; t.repeat.set(2,2);
    return t;
  }
  // 程序化虹膜纹理：瞳孔 + 放射状虹膜纤维（写实的眼睛是关键）
  function makeIrisTexture(TH,hexColor){
    const c=document.createElement('canvas'); c.width=c.height=128;
    const x=c.getContext('2d');
    const g=x.createRadialGradient(64,64,6,64,64,64);
    g.addColorStop(0,'#0a0a0c'); g.addColorStop(.26,'#0a0a0c');
    g.addColorStop(.30,hexColor); g.addColorStop(.72,hexColor);
    g.addColorStop(1,'#241a12');
    x.fillStyle=g; x.fillRect(0,0,128,128);
    x.globalAlpha=.32;
    for(let i=0;i<72;i++){
      const a=Math.random()*TAU, r0=22+Math.random()*8, r1=52+Math.random()*10;
      x.strokeStyle=Math.random()>.5?'#ffffff':'#000000'; x.lineWidth=.8;
      x.beginPath(); x.moveTo(64+Math.cos(a)*r0,64+Math.sin(a)*r0);
      x.lineTo(64+Math.cos(a)*r1,64+Math.sin(a)*r1); x.stroke();
    }
    return new TH.CanvasTexture(c);
  }

  function buildPet3D(TH,id,envTex){
    const P=PALETTES[id]||PALETTES.cat, kind=KINDS[id]||'cat';
    const furBump=makeFurBump(TH);
    const group=new TH.Group();
    function mat(color,opt){
      opt=opt||{};
      const col=new TH.Color(color);
      return new TH.MeshPhysicalMaterial({
        color:col, roughness:opt.rough!==undefined?opt.rough:.82, metalness:opt.metal||0,
        // r128 的 sheen 是 Color 类型（柔光颜色+强度），用浅色混合模拟绒毛边缘光
        sheen:col.clone().lerp(new TH.Color(0xffffff),opt.sheen!==undefined?opt.sheen:.5),
        clearcoat:opt.clear||0, clearcoatRoughness:.25,
        bumpMap:opt.noBump?null:furBump, bumpScale:opt.noBump?0:.014,
        envMap:envTex, envMapIntensity:.3
      });
    }
    const sphere=new TH.SphereGeometry(1,40,28);
    const refs={group:group,body:null,eyes:[],tail:null,head:null,wings:[]};
    function add(parent,geo,material,pos,scale,rot){
      const m=new TH.Mesh(geo,material);
      if(pos)m.position.set(pos[0],pos[1],pos[2]);
      if(scale)m.scale.set(scale[0],scale[1],scale[2]);
      if(rot)m.rotation.set(rot[0],rot[1],rot[2]);
      m.castShadow=true; m.receiveShadow=true; parent.add(m); return m;
    }

    // 躯干 + 肚皮（浅色腹部，略内嵌以自然过渡）
    refs.body=add(group,sphere,mat(P.body),[0,0,0],[.78,.92,.72]);
    add(group,sphere,mat(P.belly,{rough:.9}),[0,-.08,.57],[.5,.64,.22]);

    // 头部（独立 group，可点头）
    const head=new TH.Group(); head.position.set(0,1.06,.06); group.add(head); refs.head=head;
    add(head,sphere,mat(P.head),[0,0,0],[.64,.6,.6]);
    add(head,sphere,mat(P.belly),[0,-.16,.55],[.32,.24,.26]);      // 口鼻
    const nose=add(head,sphere,mat(P.nose,{rough:.35,clear:.7,noBump:true}),[0,-.07,.8],[.1,.08,.08]);
    nose.castShadow=false;

    // 耳朵 / 角 / 背刺（按物种）
    if(kind==='panda'){
      add(head,sphere,mat(P.ear),[-.44,.5,-.02],[.24,.24,.16]);
      add(head,sphere,mat(P.ear),[.44,.5,-.02],[.24,.24,.16]);
    }else if(kind==='dino'){
      [-1,0,1].forEach(function(i){ add(head,new TH.ConeGeometry(.15,.32,20),mat(P.ear),[i*.32,.55,-.06]); });
      for(let k=0;k<4;k++) add(group,new TH.ConeGeometry(.13,.3,16),mat(P.extra),[0,.55-k*.34,-.6-k*.06],null,[0,0,0]);
    }else{
      const coneGeo=new TH.ConeGeometry(.25,.48,22);
      add(head,coneGeo,mat(P.ear),[-.42,.5,-.02],[1,1,.46],[0,0,-.12]);
      add(head,coneGeo,mat(P.ear),[.42,.5,-.02],[1,1,.46],[0,0,.12]);
      const innerGeo=new TH.ConeGeometry(.15,.3,20);
      add(head,innerGeo,mat(P.inner,{noBump:true}),[-.42,.47,.14],[1,1,.4],[0,0,-.12]);
      add(head,innerGeo,mat(P.inner,{noBump:true}),[.42,.47,.14],[1,1,.4],[0,0,.12]);
      if(kind==='unicorn'){
        add(head,new TH.ConeGeometry(.12,.5,20),mat(P.extra,{metal:.35,rough:.3}),[0,.72,.1],[1,1,1],[0,0,-.08]); // 独角
        // 彩色鬃毛
        ['#f6a1c4','#c48ce0','#8fb8f0'].forEach(function(col,i){
          add(head,sphere,mat(col,{sheen:.9}),[-.2+i*.2,.66,-.28],[.12,.3,.14],[0,0,-.35]);
        });
      }
      if(kind==='dragon'){
        add(head,new TH.ConeGeometry(.11,.42,18),mat(P.extra),[-.3,.66,-.14],[1,1,1],[0,0,-.35]);
        add(head,new TH.ConeGeometry(.11,.42,18),mat(P.extra),[.3,.66,-.14],[1,1,1],[0,0,.35]);
        // 翅膀（压扁的椭球，带骨架感）
        const w1=add(group,sphere,mat(P.extra,{rough:.6}),[-.78,.48,-.34],[.12,.52,.36],[0,0,.5]);
        const w2=add(group,sphere,mat(P.extra,{rough:.6}),[.78,.48,-.34],[.12,.52,.36],[0,0,-.5]);
        refs.wings=[w1,w2];
      }
    }

    // 眼睛：眼窝 + 眼球 + 虹膜 + 双高光（湿润有神）
    const irisTex=makeIrisTexture(TH,P.iris);
    const eyeMat=new TH.MeshBasicMaterial({map:irisTex});
    const whiteMat=new TH.MeshPhysicalMaterial({color:0xf0f0f2,roughness:.2,clearcoat:1,clearcoatRoughness:.05,envMap:envTex,envMapIntensity:.35});
    const hiMat=new TH.MeshBasicMaterial({color:0xffffff});
    const eyePts=[[-.27,.07,.55],[.27,.07,.55]];
    eyePts.forEach(function(p){
      const eg=new TH.Group(); eg.position.set(p[0],p[1],p[2]); head.add(eg); refs.eyes.push(eg);
      add(eg,sphere,mat(kind==='panda'?'#2f2f35':P.eye,{noBump:true,rough:.5}),[0,0,0],[.16,.17,.09]);
      add(eg,sphere,whiteMat,[0,0,.04],[.132,.14,.085]).castShadow=false;
      const iris=new TH.Mesh(new TH.CircleGeometry(.115,32),eyeMat); iris.position.set(0,0,.116); eg.add(iris);
      const h1=new TH.Mesh(sphere,hiMat); h1.scale.set(.036,.036,.02); h1.position.set(-.038,.05,.122); eg.add(h1);
      const h2=new TH.Mesh(sphere,hiMat); h2.scale.set(.014,.014,.012); h2.position.set(.035,-.03,.122); eg.add(h2);
      // 熊猫黑眼圈
      if(kind==='panda'){ const patch=add(eg,sphere,mat('#2f2f35',{noBump:true}),[0,0,-.03],[.26,.27,.06]); patch.castShadow=false; }
    });

    // 腮红
    add(head,sphere,mat(P.cheek,{noBump:true,rough:.95}),[-.47,-.05,.52],[.13,.1,.05]).castShadow=false;
    add(head,sphere,mat(P.cheek,{noBump:true,rough:.95}),[.47,-.05,.52],[.13,.1,.05]).castShadow=false;

    // 胡须
    if(kind==='cat'||kind==='dragon'){
      const wm=new TH.LineBasicMaterial({color:kind==='cat'?0xf5e6d0:0xffd98a,transparent:true,opacity:.85});
      [-1,1].forEach(function(s){
        for(let i=-1;i<=1;i++){
          const g=new TH.BufferGeometry().setFromPoints([
            new TH.Vector3(s*.3,-.16+i*.05,.74), new TH.Vector3(s*.78,-.12+i*.13,.64)
          ]);
          head.add(new TH.Line(g,wm));
        }
      });
    }

    // 四肢
    add(group,sphere,mat(P.body),[-.4,-.86,.3],[.23,.14,.32]);
    add(group,sphere,mat(P.body),[.4,-.86,.3],[.23,.14,.32]);
    add(group,sphere,mat(P.body),[-.7,-.12,.18],[.17,.3,.17],[0,0,.3]);
    add(group,sphere,mat(P.body),[.7,-.12,.18],[.17,.3,.17],[0,0,-.3]);

    // 尾巴（group 可摆动）
    const tail=new TH.Group(); tail.position.set(0,-.18,-.7); group.add(tail); refs.tail=tail;
    if(kind==='dino'){
      add(tail,new TH.ConeGeometry(.26,.95,22),mat(P.tail),[0,0,-.28],null,[Math.PI/2,0,0]);
    }else{
      add(tail,sphere,mat(P.tail),[0,0,-.2],[.2,.2,.38]);
      add(tail,sphere,mat(P.tail),[.1,.1,-.52],[.16,.16,.32]);
      add(tail,sphere,mat(kind==='unicorn'?P.tail:P.extra,{sheen:.85}),[.22,.26,-.78],[.13,.13,.26]);
    }
    return refs;
  }

  class Renderer3D{
    constructor(canvas,petId){
      this.c=canvas; this.petId=petId; this.mode='webgl';
      this.yaw=0; this.pitch=-.05; this.t=0; this.jump=0; this.blink=0; this.dragging=false;
      this.renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
      this.renderer.shadowMap.enabled=true;
      this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
      this.renderer.outputEncoding=THREE.sRGBEncoding;
      this.renderer.toneMapping=THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure=.82;
      this.scene=new THREE.Scene();
      this.camera=new THREE.PerspectiveCamera(34,1,.1,100);
      this.camera.position.set(0,1.05,6.4);
      this.camera.lookAt(0,.5,0);
      this.envTex=makeEnvTexture(THREE);
      // 不设 scene.environment：r128 下会把 equirect 当全局环境光，叠加多光源后严重过曝。
      // 仅作为材质 envMap 提供反射，强度已下调。

      // 摄影棚三点布光（强度整体下调，保留明暗层次但不过曝）
      this.scene.add(new THREE.HemisphereLight(0xffffff,0x8a7a82,.4));
      const key=new THREE.DirectionalLight(0xfff4ea,1.05); key.position.set(3,5,4);
      key.castShadow=true; key.shadow.mapSize.set(1024,1024);
      key.shadow.camera.left=-3; key.shadow.camera.right=3; key.shadow.camera.top=3; key.shadow.camera.bottom=-3;
      key.shadow.bias=-.0008; key.shadow.radius=3; this.scene.add(key);
      const fill=new THREE.DirectionalLight(0xd6e8ff,.3); fill.position.set(-4,2,3); this.scene.add(fill);
      const rim=new THREE.DirectionalLight(0xffd9e8,.42); rim.position.set(0,3,-5); this.scene.add(rim);

      // 地面：只显示柔和阴影
      const ground=new THREE.Mesh(new THREE.PlaneGeometry(12,12),new THREE.ShadowMaterial({opacity:.16}));
      ground.rotation.x=-Math.PI/2; ground.position.y=-1.02; ground.receiveShadow=true; this.scene.add(ground);
      // 接触阴影（柔和椭圆）
      const cc=document.createElement('canvas'); cc.width=cc.height=128;
      const cx=cc.getContext('2d'); const rg=cx.createRadialGradient(64,64,4,64,64,62);
      rg.addColorStop(0,'rgba(80,60,70,.30)'); rg.addColorStop(1,'rgba(80,60,70,0)');
      cx.fillStyle=rg; cx.fillRect(0,0,128,128);
      const contact=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cc),transparent:true,depthWrite:false}));
      contact.rotation.x=-Math.PI/2; contact.position.y=-1.005; this.scene.add(contact);

      this.pet=buildPet3D(THREE,petId,this.envTex);
      this.scene.add(this.pet.group);
      this.resize(canvas.clientWidth||260,canvas.clientHeight||260);
    }
    resize(w,h){
      if(!w||!h)return;
      if(this.w===w&&this.h===h)return;
      this.w=w; this.h=h;
      this.renderer.setSize(w,h,false);
      this.camera.aspect=w/h; this.camera.updateProjectionMatrix();
    }
    step(dt){
      this.t+=dt;
      const energy=energyOf();
      if(!this.dragging) this.yaw+=dt*.4*energy;
      if(this.jump>0) this.jump=Math.max(0,this.jump-dt*1.7);
      if(this.blink>0) this.blink=Math.max(0,this.blink-dt);
      else if(Math.random()<dt*.35*energy) this.blink=.13;
      const m=moodOf();
      if(m==='happy'&&Math.random()<dt*.08&&window.Pet3D&&Pet3D.say)
        Pet3D.say(['呼噜呼噜～','好舒服呀～','最喜欢你了！'][Math.floor(Math.random()*3)]);
      this.draw(energy);
    }
    draw(energy){
      energy=energy||energyOf();
      const t=this.t, p=this.pet;
      // 呼吸：躯干轻微起伏
      const breath=1+Math.sin(t*2.1*energy)*.02*energy;
      p.body.scale.set(.78*breath,.92*breath,.72*breath);
      // 整体浮动 + 跳跃
      const bob=Math.sin(t*2.1*energy)*.03*energy+(this.jump>0?Math.sin((1-this.jump)*Math.PI)*.5:0);
      p.group.position.y=bob;
      p.group.rotation.y=this.yaw+Math.sin(t*.7*energy)*.05;
      p.group.rotation.x=this.pitch+Math.sin(t*1.3)*.012;
      // 点头
      if(p.head) p.head.rotation.z=Math.sin(t*1.1*energy)*.035;
      // 摇尾
      if(p.tail) p.tail.rotation.y=Math.sin(t*3.4*energy)*.34;
      // 翅膀扇动
      if(p.wings&&p.wings.length){
        const f=Math.sin(t*4*energy)*.16;
        if(p.wings[0])p.wings[0].rotation.z=.5+f;
        if(p.wings[1])p.wings[1].rotation.z=-.5-f;
      }
      // 眨眼
      const lid=this.blink>0?.1:1;
      p.eyes.forEach(function(e){e.scale.y=lid;});
      this.renderer.render(this.scene,this.camera);
    }
    dispose(){
      try{
        this.scene.traverse(function(o){ if(o.geometry)o.geometry.dispose(); });
        this.renderer.dispose();
      }catch(e){}
    }
  }

  /* ============================================================
     第二部分：canvas 2D 软件渲染降级（WebGL 不可用时）
     ============================================================ */
  function mesh(){ return {v:[],f:[]}; }
  function addPart(target,part,tx,ty,tz,ry,rx,opt){
    opt=opt||{}; const base=target.v.length;
    const cy=Math.cos(ry||0),sy=Math.sin(ry||0),cx=Math.cos(rx||0),sx=Math.sin(rx||0);
    part.v.forEach(function(p){
      let x=p[0],y=p[1],z=p[2];
      if(rx){const y1=y*cx-z*sx,z1=y*sx+z*cx;y=y1;z=z1;}
      if(ry){const x1=x*cy+z*sy,z1=-x*sy+z*cy;x=x1;z=z1;}
      target.v.push([x+(tx||0),y+(ty||0),z+(tz||0)]);
    });
    part.f.forEach(function(f){target.f.push({i:f.i.map(function(k){return base+k;}),c:f.c,blink:!!f.blink});});
  }
  function sphere2(rx,ry,rz,color,nu,nv){
    nu=nu||12;nv=nv||8;const m=mesh();
    for(let j=0;j<=nv;j++){const th=j*Math.PI/nv,y=Math.cos(th),rr=Math.sin(th);
      for(let i=0;i<=nu;i++){const ph=i*TAU/nu;m.v.push([rr*Math.cos(ph)*rx,y*ry,rr*Math.sin(ph)*rz]);}}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;m.f.push({i:[a,b,d,c],c:color});}
    return m;
  }
  function cone2(r,h,color,nu){
    nu=nu||10;const m=mesh();m.v.push([0,h,0]);
    for(let i=0;i<nu;i++){const ph=i*TAU/nu;m.v.push([Math.cos(ph)*r,0,Math.sin(ph)*r]);}
    for(let i=0;i<nu;i++)m.f.push({i:[0,1+i,1+(i+1)%nu],c:color});
    return m;
  }
  function hex(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
  function shade2(c,k){return 'rgb('+c.map(function(x){return clamp(Math.round(x*k),0,255);}).join(',')+')';}
  function pbrShade(c,ndl,ndv,spec){
    const diff=.55+.55*Math.max(0,ndl),rim=Math.pow(1-Math.max(0,ndv),3)*.35,sp=Math.pow(Math.max(0,ndl),16)*spec;
    return 'rgb('+c.map(function(x){return clamp(Math.round(x*(diff+rim)+sp*255),0,255);}).join(',')+')';
  }
  function buildPet2(id){
    const P=PALETTES[id]||PALETTES.cat,m=mesh();
    const C={body:hex(P.body),belly:hex(P.belly),head:hex(P.head),ear:hex(P.ear),inner:hex(P.inner),eye:hex(P.eye),nose:hex(P.nose),cheek:hex(P.cheek),tail:hex(P.tail),extra:hex(P.extra)};
    addPart(m,sphere2(.78,.92,.72,C.body,12,8),0,0,0);
    addPart(m,sphere2(.56,.7,.22,C.belly,12,8),0,-.06,.6);
    addPart(m,sphere2(.64,.6,.6,C.head,14,9),0,1.08,.06);
    addPart(m,sphere2(.32,.24,.26,C.belly,10,7),0,.92,.6);
    addPart(m,sphere2(.1,.08,.08,C.nose,8,6),0,1,.84);
    const kind=KINDS[id]||'cat';
    if(kind==='panda'){
      addPart(m,sphere2(.23,.23,.16,C.ear,10,7),-.44,1.54,-.02);
      addPart(m,sphere2(.23,.23,.16,C.ear,10,7),.44,1.54,-.02);
    }else if(kind==='dino'){
      for(let i=-1;i<=1;i++)addPart(m,cone2(.16,.34,C.ear,8),i*.34,1.52,-.08);
      addPart(m,cone2(.14,.26,C.extra,8),0,1.02,-.66,0,-.5);
    }else{
      addPart(m,cone2(.24,.46,C.ear,10),-.42,1.48,-.02,0,-.12);
      addPart(m,cone2(.24,.46,C.ear,10),.42,1.48,-.02,0,.12);
      addPart(m,cone2(.13,.3,C.inner,8),-.42,1.5,.12,0,-.12);
      addPart(m,cone2(.13,.3,C.inner,8),.42,1.5,.12,0,.12);
      if(kind==='unicorn')addPart(m,cone2(.12,.5,C.extra,8),0,1.66,.02,0,-.08);
      if(kind==='dragon'){
        addPart(m,cone2(.12,.42,C.extra,8),-.3,1.66,-.14,0,-.35);
        addPart(m,cone2(.12,.42,C.extra,8),.3,1.66,-.14,0,.35);
        addPart(m,cone2(.3,.52,C.extra,6),-.68,.5,-.3,0,1.2);
        addPart(m,cone2(.3,.52,C.extra,6),.68,.5,-.3,0,-1.2);
      }
    }
    [[-.27,1.15,.56],[.27,1.15,.56]].forEach(function(p){
      if(kind==='panda')addPart(m,sphere2(.24,.24,.08,hex('#2f2f35'),10,7),p[0],p[1],p[2]-.02);
      const e=sphere2(.13,.13,.09,C.eye,10,7);e.f.forEach(function(f){f.blink=true;});
      addPart(m,e,p[0],p[1],p[2]);
      addPart(m,sphere2(.045,.045,.03,hex('#ffffff'),6,5),p[0]-.035,p[1]+.045,p[2]+.08);
    });
    addPart(m,sphere2(.13,.1,.05,C.cheek,8,6),-.46,.98,.52);
    addPart(m,sphere2(.13,.1,.05,C.cheek,8,6),.46,.98,.52);
    addPart(m,sphere2(.22,.13,.3,C.body,10,7),-.38,-.88,.3);
    addPart(m,sphere2(.22,.13,.3,C.body,10,7),.38,-.88,.3);
    addPart(m,sphere2(.16,.3,.16,C.body,10,7),-.72,-.12,.18,0,.3);
    addPart(m,sphere2(.16,.3,.16,C.body,10,7),.72,-.12,.18,0,-.3);
    if(kind==='dino'){addPart(m,cone2(.26,.95,C.tail,10),0,-.28,-.78,0,1.35);}
    else{
      addPart(m,sphere2(.2,.2,.34,C.tail,10,7),0,-.18,-.78);
      addPart(m,sphere2(.16,.16,.3,C.tail,10,7),.12,.08,-1.12);
      addPart(m,sphere2(.12,.12,.26,C.extra,10,7),.28,.34,-1.38);
    }
    return m;
  }
  class Renderer2D{
    constructor(canvas,petId){
      this.c=canvas;this.ctx=canvas.getContext('2d');this.mesh=buildPet2(petId);this.mode='canvas';
      this.yaw=0;this.pitch=-.06;this.t=0;this.jump=0;this.blink=0;this.dragging=false;
      this.w=canvas.width;this.h=canvas.height;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      canvas.width=this.w*dpr;canvas.height=this.h*dpr;this.ctx.scale(dpr,dpr);this.dpr=dpr;
    }
    resize(w,h){
      if(this.w===w&&this.h===h)return;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      this.w=w;this.h=h;this.c.width=w*dpr;this.c.height=h*dpr;
      this.ctx.setTransform(1,0,0,1,0,0);this.ctx.scale(dpr,dpr);
    }
    step(dt){
      this.t+=dt;const energy=energyOf();
      if(!this.dragging)this.yaw+=dt*.45*energy;
      if(this.jump>0)this.jump=Math.max(0,this.jump-dt*1.7);
      if(this.blink>0)this.blink=Math.max(0,this.blink-dt);
      else if(Math.random()<dt*.35*energy)this.blink=.13;
      if(moodOf()==='happy'&&Math.random()<dt*.08&&window.Pet3D&&Pet3D.say)
        Pet3D.say(['呼噜呼噜～','好舒服呀～','最喜欢你了！'][Math.floor(Math.random()*3)]);
      this.draw();
    }
    draw(){
      const ctx=this.ctx,w=this.w,h=this.h;ctx.clearRect(0,0,w,h);
      const energy=energyOf(),focal=w*1.35,cx=w/2,cy=h*.56;
      ctx.save();ctx.beginPath();ctx.ellipse(cx,h*.88,w*.24,h*.045,0,0,TAU);
      ctx.fillStyle='rgba(90,70,80,.12)';ctx.fill();ctx.restore();
      const bob=Math.sin(this.t*2.2*energy)*.05*energy+Math.sin((1-this.jump)*Math.PI)*(this.jump>0?.55:0);
      const cyaw=Math.cos(this.yaw),syaw=Math.sin(this.yaw),cp=Math.cos(this.pitch),sp=Math.sin(this.pitch),lid=this.blink>0;
      const faces=[];
      for(const f of this.mesh.f){
        const pts=[],zs=[];
        for(const idx of f.i){
          let p=this.mesh.v[idx].slice();if(lid&&f.blink)p[1]*=.12;
          let y=p[1]*cp-p[2]*sp,z=p[1]*sp+p[2]*cp;
          let x=p[0]*cyaw+z*syaw;z=-p[0]*syaw+z*cyaw;p=[x,y+bob,z];
          const depth=z+5,s=focal/depth;pts.push([cx+x*s,cy-y*s]);zs.push(depth);
        }
        const a=this.mesh.v[f.i[0]],b=this.mesh.v[f.i[1]],c=this.mesh.v[f.i[2]];
        const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
        let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
        const L=Math.hypot(nx,ny,nz)||1;nx/=L;ny/=L;nz/=L;
        let wy=ny*cp-nz*sp,wz=ny*sp+nz*cp;
        let wx=nx*cyaw+wz*syaw;wz=-nx*syaw+wz*cyaw;
        const ndl=clamp(-.35*wx+.7*wy+.6*wz,-1,1),fill=clamp(.3*wx-.2*wy+.5*wz,-1,1),ndv=clamp(Math.abs(wz),0,1);
        faces.push({pts,z:zs.reduce(function(s,v){return s+v;},0)/zs.length,c:pbrShade(f.c,Math.max(ndl,fill*.5),ndv,moodOf()==='happy'?.22:.14)});
      }
      faces.sort(function(a,b){return b.z-a.z;});
      for(const f of faces){
        ctx.beginPath();ctx.moveTo(f.pts[0][0],f.pts[0][1]);
        for(let i=1;i<f.pts.length;i++)ctx.lineTo(f.pts[i][0],f.pts[i][1]);
        ctx.closePath();ctx.fillStyle=f.c;ctx.fill();
      }
    }
    dispose(){}
  }

  function createRenderer(canvas,petId){
    if(HAS_THREE){
      try{ return new Renderer3D(canvas,petId); }
      catch(e){ try{console.warn('[Pet3D] WebGL 初始化失败，回退 canvas 2D：',e);}catch(_){} }
    }
    return new Renderer2D(canvas,petId);
  }

  /* ============================================================
     第三部分：全局气泡 / 交互 / 生命周期（API 不变）
     ============================================================ */
  const SAY=['你好呀！','一起学单词！','你真棒！','再读一遍～','加油加油！','摸摸我呀～'];
  let floatR=null,stageR=null,raf=0,last=0,bubblePetId=null,booted=false,renderMode='webgl';
  function say(text){
    const el=document.getElementById('pet3d-speech');if(!el)return;
    el.textContent=text;el.classList.add('show');
    clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove('show');},1800);
    if('speechSynthesis' in window){try{
      speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';u.rate=1.05;speechSynthesis.speak(u);
    }catch(e){}}
  }
  function tapReact(r){
    if(!r)return;r.jump=1;
    const m=moodOf();
    if(m==='hungry')say('咕噜咕噜…我饿了，喂我一点吧～');
    else if(m==='happy')say(['呼噜呼噜～','好舒服呀～','最喜欢你了！'][Math.floor(Math.random()*3)]);
    else say(SAY[Math.floor(Math.random()*SAY.length)]);
  }
  function bindCanvas(canvas,getR){
    const down=function(e){const r=getR();if(!r)return;r.dragging=true;r._x=e.clientX;r._y=e.clientY;r._moved=0;
      canvas.setPointerCapture&&canvas.setPointerCapture(e.pointerId);};
    const move=function(e){const r=getR();if(!r||!r.dragging)return;
      const dx=e.clientX-r._x,dy=e.clientY-r._y;r._moved+=Math.abs(dx)+Math.abs(dy);
      r.yaw+=dx*.012;r.pitch=clamp(r.pitch+dy*.01,-.55,.55);r._x=e.clientX;r._y=e.clientY;};
    const up=function(e){const r=getR();if(!r)return;r.dragging=false;if(r._moved<8)tapReact(r);};
    canvas.addEventListener('pointerdown',down);
    canvas.addEventListener('pointermove',move);
    canvas.addEventListener('pointerup',up);
    canvas.addEventListener('pointercancel',function(){const r=getR();if(r)r.dragging=false;});
  }
  function createBubble(){
    const p=activePet();
    const existing=document.getElementById('pet3d-bubble');
    if(existing&&bubblePetId===p.id)return;
    if(existing){existing.remove();if(floatR&&floatR.dispose)floatR.dispose();floatR=null;}
    bubblePetId=p.id;
    const div=document.createElement('div');div.className='pet3d-bubble';div.id='pet3d-bubble';
    div.innerHTML='<div class="pet3d-head"><span class="pet3d-grip" title="拖动位置">⠿</span><button class="pet3d-x" title="收起">×</button></div>'+
      '<canvas class="pet3d-canvas" width="112" height="112"></canvas>'+
      '<div class="pet3d-name">'+p.emoji+' '+p.name+'</div>'+
      '<div class="pet3d-speech" id="pet3d-speech"></div>';
    document.body.appendChild(div);
    const cv=div.querySelector('canvas');
    floatR=createRenderer(cv,p.id);renderMode=floatR.mode;
    bindCanvas(cv,function(){return floatR;});
    const grip=div.querySelector('.pet3d-grip');
    grip.addEventListener('pointerdown',function(e){grip.setPointerCapture(e.pointerId);grip._x=e.clientX;grip._y=e.clientY;grip._on=true;});
    grip.addEventListener('pointermove',function(e){if(!grip._on)return;
      const rect=div.getBoundingClientRect();
      const right=clamp(window.innerWidth-rect.right+(e.clientX-grip._x),6,window.innerWidth-120);
      const bottom=clamp(window.innerHeight-rect.bottom+(grip._y-e.clientY),90,window.innerHeight-160);
      div.style.right=right+'px';div.style.bottom=bottom+'px';div.style.left='auto';div.style.top='auto';
      grip._x=e.clientX;grip._y=e.clientY;});
    grip.addEventListener('pointerup',function(){grip._on=false;});
    div.querySelector('.pet3d-x').addEventListener('click',function(){
      div.remove();if(floatR&&floatR.dispose)floatR.dispose();floatR=null;
      if(window.onPet3DHide)window.onPet3DHide();
      else{try{const S=stateNow();S.pet=S.pet||{};S.pet.float3d=false;if(window.HTWW)HTWW.save(S);}catch(e){}}
      if(typeof toast==='function')toast('已收起 3D 小宠，可在宠物小屋重新打开');
    });
  }
  function mountStage(){
    const cv=document.getElementById('pet3d-stage');if(!cv)return;
    const p=activePet();
    if(stageR&&stageR.c===cv&&stageR.petId===p.id)return;
    if(stageR){if(stageR.dispose)stageR.dispose();stageR=null;}
    stageR=createRenderer(cv,p.id);stageR.pitch=-.04;renderMode=stageR.mode;
    bindCanvas(cv,function(){return stageR;});
  }
  function loop(ts){
    const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;
    if(floatR)floatR.step(dt);
    if(stageR){if(!document.body.contains(stageR.c)){if(stageR.dispose)stageR.dispose();stageR=null;}else stageR.step(dt);}
    raf=requestAnimationFrame(loop);
  }
  function sync(){
    if(!booted){if(document.getElementById('pet3d-stage'))boot();return;}
    if(floatEnabled())createBubble();
    else{const b=document.getElementById('pet3d-bubble');if(b){b.remove();if(floatR&&floatR.dispose)floatR.dispose();floatR=null;}}
    mountStage();
  }
  function boot(){
    if(booted)return;booted=true;sync();
    if(!raf)raf=requestAnimationFrame(loop);
  }
  function lazyBoot(){
    if('requestIdleCallback' in window)requestIdleCallback(function(){boot();},{timeout:1800});
    else setTimeout(boot,350);
  }
  window.Pet3D={
    sync,boot,lazyBoot,say,
    spin:function(){if(stageR){stageR.yaw+=Math.PI*2;stageR.jump=1;}},
    pat:function(){tapReact(stageR);},
    mood:moodOf,
    mode:function(){return renderMode;},
    toggle:function(){if(window.toggle3D)window.toggle3D();else sync();}
  };
  window.addEventListener('load',function(){lazyBoot();});
  window.addEventListener('resize',function(){
    if(floatR)floatR.resize(112,112);
    if(stageR)stageR.resize(260,260);
  });
})();
