/* VEDYA Maths Mysteries · progress records and the progress report (shared by student and teacher views) */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RANKS=[[0,'Rookie'],[500,'Investigator'],[1500,'Inspector'],[3000,'Senior Inspector'],[5000,'Chief Detective'],[8000,'Master Detective']];
const TR={concept:'Concept Clarity',accuracy:'Accuracy',speed:'Speed',confidence:'Confidence Builder'};
const KD={concept:'Understanding concepts',trap:'Spotting traps',speed:'Mental maths speed',calc:'Working out answers'};
const pct=(c,n)=>n?Math.round(c/n*100):0;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function rank(xp){let r=RANKS[0],nx=null;for(let i=0;i<RANKS.length;i++){if(xp>=RANKS[i][0]){r=RANKS[i];nx=RANKS[i+1]||null;}}
 return {name:r[1],from:r[0],next:nx?nx[0]:null,nextName:nx?nx[1]:null,pc:nx?Math.min(100,Math.round((xp-r[0])/(nx[0]-r[0])*100)):100};}
function add(o,k,ok,sec){o[k]=o[k]||{n:0,c:0,sec:0};o[k].n++;if(ok)o[k].c++;o[k].sec+=sec||0;}
/* a = {t:'daily'|'track'|'test'|'arena'|'case', day, part, track, items:[{day,k,ok,sec}], xp} */
function record(p,a){
 const items=a.items||[],n=items.length,c=items.filter(i=>i.ok).length,sec=Math.round(items.reduce((s,i)=>s+(i.sec||0),0));
 p.kinds=p.kinds||{};
 items.forEach(i=>{add(p.topics,'d'+i.day,i.ok,i.sec);if(i.k)add(p.kinds,i.k,i.ok,i.sec);});
 if(a.track&&n){const o=p.tracks[a.track]=p.tracks[a.track]||{n:0,c:0,sec:0};o.n+=n;o.c+=c;o.sec+=sec;}
 if(a.t==='daily'){p.daily[a.day]=p.daily[a.day]||{};const prev=p.daily[a.day][a.part];if(!prev||c>=prev.c)p.daily[a.day][a.part]={n,c,sec,at:Date.now()};}
 if(a.t==='test'){const prev=p.tests[a.day];if(!prev||c>prev.c)p.tests[a.day]={n,c,sec,at:Date.now(),first:prev?prev.first:c};}
 p.hist.push({t:a.t,ts:Date.now(),day:a.day||0,part:a.part||'',track:a.track||'',n,c,sec});if(p.hist.length>80)p.hist=p.hist.slice(-80);
 const xp=a.xp!=null?a.xp:c*10+(n&&c===n?50:0);p.xp=(p.xp||0)+xp;
 const t=today();if(p.lastActive!==t){const y=new Date(Date.now()-864e5);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');p.streakDays=p.lastActive===ys?(p.streakDays||0)+1:1;p.lastActive=t;}
 return {n,c,sec,xp};}
function totals(p){let n=0,c=0,sec=0;Object.values(p.topics||{}).forEach(o=>{n+=o.n;c+=o.c;sec+=o.sec;});return {n,c,sec};}
function bar(label,o,extra){const a=o&&o.n?pct(o.c,o.n):null;return '<div class="bar"><span>'+esc(label)+'</span><span class="t"><i style="width:'+(a||0)+'%;'+(a!=null&&a<50?'background:linear-gradient(90deg,#F87171,#EF4444)':a!=null&&a<75?'background:linear-gradient(90deg,#FBBF24,#F59E0B)':'')+'"></i></span><b>'+(a==null?'–':a+'%')+'</b></div>'+(extra||'');}
function trend(h){const s=h.filter(x=>x.n>=5&&x.t!=='arena').slice(-12);if(s.length<2)return '<p class="mut sm-t">Your trend line appears after two practice sessions.</p>';
 const W=560,H=160,px=i=>30+i*(W-50)/(s.length-1),py=v=>H-24-(v/100)*(H-44);
 const pts=s.map((x,i)=>[px(i),py(pct(x.c,x.n))]);
 return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto" role="img" aria-label="Accuracy over the last sessions"><defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="#1D4ED8"/><stop offset=".6" stop-color="#06B6D4"/><stop offset="1" stop-color="#7C3AED"/></linearGradient><linearGradient id="tf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06B6D4" stop-opacity=".25"/><stop offset="1" stop-color="#06B6D4" stop-opacity="0"/></linearGradient></defs>'+
 [0,50,100].map(v=>'<line x1="30" x2="'+(W-20)+'" y1="'+py(v)+'" y2="'+py(v)+'" stroke="#E2E8F5"/><text x="2" y="'+(py(v)+4)+'" font-size="11" fill="#4A5878">'+v+'%</text>').join('')+
 '<path d="M'+pts.map(p=>p.join(' ')).join(' L')+' L'+pts[pts.length-1][0]+' '+(H-24)+' L'+pts[0][0]+' '+(H-24)+'Z" fill="url(#tf)"/>'+
 '<path d="M'+pts.map(p=>p.join(' ')).join(' L')+'" fill="none" stroke="url(#tg)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'+
 pts.map((p,i)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.5" fill="#fff" stroke="#1D4ED8" stroke-width="2.5"><title>'+pct(s[i].c,s[i].n)+'%</title></circle>').join('')+'</svg>';}
function next(p,club){const C=window.MM_CLUBS[club];const tips=[];
 const ws=Object.entries(p.topics||{}).filter(([k,o])=>o.n>=6&&pct(o.c,o.n)<65).sort((a,b)=>pct(a[1].c,a[1].n)-pct(b[1].c,b[1].n)).slice(0,2);
 ws.forEach(([k,o])=>{const d=+k.slice(1);tips.push('Revise Day '+d+': '+(C?C.days[d-1][0]:'')+' ('+pct(o.c,o.n)+'% right so far). Read the notes again, then try the Accuracy track.');});
 const K=p.kinds||{};
 if(K.trap&&K.trap.n>=8&&pct(K.trap.c,K.trap.n)<60)tips.push('Many trap questions are slipping. Read every option fully before tapping. The Accuracy track trains this.');
 if(K.speed&&K.speed.n>=8&&K.speed.sec/K.speed.n>15)tips.push('Mental maths is still slow (about '+Math.round(K.speed.sec/K.speed.n)+' seconds a question). Two Speed rounds a day will bring it down.');
 const ds=Object.keys(p.daily||{}).map(Number);const miss=[];for(let d=1;d<=Math.max(0,...ds,0);d++){const x=p.daily[d];if(!x||!x.a||!x.b)miss.push(d);}
 if(miss.length)tips.push('Daily 60 still open for Day '+miss.slice(0,5).join(', ')+'.');
 if(!tips.length)tips.push(totals(p).n?'Great work. Keep the daily 60 going and try a harder Part B.':'Start with today\'s class notes and Part A of the Daily 60.');
 return tips;}
function render(p,o){o=o||{};p.tracks=p.tracks||{};p.kinds=p.kinds||{};p.topics=p.topics||{};p.hist=p.hist||[];const club=p.club,C=window.MM_CLUBS[club]||{days:[]},T=totals(p),r=rank(p.xp||0);
 const avg=T.n?Math.round(T.sec/T.n):0;
 let h='<div class="grid g4">'+
 [['Questions solved',T.n],['Accuracy',T.n?pct(T.c,T.n)+'%':'–'],['Seconds per question',T.n?avg:'–'],['Rank',r.name]].map(x=>'<div class="card stat"><b>'+x[1]+'</b><span>'+x[0]+'</span></div>').join('')+'</div>';
 h+='<div class="grid g2" style="margin-top:16px"><div class="card"><h3 style="font-size:21px;margin-bottom:12px">Focus tracks</h3><div class="bars">'+Object.keys(TR).map(k=>bar(TR[k],p.tracks[k])).join('')+'</div>'+
  (p.track?'<p class="sm-t mut" style="margin:12px 0 0">Chosen track: <b>'+TR[p.track]+'</b></p>':'')+'</div>'+
  '<div class="card"><h3 style="font-size:21px;margin-bottom:12px">Skills</h3><div class="bars">'+Object.keys(KD).map(k=>bar(KD[k],(p.kinds||{})[k])).join('')+'</div></div></div>';
 h+='<div class="card" style="margin-top:16px"><h3 style="font-size:21px;margin-bottom:6px">Accuracy over recent sessions</h3>'+trend(p.hist||[])+'</div>';
 h+='<div class="card" style="margin-top:16px"><h3 style="font-size:21px;margin-bottom:12px">Topic by topic</h3><div class="heat">'+C.days.map((d,i)=>{const t=(p.topics||{})['d'+(i+1)];const a=t&&t.n?pct(t.c,t.n):null;
  const cl=a==null?'n':a>=80?'s':a>=60?'m':'w';return '<div class="hc '+cl+'"><b>Day '+(i+1)+(a==null?'':' · '+a+'%')+'</b>'+esc(d[0])+(t?'<div class="mut" style="margin-top:4px">'+t.n+' questions</div>':'')+'</div>';}).join('')+
  '</div><div class="row sm-t mut" style="margin-top:10px"><span class="chip ok">Strong 80%+</span><span class="chip o">Getting there 60–79%</span><span class="chip no">Needs practice</span></div></div>';
 const rows=C.days.map((d,i)=>{const x=(p.daily||{})[i+1];if(!x)return '';const f=y=>y?y.c+' / '+y.n+' <span class="mut">('+pct(y.c,y.n)+'%)</span>':'<span class="mut">Not done</span>';
  return '<tr><td>Day '+(i+1)+'</td><td>'+esc(d[0])+'</td><td>'+f(x.a)+'</td><td>'+f(x.b)+'</td></tr>';}).join('');
 h+='<div class="card" style="margin-top:16px"><h3 style="font-size:21px;margin-bottom:8px">Daily 60</h3>'+(rows?'<div class="scroll"><table class="tbl"><tr><th>Day</th><th>Topic</th><th>Part A</th><th>Part B</th></tr>'+rows+'</table></div>':'<p class="mut sm-t">No daily practice yet.</p>')+'</div>';
 const ts=[1,8,15].map(d=>{const x=(p.tests||{})[d];return '<div class="card stat"><b>'+(x?pct(x.c,x.n)+'%':'–')+'</b><span>'+({1:'Entry test',8:'Mid-course test',15:'Final test'})[d]+(x?' · '+x.c+'/'+x.n:'')+'</span></div>';}).join('');
 h+='<h3 style="font-size:21px;margin:20px 0 10px">Tests</h3><div class="grid g3">'+ts+'</div>';
 const ar=p.arena||{},gm=p.games||{},gk=Object.keys(gm),gp=gk.reduce((a,k)=>a+(gm[k].plays||0),0),gs=gk.reduce((a,k)=>a+(gm[k].stars||0),0);
 h+='<div class="card" style="margin-top:16px"><h3 style="font-size:21px">Game Arena</h3><p class="mut" style="margin:6px 0 0">'+(ar.battles?ar.battles+' Vedyon battles · '+ar.w+' won · '+ar.l+' lost · best combo '+(ar.bestCombo||0):'No Vedyon battles yet.')+'</p><p class="mut" style="margin:4px 0 0">'+(gp?gp+' revision games played · '+gk.length+' different games · '+gs+' stars':'No revision games yet.')+'</p></div>';
 const mk=o.marks||p.hwMarks||{},hd=p.hwDone||{};const hrows=C.days.map((d,i)=>{const k='d'+(i+1),m=mk[k]||{},up=hd[k];if(!up&&!m.r&&(m.m==null||m.m===''))return '';
  const has=m.m!=null&&m.m!=='';return '<tr><td>Day '+(i+1)+'</td><td>'+esc(d[0])+'</td><td>'+(up?'Yes':'<span class="mut">Not marked</span>')+'</td><td>'+(m.r||has?'Yes':'<span class="mut">Not yet</span>')+'</td><td>'+(has?'<b>'+esc(m.m)+' / '+esc(m.of||10)+'</b>':'<span class="mut">–</span>')+'</td></tr>';}).join('');
 const mv=Object.values(mk).filter(m=>m&&m.m!=null&&m.m!==''),tot=mv.reduce((a,m)=>a+(parseFloat(m.m)||0),0),of=mv.reduce((a,m)=>a+(parseFloat(m.of)||10),0);
 h+='<div class="card" style="margin-top:16px"><h3 style="font-size:21px;margin-bottom:8px">Homework</h3>'+(hrows?'<p class="mut sm-t" style="margin:0 0 10px">'+(mv.length?'Marks so far: <b>'+tot+' / '+of+'</b> ('+pct(tot,of)+'%) across '+mv.length+' days.':'No marks yet.')+'</p><div class="scroll"><table class="tbl"><tr><th>Day</th><th>Topic</th><th>Uploaded</th><th>Received</th><th>Marks</th></tr>'+hrows+'</table></div>':'<p class="mut sm-t">No homework handed in yet.</p>')+'</div>';
 h+='<div class="card" style="margin-top:16px;border-color:#D6E2FF;background:#F7FAFF"><h3 style="font-size:21px;margin-bottom:8px">What to do next</h3><ul class="steps">'+next(p,club).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>';
 return h;}
function summary(p){const T=totals(p),C=window.MM_CLUBS[p.club];return 'VEDYA Maths Mysteries report for '+p.name+' ('+(C?C.name:'')+'): '+T.n+' questions solved, '+(T.n?pct(T.c,T.n):0)+'% accuracy, rank '+rank(p.xp||0).name+'. '+next(p,p.club)[0];}
window.MMR={record,render,rank,totals,pct,summary,TR,next};
})();
