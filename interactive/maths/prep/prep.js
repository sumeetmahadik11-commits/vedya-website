/* VEDYA Maths Mysteries · Chapter Champions
   Exam prep chapter by chapter, as per the student's school book (CBSE / ICSE).
   Same model as the VEDYA Interactive Chapters: the pencil teaches first, a Vedyon solves a similar
   example WITH the student, then the student types the answer. A wrong answer opens a step-by-step
   walk-through where the Vedyon squad helps in turn, then the student tries the same question again.
   Needs (loaded before this file): ../vedyons.js, journey/three.min.js, vedyon3d.js, journey/core.js.
   Chapter files call MP.ch({...}); see prep/SCHEMA.md. */
const PREP_NAME="School Syllabus";
const MP={chs:{},order:[],ch(d){this.chs[d.id]=d;if(!this.order.includes(d.id))this.order.push(d.id)}};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],app=$("#app");
const QS=new URLSearchParams(location.search);
const UID=(QS.get("u")||"guest").replace(/[^\w-]/g,"").slice(0,80);
const SKEY="vedya_mm_prep_"+UID;
let S={name:"",board:"",done:{},best:{},miss:[],xp:0,basics:{},hw:{},puz:{},level:1,stats:{q:0,ok:0,t:0,on:0},calc:0,seenTools:0};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(SKEY)||"{}"))}catch(e){}
if(QS.get("n")&&!S.name)S.name=QS.get("n").replace(/[<>&"]/g,"").slice(0,20);
if(QS.get("board"))S.board=QS.get("board").toUpperCase()=="ICSE"?"ICSE":"CBSE";
const save=()=>{try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}};
const me=()=>S.name||"Champ";
const MV=window.MM_VEDYONS;
const SQUAD=["zappix","shortix","cluevo","riddlo","streaka"];
const LV=["Easy","Medium","Difficult","Very advanced"],TT=[30,45,60,90];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const fmtIN=n=>{const neg=n<0;n=Math.abs(n);let [i,d]=String(n).split(".");let last=i.slice(-3),rest=i.slice(0,-3);if(rest)last=","+last;rest=rest.replace(/\B(?=(\d{2})+(?!\d))/g,",");return(neg?"−":"")+rest+last+(d?"."+d:"")};
const fmtUS=n=>{const neg=n<0;n=Math.abs(n);let [i,d]=String(n).split(".");return(neg?"−":"")+i.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(d?"."+d:"")};
const r2=x=>Math.round(x*1e9)/1e9;

/* ---------- a small, safe maths parser: used by the answer checker and the calculator ---------- */
function parse(src){const s=String(src).replace(/\s+/g,"").replace(/[−–]/g,"-").replace(/[×·]/g,"*").replace(/÷/g,"/").replace(/\*\*/g,"^");let i=0;
const peek=()=>s[i],num=()=>{let j=i;while(/[\d.]/.test(s[i]||""))i++;const t=s.slice(j,i);if(!/^\d*\.?\d+$|^\d+\.$/.test(t))throw 0;return +t};
function primary(){const c=peek();if(c=="("){i++;const v=expr();if(s[i++]!=")")throw 0;return v}if(/[\d.]/.test(c||"")){const v=num();return()=>v}if(/[a-z]/i.test(c||"")){i++;const k=c.toLowerCase();return e=>{if(!(k in e))throw 0;return e[k]}}throw 0}
function power(){let b=primary();if(peek()=="^"){i++;const e=unary();const bb=b;b=v=>Math.pow(bb(v),e(v))}return b}
function unary(){if(peek()=="-"){i++;const u=unary();return v=>-u(v)}if(peek()=="+"){i++;return unary()}return power()}
function term(){let a=unary();for(;;){const c=peek();if(c=="*"||c=="/"){i++;const b=unary(),aa=a;a=c=="*"?v=>aa(v)*b(v):v=>aa(v)/b(v)}else if(c&&/[\d.a-z(]/i.test(c)){const b=power(),aa=a;a=v=>aa(v)*b(v)}else return a}}
function expr(){let a=term();for(;;){const c=peek();if(c=="+"||c=="-"){i++;const b=term(),aa=a;a=c=="+"?v=>aa(v)+b(v):v=>aa(v)-b(v)}else return a}}
const f=expr();if(i<s.length)throw 0;f.vars=[...new Set((s.match(/[a-z]/gi)||[]).map(x=>x.toLowerCase()))].sort();return f}
const tryParse=t=>{try{return parse(t)}catch(e){return null}};

/* ---------- answer checking: commas, spaces, ₹, units and order of terms do not matter ---------- */
const UNITS=/(m\/s|km\/hr|kmph|km\/h|₹|rs\.?|rupees?|paise|crores?|lakhs?|thousands?|cm²|cm³|cm|mm|km\/h|km|m²|m³|kg|g|ml|litres?|l|m|°|degrees?|minutes?|mins?|hours?|hrs?|seconds?|secs?|days?|years?|people|students|%)/g;
function base(t){return String(t).toLowerCase().replace(/²/g,"^2").replace(/³/g,"^3").replace(/[−–]/g,"-").replace(/[×·]/g,"*").replace(/÷/g,"/").replace(/(\d)\s+(\d+)\s*\/\s*(\d+)/g,"$1_$2/$3").replace(/\s+/g,"").replace(/(\d),(?=\d)/g,"$1").replace(/^\+/,"")}
const unitless=s=>{const u=s.replace(/^(₹|rs\.?)/,"").replace(UNITS,"");return /^-?[\d._\/]+$/.test(u)?u:s};
const tidy=s=>s.replace(/^\./,"0.").replace(/-\./,"-0.").replace(/\.$/,"");
function clean(t){const s=base(t);return tidy(unitless(s))}
const mixed=s=>s.replace(/^(-?)(\d+)_(\d+)\/(\d+)$/,(m,g,a,b,c)=>g+(+a+b/c));
const asNum=s=>{s=mixed(s);if(/^-?\d*\.?\d+$/.test(s))return +s;const m=s.match(/^(-?)(\d*\.?\d+)\/(-?\d*\.?\d+)$/);return m?(m[1]?-1:1)*m[2]/m[3]:NaN};
const valOf=s=>{const n=asNum(s);if(!isNaN(n))return n;if(/[a-z_]/.test(s))return NaN;const f=tryParse(s);if(!f)return NaN;const v=f({});return isFinite(v)?v:NaN};
function sameExpr(a,b){const f=tryParse(a),g=tryParse(b);if(!f||!g||f.vars.join()!=g.vars.join()||!f.vars.length)return false;
 for(let k=0;k<4;k++){const e={};f.vars.forEach((v,j)=>e[v]=[2,3,5,7,11,1.5,-4][(j+k*2)%7]+k);const x=f(e),y=g(e);if(!isFinite(x)||Math.abs(x-y)>1e-7*Math.max(1,Math.abs(x)))return false}return true}
function matches(spec,typed){const tb=base(typed);if(!tb)return false;return String(spec).split("|").some(alt=>{const ab=base(alt);if(ab===tb)return true;
 const an=valOf(tidy(unitless(ab)));if(!isNaN(an)){const tn=valOf(tidy(unitless(tb)));return !isNaN(tn)&&Math.abs(an-tn)<1e-9*Math.max(1,Math.abs(an))}
 if(/[a-z]/.test(ab)&&/[a-z]/.test(tb)&&!(/[a-z0-9)]\s*\(|\)\s*[a-z0-9(]/.test(ab)&&!/\(/.test(tb))&&sameExpr(ab,tb))return true;const tw=tb.replace(/[\s.!,-]/g,"");return !/^[-−]/.test(tb)&&/^[a-z][a-z-]+$/.test(ab)&&/^[a-z]+$/.test(tw)&&ab.replace(/-/g,"")===tw})}
const first=k=>String(k).split("|")[0];
const isCalc=t=>{t=String(t||"");return /\d/.test(t)&&(/=/.test(t)||/\d\s*[×÷+−]\s*\(?[−-]?\d/.test(t))};

/* ---------- Vedyons ---------- */
const VNAME=k=>k=="master"?"Master Jugnu":((MV&&MV.get(k))||{name:"Fractyl"}).name;
const vsvg=(k="fractyl",mood="",size=240)=>k=="master"?ART.jugnu:(typeof V3!="undefined"&&V3?v3(k,mood,size):(MV.flat||MV.svg)(MV.get(k),{mood:mood=="cheer"?"happy":mood=="worry"?"faint":"idle"}));
const say=(text,who="fractyl",mood="")=>`<div class="say">${vsvg(who,mood,160)}<div><b>${VNAME(who)}</b><br>${text}</div></div>`;
const talk=(el,text,who="fractyl",mood="")=>{el.innerHTML=say(text,who,mood);const x=el.firstChild;x.classList.add("talking");setTimeout(()=>x.classList.remove("talking"),1800);sfx.voice()};
const studio=(top,who="fractyl",x="")=>`<div class="studio pstudio" style="top:${$("header").offsetHeight}px">${top}<div class="pres" id="${x}pres"><div class="av">${vsvg(who)}<u><s></s><s></s><s></s></u></div><div class="bub"><b id="${x}who">${VNAME(who)}</b><span id="${x}line"></span></div></div><div class="board" id="${x}board"></div><div class="panel" id="${x}panel"></div></div>`;
const speak=(x,text)=>{const l=$("#"+x+"line");if(!l)return;l.textContent=text;const p=l.closest(".pres");p.classList.add("talking");sfx.voice();setTimeout(sfx.voice,450);clearTimeout(p._t);p._t=setTimeout(()=>p.classList.remove("talking"),Math.min(3800,600+text.length*45))};
const moodOf=(x,m)=>{const c=$("#"+x+"pres canvas");if(c)c.dataset.mood=m};
function swapWho(x,k){const av=$("#"+x+"pres .av");if(!av)return;av.innerHTML=vsvg(k)+"<u><s></s><s></s><s></s></u>";$("#"+x+"who").textContent=VNAME(k);av.classList.remove("swap");void av.offsetWidth;av.classList.add("swap");sfx.pop()}
const stop=()=>{run++;paused=false;musicStop();$("#over").innerHTML="";document.body.classList.remove("instudio")};
const head=t=>`<button class="link" id="back">‹ Back</button><h2>${t}</h2>`;
const onBack=f=>{const b=$("#back");if(b)b.onclick=()=>{stop();sfx.page();f()}};
const addXP=n=>{S.xp+=n;save();const x=$("#xp");if(x)x.textContent=S.xp+" XP"};
const miss=(q,right,yours)=>{S.miss=S.miss.filter(m=>m.q!==q);S.miss.unshift({c:CID,q,right,yours});S.miss.length=Math.min(S.miss.length,60);save()};
const WHISPER=["Psst... I am watching too.","Write it, do not just read it.","Neat handwriting makes a strong memory.","Draw the picture as well, Champ.","Your teacher will ask to see this page.","I can hear your pen. Keep going."];let seen=0;
const inputRow=(id="in",ph="Type your answer")=>`<div class="row"><input id="${id}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${ph}"><button id="${id}ck" class="ckb">Check</button></div><div class="keys pk">${["−",".","/","(",")","x","^"].map(c=>`<button data-c="${c}" data-for="${id}">${c}</button>`).join("")}</div>`;
function wireKeys(root,id,onEnter){const inp=root.querySelector("#"+id);root.querySelectorAll(`.pk button[data-for="${id}"]`).forEach(b=>b.onclick=()=>{const a=inp.selectionStart??inp.value.length;inp.value=inp.value.slice(0,a)+b.dataset.c+inp.value.slice(inp.selectionEnd??a);inp.focus();sfx.tap()});inp.onkeydown=e=>{if(e.key=="Enter")onEnter()};root.querySelector("#"+id+"ck").onclick=onEnter;setTimeout(()=>{try{inp.focus({preventScroll:true})}catch(e){}},60);return inp}
function fit(){const v=window.visualViewport;if(!v)return;$$(".studio").forEach(x=>x.style.bottom=Math.max(0,innerHeight-v.height-v.offsetTop)+"px")}
window.visualViewport&&visualViewport.addEventListener("resize",fit);

/* write on the board line by line; a calculation line flashes the "write it" reminder */
function wpop(){let p=$("#wpop");if(!p){document.body.insertAdjacentHTML("beforeend",`<div class="wpop" id="wpop"><span>${vsvg("cluevo","think",64)}</span><b>Write this calculation in your notebook too</b></div>`);p=$("#wpop")}p.classList.add("on");clearTimeout(p._t);p._t=setTimeout(()=>p.classList.remove("on"),2600)}
async function pen(B,text,my,cls="",per=30){if(isCalc(text)&&!/title/.test(cls))wpop();await write(B,text,my,cls,per)}

/* notebook check, only after calculation boards */
function book(P,x,my){return new Promise(ok=>{if(!P||my!==run)return ok();sfx.page();setTimeout(sfx.voice,250);moodOf(x,"think");speak(x,`${me()}, write this calculation in your notebook. I am watching!`);
P.innerHTML=`<div class="bookq rise"><div class="whisper"><span>${ART.jugnu}</span><i>${WHISPER[seen++%WHISPER.length]}</i></div><p class="q">We are checking: is it in your notebook?</p><button class="main" id="wr" disabled>Writing... <em>5</em></button><button class="link" id="ny">Not yet</button></div>`;
const y=P.querySelector("#wr");let t=5;const tick=setInterval(()=>{if(my!==run||!y.isConnected)return clearInterval(tick);if(--t>0)y.querySelector("em").textContent=t;else{clearInterval(tick);y.disabled=false;y.textContent="Yes, I have written it"}},1000);
P.querySelector("#ny").onclick=()=>{sfx.tap();speak(x,"No hurry. I will wait. Write it slowly and neatly.")};
y.onclick=()=>{sfx.ok();addXP(2);moodOf(x,"cheer");speak(x,"I saw that! Well done.");P.innerHTML="";setTimeout(ok,700)}})}

/* ---------- step by step: each step is helped by the next Vedyon of the squad ---------- */
function coach(it,done,title="Step by step, together"){const my=++run,O=$("#over");let i=0,tries=0,busy=false;const steps=it.steps&&it.steps.length?it.steps:[["Work it out and type the answer.",first(it.k),it.why||"Read the question again slowly."]];
O.innerHTML=studio(`<div class="top"><b>${title}</b><button class="link" id="tx">Close</button></div>`,SQUAD[0],"t");O.firstChild.classList.add("asking");fit();sfx.page();
$("#over #tx").onclick=()=>{run++;O.innerHTML="";done(false)};
const B=$("#tboard"),P=$("#tpanel");B.innerHTML=`<p class="hw cq">${it.q}</p>`;
function step(){const [say_,acc,hint]=steps[i];window.__step=acc;tries=0;busy=false;const who=SQUAD[i%SQUAD.length];if(i)swapWho("t",who);
speak("t",i==0?`Let us do it step by step. Write each step in your notebook too. ${say_}`:`${VNAME(who)} here for step ${i+1}! ${say_}`);moodOf("t","");
P.innerHTML=`<p class="mini">Step ${i+1} of ${steps.length} · helper: ${VNAME(who)}</p><p class="q sq">${say_}</p>${inputRow("ci","Type this step")}<button class="link" id="ht">Need a hint?</button><div class="hint" id="hb" hidden></div>`;
const inp=wireKeys(P,"ci",check),showHint=extra=>{const h=P.querySelector("#hb");h.hidden=false;h.innerHTML=`<b>Hint:</b> ${hint||"Look at the step before."}${extra?`<br><b>This step is:</b> ${first(acc)}`:""}`};
$("#over #ht").onclick=()=>{sfx.pop();showHint(false)};
async function check(){const typed=inp.value.trim();if(busy||!typed)return;
 if(matches(acc,typed)||(i<steps.length-1&&matches(steps[steps.length-1][1],typed)&&steps.length>1&&matches(it.k,typed))){busy=true;const jump=!matches(acc,typed);sfx.ok();addXP(3);moodOf("t","cheer");inp.className="okI";
  speak("t",jump?"That is the final answer already! Let me write the steps you did in your head.":["Correct!","Yes! Perfect step.","Exactly right.","Super!"][i%4]);
  const upto=jump?steps.length:i+1;for(let j=i;j<upto;j++)await pen(B,`Step ${j+1}: ${first(steps[j][1])}`,my,"",24);hidePencil(B);i=upto;
  if(i<steps.length){if(i%2==0&&steps.some(s=>isCalc(s[1])))await nbMini(P,my);if(my!==run)return;step()}else finish()}
 else{tries++;sfx.no();moodOf("t","worry");inp.className="noI";setTimeout(()=>inp.className="",600);
  if(tries==1){speak("t","Not yet. Read the hint and try again.");showHint(false)}else{speak("t","No problem. Here it is. Copy it in your notebook, then type it.");showHint(true)}}}}
async function finish(){sfx.win();moodOf("t","cheer");speak("t","You did every step yourself! Now the same question again, on your own.");await pen(B,"Answer: "+first(it.k),my,"",26);hidePencil(B);
 P.innerHTML=`<button class="main" id="nx">Now I will try it again</button>`;$("#over #nx").onclick=()=>{run++;O.innerHTML="";done(true)}}
step()}
function nbMini(P,my){return new Promise(ok=>{if(my!==run)return ok();P.innerHTML=`<div class="bookq rise"><p class="q">Are you writing in your notebook?</p><button class="main" id="yw">Yes, I am writing</button><button class="link" id="nw2">Wait, writing now</button></div>`;speak("t",["Is that step in your notebook?","Writing it down? Show me!","Are you writing it too?"][seen++%3]);P.querySelector("#nw2").onclick=()=>{sfx.tap();speak("t","Take your time. Tap Yes when it is in your book.")};P.querySelector("#yw").onclick=()=>{sfx.ok();addXP(1);P.innerHTML="";ok()}})}
/* third time wrong: we never give up, we write it together */
function together(it,done){const my=++run,O=$("#over");O.innerHTML=studio(`<div class="top"><b>Let us write it together</b></div>`,"streaka","g");fit();const B=$("#gboard"),P=$("#gpanel");
speak("g","No problem, Champ. We never give up. Let us write it together, line by line.");
(async()=>{await pen(B,it.q,my,"title",26);for(const s of(it.steps||[]))await pen(B,first(s[1])+(s[0]&&s[0].length<70?"   ("+s[0].replace(/\.$/,"")+")":""),my,"",22);if(it.why)await pen(B,it.why,my,"",22);await pen(B,"Answer: "+first(it.k),my,"",24);hidePencil(B);
 await book(P,"g",my);if(my!==run)return;P.innerHTML=`<p class="mini">This one is saved in your Mistake Book. Try it again later.</p><button class="main" id="nx">Continue</button>`;$("#over #nx").onclick=()=>{run++;O.innerHTML="";done()}})()}

/* one typed question with the full help chain. box = element to draw in. */
function typedQ(box,it,done,opt={}){window.__it=it;const who=opt.who||"fractyl";let tries=0;const t0=Date.now();
const draw=(again)=>{box.innerHTML=`${again?`<p class="tagline">Same question, on your own now</p>`:""}${opt.noq?"":`<p class="q">${it.q}</p>`}${inputRow("in")}<div class="fb" id="fb"></div>`;const inp=wireKeys(box,"in",()=>chk(inp,again))};
function chk(inp,again){const t=inp.value.trim();if(!t)return;inp.disabled=true;box.querySelector("#inck").disabled=true;const fb=box.querySelector("#fb"),secs=Math.round((Date.now()-t0)/1000);
 if(matches(it.k,t)){sfx.ok();inp.className="okI";addXP(again?5:10);if(opt.speak)opt.speak(again?"YES! You fixed it yourself. I am proud of you.":"Correct! "+(it.why||""),"cheer");else talk(fb,again?"YES! You fixed it yourself.":"Correct! "+(it.why||""),who,"cheer");
  next(fb,"Continue",()=>done(!again,secs))}
 else{sfx.no();inp.className="noI";miss(it.q,first(it.k),t);tries++;
  if(!again){const m="Not quite, and that is fine. Let us do it step by step. Keep your notebook open.";opt.speak?opt.speak(m,"worry"):talk(fb,m,who,"worry");next(fb,"Show me step by step",()=>opt.mentor?mentorIn(()=>coach(it,()=>draw(true))):coach(it,()=>draw(true)))}
  else{const m="Almost there. We never give up!";opt.speak?opt.speak(m,"worry"):talk(fb,m,who,"worry");next(fb,"Write it together",()=>together(it,()=>done(false,secs)))}}}
draw(false)}
function next(fb,label,fn){fb.insertAdjacentHTML("beforeend",`<button class="main nx">${label}</button>`);const x=fb.lastChild;x.onclick=()=>{sfx.tap();fn()};try{x.scrollIntoView({block:"nearest"})}catch(e){}}

/* one tap question (MCQ) */
const opts=a=>shuffle(a.o.map((o,j)=>[o,j])).map(([o,j])=>`<button class="opt" data-j="${j}">${o}</button>`).join("");
const short=a=>a.o.every(o=>String(o).length<=14)?"two":"";
const mq=m=>Array.isArray(m)?{q:m[0],o:m[1],a:m[2],why:m[3],l:m[4]||0}:m;
function tapQ(box,m,done,opt={}){const a=mq(m);box.innerHTML=`<p class="q">${a.q}</p><div class="${short(a)}">${opts(a)}</div><div class="fb"></div>`;
box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const g=+b.dataset.j==a.a,fb=box.querySelector(".fb");box.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.j==a.a)x.classList.add("good")});b.classList.add(g?"good":"bad");
 if(g){sfx.ok();addXP(5);talk(fb,"Correct! "+(a.why||""),opt.who||"zappix","cheer")}else{sfx.no();miss(a.q,a.o[a.a],b.textContent);talk(fb,`The answer is <b>${a.o[a.a]}</b>. ${a.why||""}`,"cluevo","worry")}
 next(fb,opt.label||"Continue",()=>done(g))})}

/* ---------- chapter state ---------- */
let CID=QS.get("ch")||"";const CH=()=>MP.chs[CID];const key=s=>CID+":"+s;
const timeFmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;

/* a wrong answer in a lesson: Master Jugnu appears full screen, then a squad Vedyon takes the student's hand */
function mentorIn(go){const O=$("#over"),k=SQUAD[(seen++)%SQUAD.length];sfx.ult();
O.innerHTML=`<div class="mentor talking"><div class="stars"></div><div class="big3d">${ART.jugnu}</div><div class="mtalk"><b>Master Jugnu</b><p>Stop, ${me()}! A wrong answer only shows us where to look. We never give up.</p></div><button class="main" id="mg">Show me</button></div>`;sfx.voice();
$("#over #mg").onclick=()=>{sfx.page();O.innerHTML=`<div class="mentor talking"><div class="stars"></div><div class="big3d">${vsvg(k,"hand",420)}</div><div class="mtalk"><b>${VNAME(k)}</b><p>Hold my hand, Champ! We will solve it step by step. You type each step, and we watch your notebook.</p></div><button class="main" id="mg">Let us solve it</button></div>`;sfx.voice();$("#over #mg").onclick=()=>{sfx.page();O.innerHTML="";go()}}}
