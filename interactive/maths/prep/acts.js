/* Chapter Champions · interactive activities (puzzles, drawing, writing).
   Every activity: ACT[type](box, spec, done(score,total)). A scene {act:{type,...}} or a puzzle uses them. */
const ACT={};
const actHead=(sp,def)=>`<p class="q">${sp.prompt||def}</p>`;
const doneBtn=(box,label,fn)=>{box.insertAdjacentHTML("beforeend",`<button class="main nx">${label}</button>`);box.lastChild.onclick=()=>{sfx.tap();fn()};try{box.lastChild.scrollIntoView({block:"nearest"})}catch(e){}};
const tip=(box,html,good)=>{let f=box.querySelector(".atip");if(!f){box.insertAdjacentHTML("beforeend",`<p class="atip"></p>`);f=box.querySelector(".atip")}f.className="atip "+(good?"g":"r");f.innerHTML=html};

/* flip puzzle: memory cards, find the matching pairs */
ACT.flip=(box,sp,done)=>{const cards=shuffle(sp.pairs.flatMap((p,i)=>[[p[0],i],[p[1],i]]));let open=[],got=0,moves=0,lock=false;
box.innerHTML=actHead(sp,"Flip two cards. Find the matching pairs.")+`<p class="mini" id="fm">Moves: 0 · Pairs: 0 / ${sp.pairs.length}</p><div class="fgrid">${cards.map((c,j)=>`<button class="fcard" data-j="${j}"><span class="fb">?</span><span class="ff">${c[0]}</span></button>`).join("")}</div>`;
box.querySelectorAll(".fcard").forEach(b=>b.onclick=()=>{if(lock||b.classList.contains("up"))return;b.classList.add("up");sfx.tap();open.push(b);if(open.length<2)return;moves++;lock=true;const [x,y]=open;
 if(cards[x.dataset.j][1]==cards[y.dataset.j][1]){setTimeout(()=>{x.classList.add("got");y.classList.add("got");sfx.ok();got++;open=[];lock=false;upd();if(got==sp.pairs.length){sfx.win();addXP(10);tip(box,`All pairs found in ${moves} moves!`,true);doneBtn(box,"Continue",()=>done(Math.max(0,sp.pairs.length*2-moves+sp.pairs.length),sp.pairs.length*2))}},350)}
 else setTimeout(()=>{x.classList.remove("up");y.classList.remove("up");sfx.no();open=[];lock=false;upd()},850)});
const upd=()=>box.querySelector("#fm").textContent=`Moves: ${moves} · Pairs: ${got} / ${sp.pairs.length}`};

/* sort: tap the right bin for each item */
ACT.sort=(box,sp,done)=>{const items=shuffle(sp.items);let n=0,sc=0;
const show=()=>{const it=items[n];box.innerHTML=actHead(sp,"Put each card in the right box.")+`<p class="mini">${n+1} of ${items.length}</p><div class="sitem rise">${it[0]}</div><div class="bins">${sp.bins.map((b,j)=>`<button class="bin" data-j="${j}">${b}</button>`).join("")}</div>`;
 box.querySelectorAll(".bin").forEach(b=>b.onclick=()=>{box.querySelectorAll(".bin").forEach(x=>x.disabled=true);const g=+b.dataset.j==it[1];b.classList.add(g?"good":"bad");box.querySelector(`.bin[data-j="${it[1]}"]`).classList.add("good");
  if(g){sc++;sfx.ok();addXP(2)}else sfx.no();tip(box,(g?"Right! ":"It goes in <b>"+sp.bins[it[1]]+"</b>. ")+(it[2]||""),g);doneBtn(box,n<items.length-1?"Next card":"Finish",()=>++n<items.length?show():end())})};
const end=()=>{sfx.win();box.innerHTML=actHead(sp,"")+`<div class="board center"><p class="big">${sc} / ${items.length}</p></div>`;doneBtn(box,"Continue",()=>done(sc,items.length))};show()};

