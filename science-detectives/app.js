/* VEDYA Science Detectives · student dashboard (dashboard.html, data-mode="student") and teacher area (teacher.html, data-mode="teacher").
   Hash routes. Student: #home, #schedule, #cases, #case-14, #notes-3, #homework-3, #arena-8, #report.
   Teacher: #home (lesson plans), #class-7, #class-7-day-14, #arena-8, #students.
   Content: content/cN.js (window.SDC[N]); labs.js (SDLabs); games.js (SDGames); sign-in: store.js (SDS); settings: schedule.js. */
{
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MODE=document.body.dataset.mode||'student';
const app=$('#app'), side=$('#side'), nav=$('#nav'), sub=$('#sub');
const SCH=Object.assign({},window.SD_SCHEDULE||{}), CFG=window.SD_CONFIG||{};
let SCH_LOADED=false;
const CLASSES=[6,7,8,9];
const VN={jugnu:'Jugnu',jyotirix:'Jyotirix',mahajyoti:'Mahajyoti',leafu:'Leafu',chlorovyn:'Chlorovyn',vanadhira:'Vanadhira',ionu:'Ionu',ionyx:'Ionyx',rasayanox:'Rasayanox',prismi:'Prismi',prismara:'Prismara',prakashara:'Prakashara',terru:'Terru',terrakhan:'Terrakhan',bhoomikhan:'Bhoomikhan',vyomu:'Vyomu',vyomika:'Vyomika',brahmandika:'Brahmandika'};
const LINES={neutral:['jugnu','jyotirix','mahajyoti'],bio:['leafu','chlorovyn','vanadhira'],chem:['ionu','ionyx','rasayanox'],phys:['prismi','prismara','prakashara'],earth:['terru','terrakhan','bhoomikhan'],space:['vyomu','vyomika','brahmandika']};
const STAGE={6:0,7:1,8:1,9:2};
const BOOK={6:'CBSE and ICSE Class 6 Science',7:'CBSE and ICSE Class 7 Science',8:'CBSE and ICSE Class 8 Science',9:'CBSE and ICSE Class 9 Science'};
const P_={back:'<path d="M15 18l-6-6 6-6"/>',next:'<path d="M9 18l6-6-6-6"/>',home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  notes:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',case:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
  game:'<path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>',chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  screen:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',sound:'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7"/>',
  out:'<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',check:'<path d="M5 12l5 5 9-11"/>',users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 100-6M22 21c0-3-2-5-4-5.5"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',book:'<path d="M2 4h7a3 3 0 013 3v14a2 2 0 00-2-2H2zM22 4h-7a3 3 0 00-3 3v14a2 2 0 012-2h8z"/>',
  play:'<path d="M6 4l14 8-14 8z"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',link:'<path d="M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/>',mask:'<path d="M3 12c0-4 4-6 9-6s9 2 9 6-4 6-9 6-9-2-9-6z"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>',up:'<path d="M12 19V5M5 12l7-7 7 7"/>',down:'<path d="M12 5v14M5 12l7 7 7-7"/><path d="M4 21h16"/>',slides:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v4M8 21h8"/><path d="M7 9h6M7 12h10"/>',flask:'<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 006.2 21h11.6a2 2 0 001.7-2.5L14 9V3"/><path d="M7 15h10"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',folder:'<path d="M3 6a2 2 0 012-2h4l2 3h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>',add:'<path d="M12 5v14M5 12h14"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'};
const I=(n,col)=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"'+(col?' style="color:'+col+'"':'')+'>'+(P_[n]||'')+'</svg>';
const GLITCH='<svg viewBox="0 0 200 170" aria-hidden="true"><g class="gl-body"><path d="M40 120 L28 70 L52 40 L88 22 L132 26 L166 52 L176 96 L160 132 L118 150 L70 148 Z" fill="#6D28D9" stroke="#C084FC" stroke-width="4"/><path d="M50 100 h30 M120 112 h34 M64 60 h22 M140 74 h18" stroke="#22D3EE" stroke-width="4" opacity=".7"/><circle cx="80" cy="84" r="16" fill="#fff"/><circle cx="128" cy="84" r="16" fill="#fff"/><circle cx="84" cy="88" r="7" fill="#1A0F3D"/><circle cx="124" cy="80" r="7" fill="#1A0F3D"/><path d="M78 122 q12 -8 24 0 q12 8 24 0" stroke="#FBBF24" stroke-width="4" fill="none"/></g></svg>';
const evo=(keys,size)=>'<div><div class="evo" style="--s:'+(size||120)+'px" role="img" aria-label="'+esc(keys.map(k=>VN[k]).join(' evolves to '))+'">'+keys.map(k=>'<img src="img/'+k+'.webp" alt="">').join('')+'</div><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div></div>';

/* ---------- sound ---------- */
let SND=false,AC=null;
const tone=(f,d,t,v,s)=>{if(!SND)return;try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;if(s)o.frequency.exponentialRampToValueAtTime(s,AC.currentTime+d);g.gain.setValueAtTime(v||.07,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}};
const sfx={click:()=>tone(660,.08,'triangle'),right:()=>{tone(523,.12,'triangle');setTimeout(()=>tone(784,.18,'triangle'),110)},wrong:()=>tone(180,.25,'sawtooth',.05),
  win:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.25,'sine',.06),i*90)),boom:()=>{tone(90,.5,'square',.08,40);setTimeout(()=>tone(880,.25,'triangle',.07),350)},
  whoosh:()=>tone(1200,.5,'sawtooth',.04,120),tick:()=>tone(1000,.05,'square',.03)};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)};

/* ---------- state ---------- */
let U=null,P=null,ENR=false,mounted=[];
const teacher=()=>MODE==='teacher'&&U&&U.role==='teacher';
const key=(c,d)=>c+'-'+d;
const DP=(c,d)=>{P.days=P.days||{};return P.days[key(c,d)]=P.days[key(c,d)]||{}};
const save=()=>{if(P&&MODE==='student')SDS.save(P)};
const loaded={};
function loadClass(n){if(window.SDC&&window.SDC[n])return Promise.resolve(window.SDC[n]);
  if(!loaded[n])loaded[n]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='content/c'+n+'.js';s.onload=()=>ok(window.SDC[n]);s.onerror=()=>no(new Error('load'));document.head.appendChild(s)});
  return loaded[n]}
function unmount(){mounted.forEach(m=>{try{m.destroy()}catch(e){}});mounted=[]}
const myC=()=>+P.cls||7;

/* ---------- schedule and unlocking (same rules as Maths Mysteries) ---------- */
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function dayInfo(c,dn){const s=SCH['c'+c]||{},cd=classDates(c),o=(s.over||{})[dn]||{};return {date:cd?cd[dn-1]:null,time:o.time||s.time||'',join:o.join||s.join||''}}
function classDates(c){const s=SCH['c'+c];if(!s||!s.start)return null;const out=[];const d=new Date(s.start+'T00:00:00');if(isNaN(d))return null;let g=0;
  while(out.length<15&&g<120){if((s.days||[1,2,3,4,5,6]).includes(d.getDay()))out.push(new Date(d));d.setDate(d.getDate()+1);g++}Object.keys(s.over||{}).forEach(k=>{const x=s.over[k];if(x&&x.date&&out[k-1]){const nd=new Date(x.date+'T00:00:00');if(!isNaN(nd))out[k-1]=nd}});return out}
function schedOpen(c){const cd=classDates(c);if(!cd)return 15;const t=ds(new Date());let n=0;cd.forEach(d=>{if(ds(d)<=t)n++});return Math.max(1,n)}
const FREE=()=>CFG.freeDays||2;
function unlocked(c){if(teacher())return 15;const n=schedOpen(c);return ENR?n:Math.min(n,FREE())}
const trialLocked=(c,d)=>!teacher()&&!ENR&&d>FREE()&&d<=schedOpen(c);
const fmtD=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
function todayDay(c){const D=window.SDC[c]||[];const cd=classDates(c);if(cd)return Math.min(15,schedOpen(c));const f=D.find(d=>!isDone(c,d));return f?f.day:15}
function waEnrol(){return 'https://wa.me/'+(CFG.whatsapp||'918010996985')+'?text='+encodeURIComponent('Hi VEDYA! I want to enrol in Science Detectives (Class '+myC()+'). Student: '+(P.name||'')+'. Registered email: '+(P.email||'')+'.')}
function enrolBox(d){const m=document.createElement('div');m.className='mdl';
  m.innerHTML='<div class="card"><button class="x" aria-label="Close">'+I('x')+'</button><span class="lockic">'+I('lock')+'</span><div class="kick" style="margin-top:10px">'+(d?'Day '+d+' is locked':'Full course')+'</div><h2 style="font-size:28px;margin:4px 0 8px">Enrol to open all 15 cases</h2><p class="mut">Your free trial covers Day 1 and Day 2. Message VEDYA on WhatsApp to enrol; your dashboard unlocks as soon as we confirm.</p><a class="btn" style="width:100%" href="'+esc(waEnrol())+'" target="_blank" rel="noopener">Enrol on WhatsApp</a></div>';
  document.body.appendChild(m);const close=()=>m.remove();$('.x',m).onclick=close;m.onclick=e=>{if(e.target===m)close()}}
const trialBar=()=>(teacher()||ENR)?'':'<div class="card trial"><span class="lockic">'+I('lock')+'</span><div style="flex:1"><b>Free trial: Day 1 and Day 2 are open</b><span>Enrol to unlock all 15 days. The Game Arena is free for everyone.</span></div><button class="btn sm" data-enrol="1">Enrol now</button></div>';
const wireTrial=()=>$$('[data-enrol]').forEach(b=>b.onclick=()=>enrolBox());

/* ---------- points ---------- */
const WMAX=day=>{const w=day.write||{};return (w.reasons||[]).length*2+(w.short||[]).length*2+(w.explain?3:0)};
function dayScore(c,day){const p=((P&&P.days)||{})[key(c,day.day)]||{};let pts=0,qr=0;
  const q=p.quiz||{};day.quiz.forEach((x,i)=>{if(q[i]===x.a){qr++;pts+=10}});
  const wm=Object.values(p.wm||{}).reduce((a,b)=>a+b,0);pts+=wm*5;
  if(p.lab)pts+=20;if(day.predict&&p.predict===day.predict.a)pts+=5;if(p.home)pts+=10;
  return {pts,qr,qn:Object.keys(q).length,qt:day.quiz.length,wm,wmax:WMAX(day),lab:!!p.lab,home:!!p.home,done:isDone(c,day)}}
