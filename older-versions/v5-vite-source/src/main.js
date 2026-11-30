import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer, RenderPass, EffectPass, BloomEffect, SMAAEffect, SMAAPreset, DepthOfFieldEffect, VignetteEffect, ToneMappingEffect, ToneMappingMode } from 'postprocessing';
import { N8AOPostPass } from 'n8ao';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
gsap.ticker.lagSmoothing(0);
(()=>{

const SWIGGY='https://www.swiggy.com/city/bangalore/smoochy-bowls-jayanagar-rest1361236';
const BOWLS=[
  {id:'maldives',name:'Maldives',nick:'Mango Bliss',price:'₹198',vibe:'beach day in a bowl. no flight needed.',tags:['mango szn','tropical','bestseller'],note:'that\'s a real coconut shell btw',desc:'Creamy mango and banana blended with almond milk, topped with crunchy granola and a dry fruit mix.',base:'#F5A11C',rows:[['mango',8],['banana',6],['granola',14],['dryfruit',14]]},
  {id:'santorini',name:'Santorini',nick:'Blue Lagoon',price:'₹198',vibe:'blue lagoon energy, zero visa stress.',tags:['tangy','sunshine','bestseller'],note:'pineapple chunks = elite',desc:'Pineapple and mango blended with almond milk, topped with granola and dry fruits.',base:'#F6C742',rows:[['pineapple',8],['mango',7],['granola',14],['dryfruit',14]]},
  {id:'manhattan',name:'Manhattan',nick:'Berry Blast',price:'₹198',vibe:'berry blast for the main character.',tags:['berries','greek yogurt','bestseller'],note:'count the blueberries. we\'ll wait.',desc:'Strawberries, blueberries and Greek yogurt blended with almond milk, topped with granola and dry fruits.',base:'#9C2F62',rows:[['blueberry',16],['strawberry',7],['granola',14],['dryfruit',14]]},
  {id:'bombay',name:'Bombay',nick:'Jamun Velvet',price:'₹198',vibe:'jamun season, but make it a bowl.',tags:['desi','jamun','deep purple'],note:'purple tongue incoming',desc:'Jamun and banana blended with almond milk, topped with granola and dry fruits.',base:'#47184E',rows:[['jamun',10],['banana',6],['granola',14],['dryfruit',14]]},
  {id:'capadoccia',name:'Capadoccia',nick:'Fig & Honey',price:'₹198',vibe:'fig & honey. soft-life approved.',tags:['chiku','fig','cosy'],note:'hot air balloon not included',desc:'Chiku and fig blended with almond milk, topped with granola and dry fruits.',base:'#A8744A',rows:[['fig',6],['chiku',6],['granola',14],['dryfruit',14]]},
  {id:'rio',name:'Rio',nick:'Dragon',price:'₹198',vibe:'dragon fruit = instant pink aesthetic.',tags:['dragon fruit','custard apple','pink'],note:'yes it\'s naturally this pink',desc:'Dragon fruit and custard apple blended with almond milk, topped with granola and a dry fruit mix.',base:'#DC2E74',rows:[['dragon',9],['granola',16],['dryfruit',16]]},
  {id:'goa',name:'Goa',nick:'Guava',price:'₹198',vibe:'guava + banana. susegad mode on.',tags:['guava','new-ish','chill'],note:'the newest stop on the map',desc:'Creamy banana and guava blended with almond milk, topped with crunchy granola.',base:'#F1958A',rows:[['guava',6],['banana',6],['granola',18]]},
  {id:'bali',name:'Bali',nick:'Chocolate smoothie bowl',price:'₹248',vibe:'chocolate. no notes.',tags:['cocoa','dates','dessert-coded'],note:'healthy-ish dessert era',desc:'Banana, dates and cocoa blended with almond milk, topped with granola and fresh fruits.',base:'#5A3220',rows:[['strawberry',7],['banana',6],['granola',14],['nibs',22]]}
];
const SHAKES=[
  {id:'casablanca',name:'The Casablanca',nick:'Date & Fig',price:'₹158',desc:'Moroccan dates and premium anjeer blended with milk and banana.',color:'#D2A47E',top:'dates'},
  {id:'yucatan',name:'The Yucatan',nick:'Mango',price:'₹148',desc:'Alphonso mango with yogurt, topped with nuts.',color:'#F6BF2E',top:'nuts'},
  {id:'nairobi',name:'The Nairobi',nick:'Peanut Cocoa',price:'₹158',desc:'Peanut butter, cacao and dates blended with frozen bananas.',color:'#B97A5C',top:'nuts'},
  {id:'havana',name:'The Havana',nick:'Banana Caramel',price:'₹148',desc:'Creamy banana and a natural caramel swirl, topped with banana.',color:'#F1D898',top:'banana'},
  {id:'mykonos',name:'The Mykonos',nick:'Blueberry Lemon',price:'₹198',desc:'Wild blueberries and lemon zest, topped with a homemade berry compote.',color:'#8E74CF',top:'compote'}
];
const arrow=`<svg viewBox="0 0 70 56" aria-hidden="true"><path d="M60 4 C40 6 22 18 16 44 M8 34 L15 47 L27 38" fill="none" stroke="#3E1F14" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const lipSvg=p=>`<svg class="lipprice" viewBox="0 0 120 64" role="img" aria-label="Price ${p}"><path d="M4 30 C20 12 36 4 48 9 C54 11 57 15 60 18 C63 15 66 11 72 9 C84 4 100 12 116 30 C108 50 86 60 60 60 C34 60 12 50 4 30Z" fill="#E8196B" stroke="#3E1F14" stroke-width="3"/><path d="M10 31 C30 34 46 30 60 33 C74 30 90 34 110 31" fill="none" stroke="#3E1F14" stroke-width="2.2" stroke-linecap="round"/><text x="60" y="38" text-anchor="middle">${p}</text></svg>`;

/* tickers */
const t1=['bowls you\'ll obsess over','served in real coconut shells','pure veg','jayanagar\'s pinkest spot','tag your bowl twin'];
const t2=['sip sip hooray','5 shakes, 330 ml','made with almond milk','₹148 onwards','main character energy only'];
const fillTick=(el,arr)=>{const s=arr.map(x=>`<span>${x}</span>`).join(''); el.innerHTML=s+s+s+s;};
fillTick(document.getElementById('tick1'),t1); fillTick(document.getElementById('tick2'),t2);

/* sections */
const chaptersEl=document.getElementById('chapters'), strip=document.getElementById('strip');
let smooches=0; try{smooches=+localStorage.getItem('smoochy-smooches')||0;}catch(e){}
BOWLS.forEach((b,i)=>{
  const s=document.createElement('section'); s.className='chapter'+(i%2?' flip':''); s.id='bowl-'+b.id;
  s.dataset.scene=JSON.stringify({mode:'bowl',index:i});
  s.innerHTML=`<div class="pin"><div>
    <h2 class="dest sticker${i%2?' pink':''}">${b.name}</h2>
    <div class="card"><span class="count-pill">stop ${i+1} of 8</span>
      <p class="vibe">${b.vibe}</p>
      <p class="nick">${b.nick}</p>
      <p class="desc">${b.desc}</p>
      <ul class="tags">${b.tags.map(t=>`<li>${t}</li>`).join('')}</ul>
      <div class="row">${lipSvg(b.price)}
        <button class="btn kiss" type="button" data-kiss>smooch it ♡</button>
        <a class="btn" href="${SWIGGY}" target="_blank" rel="noopener">order</a></div>
      <p class="smooches" aria-live="polite"></p>
    </div></div>
    <p class="note">${b.note}${arrow}</p></div>`;
  chaptersEl.appendChild(s);
  const li=document.createElement('li'); li.innerHTML=`<a href="#bowl-${b.id}" data-i="${i}">${b.name}</a>`; strip.appendChild(li);
});
const showSmooches=()=>document.querySelectorAll('.smooches').forEach(p=>p.textContent=smooches?`${smooches} smooch${smooches===1?'':'es'} sent from this browser`:'');
showSmooches();
const shakeList=document.getElementById('shake-list');
SHAKES.forEach(s=>{const li=document.createElement('li'); li.innerHTML=`<button type="button" data-id="${s.id}" aria-pressed="${s.id==='yucatan'}"><strong>${s.name}</strong><span class="p">${s.price}</span><small>${s.nick}. ${s.desc}</small></button>`; shakeList.appendChild(li);});

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* draggable stickers */
document.querySelectorAll('.float').forEach(el=>{
  let sx,sy,ox=0,oy=0;
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId); el.classList.add('dragging'); sx=e.clientX-ox; sy=e.clientY-oy;});
  el.addEventListener('pointermove',e=>{if(!el.classList.contains('dragging'))return; ox=e.clientX-sx; oy=e.clientY-sy; el.style.transform=`translate(${ox}px,${oy}px)`;});
  const up=()=>el.classList.remove('dragging'); el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up);
});

/* hearts */
function hearts(x,y,n=14){
  if(reduce) n=4;
  for(let i=0;i<n;i++){
    const h=document.createElement('span'); h.className='heart'; h.textContent=Math.random()<.25?'💋':'♥';
    h.style.left=x+'px'; h.style.top=y+'px'; document.body.appendChild(h);
    const dx=(Math.random()-.5)*260, dy=-120-Math.random()*220, rot=(Math.random()-.5)*80, sc=.7+Math.random()*.9;
    h.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${rot}deg) scale(${sc})`,opacity:0}],{duration:reduce?600:1100+Math.random()*600,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>h.remove();
  }
}

