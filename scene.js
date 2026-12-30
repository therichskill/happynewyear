import * as THREE from "three";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";
import {Reflector} from "three/addons/objects/Reflector.js";
import {EffectComposer} from "three/addons/postprocessing/EffectComposer.js";
import {RenderPass} from "three/addons/postprocessing/RenderPass.js";
import {UnrealBloomPass} from "three/addons/postprocessing/UnrealBloomPass.js";
import {OutputPass} from "three/addons/postprocessing/OutputPass.js";

const r = new THREE.WebGLRenderer({antialias:true});
r.setPixelRatio(Math.min(devicePixelRatio,1.5));
r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFSoftShadowMap;
r.toneMapping=THREE.ACESFilmicToneMapping;
r.domElement.id="three"; document.body.prepend(r.domElement);
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x251149);
scene.fog=new THREE.Fog(0x251149,14,34);
const cam=new THREE.PerspectiveCamera(40,1,.1,60); cam.position.z=10;
scene.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;
const sun=new THREE.DirectionalLight(0xbfa8ff,1.4); sun.position.set(3,7,6);
sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); sun.shadow.radius=6; scene.add(sun);

const std=(color,metalness,roughness,extra)=>new THREE.MeshPhysicalMaterial({color,metalness,roughness,...extra});
const gold=std(0xffc766,1,.22), red=std(0xa01747,.6,.28,{clearcoat:1}), purple=std(0x5b2a9a,.6,.3,{clearcoat:1});
const paper=std(0xffa347,0,.75,{emissive:0xff7a1a,emissiveIntensity:.9,side:THREE.DoubleSide});
const glass=std(0xdde8ff,.35,.04,{transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide,clearcoat:1});
const wine=std(0xe8a92a,.35,.15,{emissive:0x4a2a00,clearcoat:1});

function mesh(g,geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=mat!==glass;g.add(m);return m}
const cyl=(a,b,h,open)=>new THREE.CylinderGeometry(a,b,h,40,1,open);
const lathe=pts=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),48);

const make={
 "🏮"(g){
  mesh(g,lathe([[.55,-1],[.75,-.6],[.88,.2],[.75,.85],[.4,1.05],[0,1.1]]),paper);
  mesh(g,new THREE.TorusGeometry(.55,.04,12,48),gold,0,-1).rotation.x=Math.PI/2;
  mesh(g,new THREE.SphereGeometry(.18,16,16),std(0xffffff,0,1,{emissive:0xffd27a,emissiveIntensity:4}),0,-.85);
  g.add(new THREE.PointLight(0xff9a3c,12,9));
 },
 "🚀"(g){
  mesh(g,cyl(.28,.28,1.3),Math.random()<.5?red:purple,0,.2);
  mesh(g,new THREE.ConeGeometry(.36,.6,40),gold,0,1.15);
  for(const y of [-.2,.25,.7]) mesh(g,new THREE.TorusGeometry(.29,.035,10,40),gold,0,y).rotation.x=Math.PI/2;
  mesh(g,cyl(.04,.04,1.4),std(0x8a5a2b,0,.6),0,-1.1);
 },
 "🎉"(g){
  mesh(g,cyl(.4,.4,1.9),purple); 
  for(const y of [-.8,-.3,.2,.7]) mesh(g,new THREE.TorusGeometry(.41,.07,12,40),gold,0,y).rotation.x=Math.PI/2+.3;
  mesh(g,cyl(.43,.43,.12),gold,0,1); g.rotation.z=-.3;
 },
 "🥂"(g){
  for(const s of [-1,1]){const w=new THREE.Group();w.position.x=s*.6;w.rotation.z=s*.12;g.add(w);
   w.userData.s=s;mesh(w,lathe([[.02,0],[.3,.15],[.4,.6],[.38,1.2]]),glass);
   mesh(w,lathe([[0,.05],[.26,.18],[.35,.6],[.34,.9],[0,.9]]),wine);
   mesh(w,cyl(.04,.04,1.1),gold,0,-.55); mesh(w,cyl(.34,.36,.05),gold,0,-1.12);mesh(w,new THREE.TorusGeometry(.38,.018,8,48),gold,0,1.2).rotation.x=Math.PI/2;}
 }
};