function isDone(c,day){const p=((P&&P.days)||{})[key(c,day.day)]||{};const q=Object.keys(p.quiz||{}).length===day.quiz.length;return day.review?q:(q&&!!p.lab)}
const classPts=c=>(window.SDC[c]||[]).reduce((s,d)=>s+dayScore(c,d).pts,0);
const RANKS=[[0,'Rookie'],[600,'Investigator'],[1400,'Inspector'],[2200,'Chief Detective']];
const rank=p=>RANKS.filter(r=>p>=r[0]).pop()[1];

/* ---------- frame: header and left menu ---------- */
const MENU={student:[['home','home','Home'],['schedule','cal','Schedule'],['cases','case','Case files'],['slides','slides','Class slides'],['notes','notes','Class notes'],['homework','pen','Homework'],['-'],['arena','game','Game Arena'],['report','chart','My report']],
  teacher:[['home','book','Lesson plans'],['material','folder','Course material'],['live','cal','Live classes'],['labs','flask','Lab library'],['students','users','Students'],['teachers','key','Teachers'],['-'],['arena','game','Game Arena'],['dashboard.html','eye','Student view']]};
function frame(){
  const k=(location.hash.slice(1).split('-')[0]||'home');const cur={case:'cases',class:'home'}[k]||k;
  const menu=MENU[MODE].filter(m=>m[0]!=='teachers'||(U&&U.staff==='founder')).concat(MODE==='student'&&U&&U.role==='teacher'?[['-'],['teacher.html','book','Teacher area']]:[]);
  side.innerHTML=menu.map(m=>m[0]==='-'?'<hr>':'<a href="'+(/\.html$/.test(m[0])?m[0]:'#'+m[0])+'" class="'+(cur===m[0]?'on':'')+'">'+I(m[1])+m[2]+'</a>').join('');
  sub.textContent=MODE==='teacher'?(U&&U.staff==='founder'?'Founder':'Teacher')+' area'+(U&&U.local?' · preview':''):'Class '+myC()+(U&&U.role==='teacher'?' · Staff view':ENR?'':' · Free trial')+(U&&U.local&&U.role!=='teacher'?' · preview':'');
  nav.innerHTML='<button class="nb" id="sndB" aria-pressed="'+SND+'">'+I('sound')+(SND?'Sound on':'Sound off')+'</button><button class="nb" id="profB">'+I('user')+(MODE==='teacher'?'Teacher':'My profile')+'</button>';
  $('#sndB').onclick=()=>{SND=!SND;sfx.click();frame()};
  $('#profB').onclick=profileBox;
}
function profileBox(){const m=document.createElement('div');m.className='mdl';
  m.innerHTML='<div class="card form"><button class="x" aria-label="Close" type="button">'+I('x')+'</button><span class="kick">'+(MODE==='teacher'?'Teacher':'My profile')+'</span><h2 style="font-size:26px;margin:4px 0 6px">'+esc(P&&P.name||U.name||U.email||'')+'</h2><p class="mut" style="margin:0 0 10px">'+esc(U.email||'')+(U.local?' (preview)':'')+'</p>'+
   (MODE==='student'?'<form id="pf"><label for="pn">Name</label><input id="pn" value="'+esc(P.name||'')+'"><label for="pc">Class</label><select id="pc">'+CLASSES.map(c=>'<option'+(+P.cls===c?' selected':'')+' value="'+c+'">Class '+c+'</option>').join('')+'</select><label for="pp">Parent WhatsApp number</label><input id="pp" inputmode="tel" value="'+esc(P.parent||'')+'"><div class="row" style="margin-top:14px"><button class="btn">Save</button></div></form>':'')+
   '<button class="btn gh" id="so" style="margin-top:12px;width:100%">'+I('out')+'Sign out</button></div>';
  document.body.appendChild(m);const close=()=>m.remove();$('.x',m).onclick=close;m.onclick=e=>{if(e.target===m)close()};
  const f=$('#pf',m);if(f)f.onsubmit=e=>{e.preventDefault();P.name=$('#pn',m).value.trim();P.cls=+$('#pc',m).value;P.parent=$('#pp',m).value.trim();save();close();route()};
  $('#so',m).onclick=()=>{unmount();SDS.logout().then(()=>{if(MODE==='student')location.href='index.html';else{U=null;P=null;route()}})}}

/* ---------- teacher sign-in (teacher.html) ---------- */
function teacherSignin(msg){
  side.innerHTML='';nav.innerHTML='';sub.textContent='Teacher area';
  app.innerHTML='<div class="auth" style="padding:10px 0"><div><span class="kick">VEDYA Science Detectives</span><h1>Teacher <span>area</span></h1><p class="lead">All 15 days for Classes 6 to 9 with teacher notes, model answers and answer keys, a Present mode for screen sharing in class, and every student\u2019s progress.</p><div class="row">'+evo(LINES.neutral,140)+'</div></div>'+
   '<div class="card form">'+(msg?'<div class="warn" style="margin-bottom:12px">'+esc(msg)+'</div>':'')+(SDS.LIVE?'<h2 style="font-size:26px">Sign in with your VEDYA staff account</h2><p class="mut">Use the Google account that VEDYA added to the staff list.</p><button class="gbtn" id="gB">Continue with Google</button><div class="err" id="gE" role="alert"></div>':
   '<h2 style="font-size:26px">Preview</h2><p class="mut">On vedya.live teachers sign in with Google; only emails on the VEDYA staff list open this area.</p><button class="btn gold" id="pT" style="width:100%">Open the teacher area (preview)</button>')+'</div></div>';
  if(SDS.LIVE)$('#gB').onclick=()=>{$('#gE').textContent='';SDS.google().catch(e=>{if(window.VG)VG.fail($('#gE'),e);else $('#gE').textContent=e.message})};
  else $('#pT').onclick=()=>SDS.preview('teacher')}

/* ---------- student first-time profile ---------- */
function profileForm(){
  side.innerHTML='';
  app.innerHTML='<div style="max-width:560px;margin:20px auto"><div class="card form"><span class="kick">Welcome, detective</span><h2 style="font-size:30px;margin:4px 0 6px">Tell us about you</h2>'+
   '<form id="pf"><label for="nm">Student name</label><input id="nm" required value="'+esc(P.name||U.name||'')+'"><label for="cl">Class</label><select id="cl">'+CLASSES.map(c=>'<option value="'+c+'">Class '+c+'</option>').join('')+'</select>'+
   '<label for="bd">Board</label><select id="bd"><option>CBSE</option><option>ICSE</option><option>IB</option><option>State Board</option></select><label for="pp">Parent WhatsApp number</label><input id="pp" inputmode="tel" autocomplete="tel">'+
   '<button class="btn" style="margin-top:16px;width:100%">Open my dashboard</button></form></div></div>';
  $('#pf').onsubmit=e=>{e.preventDefault();P.name=$('#nm').value.trim();P.cls=+$('#cl').value;P.board=$('#bd').value;P.parent=$('#pp').value.trim();save();location.hash='#home';route()}}

/* ---------- student home ---------- */
function homeView(){const c=myC();
  loadClass(c).then(D=>{const td=todayDay(c),day=D[td-1],s=SCH['c'+c]||{},pts=classPts(c),done=D.filter(d=>isDone(c,d)).length;
   let qa=0,qt=0;D.forEach(d=>{const x=dayScore(c,d);qa+=x.qr;qt+=x.qn});const lk=td>unlocked(c);
   app.innerHTML='<div class="hero2"><div><span class="kick">Science Detectives · Class '+c+' · '+(s.start?'Day '+td+' of 15':'Up next: Day '+td)+'</span><h1>Hello, '+esc((P.name||'Detective').split(' ')[0])+'</h1><p>Every class is a case: a Glitchling spreads a science myth, and you crack it with clues, a lab and your Vedyon partner.</p></div><div class="vds">'+evo(LINES.neutral,130)+'</div></div>'+trialBar()+
    '<div class="today"><div class="card"><span class="kick">Today\u2019s case</span><div class="tcase" style="margin-top:8px"><img src="img/'+esc(day.v)+'.webp" alt=""><div><h3>'+esc(day.case)+'</h3><div class="mut">Day '+td+' · '+esc(day.topic)+'</div>'+
     '<div class="row" style="margin-top:12px">'+(lk?'<button class="btn" data-enrol="1">'+I('lock')+'Enrol to open</button>':'<a class="btn" href="#case-'+td+'">'+I('play')+(dayScore(c,day).qn||dayScore(c,day).lab?'Continue the case':'Start the case')+'</a>')+'<a class="btn gh" href="slides.html?c='+c+'&d='+td+'&v=s">'+I('slides')+'Today\u2019s slides</a><a class="btn gh" href="#notes-'+td+'">'+I('notes')+'Notes</a></div></div></div></div>'+
     liveCard(c,D)+'</div>'+
    '<div class="grid g4" style="margin-top:16px">'+[['Case Points',pts],['Rank',rank(pts)],['Days closed',done+' / 15'],['Quiz accuracy',qt?Math.round(qa/qt*100)+'%':'–']].map(x=>'<div class="card stat"><b>'+esc(x[1])+'</b><span>'+x[0]+'</span></div>').join('')+'</div>'+
    '<div class="sh"><div><h2>Your Vedyon partners</h2><p>Class '+c+' meets the stage '+(STAGE[c]+1)+' Vedyons. Vedyons never speak: a detective gives the command and the Vedyon shows its power.</p></div></div>'+
    '<div class="grid g3">'+[['bio','Biology'],['chem','Chemistry'],['phys','Physics'],['earth','Earth'],['space','Space']].map(([k,n])=>'<div class="card" style="text-align:center">'+evo(LINES[k],110)+'<b style="font-family:\'Baloo 2\';font-size:19px">'+n+'</b><div class="mut" style="font-size:13px">'+esc(VN[LINES[k][STAGE[c]]])+' leads Class '+c+'</div></div>').join('')+'</div>'+
    '<div class="card" style="margin-top:16px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="flex:1"><h3 style="font-size:22px">Ready for the full course?</h3><p class="mut" style="margin:4px 0 0">After Science Detectives, keep the momentum with VEDYA\u2019s full-time '+(c>=8?'NEET Nurture and JEE Juncture foundation batches.':'Foundation Science classes.')+'</p></div><a class="btn gh" href="'+esc(CFG.fullCourse||'../index.html#courses')+'" target="_blank" rel="noopener">See full courses</a></div>';
   wireTrial()})}