/* ===================== THREE ===================== */
const canvas=document.getElementById('stage');
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:false,stencil:false,depth:true,powerPreference:'high-performance'});}catch(e){canvas.style.display='none';return;}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.NoToneMapping;
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(32,1,.1,100);
scene.background=(()=>{const c=document.createElement('canvas'); c.width=1024; c.height=1024; const g=c.getContext('2d');
  g.fillStyle='#FFCFDD'; g.fillRect(0,0,1024,1024);
  const blob=(x,y,r,col)=>{const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,col); gr.addColorStop(1,'rgba(255,207,221,0)'); g.fillStyle=gr; g.fillRect(0,0,1024,1024);};
  blob(140,180,520,'rgba(255,255,255,.6)'); blob(900,720,560,'rgba(255,111,174,.38)'); blob(720,60,380,'rgba(255,226,122,.4)'); blob(260,960,420,'rgba(255,150,190,.25)');
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t;})();

/* studio environment for real reflections: a soft pink room with light panels */
(function(){
  const pm=new THREE.PMREMGenerator(renderer); const env=new RoomEnvironment();
  const panel=(w,h,x,y,z,ry,rx,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide})); m.position.set(x,y,z); m.rotation.set(rx||0,ry||0,0); env.add(m);};
  const white=new THREE.Color(6,5.6,5.2), pink=new THREE.Color(4,2.2,2.8), soft=new THREE.Color(2.2,2.1,2);
  panel(10,6,0,14,0,0,Math.PI/2,white);
  panel(8,8,-14,4,4,Math.PI/2,0,pink);
  panel(8,10,14,3,-2,-Math.PI/2,0,soft);
  panel(12,4,0,2,14,Math.PI,0,soft);
  scene.environment=pm.fromScene(env,.02).texture; scene.environmentIntensity=.85;
})();
scene.add(new THREE.HemisphereLight(0xfff2f6,0x6b3442,.35));
const key=new THREE.DirectionalLight(0xfff1e6,2.4); key.position.set(3.5,7,4.5); key.castShadow=true;
key.shadow.mapSize.set(2048,2048); key.shadow.camera.left=-6; key.shadow.camera.right=6; key.shadow.camera.top=6; key.shadow.camera.bottom=-6; key.shadow.camera.near=1; key.shadow.camera.far=20; key.shadow.bias=-.0004; key.shadow.normalBias=.02; key.shadow.radius=6;
scene.add(key); scene.add(key.target);
const rimL=new THREE.DirectionalLight(0xff8fb8,1.1); rimL.position.set(-5,3,-4); scene.add(rimL);

const holder=new THREE.Group(); scene.add(holder);
const spinner=new THREE.Group(); holder.add(spinner);

/* ground: real shadow + soft contact shadow */
const ground=new THREE.Mesh(new THREE.PlaneGeometry(8,8),new THREE.ShadowMaterial({opacity:.22})); ground.rotation.x=-Math.PI/2; ground.position.y=-1.6; ground.receiveShadow=true; holder.add(ground);
const contact=(()=>{const c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d'); const gr=g.createRadialGradient(128,128,0,128,128,128); gr.addColorStop(0,'rgba(62,31,20,.55)'); gr.addColorStop(.45,'rgba(62,31,20,.2)'); gr.addColorStop(1,'rgba(62,31,20,0)'); g.fillStyle=gr; g.fillRect(0,0,256,256);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.6),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.y=-1.595; holder.add(m); return m;})();

/* ---------- helpers ---------- */
function tex(w,h,draw,o={}){const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); if(o.srgb!==false) t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(o.rep[0],o.rep[1]);} return t;}
const R_=Math.random; const rnd=(a,b)=>a+R_()*(b-a);
function pnoise(x,y,z,s){return Math.sin(x*s*1.7+1.3)*Math.sin(y*s*2.3+.7)*Math.sin(z*s*1.9+2.1)+.5*Math.sin(x*s*4.1+y*s*3.3)*Math.sin(z*s*3.7);}
function deform(geo,amt,s){const p=geo.attributes.position, v=new THREE.Vector3(); for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i); const n=pnoise(v.x,v.y,v.z,s); const len=v.length()||1; v.multiplyScalar(1+n*amt/len); p.setXYZ(i,v.x,v.y,v.z);} geo.computeVertexNormals(); return geo;}
function roundBox(w,h,d,r,seg=4){const g=new THREE.BoxGeometry(w,h,d,seg,seg,seg); const p=g.attributes.position, v=new THREE.Vector3(), c=new THREE.Vector3(), ix=w/2-r, iy=h/2-r, iz=d/2-r;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i); c.set(THREE.MathUtils.clamp(v.x,-ix,ix),THREE.MathUtils.clamp(v.y,-iy,iy),THREE.MathUtils.clamp(v.z,-iz,iz)); const n=v.clone().sub(c); if(n.lengthSq()>0) n.normalize().multiplyScalar(r); v.copy(c).add(n); p.setXYZ(i,v.x,v.y,v.z);} g.computeVertexNormals(); return g;}
function speckle(g,w,h,n,cols,rmin,rmax){for(let i=0;i<n;i++){g.fillStyle=cols[(R_()*cols.length)|0]; g.beginPath(); g.ellipse(R_()*w,R_()*h,rnd(rmin,rmax),rnd(rmin,rmax)*rnd(.6,1),R_()*3,0,7); g.fill();}}

