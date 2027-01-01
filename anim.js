// Mozgó harcosok: idle lebegés, támadás, találat, kiütés
{
const st=document.createElement("style");
st.textContent=`
.vs .p,.arena span{display:inline-block}
.vs .p{animation:bob 1.4s ease-in-out infinite}
.vs .f:last-child .p{animation-delay:-.7s}
@keyframes bob{50%{transform:translateY(-7px) rotate(3deg) scale(1.05)}}
.arena{position:relative;display:flex;justify-content:space-between;align-items:flex-end;height:120px;margin:.5rem 0;padding:0 8%;border-bottom:4px solid #c9a24a;font-size:4rem;overflow:hidden}
.arena .me{animation:bob 1.2s infinite}.arena .foe{animation:bob 1.2s -.6s infinite}
.arena .me.att{animation:attR .9s 2}.arena .foe.att{animation:attL .9s 2}
.arena .hurt2{animation:pain .9s .35s 2}
.arena .ko{animation:ko 1s .8s forwards}
.arena b{position:absolute;top:35%;font-size:3rem;opacity:0;animation:boom .6s .4s 2}
@keyframes attR{45%{transform:translateX(min(45vw,200px)) rotate(20deg) scale(1.2)}}
@keyframes attL{45%{transform:translateX(max(-45vw,-200px)) rotate(-20deg) scale(1.2)}}
@keyframes pain{20%{transform:translateX(-12px) rotate(-18deg);filter:brightness(2) saturate(3)}60%{transform:translateX(12px) rotate(12deg)}}
@keyframes ko{to{transform:rotate(90deg) translateY(10px);opacity:.35}}
@keyframes boom{40%{opacity:1;transform:scale(1.5)}}
@media(prefers-reduced-motion:reduce){.vs .p,.arena *{animation:none!important}}`;
document.head.append(st);
const hitA=hit;
hit=(x,y)=>{const f=S.foe,hp=S.hp,fhp=f.hp;hitA(x,y);
const dealt=fhp-f.hp,got=hp-S.hp;
const me=(typeof FACE!=="undefined"&&FACE[S.hero])||"🧝",him=typeof foeFace==="function"?foeFace(f.name):"👹";
const meC=["me",dealt>0?"att":got>0?"hurt2":"att",S.hp<=0?"ko":""].join(" ");
const foeC=["foe",got>0?"att":dealt>0?"hurt2":"att",f.hp<=0?"ko":""].join(" ");
const html=`<div class="arena" aria-hidden="true"><span class="${meC}">${me}</span><b style="left:${got>0&&!dealt?"15%":dealt>0&&!got?"70%":"43%"}">${dealt||got?"💥":"🛡️"}</b><span class="${foeC}">${him}</span></div>`;
const h=!win.hidden&&win.querySelector("h2");
if(h)h.insertAdjacentHTML("afterend",html);else $("page").querySelector("#art")?.insertAdjacentHTML("afterend",html)};
}