/* ---------- live classes ---------- */
function nextSession(c){const cd=classDates(c);if(!cd)return null;const t=ds(new Date());for(let i=0;i<15;i++){if(ds(cd[i])>=t)return {day:i+1,date:cd[i],today:ds(cd[i])===t}}return null}
function liveCard(c,D){const s=SCH['c'+c]||{},n=nextSession(c);
  if(!n)return '<div class="card"><span class="kick">Your live class</span><h3 style="font-size:22px;margin:6px 0">'+esc(s.batch||'Science Detectives · Class '+c)+'</h3><p class="mut" style="margin:0 0 10px">'+(classDates(c)?'All 15 live classes are done. Revise with the class notes and slides.':'Your day-wise class dates and times will appear here as soon as VEDYA schedules your batch.')+'</p><a class="btn gh" href="#schedule">'+I('cal')+'See the schedule</a></div>';
  const inf=dayInfo(c,n.day),dd=D[n.day-1];
  return '<div class="card"><span class="kick">'+(n.today?'Live class today':'Next live class')+'</span><h3 style="font-size:22px;margin:6px 0">Day '+n.day+': '+esc(dd.case)+'</h3><p class="mut" style="margin:0 0 10px">'+fmtD(n.date)+(inf.time?' · '+esc(inf.time):'')+'</p><div class="row">'+
   (n.today&&/^https:\/\//.test(inf.join)?'<a class="btn" href="'+esc(inf.join)+'" target="_blank" rel="noopener">'+I('link')+'Join the class</a>':'<span class="pill">'+(n.today?'Join link coming soon':'Join button opens on the class day')+'</span>')+'<a class="btn gh sm" href="#schedule">'+I('cal')+'Full schedule</a></div></div>'}

/* ---------- schedule ---------- */
function scheduleView(){const c=myC();
  loadClass(c).then(D=>{const s=SCH['c'+c]||{},cd=classDates(c),u=unlocked(c),t=ds(new Date());
   app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">Live class schedule</span><h2>'+esc(s.batch||'Science Detectives · Class '+c)+'</h2><p>'+(cd?'15 live online classes, 60 minutes each. The Join button opens on the class day.':'Your day-wise dates and times will appear here as soon as VEDYA schedules your batch. Until then, you can see the 15 cases below.')+'</p></div></div>'+trialBar()+
    '<div class="card" style="margin-top:14px"><div class="scroll"><table class="tbl sched"><tr><th>Day</th><th>Date and time</th><th>Case</th><th>Slides</th><th></th></tr>'+
    D.map((d,i)=>{const open=d.day<=u,inf=dayInfo(c,d.day),today=cd&&ds(cd[i])===t,past=cd&&ds(cd[i])<t;
      const st=today?(/^https:\/\//.test(inf.join)?'<a class="btn sm" href="'+esc(inf.join)+'" target="_blank" rel="noopener">'+I('link')+'Join</a>':'<span class="pill v">Today</span>'):past?(isDone(c,d)?'<span class="pill ok">Closed</span>':'<span class="pill">Held</span>'):open?(isDone(c,d)?'<span class="pill ok">Closed</span>':''):trialLocked(c,d.day)?'<span class="pill v">Enrol</span>':'<span class="pill">Upcoming</span>';
      return '<tr class="'+(today?'today-row':'')+'"><td><b>'+d.day+'</b></td><td>'+(cd?fmtD(cd[i])+(inf.time?'<br><span class="mut">'+esc(inf.time)+'</span>':''):'<span class="mut">To be scheduled</span>')+'</td><td><a href="#case-'+d.day+'" data-d="'+d.day+'" class="cl"><b>'+esc(d.case)+'</b></a><br><span class="mut">'+esc(d.topic)+'</span></td><td>'+(open?'<a class="btn gh sm" href="slides.html?c='+c+'&d='+d.day+'&v=s">'+I('slides')+'View</a>':'<span class="mut">'+I('lock')+'</span>')+'</td><td>'+st+'</td></tr>'}).join('')+'</table></div></div>';
   wireTrial();$$('a.cl').forEach(a=>a.onclick=e=>{e.preventDefault();openDay(c,+a.dataset.d)})})}
/* ---------- class slides list (student) ---------- */
function slidesListView(){const c=myC();
  loadClass(c).then(D=>{const u=unlocked(c);
   app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">Class slides</span><h2>Slides for every case</h2><p>Watch the class slides for any day that is open: the story, clues, lab, fun round and quiz. View only.</p></div></div>'+trialBar()+
    [0,1,2].map(w=>'<div class="week">Week '+(w+1)+' · Days '+(w*5+1)+' to '+(w*5+5)+'</div><div class="days">'+D.slice(w*5,w*5+5).map(d=>{const lk=d.day>u;
      return '<a class="dt'+(d.review?' rev':'')+(lk?' lk':'')+'" href="'+(lk?'#slides':'slides.html?c='+c+'&d='+d.day+'&v=s')+'" data-d="'+d.day+'"><span class="n">Day '+d.day+'</span><img src="img/'+esc(d.v)+'.webp" alt=""><b>'+esc(d.case)+'</b><span>'+esc(d.topic)+'</span><span class="st">'+(lk?I('lock')+(trialLocked(c,d.day)?'Enrol to open':'Opens on its day'):I('slides')+'View slides')+'</span></a>'}).join('')+'</div>').join('');
   wireTrial();$$('.dt.lk').forEach(a=>a.onclick=e=>{e.preventDefault();openDay(c,+a.dataset.d)})})}
function openDay(c,d){if(d<=unlocked(c))location.hash='#case-'+d;else if(trialLocked(c,d))enrolBox(d);else toast('Day '+d+' opens on its class day.')}

/* ---------- case files (student) / class map (teacher) ---------- */
function casesView(c){
  loadClass(c).then(D=>{const u=unlocked(c),pts=classPts(c),cd=classDates(c);
   const href=d=>MODE==='teacher'?'#class-'+c+'-day-'+d:'#case-'+d;
   app.innerHTML=(MODE==='teacher'?'<a class="btn gh sm noprez" href="#home">'+I('back')+'All classes</a>':'')+
    '<div class="sh"><div><span class="kick">'+esc(BOOK[c])+'</span><h2>Class '+c+' case files</h2><p>'+(MODE==='teacher'?'Open any day to teach it. Present mode hides the teacher notes for screen sharing.':pts+' Case Points · Rank: '+rank(pts))+'</p></div></div>'+trialBar()+
    [0,1,2].map(w=>'<div class="week">Week '+(w+1)+' · Days '+(w*5+1)+' to '+(w*5+5)+'</div><div class="days">'+D.slice(w*5,w*5+5).map(d=>{const s=dayScore(c,d),lk=d.day>u;
      return '<a class="dt'+(d.review?' rev':'')+(lk?' lk':'')+'" href="'+href(d.day)+'" data-d="'+d.day+'"><span class="n">Day '+d.day+(cd?' · '+fmtD(cd[d.day-1]):'')+(d.review?(d.grand?' · Grand case':' · Review'):'')+'</span><img src="img/'+esc(d.v)+'.webp" alt=""><b>'+esc(d.case)+'</b><span>'+esc(d.topic)+'</span>'+
       '<span class="st'+(s.done?' done':'')+'">'+(lk?I('lock')+(trialLocked(c,d.day)?'Enrol to open':'Opens on its day'):s.done?I('check')+'Case closed · '+s.pts+' pts':(s.qn||s.lab?'In progress · '+s.pts+' pts':'Not started'))+'</span></a>'}).join('')+'</div>').join('');
   wireTrial();
   if(MODE==='student')$$('.dt.lk').forEach(a=>a.onclick=e=>{e.preventDefault();openDay(c,+a.dataset.d)})})}
function teacherHome(){
  Promise.all(CLASSES.map(c=>loadClass(c).catch(()=>null))).then(()=>{
  app.innerHTML='<div class="hero2"><div><span class="kick">Teacher area</span><h1>Lesson plans</h1><p>All 15 days for Classes 6 to 9: case, clues, lab, strike, writing desk, quiz and notebook, with teacher notes, model answers and answer keys. Press Present to share your screen in class.</p></div><div class="vds">'+evo(LINES.space,120)+evo(LINES.chem,120)+'</div></div>'+
   '<div class="sh"><div><h2>Choose a class</h2><p>Class 10 is on hold for now.</p></div></div><div class="classes">'+
   CLASSES.map(c=>'<a class="cls" href="#class-'+c+'"><span class="kick">'+esc(BOOK[c])+'</span><h3>Class '+c+'</h3><span class="mut">15 days · '+((window.SDC[c]||[]).filter(d=>!d.review).length)+' case files + 3 reviews</span></a>').join('')+
   '<div class="cls off"><span class="kick">Coming later</span><h3>Class 10</h3><span class="mut">On hold</span></div></div>'+
   '<div class="sh"><div><h2>How a case day runs</h2><p>60 minutes, the same rhythm every day.</p></div></div><div class="grid g4">'+
   [['0–5 min','Case opens','Myth and prediction'],['5–17','Clue hunt','Four clues teach the idea'],['17–27','Detective lab','Virtual experiment or 3D model'],['27–32','Strike','The Vedyon busts the myth'],['32–45','Writing desk','Give reasons, short answers'],['45–55','Case quiz','Part A and Part B'],['55–60','Notebook','Home experiment']]
    .map(([t,b,s])=>'<div class="card"><span class="kick">'+t+'</span><b style="display:block;font-size:17px">'+b+'</b><span class="mut" style="font-size:14px">'+s+'</span></div>').join('')+'</div>'});}

/* ---------- chemistry reactions lab (labx.html) ---------- */
const labxFor=(c,d)=>((window.SD_LABX_MAP||{})[c]||{})[d]||[];
function labModal(k){const x=(window.SD_LABX||{})[k];if(!x)return;const m=document.createElement('div');m.className='mdl';
  m.innerHTML='<div class="card wide"><div class="mbar"><b>'+esc(x.t)+'</b><span class="mut">'+esc(x.type)+'</span><button class="btn gh sm" id="lxF">'+I('screen')+'Full screen</button><button class="x" aria-label="Close">'+I('x')+'</button></div><iframe src="labx.html#'+esc(k)+'" title="'+esc(x.t)+'" allow="fullscreen"></iframe></div>';
  document.body.appendChild(m);const close=()=>m.remove();$('.x',m).onclick=close;m.onclick=e=>{if(e.target===m)close()};
  $('#lxF',m).onclick=()=>{const f=$('iframe',m);try{(f.requestFullscreen||f.webkitRequestFullscreen).call(f)}catch(e){}}}
const wireLx=root=>$$('[data-lx]',root).forEach(b=>b.onclick=()=>labModal(b.dataset.lx));
const MAT=c=>(window.SD_MATERIAL||{})[c]||{};
const mfile=(c,f)=>MAT(c)[f]!=null?'material/class-'+c+'/'+f:'';
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.round(n/1024)+' KB';
const dl=(c,f,label,icon,cls)=>{const u=mfile(c,f);return u?'<a class="btn '+(cls||'gh')+' sm" href="'+u+'" download>'+I(icon||'down')+label+'</a>':''};
const dd=d=>String(d).padStart(2,'0');
const slidesBtn=(c,n)=>mfile(c,'day-'+n+'-slides.pptx')?dl(c,'day-'+n+'-slides.pptx','Slides (PPT)','slides'):dl(c,'day-'+n+'-slides.pdf','Slides PDF','slides');

/* ---------- day player ---------- */
const CASE_STEPS=[['case','Case'],['clues','Clue hunt'],['lab','Lab'],['strike','Strike'],['write','Writing desk'],['quiz','Quiz'],['home','Notebook']];
const REV_STEPS=[['recap','Recap'],['write','Writing desk'],['quiz','Review test'],['end','Case closed']];
let cur={c:0,d:0,step:0};
function dayView(c,dn){
  loadClass(c).then(D=>{const day=D[dn-1];if(!day){location.hash=MODE==='teacher'?'#class-'+c:'#cases';return}
   if(dn>unlocked(c)){location.hash='#cases';setTimeout(()=>openDay(c,dn),50);return}
   if(cur.c!==c||cur.d!==dn)cur={c,d:dn,step:0};
   const steps=day.review?REV_STEPS:CASE_STEPS;
   app.innerHTML='<div class="dhead"><div><div class="row noprez" style="margin-bottom:8px"><a class="btn gh sm" href="'+(MODE==='teacher'?'#class-'+c:'#cases')+'">'+I('back')+'Case files</a>'+
    '<a class="btn gh sm" href="slides.html?c='+c+'&d='+dn+(teacher()?'':'&v=s')+'">'+I('slides')+'Class slides</a>'+(teacher()?'<button class="btn gold sm" id="prezB">'+I('screen')+'Present to class</button>'+slidesBtn(c,dd(dn))+dl(c,'day-'+dd(dn)+'-notes.pdf','Notes PDF')+dl(c,'day-'+dd(dn)+'-homework.pdf','Homework PDF'):'')+'<a class="btn gh sm" href="'+(MODE==='teacher'?'#class-'+c+'-day-'+dn:'#notes-'+dn)+'" id="nB">'+I('notes')+'Notes</a></div>'+
    '<span class="kick">Class '+c+' · Day '+dn+' of 15 · '+esc(day.topic)+'</span><h1>'+esc(day.case)+'</h1></div><img class="vd" src="img/'+esc(day.v)+'.webp" alt="'+esc(VN[day.v]||'')+'"></div>'+
    '<nav class="steps" aria-label="Day sections">'+steps.map((s,i)=>'<button class="sp" data-i="'+i+'"><i>'+(i+1)+'</i>'+s[1]+'</button>').join('')+'</nav>'+
    '<div id="pane"></div><div class="pnav"><button class="btn gh" id="pv">'+I('back')+'Back</button><button class="btn" id="nx">Next'+I('next')+'</button></div>'+
    '<div class="prezbar" aria-label="Presenter controls"><button id="pP" aria-label="Previous section">'+I('back')+'</button><button id="pN" aria-label="Next section">'+I('next')+'</button><button id="pX" aria-label="Exit present mode">'+I('x')+'</button></div>';
   if(MODE==='teacher')$('#nB').remove();
   const go=i=>{cur.step=Math.max(0,Math.min(steps.length-1,i));show()};
   const markDone=()=>{const p=DP(c,dn);$$('.sp').forEach((b,i)=>b.classList.toggle('done',!!(p.seen||{})[steps[i][0]]))};
   const show=()=>{unmount();$$('.sp').forEach((b,i)=>{b.classList.toggle('on',i===cur.step);b.setAttribute('aria-current',i===cur.step?'step':'false')});markDone();
     const pane=$('#pane');PANES[steps[cur.step][0]](pane,c,day);
     $('#pv').disabled=cur.step===0;$('#nx').innerHTML=cur.step===steps.length-1?'Back to case files':'Next'+I('next');
     const sp=$$('.sp')[cur.step];if(sp&&sp.scrollIntoView)sp.scrollIntoView({block:'nearest',inline:'center'})};
   $$('.sp').forEach(b=>b.onclick=()=>{sfx.click();go(+b.dataset.i)});
   $('#pv').onclick=()=>go(cur.step-1);
   $('#nx').onclick=()=>{const p=DP(c,dn);p.seen=p.seen||{};p.seen[steps[cur.step][0]]=1;save();if(cur.step===steps.length-1){location.hash=MODE==='teacher'?'#class-'+c:'#cases'}else{go(cur.step+1);window.scrollTo({top:0,behavior:'smooth'})}};
   $('#pP').onclick=()=>go(cur.step-1);$('#pN').onclick=()=>go(cur.step+1);$('#pX').onclick=()=>prez(false);
   if($('#prezB'))$('#prezB').onclick=()=>prez(true);
   show()})}
function prez(on){document.body.classList.toggle('present',on);
  try{if(on&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});else if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}
  if(on)toast('Present mode: arrow keys move between sections, Esc exits. Teacher notes are hidden.')}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('present')});
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('present')||/input|textarea|select/i.test(e.target.tagName))return;
  if(e.key==='ArrowRight'){const b=$('#pN');if(b)b.click()}else if(e.key==='ArrowLeft'){const b=$('#pP');if(b)b.click()}else if(e.key==='Escape')prez(false)});