const mirror=new Reflector(new THREE.PlaneGeometry(60,30),{textureWidth:512,textureHeight:512,color:0x555066});
mirror.rotation.x=-Math.PI/2; scene.add(mirror);
const wet=new THREE.Mesh(mirror.geometry,std(0x1c0f3b,.2,.15,{transparent:true,opacity:.6}));
wet.rotation.x=-Math.PI/2; wet.receiveShadow=true; scene.add(wet);

const sky=[]; 
for(let i=0;i<14;i++){const g=new THREE.Group();make["🏮"](g);g.children.pop();g.scale.setScalar(.25);
 g.position.set((Math.random()-.5)*12,Math.random()*9-3,-4-Math.random()*8);scene.add(g);sky.push(g)}

const comp=new EffectComposer(r); comp.addPass(new RenderPass(scene,cam));
comp.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.9,.65,.8));
comp.addPass(new OutputPass());
let halfH=1;
function size(){r.setSize(innerWidth,innerHeight);comp.setSize(innerWidth,innerHeight);
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
 halfH=10*Math.tan(Math.PI*20/180);mirror.position.y=-halfH*.8;wet.position.y=mirror.position.y+.01}
addEventListener("resize",size); size();

const N=2500,P=new Float32Array(N*3),C=new Float32Array(N*3),part=[];
const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(P,3));geo.setAttribute("color",new THREE.BufferAttribute(C,3));
const pts=new THREE.Points(geo,new THREE.PointsMaterial({size:.09,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
pts.frustumCulled=false;scene.add(pts);
function emit(p,n,speed,hue,life,grav,up=0){for(let i=0;i<n;i++){const d=new THREE.Vector3().randomDirection().multiplyScalar(speed*(.3+Math.random()*.7));d.y+=up;
 part.push({p:p.clone(),v:d,c:new THREE.Color().setHSL(hue<0?Math.random():hue,1,.62).multiplyScalar(2.5),life,max:life,grav})}}
function particles(dt){while(part.length>N)part.shift();let k=0;
 for(let i=part.length-1;i>=0;i--){const a=part[i];a.life-=dt;if(a.life<=0){part.splice(i,1);continue}
  a.v.y-=a.grav*dt;a.v.multiplyScalar(Math.pow(.35,dt));a.p.addScaledVector(a.v,dt)}
 for(const a of part){const f=a.life/a.max;P.set([a.p.x,a.p.y,a.p.z],k*3);C.set([a.c.r*f,a.c.g*f,a.c.b*f],k*3);k++}
 geo.setDrawRange(0,k);geo.attributes.position.needsUpdate=true;geo.attributes.color.needsUpdate=true}
let ac;
function clink(){ac=ac||new AudioContext();for(const f of [2100,3150,4700]){const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.frequency.value=f;
 g.gain.setValueAtTime(.12,n);g.gain.exponentialRampToValueAtTime(.001,n+1.1);o.connect(g).connect(ac.destination);o.start();o.stop(n+1.2)}}
addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".obj"),g=b&&live.get(b);if(!g)return;
 const u=g.userData;if(u.t!==undefined&&(b.dataset.k==="🚀"||b.dataset.k==="🏮"))return;u.t=0;u.boom=u.hit=false;
 if(b.dataset.k==="🎉"){const top=g.position.clone();top.y+=g.scale.y*1.2;emit(top,260,4,-1,2.4,3,3)}},true);
// keyframes: [time, x, y, tilt]. x=.72, tilt=.30 par dono ke rim takrate hain
const RIGHT=[[0,1,0,0],[.35,1.2,.12,-.12],[.8,.72,.35,.3],[.95,.87,.37,.2],[1.12,.73,.35,.29],[1.7,.92,.22,.1],[2.5,1,0,0]];
const LEFT=[[0,1,0,0],[.45,1.25,.2,-.16],[.8,.72,.35,.3],[.98,.89,.33,.18],[1.12,.73,.35,.29],[1.85,.95,.16,.07],[2.7,1,0,0]];
function key(K,t){let i=1;while(i<K.length-1&&t>K[i][0])i++;const A=K[i-1],B=K[i];
 let f=Math.min(1,Math.max(0,(t-A[0])/(B[0]-A[0])));f=B[0]===.8?f*f*f:f*f*(3-2*f);
 return [1,2,3].map(n=>A[n]+(B[n]-A[n])*f)}