/* ---------- coconut shell ---------- */
const shellOuterTex=tex(1024,512,(g,w,h)=>{
  const gr=g.createLinearGradient(0,0,0,h); gr.addColorStop(0,'#4e2e1a'); gr.addColorStop(1,'#2c180c'); g.fillStyle=gr; g.fillRect(0,0,w,h);
  for(let i=0;i<5200;i++){const x=R_()*w,y=R_()*h,l=10+R_()*70; g.strokeStyle=R_()<.55?`rgba(25,12,5,${.12+R_()*.35})`:`rgba(160,110,70,${.1+R_()*.3})`; g.lineWidth=.5+R_()*1.8; g.beginPath(); g.moveTo(x,y); g.bezierCurveTo(x+rnd(-4,4),y+l*.3,x+rnd(-6,6),y+l*.6,x+rnd(-5,5),y+l); g.stroke();}
  speckle(g,w,h,240,['rgba(120,80,50,.25)','rgba(20,10,5,.3)'],2,7);
},{rep:[3,1]});
const shellInnerTex=tex(1024,256,(g,w,h)=>{
  g.fillStyle='#5e361d'; g.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){const y=R_()*h; g.strokeStyle=R_()<.5?`rgba(60,30,14,${.08+R_()*.18})`:`rgba(190,130,80,${.06+R_()*.15})`; g.lineWidth=.5+R_()*1.5; g.beginPath(); g.moveTo(0,y); for(let x=0;x<=w;x+=64) g.lineTo(x,y+Math.sin(x*.02+i)*2.5); g.stroke();}
},{rep:[2,1]});
const shellOuterMat=new THREE.MeshPhysicalMaterial({map:shellOuterTex,bumpMap:shellOuterTex,bumpScale:2.2,roughness:.88,envMapIntensity:.6});
const shellInnerMat=new THREE.MeshPhysicalMaterial({map:shellInnerTex,bumpMap:shellInnerTex,bumpScale:.25,roughness:.32,clearcoat:.75,clearcoatRoughness:.18});
const R=1.6,Ri=1.5,MAXA=82*Math.PI/180;
const bowlGroup=new THREE.Group(); spinner.add(bowlGroup);
(function(){
  const outer=[],inner=[];
  for(let i=0;i<=48;i++){const a=i/48*MAXA; const wob=1+.012*Math.sin(a*9); outer.push(new THREE.Vector2(Math.max(R*Math.sin(a)*wob,.001),-R*Math.cos(a)*.96-.06));}
  for(let i=48;i>=0;i--){const a=i/48*MAXA; inner.push(new THREE.Vector2(Math.max(Ri*Math.sin(a),.001),-Ri*Math.cos(a)*.96-.02));}
  const o=new THREE.Mesh(new THREE.LatheGeometry(outer,128),shellOuterMat); o.castShadow=true; o.receiveShadow=true; bowlGroup.add(o);
  const n=new THREE.Mesh(new THREE.LatheGeometry(inner,128),shellInnerMat); n.material.side=THREE.DoubleSide; n.receiveShadow=true; bowlGroup.add(n);
  /* rounded rim */
  const top=outer[outer.length-1], itop=inner[0];
  const rimR=(top.x+itop.x)/2, rimY=(top.y+itop.y)/2, tube=(top.x-itop.x)/2+.002;
  const rim=new THREE.Mesh(new THREE.TorusGeometry(rimR,tube,16,160),new THREE.MeshPhysicalMaterial({color:'#c79a74',roughness:.6,map:shellOuterTex,bumpMap:shellOuterTex,bumpScale:1.5}));
  rim.rotation.x=Math.PI/2; rim.position.y=rimY; rim.castShadow=true; bowlGroup.add(rim);
  /* flat foot */
  const foot=new THREE.Mesh(new THREE.CylinderGeometry(.42,.46,.05,48),shellOuterMat); foot.position.y=-1.6; bowlGroup.add(foot);
})();

/* ---------- smoothie ---------- */
const swirlTex=tex(1024,1024,(g,w,h)=>{
  g.fillStyle='#ffffff'; g.fillRect(0,0,w,h);
  g.translate(w/2,h/2);
  for(let i=0;i<70;i++){const r0=rnd(20,480), a0=R_()*7, len=rnd(1,3.2);
    g.strokeStyle=R_()<.6?`rgba(0,0,0,${rnd(.04,.1)})`:`rgba(255,255,255,${rnd(.15,.35)})`; g.lineWidth=rnd(3,16); g.lineCap='round'; g.beginPath();
    for(let t=0;t<=1;t+=.02){const a=a0+t*len, r=r0+t*rnd(-60,60); const x=Math.cos(a)*r, y=Math.sin(a)*r; t?g.lineTo(x,y):g.moveTo(x,y);} g.stroke();}
  speckle(g,0,0,0,[],0,0);
});
const creamBump=tex(512,512,(g,w,h)=>{g.fillStyle='#808080'; g.fillRect(0,0,w,h); speckle(g,w,h,1400,['rgba(255,255,255,.08)','rgba(0,0,0,.08)'],4,26);},{srgb:false});
const smoothieMat=new THREE.MeshPhysicalMaterial({color:'#9C2F62',map:swirlTex,bumpMap:creamBump,bumpScale:1.2,roughness:.42,clearcoat:.45,clearcoatRoughness:.3,envMapIntensity:.55});
const DOME_R=6.5,DOME_BASE=-.48,DOME_T=Math.asin(1.42/DOME_R),DOME_C=DOME_BASE-DOME_R*Math.cos(DOME_T),TOP_FULL=DOME_C+DOME_R;
const fill=new THREE.Group(); bowlGroup.add(fill);
const fillMesh=(()=>{const g=new THREE.SphereGeometry(DOME_R,128,32,0,Math.PI*2,0,DOME_T); const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i); const r=Math.hypot(x,z); const a=Math.atan2(z,x);
    p.setY(i,p.getY(i)+.018*Math.sin(a*3+r*5)*(r/1.4)+.01*Math.sin(x*9)*Math.cos(z*8)+.03*Math.pow(r/1.42,6));}
  g.computeVertexNormals(); const m=new THREE.Mesh(g,smoothieMat); m.position.y=DOME_C; m.receiveShadow=true; fill.add(m); return m;})();
function setFill(t,swirl){
  if(t<=.003){fill.visible=false;return;} fill.visible=true;
  const top=-1.45+(TOP_FULL+1.45)*t; const r=Math.sqrt(Math.max(Ri*Ri-top*top,.01)); const s=Math.min(r/1.43,1);
  const sy=Math.max(t,.04); fill.scale.set(s,sy,s); fill.position.y=top-TOP_FULL*sy; fillMesh.rotation.y=swirl;
}
const streamMat=new THREE.MeshPhysicalMaterial({color:'#9C2F62',roughness:.25,clearcoat:.7,envMapIntensity:.6});
const stream=new THREE.Mesh(new THREE.CylinderGeometry(.085,.13,1,24,8),streamMat); stream.visible=false; holder.add(stream);
const splash=new THREE.Mesh(new THREE.TorusGeometry(.2,.05,10,40),streamMat); splash.rotation.x=Math.PI/2; splash.visible=false; holder.add(splash);
function setStream(amount,bottom,now){
  if(amount<=0||reduce){stream.visible=false; splash.visible=false; return;}
  stream.visible=true; const topY=3.4, len=(topY-bottom)*amount;
  stream.scale.set(1+.08*Math.sin(now/90),len,1+.08*Math.cos(now/110)); stream.position.set(.18,topY-len/2,.12);
  splash.visible=amount>.98; splash.position.set(.18,bottom+.02,.12); const sp=1+.25*Math.sin(now/70); splash.scale.set(sp,sp,1);
}
const domeY=(x,z)=>DOME_C+Math.sqrt(Math.max(DOME_R*DOME_R-x*x-z*z,0))+.03*Math.pow(Math.hypot(x,z)/1.42,6);