const tn=h=>'<div class="tn">'+h+'</div>';
function mcq(box,list,store,onAns,start){
  box.innerHTML=list.map((x,i)=>'<div class="q" data-q="'+i+'"><p>'+((start||0)+i+1)+'. '+esc(x.q)+'</p><div class="opts">'+x.o.map((t,j)=>'<button class="opt" data-j="'+j+'">'+esc(t)+'</button>').join('')+'</div><div class="fb"></div></div>').join('');
  const paint=(i,j,quiet)=>{const x=list[i],q=box.querySelector('[data-q="'+i+'"]');$$('.opt',q).forEach(b=>{b.disabled=true;if(+b.dataset.j===x.a)b.classList.add('right')});
    if(j!==x.a)$('[data-j="'+j+'"]',q).classList.add('wrong');$('.fb',q).innerHTML='<b>'+(j===x.a?'Correct.':'Not this one.')+'</b> '+esc(x.e||'');if(!quiet)(j===x.a?sfx.right:sfx.wrong)()};
  Object.keys(store).forEach(i=>{if(list[i])paint(+i,store[i],true)});
  box.onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const i=+b.closest('.q').dataset.q;store[i]=+b.dataset.j;paint(i,store[i]);onAns&&onAns()}}
const PANES={
  case(pane,c,day){const p=DP(c,day.day);
    pane.innerHTML='<div class="caseb"><div class="story"><span class="kick">Case file '+day.day+' · Case opens</span>'+day.hook.map(t=>'<p>'+esc(t)+'</p>').join('')+
     '<div class="row" style="margin-top:6px"><img src="img/jugnu.webp" alt="Jugnu" style="width:54px;height:54px;object-fit:contain"><span style="color:#A6B4DA">Jugnu lights the portal.</span></div></div>'+
     '<div class="glitch"><div class="gwrap">'+GLITCH+'<div class="myth">\u201C'+esc(day.myth)+'.\u201D</div><small>Today\u2019s Glitchling\u2019s myth</small></div></div></div>'+
     '<div class="card" style="margin-top:14px"><span class="kick">Predict first</span><div id="pq"></div></div>'+tn('<b>Teacher, timings:</b> '+esc(day.teacher.flow));
    const pr=day.predict,box=$('#pq');
    box.innerHTML='<div class="q"><p>'+esc(pr.q)+'</p><div class="opts">'+pr.o.map((t,j)=>'<button class="opt" data-j="'+j+'">'+esc(t)+'</button>').join('')+'</div><div class="fb"></div></div>';
    const paint=(j,quiet)=>{$$('.opt',box).forEach(b=>{b.disabled=true;if(+b.dataset.j===pr.a)b.classList.add('right')});if(j!==pr.a)$('[data-j="'+j+'"]',box).classList.add('wrong');$('.fb',box).textContent=pr.e[j]||'';if(!quiet)(j===pr.a?sfx.right:sfx.wrong)()};
    if(p.predict!=null)paint(p.predict,true);
    box.onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;p.predict=+b.dataset.j;save();paint(p.predict)}},
  clues(pane,c,day){const p=DP(c,day.day);p.clues=p.clues||0;
    const draw=()=>{pane.innerHTML='<div class="sh" style="margin-top:6px"><div><h2>Clue hunt</h2><p>Open the clues one by one. '+(p.clues<4?(4-p.clues)+' still sealed.':'All four clues found.')+'</p></div></div><div class="clues">'+
      day.clues.map((x,i)=>i<p.clues?'<div class="clue open"><h3>'+esc(x.h)+'</h3><p>'+esc(x.t)+'</p></div>':
       (i===p.clues?'<button class="clue locked" id="ob"><img src="img/jugnu.webp" alt="" style="width:54px;height:54px;object-fit:contain"><b>Open clue '+(i+1)+'</b><span class="mut">\u201CJugnu, use Spotlight!\u201D</span></button>':'<div class="clue locked" aria-hidden="true"><b>Sealed</b></div>')).join('')+'</div>'+
      tn('<b>Common mistakes to watch:</b> '+esc(day.teacher.watch));
      const b=$('#ob');if(b)b.onclick=()=>{sfx.whoosh();p.clues++;save();draw()}};
    draw()},
  lab(pane,c,day){const p=DP(c,day.day);pane.innerHTML='<div class="dk dkwrap"><div id="lw"></div></div>';
    if(!window.SDLabs){pane.textContent='The lab could not load.';return}
    mounted.push(SDLabs.mount($('#lw'),day.lab,{sfx,vedyon:{key:day.v,name:VN[day.v],img:'img/'+day.v+'.webp'},cmd:day.cmd,myth:day.myth,onDone(){if(!p.lab){p.lab=1;save();toast('Lab complete: +20 Case Points')}}}));
    const ex=labxFor(c,day.day);if(ex.length)pane.insertAdjacentHTML('beforeend','<div class="card exps"><span class="kick">More experiments for this case</span><div class="chips2">'+ex.map(k=>'<button class="btn gh sm" data-lx="'+k+'">'+I('flask')+esc(SD_LABX[k].t)+'</button>').join('')+'</div></div>');
    wireLx(pane)},
  strike(pane,c,day){const p=DP(c,day.day);
    pane.innerHTML='<div class="strike"><div class="card" style="display:flex;flex-direction:column;gap:14px;justify-content:center"><span class="kick">Strike and connect</span><h2 style="font-size:30px">Command your Vedyon</h2>'+
     '<button class="cmdbtn" id="cm"><img src="img/'+esc(day.v)+'.webp" alt=""><b>\u201C'+esc(day.cmd)+'\u201D</b></button>'+
     '<div id="cn" class="'+(p.strike?'':'hide')+'"><span class="kick">Connect</span><p style="margin:4px 0 0">'+esc(day.strike.connect)+'</p></div></div>'+
     '<div class="glitch'+(p.strike?' busted':'')+'" id="gl"><div class="comet"></div><div class="gwrap">'+GLITCH+'<div class="myth">\u201C'+esc(day.myth)+'.\u201D</div></div><div class="stamp">'+esc(day.strike.bust)+'</div></div></div>';
    $('#cm').onclick=()=>{const g=$('#gl');g.classList.remove('busted');void g.offsetWidth;g.classList.add('busted');sfx.whoosh();setTimeout(sfx.boom,550);$('#cn').classList.remove('hide');if(!p.strike){p.strike=1;save()}}},
  recap(pane,c,day){pane.innerHTML='<div class="caseb"><div class="story"><span class="kick">'+(day.grand?'Grand case':'Case review')+'</span>'+day.hook.map(t=>'<p>'+esc(t)+'</p>').join('')+'</div>'+
     '<div class="glitch"><div class="gwrap">'+GLITCH+'<div class="myth">\u201C'+esc(day.myth)+'.\u201D</div></div></div></div>'+
     '<div class="sh"><div><h2>What we cracked</h2></div></div><div class="clues">'+day.recap.map(x=>'<div class="clue"><h3>'+esc(x.h)+'</h3><p>'+esc(x.t)+'</p></div>').join('')+'</div>'+
     '<div class="card noprez" style="margin-top:14px;display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="flex:1"><b>Warm up with a battle</b><div class="mut">The Vedyon Battle for Class '+c+' is in the Game Arena.</div></div><a class="btn gh" href="#arena-'+c+'">'+I('game')+'Open Game Arena</a></div>'+
     tn('<b>Teacher, timings:</b> '+esc(day.teacher.flow)+'<br><b>Watch for:</b> '+esc(day.teacher.watch))},
  write(pane,c,day){const p=DP(c,day.day);p.w=p.w||{};p.wm=p.wm||{};const W=day.write;
    const items=[].concat(W.reasons.map((x,i)=>['r'+i,x,2,'Give reason']),W.short.map((x,i)=>['s'+i,x,2,'Short answer']),[['e',W.explain,3,'Explain']]);
    const tot=()=>Object.values(p.wm).reduce((a,b)=>a+b,0)+' of '+WMAX(day)+' marks';
    pane.innerHTML='<div class="sh" style="margin-top:6px"><div><h2>Writing desk</h2><p>Write like a detective\u2019s report: short sentences, the key science words, and the reason. Then press Check to see which key words you used and the model answer.</p></div><span class="pill" id="wt">'+tot()+'</span></div>'+
     items.map(([k,x,m,t])=>'<div class="wq" data-k="'+k+'"><div class="t"><h3>'+esc(x.q)+'</h3><span class="mk">'+t+' · '+m+' marks</span></div>'+
      '<textarea id="w-'+c+'-'+day.day+'-'+k+'" aria-label="Your answer" placeholder="Write your answer here">'+esc(p.w[k]||'')+'</textarea>'+
      '<div class="row" style="margin-top:8px"><button class="btn gh sm ck">Check my answer</button><span class="mut res"></span></div><div class="out"></div>'+
      (teacher()?tn('<b>Model answer:</b> '+esc(x.model)+'<br><b>Key words:</b> '+esc(x.keys.join(', '))):'')+'</div>').join('')+tn('<b>Marking:</b> '+esc(day.teacher.marking));
    const check=(box,quiet)=>{const k=box.dataset.k,it=items.find(i=>i[0]===k),x=it[1],txt=(p.w[k]||'').toLowerCase();
      if(txt.trim().length<12){if(!quiet)$('.res',box).textContent='Write at least one full sentence first.';return}
      const hit=x.keys.map(w=>txt.indexOf(String(w).toLowerCase())>=0),n=hit.filter(Boolean).length,mk=Math.round(it[2]*n/x.keys.length*2)/2;p.wm[k]=mk;save();
      $('.res',box).textContent='You used '+n+' of '+x.keys.length+' key words · '+mk+' of '+it[2]+' marks';
      $('.out',box).innerHTML='<div class="keys">'+x.keys.map((w,i)=>'<span class="'+(hit[i]?'hit':'miss')+'">'+esc(w)+'</span>').join('')+'</div><div class="model"><b>Model answer:</b> '+esc(x.model)+'</div>';
      if(!quiet)(n>=x.keys.length/2?sfx.right:sfx.wrong)();$('#wt').textContent=tot()};
    $$('.wq',pane).forEach(box=>{const k=box.dataset.k,ta=$('textarea',box);ta.oninput=()=>{p.w[k]=ta.value;save()};$('.ck',box).onclick=()=>check(box);if(p.wm[k]!=null)check(box,true)})},
  quiz(pane,c,day){const p=DP(c,day.day);p.quiz=p.quiz||{};
    const A=day.review?day.quiz:day.quiz.slice(0,5),B=day.review?[]:day.quiz.slice(5);
    pane.innerHTML='<div class="sh" style="margin-top:6px"><div><h2>'+(day.review?(day.grand?'Grand case test':'Review test'):'Case quiz')+'</h2><p>'+(day.review?day.quiz.length+' questions on everything so far.':'Part A checks the idea. Part B asks you to apply it, board style.')+'</p></div></div>'+
     '<div class="card">'+(B.length?'<div class="part">Part A · concept check</div>':'')+'<div id="qa"></div>'+(B.length?'<div class="part">Part B · apply it</div><div id="qb"></div>':'')+'</div>'+
     '<div class="card score" style="margin-top:12px"><div class="big" id="qs">0</div><div><b>Quiz score</b><div class="mut" id="qr"></div></div></div>';
    const sa={},sb={};Object.keys(p.quiz).forEach(i=>{i=+i;if(i<A.length)sa[i]=p.quiz[i];else sb[i-A.length]=p.quiz[i]});
    const upd=()=>{Object.keys(sa).forEach(i=>p.quiz[i]=sa[i]);Object.keys(sb).forEach(i=>p.quiz[+i+A.length]=sb[i]);save();
      const s=dayScore(c,day);$('#qs').textContent=s.qr+'/'+s.qt;$('#qr').textContent=s.qn<s.qt?(s.qt-s.qn)+' still to answer':'Done: '+(s.qr>=s.qt*.8?'excellent detective work.':s.qr>=s.qt*.5?'good, revise the clues you missed.':'revise the clues and try the Game Arena.');
      if(s.qn===s.qt&&!p.qdone){p.qdone=1;save();sfx.win();toast('Quiz complete: '+s.qr+' of '+s.qt)}};
    mcq($('#qa'),A,sa,upd,0);if(B.length)mcq($('#qb'),B,sb,upd,A.length);upd();
    if(teacher())pane.insertAdjacentHTML('beforeend',tn('<b>Answer key:</b> '+day.quiz.map((x,i)=>(i+1)+' '+'ABCD'[x.a]).join(', ')))},
  home(pane,c,day){const p=DP(c,day.day);pane.innerHTML=homeworkHTML(c,day,p,true);wireHome(c,day,p)},
  end(pane,c,day){const s=dayScore(c,day),pts=classPts(c);
    pane.innerHTML='<div class="card" style="text-align:center;padding:30px"><span class="kick">'+(day.grand?'Course complete':'Review closed')+'</span><h2 style="font-size:36px;margin:6px 0">'+(day.grand?'You are a Science Detective':'Week cracked')+'</h2>'+
     '<div class="row" style="justify-content:center;margin:14px 0">'+evo(LINES.neutral,150)+'</div><p class="mut">Test: '+s.qr+' of '+s.qt+' · Writing: '+s.wm+' of '+s.wmax+' marks · Class total: '+pts+' Case Points ('+rank(pts)+')</p>'+
     (MODE==='student'?'<div class="row" style="justify-content:center"><a class="btn" href="#report">'+I('chart')+'Open my report</a><a class="btn gh" href="#arena-'+c+'">'+I('game')+'Game Arena</a></div>':'')+'</div>'}
};
function homeworkHTML(c,day,p,inDay){const H=day.home;
  if(!H)return '<div class="card"><h3 style="font-size:22px">Review day</h3><p class="mut" style="margin:6px 0 0">There is no home experiment today. Revise the week\u2019s class notes and finish the writing desk.</p></div>';
  const form=/^https:\/\//.test(CFG.homeworkForm||'');
  return '<div class="sh" style="margin-top:6px"><div><h2>Detective Notebook</h2><p>Try this at home and write your observation report. Then do the writing desk for Day '+day.day+'.</p></div></div><div class="home"><div class="card"><span class="kick">Kit</span><div class="chips" style="margin-top:8px">'+H.kit.map(k=>'<span>'+esc(k)+'</span>').join('')+'</div><div class="safe">'+esc(H.safety)+'</div></div>'+
   '<ol style="margin-top:12px">'+H.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol><div class="card" style="margin-top:12px"><span class="kick">In your notebook</span><p style="margin:6px 0 0">'+esc(H.record)+'</p>'+
   '<label class="chk"><input type="checkbox" id="hd"'+(p.home?' checked':'')+'>I did the experiment and wrote my report</label>'+
   (MODE==='student'?'<div class="row" style="margin-top:6px">'+(form?'<a class="btn" href="'+esc(CFG.homeworkForm)+'" target="_blank" rel="noopener">'+I('up')+'Upload a photo of your notebook</a>':'<span class="pill">Upload opens soon</span>')+(inDay?'':'<a class="btn gh" href="#case-'+day.day+'">'+I('pen')+'Open the writing desk</a>')+'</div>':'')+'</div></div>'}