/* order: tap the tiles in the right order */
ACT.order=(box,sp,done)=>{const right=sp.items.slice();const tiles=shuffle(right.map((t,i)=>[t,i]));let n=0,errs=0;
box.innerHTML=actHead(sp,"Tap the cards in order.")+`<div class="otiles">${tiles.map(([t,i])=>`<button class="otile" data-i="${i}">${t}</button>`).join("")}</div><div class="oline" id="ol"></div>`;
box.querySelectorAll(".otile").forEach(b=>b.onclick=()=>{if(+b.dataset.i==n){b.disabled=true;b.classList.add("good");sfx.tap();box.querySelector("#ol").insertAdjacentHTML("beforeend",`<span>${b.innerHTML}</span>`);if(++n==right.length){sfx.win();addXP(8);tip(box,errs?`Done with ${errs} slip${errs>1?"s":""}. ${sp.why||""}`:`Perfect order! ${sp.why||""}`,true);doneBtn(box,"Continue",()=>done(Math.max(0,right.length-errs),right.length))}}
 else{errs++;sfx.no();b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),500);tip(box,sp.hint||"Not that one yet. Compare again.",false)}})};

/* number line: tap the place where the number lives */
ACT.nl=(box,sp,done)=>{const {min,max,step}=sp,lab=sp.lab||1,N=Math.round((max-min)/step),X=v=>20+(v-min)/(max-min)*320;let n=0,sc=0,tries=0;
const lb=v=>sp.fmt=="frac"?fracLabel(v,sp.den||1):sp.fmt=="int"?(v<0?"−"+(-v):String(v)):String(r2(v)).replace("-","−");
const svg=()=>{let g=`<path d="M10 60h340" stroke="#1d4ed8" stroke-width="3"/><path d="M350 60l-8 -5v10z" fill="#1d4ed8"/>`;for(let k=0;k<=N;k++){const v=r2(min+k*step),big=k%lab==0;g+=`<path d="M${X(v)} ${big?48:53}v${big?24:14}" stroke="#334155" stroke-width="${big?2:1}"/>`+(big?`<text x="${X(v)}" y="92" font-size="12" text-anchor="middle" fill="#334155">${lb(v)}</text>`:"")+`<rect class="hitk" data-k="${k}" x="${X(v)-160/N}" y="20" width="${320/N}" height="80" fill="transparent"/>`}return `<svg viewBox="0 0 360 110" class="nlsvg">${g}<g id="mk"></g></svg>`};
const show=()=>{const [v,label]=sp.targets[n];tries=0;box.innerHTML=actHead(sp,"Tap the number line where the number belongs.")+`<p class="mini">${n+1} of ${sp.targets.length}</p><p class="nlq">Place <b>${label}</b></p>${svg()}`;
 box.querySelectorAll(".hitk").forEach(h=>h.onclick=()=>{const k=+h.dataset.k,val=r2(min+k*step),mk=box.querySelector("#mk"),g=Math.abs(val-v)<step/2;
  mk.innerHTML+=`<circle cx="${X(val)}" cy="60" r="7" fill="${g?"#16a34a":"#dc2626"}"/>`;
  if(g){if(!tries)sc++;sfx.ok();addXP(3);box.querySelectorAll(".hitk").forEach(x=>x.onclick=null);mk.innerHTML+=`<text x="${X(v)}" y="38" font-size="14" font-weight="700" text-anchor="middle" fill="#16a34a">${label}</text>`;tip(box,"Exactly there! "+(sp.why||""),true);doneBtn(box,n<sp.targets.length-1?"Next number":"Finish",()=>++n<sp.targets.length?show():end())}
  else{tries++;sfx.no();tip(box,tries>1?`Look: it is ${v<val?"to the left":"to the right"} of that point. Each small gap is ${lb(step)}${sp.fmt=="frac"?"":""}.`:"Not there. Count the small gaps from a labelled mark.",false)}})};
const end=()=>{sfx.win();box.innerHTML=actHead(sp,"")+`<div class="board center"><p class="big">${sc} / ${sp.targets.length}</p><p>placed on the first try</p></div>`;doneBtn(box,"Continue",()=>done(sc,sp.targets.length))};show()};
const fracLabel=(v,d)=>{const n=Math.round(v*d);if(n%d==0)return String(n/d).replace("-","−");const g=(a,b)=>b?g(b,a%b):a,k=Math.abs(g(n,d));return (n<0?"−":"")+Math.abs(n/k)+"/"+d/k};