/* ---------- topping materials ---------- */
const bananaTop=tex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(128,128,8,128,128,128); gr.addColorStop(0,'#fff6d8'); gr.addColorStop(.55,'#f8eab8'); gr.addColorStop(.92,'#f1dc98'); gr.addColorStop(1,'#e4c879'); g.fillStyle=gr; g.fillRect(0,0,w,h);
  g.strokeStyle='rgba(200,170,100,.35)'; g.lineWidth=2; for(let i=0;i<10;i++){const a=i/10*Math.PI*2; g.beginPath(); g.moveTo(128,128); g.lineTo(128+Math.cos(a)*80,128+Math.sin(a)*80); g.stroke();}
  g.fillStyle='rgba(205,180,120,.5)'; g.beginPath(); g.ellipse(128,128,30,26,0,0,7); g.fill();
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2; g.fillStyle='#5a3a1c'; g.beginPath(); g.ellipse(128+Math.cos(a)*22,128+Math.sin(a)*22,3.2,2,a,0,7); g.fill();}});
const strawSkin=tex(256,256,(g,w,h)=>{g.fillStyle='#c4142c'; g.fillRect(0,0,w,h); speckle(g,w,h,160,['rgba(255,90,100,.25)','rgba(120,0,15,.3)'],6,22);
  for(let y=8;y<h;y+=22) for(let x=(y/22%2)*11;x<w;x+=22){g.fillStyle='#8a0a1d'; g.beginPath(); g.ellipse(x,y,4,5,0,0,7); g.fill(); g.fillStyle='#f2d36b'; g.beginPath(); g.ellipse(x,y,1.8,2.6,0,0,7); g.fill();}},{rep:[2,2]});
const strawCut=tex(256,256,(g,w,h)=>{g.fillStyle='#d01a33'; g.fillRect(0,0,w,h); const gr=g.createRadialGradient(128,140,4,128,140,108); gr.addColorStop(0,'#fff1ef'); gr.addColorStop(.35,'#fbc5c6'); gr.addColorStop(.75,'#ef5a6a'); gr.addColorStop(1,'rgba(208,26,51,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h);
  g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=2.5; for(let i=0;i<14;i++){const a=i/14*Math.PI*2; g.beginPath(); g.moveTo(128,140); g.quadraticCurveTo(128+Math.cos(a)*40,140+Math.sin(a)*40,128+Math.cos(a)*88,140+Math.sin(a)*92); g.stroke();}
  g.fillStyle='rgba(255,250,245,.8)'; g.beginPath(); g.ellipse(128,128,16,46,0,0,7); g.fill();});
const figCut=tex(256,256,(g,w,h)=>{g.fillStyle='#4a1838'; g.fillRect(0,0,w,h); g.fillStyle='#f3e6d6'; g.beginPath(); g.ellipse(128,128,112,112,0,0,7); g.fill(); const gr=g.createRadialGradient(128,138,6,128,138,96); gr.addColorStop(0,'#f6c5b5'); gr.addColorStop(.4,'#d8445e'); gr.addColorStop(1,'#a51e44'); g.fillStyle=gr; g.beginPath(); g.ellipse(128,132,98,96,0,0,7); g.fill();
  for(let i=0;i<220;i++){const a=R_()*7, r=Math.sqrt(R_())*85; g.fillStyle=R_()<.5?'#f7e2a0':'#fff3d0'; g.beginPath(); g.ellipse(128+Math.cos(a)*r,134+Math.sin(a)*r,2.2,1.4,a,0,7); g.fill();}});
const chikuTop=tex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(128,128,4,128,128,128); gr.addColorStop(0,'#c99060'); gr.addColorStop(.85,'#a8703f'); gr.addColorStop(1,'#6a4423'); g.fillStyle=gr; g.fillRect(0,0,w,h); speckle(g,w,h,90,['rgba(240,200,150,.25)','rgba(90,50,20,.25)'],3,10);
  for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.4; g.fillStyle='#1d120b'; g.beginPath(); g.ellipse(128+Math.cos(a)*34,128+Math.sin(a)*34,10,5,a,0,7); g.fill();}});
const guavaTop=tex(256,256,(g,w,h)=>{g.fillStyle='#9bbf4e'; g.fillRect(0,0,w,h); g.fillStyle='#f7f0dc'; g.beginPath(); g.arc(128,128,118,0,7); g.fill(); const gr=g.createRadialGradient(128,128,6,128,128,110); gr.addColorStop(0,'#f9b3b3'); gr.addColorStop(.6,'#f2737f'); gr.addColorStop(1,'#f28b8b'); g.fillStyle=gr; g.beginPath(); g.arc(128,128,110,0,7); g.fill();
  for(let i=0;i<120;i++){const a=R_()*7, r=rnd(18,60); g.fillStyle='#f7e7c4'; g.beginPath(); g.arc(128+Math.cos(a)*r,128+Math.sin(a)*r,2.4,0,7); g.fill();}});
const dragonTex=tex(256,256,(g,w,h)=>{g.fillStyle='#fbf5f1'; g.fillRect(0,0,w,h); speckle(g,w,h,60,['rgba(240,220,225,.6)'],6,18); speckle(g,w,h,170,['#111','#1c1c1c'],1.6,2.6);},{rep:[1,1]});
const pineTex=tex(256,256,(g,w,h)=>{g.fillStyle='#f4cf3a'; g.fillRect(0,0,w,h); for(let i=0;i<160;i++){g.strokeStyle=R_()<.5?'rgba(255,240,160,.5)':'rgba(200,150,20,.35)'; g.lineWidth=rnd(1,3); const x=R_()*w; g.beginPath(); g.moveTo(x,0); g.lineTo(x+rnd(-8,8),h); g.stroke();}});
const mangoTex=tex(256,256,(g,w,h)=>{g.fillStyle='#ffa214'; g.fillRect(0,0,w,h); for(let i=0;i<90;i++){g.strokeStyle=R_()<.5?'rgba(255,200,80,.45)':'rgba(230,110,0,.35)'; g.lineWidth=rnd(1,3.5); const y=R_()*h; g.beginPath(); g.moveTo(0,y); g.bezierCurveTo(80,y+rnd(-10,10),160,y+rnd(-10,10),w,y+rnd(-6,6)); g.stroke();}});
const almondTex=tex(128,128,(g,w,h)=>{g.fillStyle='#b9814e'; g.fillRect(0,0,w,h); for(let i=0;i<40;i++){g.strokeStyle=R_()<.5?'rgba(80,40,15,.35)':'rgba(220,170,120,.3)'; g.lineWidth=rnd(1,2.5); const x=R_()*w; g.beginPath(); g.moveTo(x,0); g.lineTo(x+rnd(-5,5),h); g.stroke();}});
const granolaTex=tex(128,128,(g,w,h)=>{g.fillStyle='#c48d47'; g.fillRect(0,0,w,h); speckle(g,w,h,160,['rgba(110,60,20,.4)','rgba(240,200,140,.4)','rgba(150,90,40,.5)'],2,7);},{rep:[2,2]});

