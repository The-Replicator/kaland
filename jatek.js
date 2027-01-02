
// ÚJ KALAND: elég a jeleneteit megírni, és egy bejegyzést felvenni ide.
const BAND={juro:["🎤 Juró (ének)","Fémtorok: énekével ajtókat nyit. +2 szerencse",0,0,2,"fémtorok"],
krisz:["🎸 Krisz (gitár)","Mortal Kombat-kombó. +2 ügyesség",2,0,0,"Mortal Kombat-kombó"],
szvob:["🎸 Szvob (gitár)","Földig érő p*nisz: híd, kábel, bármi. +4 életerő",0,4,0,"földig érő p*nisz"],
atis:["🎸 Atis (basszusgitár)","Gyomorrengető basszus. +2 életerő, +1 Unicum",0,2,0,"gyomorrengető basszus"],
geris:["🥁 Geris (dob)","Törhetetlen dobverő. +1 ügyesség, +2 életerő",1,2,0,"törhetetlen dobverő"]};
const STORIES={
 m:{flee:{106:108,128:127,146:147,148:147},title:"Filmbarátok: A titkos vetítés",nodes:FBN,cat:"vicces",art:"cinema",hard:2,thief:"",text:"Három városból egy moziba. Rajongói paródia, kitalált történet.",
  get heroes(){return troph().some(t=>t.startsWith("m:end"))?{...FBH,karoly:KAROLY}:FBH},scene:n=>n>=160?"cinema":n>=121&&n<=131?"tower":"forest"},
 z:{flee:{10:11,54:55,105:104,124:125},title:"Z!enemi: 10 év, egy este",nodes:Z,cat:"vicces",art:"stage",hard:2,thief:"",heroes:BAND,text:"Jubileumi koncert, eltűnt hangszerek és egy titokzatos Király.",
    scene:n=>n>=101&&n<112?"tower":n>=112&&n<123?"forest":n>=2&&n<8?"tower":(n>=8&&n<12)||(n>=40&&n<48)||(n>=201&&n<=217)?"forest":"stage"},
 b:{flee:{5:4,8:9,34:33,115:113,145:142},title:"A Hamusárkány",nodes:B,cat:"fantasy",art:"dragon",hard:2,thief:"vaskampó",text:"Egy ellopott sárkánytojás, forró kutak és egy ébredő szörny.",
    scene:n=>n<3||(n>=27&&n<=32)||(n>=101&&n<113)||(n>=137&&n<149)||(n>=441&&n<=460)||(n>=601&&n<=625)||(n>=651&&n<=675)?"tower":[6,8,9,11].includes(n)?"swamp":n===15||(n>17&&n<26)?"dragon":"cave"},
 e:{flee:{82:192,317:152},title:"Éjféli tolvaj – A Baziliszkusz Szeme",nodes:EJFELI,cat:"fantasy",art:"tower",hard:2,thief:"tőr",intro:EJFELI_INTRO,text:"A Feketehomok kikötői Tolvajok klánjának próbája: találd meg és lopd el a Baziliszkusz Szemét pirkadat előtt.",
    scene:n=>n<100?"forest":n<200?"tower":n<300?"cave":"swamp"}
};
const fromStories=fn=>Object.fromEntries(Object.entries(STORIES).map(([k,v])=>[k,fn(v)]));
const BOOKS=fromStories(v=>[v.title,v.nodes]);let N=B;
const KEY="harang1",$=i=>document.getElementById(i),d=()=>1+Math.floor(Math.random()*6);
let S,pending=null,busy=false,talk=false,said={};
let turn=0;
const voices=()=>speechSynthesis.getVoices().filter(v=>v.lang.startsWith("hu")).sort((a,b)=>/natural|neural|enhanced|premium/i.test(b.name)-/natural|neural|enhanced|premium/i.test(a.name));
function say(t){if(!talk||!window.speechSynthesis)return;speechSynthesis.cancel();const me=++turn,list=voices(),v=list.find(v=>v.name===$("pick").value)||list[0],parts=t.match(/[^.!?…]+[.!?…”]*/g)||[];let i=0;
const next=()=>{if(me!==turn||!talk||i>=parts.length)return;const s=parts[i++].trim(),u=new SpeechSynthesisUtterance(s);u.lang="hu-HU";if(v)u.voice=v;u.rate=/!$/.test(s)?.92:.82;u.pitch=/!$/.test(s)?1:/\?$/.test(s)?.95:.85;u.onend=()=>setTimeout(next,/…$/.test(s)?900:500);speechSynthesis.speak(u)};next()}
function fill(){const e=$("pick"),old=e.value;e.innerHTML="";voices().forEach(v=>e.add(new Option(v.name,v.name)));if(old)e.value=old;e.hidden=e.length<2}
if(window.speechSynthesis){speechSynthesis.onvoiceschanged=fill;setTimeout(fill,0)}
let shaken=null,wanted=false;
function cube(n,r){const P=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]],A=["","rotateY(90deg)","rotateX(90deg)","rotateX(-90deg)","rotateY(-90deg)","rotateY(180deg)"],T=["","rotateY(-90deg)","rotateX(-90deg)","rotateX(90deg)","rotateY(90deg)","rotateY(180deg)"];
const faces=P.map((p,k)=>`<span class="face" style="transform:${A[k]} translateZ(40px)">${p.map(c=>`<i style="grid-area:${(c/3|0)+1}/${c%3+1}"></i>`).join("")}</span>`).join("");
return `<span class="tilt"><span class="cube${r?" spin":""}" style="display:block;transform:${r?"":T[n-1]}">${faces}</span></span>`}
function anim(rows,done){busy=true;const e=$("dice");e.hidden=false;let spin=0,stop=0,over=false;
const show=(r,msg)=>e.innerHTML=rows.map(([name,v])=>`<small>${name}</small><div>${v.map(n=>cube(n,r)).join("")}</div>`).join("")+`<small>${msg||""}</small>`;
const roll=()=>{if(!spin){spin=1;show(true)}};
const finish=()=>{if(over)return;over=true;shaken=null;e.onclick=null;clearInterval(spin);clearTimeout(stop);rows.forEach(([,v])=>v.forEach((_,i)=>v[i]=d()));show(false);navigator.vibrate&&navigator.vibrate(60);setTimeout(()=>{e.hidden=true;busy=false;done()},1300)};
if(wanted){show(false,got?"Rázd a telefont! A kockák akkor állnak meg, amikor abbahagyod. (Koppintással is dobhatsz.)":"Rázd a telefont! Ha nem történik semmi, az oldal nem kap mozgásadatot: koppints a dobáshoz.");e.querySelectorAll(".cube").forEach(c=>c.classList.add("idle"));shaken=()=>{roll();clearTimeout(stop);stop=setTimeout(finish,600)};e.onclick=()=>{e.onclick=null;roll();stop=setTimeout(finish,900)}}else{roll();stop=setTimeout(finish,900)}}
function fresh(){const sk=d()+6,hp=d()+d()+12,lk=d()+6;return{at:0,sk,hp,max:hp,lk,pot:1,inv:[],foe:null,log:""}}
function go(n,msg){const x=N[n];S.at=n;S.log=msg||"";S.hp+=x.hp||0;S.sk+=x.sk||0;S.pot+=x.pot||0;if(x.item)S.inv.push(x.item);S.foe=x.foe?{name:x.foe[0],sk:x.foe[1],hp:x.foe[2]}:null;draw();scrollTo(0,0)}
function btn(label,fn){const b=document.createElement("button");b.textContent=label;b.onclick=fn;$("page").append(b);return b}
function restart(){said={};const st=S.story;S=fresh();S.story=st;draw()}
function fight(){if(busy)return;const r=[d(),d()],q=[d(),d()];anim([["Te",r],[S.foe.name,q]],()=>hit(r[0]+r[1],q[0]+q[1]))}
function hit(x,y){const f=S.foe,a=x+S.sk,b=y+f.sk;
let r=`Te: ${a}, ellenfél: ${b}. `;
if(a>b){f.hp-=2;r+="Eltaláltad! (−2)"}else if(b>a){S.hp-=2;r+="Megsebzett! (−2 életerő)"}else r+="Kivédtétek egymást.";
if(f.hp<=0){r+=` Legyőzted: ${f.name}.`;S.foe=null}S.log=r;draw()}
function luck(){if(busy)return;const v=[d(),d()];anim([["Szerencsepróba",v]],()=>{const r=v[0]+v[1],ok=r<=S.lk;S.lk--;go(N[S.at].luck[ok?0:1],`Szerencsepróba: ${r}. `+(ok?"Szerencséd volt!":"Nincs szerencséd."))})}
function skillCheck(){
if(busy)return;
const x=N[S.at],c=x.check;
let limit=c.stat==="sk"?S.sk:c.stat==="hp"?S.hp:0;
if(c.stat==="wager"){
const answer=prompt("Hány Aranytallért ajánlasz fel?");
if(answer===null)return;
limit=Math.max(0,Math.floor(Number(answer)||0));
}
const v=Array.from({length:c.dice||2},()=>d());
anim([[c.stat==="wager"?"Ajánlati próba":c.stat==="hp"?"Életerőpróba":"Ügyességpróba",v]],()=>{
const total=v.reduce((a,b)=>a+b,0),ok=total<=limit+(c.mod||0);
if(!ok&&c.damageFail)S.hp-=c.damageFail;
go(ok?c.success:c.fail,`${c.stat==="wager"?"Ajánlat":c.stat==="hp"?"Életerő":"Ügyesség"}próba: ${total}. Határérték: ${limit}. `+(ok?"Sikerült!":"Nem sikerült.")+(c.damageFail&&!ok?` (−${c.damageFail} életerő)`:""));
});
}
function draw(){
try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
N=BOOKS[S.story||"b"][1];const p=$("page"),s=$("sheet");p.innerHTML="";s.innerHTML="";pending=null;s.hidden=!S.at;
if(!S.at){const intro=STORIES[S.story||"b"].intro||"";p.innerHTML=`<h1>${BOOKS[S.story||"b"][0]}</h1>${intro?`<p style="white-space:pre-line">${intro}</p>`:""}<p>Kaland, játék, kockázat: te vagy a hős. A kockák eldöntötték a képességeidet:</p><p><b>Ügyesség ${S.sk}, életerő ${S.hp}, szerencse ${S.lk}</b></p><p>Harcban mindketten két kockát dobtok, és hozzáadjátok az ügyességet. A kisebb eredmény 2 életerőt veszít. Szerencsepróbánál a két kocka összege legfeljebb a szerencséd lehet, és minden próba 1 pontot elhasznál.</p>`;btn("Elindulok",()=>go(1));btn("Új dobás",restart);pending=()=>anim([["Új hős",[d(),d()]]],restart);say([...p.querySelectorAll("p")].map(x=>x.textContent).join(" "));return}
s.innerHTML=`<span>Ügyesség <b>${S.sk}</b></span><span>Életerő <b>${Math.max(0,S.hp)}/${S.max}</b></span><span>Szerencse <b>${S.lk}</b></span><span>Tárgyak: ${S.inv.join(", ")||"nincs"}</span>`;
if(S.pot&&S.hp>0&&S.hp<S.max&&!N[S.at].end){const b=document.createElement("button");b.textContent=`Gyógyital (${S.pot})`;b.onclick=()=>{S.pot--;S.hp=Math.min(S.max,S.hp+6);S.log="Az ital felmelegít. (+6 életerő)";draw()};s.append(b)}
const x=N[S.at],dead=S.hp<=0;
p.innerHTML=`<h2>${S.at}</h2><p style="white-space:pre-line">${x.t}</p><p id="log">${S.log}</p>`;
if(dead){p.insertAdjacentHTML("beforeend","<p><b>Elfogyott az életerőd. A kalandod itt véget ért.</b></p>");btn("Új kalandot kezdek",restart)}
else if(S.foe){p.insertAdjacentHTML("beforeend",`<p>${S.foe.name}: ügyesség ${S.foe.sk}, életerő ${S.foe.hp}</p>`);btn("Dobok a harchoz",fight);pending=fight}
else if(x.luck){btn("Próbára teszem a szerencsémet",luck);pending=luck}
else if(x.check){btn("🎲 Dobok a kockákkal",skillCheck);pending=skillCheck;
const hidden=x.check.hide||[];
x.c.forEach(([l,to,need],i)=>{if(hidden.includes(i))return;const b=btn(l,()=>go(to));if(need&&!S.inv.includes(need)){b.disabled=true;b.textContent+=` (nincs: ${need})`;b.style.opacity=.5}})
}
else if(x.end)btn("Új kalandot kezdek",restart);
else x.c.forEach(([l,to,need])=>{const b=btn(l,()=>go(to));if(need&&!S.inv.includes(need)){b.disabled=true;b.textContent+=` (nincs: ${need})`;b.style.opacity=.5}})
if(said.at!==S.at)say(S.log+" "+x.t+(dead?" A kalandod véget ért.":""));else if(said.log!==S.log)say(S.log+(dead?" A kalandod véget ért.":""));said={at:S.at,log:S.log}
}
$("voice").onclick=()=>{if(!window.speechSynthesis){$("note").textContent="Ez a böngésző nem tud felolvasni.";return}talk=!talk;$("voice").textContent=talk?"Mesélő kikapcsolása":"Mesélő bekapcsolása";if(talk)say($("page").querySelector("p").textContent);else speechSynthesis.cancel()};
let last=null,got=false,cool=0;
function motion(e){const a=e.accelerationIncludingGravity;if(!a||a.x===null)return;got=true;if(last&&Math.abs(a.x-last.x)+Math.abs(a.y-last.y)+Math.abs(a.z-last.z)>18){if(!busy&&pending&&Date.now()>cool)pending();if(shaken){shaken();cool=Date.now()+2500}}last={x:a.x,y:a.y,z:a.z}}
$("shake").onclick=async()=>{wanted=true;const n=$("note"),no="A rázás itt nem elérhető, dobj a gombbal.";try{const M=window.DeviceMotionEvent;if(!M)throw 0;if(M.requestPermission&&await M.requestPermission()!=="granted")throw 0;addEventListener("devicemotion",motion);n.textContent="Rázd meg a telefont, amikor dobnod kell.";setTimeout(()=>{if(!got)n.textContent=no},1500)}catch(e){n.textContent=no}};
function menu(){pending=null;said={};window.speechSynthesis&&speechSynthesis.cancel();turn++;const s=$("sheet");s.innerHTML="";s.hidden=true;$("page").innerHTML="<h1>Kaland, játék, kockázat</h1><p>Válassz történetet!</p>";
if(S.at)btn(`Folytatás: ${BOOKS[S.story||"b"][0]}`,()=>draw());
for(const k in BOOKS)btn(`Új játék: ${BOOKS[k][0]}`,()=>{S=fresh();S.story=k;draw()})}
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!BOOKS[S.story])S=fresh();menu();
;