/* place-value builder: tap + and − on each column to make the number */
ACT.build=(box,sp,done)=>{const cols=sp.cols||["Cr","TL","L","TTh","Th","H","T","O"],names=sp.names||{Cr:"Crore",TL:"Ten lakh",L:"Lakh",TTh:"Ten thousand",Th:"Thousand",H:"Hundred",T:"Ten",O:"One"};let n=0,sc=0;
const targets=sp.targets||[[sp.target,sp.say||fmtIN(sp.target)]];
const show=()=>{const [t,label]=targets[n],d=cols.map(()=>0);let tries=0;
 box.innerHTML=actHead(sp,"Build the number with the place value columns.")+`<p class="nlq">Make: <b>${label}</b></p><div class="pvb">${cols.map((c,j)=>`<div class="pvc"><button data-j="${j}" data-d="1">+</button><b id="pv${j}">0</b><button data-j="${j}" data-d="-1">−</button><small>${c}</small></div>`).join("")}</div><p class="pvnow">Your number: <b id="pvn">0</b></p><button class="main" id="pvck">Check my number</button>`;
 const val=()=>+d.join("");const upd=()=>{cols.forEach((c,j)=>box.querySelector("#pv"+j).textContent=d[j]);box.querySelector("#pvn").textContent=fmtIN(val())};
 box.querySelectorAll(".pvc button").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;d[j]=(d[j]+ +b.dataset.d+10)%10;sfx.tap();upd()});
 box.querySelector("#pvck").onclick=()=>{if(val()==t){if(!tries)sc++;sfx.ok();addXP(4);tip(box,`Yes! ${fmtIN(t)}. ${sp.why||""}`,true);box.querySelector("#pvck").remove();doneBtn(box,n<targets.length-1?"Next number":"Finish",()=>++n<targets.length?show():end())}
  else{tries++;sfx.no();const want=String(t).padStart(cols.length,"0"),bad=cols.find((c,j)=>+want[j]!=d[j]);tip(box,tries>1?`Check the <b>${names[bad]||bad}</b> column.`:"Not yet. Read the number again, place by place.",false)}}};
const end=()=>{sfx.win();box.innerHTML=actHead(sp,"")+`<div class="board center"><p class="big">${sc} / ${targets.length}</p></div>`;doneBtn(box,"Continue",()=>done(sc,targets.length))};show()};

/* commas: tap the gaps to put the commas, Indian or international */
ACT.comma=(box,sp,done)=>{const list=sp.nums;let n=0,sc=0;
const show=()=>{const [num,sys]=list[n],ds=String(num).split("");const want=new Set();const L=ds.length;
 if(sys=="indian"){if(L>3){want.add(L-3);for(let k=L-5;k>0;k-=2)want.add(k)}}else{for(let k=L-3;k>0;k-=3)want.add(k)}
 const on=new Set();let tries=0;
 box.innerHTML=actHead(sp,"Tap the gaps between digits to put the commas.")+`<p class="nlq">${sys=="indian"?"Indian system (lakh, crore)":"International system (million)"}</p><div class="cmrow">${ds.map((c,j)=>(j?`<button class="cgap" data-k="${j}">·</button>`:"")+`<b>${c}</b>`).join("")}</div><button class="main" id="cmck">Check</button>`;
 box.querySelectorAll(".cgap").forEach(b=>b.onclick=()=>{const k=+b.dataset.k;on.has(k)?on.delete(k):on.add(k);b.textContent=on.has(k)?",":"·";b.classList.toggle("on");sfx.tap()});
 box.querySelector("#cmck").onclick=()=>{const g=on.size==want.size&&[...want].every(k=>on.has(k));if(g){if(!tries)sc++;sfx.ok();addXP(3);tip(box,`Correct: ${sys=="indian"?fmtIN(num):fmtUS(num)}`,true);box.querySelector("#cmck").remove();doneBtn(box,n<list.length-1?"Next number":"Finish",()=>++n<list.length?show():end())}
  else{tries++;sfx.no();tip(box,sys=="indian"?"Indian system: first comma after 3 digits from the right, then after every 2 digits.":"International system: a comma after every 3 digits from the right.",false)}}};
const end=()=>{sfx.win();box.innerHTML=actHead(sp,"")+`<div class="board center"><p class="big">${sc} / ${list.length}</p></div>`;doneBtn(box,"Continue",()=>done(sc,list.length))};show()};