const P=(o)=>new THREE.MeshPhysicalMaterial(o);
const mats={
  bananaSide:P({color:'#efd98f',roughness:.55}), bananaTop:P({map:bananaTop,roughness:.42,clearcoat:.25,sheen:.3}),
  strawSkin:P({map:strawSkin,bumpMap:strawSkin,bumpScale:.6,roughness:.3,clearcoat:.7,clearcoatRoughness:.2}), strawCut:P({map:strawCut,roughness:.35,clearcoat:.5}),
  blue:[P({color:'#2e3a7a',roughness:.55,sheen:1,sheenColor:new THREE.Color('#9fb4e8'),sheenRoughness:.5}),P({color:'#243068',roughness:.5,sheen:1,sheenColor:new THREE.Color('#a9b9ec'),sheenRoughness:.45}),P({color:'#3a3f86',roughness:.6,sheen:.8,sheenColor:new THREE.Color('#c1cdf4')})],
  crown:P({color:'#14122a',roughness:.8}),
  mango:P({map:mangoTex,roughness:.28,clearcoat:.8,clearcoatRoughness:.15}),
  pine:P({map:pineTex,bumpMap:pineTex,bumpScale:.4,roughness:.32,clearcoat:.6}),
  gran:[P({map:granolaTex,bumpMap:granolaTex,bumpScale:1.2,roughness:.85,color:'#ffffff'}),P({map:granolaTex,bumpMap:granolaTex,bumpScale:1.2,roughness:.85,color:'#d9b48a'}),P({map:granolaTex,bumpMap:granolaTex,bumpScale:1.2,roughness:.8,color:'#a8784e'})],
  oat:P({color:'#e8cf9a',roughness:.75}),
  almond:P({map:almondTex,bumpMap:almondTex,bumpScale:.8,roughness:.6}), cashew:P({color:'#efdcb4',roughness:.6}), raisin:P({color:'#3a1410',roughness:.35,clearcoat:.5}), pista:P({color:'#8fb35a',roughness:.55}),
  jamun:P({color:'#2a0b33',roughness:.18,clearcoat:1,clearcoatRoughness:.08,sheen:.6,sheenColor:new THREE.Color('#7a5a9a')}),
  chikuSide:P({color:'#7a4c26',roughness:.7}), chikuTop:P({map:chikuTop,roughness:.45,clearcoat:.3}),
  figSkin:P({color:'#4b1a3a',roughness:.45,clearcoat:.4}), figCut:P({map:figCut,roughness:.4,clearcoat:.4}),
  dragon:P({map:dragonTex,roughness:.35,clearcoat:.5}),
  guavaSide:P({color:'#8fb344',roughness:.6}), guavaTop:P({map:guavaTop,roughness:.4,clearcoat:.35}),
  nib:P({color:'#2b150c',roughness:.6}), date:P({color:'#4a2412',roughness:.35,clearcoat:.6}),
  compote:P({color:'#3e1650',roughness:.15,clearcoat:1,clearcoatRoughness:.05})
};
/* geometries */
const GEO={
  banana:(()=>{const g=new THREE.CylinderGeometry(.18,.18,.06,32,1); const p=g.attributes.position; for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z); if(r>.1){const a=Math.atan2(z,x); const k=1+.04*Math.sin(a*5)+.02*Math.sin(a*11); p.setX(i,x*k); p.setZ(i,z*k);}} g.computeVertexNormals(); return g;})(),
  chiku:new THREE.CylinderGeometry(.17,.17,.055,32,1),
  guava:new THREE.CylinderGeometry(.2,.2,.05,32,1),
  blue:deform(new THREE.SphereGeometry(.078,24,18),.006,40), crown:new THREE.TorusGeometry(.024,.009,6,14),
  mango:roundBox(.19,.16,.18,.035), pine:roundBox(.2,.13,.15,.03), dragon:roundBox(.18,.16,.18,.04),
  gran:[deform(new THREE.IcosahedronGeometry(.05,1),.018,40),deform(new THREE.IcosahedronGeometry(.042,1),.016,55),deform(new THREE.IcosahedronGeometry(.06,1),.02,30)],
  oat:new THREE.SphereGeometry(.05,12,8), almond:new THREE.SphereGeometry(.07,18,12), cashew:new THREE.TorusGeometry(.04,.021,10,18,Math.PI*1.15),
  raisin:deform(new THREE.SphereGeometry(.04,14,10),.012,60), pista:deform(new THREE.IcosahedronGeometry(.025,0),.006,80),
  jamun:new THREE.SphereGeometry(.1,24,18), nib:deform(new THREE.IcosahedronGeometry(.026,0),.008,70),
  date:deform(new THREE.SphereGeometry(.09,18,12),.01,50), compote:deform(new THREE.SphereGeometry(.4,32,16,0,Math.PI*2,0,Math.PI/2),.04,9)
};
/* halved fruit (strawberry / fig): half body + textured cut face, cut face up */
function halfFruit(r,len,taper,skin,cut){
  const prof=t=>{const y=-len+t*2*len; const u=(y+len)/(2*len); const w=r*Math.sin(Math.PI*Math.pow(u,taper))*(u<.12?Math.pow(u/.12,.5):1); return [w,y];};
  const body=new THREE.SphereGeometry(1,28,18,0,Math.PI); const p=body.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i); const u=(y+1)/2; const [w]=prof(u); const f=w/r; p.setXYZ(i,x*r*f,y*len,z*r*f);}
  body.computeVertexNormals();
  const shape=new THREE.Shape(); const N=40; const pts=[];
  for(let i=0;i<=N;i++){const [w,y]=prof(i/N); pts.push([w,y]);}
  shape.moveTo(0,pts[0][1]); pts.forEach(([w,y])=>shape.lineTo(w,y)); for(let i=N;i>=0;i--) shape.lineTo(-pts[i][0],pts[i][1]);
  const face=new THREE.ShapeGeometry(shape,1); const fp=face.attributes.position, uv=face.attributes.uv;
  for(let i=0;i<fp.count;i++){uv.setXY(i,fp.getX(i)/(2*r)+.5,(fp.getY(i)+len)/(2*len));}
  const g=new THREE.Group(); const b=new THREE.Mesh(body,skin); const f=new THREE.Mesh(face,cut); f.rotation.y=Math.PI; f.position.z=.001;
  b.castShadow=f.castShadow=true; b.receiveShadow=true; g.add(b); g.add(f);
  g.rotation.x=Math.PI/2; /* body below, face up */
  const w=new THREE.Group(); w.add(g); return w;
}
function shadowy(o){o.traverse(m=>{if(m.isMesh){m.castShadow=true; m.receiveShadow=true;}}); return o;}
function make(type){
  const g=new THREE.Group(); let m;
  switch(type){
    case 'banana': m=new THREE.Mesh(GEO.banana,[mats.bananaSide,mats.bananaTop,mats.bananaTop]); m.rotation.set(rnd(-.22,.22),rnd(0,6),rnd(-.22,.22)); g.add(m); g.userData.h=.035; break;
    case 'strawberry': m=halfFruit(.12,.15,.8,mats.strawSkin,mats.strawCut); m.rotation.y=rnd(-.5,.5)+Math.PI/2; m.rotation.z=rnd(-.12,.12); g.add(m); g.userData.h=.0; break;
    case 'blueberry': m=new THREE.Mesh(GEO.blue,mats.blue[(R_()*3)|0]); m.scale.set(1,.86,1); g.add(m); {const c=new THREE.Mesh(GEO.crown,mats.crown); c.rotation.x=Math.PI/2+rnd(-.5,.5); c.position.y=.064; g.add(c);} g.rotation.set(rnd(-.8,.8),0,rnd(-.8,.8)); g.userData.h=.06; break;
    case 'mango': m=new THREE.Mesh(GEO.mango,mats.mango); m.rotation.set(rnd(-.35,.35),rnd(0,3),rnd(-.35,.35)); g.add(m); g.userData.h=.07; break;
    case 'pineapple': m=new THREE.Mesh(GEO.pine,mats.pine); m.rotation.set(rnd(-.3,.3),rnd(0,3),rnd(-.3,.3)); g.add(m); g.userData.h=.06; break;
    case 'granola': {const k=4+((R_()*4)|0); for(let i=0;i<k;i++){m=new THREE.Mesh(GEO.gran[(R_()*3)|0],mats.gran[(R_()*3)|0]); m.position.set(rnd(-.08,.08),rnd(0,.05),rnd(-.08,.08)); m.rotation.set(rnd(0,6),rnd(0,6),0); m.scale.setScalar(rnd(.75,1.25)); g.add(m);}
      for(let i=0;i<2;i++){m=new THREE.Mesh(GEO.oat,mats.oat); m.scale.set(1,.22,.75); m.position.set(rnd(-.09,.09),rnd(.02,.06),rnd(-.09,.09)); m.rotation.set(rnd(-.6,.6),rnd(0,6),rnd(-.6,.6)); g.add(m);} g.userData.h=.035; break;}
    case 'dryfruit': {const r=R_(); if(r<.38){m=new THREE.Mesh(GEO.almond,mats.almond); m.scale.set(1,.42,.62);} else if(r<.6){m=new THREE.Mesh(GEO.cashew,mats.cashew); m.rotation.x=Math.PI/2;} else if(r<.85){m=new THREE.Mesh(GEO.raisin,mats.raisin); m.scale.set(.85,.55,1.05);} else m=new THREE.Mesh(GEO.pista,mats.pista);
      m.rotation.y=rnd(0,6); g.add(m); g.userData.h=.03; break;}
    case 'jamun': m=new THREE.Mesh(GEO.jamun,mats.jamun); m.scale.set(1.3,.85,.9); m.rotation.y=rnd(0,6); g.add(m); g.userData.h=.075; break;
    case 'chiku': m=new THREE.Mesh(GEO.chiku,[mats.chikuSide,mats.chikuTop,mats.chikuTop]); m.rotation.set(rnd(-.2,.2),rnd(0,6),rnd(-.2,.2)); g.add(m); g.userData.h=.03; break;
    case 'fig': m=halfFruit(.15,.16,.55,mats.figSkin,mats.figCut); m.rotation.y=rnd(0,6); g.add(m); g.userData.h=.0; break;
    case 'dragon': m=new THREE.Mesh(GEO.dragon,mats.dragon); m.rotation.set(rnd(-.3,.3),rnd(0,3),rnd(-.3,.3)); g.add(m); g.userData.h=.07; break;
    case 'guava': m=new THREE.Mesh(GEO.guava,[mats.guavaSide,mats.guavaTop,mats.guavaTop]); m.rotation.set(rnd(-.2,.2),rnd(0,6),rnd(-.2,.2)); g.add(m); g.userData.h=.03; break;
    case 'nibs': m=new THREE.Mesh(GEO.nib,mats.nib); m.rotation.set(rnd(0,6),rnd(0,6),0); g.add(m); g.userData.h=.02; break;
    case 'nuts': return make('dryfruit');
    case 'dates': m=new THREE.Mesh(GEO.date,mats.date); m.scale.set(1,.5,.55); m.rotation.y=rnd(0,6); g.add(m); g.userData.h=.04; break;
  }
  return shadowy(g);
}
const scatter=new Set(['granola','dryfruit','nibs']);
const builds=BOWLS.map(b=>{
  const grp=new THREE.Group(); grp.visible=false; bowlGroup.add(grp);
  const n=b.rows.length, span=.98, items=[];
  b.rows.forEach(([type,count],ri)=>{
    const zc=n===1?0:-span+ri*(2*span/(n-1)); const w=Math.sqrt(Math.max(1.3*1.3-zc*zc,.1));
    for(let k=0;k<count;k++){
      let x,z;
      if(scatter.has(type)){x=rnd(-w+.12,w-.12); z=zc+rnd(-.2,.2);}
      else{x=count===1?0:(-w+.2)+k*((2*w-.4)/(count-1))+rnd(-.02,.02); z=zc+rnd(-.05,.05); if(type==='blueberry') z+=(k%2?.085:-.085);}
      if(Math.hypot(x,z)>1.33) continue;
      const t=make(type); const y=domeY(x,z)+t.userData.h*1.22; t.position.set(x,y,z);
      t.userData.rest=y; t.userData.row=ri; t.userData.slot=scatter.has(type)?R_():k/Math.max(count-1,1);
      t.userData.rx=t.rotation.x; t.userData.rz=t.rotation.z; t.userData.tx=rnd(-3,3); t.userData.tz=rnd(-3,3);
      grp.add(t); items.push(t);
    }
  });
  return {grp,items,rows:n};
});