function art(k,foe){const C={forest:["#14324a","#5f8f6e"],swamp:["#1d2b3a","#7a8f45"],tower:["#1b1740","#a0567a"],cave:["#0b0d18","#2f6f7a"],dragon:["#2a0b0b","#e0662a"],stage:["#12052b","#c2308a"],cinema:["#14060a","#6b1f2a"]}[k];
let g=`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${C[0]}"/><stop offset="1" stop-color="${C[1]}"/></linearGradient></defs><rect width="400" height="180" fill="url(#sky)"/>`;
if(k!=="cave")g+=`<circle cx="320" cy="45" r="24" fill="#ffeec2"/><circle cx="320" cy="45" r="36" fill="#ffeec2" opacity=".2"/>`;
const path=(d,f)=>g+=`<path d="${d}" fill="${f}"/>`;
if(k==="forest")for(let i=0;i<12;i++){const x=i*36,h=60+i*37%55;path(`M${x-26} 180L${x} ${180-h}L${x+26} 180Z`,i%2?"#0c1d1a":"#173129")}
if(k==="swamp"){path("M0 130Q100 110 200 135T400 125V180H0Z","#16251c");for(let i=0;i<30;i++)path(`M${i*14} 180q${i%3*4-4} -30 ${i%5*3-6} -${30+i*23%35}l3 0q0 30 3 ${30+i*23%35}Z`,"#0b140e")}
if(k==="tower"){path("M0 150Q90 120 170 140T400 135V180H0Z","#17102b");path("M150 180V60h-8V40h12v10h10V40h14v10h10V40h12v20h-8v120Z","#0d0918");path("M169 90a7 7 0 0 1 14 0v14h-14Z","#ffc14d")}
if(k==="cave"){let d="M0 0H400V50";for(let x=400;x>0;x-=40)d+=`L${x-20} ${30+x*7%60}L${x-40} 25`;path(d+"Z","#05060c");path("M0 180V120L60 150L120 135L200 165L280 140L340 160L400 115V180Z","#05060c");path("M190 150l10-28 10 28-10 8Z","#7ff3e0")}
if(k==="cinema"){path("M70 25H330V115H70Z","#e8e4d6");path("M70 115L20 180H380L330 115Z","#ffffff18");for(let r=0;r<2;r++)for(let i=0;i<9;i++)path(`M${i*46+r*20-10} 180v-${30-r*8}q15-16 30 0v${30-r*8}Z`,r?"#3d0d14":"#220609")}
if(k==="stage"){for(const x of [60,200,340])path(`M${x} 0L${x-55} 180H${x+55}Z`,"#ffffff22");path("M0 180V145H400V180Z","#0d0618");for(const x of [90,200,300])path(`M${x-9} 145V105h18v40ZM${x-8} 97a8 8 0 1 0 16 0a8 8 0 1 0-16 0M${x+5} 120l32-18 4 6-32 18Z`,"#0d0618")}
if(k==="dragon"){path("M0 180V130L70 70L130 130L210 50L300 140L350 100L400 140V180Z","#170606");path("M140 180Q150 100 210 105Q270 100 280 180Z","#0a0202");path("M165 120L150 82L190 108ZM255 120L270 82L230 108Z","#0a0202");foe=1}
if(foe)for(const x of [188,232])g+=`<ellipse cx="${x}" cy="138" rx="10" ry="5" fill="#ffd23f"><animate attributeName="ry" values="5;5;.5;5" dur="3s" repeatCount="indefinite"/></ellipse><rect x="${x-1}" y="134" width="2" height="8"/>`;
return `<svg id="art" viewBox="0 0 400 180" aria-hidden="true">${g}</svg>`}
function theme(){return STORIES[S.story||"b"].scene(S.at)}
let lastHp=null;
function decorate(isMenu){const p=$("page");p.style.animation="none";p.offsetWidth;p.style.animation="";
p.insertAdjacentHTML("afterbegin",art(isMenu?"dragon":S.at?theme():(S.story==="b"?"cave":"tower"),!isMenu&&S.foe));
if(isMenu||!S.at){lastHp=null;return}
$("sheet").insertAdjacentHTML("beforeend",`<div id="hp"><div style="width:${Math.max(0,S.hp/S.max*100)}%"></div></div>`);
if(lastHp!==null&&S.hp<lastHp){p.style.animation="";p.classList.remove("hurt");p.offsetWidth;p.classList.add("hurt");navigator.vibrate&&navigator.vibrate(150)}else p.classList.remove("hurt");lastHp=S.hp}
const draw0=draw,menu0=menu;
draw=()=>{draw0();decorate()};
menu=()=>{menu0();decorate(true)};
decorate(true);
const tape=new Audio(),say1=say,menu1=menu;let say0=say1;
let ai=null,ticket=0;
async function makeAI(){const U="https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm",jobs={};let n=0,direct=null,w=null;
try{const src=`import * as tts from "${U}";onmessage=async e=>{const{id,o}=e.data;try{const wav=await tts.predict(o,p=>postMessage({id,p:{loaded:p.loaded,total:p.total}}));postMessage({id,wav})}catch(x){postMessage({id,err:String(x)})}}`;
w=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})),{type:"module"});w.onmessage=({data})=>{const j=jobs[data.id];if(!j)return;if(data.p)return j.cb(data.p);delete jobs[data.id];data.wav?j.ok(data.wav):j.no(data.err)};w.onerror=()=>{w=null;Object.values(jobs).forEach(j=>j.no("worker"))}}catch(e){w=null}
return{predict:async(o,cb)=>{if(w&&!direct)try{return await new Promise((ok,no)=>{jobs[++n]={ok,no,cb};w.postMessage({id:n,o})})}catch(e){}direct=direct||await import(U);return direct.predict(o,cb)}}}
const note=m=>$("note").textContent=m;
tape.addEventListener("play",()=>note(""));
const aiBox=document.createElement("select");aiBox.setAttribute("aria-label","MI mesélő");aiBox.style.cssText="width:100%;padding:.5rem;margin-bottom:.5rem";
[["","MI mesélő: kikapcsolva"],["hu_HU-imre-medium","MI mesélő: Imre"],["hu_HU-anna-medium","MI mesélő: Anna"],["hu_HU-berta-medium","MI mesélő: Berta"]].forEach(([v,n])=>aiBox.add(new Option(n,v)));
$("bar").after(aiBox);
say0=async t=>{const me=++ticket;if(!ai||!aiBox.value)return say1(t);try{note("A mesélő készül…");const wav=await ai.predict({text:t,voiceId:aiBox.value},p=>{if(p.total)note(`Hang letöltése: ${Math.round(p.loaded/p.total*100)}%`)});if(me!==ticket||!talk)return;URL.revokeObjectURL(tape.src);tape.src=URL.createObjectURL(wav);tape.playbackRate=.92;await tape.play()}catch(e){if(me!==ticket)return;note("Az MI-hang itt nem indult el, a gépi hang szól.");say1(t)}};
aiBox.onchange=async()=>{ticket++;tape.pause();if(!aiBox.value){note("");return}
tape.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";tape.play().catch(()=>{});
talk=true;$("voice").textContent="Mesélő kikapcsolása";note("MI-hang betöltése…");
try{ai=ai||await makeAI();const p=$("page").querySelector("p");say(p.textContent)}catch(e){note("Az MI-hang itt nem tölthető be.")}};
say=t=>{ticket++;tape.pause();if(!talk)return;window.speechSynthesis&&speechSynthesis.cancel();turn++;const x=S.at&&N[S.at];tape.onended=null;const o=x&&!S.foe&&!x.luck&&!x.check&&!x.end&&S.hp>0?x.c.filter(c=>!c[2]||S.inv.includes(c[2])).map(c=>c[0]):[],q=S.foe&&S.hp>0&&STORIES[S.story||"b"].flee[S.at]&&S.noflee!==S.at?" Mit választasz: megküzdesz, vagy visszafordulsz?":o.length?` Mit választasz: ${o.join(", vagy ")}?`:"";if(x&&t.includes(x.t)){tape.onended=()=>{tape.onended=null;if(q)say0(q)};tape.src=`hang/${S.story||"b"}-${S.at}.mp3`;tape.play().catch(e=>{if(e.name!=="AbortError"){tape.onended=null;say0(t+q)}})}else say0(t+q)};
menu=()=>{ticket++;tape.pause();note("");menu1()};
$("voice").addEventListener("click",()=>{if(!talk){ticket++;tape.pause()}});
for(let i=0;i<14;i++){const e=document.createElement("span");e.className="ember";e.style.cssText=`left:${i*29%100}%;animation-duration:${7+i%6}s;animation-delay:-${i*1.3}s`;document.body.append(e)}
;

