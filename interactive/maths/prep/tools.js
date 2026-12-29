/* Chapter Champions · the small Tools button: tables chart, a proper calculator (for rare use), rough pad */
function tools(){if($("#tlb"))return;document.body.insertAdjacentHTML("beforeend",`<button id="tlb" class="tlb" aria-label="Maths tools"><span>⊞</span><small>Tools</small></button><div id="tls" class="tls" hidden></div>`);
$("#tlb").onclick=()=>{sfx.pop();const s=$("#tls");s.hidden=!s.hidden;if(!s.hidden)tab(S._tt||"tab")};
function tab(t){S._tt=t;const s=$("#tls");s.innerHTML=`<div class="tlhead"><div class="seg small">${[["tab","Tables"],["calc","Calculator"],["pad","Rough pad"]].map(([k,n])=>`<button data-t="${k}" class="${k==t?"on":""}">${n}</button>`).join("")}</div><button class="link" id="tlx">✕</button></div><div id="tlbody"></div>`;
 s.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{sfx.tap();tab(b.dataset.t)});$("#tlx").onclick=()=>{s.hidden=true};
 ({tab:tables,calc,pad})[t]($("#tlbody"))}
function tables(el){let n=S._tn||7;const draw=()=>{el.innerHTML=`<p class="mini">Tap a number to see its table.</p><div class="tnums">${Array.from({length:19},(_,i)=>i+2).map(k=>`<button class="${k==n?"on":""}" data-n="${k}">${k}</button>`).join("")}</div><div class="tgrid">${Array.from({length:10},(_,i)=>`<span>${n} × ${i+1} = <b>${n*(i+1)}</b></span>`).join("")}</div><p class="mini">Squares: ${Array.from({length:15},(_,i)=>`${i+1}²=${(i+1)**2}`).join(" · ")}</p>`;
 el.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{n=S._tn=+b.dataset.n;sfx.tap();draw()})};draw()}
function calc(el){S.calc++;save();let e=S._ce||"";const keys=["C","(",")","÷","7","8","9","×","4","5","6","−","1","2","3","+","0",".","⌫","="];
 el.innerHTML=`<p class="cnote2">Try it in your head or on paper first. Use the calculator only to check.</p><div class="cscr"><small id="cex"></small><b id="cres">0</b></div><div class="ckeys">${keys.map(k=>`<button data-k="${k}" class="${/[÷×−+=]/.test(k)?"op":k=="C"?"clr":""}">${k}</button>`).join("")}</div><div class="ckeys2"><button data-k="%">%</button><button data-k="x²">x²</button><button data-k="√">√</button><button data-k="±">±</button></div>`;
 const show=r=>{$("#cex").textContent=e;$("#cres").textContent=r!=null?r:e||"0"};
 const ev=()=>{const f=tryParse(e.replace(/%/g,"/100"));if(!f)return null;const v=f({});return isFinite(v)?String(r2(v)).replace("-","−"):"Error"};
 el.querySelectorAll(".ckeys button,.ckeys2 button").forEach(b=>b.onclick=()=>{const k=b.dataset.k;sfx.tap();
  if(k=="C")e="";else if(k=="⌫")e=e.slice(0,-1);else if(k=="="){const r=ev();if(r&&r!="Error"){$("#cex").textContent=e+" =";e=r;S._ce=e;return $("#cres").textContent=r}return show(r||"Check the brackets")}
  else if(k=="x²")e="("+e+")^2";else if(k=="√"){const r=ev();e=r&&r!="Error"?String(r2(Math.sqrt(+r.replace("−","-")))):e}else if(k=="±")e=e.startsWith("−(")?e.slice(2,-1):"−("+e+")";else e+=k;S._ce=e;show()});show()}
function pad(el){ACT.draw(el,{prompt:"Rough work: try the sum here. Nothing is checked.",grid:true,h:360},()=>{});const d=el.querySelector("#pdone");if(d)d.remove()}}