/* ---------- shake cup with straw ---------- */
const cupGroup=new THREE.Group(); cupGroup.visible=false; spinner.add(cupGroup);
const liquidMat=new THREE.MeshPhysicalMaterial({color:'#F6BF2E',roughness:.32,clearcoat:.5,envMapIntensity:.6});
const cupTop=new THREE.Group();
const liquid=new THREE.Mesh(new THREE.CylinderGeometry(.79,.585,2.05,64),liquidMat); liquid.castShadow=true;
(function(){
  const pts=[new THREE.Vector2(.001,-1.26),new THREE.Vector2(.6,-1.26),new THREE.Vector2(.64,-1.22),new THREE.Vector2(.86,1.15),new THREE.Vector2(.9,1.19)];
  const cup=new THREE.Mesh(new THREE.LatheGeometry(pts,96),new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:.92,thickness:.08,roughness:.06,ior:1.45,transparent:true,opacity:.6,side:THREE.DoubleSide,depthWrite:false}));
  cup.renderOrder=2; cupGroup.add(cup); cupGroup.add(liquid); cupGroup.add(cupTop);
  const stripe=tex(64,256,(g,w,h)=>{g.fillStyle='#fff'; g.fillRect(0,0,w,h); g.fillStyle='#FF6FAE'; for(let y=-64;y<h+64;y+=40){g.beginPath(); g.moveTo(0,y); g.lineTo(w,y+30); g.lineTo(w,y+48); g.lineTo(0,y+18); g.fill();}},{rep:[1,3]});
  const straw=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,3.1,24,1,true),new THREE.MeshPhysicalMaterial({map:stripe,roughness:.3,clearcoat:.6,side:THREE.DoubleSide}));
  straw.position.set(.25,1.0,-.1); straw.rotation.z=-.22; straw.castShadow=true; cupGroup.add(straw);
  cupGroup.position.y=-.32; cupGroup.scale.setScalar(.85);
})();
function setLiquid(t){const s=Math.max(t,.001); liquid.scale.set(.74+.26*s,s,.74+.26*s); liquid.position.y=-1.235+2.05*s/2; cupTop.position.y=(-1.235+2.05*s)-.815; cupTop.visible=t>.92;}
function buildCupTop(s){
  cupTop.clear(); const y=.815;
  if(s.top==='compote'){const d=new THREE.Mesh(GEO.compote,mats.compote); d.scale.set(1,.45,1); d.position.y=y; cupTop.add(shadowy(d));
    for(let i=0;i<8;i++){const b=make('blueberry'); const a=i/8*Math.PI*2; b.position.set(Math.cos(a)*.5,y+.06,Math.sin(a)*.5); cupTop.add(b);}}
  else{const type=s.top,count=type==='banana'?7:type==='dates'?8:26;
    for(let i=0;i<count;i++){const t=make(type); const a=R_()*Math.PI*2,r=type==='banana'?.45:Math.sqrt(R_())*.62; t.position.set(Math.cos(type==='banana'?i/7*6.28:a)*r,y+t.userData.h,Math.sin(type==='banana'?i/7*6.28:a)*r); cupTop.add(t);}}
}
let shake=SHAKES[1], pourStart=-1; buildCupTop(shake); liquidMat.color.set(shake.color);