const slot=k=>KEY+"_"+k;
const load=k=>{try{return JSON.parse(localStorage.getItem(slot(k)))}catch(e){return null}};
const put=()=>{if(S.at)try{localStorage.setItem(slot(S.story||"b"),JSON.stringify(S))}catch(e){}};
put();
const draw1=draw,restart1=restart,menu2=menu;
draw=()=>{draw1();put()};
restart=()=>{try{localStorage.removeItem(slot(S.story||"b"))}catch(e){}restart1()};
const INFO=fromStories(v=>[v.art,v.hard,v.text]);
menu=()=>{menu2();const p=$("page");p.querySelectorAll("button,#art").forEach(e=>e.remove());
for(const k in BOOKS){const [pic,hard,text]=INFO[k],save=load(k),c=document.createElement("div");c.className="card";
c.innerHTML=art(pic).replaceAll("sky","sky"+k)+`<h3>${BOOKS[k][0]}</h3><p>${text}</p><p>Nehézség: ${"💀".repeat(hard)}</p>`;p.append(c);
const add=(label,fn)=>{const b=document.createElement("button");b.textContent=label;b.onclick=()=>fn(b);c.append(b)};
const live=save&&save.hp>0&&!BOOKS[k][1][save.at]?.end;
if(live)add(`Folytatás (${save.at}. jelenet)`,()=>{S=save;said={};draw()});
let sure=!live;add("Új játék",b=>{if(!sure){sure=true;b.textContent="Biztos? A mentés el fog veszni. Koppints újra.";return}S=fresh();S.story=k;said={};restart()})}};
menu();
;