/* make the target: tap the boxes to change the signs (and brackets) until the value is right */
ACT.ops=(box,sp,done)=>{const list=sp.list||[sp];let n=0,sc=0;
const show=()=>{const it=list[n],nums=it.nums,ops=it.ops||"+−×÷",cur=nums.slice(1).map(()=>0),br=[0,0];let tries=0;
 const expr=()=>{let s="";nums.forEach((x,j)=>{if(it.br&&br[0]==j&&br[1]>j)s+="(";s+=x;if(it.br&&br[1]==j&&br[1]>br[0])s+=")";if(j<cur.length)s+=ops[cur[j]]});return s};
 const val=()=>{const f=tryParse(expr());return f?r2(f({})):NaN};
 box.innerHTML=actHead(sp,"Tap the yellow boxes to choose the signs. Make the target!")+`<p class="nlq">Target: <b>${it.target}</b></p><div class="opsrow" id="or"></div>${it.br?`<p class="mini">Tap two numbers to put brackets around them (and what is between).</p>`:""}<p class="pvnow">Value now: <b id="ov"></b></p><button class="main" id="ock">Check</button>`;
 const render=()=>{const r=box.querySelector("#or");r.innerHTML=nums.map((x,j)=>`<button class="onum ${it.br&&j>=br[0]&&j<=br[1]&&br[1]>br[0]?"inbr":""}" data-j="${j}">${x}</button>`+(j<cur.length?`<button class="oop" data-j="${j}">${ops[cur[j]]}</button>`:"")).join("");
  r.querySelectorAll(".oop").forEach(b=>b.onclick=()=>{cur[+b.dataset.j]=(cur[+b.dataset.j]+1)%ops.length;sfx.tap();render()});
  if(it.br){let sel=null;r.querySelectorAll(".onum").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;sfx.tap();if(sel==null){sel=j;b.classList.add("sel")}else{br[0]=Math.min(sel,j);br[1]=Math.max(sel,j);if(br[0]==br[1])br[0]=br[1]=0;sel=null;render()}})}
  const v=val();box.querySelector("#ov").textContent=isNaN(v)?"?":String(v).replace("-","−")};render();
 box.querySelector("#ock").onclick=()=>{if(Math.abs(val()-it.target)<1e-9){if(!tries)sc++;sfx.ok();addXP(5);tip(box,`${expr()} = ${it.target}. ${it.why||"Brilliant!"}`,true);box.querySelector("#ock").remove();doneBtn(box,n<list.length-1?"Next puzzle":"Finish",()=>++n<list.length?show():end())}
  else{tries++;sfx.no();tip(box,tries>1&&it.hint?it.hint:"Not yet. Remember: × and ÷ are done before + and −.",false)}}};
const end=()=>{sfx.win();box.innerHTML=actHead(sp,"")+`<div class="board center"><p class="big">${sc} / ${list.length}</p><p>solved on the first try</p></div>`;doneBtn(box,"Continue",()=>done(sc,list.length))};show()};

/* number pyramid: each brick is the sum (or product) of the two bricks under it */
ACT.pyramid=(box,sp,done)=>{const op=sp.op||"+",base=sp.base;const rows=[base.slice()];while(rows[rows.length-1].length>1){const p=rows[rows.length-1];rows.push(p.slice(1).map((x,j)=>r2(op=="×"?p[j]*x:p[j]+x)))}
const give=new Set((sp.give||[]).map(a=>a.join(",")));if(!sp.give)base.forEach((x,j)=>give.add("0,"+j));
const shown=v=>sp.fmt?sp.fmt(v):String(v).replace("-","−");
box.innerHTML=actHead(sp,`Each brick = ${op=="×"?"product":"sum"} of the two bricks under it. Fill the empty bricks.`)+`<div class="pyr">${rows.slice().reverse().map((row,ri)=>{const r=rows.length-1-ri;return `<div class="prow">${row.map((v,j)=>give.has(r+","+j)?`<span class="brick">${shown(v)}</span>`:`<input class="brick in" data-r="${r}" data-j="${j}" autocomplete="off">`).join("")}</div>`}).join("")}</div><button class="main" id="pck">Check bricks</button>`;
let tries=0;box.querySelector("#pck").onclick=()=>{let bad=0,tot=0;box.querySelectorAll("input.brick").forEach(i=>{tot++;const v=rows[+i.dataset.r][+i.dataset.j];const g=matches(String(v),i.value);i.classList.toggle("okI",g);i.classList.toggle("noI",!g);if(!g)bad++});
 if(!bad){sfx.win();addXP(8);tip(box,"Every brick is right. Pyramid complete!",true);box.querySelector("#pck").remove();doneBtn(box,"Continue",()=>done(tries?Math.max(1,tot-tries):tot,tot))}
 else{tries++;sfx.no();tip(box,`${bad} brick${bad>1?"s":""} not right yet (red). ${op=="×"?"Multiply":"Add"} the two bricks just below.`,false)}}};