/* ---------- choreography ---------- */
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const easeOut=t=>1-Math.pow(1-t,3), easeInOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function bowlState(i,p){
  /* .03-.2 pour, .2-.7 toppings fall row by row, .7-.9 hero hold, .9-1 lift off for the next stop */
  return {i,p,fill:easeInOut(clamp((p-.03)/.17))*(1-easeInOut(clamp((p-.92)/.08))),
    stream:p>.02&&p<.215?Math.min(clamp((p-.02)/.03),1-clamp((p-.19)/.025)):0,
    drop:clamp((p-.2)/.5), lift:clamp((p-.9)/.1), b:builds[i]};
}
function applyBowl(st,now){
  builds.forEach((x,j)=>x.grp.visible=j===st.i);
  const col=BOWLS[st.i].base; smoothieMat.color.set(col); streamMat.color.set(col);
  setFill(st.fill,-st.fill*2.2);
  const surf=-1.45+(TOP_FULL+1.45)*st.fill;
  setStream(st.stream,surf,now);
  const n=st.b.rows;
  st.b.items.forEach(t=>{
    const u=t.userData, w=1/n;
    let lt=clamp((st.drop-u.row*w-u.slot*w*.5)/(w*.62));
    if(reduce) lt=lt>0?1:0;
    const shown=lt>0&&st.lift<1; t.visible=shown; if(!shown) return;
    const fallT=clamp(lt/.72), settle=clamp((lt-.72)/.28);
    const h=(1-fallT*fallT)*2.6;                         /* gravity: slow start, fast finish */
    const squash=settle>0&&settle<1?Math.sin(settle*Math.PI)*(1-settle*.4):0;
    const lift=easeInOut(st.lift);
    t.position.y=u.rest+h+lift*1.8;
    t.rotation.x=u.rx+(1-fallT)*u.tx; t.rotation.z=u.rz+(1-fallT)*u.tz;
    const s=(1-lift)*1.22;
    t.scale.set(s*(1+.1*squash),s*(1-.18*squash),s*(1+.1*squash));
  });
}

let mode='hero', drag=null, dragRot=0, vel=0, moved=0;
const target={x:0,y:-1.6,s:.68,cam:0}, pos={x:0,y:-1.6,s:.68,cam:0};
let spinBase=0, curBowl={i:2,p:.8}, quiz={i:-1,start:0};
function narrow(){return innerWidth<=760;}
const sections=[...document.querySelectorAll('[data-scene]')];
function readScroll(){
  const vh=innerHeight, mid=scrollY+vh*.5; let idx=0; sections.forEach((s,i)=>{if(s.offsetTop<=mid) idx=i;});
  const sc=JSON.parse(sections[idx].dataset.scene); mode=sc.mode; const n=narrow();
  target.cam=0;
  if(mode==='hero'){curBowl={i:2,p:.8}; target.x=0; target.y=n?-.35:-1.62; target.s=n?.58:.68; spinBase=scrollY*.002;}
  else if(mode==='bowl'){const el=sections[idx]; const p=clamp((scrollY-el.offsetTop)/(el.offsetHeight-vh)); curBowl={i:sc.index,p};
    target.x=n?0:(sc.index%2?-1.75:1.75); target.y=n?1.45:-.1; target.s=n?.62:.86; target.cam=p>.68&&p<.92?1:0;
    spinBase=sc.index*1.3+p*Math.PI*1.15;
    strip.querySelectorAll('a').forEach(a=>a.setAttribute('aria-current',String(+a.dataset.i===sc.index)));}
  else if(mode==='cup'){target.x=n?0:1.75; target.y=n?1.35:0; target.s=n?.62:.9; spinBase=scrollY*.0015;}
  else if(mode==='quiz'){target.x=n?0:1.75; target.y=n?1.4:-.1; target.s=n?.6:.86; spinBase=scrollY*.0015;}
  else target.s=0;
  strip.classList.toggle('on',mode==='bowl');
}
addEventListener('scroll',readScroll,{passive:true});

/* shakes */
shakeList.addEventListener('click',e=>{const btn=e.target.closest('button'); if(!btn) return; shake=SHAKES.find(s=>s.id===btn.dataset.id);
  shakeList.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn))); buildCupTop(shake); liquidMat.color.set(shake.color); pourStart=reduce?-1:performance.now();});

/* smooch: hearts from the bowl's position on screen */
const vtmp=new THREE.Vector3();
function bowlScreen(){vtmp.set(0,0,0); holder.localToWorld(vtmp); vtmp.y+=.2; vtmp.project(camera); return [(vtmp.x*.5+.5)*innerWidth,(-vtmp.y*.5+.5)*innerHeight];}
function smooch(x,y){const [bx,by]=x==null?bowlScreen():[x,y]; hearts(bx,by); smooches++; try{localStorage.setItem('smoochy-smooches',smooches);}catch(e){} showSmooches();}
document.addEventListener('click',e=>{if(e.target.closest('[data-kiss]')) smooch();});

canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY}; moved=0; canvas.classList.add('dragging'); canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!drag)return; const dx=e.clientX-drag.x; drag.x=e.clientX; moved+=Math.abs(dx); dragRot+=dx*.01; vel=dx*.01;});
canvas.addEventListener('pointerup',e=>{if(drag&&moved<6&&holder.visible){const [bx,by]=bowlScreen(); if(Math.hypot(e.clientX-bx,e.clientY-by)<innerWidth*.18) smooch(e.clientX,e.clientY);} drag=null; canvas.classList.remove('dragging');});
canvas.addEventListener('pointercancel',()=>{drag=null; canvas.classList.remove('dragging');});

/* quiz */
const scores={q1:{beach:['maldives','santorini'],city:['manhattan','rio'],cosy:['bali','capadoccia']},q2:{mango:['maldives','santorini'],berry:['manhattan','bali'],jamun:['bombay','goa'],dragon:['rio','goa']},q3:{sunny:['santorini','maldives','goa'],main:['manhattan','rio'],soft:['bali','capadoccia','bombay']}};
const why={maldives:'easy, sunny, never regrets a decision.',santorini:'bright, a little tangy, first one at the beach.',manhattan:'big city energy. you have plans after this.',bombay:'desi at heart, deep purple aura.',capadoccia:'soft life, slow mornings, fig & honey.',rio:'loud, pink and the life of the party.',goa:'susegad. you don\'t rush anything.',bali:'chocolate first, questions never.'};
const form=document.getElementById('quizform'), result=document.getElementById('result'); let match=null;
form.addEventListener('submit',e=>{e.preventDefault(); const d=new FormData(form); const miss=['q1','q2','q3'].filter(q=>!d.get(q)); const st=document.getElementById('quiz-status');
  if(miss.length){st.textContent=`answer all three first (${3-miss.length} of 3 done)`; return;} st.textContent='';
  const tally={}; ['q1','q2','q3'].forEach(q=>scores[q][d.get(q)].forEach((id,r)=>tally[id]=(tally[id]||0)+(r===0?2:1)));
  match=Object.entries(tally).sort((a,b)=>b[1]-a[1])[0][0]; const i=BOWLS.findIndex(b=>b.id===match);
  document.getElementById('r-name').textContent=`you're a ${BOWLS[i].name}`; document.getElementById('r-why').textContent=why[match];
  document.getElementById('copy-status').textContent=''; result.hidden=false; quiz={i,start:performance.now()};});