let last=0;
const live=new Map();
r.setAnimationLoop(t=>{
 const dt=Math.min((t-last)/1000,.05);last=t;
 const btns=new Set(document.querySelectorAll(".obj"));
 for(const [b,g] of live) if(!btns.has(b)){scene.remove(g);live.delete(b)}
 const unit=2*halfH/innerHeight;
 for(const b of btns){
  let g=live.get(b);
  if(!g){if(!make[b.dataset.k])continue;g=new THREE.Group();make[b.dataset.k](g);scene.add(g);live.set(b,g)}
  const q=b.getBoundingClientRect(),u=g.userData,k=b.dataset.k;
  const x=(q.left+q.width/2-innerWidth/2)*unit,y=(innerHeight/2-q.top-q.height/2)*unit,sc=q.height*unit/2.7;
  g.scale.setScalar(sc);
  if(u.t!==undefined)u.t+=dt;
  const a=u.t;
  if(k==="🏮"){const h=a===undefined?0:.5*a+1.4*a*a;
   g.position.set(x+Math.sin(t/700)*.12+(a?Math.sin(a*3)*.25:0),y+Math.sin(t/600)*.1+h,0);
   g.rotation.set(0,t/1800,Math.sin(t/900)*.07);
   if(a!==undefined&&Math.random()<.7)emit(new THREE.Vector3(g.position.x,g.position.y-sc,0),2,.4,.09,.9,1);}
  else if(k==="🚀"){
   const tl=+b.dataset.tilt||0,row=b.parentElement.getBoundingClientRect(),L=1.8*sc;
   const bx=(row.left+row.width/2-innerWidth/2)*unit,by=(innerHeight/2-row.bottom)*unit;
   const hx=bx-Math.sin(tl)*L,hy=by+Math.cos(tl)*L;
   if(a===undefined){g.visible=true;g.position.set(hx,hy,0);g.rotation.set(0,0,tl+Math.sin(t/500+tl*5)*.015)}
   else if(a<1){const rise=(halfH*.75-hy)*a*a;g.position.set(hx-Math.tan(tl)*rise+Math.sin(a*25)*.03,hy+rise,0);g.rotation.y+=dt*9;
    emit(new THREE.Vector3(g.position.x,g.position.y-sc*1.4,0),9,.9,.1,.55,3,-1.5)}
   else{g.visible=false;if(!u.boom){u.boom=true;const h=Math.random();emit(g.position,380,5,h,2,2);emit(g.position,220,3,(h+.5)%1,1.7,2)}}}
  else if(k==="🥂"){g.position.set(x,y,0);const T=a===undefined?0:a;
   if(a!==undefined&&a>=.8&&!u.hit){u.hit=true;clink();emit(new THREE.Vector3(x,y+sc*1.55,.3),170,2.6,.12,1.4,4,1)}
   for(const w of g.children){const s=w.userData.s,[px,py,tl]=key(s<0?LEFT:RIGHT,T);
    w.position.set(s*px,py+(a===undefined?Math.sin(t/600+s)*.03:0),0);w.rotation.z=s*tl;
    const d=T-.8;w.children[1].rotation.z=d>0?s*Math.sin(d*14)*Math.exp(-d*2.5)*.16:-s*tl*.4}}
  else{g.position.set(x,y,0);g.rotation.z=-.3+(a!==undefined&&a<.5?Math.sin(a*60)*.12:0);g.rotation.y=t/1200}
 }
 for(const g of sky){g.position.y+=.004;if(g.position.y>8)g.position.y=-4}
 particles(dt);comp.render();
});
document.body.classList.add("gl");