function wireHome(c,day,p){const hd=$('#hd');if(hd)hd.onchange=e=>{p.home=e.target.checked?1:0;save();if(p.home){sfx.win();toast('Notebook done: +10 Case Points')}}}

/* ---------- class notes and homework (student) ---------- */
function dayPicker(c,sel,hashBase){const u=unlocked(c);return '<div class="daypick" role="group" aria-label="Choose a day">'+Array.from({length:15},(_,i)=>i+1).map(d=>'<button data-d="'+d+'" class="'+(d===sel?'on':'')+'"'+(d>u?' disabled title="Locked"':'')+'>'+d+'</button>').join('')+'</div>'}
function wirePicker(base){$$('.daypick button').forEach(b=>b.onclick=()=>{location.hash='#'+base+'-'+b.dataset.d})}
function notesView(dn){const c=myC();
  loadClass(c).then(D=>{dn=Math.min(dn||todayDay(c),unlocked(c));const day=D[dn-1];
   let body;
   if(day.review)body='<h2>'+esc(day.case)+'</h2><p class="mut">'+esc(day.topic)+'</p>'+day.recap.map(x=>'<h3>'+esc(x.h)+'</h3><p>'+esc(x.t)+'</p>').join('');
   else{const keys=[...new Set([].concat(...[].concat(day.write.reasons,day.write.short,[day.write.explain]).map(x=>x.keys)))];
    body='<span class="kick">Day '+dn+' · '+esc(day.topic)+'</span><h2>'+esc(day.case)+'</h2>'+day.clues.map(x=>'<h3>'+esc(x.h.replace(/^Clue \d+:\s*/,''))+'</h3><p>'+esc(x.t)+'</p>').join('')+
     '<h3>Myth busted</h3><p class="busted">'+esc(day.strike.bust.replace(/^Myth busted:\s*/i,''))+'</p><p>'+esc(day.strike.connect)+'</p><h3>Key words to use in answers</h3><div class="chips">'+keys.map(k=>'<span>'+esc(k)+'</span>').join('')+'</div>'+
     '<h3>Model answers</h3>'+[].concat(day.write.reasons,day.write.short).map(x=>'<p><b>'+esc(x.q)+'</b><br>'+esc(x.model)+'</p>').join('')}
   app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">Class notes</span><h2>Revise any case you have opened</h2></div><div class="row">'+dl(c,'day-'+dd(dn)+'-notes.pdf','Notes PDF','down','')+'<button class="btn gh sm" id="pr">'+I('notes')+'Print</button></div></div>'+dayPicker(c,dn)+trialBar()+'<div class="card notes">'+body+'</div>';
   wirePicker('notes');wireTrial();$('#pr').onclick=()=>{try{window.print()}catch(e){toast('Printing works on vedya.live.')}}})}
