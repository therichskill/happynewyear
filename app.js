// Photo link me bhejne ke liye apni Cloudinary details yahan daalo
const CLOUD = "";   // cloud name
const PRESET = "";  // unsigned upload preset

const FIELDS = [
 ["from","Aapka naam (From)",40,""],
 ["to","Partner ka naam (To)",40,""],
 ["intro","Pehli line",100,"I wanted to be the first one to wish you."],
 ["note","Love note",500,"Thank you for making 2026 so happy.\nLoving you is my favourite thing.\nIn 2027 I just want more of us."],
 ["w1","Wish 1 (Peace & Love)",100,"Peace and love, always"],
 ["w2","Wish 2 (Success & Health)",100,"Success in all you do"],
 ["w3","Wish 3 (Joy)",100,"Joy in every single day"],
 ["p1","Promise 1",80,"Choosing you, every day"],
 ["p2","Promise 2",80,"Listening to you, always"],
 ["p3","Promise 3",80,"Cheering loudest for you"],
 ["toast","Toast line",150,"And to every dream I have for us."],
 ["end","Aakhri love line",150,"Walking into 2027 by your side is the best thing on my list."]
];
const app = document.getElementById("app");
let data = {}, files = [], urls = [], step = 0;

function el(tag, text, cls, onclick){
  const e = document.createElement(tag);
  if(text) e.textContent = text;
  if(cls) e.className = cls;
  if(onclick) e.onclick = onclick;
  app.appendChild(e); return e;
}
const G='<svg viewBox="0 0 120 150"><defs><radialGradient id="l" cy=".8"><stop stop-color="#fff6c2"/><stop offset=".5" stop-color="#ffb23f"/><stop offset="1" stop-color="#c4531c"/></radialGradient><linearGradient id="g" x2="1"><stop stop-color="#8a5a12"/><stop offset=".4" stop-color="#ffe7a1"/><stop offset="1" stop-color="#9c6a18"/></linearGradient></defs>';
const glass=x=>`<g transform="translate(${x})"><path d="M-17 20H17Q20 72 0 78Q-20 72-17 20Z" fill="#fff2" stroke="#fff9"/><path d="M-17 36H17Q17 70 0 75Q-17 70-17 36Z" fill="url(#g)" opacity=".9"/><path d="M0 78V130M-16 132H16" stroke="#fffb" stroke-width="3"/><circle cx="-4" cy="58" r="2" fill="#fff"/><circle cx="5" cy="46" r="1.5" fill="#fff"/></g>`;
const ART={
"🏮":G+'<path d="M28 15Q60 0 92 15Q108 65 85 125H35Q12 65 28 15Z" fill="url(#l)"/><path d="M45 10Q35 65 48 125M75 10Q85 65 72 125" stroke="#a8441755" fill="none"/><path d="M60 80C30 60 45 38 60 54C75 38 90 60 60 80Z" fill="#d9482f"/><ellipse cx="60" cy="125" rx="25" ry="6" fill="#fff3b0"/></svg>',
"🚀":G+'<path d="M60 75V145" stroke="#c9944a" stroke-width="4"/><rect x="45" y="30" width="30" height="70" fill="#b3264f"/><path d="M45 50L75 38V50L45 62ZM45 76L75 64V76L45 88Z" fill="url(#g)"/><path d="M42 32L60 0L78 32Z" fill="url(#g)"/></svg>',
"🎉":G+'<g transform="rotate(18 60 80)"><rect x="42" y="30" width="36" height="100" rx="5" fill="url(#g)"/><path d="M42 55L78 40V55L42 70ZM42 95L78 80V95L42 110Z" fill="#5b2a86"/><ellipse cx="60" cy="30" rx="18" ry="5" fill="#3a1a10"/><path d="M60 130q-12 12 3 22" stroke="#eee" fill="none"/></g></svg>',
"🥂":G+glass(34)+glass(86)+'</svg>'};
const cv=document.body.appendChild(document.createElement("canvas"));cv.id="sky";
const cx=cv.getContext("2d");let W,H,parts=[];
const R=Math.random;
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();onresize=size;
const stars=Array.from({length:110},()=>[R(),R(),R()*1.6+.3,R()*7]);
const lamps=Array.from({length:9},()=>[R(),R(),R()*8+6]);
(function draw(t){
  cx.clearRect(0,0,W,H);
  for(const [x,y,r,p] of stars){cx.globalAlpha=.35+.65*Math.abs(Math.sin(t/900+p));cx.fillStyle="#fff";cx.beginPath();cx.arc(x*W,y*H,r,0,7);cx.fill()}
  cx.globalAlpha=.55;cx.shadowColor=cx.fillStyle="#ffad42";cx.shadowBlur=18;
  for(const [x,y,s] of lamps){const yy=((y*H-t*s/900)%(H+40)+H+40)%(H+40)-20;cx.fillRect(x*W+Math.sin(t/1500+s)*12,yy,s,s*1.3)}
  cx.shadowBlur=0;
  parts=parts.filter(p=>p.life>0);
  for(const p of parts){const ox=p.x,oy=p.y;p.x+=p.vx;p.y+=p.vy;p.vx*=.975;p.vy=p.vy*.975+.06;p.life-=.012;
    cx.globalAlpha=Math.max(p.life,0);cx.strokeStyle=p.c;cx.lineWidth=2.5;cx.beginPath();cx.moveTo(ox-p.vx*3,oy-p.vy*3);cx.lineTo(p.x,p.y);cx.stroke()}
  cx.globalAlpha=1;requestAnimationFrame(draw);
})(0);
function burst(hue){
  [0,350,700].forEach(d=>setTimeout(()=>{const x=W*(.2+R()*.6),y=H*(.15+R()*.3),h=hue??R()*360;
    for(let i=0;i<80;i++){const a=R()*6.28,v=1+R()*5;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,c:`hsl(${h+R()*40},100%,70%)`})}},d));
}
const audio=new Audio("song.mp3"),START=0;
audio.preload="auto";
const snd=document.body.appendChild(document.createElement("button"));snd.id="snd";snd.textContent="🔈 Music";
function toggle(){
  if(!audio.paused){audio.pause();return}
  if(audio.currentTime<START){if(audio.readyState)audio.currentTime=START;else audio.addEventListener("loadedmetadata",()=>audio.currentTime=START,{once:true})}
  audio.play().catch(()=>{});
}
snd.onclick=toggle;
audio.onplay=()=>snd.textContent="🔊 Music";audio.onpause=()=>snd.textContent="🔈 Music";
audio.onended=()=>{audio.currentTime=START;audio.play()};
const next = label => el("button",label,"",()=>{step++;play()});
function tapObject(icon, hint, done){
  const b=el("button",icon,"obj",()=>{b.onclick=null;done(b)});
  if(ART[icon]){b.innerHTML=ART[icon];b.dataset.k=icon}
  b.setAttribute("aria-label",hint);
  const h=el("p",hint); return h;
}
let run=0,startAt=0;
function play(){
  const me=++run, t0=Date.now(), d=data;
  const at=(s,f)=>setTimeout(()=>{if(me===run)f()},Math.max(0,s*1000-(Date.now()-t0)));
  const go=()=>{if(me!==run)return;run++;app.className="out";setTimeout(()=>{step++;play()},900)};
  const add=(s,tag,text,cls)=>at(s,()=>el(tag,text,"in "+(cls||"")));
  const type=(s,tag,text,cls)=>at(s,()=>{const e=el(tag,"",cls);let i=0;const tick=()=>{if(me!==run)return;e.textContent=text.slice(0,++i);if(i<text.length)setTimeout(tick,55)};tick()});
  const button=(s,label)=>at(s,()=>el("button",label,"in",go));
  const obj=(icon,label,fn,parent)=>{const b=document.createElement("button");b.className="obj";b.innerHTML=ART[icon];b.dataset.k=icon;b.setAttribute("aria-label",label);b.onclick=()=>fn(b);(parent||app).appendChild(b);return b};
  app.innerHTML="";app.className="";scrollTo(0,0);
  const now=()=>(Date.now()-t0)/1000, leave=(min,wait)=>at(Math.max(min,now()+wait),go);
  [()=>{ if(audio.paused)toggle();
     add(.3,"p","From "+d.from,"gold"); add(1,"h1","Happy New Year,"); type(2.2,"em",d.to,"big"); type(3.8,"p",d.intro); button(8,"See how I'm wishing you"); },
   ()=>{ add(.3,"h2","I wrote you something"); let done=false;
     const fly=b=>{if(done)return;done=true;b.classList.add("fly")};
     obj("🏮","Lantern udao",b=>{if(done)return;fly(b);leave(8,2.5)}); add(1.5,"p","Lantern pe tap karo ✨"); },
   ()=>{ add(.3,"h2","A note for you"); const lines=d.note.split("\n").filter(Boolean);
     lines.forEach((l,i)=>add(1.2+i*5/lines.length,"p",l)); add(6.5,"em","— "+d.from); add(7.5,"p","P.S. I sent three more wishes up with it, just for you.","gold"); button(10,"Read my wishes"); },
   ()=>{ const line=el("h1","","wishline"),row=el("div","","row");let n=0,shownN=0,free=0;
     const show=()=>{const k=++shownN,h=[330,45,265][k-1];burst(h);line.classList.add("gone");
       setTimeout(()=>{if(me!==run)return;line.textContent="";line.style.setProperty("--h",h);line.classList.remove("gone");
         (d["w"+k]||"").split(" ").forEach((w,i)=>{const sp=document.createElement("span");sp.textContent=w;sp.style.animationDelay=i*.18+"s";line.append(sp," ")});
         if(k===3)leave(13.5,4)},550)};
     const fire=b=>{if(b.done)return;b.done=true;b.classList.add("fly");const T=Math.max(now()+1,free);free=T+2.4;at(T,show)};
     row.classList.add("bunch");[0,1,2].forEach(i=>obj("🚀","Rocket udao",fire,row).dataset.tilt=.34*(1-i));
     add(.5,"p","Har rocket ko tap karo"); },
   ()=>{ add(.3,"h2","What I promise you"); add(.8,"em","in 2027"); const c=el("div","♥","card");let n=0,last=0;
     const next=()=>{if(n>2||Date.now()-last<2500)return;last=Date.now();burst();c.textContent=d["p"+(++n)];c.className="card flip";void c.offsetWidth};
     obj("🎉","Cracker phodo",()=>{next();if(n===3){n=4;at(Math.max(13,now()+2),()=>el("button","My toast to you","in",go))}}); add(1.5,"p","Cracker pe 3 baar tap karo"); },
   ()=>{ let done=false; obj("🥂","Cheers",()=>{if(done)return;done=true;const t=now();
       add(t+1.2,"h2","My first toast of 2027"); add(t+2,"em","is to you, "+d.to+"."); add(t+3,"p",d.toast); leave(9,6)});
     add(1,"p","Cheers karne ke liye tap karo"); },
   ()=>{ add(.3,"p","What I'm manifesting","gold"); add(.6,"h2","More of these, in 2027");
     const stage=document.createElement("div"),box=document.createElement("div");stage.className="stage";box.className="polas";at(.9,()=>app.append(stage,box));
     const hint=document.createElement("p");hint.textContent="Lantern pe tap karke photo dekho ✨";
     const lantern=k=>{if(k>2)return leave(21,2);stage.innerHTML="";let done=false;
       obj("🏮","Photo kholo",()=>{if(done)return;done=true;at(now()+1.3,()=>{stage.innerHTML="";const u=urls[k],e=document.createElement(u?"img":"div");if(u){e.src=u;e.alt="Our photo"}else e.textContent="♥";e.className="pola pop";stage.appendChild(e);burst();
         at(now()+4.5,()=>{e.className="pola small";box.appendChild(e);lantern(k+1)})})},stage).classList.add("in")};
     at(1.2,()=>{lantern(0);app.appendChild(hint)}); },
   ()=>{ ["Every wish,","every promise,","every dream,","every moment…"].forEach((l,i)=>add(.4+i*1.3,"em",l));
     add(6,"p","…and they all lead back to you."); at(9,()=>{app.innerHTML="";el("p","…and they all lead back to you.")});
     add(10,"h1","You are my 2027.","glow"); add(11.5,"em","You are my love.","big"); add(13,"p",d.end); add(14,"em","— "+d.from);
     [10,12,14,17,20].forEach(s=>at(s,burst));
     at(16,()=>{el("button","Dobara dekho","in",()=>{step=0;play()});if(!location.hash){el("button","Link aur QR banao","in",()=>{startAt=3;editor()});el("button","Edit karo","in",editor)}}); }
  ][step]();
}
function gate(){app.innerHTML="";app.className="";el("h2","A surprise for you 💌","in");el("button","Tap to open","in",()=>{step=0;play()})}
function editor(){
  run++;app.className="";
  app.innerHTML="";
  el("h1","Apna New Year surprise banao");
  FIELDS.forEach(([k,title,max,def])=>{
    const l=el("label",title), i=document.createElement(k==="note"?"textarea":"input");
    if(k==="note") i.rows=5;
    i.maxLength=max; i.value=data[k]??def; i.oninput=()=>data[k]=i.value;
    data[k]=i.value; l.appendChild(i);
  });
  const f=document.createElement("input"); f.type="file"; f.accept="image/*"; f.multiple=true;
  el("label","3 photos chuno (ek saath)").appendChild(f);
  const photoLabel=app.lastChild;
  const count=el("p",files.length?files.length+" photo selected":"");
  f.onchange=()=>{files=[...f.files].slice(0,3);urls=files.map(x=>URL.createObjectURL(x));count.textContent=files.length+" photo selected"};
  const pages=["Aap dono ke naam","Partner ke liye wishes","Aapke promises","Photos"].map(t=>{const p=document.createElement("div");p.className="pg";p.appendChild(Object.assign(document.createElement("h2"),{textContent:t}));return p});
  [...app.querySelectorAll("label")].forEach(l=>{const k=FIELDS.findIndex(x=>x[1]===l.firstChild.textContent);pages[k<0?3:k<4?0:k<7?1:2].appendChild(l)});
  pages[3].appendChild(count); pages.forEach(p=>app.appendChild(p));
  let at=startAt;startAt=0;const nav=el("div","","row"),info=el("p");
  const show=()=>{pages.forEach((p,i)=>p.hidden=i!==at);info.textContent="Step "+(at+1)+" of 4";app.querySelectorAll(".last").forEach(x=>x.hidden=at<3);back.hidden=!at;fwd.hidden=at>2;scrollTo(0,0)};
  const mk=(t,f)=>{const b=document.createElement("button");b.textContent=t;b.onclick=f;nav.appendChild(b);return b};
  const back=mk("Peeche",()=>{at--;show()}),fwd=mk("Aage",()=>{at++;show()});
  const ok=()=>{const good=data.from.trim()&&data.to.trim();if(!good)alert("Dono naam likhna zaroori hai");return good};
  el("button","Preview dekho","last",()=>{if(ok()){step=0;play()}});
  const make=el("button","Link aur QR banao","last",async()=>{
    if(!ok())return;
    if(!location.protocol.startsWith("http"))return alert("Pehle is file ko online host karo (Netlify Drop), tab link banega.");
    let skip=false;if(files.length&&(!CLOUD||!PRESET)){if(!confirm("Photo setup (CLOUD, PRESET) baaki hai. Bina photos ke link banayein?"))return;skip=true}
    make.disabled=true; make.textContent="Ban raha hai…";
    try{
      const ph=[];
      for(const file of skip?[]:files){
        const fd=new FormData(); fd.append("file",file); fd.append("upload_preset",PRESET);
        const r=await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`,{method:"POST",body:fd});
        if(!r.ok) throw new Error("Photo upload fail");
        const j=await r.json(); ph.push(`v${j.version}/${j.public_id}.${j.format==="png"?"png":"jpg"}`);
      }
      const bytes=new TextEncoder().encode(JSON.stringify({...data,ph}));
      const code=btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
      share(location.href.split("#")[0]+"#g="+code);
    }catch(e){alert(e.message+". Dobara try karo.")}
    make.disabled=false; make.textContent="Link aur QR banao";
  });
  show();
}
function share(link){
  app.innerHTML="";
  el("h2","Tumhara surprise ready hai 🎉");
  try{const q=qrcode(0,"L");q.addData(link);q.make();const box=el("div");box.id="qr";
    const src=q.createDataURL(4,8);box.appendChild(Object.assign(new Image(),{src,alt:"QR code"}));
    Object.assign(el("a","QR save karo","btn"),{href:src,download:"surprise-qr.gif"});
  }catch(e){el("p","Message bahut lamba hai, QR nahi bana. Link use karo.")}
  const c=el("button","Link copy karo","",()=>navigator.clipboard.writeText(link).then(()=>c.textContent="Copy ho gaya ✓",()=>prompt("Copy karo",link)));
  el("button","Wapas jao","",editor);
}
function start(){
  if(!location.hash.startsWith("#g=")) return editor();
  try{
    const b=atob(location.hash.slice(3).replace(/-/g,"+").replace(/_/g,"/"));
    data=JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))));
    urls=(data.ph||[]).filter(p=>/^v\d+\/[\w\-\/]+\.(jpg|png)$/.test(p)).map(p=>`https://res.cloudinary.com/${CLOUD}/image/upload/w_700,q_auto/${p}`);
    gate();
  }catch(e){app.innerHTML="";el("p","Ye link adhoora hai. Poora link dobara mangwao.")}
}
// Lyrics: lyrics.lrc se, gaane ke time ke saath
const lbtn=document.body.appendChild(document.createElement("button")),lbox=document.body.appendChild(document.createElement("div"));
lbtn.id="lbtn";lbtn.textContent="🎤 Lyrics";lbox.id="lyrics";lbox.hidden=true;
const lline=lbox.appendChild(document.createElement("span"));
let lrc=[],shown=null;
fetch("lyrics.lrc",{cache:"no-cache"}).then(r=>r.ok?r.text():"").then(t=>{
  lrc=[...t.matchAll(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)$/gm)].map(m=>[m[1]*60+ +m[2],m[3].trim()]).sort((a,b)=>a[0]-b[0]);
  if(lrc.length&&lrc[0][0]>=139) lrc=lrc.map(([s,x])=>[s-139,x]); // poore gaane wali timing
}).catch(()=>{});
lbtn.onclick=()=>{lbox.hidden=!lbox.hidden;document.body.classList.toggle("lyr",!lbox.hidden);shown=null;if(audio.paused&&!lbox.hidden)toggle()};
setInterval(()=>{if(lbox.hidden)return;
  let text=lrc.length?"♪":"lyrics.lrc file add karo";
  for(const [s,x] of lrc){if(s>audio.currentTime)break;text=x||"♪"}
  if(text===shown)return;shown=text;lline.className="";
  setTimeout(()=>{lline.textContent=shown;lline.className="on"},450);
},200);
start();