/* angles: two parallel lines cut by a transversal (or two crossing lines). Angles 1 to 8. */
function angleVals(t){return [0,t,180-t,t,180-t,t,180-t,t,180-t]}
const ANG_POS={1:"above right",2:"above left",3:"below left",4:"below right"};
function angleSvg(sp,lit={}){const two=sp.lines!="cross",P=[two?200:180,two?50:80],Q=[150,130],D=[50,-80],L=(x,y,c="#1d4ed8",w=3)=>`<path d="M${x[0]} ${x[1]}L${y[0]} ${y[1]}" stroke="${c}" stroke-width="${w}"/>`;
 const pos=(C,k)=>{const off={1:[22,-12],2:[-24,-12],3:[-22,18],4:[24,18]}[k];return[C[0]+off[0],C[1]+off[1]]};
 let g=L([20,P[1]],[340,P[1]])+(two?L([20,Q[1]],[340,Q[1]]):"")+(two?L([P[0]+D[0]*.55,P[1]+D[1]*.55],[Q[0]-D[0]*.55,Q[1]-D[1]*.55],"#7c3aed",3):L([P[0]+D[0]*.9,P[1]+D[1]*.9],[P[0]-D[0]*.9,P[1]-D[1]*.9],"#7c3aed",3));
 if(two)g+=`<path d="M300 ${P[1]-5}l8 5-8 5M300 ${Q[1]-5}l8 5-8 5" stroke="#1d4ed8" stroke-width="2" fill="none"/>`;
 const nums=two?[1,2,3,4,5,6,7,8]:[1,2,3,4];nums.forEach(k=>{const C=k<=4?P:Q,kk=(k-1)%4+1,[x,y]=pos(C,kk);g+=`<g class="ang" data-k="${k}"><circle cx="${x}" cy="${y-4}" r="13" fill="${lit[k]||"#fff"}" stroke="#94a3b8"/><text x="${x}" y="${y+1}" font-size="13" font-weight="700" text-anchor="middle" fill="#0f172a">${lit["t"+k]||k}</text></g>`});
 return `<svg viewBox="0 0 360 ${two?185:160}" class="angsvg">${g}</svg>`}