function homeworkView(dn){const c=myC();
  loadClass(c).then(D=>{dn=Math.min(dn||todayDay(c),unlocked(c));const day=D[dn-1],p=DP(c,dn);
   app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">Homework</span><h2>Day '+dn+': '+esc(day.case)+'</h2></div>'+dl(c,'day-'+dd(dn)+'-homework.pdf','Homework PDF','down','')+'</div>'+dayPicker(c,dn)+trialBar()+homeworkHTML(c,day,p,false);
   wirePicker('homework');wireTrial();wireHome(c,day,p)})}

/* ---------- Game Arena: 4 games, every class open, own class counts ---------- */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ARENA=[
  {id:'myth',name:'Myth Busters',col:'#7C3AED',ic:'mask',line:'bio',move:'Sun Beam',desc:'Swipe each statement: myth or fact?',build(D){
    const items=[];D.forEach(d=>{if(d.strike){items.push({t:d.myth+'.',fact:false,why:d.strike.bust});items.push({t:d.strike.bust.replace(/^Myth busted:\s*/i,''),fact:true,why:d.strike.connect})}
      if(d.game&&d.game.type==='mythfact')d.game.items.forEach(x=>items.push(x))});
    return {type:'mythfact',title:'Myth Busters',intro:'Lord Bhram\u2019s Glitchlings have mixed their myths with real facts. Sort the truth from the lies.',items:shuffle(shuffle(items.filter(x=>x.fact)).slice(0,4).concat(shuffle(items.filter(x=>!x.fact)).slice(0,4)))}}},
  {id:'match',name:'Clue Match',col:'#0891B2',ic:'link',line:'chem',move:'Bond Weave',desc:'Join each term to its clue.',build(D){
    const seen={},pairs=[];D.forEach(d=>{const g=d.game||{};if(g.type==='match')g.pairs.forEach(p=>{if(!seen[p[0]]){seen[p[0]]=1;pairs.push(p)}})});
    return {type:'match',title:'Clue Match',intro:'The case board has been scrambled. Reconnect every term with its clue.',pairs:shuffle(pairs).slice(0,6)}}},
  {id:'rapid',name:'Rapid Fire Lab',col:'#DB2777',ic:'bolt',line:'phys',move:'Photon Dart',desc:'Eight quick questions against the clock.',build(D){
    const qs=[];D.forEach(d=>{const g=d.game||{};if(g.type==='rapidfire')g.qs.forEach(q=>qs.push(q));if(!d.review)d.quiz.slice(0,5).forEach(q=>qs.push(q))});
    return {type:'rapidfire',title:'Rapid Fire Lab',intro:'A Glitchling is draining the lab\u2019s power. Answer fast to keep the lights on.',seconds:15,qs:shuffle(qs).slice(0,8)}}},
  {id:'battle',name:'Vedyon Battle',col:'#1D4ED8',ic:'game',line:'space',move:'Comet Flash',desc:'Answer to power your Vedyon\u2019s attack.',build(){
    return {type:'battle',title:'Vedyon Battle',intro:'Lord Bhram\u2019s strongest Glitchling has escaped. Answer to power your Vedyon and win the battle.'}}}
];
function arenaView(c){
  const mine=MODE==='student'?myC():0;c=c||mine||7;
  app.innerHTML='<div class="hero2"><div><span class="kick">Vedyon Game Arena</span><h1>Play, revise, level up</h1><p>Four games built from the Science Detectives cases, open to every class. Play your own class for your report, or try another class for practice.</p></div><div class="vds">'+evo(LINES.space,110)+evo(LINES.chem,110)+evo(LINES.bio,110)+'</div></div>'+
   '<div class="picker">'+CLASSES.map(k=>'<a href="#arena-'+k+'" class="'+(k===c?'on':'')+'">Class '+k+(k===mine?'<small>YOUR CLASS</small>':'')+'</a>').join('')+'</div>'+
   (mine&&c!==mine?'<div class="warn">Practice mode. Class '+c+' games are free to play'+(c>mine?', and they are harder than yours':'')+'. Only Class '+mine+' games count in your report.</div>':'')+
   '<div class="sh"><div><h2>Always open</h2></div></div><div class="agrid" id="ar"></div><div class="gamebox dk" id="gb"></div>';
  loadClass(c).then(D=>{const best=(P.arena=P.arena||{}),vk=g=>LINES[g.line][STAGE[c]];
   $('#ar').innerHTML=ARENA.map(g=>{const b=best[c+'-'+g.id];return '<button class="ag" data-g="'+g.id+'"><span class="ic" style="background:'+g.col+'">'+I(g.ic)+'</span><span><small style="color:'+g.col+'">Always open · Class '+c+'</small><b>'+g.name+'</b><span>'+g.desc+'</span><em style="background:'+g.col+'">'+(b?'Best '+b.s+' of '+b.m:'New')+'</em></span></button>'}).join('');
   $$('#ar [data-g]').forEach(btn=>btn.onclick=()=>{unmount();const g=ARENA.find(x=>x.id===btn.dataset.g),k=vk(g),pool=[];D.forEach(d=>d.quiz.forEach(q=>pool.push(q)));
     const box=$('#gb');box.innerHTML='';
     mounted.push(SDGames.mount(box,g.build(D),{sfx,vedyon:{key:k,name:VN[k],img:'img/'+k+'.webp'},cmd:VN[k]+', use '+g.move+'!',myth:'Science is just memorising facts',pool:shuffle(pool),
       onDone(s,m){if(MODE!=='student'||c!==mine)return;const id=c+'-'+g.id,o=best[id];if(!o||s/m>o.s/o.m){best[id]={s,m};save()}}}));
     box.scrollIntoView({behavior:'smooth',block:'start'})})})}