document.getElementById('copy').addEventListener('click',async()=>{const b=BOWLS.find(x=>x.id===match); const msg=`just found out i'm a ${b.name} bowl at Smoochy Bowls, Jayanagar 💋 you're my bowl twin. we're going. @smoochybowls`; const s=document.getElementById('copy-status');
  try{await navigator.clipboard.writeText(msg); s.textContent='copied. paste it in your story and tag the bestie.';}catch(e){s.textContent=msg;}});
document.getElementById('retry').addEventListener('click',()=>{form.reset(); result.hidden=true; quiz={i:-1,start:0}; form.querySelector('input').focus();});


/* ---------- post-processing ---------- */
const composer=new EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType});
composer.addPass(new RenderPass(scene,camera));
const ao=new N8AOPostPass(scene,camera,innerWidth,innerHeight);
Object.assign(ao.configuration,{aoRadius:.45,distanceFalloff:.6,intensity:2.6,color:new THREE.Color('#3E1F14'),halfRes:true,denoiseSamples:8,denoiseRadius:10,gammaCorrection:false});
composer.addPass(ao);
const bloom=new BloomEffect({intensity:.35,luminanceThreshold:.82,luminanceSmoothing:.2,mipmapBlur:true});
const dof=new DepthOfFieldEffect(camera,{worldFocusDistance:7,worldFocusRange:2.4,bokehScale:0});
const vignette=new VignetteEffect({offset:.32,darkness:.28});
const tone=new ToneMappingEffect({mode:ToneMappingMode.NEUTRAL});
composer.addPass(new EffectPass(camera,dof,bloom,vignette,tone));
composer.addPass(new EffectPass(camera,new SMAAEffect({preset:SMAAPreset.HIGH})));

function resize(){renderer.setSize(innerWidth,innerHeight,false); composer.setSize(innerWidth,innerHeight); camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); readScroll();}
addEventListener('resize',resize); resize(); Object.assign(pos,target);

/* ---------- smooth scroll ---------- */
let lenis=null;
if(!reduce){
  lenis=new Lenis({lerp:.085,smoothWheel:true});
  lenis.on('scroll',()=>{ScrollTrigger.update(); readScroll();});
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href'); const el=id.length>1&&document.querySelector(id); if(!el) return; e.preventDefault(); lenis.scrollTo(el,{duration:1.6});}));
}

/* ---------- sticker letters pop ---------- */
function split(el){const words=el.textContent.split(/(\s+)/); el.textContent=''; el.classList.add('split'); el.setAttribute('aria-label',words.join(''));
  words.forEach(w=>{ if(/^\s+$/.test(w)){el.appendChild(document.createTextNode(' ')); return;} const word=document.createElement('span'); word.style.display='inline-block'; word.setAttribute('aria-hidden','true');
    [...w].forEach(c=>{const s=document.createElement('span'); s.className='ch'; s.textContent=c; word.appendChild(s);}); el.appendChild(word);}); return el.querySelectorAll('.ch');}
if(!reduce){
  document.querySelectorAll('.hero h1 span').forEach((s,i)=>{const ch=split(s); gsap.from(ch,{yPercent:120,rotate:()=>gsap.utils.random(-25,25),scale:.4,opacity:0,duration:.9,ease:'back.out(2.2)',stagger:.035,delay:.15+i*.25});});
  gsap.from('.hero .sub',{y:24,opacity:0,duration:.8,delay:.9,ease:'power3.out'});
  gsap.from('.hero .float',{scale:0,rotate:-40,duration:.7,ease:'back.out(2.5)',stagger:.12,delay:1.1});
  document.querySelectorAll('.dest').forEach(d=>{const ch=split(d);
    gsap.from(ch,{yPercent:110,scale:.3,rotate:()=>gsap.utils.random(-30,30),opacity:0,duration:.7,ease:'back.out(2.4)',stagger:.04,scrollTrigger:{trigger:d.closest('section'),start:'top 65%',toggleActions:'play none none reverse'}});});
  document.querySelectorAll('.card,.quizcard,.board').forEach(c=>gsap.from(c,{y:60,rotate:c.closest('.flip')?2.5:-2.5,opacity:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 92%',toggleActions:'play none none reverse'}}));
}

/* ---------- render loop ---------- */
let last=performance.now(), idle=0;
function tick(now){
  if(lenis) lenis.raf(now);
  const dt=Math.min((now-last)/1000,.05); last=now;
  const k=reduce?1:1-Math.pow(.002,dt);
  pos.x+=(target.x-pos.x)*k; pos.y+=(target.y-pos.y)*k; pos.s+=(target.s-pos.s)*k; pos.cam+=(target.cam-pos.cam)*(reduce?1:1-Math.pow(.05,dt));
  const n=narrow();
  const cz=(n?8.6:7.0)-pos.cam*1.1, cy=(n?3.9:3.3)+pos.cam*.35;
  camera.position.set(pos.cam*pos.x*.25,cy,cz); camera.lookAt(pos.cam*pos.x*.3,n?.55:-.3,0);
  bowlGroup.visible=mode==='hero'||mode==='bowl'||mode==='quiz'; cupGroup.visible=mode==='cup';
  if(mode==='hero'||mode==='bowl') applyBowl(bowlState(curBowl.i,curBowl.p),now);
  else if(mode==='quiz'){ if(quiz.i<0) applyBowl({...bowlState(0,0),fill:0,stream:0},now); else {const p=reduce?.8:Math.min(.8,(now-quiz.start)/3200); applyBowl(bowlState(quiz.i,p),now);} }
  if(mode==='cup'){ if(pourStart>0){const t=clamp((now-pourStart)/1000); setLiquid(easeOut(t)); if(t>=1) pourStart=-1;} else setLiquid(1); stream.visible=false; splash.visible=false; }
  if(!bowlGroup.visible){stream.visible=false; splash.visible=false;}
  if(!drag){vel*=Math.pow(.05,dt); dragRot+=vel*dt*30;}
  if(!reduce) idle+=dt*.1;
  spinner.rotation.y=spinBase+idle+dragRot;
  holder.position.set(pos.x,pos.y+(reduce?0:Math.sin(now/1200)*.03),0);
  holder.scale.setScalar(Math.max(pos.s,.0001)); holder.visible=pos.s>.01;
  key.position.set(holder.position.x+3.5,7,4.5); key.target.position.copy(holder.position);
  /* focus pulls onto the bowl for the close-up */
  dof.cocMaterial.worldFocusDistance=camera.position.distanceTo(holder.position);
  dof.bokehScale=reduce?0:pos.cam*2.2;
  composer.render(dt);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
})();