ACT.angles=(box,sp,done)=>{const list=sp.list||[sp];let n=0,sc=0;
const show=()=>{const it=list[n],t=it.t||R(35,75),V=angleVals(t),gk=it.given||1;let tries=0;const two=it.lines!="cross";
 const label=k=>`angle ${k}`;
 if(it.mode=="tap"){const want=new Set((two?[1,2,3,4,5,6,7,8]:[1,2,3,4]).filter(k=>V[k]==V[gk])),picked=new Set([gk]);const lit={[gk]:"#fde68a",["t"+gk]:V[gk]+"°"};
  const draw=()=>{box.innerHTML=actHead(it,`Angle ${gk} is ${V[gk]}°. Tap every angle that is also ${V[gk]}°.`)+angleSvg(it,lit)+`<button class="main" id="ack">Check</button>`;
   box.querySelectorAll(".ang").forEach(a=>a.onclick=()=>{const k=+a.dataset.k;if(k==gk)return;picked.has(k)?(picked.delete(k),delete lit[k]):(picked.add(k),lit[k]="#bfdbfe");sfx.tap();draw()});
   box.querySelector("#ack").onclick=()=>{const g=picked.size==want.size&&[...want].every(k=>picked.has(k));if(g){if(!tries)sc++;sfx.ok();addXP(5);[...want].forEach(k=>{lit[k]="#bbf7d0";lit["t"+k]=V[k]+"°"});draw();box.querySelector("#ack").remove();tip(box,(two?"Vertically opposite, corresponding and alternate angles are equal.":"Vertically opposite angles are equal.")+" "+(it.why||""),true);doneBtn(box,n<list.length-1?"Next":"Finish",()=>++n<list.length?show():end())}
    else{tries++;sfx.no();tip(box,two?"Look for vertically opposite, corresponding (same position at the other line) and alternate angles.":"Look across the crossing point.",false)}}};draw()}
 else if(it.mode=="type"){const ask=it.ask,lit={[gk]:"#fde68a",["t"+gk]:V[gk]+"°",[ask]:"#bfdbfe",["t"+ask]:"?"};box.innerHTML=actHead(it,`Angle ${gk} = ${V[gk]}°. Find angle ${ask}.`)+angleSvg(it,lit)+inputRow("ain","Angle in degrees")+`<div id="afb"></div>`;
  const inp=wireKeys(box,"ain",()=>{if(!inp.value.trim())return;if(matches(String(V[ask]),inp.value)){if(!tries)sc++;sfx.ok();addXP(5);inp.className="okI";tip(box,`Angle ${ask} = ${V[ask]}°. ${V[ask]==V[gk]?"Equal angles.":"They add up to 180°: "+V[gk]+"° + "+V[ask]+"° = 180°."}`,true);box.querySelector("#ainck").disabled=true;doneBtn(box,n<list.length-1?"Next":"Finish",()=>++n<list.length?show():end())}
   else{tries++;sfx.no();inp.className="noI";tip(box,tries>1?`Is angle ${ask} equal to angle ${gk}, or do they make a straight line (180°)?`:"Not yet. Find how the two angles are related first.",false)}})}
 else{const [a,b]=it.pair,rel=angleRel(a,b),choices=two?["Corresponding angles","Alternate angles","Interior angles on the same side","Vertically opposite angles","Linear pair"]:["Vertically opposite angles","Linear pair"];const lit={[a]:"#fde68a",[b]:"#fde68a"};
  box.innerHTML=actHead(it,`What is the name of the pair: angle ${a} and angle ${b}?`)+angleSvg(it,lit)+`<div>${choices.map(c=>`<button class="opt" data-c="${c}">${c}</button>`).join("")}</div>`;
  box.querySelectorAll(".opt").forEach(o=>o.onclick=()=>{const g=o.dataset.c==rel;o.classList.add(g?"good":"bad");if(g){box.querySelectorAll(".opt").forEach(x=>x.disabled=true);if(!tries)sc++;sfx.ok();addXP(4);tip(box,`${rel}: ${V[a]==V[b]?"they are equal.":"they add up to 180°."}`,true);doneBtn(box,n<list.length-1?"Next":"Finish",()=>++n<list.length?show():end())}else{tries++;o.disabled=true;sfx.no();tip(box,"Think about where each angle sits: above or below, left or right, at which line.",false)}})}};
const end=()=>{sfx.win();box.innerHTML=actHead(sp,"")+`<div class="board center"><p class="big">${sc} / ${list.length}</p></div>`;doneBtn(box,"Continue",()=>done(sc,list.length))};show()};
function angleRel(a,b){if(a>b)[a,b]=[b,a];const pa=(a-1)%4+1,pb=(b-1)%4+1,same=(a<=4)==(b<=4);
 if(same)return (pa+2-1)%4+1==pb||(pb+2-1)%4+1==pa?"Vertically opposite angles":"Linear pair";
 if(pa==pb)return "Corresponding angles";const inside=k=>k==3||k==4;/* below the top line, above the bottom line */const inA=inside(pa),inB=pb==1||pb==2;
 if(inA&&inB)return (pa==3&&pb==1)||(pa==4&&pb==2)?"Alternate angles":"Interior angles on the same side";
 if(!inA&&!inB)return (pa==1&&pb==3)||(pa==2&&pb==4)?"Alternate angles":"Exterior angles";return "Not a named pair"}

