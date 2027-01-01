// Hangeffektek és jelenetenkénti háttérzaj (WebAudio, hangfájlok nélkül)
{
let A=null,out=null,on=true,amb=null,kind="",lastTheme="";
try{on=localStorage.getItem("kalandok_sfx")!=="0"}catch(e){}
const ctx=()=>{if(!A){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;A=new C;out=A.createGain();out.gain.value=.7;out.connect(A.destination)}if(A.state==="suspended")A.resume();return A};
document.addEventListener("click",()=>{if(on)ctx()},true);
let buf=null;const noiseBuf=()=>{if(!buf){buf=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return buf};
const noise=(t,len,freq,vol,type="bandpass",q=1)=>{const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=noiseBuf();f.type=type;f.frequency.value=freq;f.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(f).connect(g).connect(out);s.start(t,Math.random());s.stop(t+len)};
const tone=(t,f,len,vol,type="sine",to)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len)};
const FX={
kocka:t=>{for(let i=0;i<9;i++)noise(t+i*.09+Math.random()*.04,.05,1800+Math.random()*2200,.5,"bandpass",6)},
kard:t=>{noise(t,.18,3500,.35,"highpass");for(const f of [1240,1865,2790])tone(t+.08,f,.5,.12,"triangle")},
seb:t=>{tone(t,190,.35,.6,"sawtooth",60);noise(t,.2,400,.5,"lowpass")},
siker:t=>[523,659,784,1047].forEach((f,i)=>tone(t+i*.1,f,.4,.25,"triangle")),
kudarc:t=>[392,330,262].forEach((f,i)=>tone(t+i*.18,f,.45,.25,"triangle")),
ajto:t=>{tone(t,90,.7,.12,"sawtooth",170);tone(t+.1,137,.6,.07,"square",95);noise(t+.65,.15,200,.5,"lowpass")}};
const play=n=>{if(on&&ctx())FX[n](A.currentTime+.02)};
const ambient=k=>{if(k===kind)return;kind=k;clearInterval(amb);amb=null;if(!k||!on||!ctx())return;
const tick=()=>{const t=A.currentTime,r=Math.random();
if(k==="cave"){if(r<.5)tone(t,900+r*1400,.25,.12,"sine",500);noise(t,1.6,180,.08,"lowpass")}
else if(k==="forest"){noise(t,1.8,600,.07,"lowpass");if(r<.35)[0,.14,.28].forEach(d=>tone(t+d,2200+r*1500,.1,.05,"sine",3000))}
else if(k==="swamp"){noise(t,1.8,350,.06,"lowpass");if(r<.4){tone(t,140,.14,.15,"square",190);tone(t+.2,140,.14,.12,"square",190)}}
else if(k==="tower"){noise(t,2,300+r*500,.14,"bandpass",3)}
else if(k==="dragon"){tone(t,48,1.9,.25,"sawtooth",38);if(r<.5)noise(t,.6,1200,.04)}
else if(k==="stage"){noise(t,1.8,900,.05,"bandpass",.6);if(r<.3)noise(t+.3,.5,2500,.08)}
else if(k==="cinema"){noise(t,1.8,120,.06,"lowpass");for(let i=0;i<14;i++)noise(t+i*.12,.02,2500,.05,"highpass")}};
tick();amb=setInterval(tick,1700)};
const dice=document.getElementById("dice");let rolled=false;
new MutationObserver(()=>{const spin=!!dice.querySelector(".spin");if(spin&&!rolled)play("kocka");rolled=spin}).observe(dice,{childList:true,subtree:true,attributes:true});
const hitS=hit;hit=(x,y)=>{const f=S.foe,hp=S.hp,fhp=f.hp;hitS(x,y);if(f.hp<fhp)play("kard");if(S.hp<hp)play("seb");if(f.hp<=0)setTimeout(()=>play("siker"),600)};
if(typeof luckPanel==="function"){const lp=luckPanel;luckPanel=(ok,...r)=>{lp(ok,...r);play(ok?"siker":"kudarc")}}
const drawS=draw,menuS=menu;
draw=()=>{drawS();const k=S.at&&S.hp>0?STORIES[S.story].scene(S.at):"";if(k&&lastTheme&&k!==lastTheme)play("ajto");lastTheme=k;ambient(k)};
menu=()=>{ambient("");lastTheme="";menuS()};
if(typeof openCat==="function"){const oc=openCat;openCat=(...a)=>{ambient("");oc(...a)}}
document.addEventListener("visibilitychange",()=>{if(document.hidden)ambient("")});
const box=document.getElementById("set");
if(box){const b=document.createElement("button"),label=()=>b.textContent=on?"Hangeffektek kikapcsolása":"Hangeffektek bekapcsolása";label();
b.onclick=()=>{on=!on;label();try{localStorage.setItem("kalandok_sfx",on?"1":"0")}catch(e){}if(!on){clearInterval(amb);amb=null;kind=""}else play("kard")};
const l=document.createElement("label");l.textContent="Hangeffektek";box.insertBefore(l,box.lastElementChild);box.insertBefore(b,box.lastElementChild)}
}