/* ---------- report ---------- */
function reportView(){const c=myC();
  loadClass(c).then(D=>{const rows=D.map(d=>({d,s:dayScore(c,d)})),pts=classPts(c);
   const done=rows.filter(r=>r.s.done).length,qa=rows.reduce((a,r)=>a+r.s.qr,0),qt=rows.reduce((a,r)=>a+r.s.qn,0),wm=rows.reduce((a,r)=>a+r.s.wm,0),wt=rows.filter(r=>Object.keys(((P.days||{})[key(c,r.d.day)]||{}).wm||{}).length).reduce((a,r)=>a+r.s.wmax,0);
   const weak=rows.filter(r=>!r.d.review&&r.s.qn).sort((a,b)=>a.s.qr/a.s.qt-b.s.qr/b.s.qt).slice(0,3),ar=P.arena||{};
   app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">My report · Class '+c+'</span><h2>'+esc(P.name||'Detective')+'</h2><p>'+esc(P.board||'')+'</p></div><button class="btn gh sm" id="cp">Copy summary</button></div>'+
    '<div class="grid g4">'+[['Case Points',pts+' · '+rank(pts)],['Days closed',done+' / 15'],['Quiz accuracy',(qt?Math.round(qa/qt*100):0)+'%'],['Writing desk',(wt?Math.round(wm/wt*100):0)+'%']].map(x=>'<div class="card stat"><b>'+esc(x[1])+'</b><span>'+x[0]+'</span></div>').join('')+'</div>'+
    '<div class="card" style="margin-top:16px"><h3 style="font-size:22px;margin-bottom:8px">Quiz score by case</h3>'+rows.map(r=>'<div class="hbar"><span title="'+esc(r.d.case)+'">Day '+r.d.day+' · '+esc(r.d.topic)+'</span><div><i style="width:'+(r.s.qn?r.s.qr/r.s.qt*100:0)+'%"></i></div><em>'+(r.s.qn?r.s.qr+'/'+r.s.qt:'–')+'</em></div>').join('')+'</div>'+
    '<div class="grid g2" style="margin-top:16px"><div class="card"><h3 style="font-size:22px">Game Arena</h3>'+ARENA.map(g=>{const b=ar[c+'-'+g.id];return '<div class="hbar"><span>'+g.name+'</span><div><i style="width:'+(b?b.s/b.m*100:0)+'%"></i></div><em>'+(b?b.s+'/'+b.m:'–')+'</em></div>'}).join('')+'</div>'+
    '<div class="card"><h3 style="font-size:22px">Next steps</h3><p>'+(weak.length?'Revise these cases first: '+weak.map(r=>'Day '+r.d.day+' ('+esc(r.d.topic)+')').join(', ')+'.':'Answer the quizzes to see which topics to revise.')+'</p><p class="mut" style="margin:0">After Science Detectives, the next step at VEDYA is '+(c>=8?'NEET Nurture or JEE Juncture foundation batches.':'VEDYA Foundation Science.')+'</p></div></div>';
   $('#cp').onclick=()=>{const t='VEDYA Science Detectives, Class '+c+'\n'+(P.name||'')+'\nCase Points: '+pts+' ('+rank(pts)+')\nDays closed: '+done+'/15\nQuiz accuracy: '+(qt?Math.round(qa/qt*100):0)+'%\nWriting desk: '+(wt?Math.round(wm/wt*100):0)+'%';
     (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Summary copied'),()=>toast('Copy is not allowed here'))}})}

/* ---------- teacher: students and enrolment ---------- */
function studentsView(){
  app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">Teacher area</span><h2>Students</h2><p>Every student who has signed in to Science Detectives on vedya.live. Tick Enrolled to unlock all 15 days for a student.</p></div></div><div class="card" id="sl">Loading…</div>';
  Promise.all([SDS.students(),SDS.enrolList()]).then(([list,en])=>{
    $('#sl').innerHTML=list.length?'<div class="scroll"><table class="tbl"><tr><th>Name</th><th>Email</th><th>Class</th><th>Board</th><th>Parent</th><th>Days closed</th><th>Enrolled</th></tr>'+
     list.map(s=>{const n=Object.keys(s.days||{}).filter(k=>(s.days[k]||{}).qdone).length;return '<tr><td>'+esc(s.name)+'</td><td>'+esc(s.email)+'</td><td>'+esc(s.cls)+'</td><td>'+esc(s.board)+'</td><td>'+esc(s.parent||'')+'</td><td>'+n+'</td><td><input type="checkbox" data-u="'+esc(s.uid)+'"'+(en[s.uid]?' checked':'')+' aria-label="Enrolled"></td></tr>'}).join('')+'</table></div>':'No students yet.';
    $$('#sl [data-u]').forEach(b=>b.onchange=()=>SDS.setEnrol(b.dataset.u,b.checked).then(()=>toast(b.checked?'Enrolled':'Enrolment removed'),()=>{b.checked=!b.checked;toast('Could not save. Check that you are on the staff list.')}))
  }).catch(()=>{$('#sl').innerHTML='<p style="margin:0">The student list loads on vedya.live after a staff member signs in. This preview has no database.</p>'})}

/* ---------- teacher: course material ---------- */
function materialView(c){
  loadClass(c).then(D=>{const M=MAT(c),tot=Object.values(M).reduce((a,b)=>a+b,0);
   app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">Course material · Science Detectives</span><h2>Class '+c+' teaching files</h2><p>Slides, class notes PDF and homework PDF for every day, plus the teacher guide and the course model for parents. '+Object.keys(M).length+' files · '+kb(tot)+'.</p></div></div>'+
    '<div class="picker">'+CLASSES.map(k=>'<a href="#material-'+k+'" class="'+(k===c?'on':'')+'">Class '+k+'</a>').join('')+'</div>'+
    '<div class="grid g2" style="margin-top:14px"><div class="card mat"><span class="ic" style="background:#7C3AED">'+I('key')+'</span><div><b>Teacher guide</b><span>Timings, what to watch for, marking, model answers and answer keys for all 15 days. Keep it with teachers.</span>'+dl(c,'teacher-guide.pdf','Download PDF','down','')+'</div></div>'+
    '<div class="card mat"><span class="ic" style="background:#0D9488">'+I('book')+'</span><div><b>Course model for parents</b><span>What is taught on Days 1 to 15, topics covered and benefits. Safe to send to parents.</span>'+dl(c,'course-model.pdf','Download PDF','down','')+'</div></div></div>'+
    '<div class="card" style="margin-top:16px"><div class="scroll"><table class="tbl mtbl"><tr><th>Day</th><th>Case</th><th>Teach</th><th>Files</th><th>Experiments</th></tr>'+
    D.map(d=>{const n=dd(d.day),ex=labxFor(c,d.day);return '<tr><td><b>'+d.day+'</b></td><td><b>'+esc(d.case)+'</b><br><span class="mut">'+esc(d.topic)+'</span></td><td><div class="chips2"><a class="btn gold sm" href="slides.html?c='+c+'&d='+d.day+'">'+I('slides')+'Slides</a><a class="btn gh sm" href="#class-'+c+'-day-'+d.day+'">'+I('screen')+'Day page</a></div></td>'+
     '<td><div class="chips2">'+slidesBtn(c,n).replace('Slides (PPT)','PPT').replace('Slides PDF','Slides PDF')+dl(c,'day-'+n+'-notes.pdf','Notes')+dl(c,'day-'+n+'-homework.pdf','Homework')+'</div></td><td><div class="chips2">'+(ex.length?ex.map(k=>'<button class="btn gh sm" data-lx="'+k+'">'+I('flask')+esc(SD_LABX[k].t)+'</button>').join(''):'<span class="mut">Day lab only</span>')+'</div></td></tr>'}).join('')+'</table></div></div>'+
    '<p class="mut" style="margin-top:12px">Notes and homework PDFs have no answers, so you can send them on the class WhatsApp group. Students also download them from their dashboard. Slides and the teacher guide include answers.</p>'+
    '<div class="card" style="margin-top:12px"><b>Other short courses</b><p class="mut" style="margin:4px 0 0">Maths Mysteries keeps its guides, slides, decks and homework sheets in its own teacher area on vedya.live. English Explorer material will sit in its own teacher area too.</p></div>';
   wireLx(app)})}
/* ---------- teacher: live class schedule ---------- */
function liveView(c){
  loadClass(c).then(D=>{const k='c'+c,s=Object.assign({batch:'Science Detectives · Class '+c,start:'',time:'',days:[1,2,3,4,5,6],join:'',over:{}},SCH[k]||{});s.over=s.over||{};
   const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
   const preview=()=>{const tmp=Object.assign({},s);SCH[k]=tmp;const cd=classDates(c);
     $('#lp').innerHTML=cd?'<div class="scroll"><table class="tbl"><tr><th>Day</th><th>Case</th><th>Date</th><th>Time (only if different)</th><th>Join link (only if different)</th></tr>'+D.map((d,i)=>{const o=s.over[d.day]||{};return '<tr><td><b>'+d.day+'</b></td><td>'+esc(d.case)+'</td><td><input type="date" data-o="date" data-d="'+d.day+'" value="'+esc(o.date||ds(cd[i]))+'"></td><td><input data-o="time" data-d="'+d.day+'" placeholder="'+esc(s.time||'Same as batch')+'" value="'+esc(o.time||'')+'"></td><td><input data-o="join" data-d="'+d.day+'" placeholder="Same as batch" value="'+esc(o.join||'')+'"></td></tr>'}).join('')+'</table></div>':'<p class="mut" style="margin:0">Pick the first class date to see all 15 dates. Students see the dates only after you save.</p>';
     $$('#lp [data-o]').forEach(inp=>inp.onchange=()=>{const dd=inp.dataset.d,f=inp.dataset.o;s.over[dd]=s.over[dd]||{};
       if(f==='date'){const auto=(()=>{const t=Object.assign({},s,{over:{}});SCH[k]=t;const x=classDates(c);SCH[k]=s;return x?ds(x[dd-1]):''})();if(inp.value&&inp.value!==auto)s.over[dd].date=inp.value;else delete s.over[dd].date}
       else{if(inp.value.trim())s.over[dd][f]=inp.value.trim();else delete s.over[dd][f]}
       if(!Object.keys(s.over[dd]).length)delete s.over[dd];preview()})};
   app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">Teacher area</span><h2>Live classes</h2><p>Set the batch start date, class days, time and join link for each class. Students see the 15 dates on their Schedule page, and the Join button on the class day. You can change any single day below.</p></div></div>'+
    '<div class="picker">'+CLASSES.map(x=>'<a href="#live-'+x+'" class="'+(x===c?'on':'')+'">Class '+x+'</a>').join('')+'</div>'+
    '<div class="card form" style="margin-top:14px"><div class="grid g2"><div><label for="lb">Batch name</label><input id="lb" value="'+esc(s.batch)+'"></div><div><label for="ls">First class date</label><input id="ls" type="date" value="'+esc(s.start)+'"></div>'+
    '<div><label for="lt">Class time</label><input id="lt" placeholder="6:00 PM to 7:00 PM" value="'+esc(s.time)+'"></div><div><label for="lj">Join link (Google Meet or Zoom)</label><input id="lj" placeholder="https://meet.google.com/..." value="'+esc(s.join)+'"></div></div>'+
    '<label style="margin-top:10px">Class days</label><div class="chips2" id="ld">'+[1,2,3,4,5,6,0].map(n=>'<label class="chk" style="margin:0"><input type="checkbox" value="'+n+'"'+(s.days.includes(n)?' checked':'')+'>'+WD[n]+'</label>').join('')+'</div>'+
    '<div class="row" style="margin-top:14px"><button class="btn" id="lsv">'+I('check')+'Save schedule</button><button class="btn gh" id="lclr">Clear dates</button><span class="err" id="le" role="alert"></span></div></div>'+
    '<div class="card" style="margin-top:14px" id="lp"></div>';
   const read=()=>{s.batch=$('#lb').value.trim();s.start=$('#ls').value;s.time=$('#lt').value.trim();s.join=$('#lj').value.trim();s.days=$$('#ld input:checked').map(x=>+x.value)};
   ['#lb','#ls','#lt','#lj'].forEach(q=>$(q).onchange=()=>{read();preview()});$$('#ld input').forEach(x=>x.onchange=()=>{read();preview()});
   $('#lclr').onclick=()=>{$('#ls').value='';s.over={};read();preview()};
   $('#lsv').onclick=()=>{read();$('#le').textContent='';
     if(s.join&&!/^https:\/\//.test(s.join)){$('#le').textContent='The join link should start with https://';return}
     if(s.start&&!s.days.length){$('#le').textContent='Tick at least one class day.';return}
     SDS.saveSchedule(k,s).then(()=>{SCH[k]=JSON.parse(JSON.stringify(s));toast('Schedule saved for Class '+c)},()=>{$('#le').textContent='Could not save. Check that you are on the staff list.'})};
   preview()})}
/* ---------- teacher: lab library ---------- */
function labsView(){const L=window.SD_LABX||{},MP=window.SD_LABX_MAP||{},used={};
  Object.keys(MP).forEach(c=>Object.keys(MP[c]).forEach(d=>MP[c][d].forEach(k=>{(used[k]=used[k]||[]).push('Class '+c+' Day '+d)})));
  const CH={1:'Chemical reactions and equations',2:'Acids, bases and salts',3:'Metals and non-metals',4:'Carbon compounds'};
  app.innerHTML='<div class="hero2"><div><span class="kick">Lab library</span><h1>Chemical reactions lab</h1><p>16 virtual experiments with animated particles and balanced equations. Open one in class and press Full screen. The ones used in Science Detectives are marked with their class and day; Class 10 can use the full set when it starts.</p></div><div class="vds">'+evo(LINES.chem,120)+'</div></div>'+
   [1,2,3,4].map(ch=>'<div class="sh"><div><h2>'+CH[ch]+'</h2></div></div><div class="agrid">'+Object.keys(L).filter(k=>L[k].ch===ch).map(k=>'<button class="ag" data-lx="'+k+'"><span class="ic" style="background:'+['#1D4ED8','#7C3AED','#0D9488','#DB2777'][ch-1]+'">'+I('flask')+'</span><span><small>'+esc(L[k].type)+'</small><b>'+esc(L[k].t)+'</b><span>'+(used[k]?esc(used[k].join(' · ')):'Class 10')+'</span></span></button>').join('')+'</div>').join('')+
   '<div class="sh"><div><h2>3D models</h2><p>These open from the day labs that use them: Class 7 Day 9 (heart), Class 8 Day 11 (eye) and Class 9 Day 13 (frog).</p></div></div>';
  wireLx(app)}
/* ---------- founder: teachers ---------- */
function teachersView(){
  if(!U||U.staff!=='founder'){app.innerHTML='<div class="card">Only the founder can add teachers.</div>';return}
  app.innerHTML='<div class="sh" style="margin-top:0"><div><span class="kick">Founder</span><h2>Teachers</h2><p>Add a teacher\u2019s Gmail address here. When they sign in with Google on the teacher page, they see the lesson plans, course material and lab library. This is the same VEDYA team list that VEDYA Admin uses, so it also opens the Maths Mysteries teacher area.</p></div></div>'+
   '<div class="grid g2"><div class="card form"><h3 style="font-size:21px">Add a teacher</h3><form id="tf"><label for="tn">Name</label><input id="tn" required><label for="te">Gmail address</label><input id="te" type="email" required autocapitalize="none"><label for="tr">Role</label><select id="tr"><option value="teacher">Teacher</option><option value="ssm">Student success manager</option></select><button class="btn" style="margin-top:14px;width:100%">'+I('add')+'Add to the team</button><div class="err" id="tE" role="alert"></div></form></div>'+
   '<div class="card"><h3 style="font-size:21px">VEDYA team</h3><div id="tl" class="mut">Loading…</div></div></div>';
  const list=()=>SDS.staffList().then(L=>{L.sort((a,b)=>String(a.name||a.email).localeCompare(String(b.name||b.email)));
     $('#tl').innerHTML=L.length?'<table class="tbl"><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr>'+L.map(t=>'<tr><td>'+esc(t.name||'')+'</td><td>'+esc(t.email)+'</td><td>'+esc({teacher:'Teacher',ssm:'Student success',founder:'Founder'}[t.role]||t.role||'')+'</td><td>'+(t.role==='founder'?'':'<button class="btn gh sm" data-rm="'+esc(t.email)+'">Remove</button>')+'</td></tr>').join('')+'</table>':'No one yet.';
     $$('[data-rm]').forEach(b=>b.onclick=()=>{if(!confirm('Remove '+b.dataset.rm+' from the VEDYA team?'))return;b.disabled=true;SDS.removeStaff(b.dataset.rm).then(list,()=>{b.disabled=false;toast('Could not remove. Try again.')})})},
    ()=>{$('#tl').textContent='The team list loads on vedya.live after the founder signs in. This preview has no database.'});
  list();
  $('#tf').onsubmit=e=>{e.preventDefault();const em=$('#te').value.trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){$('#tE').textContent='Enter a valid email address.';return}
    SDS.addStaff({email:em,name:$('#tn').value.trim(),role:$('#tr').value}).then(()=>{$('#tf').reset();toast('Added to the VEDYA team');list()},()=>{$('#tE').textContent=U.local?'Adding works on vedya.live. This preview has no database.':'Could not save. Check your connection and try again.'})}}

/* ---------- router ---------- */
function route(){
  unmount();document.body.classList.toggle('teacher',teacher());document.body.classList.remove('present');
  if(MODE==='teacher'){
    if(!U){teacherSignin();return}
    if(U.role!=='teacher'){teacherSignin('This account is not on the VEDYA staff list. Ask VEDYA to add your email, or open the student login.');return}
    P=P||{days:{},arena:{}};frame();
    const h=location.hash;let m;
    if((m=h.match(/^#class-([6-9])-day-(\d{1,2})$/)))dayView(+m[1],+m[2]);
    else if((m=h.match(/^#class-([6-9])$/)))casesView(+m[1]);
    else if((m=h.match(/^#arena(?:-([6-9]))?$/)))arenaView(m[1]?+m[1]:0);
    else if(h==='#students')studentsView();
    else if((m=h.match(/^#material(?:-([6-9]))?$/)))materialView(m[1]?+m[1]:7);
    else if(h==='#labs')labsView();
    else if((m=h.match(/^#live(?:-([6-9]))?$/)))liveView(m[1]?+m[1]:7);
    else if(h==='#teachers')teachersView();
    else teacherHome();
  }else{
    if(!U){location.href='index.html';return}
    if(!P){app.innerHTML='<div class="card">Loading your dashboard…</div>';return}
    if(!P.cls){profileForm();return}
    frame();
    const h=location.hash;let m;
    if((m=h.match(/^#case-(\d{1,2})$/)))dayView(myC(),+m[1]);
    else if(h==='#cases')casesView(myC());
    else if(h==='#schedule')scheduleView();
    else if(h==='#slides')slidesListView();
    else if((m=h.match(/^#notes(?:-(\d{1,2}))?$/)))notesView(m[1]?+m[1]:0);
    else if((m=h.match(/^#homework(?:-(\d{1,2}))?$/)))homeworkView(m[1]?+m[1]:0);
    else if((m=h.match(/^#arena(?:-([6-9]))?$/)))arenaView(m[1]?+m[1]:0);
    else if(h==='#report')reportView();
    else homeView();
  }
  window.scrollTo(0,0);
}
addEventListener('hashchange',route);
SDS.onUser(u=>{U=u;P=null;
  if(u&&!SCH_LOADED){SCH_LOADED=true;SDS.schedule().then(o=>{Object.keys(o||{}).forEach(k=>{SCH[k]=Object.assign({},SCH[k]||{},o[k])});route()},()=>{})}
  if(!u||MODE==='teacher'){route();return}
  route();Promise.all([SDS.load(u),SDS.enrolled(u)]).then(([p,e])=>{P=p||SDS.blank(u);ENR=e||u.role==='teacher';route()})});
}