/* angle maker: turn the ray to make the angle */
ACT.slider=(box,sp,done)=>{const list=sp.targets;let n=0,sc=0;
const show=()=>{const t=list[n];let tries=0;box.innerHTML=actHead(sp,"Drag the slider to turn the ray. Make the angle.")+`<p class="nlq">Make <b>${t}°</b></p><svg viewBox="0 0 300 170" class="angsvg"><path d="M40 150h230" stroke="#1d4ed8" stroke-width="4"/><path id="ray" d="M40 150h220" stroke="#7c3aed" stroke-width="4"/><path id="arc" fill="#fde68a88" stroke="#f59e0b"/><text id="deg" x="150" y="60" font-size="22" font-weight="700" fill="#1d4ed8" text-anchor="middle">0°</text><circle cx="40" cy="150" r="5" fill="#0f172a"/></svg><input type="range" id="rg" min="0" max="180" value="10" class="rng"><button class="main" id="sck">This is ${t}°</button>`;
 const rg=box.querySelector("#rg"),upd=()=>{const d=+rg.value,a=d*Math.PI/180;box.querySelector("#ray").setAttribute("d",`M40 150L${40+220*Math.cos(a)} ${150-220*Math.sin(a)}`);box.querySelector("#arc").setAttribute("d",`M40 150h50A50 50 0 0 0 ${40+50*Math.cos(a)} ${150-50*Math.sin(a)}Z`);box.querySelector("#deg").textContent=d+"°";if(d%5==0)sfx.tap()};rg.oninput=upd;upd();
 box.querySelector("#sck").onclick=()=>{if(Math.abs(+rg.value-t)<=2){if(!tries)sc++;sfx.ok();addXP(3);tip(box,`${t}°: ${t<90?"an acute angle":t==90?"a right angle":t<180?"an obtuse angle":"a straight angle"}.`,true);box.querySelector("#sck").remove();doneBtn(box,n<list.length-1?"Next angle":"Finish",()=>++n<list.length?show():end())}else{tries++;sfx.no();tip(box,`That is ${rg.value}°. Turn ${+rg.value<t?"up (more)":"down (less)"}.`,false)}}};
const end=()=>{sfx.win();box.innerHTML=actHead(sp,"")+`<div class="board center"><p class="big">${sc} / ${list.length}</p></div>`;doneBtn(box,"Continue",()=>done(sc,list.length))};show()};

/* match: tap one on the left, then its partner on the right */
ACT.match=(box,sp,done)=>{const L=sp.pairs.map((p,i)=>[p[0],i]),Rt=shuffle(sp.pairs.map((p,i)=>[p[1],i]));let sel=null,got=0,errs=0;
box.innerHTML=actHead(sp,"Tap a card on the left, then its partner on the right.")+`<div class="mcols"><div>${L.map(([t,i])=>`<button class="ml" data-i="${i}">${t}</button>`).join("")}</div><div>${Rt.map(([t,i])=>`<button class="mr" data-i="${i}">${t}</button>`).join("")}</div></div>`;
box.querySelectorAll(".ml").forEach(b=>b.onclick=()=>{box.querySelectorAll(".ml").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");sel=b;sfx.tap()});
box.querySelectorAll(".mr").forEach(b=>b.onclick=()=>{if(!sel)return tip(box,"First tap a card on the left.",false);if(sel.dataset.i==b.dataset.i){sel.disabled=b.disabled=true;sel.classList.add("good");b.classList.add("good");sel.classList.remove("sel");sel=null;sfx.ok();if(++got==sp.pairs.length){sfx.win();addXP(8);tip(box,errs?`All matched, with ${errs} wrong tap${errs>1?"s":""}.`:"All matched, no mistakes!",true);doneBtn(box,"Continue",()=>done(Math.max(0,sp.pairs.length-errs),sp.pairs.length))}}else{errs++;sfx.no();b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),500)}})};

/* true or trap: quick decisions */
ACT.tf=(box,sp,done)=>{const L=shuffle(sp.items);let n=0,sc=0;
const show=()=>{const [s,t,why]=L[n];box.innerHTML=actHead(sp,"True, or a trap?")+`<p class="mini">${n+1} of ${L.length}</p><div class="sitem rise">${s}</div><div class="two"><button class="opt tfb" data-v="1">True</button><button class="opt tfb" data-v="0">Trap</button></div>`;
 box.querySelectorAll(".tfb").forEach(b=>b.onclick=()=>{const g=(b.dataset.v=="1")==!!t;box.querySelectorAll(".tfb").forEach(x=>x.disabled=true);b.classList.add(g?"good":"bad");if(g){sc++;sfx.ok()}else sfx.no();tip(box,(t?"True. ":"Trap! ")+(why||""),g);doneBtn(box,n<L.length-1?"Next":"Finish",()=>++n<L.length?show():end())})};
const end=()=>{sfx.win();box.innerHTML=actHead(sp,"")+`<div class="board center"><p class="big">${sc} / ${L.length}</p></div>`;doneBtn(box,"Continue",()=>done(sc,L.length))};show()};