const opt=document.createElement("div");opt.id="set";opt.hidden=true;opt.innerHTML="<h3>Beállítások</h3>";
const gear=document.createElement("button");gear.textContent="⚙️ Beállítások";gear.onclick=()=>{opt.hidden=!opt.hidden};
$("sheet").before(gear,opt);
const row=(title,...els)=>{const l=document.createElement("label");l.textContent=title;opt.append(l,...els)};
const choose=(list,fn)=>{const s=document.createElement("select");list.forEach(([v,n])=>s.add(new Option(n,v)));s.onchange=()=>fn(s.value);return s};
const setFont=v=>document.documentElement.style.fontSize=v||"";
const setTheme=v=>v?document.documentElement.dataset.theme=v:delete document.documentElement.dataset.theme;
const font=choose([["","Normál"],["115%","Nagy"],["130%","Nagyon nagy"]],setFont),look=choose([["","Automatikus"],["light","Világos"],["dark","Sötét"]],setTheme);
row("Mesélő",$("voice"),aiBox,$("pick"));row("Dobás",$("shake"),$("note"));row("Betűméret",font);row("Megjelenés",look);
const shakeOn=$("shake").onclick;
$("shake").onclick=()=>{if(wanted){wanted=got=false;removeEventListener("devicemotion",motion);$("shake").textContent="Rázás bekapcsolása";note("")}else{$("shake").textContent="Rázás kikapcsolása";shakeOn()}};
const keep=()=>setTimeout(()=>{try{localStorage.setItem(KEY+"_set",JSON.stringify({font:font.value,look:look.value,talk,ai:aiBox.value,pick:$("pick").value,shake:wanted}))}catch(e){}});
opt.addEventListener("click",keep);opt.addEventListener("change",keep);
let P={};try{P=JSON.parse(localStorage.getItem(KEY+"_set"))||{}}catch(e){}
font.value=P.font||"";setFont(font.value);look.value=P.look||"";setTheme(look.value);
if(P.talk){talk=true;$("voice").textContent="Mesélő kikapcsolása"}
if(P.ai){aiBox.value=P.ai;makeAI().then(m=>ai=m).catch(()=>{})}
if(P.pick)setTimeout(()=>{fill();$("pick").value=P.pick},800);
document.addEventListener("click",e=>{if(P.ai&&talk){tape.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";tape.play().catch(()=>{})}if(P.shake&&!wanted&&e.target!==$("shake"))$("shake").onclick()},{capture:true,once:true});
;

let AC=null,vol=null,timer=null,step=0,inMenu=true,musicOn=true;
try{musicOn=localStorage.getItem(KEY+"_music")!=="0"}catch(e){}
function tone(f,len,type,level){const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(vol);o.start(t);o.stop(t+len)}
function beat(){const bars=[[110,220,262,330,440,330],[87.3,175,220,262,349,262],[98,196,247,294,392,294],[82.4,165,208,247,330,247]],mel=[[659,0,587,523,0,0],[523,0,440,0,523,0],[587,0,659,587,0,494],[494,0,0,415,0,0]],n=(step/6|0)%4,b=bars[n],i=step%6;
if(!i){tone(b[0],3.6,"sine",.45);tone(b[0]*2,3.4,"sine",.18);for(const k of [1,2,3])tone(b[k]*1.003,3.3,"sine",.07)}
tone(b[i||1],1.4,"triangle",.22);if((step/24|0)%3&&mel[n][i]){tone(mel[n][i],1.6,"triangle",.28);tone(mel[n][i]*2,1,"sine",.05)}step++}
function sync(){const want=inMenu&&musicOn&&!document.hidden,C=window.AudioContext||window.webkitAudioContext;if(!C)return;
if(want&&!timer){if(!AC){AC=new C;vol=AC.createGain();const comp=AC.createDynamicsCompressor(),echo=AC.createDelay(),fb=AC.createGain();echo.delayTime.value=.41;fb.gain.value=.3;vol.connect(comp);vol.connect(echo);echo.connect(fb);fb.connect(echo);echo.connect(comp);comp.connect(AC.destination)}AC.resume();vol.gain.cancelScheduledValues(AC.currentTime);vol.gain.value=.9;step=0;beat();timer=setInterval(beat,550)}
else if(!want&&timer){clearInterval(timer);timer=null;vol.gain.setTargetAtTime(0,AC.currentTime,.3)}}
const draw3=draw,menu3=menu;
draw=()=>{inMenu=false;draw3();sync()};
menu=()=>{inMenu=true;menu3();if(AC)sync()};
const mb=document.createElement("button"),label=()=>mb.textContent=musicOn?"Zene kikapcsolása":"Zene bekapcsolása";
mb.onclick=()=>{musicOn=!musicOn;label();try{localStorage.setItem(KEY+"_music",musicOn?"1":"0")}catch(e){}};
label();row("Főmenü zenéje",mb);
document.addEventListener("click",sync);document.addEventListener("visibilitychange",()=>{if(AC)sync()});
;

function settings(open){opt.hidden=!open;$("page").hidden=open;gear.hidden=open;$("sheet").style.display=open?"none":"";scrollTo(0,0)}
gear.onclick=()=>settings(true);
const back=document.createElement("button");back.textContent="← Vissza";back.onclick=()=>settings(false);opt.append(back);
const menu4=menu;menu=()=>{settings(false);menu4()};
const start=document.createElement("div");start.id="start";start.innerHTML="<h1>Kaland, játék, kockázat</h1><p>A kockázat a tiéd.</p><button>Belépés</button>";
start.querySelector("button").onclick=()=>start.remove();document.body.append(start);
;

const CATS=[["fantasy","Fantasy történetek","tower","Sárkányok, boszorkányok, elveszett kincsek."],["horror","Horror történetek","swamp","Csak erős idegzetűeknek."],["lany","Történetek lányoknak","forest","Kalandok, ahol te vagy a hősnő."],["vicces","Vicces történetek","cave","Kalandok, amiken jókat lehet nevetni."]];
function catArt(k){const C={fantasy:["#1b2a5c","#d9824a"],horror:["#050307","#4a0d12"],lany:["#6b4a9e","#f7b0bd"],vicces:["#38a8e8","#c8f0ff"]}[k];
let g=`<defs><linearGradient id="c-${k}" x2="0" y2="1"><stop stop-color="${C[0]}"/><stop offset="1" stop-color="${C[1]}"/></linearGradient></defs><rect width="400" height="180" fill="url(#c-${k})"/>`;
const p=(d,f,s)=>g+=`<path d="${d}" fill="${f}"${s?` stroke="${s}" stroke-width="5" stroke-linecap="round"`:""}/>`,o=(x,y,r,f)=>g+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
if(k==="fantasy"){o(320,45,26,"#ffe9b0");p("M0 180V140Q90 100 180 140T400 125V180Z","#1c1535");p("M60 140V70L72 50L84 70V95H100V60L115 35L130 60V95H146V70L158 50L170 70V140Z","#0f0b22");p("M230 70Q255 35 290 60L285 68Q300 66 315 52L322 62L338 60L325 74Q305 90 280 82L245 100L262 80Q245 85 230 70Z","#12301f")}
if(k==="horror"){o(300,55,32,"#c4252a");p("M0 180V145Q120 125 220 150T400 140V180Z","#070305");for(const x of [40,110,185])p(`M${x} 160V125Q${x+18} 100 ${x+36} 125V160Z`,"#1d181c");p("M350 160Q340 100 355 60M350 100L320 75M352 85L385 60M346 125L375 108","none","#070305");for(const x of [246,268])o(x,120,5,"#ffdf3f")}
if(k==="lany"){o(200,95,45,"#ffe3a8");p("M0 180V135Q100 95 200 135T400 125V180Z","#4f8f6b");for(let i=0;i<11;i++){const x=20+i*36,y=150+i*23%22;for(const [a,b] of [[0,-6],[6,0],[0,6],[-6,0]])o(x+a,y+b,5,i%2?"#ff6fa5":"#fff");o(x,y,4,"#ffd23f")}for(const [x,y] of [[85,60],[320,45]])p(`M${x} ${y}q-30-28-26 4q2 18 26-4q24 22 26 4q4-32-26-4Z`,"#d9468f");for(const [x,y] of [[40,30],[150,25],[260,35],[370,90]])p(`M${x} ${y-9}l3 6 6 3-6 3-3 6-3-6-6-3 6-3Z`,"#fff")}
if(k==="vicces"){o(200,92,66,"#ffd23f");o(176,72,15,"#fff");o(226,70,21,"#fff");o(180,75,6,"#222");o(220,66,8,"#222");p("M165 112Q200 165 240 108Z","#6b1520");p("M188 130Q203 160 220 128Z","#ff6f7d");for(let i=0;i<14;i++){const x=i<7?15+i*17:285+(i-7)*17,y=25+i*47%130;p(`M${x} ${y}l10 6`,"none",["#ff4f81","#7b4dff","#19b36b"][i%3])}}
return `<svg id="art" viewBox="0 0 400 180" aria-hidden="true">${g}</svg>`}
const CAT_OF=fromStories(v=>v.cat);
const count=k=>Object.keys(BOOKS).filter(b=>CAT_OF[b]===k).length;
function openCat(key,name){menu5();const p=$("page"),ids=Object.keys(BOOKS);
p.querySelectorAll(".card").forEach((c,i)=>{if(CAT_OF[ids[i]]!==key)c.remove()});
p.querySelector("h1").textContent=name;p.querySelector("p").textContent=count(key)?"Válassz történetet!":"Ide még nem készült kaland. Hamarosan!";
btn("← Vissza a kategóriákhoz",()=>menu());scrollTo(0,0)}
const menu5=menu;
menu=()=>{menu5();const p=$("page");p.querySelectorAll(".card").forEach(c=>c.remove());p.querySelector("p").textContent="Válassz kategóriát!";
for(const [key,name,pic,text] of CATS){const n=count(key),b=btn("",()=>openCat(key,name));b.className="card";b.innerHTML=catArt(key)+`<h3>${name}</h3><p>${text}</p><p>${n?n+" kaland":"Hamarosan"}</p>`}};
menu();
;

const toast=document.createElement("div");toast.id="toast";toast.hidden=true;toast.setAttribute("role","status");document.body.append(toast);
let fade=0;new MutationObserver(()=>{const m=$("note").textContent,busyNow=/készül|letölt|betölt/i.test(m);clearTimeout(fade);toast.hidden=!m;toast.innerHTML=busyNow?"<i></i>":"";toast.append(m);if(!busyNow)fade=setTimeout(()=>toast.hidden=true,4000)}).observe($("note"),{childList:true});
const quick=document.createElement("button");gear.before(quick);
const aiOn=()=>talk&&!!aiBox.value,show=()=>quick.textContent=aiOn()?"🔊 MI mesélő: BE":"🔇 MI mesélő: KI";
quick.onclick=()=>{if(aiOn()){talk=false;ticket++;tape.pause();window.speechSynthesis&&speechSynthesis.cancel();turn++;note("");$("voice").textContent="Mesélő bekapcsolása"}else{aiBox.value=aiBox.value||"hu_HU-imre-medium";aiBox.onchange()}keep();show()};
document.addEventListener("click",()=>setTimeout(show));document.addEventListener("change",()=>setTimeout(show));show();
;

const made=new Map();let chain=Promise.resolve();
function gen(s){const voiceId=aiBox.value,key=voiceId+s;if(!made.has(key)){const p=chain.then(()=>ai.predict({text:s,voiceId},x=>{if(x.total&&x.loaded<x.total)note(`Hang letöltése: ${Math.round(x.loaded/x.total*100)}%`)}));chain=p.catch(()=>{});p.catch(()=>made.delete(key));made.set(key,p);if(made.size>60)made.delete(made.keys().next().value)}return made.get(key)}
const cut=t=>(t.match(/[^.!?…]+[.!?…”]*/g)||[t]).map(s=>s.trim()).filter(Boolean);
say0=async t=>{const me=++ticket;if(!ai||!aiBox.value)return say1(t);const all=cut(t),parts=all.slice(0,1);for(let i=1;i<all.length;i+=2)parts.push(all.slice(i,i+2).join(" "));
let i=0;try{note("A mesélő készül…");for(;i<parts.length;i++){const wav=await gen(parts[i]);if(me!==ticket||!talk)return;if(parts[i+1])gen(parts[i+1]).catch(()=>{});URL.revokeObjectURL(tape.src);tape.src=URL.createObjectURL(wav);tape.playbackRate=.92;const end=new Promise(r=>tape.addEventListener("ended",r,{once:true}));await tape.play();await end;if(me!==ticket)return}
const x=S.at&&N[S.at];for(const c of x&&x.c&&!S.foe?x.c:[]){if(me!==ticket)return;await gen(cut(N[c[1]].t)[0])}}catch(e){if(me!==ticket)return;note("Az MI-hang itt nem indult el, a gépi hang szól.");say1(parts.slice(i).join(" "))}};
;

const win=document.createElement("div");win.id="win";win.hidden=true;document.body.append(win);
function open_(html,extra){win.innerHTML=`<div>${html}</div>`;const add=(t,f)=>{const b=document.createElement("button");b.textContent=t;b.onclick=f;win.firstChild.append(b)};extra&&extra(add);add("← Vissza",()=>win.hidden=true);win.hidden=false}
const HEROES={harcos:["⚔️ Harcos","+1 ügyesség, +4 életerő"],tolvaj:["🗝️ Tolvaj","+2 szerencse, és nála van egy hasznos eszköz"],varazslo:["🔮 Varázsló","+2 gyógyital, +1 szerencse"]};
function pickHero(k){const b=S.base||(S.base={sk:S.sk,hp:S.hp,lk:S.lk,pot:S.pot});Object.assign(S,b,{max:b.hp,inv:[],hero:k});const m=STORIES[S.story||"b"].heroes;if(m){const [,,sk,hp,lk,item]=m[k];S.sk+=sk;S.hp+=hp;S.max+=hp;S.lk+=lk;S.pot+=k==="atis"?1:0;S.inv=[item];said={};return draw()}
if(k==="harcos"){S.sk++;S.hp+=4;S.max+=4}if(k==="tolvaj"){S.lk+=2;S.inv=[STORIES[S.story||"b"].thief]}if(k==="varazslo"){S.pot+=2;S.lk++}if(S.story==="e"){S.inv=["kard","Aranytallérok","kézilámpa","fáklya","tűzszerszám","élelem","hátizsák"];S.pot=1}said={};draw()}
const KEYT=KEY+"_tro";
const troph=()=>{try{return JSON.parse(localStorage.getItem(KEYT))||[]}catch(e){return[]}};
const award=id=>{const t=troph();if(!t.includes(id)){t.push(id);try{localStorage.setItem(KEYT,JSON.stringify(t))}catch(e){}}};
function sheet(){const h=(STORIES[S.story||"b"].heroes||HEROES)[S.hero];open_(`<h2>Kalandlap</h2><p><b>${h?h[0]:"Kalandor"}</b></p><p>Ügyesség: ${S.sk}<br>Életerő: ${Math.max(0,S.hp)} / ${S.max}<br>Szerencse: ${S.lk}<br>Gyógyital: ${S.pot}</p><h3>🎒 Hátizsák</h3><p>${[...new Set(S.inv)].join("<br>")||"Üres."}</p>`,add=>{if(S.pot&&S.hp>0&&S.hp<S.max&&!N[S.at].end)add("Gyógyital megivása (+6)",()=>{S.pot--;S.hp=Math.min(S.max,S.hp+6);S.log="Az ital felmelegít. (+6 életerő)";draw();sheet()})})}
function trophies(){const t=troph();let h="<h2>🏆 Trófeaterem</h2>";for(const k in BOOKS){h+=`<h3>${BOOKS[k][0]}</h3>`;for(const [n,x] of Object.entries(BOOKS[k][1])){if(x.end)h+=`<p>${t.includes(k+":end"+n)?"🏅 Befejezés: "+n+". jelenet":"🔒 Ismeretlen befejezés"}</p>`;if(x.foe)h+=`<p>${t.includes(k+":"+x.foe[0])?"💀 Legyőzve: "+x.foe[0]:"🔒 ???"}</p>`}}open_(h)}
const rules=()=>open_("<h2>📜 Játékszabályok</h2><p><b>Harc:</b> te és az ellenfeled is két kockát dobtok, és hozzáadjátok az ügyességet. A kisebb eredmény 2 életerőt veszít.</p><p><b>Szerencsepróba:</b> a két kocka összege legfeljebb a szerencséd lehet. Minden próba 1 pontot elhasznál.</p><p><b>Gyógyital:</b> 6 életerőt ad vissza.</p><p><b>Vége:</b> ha elfogy az életerőd, a kalandnak vége.</p>");
const bag=document.createElement("button");bag.textContent="🎒 Kalandlap";bag.onclick=sheet;bag.hidden=true;gear.before(bag);
let prev={};
const draw4=draw,menu6=menu;
draw=()=>{draw4();const k=S.story||"b",id=k+S.at;bag.hidden=!S.at;
if(prev.foe&&!S.foe&&prev.id===id&&S.hp>0)award(k+":"+prev.foe);prev={id,foe:S.foe&&S.foe.name};
if(S.at&&N[S.at].end&&S.hp>0)award(k+":end"+S.at);
if(!S.at){const go_=[...$("page").querySelectorAll("button")].find(b=>b.textContent==="Elindulok");if(!go_)return;go_.hidden=!S.hero;const H=STORIES[S.story||"b"].heroes||HEROES;for(const h in H){const b=document.createElement("button");b.className="hero"+(S.hero===h?" on":"");b.innerHTML=`${H[h][0]}<br><small>${H[h][1]}</small>`;b.onclick=()=>pickHero(h);go_.before(b)}if(S.hero)go_.before(document.createTextNode(`Ügyesség ${S.sk}, életerő ${S.hp}, szerencse ${S.lk}`));else go_.before(document.createTextNode("Válassz hőst az induláshoz!"))}};
menu=()=>{menu6();bag.hidden=true;win.hidden=true;btn("🏆 Trófeaterem",trophies);btn("📜 Játékszabályok",rules)};
menu();
;

const draw5=draw,go5=go;
go=(n,msg)=>{S.noflee=null;go5(n,msg)};
draw=()=>{draw5();const to=STORIES[S.story||"b"].flee[S.at];if(S.foe&&S.hp>0&&to&&S.noflee!==S.at){const flee=()=>{if(busy)return;const v=[d(),d()];const k=S.lk;anim([[`Menekülés: legfeljebb ${k} kell`,v]],()=>{const r=v[0]+v[1],ok=r<=k;S.lk--;if(ok){go(to,`Szerencsepróba: ${r}. Sikerült elmenekülni!`);return luckPanel(true,r,k,"Sikerült elmenekülnöd.")}S.noflee=S.at;S.hp-=2;S.log=`Szerencsepróba: ${r}. Nem sikerült elfutnod, így harcolnod kell! (−2 életerő)`;draw();luckPanel(false,r,k,"Nem sikerült elfutnod: −2 életerő, és harcolnod kell.")})};btn("↩️ Visszafordulok (szerencsepróba)",flee)}};
;

const unicum=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())if(/gyógyital|Az ital/i.test(t.data))t.data=t.data.replace(/Gyógyital/g,"Unicum").replace(/gyógyital/g,"Unicum").replace("Az ital","Az Unicum")};
const draw6=draw,sheet0=sheet;
draw=()=>{draw6();if(S.story==="z"){unicum($("page"));unicum($("sheet"))}};
sheet=()=>{sheet0();if(S.story==="z")unicum(win)};
;

// Élő főmenü és kategóriánkénti zene
const MOOD={fantasy:[1,550],horror:[.5,800],lany:[1.5,500],vicces:[1.33,330]};let mood=[1,550];
const tone0=tone;tone=(f,l,t,v)=>tone0(f*mood[0],l,t,v);
const retune=m=>{mood=m;if(timer){clearInterval(timer);timer=setInterval(beat,m[1])}};
const an=(a,v,d,b=0)=>`<animate attributeName="${a}" values="${v}" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const LIVE=[
 many(4,i=>`<circle cx="338" cy="62" r="4" fill="#ddd" opacity="0">${an("cx","338;395",3,i*.7)}${an("cy","62;20",3,i*.7)}${an("r","4;18",3,i*.7)}${an("opacity",".8;0",3,i*.7)}</circle>`),
 `<path d="M120 0L100 60H122L95 125" fill="none" stroke="#fff" stroke-width="4" opacity="0">${an("opacity","0;0;1;0;1;0;0",4)}</path><rect width="400" height="180" fill="#fff" opacity="0">${an("opacity","0;0;.4;0;.2;0;0",4)}</rect>`,
 many(9,i=>`<text x="${20+i*44}" y="180" font-size="18" fill="#ff5c93">♥${an("y","180;10",4,i*.45)}${an("opacity","1;0",4,i*.45)}</text>`),
 many(28,i=>`<rect x="${i*15}" y="-10" width="6" height="10" fill="${["#ff4f81","#7b4dff","#19b36b","#ff9f1c"][i%4]}">${an("y","-10;190",2+i%4*.5,i*.13)}</rect>`)];
const menu8=menu,openCat0=openCat;
menu=()=>{retune([1,550]);menu8();$("page").querySelectorAll(".card svg").forEach((s,i)=>s.insertAdjacentHTML("beforeend",LIVE[i]||""))};
openCat=(k,n)=>{openCat0(k,n);retune(MOOD[k])};
// Kalandtérkép
const seenKey=()=>KEY+"_seen_"+(S.story||"b");
const seen=()=>{try{return JSON.parse(localStorage.getItem(seenKey()))||[]}catch(e){return[]}};
function map(){const nodes=BOOKS[S.story||"b"][1],links=x=>[...(x.c||[]).map(c=>c[1]),...(x.luck||[])],depth={1:0},q=[1];
while(q.length){const n=q.shift();for(const m of links(nodes[n]))if(!(m in depth)){depth[m]=depth[n]+1;q.push(m)}}
const rows=[];for(const n in depth)(rows[depth[n]]=rows[depth[n]]||[]).push(+n);
const at={};rows.forEach((r,y)=>r.forEach((n,x)=>at[n]=[(x+1)*320/(r.length+1),22+y*42]));
const run=S.path||[],old=seen(),all=Object.keys(at);let lines="",dots="";
for(const n of all){for(const m of links(nodes[n])){const hot=run.some((v,i)=>v==n&&run[i+1]==m);lines+=`<line x1="${at[n][0]}" y1="${at[n][1]}" x2="${at[m][0]}" y2="${at[m][1]}" stroke="${hot?"#e8a21c":"#8887"}" stroke-width="${hot?4:1}"/>`}
const now=run.includes(+n),was=old.includes(+n);dots+=`<circle cx="${at[n][0]}" cy="${at[n][1]}" r="13" fill="${now?"#e8a21c":was?"#8a8f86":"#222"}"/><text x="${at[n][0]}" y="${at[n][1]+4}" text-anchor="middle" font-size="11" fill="#fff">${now||was?n:"?"}</text>`}
open_(`<h2>🗺️ Kalandtérkép</h2><p>Arany: mostani utad. Szürke: korábban jártál ott. Még felfedezetlen: ${all.filter(n=>!old.includes(+n)).length} jelenet.</p><svg viewBox="0 0 320 ${rows.length*42+4}" width="100%">${lines}${dots}</svg>`)}
const go7=go,draw8=draw;
const advance=(n,msg)=>{(S.path=S.path||[]).push(n);const s=seen();if(!s.includes(n))try{localStorage.setItem(seenKey(),JSON.stringify([...s,n]))}catch(e){}go7(n,msg)};
draw=()=>{draw8();if(S.at&&(S.hp<=0||N[S.at].end))btn("🗺️ Kalandtérkép",map)};
// Minijátékok
function game(title,play,done){busy=true;win.innerHTML=`<div><h2>${title}</h2><div></div></div>`;win.hidden=false;
play(win.firstChild.lastChild,ok=>{win.firstChild.lastChild.innerHTML=`<h3>${ok?"Sikerült! 🎉":"Nem jött össze… 😬"}</h3>`;setTimeout(()=>{win.hidden=true;busy=false;done(ok)},1200)})}
function drums(el,end){el.innerHTML=`<p>Koppints a körre, amikor a legnagyobb! 8 ütemből 5 kell.</p><div class="pad"><div class="beat"></div></div><h3></h3>`;
const c=el.querySelector(".beat"),hits=new Set(),t0=performance.now();
el.querySelector(".pad").onpointerdown=()=>{const t=performance.now()-t0,i=Math.round(t/700),ph=t-i*700;if(Math.abs(ph)<190&&i<=8&&i>0)hits.add(i);el.querySelector("h3").textContent=`Talált ütem: ${hits.size}`};
c.style.animationDelay="0s";setTimeout(()=>end(hits.size>=5),6000)}
function combo(el,end){const D=["⬆️","➡️","⬇️","⬅️"];let i=0,good=0,want=0,timer_=0,from=null;
el.innerHTML=`<p>Húzd az ujjad a nyíl irányába! 4-ből 3 kell.</p><div class="pad"></div>`;const pad=el.querySelector(".pad");
const next=()=>{if(i++===4)return end(good>=3);want=Math.random()*4|0;pad.textContent=D[want];timer_=setTimeout(next,2500)};
const answer=d=>{if(i>4)return;clearTimeout(timer_);if(d===want)good++;next()};
pad.onpointerdown=e=>{from=[e.clientX,e.clientY];pad.setPointerCapture(e.pointerId)};
pad.onpointerup=e=>{if(!from)return;const x=e.clientX-from[0],y=e.clientY-from[1];from=null;if(Math.max(Math.abs(x),Math.abs(y))<30)return;answer(Math.abs(x)>Math.abs(y)?(x>0?1:3):(y>0?2:0))};
next()}
go=(n,msg)=>{const z=S.story==="z";
if(z&&S.at===12&&n===14)return game("Mortal Kombat a kapuban",combo,ok=>advance(ok?13:14,ok?"FLAWLESS VICTORY! Goro félreáll.":"Goro nem hatódott meg."));
if(z&&S.at===16&&n===18){const d=S.hero==="geris";return game(d?"Dobpárbaj":"Mortal Kombat",d?drums:combo,ok=>advance(ok?18:19,ok?"Pisti leesett állal bámul.":"Pisti vigyorog."))}
advance(n,msg)};
// Kritikus dobás
const hit0=hit;
hit=(x,y)=>{let m="",c="";if(x===12){S.foe.hp-=2;m="💥 DUPLA HATOS! Extra sebzés (−2). ";c="#ffd23faa"}
if(x===2){S.hp--;m=S.story==="z"?"🙈 Dupla egyes! Elpattant egy húr, és arcon vágott. (−1) ":"🙈 Dupla egyes! Elestél a saját lábadban. (−1) ";c="#c0262699"}
hit0(x,y);if(m){S.log=m+S.log;draw();const f=document.createElement("div");f.className="crit";f.style.setProperty("--c",c);document.body.append(f);setTimeout(()=>f.remove(),900);navigator.vibrate&&navigator.vibrate([80,60,160])}};
menu();
;

const art0=art;art=(k,foe)=>{const stars=k==="cave"||k==="forest"||k==="swamp"?"":Array.from({length:18},(_,i)=>`<circle cx="${i*83%400}" cy="${i*37%80}" r="1.2" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="${2+i%3}s" repeatCount="indefinite"/></circle>`).join("");
return art0(k,foe).replace("</svg>",`${stars}<ellipse class="fog" cx="120" cy="158" rx="190" ry="14" fill="#fff" opacity=".1"/><ellipse class="fog" style="animation-delay:-7s" cx="300" cy="140" rx="160" ry="10" fill="#fff" opacity=".08"/></svg>`)};
const FACE={freddy:"🎬",sheep:"🐑",sorter:"🏀",gergo:"🦸",karoly:"🗝️",harcos:"🧝",tolvaj:"🥷",varazslo:"🧙",juro:"🎤",krisz:"🎸",szvob:"🎸",atis:"🎸",geris:"🥁"};
const foeFace=n=>[[/farkas/i,"🐺"],[/csontőr/i,"💀"],[/boszorkány/i,"🧙‍♀️"],[/rém/i,"👹"],[/csuka/i,"🐟"],[/őr|gólem/i,"🗿"],[/sárkány/i,"🐉"],[/sófaló/i,"👾"],[/vaddisznó/i,"🐗"],[/kecske/i,"🐐"],[/kálmán$/i,"🍫"],[/sasquatch/i,"🦍"],[/tréninges/i,"🚐"],[/oscarjós/i,"🤖"],[/pityu/i,"🥋"],[/muki/i,"🏍️"],[/mosómedve/i,"🦝"],[/karcsi/i,"🔌"],[/béka/i,"🐸"],[/egerek/i,"🐭"],[/báb$/i,"🎃"],[/sókapu|sóinda/i,"🧂"],[/disznó/i,"🐖"],[/madarak|sóvarjú/i,"🐦"],[/ökör/i,"🐂"],[/lovag/i,"⚔️"],[/bőregér/i,"🦇"],[/angolna/i,"🐍"],[/rák/i,"🦀"],[/agyag/i,"🗿"],[/nyúlvány|hordólakó|másod/i,"🧂"],[/vakond/i,"🐀"],[/bagoly/i,"🦉"],[/gyík/i,"🦎"],[/őrszem|ivadék/i,"🧂"],[/lidérc/i,"🏮"],[/varjú/i,"🐦‍⬛"],[/patkány/i,"🐀"],[/kesztyű/i,"🧤"],[/denevér/i,"🦇"],[/macska/i,"🐈‍⬛"],[/inda/i,"🌿"],[/lovag/i,"⚔️"],[/eb$|kutya/i,"🐕"],[/kölyök/i,"🧒"],[/csápos/i,"🐙"],[/sószolga|sóbábok/i,"🧂"],[/gúnár/i,"🪿"],[/tubás/i,"🎺"],[/kálmán/i,"👨‍🍳"],[/rajongó/i,"🤕"],[/örömapa/i,"🤵"],[/béla/i,"🧲"],[/goro/i,"💪"],[/pisti/i,"😎"],[/király/i,"👑"],[/vendel/i,"🧔"]].find(([r])=>r.test(n))?.[1]||"👹";
let last_={};
const cat_=c=>{document.body.dataset.cat=c||"";document.body.dataset.story=""};
const draw9=draw,menu9=menu,openCat9=openCat;
menu=()=>{cat_();last_={};menu9();$("page").querySelectorAll(".card").forEach((c,i)=>c.classList.add("k-"+CATS[i][0]))};
openCat=(k,n)=>{cat_(k);openCat9(k,n)};
draw=()=>{draw9();const p=$("page"),k=S.story||"b",id=k+S.at;cat_(STORIES[k].cat);document.body.dataset.story=k;
p.classList.remove("turn");if(last_.id!==id){p.classList.remove("hurt");p.offsetWidth;p.classList.add("turn")}
const f=S.foe,max=f&&N[S.at].foe[2],prevF=last_.id===id?last_.foe:null;
if(S.at&&(f||prevF!=null)&&N[S.at].foe){const name=N[S.at].foe[0],hp=f?f.hp:0,full=N[S.at].foe[2];
const box=(face,label,v,m,hit)=>`<div class="f"><div class="p">${face}</div><div>${label}</div><div class="b"><i style="width:${Math.max(0,v/m*100)}%"></i></div><small>${Math.max(0,v)} / ${m}</small>${hit>0?`<div class="dmg">−${hit}</div>`:""}</div>`;
$("art").insertAdjacentHTML("afterend",`<div class="vs">${box(FACE[S.hero]||"🧝","Te",S.hp,S.max,last_.id===id?last_.hp-S.hp:0)}<b>VS</b>${box(foeFace(name),name,hp,full,prevF!=null?prevF-hp:0)}</div>`)}
last_={id,hp:S.hp,foe:f?f.hp:null}};
menu();
;

const pop=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())if(/gyógyital|Az ital/i.test(t.data))t.data=t.data.replace(/gyógyital/gi,"Popcorn").replace("Az ital","A popcorn")};
const draw10=draw,sheet10=sheet;
draw=()=>{draw10();if(S.story==="m"){pop($("page"));pop($("sheet"))}};
sheet=()=>{sheet10();if(S.story==="m")pop(win)};
;
/* Harc- és szerencse-eredmény középen */
const CHANCE=[0,0,3,8,17,28,42,58,72,83,92,97,100];
const need=k=>k<2?`A szerencséd ${Math.max(0,k)}, ezért ez most nem sikerülhet.`:`A két kocka összege legfeljebb ${Math.min(12,k)} lehet (a szerencséd ${k}). Esély: ${CHANCE[Math.min(12,k)]}%.`;
function result(title,html,again){win.innerHTML=`<div style="text-align:center;margin-top:12vh"><h2>${title}</h2>${html}</div>`;
const add=(t,f)=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>{win.hidden=true;f&&f()};win.firstChild.append(b)};
if(again)add("🎲 Újra dobok",again);add(again?"Vissza a történethez":"Tovább");win.hidden=false;win.scrollTop=0}
const hit1=hit;
hit=(x,y)=>{const f=S.foe,hp=S.hp,fhp=f.hp,sk=S.sk;win.hidden=true;hit1(x,y);
const dealt=fhp-f.hp,got_=hp-S.hp,dead=S.hp<=0,won=!S.foe;
result(dead?"💀 Elestél":won?"🏆 Győztél!":dealt>0&&!got_?"⚔️ Eltaláltad!":got_?"🩸 Megsebzett!":"🛡️ Kivédtétek",
`<p>Te: ${x} (kocka) + ${sk} (ügyesség) = <b>${x+sk}</b><br>${f.name}: ${y} (kocka) + ${f.sk} (ügyesség) = <b>${y+f.sk}</b></p><p style="font-size:1.4rem">Te sebeztél: <b>${dealt}</b><br>Ő sebzett rajtad: <b>${got_}</b></p><p>Életerőd: ${Math.max(0,S.hp)}/${S.max} · ${f.name}: ${Math.max(0,f.hp)}</p>${x===12||x===2?`<p>${S.log.split("Te:")[0]}</p>`:""}`,
dead||won?null:fight)};
function luckPanel(ok,r,k,text){result(ok?"🍀 Szerencséd volt!":"🌧️ Nincs szerencséd",`<p style="font-size:1.4rem">Dobásod: <b>${r}</b><br>Ennyi vagy kevesebb kellett: <b>${k}</b></p><p>${text}</p><p>A szerencséd most ${S.lk} (minden próba 1 pontot elhasznál).</p>`)}
luck=()=>{if(busy)return;win.hidden=true;const v=[d(),d()],k=S.lk;anim([[`Szerencsepróba: legfeljebb ${k} kell`,v]],()=>{const r=v[0]+v[1],ok=r<=k;S.lk--;go(N[S.at].luck[ok?0:1],`Szerencsepróba: ${r} (legfeljebb ${k} kellett). `+(ok?"Szerencséd volt!":"Nincs szerencséd."));luckPanel(ok,r,k,"")})};
const draw11=draw;
draw=()=>{draw11();const x=N[S.at],p=$("page");if(!S.at||S.hp<=0)return;
const flee=[...p.querySelectorAll("button")].find(b=>b.textContent.includes("Visszafordulok"));
const at=x.luck&&!S.foe?[...p.querySelectorAll("button")].find(b=>b.textContent.includes("Próbára")):flee;
if(at)at.insertAdjacentHTML("beforebegin",`<p><small>🍀 ${need(S.lk)}</small></p>`)};


// 278. fejezet: automatikus, kétkockás ügyességpróba
const drawBefore278Roll=draw;
function roll278(){
 if(busy)return;
 const q=N[S.at].roll;
 const v=[d(),d()];
 anim([[q.label||"Ügyességpróba",v]],()=>{
   const total=v[0]+v[1],target=S.sk,ok=total<=target;
   go(ok?q.success:q.failure,
      `Ügyességpróba: ${v[0]} + ${v[1]} = ${total}. `+
      (ok?`Sikerült (ügyesség: ${target})!`:`Nem sikerült (ügyesség: ${target}).`));
 });
}
draw=()=>{
 drawBefore278Roll();
 if(S.story==="e" && Number(S.at)===278 && S.hp>0){
   const p=$("page");
   // Remove any old, self-declared outcome buttons that may remain from a saved/older story.
   [...p.querySelectorAll("button")].forEach(b=>{
     if(/dobott összeg|összeg nagyobb|ügyesség pontjaid/i.test(b.textContent))b.remove();
   });
   if(![...p.querySelectorAll("button")].some(b=>b.dataset.roll278==="1")){
     const b=btn("🎲 Dobok a két kockával",roll278);
     b.dataset.roll278="1";
   }
 }
};