/* drawing pad: draw or write, then compare with the model and mark yourself */
ACT.draw=(box,sp,done)=>{box.innerHTML=actHead(sp,"Draw it here with your finger or pen.")+(sp.given?`<div class="given">${sp.given}</div>`:"")+`<div class="padwrap"><canvas class="pad ${sp.grid?"grid":sp.lines?"lined":""}" width="640" height="${sp.h||420}"></canvas></div><div class="row padbar"><button id="pu">Undo</button><button id="pc">Clear</button><button id="pk" class="pkol">Pen</button></div><button class="main" id="pdone">I am done, show the model</button><div id="pm"></div>`;
const cv=box.querySelector("canvas"),g=cv.getContext&&cv.getContext("2d");const strokes=[];let cur=null,col="#1e293b";
const redraw=()=>{if(!g)return;g.clearRect(0,0,cv.width,cv.height);g.lineCap=g.lineJoin="round";strokes.forEach(s=>{g.strokeStyle=s.c;g.lineWidth=s.c=="#fff"?22:4;g.beginPath();s.p.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()})};
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
cv.onpointerdown=e=>{cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);cur={c:col,p:[pt(e)]};strokes.push(cur);e.preventDefault()};cv.onpointermove=e=>{if(!cur)return;cur.p.push(pt(e));if(cur.p.length%6==0)sfx.pencil();redraw()};cv.onpointerup=cv.onpointercancel=()=>cur=null;
box.querySelector("#pu").onclick=()=>{strokes.pop();redraw()};box.querySelector("#pc").onclick=()=>{strokes.length=0;redraw()};
box.querySelector("#pk").onclick=e=>{col=col=="#1e293b"?"#2563eb":col=="#2563eb"?"#dc2626":col=="#dc2626"?"#fff":"#1e293b";e.target.textContent=col=="#fff"?"Eraser":"Pen";e.target.style.color=col=="#fff"?"#64748b":col};
box.querySelector("#pdone").onclick=()=>{sfx.page();box.querySelector("#pdone").remove();const m=box.querySelector("#pm");m.innerHTML=`<div class="model"><b>Model answer</b>${sp.model?`<div>${Array.isArray(sp.model)?sp.model.map(x=>`<p class="hw">${x}</p>`).join(""):sp.model}</div>`:""}${sp.modelPic?`<div class="pic">${sp.modelPic}</div>`:""}${sp.checks?`<p class="mini">Check yourself:</p><ul class="chk">${sp.checks.map(c=>`<li><label><input type="checkbox"> ${c}</label></li>`).join("")}</ul>`:""}</div><div class="two"><button class="opt" id="mine">Mine matches</button><button class="opt" id="fix">Let me fix mine</button></div>`;
 m.querySelector("#mine").onclick=()=>{sfx.win();addXP(6);done(1,1)};m.querySelector("#fix").onclick=()=>{sfx.tap();talk(m,"Good choice. Fix it on your pad, then tap Mine matches.","streaka","")||0;m.insertAdjacentHTML("beforeend",`<button class="main" id="mine2">Fixed, mine matches now</button>`);m.querySelector("#mine2").onclick=()=>{sfx.win();addXP(4);done(1,1)}};try{m.scrollIntoView({block:"nearest"})}catch(e){}}};
ACT.write=(box,sp,done)=>ACT.draw(box,Object.assign({lines:true,prompt:"Write your answer in your own handwriting."},sp),done);

/* fill the table: type the missing cells */
ACT.table=(box,sp,done)=>{let tries=0;box.innerHTML=actHead(sp,"Fill in the missing cells.")+`<div class="tblw"><table class="ptbl"><tr>${sp.head.map(h=>`<th>${h}</th>`).join("")}</tr>${sp.rows.map((r,i)=>`<tr>${r.map((c,j)=>String(c).startsWith("?")?`<td><input data-k="${c.slice(1)}" autocomplete="off"></td>`:`<td>${c}</td>`).join("")}</tr>`).join("")}</table></div><button class="main" id="tck">Check</button>`;
box.querySelector("#tck").onclick=()=>{let bad=0,tot=0;box.querySelectorAll(".ptbl input").forEach(i=>{tot++;const g=matches(i.dataset.k,i.value);i.className=g?"okI":"noI";if(!g)bad++});
 if(!bad){sfx.win();addXP(8);tip(box,"All cells correct! "+(sp.why||""),true);box.querySelector("#tck").remove();doneBtn(box,"Continue",()=>done(tries?Math.max(1,tot-tries):tot,tot))}else{tries++;sfx.no();tip(box,`${bad} cell${bad>1?"s":""} not right yet (red). ${sp.hint||""}`,false)}}};
