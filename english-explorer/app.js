/* VEDYA English Explorer · student and teacher app */
{
const $=id=>document.getElementById(id);
const C=window.EE_COURSE,SND=window.EE_SOUNDS,BANK=window.EE_BANK,X=window.EE_X;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WA='https://wa.me/918010996985?text=';
const P={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 page:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 wave:'<path d="M3 10v4M7 7v10M11 4v16M15 8v8M19 11v2"/>',
 book:'<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
 check:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12l3 3 5-6"/>',
 game:'<rect x="2" y="7" width="20" height="12" rx="5"/><path d="M7 11v4M5 13h4M15 12h.01M18 14h.01"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 vol:'<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
 x:'<path d="M18 6L6 18M6 6l12 12"/>',
 left:'<path d="M15 18l-6-6 6-6"/>',right:'<path d="M9 18l6-6-6-6"/>',
 reset:'<path d="M4 12a8 8 0 1 0 2.3-5.7L4 8.6"/><path d="M4 4v4.6h4.6"/>',
 mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
 pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 wa:'<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L21 2M16 7l3 3M14 9l2 2"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 type:'<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
 chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
 doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
 read:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
 play:'<path d="M7 4v16l13-8z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>'
};
const I=k=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+P[k]+'</svg>';
function toast(t){const o=document.querySelector('.toast');if(o)o.remove();const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2600);}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

/* ---------- sound ---------- */
const TTS={ok:'speechSynthesis' in window,voice:null,pref:'en-IN',rate:.85,
 pick(){if(!this.ok)return;const vs=speechSynthesis.getVoices(),n=l=>(l||'').replace('_','-').toLowerCase();
  this.voice=vs.find(v=>n(v.lang)===this.pref.toLowerCase())||vs.find(v=>n(v.lang).startsWith('en-gb'))||vs.find(v=>n(v.lang).startsWith('en'))||null;},
 say(t,slow){if(!this.ok){toast('Sound is not available in this browser. Try Chrome or Safari.');return;}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);if(!this.voice)this.pick();if(this.voice)u.voice=this.voice;u.lang=this.voice?this.voice.lang:this.pref;u.rate=slow?.6:this.rate;speechSynthesis.speak(u);}catch(e){toast('Sound could not play.');}}
};
if(TTS.ok){TTS.pick();speechSynthesis.onvoiceschanged=()=>TTS.pick();}
function voiceRow(){return '<div class="voice">'+I('vol')+'<span>Voice</span><select id="vAcc" aria-label="Voice accent"><option value="en-IN">Indian English</option><option value="en-GB">British English</option><option value="en-US">American English</option></select><select id="vRate" aria-label="Speed"><option value=".85">Normal speed</option><option value=".65">Slow</option></select></div>';}
function bindVoice(){const a=$('vAcc'),r=$('vRate');if(!a)return;a.value=TTS.pref;r.value=String(TTS.rate);a.onchange=()=>{TTS.pref=a.value;TTS.pick();TTS.say('Hello, welcome to English Explorer.');};r.onchange=()=>{TTS.rate=+r.value;};}
const wchip=w=>'<button class="wchip" data-say="'+esc(w)+'">'+I('vol')+esc(w)+'</button>';

/* ---------- store (live: EES in ee-store.js) ---------- */
const GRP=X.GROUPS,MODS=X.MODS;
const ST={u:null,auth:null,enrolled:false,role:'',roleChecked:false};
const GUEST={name:'Guest',cls:'6',group:'g68',level:'Foundation',place:{ok:0,n:0,by:{}},prac:{},xp:0,games:0,heard:{},seen:{},reads:{},streak:0,marks:{},hw:{}};
function save(){if(ST.u)EES.save(ST.u);}
const me=()=>ST.u||GUEST;
const GG=()=>GRP[me().group]||GRP.g68;
const canOpen=n=>ST.enrolled||n<=2;
const vImg=(k,w)=>'<img src="'+X.V[k]+'" alt="'+({akshu:'Akshu',shabdrik:'Shabdrik',vaakrik:'Vaakrik',kavya:'Kavya'})[k]+'" width="'+(w||120)+'" loading="lazy">';
const waEnrol=()=>WA+encodeURIComponent('Hi VEDYA! I want to enrol '+me().name+' in English Explorer ('+GG().name+').');
function stage(u){const start={g13:0,g45:0,g68:1,g910:2}[u.group];return Math.max(start,u.xp>=1000?2:u.xp>=400?1:0);}

/* ---------- router ---------- */
const PUB={course:1,signup:1,teacher:1};
function route(v,push){if(!VIEWS[v])v='course';
 if(!PUB[v]&&!ST.u)v='signup';
 if(v==='signup'&&ST.u&&ST.u.group&&SU.step!=='result')v='dash';
 if(location.hash!=='#'+v)history[push===false?'replaceState':'pushState'](null,'','#'+v);
 go(v);}
window.addEventListener('popstate',()=>route(hashView(),false));
function hashView(){let h=(location.hash||'').slice(1);if(h==='login'||h==='join'||h==='register')h='signup';return h||'course';}

/* ---------- site shell ---------- */
const VIEWS={course:vCourse,signup:vSignup,dash:vDash,phonics:vPhonics,lessons:vLessons,reading:vReading,practice:vPractice,hw:vHomework,ws:vWorksheets,arena:vArena,report:vReport,teacher:vTeacher};
let view='';
function stopAll(){if(window.speechSynthesis)try{speechSynthesis.cancel();}catch(e){}if(RD.timer){clearTimeout(RD.timer);RD.timer=null;}}
function go(v){view=v;stopAll();
 const site=$('site');const pub=!!PUB[v];const u=me();
 const tabs=[['dash','Dashboard','grid'],['lessons','Today\u2019s class','book'],['phonics','Phonics Lab','wave'],['reading','Reading','read'],['practice','Practice','check'],['hw','Homework','pen'],['ws','Worksheets','doc'],['arena','Games','game'],['report','My report','chart']];
 let right;
 if(v==='teacher')right=ST.role?'<button class="btn gh sm" id="sOut">'+I('lock')+'Log out</button>':'<a class="btn gh sm" href="#course" data-go="course">Course page</a>';
 else if(pub)right=ST.u&&ST.u.group?'<button class="btn sm" data-go="dash">My dashboard</button>':'<button class="btn sm" data-go="'+(v==='course'?'signup':'course')+'">'+(v==='course'?'Student login':'Course page')+'</button>';
 else right='<div class="row" style="gap:8px;flex-wrap:nowrap"><div class="uchip"><i>'+esc(u.name.charAt(0))+'</i>'+esc(u.name.split(' ')[0])+' · '+GG().name+'</div><button class="btn gh sm" id="sOut" aria-label="Log out">'+I('lock')+'<span class="lo">Log out</span></button></div>';
 site.innerHTML='<div class="stop"><a class="br" href="../" aria-label="VEDYA home"><img src="../images/vedya-logo.png" alt="VEDYA"><div><b>English Explorer</b><span>'+(v==='teacher'?'Teacher area':(pub?'15-day course · Classes 1 to 10':GG().name+' · 15-day course'))+'</span></div></a>'+right+'</div>'+
  (pub?'':'<div class="snav">'+tabs.map(t=>'<button data-go="'+t[0]+'" class="'+(t[0]===v?'on':'')+'">'+I(t[2])+t[1]+'</button>').join('')+'</div>')+
  '<div id="vw"></div>';
 if(!go.keep)window.scrollTo(0,0);go.keep=false;VIEWS[v]($('vw'));bindVoice();
 const so=$('sOut');if(so)so.onclick=async()=>{so.disabled=true;await EES.logout();ST.u=null;ST.auth=null;ST.role='';ST.enrolled=false;SU={step:'form'};route(v==='teacher'?'teacher':'course');};}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g&&$('site').contains(g)){e.preventDefault();if(g.dataset.day){LD=+g.dataset.day;PD=LD;}route(g.dataset.go);return;}
 const s=e.target.closest('[data-say]');if(s){TTS.say(s.dataset.say);return;}
 const sc=e.target.closest('[data-snd]');if(sc){soundPop(+sc.dataset.snd);}});
/* ---------- skills ---------- */
const SKN={};X.SKILLS.forEach(s=>SKN[s[0]]=s[1]);
function tagQ(q,listen){const t=q.toLowerCase();
 if(listen||/sound|vowel|digraph|blend|rhyme|syllable|stress|silent|spell|letter|ipa|voiced|voiceless|\/|starts with|ends with|put the sounds|minimal pair|\bth\b|\bch\b|\bsh\b|\bph\b|\by\b/.test(t))return 'ph';
 if(/mean|opposite|synonym|antonym|collective noun|abstract noun|feminine|closest/.test(t))return 'vo';
 if(/passage|story|why did|what colour/.test(t))return 'rd';
 return 'gr';}
function pct(o){return o&&o.n?Math.round(o.ok/o.n*100):null;}
function avg(a){a=a.filter(x=>x!=null);return a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null;}
function skillScores(u,placeOnly){const pb=(u.place&&u.place.by)||{},pr={};
 Object.values(u.prac||{}).forEach(r=>{for(const k in (r.sk||{})){pr[k]=pr[k]||{ok:0,n:0};pr[k].ok+=r.sk[k][0];pr[k].n+=r.sk[k][1];}});
 const rq=Object.values(u.reads||{}).reduce((a,r)=>({ok:a.ok+(r.q||0),n:a.n+(r.of&&r.q!=null?r.of:0)}),{ok:0,n:0});
 const m=u.marks||{};const o={};
 o.ph=placeOnly?pct(pb.ph):avg([pct(pb.ph),pct(pr.ph)]);
 o.rd=placeOnly?pct(pb.rd):avg([pct(pb.rd),pct(rq)]);
 o.vo=placeOnly?pct(pb.vo):avg([pct(pb.vo),pct(pr.vo)]);
 o.gr=placeOnly?pct(pb.gr):avg([pct(pb.gr),pct(pr.gr)]);
 o.sp=m.speak!=null?m.speak*10:null;o.wr=m.write!=null?m.write*10:null;return o;}
function weakSkills(u){const s=skillScores(u);return X.SKILLS.map(x=>x[0]).filter(k=>s[k]!=null&&s[k]<60).sort((a,b)=>s[a]-s[b]);}
function skillBars(sc,note){return '<div class="bars">'+X.SKILLS.map(([k,n])=>{const v=sc[k],weak=v!=null&&v<60;return '<div class="br2 sk"><span>'+n+'</span><div class="tr"><i class="'+(weak?'w':'')+'" style="width:'+(v||0)+'%"></i></div><b>'+(v==null?'–':v+'%')+'</b>'+(weak?'<em class="chip no">Needs work</em>':v==null?'<em class="mut">'+(note&&(k==='sp'||k==='wr')?note:'Not yet')+'</em>':'<em class="chip ok">Good</em>')+'</div>';}).join('')+'</div>';}
/* ---------- sound pop-up ---------- */
function hl(word,gr){const i=word.indexOf(gr);if(gr==='schwa'||i<0)return esc(word);return esc(word.slice(0,i))+'<mark>'+esc(gr)+'</mark>'+esc(word.slice(i+gr.length));}
function soundPop(i){const L=SND.list,s=L[i];const old=document.querySelector('.pop');if(old)old.remove();
 const u=me();u.heard=u.heard||{};if(!u.heard[s.id]){u.heard[s.id]=1;u.xp+=2;save();}
 const m=document.createElement('div');m.className='pop';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Sound '+s.gr+' as in '+s.k);
 m.innerHTML='<div class="pbox"><div class="ptop"><img src="../images/vedya-logo.png" alt="VEDYA"><button class="px" aria-label="Close">'+I('x')+'</button></div>'+
  '<div class="pstage" style="background:'+SND.bg(s.k)+'"><span class="pletter">'+esc(s.gr)+'</span><span class="pipa">'+esc(s.ipa)+'</span>'+SND.art(s.k)+'</div>'+
  '<div class="pword"><small>'+esc(s.gr)+' as in</small><b>'+hl(s.k,s.gr)+'</b></div>'+
  '<div class="pex">'+s.w.filter(w=>w!==s.k).map(wchip).join('')+'</div><p class="sp">Spellings: '+esc(s.sp)+'</p>'+
  '<div class="pact"><button class="btn gh sm pp" aria-label="Previous sound">'+I('left')+'</button><div class="row"><button class="btn sm pa">'+I('vol')+'Hear again</button><button class="btn gh sm ps">Slow</button></div><button class="btn gh sm pn" aria-label="Next sound">'+I('right')+'</button></div></div>';
 document.body.appendChild(m);
 const close=()=>{m.remove();document.removeEventListener('keydown',kd);const h=me().heard||{};document.querySelectorAll('.scard[data-snd]').forEach(c=>{if(h[SND.list[+c.dataset.snd].id]&&!c.querySelector('.dot'))c.insertAdjacentHTML('afterbegin','<span class="dot" aria-label="explored"></span>');});};
 const kd=e=>{if(e.key==='Escape')close();if(e.key==='ArrowRight')nav(1);if(e.key==='ArrowLeft')nav(-1);};
 const nav=d=>{document.removeEventListener('keydown',kd);soundPop((i+d+L.length)%L.length);};
 document.addEventListener('keydown',kd);
 m.onclick=e=>{if(e.target===m)close();};m.querySelector('.px').onclick=close;
 m.querySelector('.pa').onclick=()=>TTS.say(s.k);m.querySelector('.ps').onclick=()=>TTS.say(s.k,true);
 m.querySelector('.pp').onclick=()=>nav(-1);m.querySelector('.pn').onclick=()=>nav(1);
 m.querySelector('.pa').focus();setTimeout(()=>TTS.say(s.k),250);}

/* ---------- modal ---------- */
function modal(html,label){const o=document.querySelector('.pop');if(o)o.remove();const m=document.createElement('div');m.className='pop';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label',label);
 m.innerHTML='<div class="mbox"><button class="mx" aria-label="Close">'+I('x')+'</button>'+html+'</div>';document.body.appendChild(m);
 const close=()=>{m.remove();document.removeEventListener('keydown',kd);};const kd=e=>{if(e.key==='Escape')close();};document.addEventListener('keydown',kd);
 m.onclick=e=>{if(e.target===m)close();};m.querySelector('.mx').onclick=close;m.querySelector('.mx').focus();return m;}
const PDFS={g13:{f:'pdf/vedya-english-explorer-classes-1-3.pdf',d:'1-3',n:9},g45:{f:'pdf/vedya-english-explorer-classes-4-5.pdf',d:'4-5',n:11},g68:{f:'pdf/vedya-english-explorer-classes-6-8.pdf',d:'6-8',n:11},g910:{f:'pdf/vedya-english-explorer-classes-9-10.pdf',d:'9-10',n:11}};
function pdfView(gid){const g=GRP[gid],p=PDFS[gid];
 const m=modal('<div class="pdfv"><div class="pvh"><div><span class="kick" style="color:'+g.col+'">Course module · PDF</span><h3>English Explorer · '+g.name+' · '+g.club+'</h3><p class="mut">15 days, day by day · '+p.n+' pages</p></div><div class="row"><a class="btn sm" href="'+p.f+'" download style="background:'+g.col+'">'+I('upload')+'Download PDF</a><a class="btn sm gh" href="'+p.f+'" target="_blank" rel="noopener">Open in a new tab</a></div></div><div class="pvb">'+Array.from({length:p.n},(_,i)=>'<img src="pdf/'+p.d+'/p-'+String(i+1).padStart(2,'0')+'.jpg" alt="Page '+(i+1)+' of '+p.n+'" loading="lazy">').join('')+'</div></div>','English Explorer course module, '+g.name);
 m.querySelector('.mbox').classList.add('wide');}
function modSessions(id){const m=MODS.find(x=>x.id===id);
 modal('<span class="kick" style="color:'+m.col+'">After the 15 days · '+m.n+' sessions · '+m.age+'</span><h3 style="font-size:26px;margin:4px 0">'+m.name+'</h3><p class="mut">'+m.aim+'</p>'+
  '<h4 style="color:'+m.col+';margin:12px 0 4px">Session by session</h4><ol class="eso">'+m.s.map((x,j)=>'<li><b>Session '+(j+1)+'</b><span>'+x+'</span></li>').join('')+'</ol>'+
  '<h4 style="color:'+m.col+';margin:14px 0 6px">At each class level</h4><div class="lvl">'+Object.values(GRP).map(g=>'<div style="--a:'+g.col+'"><b>'+g.name+'</b><span>'+m.lv[g.id]+'</span></div>').join('')+'</div>'+
  (m.sep?'<p class="sepn">'+I('mic')+'Public Speaking also runs as its own separate course, with a dedicated teacher, for students who want to go further.</p>':'')+
  '<div class="row" style="margin-top:14px"><a class="btn sm" href="'+WA+encodeURIComponent('Hi VEDYA! I want to know about the '+m.name+' English course: next batch, timings and fees.')+'" target="_blank" rel="noopener">'+I('wa')+'Ask about this module</a></div>',m.name);}
function dayRowsHTML(gid){return '<div class="plan15">'+X.D15[gid].map(d=>{const k=X.SK[d.k],st=d.rd.story?X.ST.find(s=>s.id===d.rd.story):null;return '<div class="p15"><em>Day '+d.n+'</em><span><i class="tg" style="background:#DB2777">Phonics</i>'+esc(d.ph.t)+'</span><span><i class="tg" style="background:#7C3AED">Reading</i>'+(st?'Story: '+esc(st.t):esc(d.rd.f))+'</span><span><i class="tg" style="background:'+k[1]+'">'+k[0]+'</i>'+esc(d.sk.t)+'</span></div>';}).join('')+'</div>';}

/* ---------- course page (public showcase) ---------- */
let CG='g68';
function vCourse(el){const apple=SND.list[0];
 const faq=[['What happens in the 15 days?','Every day has phonics with a short Vedyon story, a reading passage, and one more skill that rotates: speaking, vocabulary, grammar or writing. Students also get extra practice on the skills their placement test showed as weak.'],
  ['Which group will my child join?','After registering, every student takes a short placement test. Most children join the group for their class: 1–3, 4–5, 6–8 or 9–10. If the test shows a child needs a stronger base, or is ready to move up, the teacher places them where they fit.'],
  ['What happens after the 15 days?','The end report shows a score for each skill. If one skill needs more work, your child can take that specific module, such as Reading Champion or Grammar Made Easy, as its own course.'],
  ['Is phonics only for small children?','No. Phonics is part of every group, at a different level: letter sounds and blending for young children, spelling and pronunciation for older students, and stress and intonation for Classes 9 and 10.'],
  ['Can we try before paying?','Yes. Days 1 and 2 are free, along with the Phonics Lab and the game arena.'],
  ['What are the fees and timings?','Message us on WhatsApp for the next batch, timings and fees.']];
 const draw=()=>{const g=GRP[CG];
 el.innerHTML='<section class="hero"><div class="in"><div><span class="chip">'+I('star')+'VEDYA · Classes 1 to 10</span><h2 style="margin:12px 0 10px">English Explorer</h2><p>A 15-day live English course for every class. Each day your child practises sounds, reads with the Vedyons and builds one more skill. After the 15 days, the report shows which skill to strengthen next.</p>'+
  '<div class="row" style="margin:14px 0"><span class="chip">15 live classes</span><span class="chip">4 class groups</span><span class="chip">Phonics and reading every day</span><span class="chip">First 2 days free</span></div>'+
  '<div class="row"><button class="btn" data-go="signup">Register and take the placement test</button><a class="btn gh" href="'+WA+encodeURIComponent('Hi VEDYA! I want to know about English Explorer: next batch, timings and fees.')+'" target="_blank" rel="noopener">'+I('wa')+'Ask on WhatsApp</a></div></div>'+
  '<div class="hcard"><button class="sc" data-snd="0" style="background:'+SND.bg(apple.k)+'">'+SND.art(apple.k)+'<span><b>a</b><br><span style="font-weight:700;font-size:20px">as in apple</span><br><span class="mut" style="font-size:13px">Tap to hear it</span></span></button>'+
  '<div class="bud">'+vImg('kavya',70)+vImg('akshu',64)+'<div class="bub">Every sound has its own picture. Tap a card, hear it, say it!</div></div></div></div></section>'+
  '<section class="band"><div class="in"><span class="kick">Every day of the 15</span><h2 class="t">Four parts in every class</h2><div class="flow">'+
  [['#DB2777','Phonics','A sound of the day, with a short story where a Vedyon fixes a Glitchling mistake.'],['#7C3AED','Reading','A passage that reads along word by word, or a full Vedyon story.'],['#0F766E','One rotating skill','Speaking, vocabulary, grammar or writing, in turn.'],['#EA580C','Extra practice','More work on the skills the placement test showed as weak.']].map(x=>'<div style="background:'+x[0]+'"><b>'+x[1]+'</b><span>'+x[2]+'</span></div>').join('')+'</div></div></section>'+
  '<section class="band" style="padding-top:0"><div class="in"><span class="kick">Four class groups</span><h2 class="t">One course, pitched to each age</h2><div class="g4 grps">'+
  Object.values(GRP).map(x=>'<div class="card gcard" style="--a:'+x.col+';background:'+x.soft+'">'+vImg(x.v,96)+'<span class="chip" style="color:'+x.col+'">'+x.name+'</span><h3>'+x.club+'</h3><p class="mut">'+x.about+'</p><ul class="gsum"><li>15 live classes, phonics and reading every day</li><li>Speaking, vocabulary, grammar and writing in turn</li><li>Vedyon stories, and a showcase on Day 15</li></ul><div class="gact"><button class="btn sm" data-pdf="'+x.id+'" style="background:'+x.col+'">'+I('doc')+'View course module</button><a class="lnk" href="'+PDFS[x.id].f+'" download>'+I('upload')+'Download PDF</a></div></div>').join('')+'</div><p class="mut" style="margin-top:10px;font-size:13px">Each course module is a day-by-day PDF of the 15 days, with the VEDYA contact details for parents.</p></div></section>'+
  '<section class="band" style="padding-top:0"><div class="in"><span class="kick">How joining works</span><h2 class="t">From sign-up to the next step</h2><div class="steps5">'+
  [['Register','Name, class, school board and a parent\u2019s WhatsApp number.'],['Placement test','12 or 15 quick questions with listening. You see a score for each skill.'],['Your group','Classes 1–3, 4–5, 6–8 or 9–10, at a Foundation or Advanced level.'],['15 live days','Phonics, reading and one rotating skill every day. Days 1 and 2 are free.'],['Report and next step','A score for each skill, and the module to take for any skill that needs more work.']].map((x,i)=>'<div><em>'+(i+1)+'</em><b>'+x[0]+'</b><span>'+x[1]+'</span></div>').join('')+'</div></div></section>'+
  '<section class="band" style="padding-top:0"><div class="in"><span class="kick">After the 15 days</span><h2 class="t">Focus on one skill with a specific module</h2><p class="lead">If the report shows a skill needs more work, your child can take that module as its own course, at their group\u2019s level.</p><div class="mods">'+
  MODS.map(m=>'<button class="mcard" data-mod="'+m.id+'" style="--a:'+m.col+'"><span class="mi">'+I(m.ic)+'</span><b>'+m.name+'</b><em>'+m.n+' sessions · '+m.age+'</em><span class="ma">'+m.aim+'</span>'+(m.sep?'<span class="chip o" style="margin-top:4px">Also a separate course</span>':'')+'<span class="see">See all '+m.n+' sessions</span></button>').join('')+'</div>'+
  '<div class="g3" style="margin-top:14px">'+X.PACKS.map(p=>'<div class="card" style="border-top:5px solid '+p[3]+'"><span class="kick">Combo pack</span><h3 style="font-size:20px">'+p[0]+'</h3><p class="mut" style="margin:4px 0 6px">'+p[1]+' sessions</p><p style="margin:0;font-size:14px">'+p[2]+'</p></div>').join('')+'</div></div></section>'+
  '<section class="band" style="padding-top:0"><div class="in"><div class="card realm"><div class="rimg">'+vImg('kavya',110)+vImg('akshu',80)+vImg('shabdrik',96)+vImg('vaakrik',130)+'</div><div><span class="kick">Kavya and the Language Realm Vedyons</span><h2 class="t" style="font-size:26px">Stories that read along, and Vedyons that fix mistakes</h2><p class="mut">Every class has a short Vedyon episode: a Glitchling makes a common mistake, Kavya calls a power, and Akshu, Shabdrik or Vaakrik fixes it. Stories highlight each word as it is read aloud, and the games are battles built on the Vedyons\u2019 powers.</p></div></div></div></section>'+
  '<section class="band" style="padding-top:0"><div class="in"><div class="card fee"><div><span class="kick">Fees</span><div class="ph">Ask us on WhatsApp</div><p class="mut" style="margin:4px 0 0">We share the fee for the 15-day course and for each module, with the next batch dates and timings.</p></div><a class="btn" href="'+WA+encodeURIComponent('Hi VEDYA! Please share the English Explorer fees and timings.')+'" target="_blank" rel="noopener">'+I('wa')+'Ask for fees</a></div></div></section>'+
  '<section class="band" style="padding-top:0"><div class="in"><span class="kick">Questions parents ask</span><h2 class="t">Good to know</h2>'+faq.map(f=>'<details class="fq"><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>').join('')+'</div></section>';
 el.querySelectorAll('[data-mod]').forEach(b=>b.onclick=()=>modSessions(b.dataset.mod));
 el.querySelectorAll('[data-pdf]').forEach(b=>b.onclick=()=>pdfView(b.dataset.pdf));
 el.querySelectorAll('[data-cg]').forEach(b=>b.onclick=()=>{CG=b.dataset.cg;const y=window.scrollY;draw();window.scrollTo(0,y);});};
 draw();}

/* ---------- sign-up and placement ---------- */
let SU={step:'form'};
const KMAP={sound:'ph',spell:'ph',grammar:'gr',vocab:'vo',reading:'rd'};
function placeGroup(cls,pc){let g=cls<=3?'g13':cls<=5?'g45':cls<=8?'g68':'g910',why='This group matches the class. The practice level is set from the score.';
 if(cls===3&&pc>=.85){g='g45';why='A strong score! The teacher may move this student up to Classes 4–5 and will confirm it.';}
 else if(cls>=4&&cls<=5&&pc<.4){g='g13';why='The test shows some gaps in letter sounds, so we suggest starting with Classes 1–3 to build the base. The teacher will confirm it.';}
 else if(cls===6&&pc<.4){g='g45';why='The test shows some gaps in sounds and grammar, so we suggest the Classes 4–5 group first. The teacher will confirm it.';}
 else if(cls===8&&pc>=.87){g='g910';why='A strong score! The teacher may move this student up to Classes 9–10 and will confirm it.';}
 else if(cls>=9&&pc<.5){g='g68';why='The test shows some gaps in sounds and grammar, so we suggest the Classes 6–8 group to build a strong base. The teacher will confirm it.';}
 return {g,why,level:pc>=.7?'Advanced':'Foundation'};}
let AM='reg';
const GLOGO='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
function authCard(el,o){
 el.innerHTML='<div class="pg"><div class="card" style="max-width:480px;margin:0 auto"><span class="kick">'+o.kick+'</span><h2 class="t">'+o.title+'</h2><p class="mut">'+o.sub+'</p>'+
  (o.staff?'':'<div class="row" style="margin:10px 0 4px"><button class="btn sm '+(AM==='reg'?'':'gh')+'" data-am="reg">Register</button><button class="btn sm '+(AM==='login'?'':'gh')+'" data-am="login">Log in</button></div>')+
  '<form id="af" novalidate>'+(AM==='reg'&&!o.staff?'<label for="aN">Student name</label><input id="aN" autocomplete="name">':'')+
  '<label for="aE">Email</label><input id="aE" type="email" autocomplete="email"><label for="aP">Password</label><input id="aP" type="password" autocomplete="'+(AM==='reg'&&!o.staff?'new-password':'current-password')+'">'+
  (AM==='login'||o.staff?'<div style="text-align:right"><button type="button" class="lnk" id="aF">Forgot password?</button></div>':'')+
  '<div id="aErr" role="alert" style="color:var(--no);font-weight:600;min-height:20px;margin-top:6px"></div><button class="btn" type="submit" id="aGo" style="width:100%">'+(AM==='reg'&&!o.staff?'Create my account':'Log in')+'</button></form>'+
  '<div class="or" style="text-align:center;margin:12px 0;color:var(--mut);font-size:13px">or</div><button class="btn gh" id="aG" style="width:100%;gap:10px">'+GLOGO+'Continue with Google</button>'+
  (o.foot||'')+'</div></div>';
 const er=t=>{$('aErr').textContent=t;};
 el.querySelectorAll('[data-am]').forEach(b=>b.onclick=()=>{AM=b.dataset.am;authCard(el,o);});
 const run=async fn=>{$('aGo').disabled=true;$('aG').disabled=true;try{await fn();}catch(e){if(window.VG&&VG.isBrowserProblem&&VG.isBrowserProblem(e))VG.show($('aErr'));else er(e.message);$('aGo').disabled=false;$('aG').disabled=false;}};
 $('af').onsubmit=e=>{e.preventDefault();er('');const em=$('aE').value.trim().toLowerCase(),pw=$('aP').value;
  if(!/^\S+@\S+\.\S+$/.test(em))return er('Enter a valid email address.');
  if(AM==='reg'&&!o.staff){const nm=$('aN').value.trim().replace(/\s+/g,' ');if(nm.length<2)return er('Enter the student name.');if(pw.length<6)return er('Use a password of at least 6 characters.');
   SU.name=nm;run(()=>EES.register({name:nm,email:em,pass:pw}));}
  else{if(!pw)return er('Enter your password.');run(()=>EES.login(em,pw));}};
 $('aG').onclick=()=>run(()=>EES.google());
 const f=$('aF');if(f)f.onclick=async()=>{const em=$('aE').value.trim();if(!/^\S+@\S+\.\S+$/.test(em))return er('Type your email above first, then tap Forgot password.');
  try{await EES.reset(em);er('');toast('Password reset link sent to '+em);}catch(e){er(e.message);}};}
function vSignup(el){
 if(!ST.auth){authCard(el,{kick:'Student login',title:AM==='reg'?'Register for English Explorer':'Log in to English Explorer',
   sub:AM==='reg'?'Create the student\u2019s English Explorer account. After this, a short placement test picks the right group.':'Use the email and password you registered with, or Google.',
   foot:'<p class="mut" style="font-size:13px;margin:12px 0 0;text-align:center">English Explorer has its own login and dashboard, separate from other VEDYA courses.</p><p class="mut" style="font-size:13px;margin:6px 0 0;text-align:center">Teacher? <a href="#teacher" data-go="teacher">Open the teacher area</a></p>'});return;}
 if(SU.step==='form'){const nm=SU.name||ST.auth.name||'';
  el.innerHTML='<div class="pg"><div class="card" style="max-width:560px;margin:0 auto"><span class="kick">Step 1 of 2</span><h2 class="t">About the student</h2><p class="mut">Signed in as '+esc(ST.auth.email)+'. After this, a short placement test helps us pick the right group.</p><form id="suf" novalidate>'+
  '<label for="fN">Student name</label><input id="fN" autocomplete="name" value="'+esc(nm)+'">'+
  '<div class="g2"><div><label for="fC">Class</label><select id="fC">'+[1,2,3,4,5,6,7,8,9,10].map(c=>'<option'+(c===6?' selected':'')+'>'+c+'</option>').join('')+'</select></div><div><label for="fB">School board</label><select id="fB"><option>CBSE</option><option>ICSE</option><option>State Board</option><option>IGCSE</option><option>IB</option><option>Other</option></select></div></div>'+
  '<label for="fP">Parent\u2019s WhatsApp number</label><input id="fP" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit number">'+
  '<p class="mut" style="font-size:13px">For Classes 1 to 5, a parent can read the questions aloud.</p><div id="fErr" style="color:var(--no);font-weight:600;min-height:20px"></div><button class="btn" type="submit" style="width:100%">Start the placement test</button></form>'+
  '<p style="text-align:center;margin:10px 0 0"><button class="lnk" id="fOut">Use another account</button></p></div></div>';
  $('fOut').onclick=async()=>{await EES.logout();ST.auth=null;SU={step:'form'};vSignup(el);};
  $('suf').onsubmit=e=>{e.preventDefault();const n=$('fN').value.trim().replace(/\s+/g,' ');if(n.length<2){$('fErr').textContent='Please enter the student\u2019s name.';return;}
   const pa=($('fP').value||'').replace(/\D/g,'');if(pa&&pa.length<10){$('fErr').textContent='Enter the full 10-digit WhatsApp number, or leave it empty.';return;}
   const cls=+$('fC').value,src=cls<=5?X.PLACE_JR:C.place;
   SU={step:'test',data:{name:n,cls,board:$('fB').value,parent:pa},i:0,ans:[],qs:src.map(q=>({q:q.q,s:q.s,k:q.k,right:q.o[0],o:shuffle(q.o)}))};vSignup(el);window.scrollTo(0,0);};return;}
 if(SU.step==='test'){const q=SU.qs[SU.i],n=SU.qs.length;
  el.innerHTML='<div class="pg"><div class="card qbox"><span class="kick">Step 2 of 2 · Placement test</span><div class="row" style="justify-content:space-between"><b>Question '+(SU.i+1)+' of '+n+'</b><span class="chip">'+SKN[KMAP[q.k]]+'</span></div><div class="prog"><i style="width:'+(SU.i/n*100)+'%"></i></div>'+
   (q.s?'<button class="say" id="qs">'+I('vol')+'Play the word</button>':'')+'<p class="qq">'+esc(q.q)+'</p><div class="opts">'+q.o.map((o,j)=>'<button class="opt" data-j="'+j+'"><em>'+'ABCD'[j]+'</em>'+esc(o)+'</button>').join('')+'</div></div></div>';
  if(q.s){$('qs').onclick=()=>TTS.say(q.s);setTimeout(()=>TTS.say(q.s),300);}
  el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{SU.ans.push({k:KMAP[q.k],ok:q.o[+b.dataset.j]===q.right});SU.i++;if(SU.i>=n)SU.step='result';vSignup(el);window.scrollTo(0,0);});return;}
 const ok=SU.ans.filter(a=>a.ok).length,n=SU.ans.length,r=placeGroup(SU.data.cls,ok/n),g=GRP[r.g];
 const by={};SU.ans.forEach(a=>{by[a.k]=by[a.k]||{ok:0,n:0};by[a.k].n++;if(a.ok)by[a.k].ok++;});
 const nu={v:1,uid:ST.auth.uid,email:ST.auth.email||'',name:SU.data.name,cls:String(SU.data.cls),board:SU.data.board,parent:SU.data.parent||'',group:r.g,level:r.level,place:{ok,n,by},prac:{},xp:0,games:0,heard:{},seen:{},reads:{},hw:{},streak:1,last:today(),marks:{},created:Date.now()};
 const sc=skillScores(nu,true),wk=X.SKILLS.map(x=>x[0]).filter(k=>sc[k]!=null&&sc[k]<60);
 el.innerHTML='<div class="pg"><div class="card" style="max-width:680px;margin:0 auto"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="flex:1"><span class="kick">Placement result</span><h2 class="t">Well done, '+esc(SU.data.name.split(' ')[0])+'!</h2></div>'+vImg(g.v,86)+'</div><div class="g3" style="margin:10px 0"><div class="stat"><b>'+ok+' / '+n+'</b><span>score</span></div><div class="stat" style="border-color:'+g.col+'"><b style="color:'+g.col+'">'+g.name+'</b><span>suggested group</span></div><div class="stat"><b>'+r.level+'</b><span>practice level</span></div></div><p>'+r.why+'</p>'+
  '<h3 style="font-size:20px;margin:12px 0 8px">Score for each skill</h3>'+skillBars(sc,'Teacher checks on Day 1')+
  '<p class="mut" style="font-size:13.5px;margin-top:10px">'+(wk.length?'Extra practice during the 15 days will focus on: '+wk.map(k=>SKN[k]).join(', ')+'.':'No weak skills found. The 15 days will stretch every skill.')+'</p>'+
  '<div class="row" style="margin-top:14px"><button class="btn" id="toDash">Open my 15-day course</button></div></div></div>';
 $('toDash').onclick=async()=>{$('toDash').disabled=true;ST.u=nu;save();await EES.flush();SU={step:'form'};route('dash');};}

/* ---------- dashboard (student: own group's 15 days only) ---------- */
function pracAvg(u){const v=Object.values(u.prac||{});if(!v.length)return null;return Math.round(v.reduce((a,x)=>a+x.ok/x.n,0)/v.length*100);}
function daysDone(u){let c=0;for(let i=1;i<=15;i++)if(u.seen&&u.seen['d'+i])c++;return c;}
function vDash(el){const u=me(),g=GG(),plan=X.D15[g.id];const dn=daysDone(u),next=Math.min(15,dn+1),d=plan[next-1],k=X.SK[d.k],stg=stage(u),names=['Akshu','Shabdrik','Vaakrik'],keys=['akshu','shabdrik','vaakrik'],wk=weakSkills(u),st=d.rd.story?X.ST.find(s=>s.id===d.rd.story):null;
 el.innerHTML='<div class="pg"><div class="welcome" style="background:linear-gradient(120deg,'+g.col+',#7C3AED)"><div><h2>Hello, '+esc(u.name.split(' ')[0])+'</h2><p>'+g.name+' · '+g.club+' · '+esc(u.level)+' level · '+(ST.enrolled?'Full course unlocked':'Free trial: Days 1 and 2')+'</p></div>'+vImg(keys[stg],96)+'</div>'+
  '<div class="g4" style="margin:14px 0"><div class="stat"><b>'+dn+'/15</b><span>days done</span></div><div class="stat"><b>'+u.xp+'</b><span>XP earned</span></div><div class="stat"><b>'+u.streak+'</b><span>day streak</span></div><div class="stat"><b>'+(pracAvg(u)==null?'–':pracAvg(u)+'%')+'</b><span>practice accuracy</span></div></div>'+
  (dn>=15?'<div class="card done15"><span class="kick">Course complete</span><h3 style="font-size:23px;margin:4px 0">You finished all 15 days</h3><p class="mut">Your report shows a score for each skill and the module to take next.</p><button class="btn sm" data-go="report">See my report and next step</button></div>':
  '<div class="card today"><span class="kick">Today · Day '+next+' of 15</span><h3 style="font-size:24px;margin:4px 0 10px">'+esc(d.ph.t)+'</h3><div class="tparts"><div><i class="tg" style="background:#DB2777">Phonics</i>'+esc(d.ph.t)+'</div><div><i class="tg" style="background:#7C3AED">Reading</i>'+(st?'Story: '+esc(st.t):esc(d.rd.f))+'</div><div><i class="tg" style="background:'+k[1]+'">'+k[0]+'</i>'+esc(d.sk.t)+'</div></div>'+
  (canOpen(next)?'<div class="row" style="margin-top:12px"><button class="btn sm" data-go="lessons" data-day="'+next+'">Open Day '+next+'</button><button class="btn gh sm" data-go="practice" data-day="'+next+'">Practise</button></div>':'<div class="row" style="margin-top:12px"><span class="chip o">'+I('lock')+'Day '+next+' unlocks after enrolment</span><a class="btn sm" href="'+waEnrol()+'" target="_blank" rel="noopener">Enrol to unlock</a></div>')+'</div>')+
  '<div class="g2" style="margin-top:14px"><div class="card"><span class="kick">Extra practice for you</span>'+(wk.length?'<p style="margin:6px 0">From your placement test and practice, these skills need more work:</p><div class="row">'+wk.map(k2=>'<span class="chip no">'+SKN[k2]+'</span>').join('')+'</div><p class="mut" style="font-size:13.5px;margin:8px 0 0">Each day\u2019s class adds extra practice on them.</p>':'<p class="mut">No weak skills right now. Keep going!</p>')+'</div>'+
  '<div class="card"><span class="kick">Your Vedyon</span><h3 style="font-size:23px;margin:4px 0">'+names[stg]+'</h3><div class="evo">'+keys.map((k2,i)=>'<div class="'+(i===stg?'on':i<stg?'dn':'')+'">'+vImg(k2,64)+'<span>'+names[i]+'</span></div>').join('<span class="arr">'+I('right')+'</span>')+'</div><p class="mut" style="font-size:13px;margin:6px 0 0">'+(stg<2?'Earn '+(stg===0?400:1000)+' XP to evolve into '+names[stg+1]+'.':'Final form reached. Keep collecting XP!')+'</p></div></div>'+
  '<h3 style="font-size:20px;margin:18px 0 8px">Your 15-day path</h3><div class="path15">'+plan.map(x=>{const lk=!canOpen(x.n),dd=u.seen&&u.seen['d'+x.n],kk=X.SK[x.k];return '<button data-go="lessons" data-day="'+x.n+'" class="'+(lk?'lk':dd?'dn':x.n===next?'nx':'')+'"><b>Day '+x.n+(lk?' · locked':dd?' · done':x.n===next?' · today':'')+'</b><span>'+esc(x.ph.t)+'</span><i class="tg" style="background:'+(lk?'#94A3B8':kk[1])+'">'+kk[0]+'</i></button>';}).join('')+'</div>'+
  '<div class="card nextc" style="margin-top:14px">'+I('target')+'<div><b>After Day 15</b><p class="mut" style="margin:2px 0 0">Your report will show a score for each skill and suggest a module for any skill that needs more work.</p></div></div></div>';
 el.querySelectorAll('[data-day]').forEach(b=>b.addEventListener('click',()=>{LD=+b.dataset.day;PD=+b.dataset.day;},true));}

/* ---------- phonics lab ---------- */
function vPhonics(el){const u=me(),heard=u.heard||{};const groups=[...new Set(SND.list.map(s=>s.g))];
 el.innerHTML='<div class="pg"><div class="row" style="flex-wrap:nowrap;align-items:center"><div style="flex:1"><span class="kick">Phonics Lab</span><h2 class="t">The 44 sounds of English</h2><p class="lead">Tap a card to see its picture and hear the word. A green dot means you have explored that sound. You have explored '+Object.keys(heard).length+' of 44.</p></div>'+vImg('akshu',80)+'</div>'+voiceRow()+
  groups.map(gr=>'<div class="sgrp"><h3>'+gr+' <span class="chip">'+SND.list.filter(s=>s.g===gr).length+'</span></h3><div class="sgrid">'+SND.list.map((s,i)=>s.g!==gr?'':'<button class="scard" data-snd="'+i+'" style="background:linear-gradient(180deg,'+SND.bg(s.k)+',#fff 70%)">'+(heard[s.id]?'<span class="dot" aria-label="explored"></span>':'')+'<b>'+esc(s.gr)+'</b><small>'+esc(s.ipa)+'</small>'+SND.art(s.k)+'<span class="k">'+esc(s.k)+'</span></button>').join('')+'</div></div>').join('')+'</div>';}

/* ---------- today's class: one day of the 15 ---------- */
let LD=1;
function lockCard(n){return '<div class="card lock"><div class="li">'+I('lock')+'</div><h3 style="font-size:24px">Day '+n+' unlocks after enrolment</h3><p class="mut">Days 1 and 2 are free. Enrol to open all 15 days, homework marks and the full report.</p><a class="btn" href="'+waEnrol()+'" target="_blank" rel="noopener">'+I('wa')+'Enrol to unlock</a></div>';}
function epCard(ep,vk){return '<div class="ep">'+vImg('kavya',58)+vImg(vk,70)+'<div><span class="kick">Today\u2019s Vedyon episode</span><p>'+esc(ep)+'</p></div></div>';}
function passageHTML(txt,id){let pos=0;return '<p class="stext" id="'+id+'">'+txt.split(/(\s+)/).map((t,i)=>{const st=pos;pos+=t.length;return /\s/.test(t)?t:'<span class="w" data-st="'+st+'" tabindex="0" role="button">'+esc(t)+'</span>';}).join('')+'</p>';}
function bindAlong(root,txt,playBtn,slowBtn,stopBtn){const spans=[...root.querySelectorAll('.w')];
 const mark=i=>{spans.forEach(x=>x.classList.remove('hl'));if(spans[i])spans[i].classList.add('hl');};
 root.addEventListener('click',e=>{const w=e.target.closest('.w');if(w){stopAll();TTS.say(w.textContent.replace(/[^A-Za-z\u2019'-]/g,''));}});
 root.addEventListener('keydown',e=>{const w=e.target.closest('.w');if(w&&(e.key==='Enter'||e.key===' ')){e.preventDefault();TTS.say(w.textContent.replace(/[^A-Za-z\u2019'-]/g,''));}});
 const along=slow=>{stopAll();if(!TTS.ok){toast('Sound is not available in this browser.');return;}
  let got=false;const u2=new SpeechSynthesisUtterance(txt);if(!TTS.voice)TTS.pick();if(TTS.voice)u2.voice=TTS.voice;u2.lang=TTS.voice?TTS.voice.lang:TTS.pref;u2.rate=slow?.6:TTS.rate;
  u2.onboundary=e=>{if(e.name&&e.name!=='word')return;got=true;const c=e.charIndex;let k=0;for(let j=0;j<spans.length;j++){if(+spans[j].dataset.st<=c)k=j;else break;}mark(k);};
  u2.onend=()=>{if(RD.timer){clearTimeout(RD.timer);RD.timer=null;}mark(-1);};
  speechSynthesis.speak(u2);
  const per=60000/(150*(u2.rate/.85));let k=0;
  const tick=()=>{if(got){RD.timer=null;return;}mark(k);const w=spans[k];k++;if(k>spans.length){mark(-1);RD.timer=null;return;}RD.timer=setTimeout(tick,per*Math.max(.6,Math.min(1.8,(w?w.textContent.length:4)/5)));};
  RD.timer=setTimeout(()=>{if(!got)tick();},900);};
 if(playBtn)playBtn.onclick=()=>along(false);if(slowBtn)slowBtn.onclick=()=>along(true);if(stopBtn)stopBtn.onclick=()=>{stopAll();mark(-1);};}
function dayHTML(gid,n,teacher,wk){const d=X.D15[gid][n-1],g=GRP[gid],k=X.SK[d.k],st=d.rd.story?X.ST.find(s=>s.id===d.rd.story):null;
 return '<span class="kick">Day '+n+' of 15 · '+g.name+' · '+g.club+'</span><h2 class="t">'+esc(d.ph.t)+'</h2>'+epCard(d.ph.ep,g.v)+
  '<div class="sec" style="--a:#DB2777"><h3>'+I('wave')+'1. Phonics: '+esc(d.ph.t)+'</h3><p>'+esc(d.ph.pr)+'</p><div class="row">'+d.ph.w.map(wchip).join('')+'</div></div>'+
  '<div class="sec" style="--a:#7C3AED"><h3>'+I('read')+'2. Reading</h3><p class="mut" style="margin:0 0 6px">'+esc(d.rd.f)+'</p>'+
  (st?'<div class="story" style="--a:'+g.col+';cursor:default">'+vImg(st.v,60)+'<span><em>Vedyon story · '+st.q.length+' questions</em><b>'+esc(st.t)+'</b></span></div>'+(teacher?'':'<button class="btn sm" data-go="reading" data-story="'+st.id+'" style="margin-top:8px">Open the story</button>')
   :(teacher?'<p class="stext">'+esc(d.rd.txt)+'</p>':'<div class="row" style="margin-bottom:8px"><button class="btn sm" id="pAlong">'+I('play')+'Read along</button><button class="btn gh sm" id="pSlow">Read slowly</button><button class="btn gh sm" id="pStop">'+I('stop')+'Stop</button></div>'+passageHTML(d.rd.txt,'ptext')))+'</div>'+
  '<div class="sec" style="--a:'+k[1]+'"><h3>'+I(k[2])+'3. '+(d.k==='X'?'':k[0]+': ')+esc(d.sk.t)+'</h3><p>'+esc(d.sk.r)+'</p>'+(d.sk.ex.length?'<ul>'+d.sk.ex.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':'')+'<p><b>In class:</b> '+esc(d.sk.do)+'</p></div>'+
  '<div class="sec" style="--a:#16A34A"><h3>'+I('pen')+'Homework</h3>'+hwList(gid,n)+(teacher?'':hwBtn(n))+'</div>'+
  (wk&&wk.length?'<div class="sec xtra" style="--a:#DC2626"><h3>'+I('target')+'Extra practice for you</h3><ul>'+wk.slice(0,2).map(s=>'<li><b>'+SKN[s]+':</b> '+X.EXTRA[s][0]+(X.EXTRA[s][1]?' <button class="lnk" data-go="'+X.EXTRA[s][1]+'">Open</button>':'')+'</li>').join('')+'</ul></div>':'')+
  (teacher?'<div class="tn"><b>Teacher only: tricks and notes</b><ul>'+(d.ph.tn||[]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>':'');}
function vLessons(el){const u=me(),g=GG();
 const draw=()=>{const ok=canOpen(LD);if(ok){u.seen=u.seen||{};if(!u.seen['d'+LD]){u.seen['d'+LD]=1;save();}}
  el.innerHTML='<div class="pg"><span class="kick">Your 15-day course · '+g.name+'</span><div class="days" role="group" aria-label="Choose a day" style="margin-top:8px">'+Array.from({length:15},(_,i)=>{const n=i+1;return '<button data-d="'+n+'" class="'+(n===LD?'on ':'')+(!canOpen(n)?'lk ':'')+(u.seen&&u.seen['d'+n]?'dn':'')+'" aria-label="Day '+n+'">'+n+'</button>';}).join('')+'</div>'+
   '<div style="margin-top:14px">'+(ok?'<div class="card">'+voiceRow()+dayHTML(g.id,LD,false,weakSkills(u))+'<div class="row" style="margin-top:12px"><button class="btn" data-go="practice" data-day="'+LD+'">Practise Day '+LD+'</button></div>'+'</div>':lockCard(LD))+'</div></div>';
  el.querySelectorAll('.days button').forEach(x=>x.onclick=()=>{LD=+x.dataset.d;PD=LD;draw();});
  const pt=$('ptext');if(pt)bindAlong(pt,X.D15[g.id][LD-1].rd.txt,$('pAlong'),$('pSlow'),$('pStop'));
  el.querySelectorAll('[data-story]').forEach(b=>b.addEventListener('click',()=>{RD.id=b.dataset.story;},true));
  bindHw(el,draw);bindVoice();};
 draw();}
function gramLesson(gid,n){const s=X.GR[gid][n-1],g=GRP[gid];
 return '<span class="kick">Grammar Made Easy (module after Day 15) · Session '+n+' of 10 · '+g.name+'</span><h2 class="t">'+esc(s.t)+'</h2>'+
  '<div class="sec" style="--a:#1D4ED8"><h3>'+I('pen')+'The rule</h3><p>'+esc(s.lr)+'</p><ul>'+s.ex.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div>'+
  '<div class="sec" style="--a:#EA580C"><h3>'+I('mic')+'Use it</h3><p>'+esc(s.task)+'</p></div>';}
/* ---------- reading corner ---------- */
const RD={id:null,timer:null,t0:0,rec:null,heard:''};
function words(t){return t.split(/\s+/).filter(Boolean);}
function vReading(el){const u=me(),g=GG();
 if(!RD.id){const mine=X.ST.filter(s=>s.g===g.id);
  const card=s=>{const r=(u.reads||{})[s.id],dayN=X.D15[g.id].find(d=>d.rd.story===s.id).n,lk=!canOpen(dayN);return '<button class="story" data-st="'+s.id+'" style="--a:'+g.col+'"'+(lk?' disabled':'')+'>'+vImg(s.v,72)+'<span><em>Day '+dayN+' story · '+words(s.txt).length+' words</em><b>'+esc(s.t)+'</b>'+(lk?'<small class="chip o">Unlocks after enrolment</small>':r?'<small class="chip ok">'+(r.q!=null?r.q+'/'+r.of+' correct':'')+(r.wpm?(r.q!=null?' · ':'')+r.wpm+' words a minute':'')+'</small>':'<small>'+s.q.length+' questions</small>')+'</span></button>';};
  el.innerHTML='<div class="pg"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><span class="kick">Reading Corner · '+g.name+'</span><h2 class="t">Read with the Vedyons</h2><p class="lead">Read along to hear each word highlighted, tap any word to hear it, then read it yourself and answer the questions. Every day of your course also has its own short passage in Today\u2019s class.</p></div>'+vImg('kavya',70)+'</div>'+
   '<div class="g2">'+mine.map(card).join('')+'</div></div>';
  el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{RD.id=b.dataset.st;vReading(el);bindVoice();});return;}
 const s=X.ST.find(x=>x.id===RD.id),gg=GRP[s.g];
 el.innerHTML='<div class="pg"><button class="btn gh sm" id="rBack">'+I('left')+'All stories</button><div class="card" style="margin-top:12px"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div style="flex:1"><span class="kick" style="color:'+gg.col+'">'+gg.name+' · Vedyon story</span><h2 class="t">'+esc(s.t)+'</h2></div>'+vImg(s.v,90)+'</div>'+voiceRow()+
  '<div class="row" style="margin:12px 0"><button class="btn sm" id="rAlong">'+I('play')+'Read along</button><button class="btn gh sm" id="rSlow">Read slowly</button><button class="btn gh sm" id="rStop">'+I('stop')+'Stop</button></div>'+
  passageHTML(s.txt,'stext')+
  '<div class="rself"><h3>'+I('timer')+'Read it yourself</h3><p class="mut">Press Start, read the whole story aloud, then press Done. You will get your reading speed in words a minute. Where the browser lets us use the microphone, we also list words that were skipped.</p><div class="row"><button class="btn sm" id="rStart">'+I('mic')+'Start reading</button><button class="btn dk sm" id="rDone" disabled>Done</button><span id="rClock" class="chip">0:00</span></div><div id="rRes" aria-live="polite"></div></div>'+
  '<div id="rq"></div></div></div>';
 bindAlong($('stext'),s.txt,$('rAlong'),$('rSlow'),$('rStop'));
 $('rBack').onclick=()=>{stopAll();RD.id=null;vReading(el);bindVoice();};
 let clock=null;
 $('rStart').onclick=()=>{stopAll();RD.t0=Date.now();RD.heard='';$('rStart').disabled=true;$('rDone').disabled=false;$('rRes').innerHTML='';
  clock=setInterval(()=>{const t=Math.floor((Date.now()-RD.t0)/1000);const c=$('rClock');if(!c){clearInterval(clock);return;}c.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');},500);
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;RD.rec=null;
  if(SR){try{const r=new SR();r.lang='en-IN';r.continuous=true;r.interimResults=false;r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)RD.heard+=' '+e.results[i][0].transcript;};r.onerror=()=>{RD.rec=null;};r.start();RD.rec=r;}catch(e){RD.rec=null;}}};
 $('rDone').onclick=()=>{clearInterval(clock);const secs=Math.max(1,(Date.now()-RD.t0)/1000),n=words(s.txt).length,wpm=Math.round(n/(secs/60));$('rStart').disabled=false;$('rDone').disabled=true;
  let skip='';if(RD.rec){try{RD.rec.stop();}catch(e){}const norm=w=>w.toLowerCase().replace(/[^a-z']/g,'');const said=new Set(words(RD.heard).map(norm));const miss=[...new Set(words(s.txt).map(norm))].filter(w=>w.length>3&&!said.has(w));skip=RD.heard.trim()?'<p>Words to practise: '+(miss.length?miss.slice(0,10).map(w=>'<button class="wchip" data-say="'+esc(w)+'">'+esc(w)+'</button>').join(' '):'none, well done!')+'</p>':'';}
  else skip='<p class="mut" style="font-size:13px">The skipped-word check needs the microphone. Allow it in your browser, or use Chrome. The timer works everywhere.</p>';
  u.reads=u.reads||{};u.reads[s.id]=Object.assign(u.reads[s.id]||{},{wpm});save();
  $('rRes').innerHTML='<div class="stat" style="margin-top:10px"><b>'+wpm+'</b><span>words a minute for '+n+' words in '+Math.round(secs)+' seconds</span></div>'+skip;};
 /* questions */
 const qs=s.q.map(q=>({q:q[0],right:q[1][0],o:shuffle(q[1])}));let qi=0,ok=0;
 const drawQ=()=>{const box=$('rq');if(!box)return;if(qi>=qs.length){u.reads=u.reads||{};u.reads[s.id]=Object.assign(u.reads[s.id]||{},{q:ok,of:qs.length});u.xp+=ok*3;save();box.innerHTML='<div class="rdone">'+vImg(s.v,70)+'<div><h3>'+ok+' of '+qs.length+' correct</h3><p class="mut">You earned '+ok*3+' XP.</p><button class="btn sm" id="rAgain">Try the questions again</button></div></div>';$('rAgain').onclick=()=>{qi=0;ok=0;drawQ();};return;}
  const q=qs[qi];box.innerHTML='<h3 style="font-size:20px;margin:18px 0 6px">Question '+(qi+1)+' of '+qs.length+'</h3><p class="qq" style="font-size:19px">'+esc(q.q)+'</p><div class="opts">'+q.o.map((o,j)=>'<button class="opt" data-j="'+j+'"><em>'+'ABCD'[j]+'</em>'+esc(o)+'</button>').join('')+'</div><div class="fb" id="rfb"></div><div id="rnx"></div>';
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(box.querySelector('.opt.ok'))return;const good=q.o[+b.dataset.j]===q.right;if(good)ok++;box.querySelectorAll('.opt').forEach(x=>{if(q.o[+x.dataset.j]===q.right)x.classList.add('ok');});if(!good)b.classList.add('no');$('rfb').className='fb '+(good?'ok':'no');$('rfb').textContent=good?'Correct!':'The answer is: '+q.right;$('rnx').innerHTML='<button class="btn sm" id="rN" style="margin-top:8px">'+(qi+1<qs.length?'Next question':'See my score')+'</button>';$('rN').onclick=()=>{qi++;drawQ();};});};
 drawQ();}

/* ---------- practice ---------- */
let PD=1,PP='a',QZ=null;
function vPractice(el){const u=me(),g=GG();
 const draw=()=>{const key=g.id+'-'+PD+'-'+PP,set=BANK[key]||daySet(g.id,PD,PP),done=u.prac&&u.prac[key];
  let body;
  if(!canOpen(PD))body=lockCard(PD);
  else if(QZ&&QZ.key===key)body=quizHTML();
  else body='<div class="card qbox"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><span class="kick">Day '+PD+' · Part '+PP.toUpperCase()+' · '+set.length+' questions</span><h2 class="t">'+esc(X.D15[g.id][PD-1].ph.t)+'</h2></div>'+vImg(g.v,70)+'</div><p class="mut">'+(PP==='a'?'Part A: easier questions to check today\u2019s basics.':'Part B: harder questions to stretch you.')+' Questions with a speaker button play a word: listen, then choose.</p>'+(done?'<p><span class="chip ok">Best score: '+done.ok+' / '+done.n+'</span></p>':'')+'<button class="btn" id="qStart">Start Part '+PP.toUpperCase()+'</button></div>';
  el.innerHTML='<div class="pg"><span class="kick">Practice after class · '+g.name+' · Part A easier, Part B harder</span><div class="days" role="group" aria-label="Choose a day" style="margin-top:8px">'+Array.from({length:15},(_,i)=>{const n=i+1;return '<button data-d="'+n+'" class="'+(n===PD?'on ':'')+(!canOpen(n)?'lk ':'')+(u.prac&&u.prac[g.id+'-'+n+'-a']?'dn':'')+'" aria-label="Day '+n+'">'+n+'</button>';}).join('')+'</div><div class="row" style="margin:12px 0"><button class="btn sm '+(PP==='a'?'':'gh')+'" data-p="a">Part A · easier</button><button class="btn sm '+(PP==='b'?'':'gh')+'" data-p="b">Part B · harder</button></div>'+body+'</div>';
  el.querySelectorAll('.days button').forEach(x=>x.onclick=()=>{PD=+x.dataset.d;QZ=null;draw();});
  el.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>{PP=x.dataset.p;QZ=null;draw();});
  if($('qStart'))$('qStart').onclick=()=>{QZ={key,i:0,ok:0,sk:{},qs:shuffle(set).map(q=>({q:q[0],right:q[1][0],o:shuffle(q[1]),s:q[2],t:tagQ(q[0],!!q[2])}))};draw();};
  if(QZ&&QZ.key===key)bindQuiz(el,draw);};
 draw();}
function quizHTML(){const n=QZ.qs.length;if(QZ.i>=n)return '';const q=QZ.qs[QZ.i];
 return '<div class="card qbox"><div class="row" style="justify-content:space-between"><b>Question '+(QZ.i+1)+' of '+n+'</b><span class="chip ok">'+QZ.ok+' correct</span></div><div class="prog"><i style="width:'+(QZ.i/n*100)+'%"></i></div>'+
  (q.s?'<button class="say" id="qs">'+I('vol')+'Play the word</button>':'')+'<p class="qq">'+esc(q.q)+'</p><div class="opts">'+q.o.map((o,j)=>'<button class="opt" data-j="'+j+'"><em>'+'ABCD'[j]+'</em>'+esc(o)+'</button>').join('')+'</div><div class="fb" id="fb" aria-live="polite"></div><div id="nxw"></div></div>';}
function bindQuiz(el,draw){const u=me();
 if(QZ.i>=QZ.qs.length){const n=QZ.qs.length,prev=u.prac[QZ.key];if(!prev||QZ.ok>prev.ok)u.prac[QZ.key]={ok:QZ.ok,n,sk:QZ.sk};u.xp+=QZ.ok;save();
  el.querySelector('.pg').insertAdjacentHTML('beforeend','<div class="card qbox" style="text-align:center"><span class="kick">Part complete</span><h2 class="t">'+QZ.ok+' / '+n+'</h2><p class="mut">'+(QZ.ok/n>=.8?'Excellent work!':QZ.ok/n>=.6?'Good effort. Try Part B or replay the sounds in the Phonics Lab.':'Keep going. Revise the class notes and try again.')+' You earned '+QZ.ok+' XP.</p><div class="row" style="justify-content:center"><button class="btn" id="qAgain">Try again</button><button class="btn gh" data-go="report">See my report</button></div></div>');
  $('qAgain').onclick=()=>{QZ=null;draw();};return;}
 const q=QZ.qs[QZ.i];if(q.s){$('qs').onclick=()=>TTS.say(q.s);setTimeout(()=>TTS.say(q.s),300);}
 el.querySelectorAll('.opt').forEach(bt=>bt.onclick=()=>{if(el.querySelector('.opt.ok'))return;const pick=q.o[+bt.dataset.j],good=pick===q.right;
  el.querySelectorAll('.opt').forEach(x=>{if(q.o[+x.dataset.j]===q.right)x.classList.add('ok');});if(!good)bt.classList.add('no');else QZ.ok++;const tg=QZ.sk[q.t]=QZ.sk[q.t]||[0,0];tg[1]++;if(good)tg[0]++;
  $('fb').className='fb '+(good?'ok':'no');$('fb').textContent=good?'Correct!':'The answer is: '+q.right;
  $('nxw').innerHTML='<button class="btn" id="qNext" style="margin-top:10px">'+(QZ.i+1<QZ.qs.length?'Next question':'See my score')+'</button>';$('qNext').focus();$('qNext').onclick=()=>{QZ.i++;draw();};});}
/* ---------- arena ---------- */
const GLITCH='<svg class="glitch" viewBox="0 0 120 120" aria-hidden="true"><path fill="#64748B" stroke="#0B1B4D" stroke-width="3" stroke-linejoin="round" d="M30 40l8-14 10 8 12-12 12 12 10-8 8 14 10 6-6 12 6 12-10 6 2 16-14-2-8 12-10-10-10 10-8-12-14 2 2-16-10-6 6-12-6-12z"/><rect x="40" y="52" width="14" height="14" fill="#fff" stroke="#0B1B4D" stroke-width="3"/><rect x="66" y="52" width="14" height="14" fill="#fff" stroke="#0B1B4D" stroke-width="3"/><rect x="46" y="58" width="6" height="6" fill="#DC2626"/><rect x="72" y="58" width="6" height="6" fill="#DC2626"/><path d="M46 82h6v-4h6v4h6v-4h6v4h4" fill="none" stroke="#0B1B4D" stroke-width="3"/><rect x="22" y="30" width="6" height="6" fill="#A78BFA"/><rect x="92" y="88" width="6" height="6" fill="#A78BFA"/></svg>';
const SOUNDG=[['detective','Sound Detective','Hear a word and pick it from close look-alikes.','#1D4ED8'],['spell','Spell Bee','Hear a word in a sentence and type its spelling.','#7C3AED'],['silent','Silent Letter Hunt','Tap the letter you write but never say.','#DB2777'],['stress','Stress Hit','Tap the syllable that is said loudest.','#EA580C']];
let GA=null,GL=null,GS=null;
function vArena(el){const u=me();GL=GG().jr?'jr':'sr';
 const vg=X.GAMELIST;
 el.innerHTML='<div class="pg"><div class="xpb">'+I('star')+'<span>Your XP</span><b id="xpN">'+u.xp+'</b><span style="margin-left:auto;font-size:13px;opacity:.8">Free for every student</span></div>'+
  '<div class="row" style="margin:14px 0"><span class="chip">Word lists for '+GG().name+'</span>'+voiceRow()+'</div>'+
  '<h3 style="font-size:20px;margin:6px 0 10px">Vedyon power games</h3><div class="vgrid">'+vg.map(g=>'<button class="vtile'+(GA===g.id?' on':'')+'" data-g="'+g.id+'">'+vImg(g.v,56)+'<span><em>'+g.vn+'</em><b>'+g.pw+'</b><small>'+g.d+'</small></span></button>').join('')+'</div>'+
  '<h3 style="font-size:20px;margin:18px 0 10px">Sound games</h3><div class="gtiles4">'+SOUNDG.map(g=>'<button class="gtile'+(GA===g[0]?' on':'')+'" data-g="'+g[0]+'" style="background:'+g[3]+'"><b>'+g[1]+'</b><span>'+g[2]+'</span></button>').join('')+'</div>'+
  '<div class="card gbox" id="gb">'+(GA?'':'<p class="mut" style="margin:0">Pick a game. Each game is a 10-round battle against a Glitchling, with 5 XP for every correct answer.</p>')+'</div></div>';
 el.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>{GL=x.dataset.l;vArena(el);bindVoice();});
 el.querySelectorAll('[data-g]').forEach(x=>x.onclick=()=>{GA=x.dataset.g;vArena(el);bindVoice();$('gb').scrollIntoView({block:'nearest'});});
 if(GA)startGame();}
function startGame(){const G=C.games,b=GL==='jr'?'c68':'c910';let items;
 const pick=a=>shuffle(a).slice(0,10);
 if(GA==='detective')items=pick(G.detective[b]);
 else if(GA==='spell')items=pick(G.spell[b]);
 else if(GA==='silent')items=pick(G.silent[b]);
 else if(GA==='stress')items=pick(G.stress);
 else if(GA==='flurry')items=pick(G.build[b]);
 else items=pick(X.VG[GA][GL]);
 GS={items,i:0,ok:0};round();}
function award(good){if(good){GS.ok++;const u=me();u.xp+=5;save();const x=$('xpN');if(x)x.textContent=u.xp;}}
function gHead(t){const g=X.GAMELIST.find(x=>x.id===GA),n=GS.items.length,hp=Math.round((1-GS.ok/n)*100);
 return '<div class="battle">'+(g?vImg(g.v,64):'')+'<div class="bmid"><b>'+t+'</b>'+(g?'<span class="call">Kavya: \u201c'+g.vn.split(' ')[0]+', use '+g.pw+'!\u201d</span>':'')+'<div class="hp" title="Glitchling strength"><i style="width:'+hp+'%"></i></div><small>Round '+(GS.i+1)+' of '+n+' · '+GS.ok+' hits</small></div>'+GLITCH+'</div>';}
function nextBtn(){return '<button class="btn" id="gN" style="margin-top:12px">'+(GS.i+1<GS.items.length?'Next round':'Finish')+'</button>';}
function bindNext(){$('gN').onclick=()=>{GS.i++;round();};$('gN').focus();}
function mcq(box,title,prompt,opts,right,say,big){
 box.innerHTML=gHead(title)+(say?'<div style="text-align:center;margin:10px 0"><button class="say" id="gp">'+I('vol')+'Hear it</button></div>':'')+'<p class="qq" style="text-align:center">'+prompt+'</p><div class="opts"'+(big?' style="grid-template-columns:repeat(2,minmax(0,1fr))"':'')+'>'+opts.map((o,j)=>'<button class="opt" data-j="'+j+'"'+(big?' style="justify-content:center;font-size:20px"':'')+'>'+esc(o)+'</button>').join('')+'</div><div class="fb" id="gf" aria-live="polite"></div><div id="gw"></div>';
 if(say){$('gp').onclick=()=>TTS.say(say);setTimeout(()=>TTS.say(say),300);}
 box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(box.querySelector('.opt.ok'))return;const good=opts[+b.dataset.j]===right;award(good);box.querySelectorAll('.opt').forEach(x=>{if(opts[+x.dataset.j]===right)x.classList.add('ok');});if(!good)b.classList.add('no');$('gf').className='fb '+(good?'ok':'no');$('gf').textContent=good?'Direct hit! The Glitchling is weaker.':'The answer is: '+right;const hp=box.querySelector('.hp i');if(hp)hp.style.width=Math.round((1-GS.ok/GS.items.length)*100)+'%';$('gw').innerHTML=nextBtn();bindNext();});}
function builder(box,title,clue,parts,join,sayAt){const target=parts.join(join),pool=shuffle(parts.map((p,i)=>({p,i})));let got=[];
 const paint=()=>{box.innerHTML=gHead(title)+'<p class="qq" style="text-align:center">'+clue+'</p><div class="slot">'+(got.map(g=>esc(g.p)).join(join?' ':'<span class="mut">·</span>')||'<span class="mut" style="font-family:Inter;font-size:14px;font-weight:500">Tap the pieces in order</span>')+'</div><div class="tiles2">'+pool.map((x,k)=>'<button class="tl'+(join?' wd':'')+(got.includes(x)?' used':'')+'" data-k="'+k+'"'+(got.includes(x)?' disabled':'')+'>'+esc(x.p)+'</button>').join('')+'</div><div class="row" style="justify-content:center"><button class="btn gh sm" id="gu">Undo</button></div><div class="fb" id="gf" aria-live="polite"></div><div id="gw"></div>';
  box.querySelectorAll('.tl').forEach(b=>b.onclick=()=>{got.push(pool[+b.dataset.k]);if(got.length===parts.length){const made=got.map(g=>g.p).join(join),good=made===target;award(good);paint();$('gf').className='fb '+(good?'ok':'no');$('gf').textContent=good?'Built it: \u201c'+target+'\u201d':'The answer is: \u201c'+target+'\u201d';box.querySelectorAll('.tl').forEach(x=>x.disabled=true);$('gu').disabled=true;TTS.say(target);$('gw').innerHTML=nextBtn();bindNext();}else paint();});
  $('gu').onclick=()=>{if(got.length<parts.length){got.pop();paint();}};};paint();}
function round(){const box=$('gb');if(!box)return;
 if(GS.i>=GS.items.length){const u=me();u.games=(u.games||0)+1;save();const g=X.GAMELIST.find(x=>x.id===GA);box.innerHTML='<div class="won">'+(g?vImg(g.v,90):'')+'<div><span class="kick">'+(GS.ok>=6?'Glitchling defeated!':'The Glitchling escaped this time')+'</span><h2 class="t">'+GS.ok+' / '+GS.items.length+'</h2><p class="mut">You earned '+GS.ok*5+' XP.</p><button class="btn" id="gR">Play again</button></div></div>';$('gR').onclick=startGame;return;}
 const it=GS.items[GS.i];
 if(GA==='detective'){const right=it[0];mcq(box,'Sound Detective','Which word did you hear?',shuffle(it),right,right,true);}
 else if(GA==='rhyme'){mcq(box,'Rhyme Ring','Which word rhymes with \u201c'+esc(it[0])+'\u201d?',shuffle(it[1]),it[1][0],it[0],true);}
 else if(GA==='stop'){if(GL==='jr')mcq(box,'Full Stop Shield','Which mark ends this sentence?<br><span class="sent">'+esc(it[0])+'<span class="blank">?</span></span>',shuffle(it[1]),it[1][0],null,true);else mcq(box,'Full Stop Shield','Which sentence is punctuated correctly?',shuffle(it[1]),it[1][0]);}
 else if(GA==='echo')mcq(box,'Echo Shout','Which sentence is correct?',shuffle(it[1]),it[1][0]);
 else if(GA==='stitch')mcq(box,'Sentence Stitch','Choose the joining word:<br><span class="sent">'+esc(it[0])+'</span>',shuffle(it[1]),it[1][0],null,true);
 else if(GA==='syn')mcq(box,'Synonym Swap','Which word means the same as \u201c'+esc(it[0])+'\u201d?',shuffle(it[1]),it[1][0],it[0],true);
 else if(GA==='ant')mcq(box,'Antonym Reverse','Which word is the opposite of \u201c'+esc(it[0])+'\u201d?',shuffle(it[1]),it[1][0],it[0],true);
 else if(GA==='mirage'){if(GL==='jr')mcq(box,'Metaphor Mirage','Complete the simile:<br><span class="sent">'+esc(it[0])+'</span>',shuffle(it[1]),it[1][0],null,true);else mcq(box,'Metaphor Mirage','Name the figure of speech:<br><span class="sent">'+esc(it[0])+'</span>',shuffle(it[1]),it[1][0],it[0],true);}
 else if(GA==='lens'){const ws=it[0].split(' '),si=it[1];
  box.innerHTML=gHead('Word Lens')+'<p class="qq" style="text-align:center">Tap the '+esc(it[2])+'</p><div class="tiles2">'+ws.map((w,k)=>'<button class="tl wd" data-k="'+k+'">'+esc(w)+'</button>').join('')+'</div><div class="fb" id="gf" aria-live="polite"></div><div id="gw"></div>';
  box.querySelectorAll('.tl').forEach(b=>b.onclick=()=>{if($('gw').innerHTML)return;const good=+b.dataset.k===si;award(good);box.querySelectorAll('.tl')[si].classList.add('ok');if(!good)b.classList.add('no');$('gf').className='fb '+(good?'ok':'no');$('gf').textContent=good?'Word Lens found it!':'The '+it[2]+' is \u201c'+ws[si].replace(/[.!?,]/g,'')+'\u201d.';$('gw').innerHTML=nextBtn();bindNext();});}
 else if(GA==='grand')builder(box,'Grand Sentence','Arrange the words into one complete sentence.',it,' ');
 else if(GA==='flurry')builder(box,'Alphabet Flurry','Clue: '+esc(it[1]),it[0],'');
 else if(GA==='spell'){const w=it[0],sen=it[1];
  box.innerHTML=gHead('Spell Bee')+'<div class="row" style="justify-content:center;margin:14px 0"><button class="say" id="gp">'+I('vol')+'Hear the word</button><button class="btn gh sm" id="gs">Hear it in a sentence</button></div><form id="gfm"><label for="gi">Type the spelling</label><input id="gi" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn" type="submit" style="margin-top:10px">Check</button></form><div class="fb" id="gf" aria-live="polite"></div><div id="gw"></div>';
  $('gp').onclick=()=>TTS.say(w);$('gs').onclick=()=>TTS.say(w+'. '+sen+' '+w+'.');setTimeout(()=>TTS.say(w+'. '+sen+' '+w+'.'),300);$('gi').focus();
  $('gfm').onsubmit=e=>{e.preventDefault();if($('gw').innerHTML)return;const v=$('gi').value.trim();if(!v)return;const good=v.toLowerCase()===w.toLowerCase();award(good);$('gf').className='fb '+(good?'ok':'no');$('gf').textContent=good?'Perfect spelling!':'The spelling is: '+w;$('gi').disabled=true;$('gw').innerHTML=nextBtn();bindNext();};}
 else if(GA==='silent'){const w=it[0],si=it[1];
  box.innerHTML=gHead('Silent Letter Hunt')+'<p class="qq" style="text-align:center">Tap the silent consonant</p><div style="text-align:center"><button class="say" id="gp">'+I('vol')+'Hear the word</button></div><div class="tiles2">'+w.split('').map((c,k)=>'<button class="tl" data-k="'+k+'">'+esc(c)+'</button>').join('')+'</div><div class="fb" id="gf" aria-live="polite"></div><div id="gw"></div>';
  $('gp').onclick=()=>TTS.say(w);setTimeout(()=>TTS.say(w),300);
  box.querySelectorAll('.tl').forEach(b=>b.onclick=()=>{if($('gw').innerHTML)return;const good=+b.dataset.k===si;award(good);box.querySelectorAll('.tl')[si].classList.add('ok');if(!good)b.classList.add('no');$('gf').className='fb '+(good?'ok':'no');$('gf').textContent=good?'Found it! The '+w[si]+' in \u201c'+w+'\u201d is silent.':'The silent letter is '+w[si]+'.';$('gw').innerHTML=nextBtn();bindNext();});}
 else if(GA==='stress'){const syl=it[0],si=it[1],label=it[2]||syl.join(''),say=it[2]?(si===0?'a '+syl.join(''):'to '+syl.join('')):syl.join('');
  box.innerHTML=gHead('Stress Hit')+'<p class="qq" style="text-align:center">Which syllable is stressed in \u201c'+esc(label)+'\u201d?</p><div style="text-align:center"><button class="say" id="gp">'+I('vol')+'Hear it</button></div><div class="tiles2">'+syl.map((c,k)=>'<button class="tl" data-k="'+k+'">'+esc(c)+'</button>').join('')+'</div><div class="fb" id="gf" aria-live="polite"></div><div id="gw"></div>';
  $('gp').onclick=()=>TTS.say(say);
  box.querySelectorAll('.tl').forEach(b=>b.onclick=()=>{if($('gw').innerHTML)return;const good=+b.dataset.k===si;award(good);box.querySelectorAll('.tl')[si].classList.add('ok');if(!good)b.classList.add('no');$('gf').className='fb '+(good?'ok':'no');$('gf').textContent=(good?'Right! ':'')+syl.map((x,k)=>k===si?x.toUpperCase():x).join('-');TTS.say(say);$('gw').innerHTML=nextBtn();bindNext();});}}

/* ---------- report and next step ---------- */
function vReport(el){const u=me(),g=GG();const sc=skillScores(u),wk=weakSkills(u),dn=daysDone(u),reads=Object.values(u.reads||{}),wpm=reads.map(r=>r.wpm||0).filter(Boolean),best=wpm.length?Math.max(...wpm):null;
 let recs=wk.slice(0,2);let stretch=false;
 if(!recs.length){const have=X.SKILLS.map(x=>x[0]).filter(k=>sc[k]!=null).sort((a,b)=>sc[a]-sc[b]);if(have.length){recs=[have[0]];stretch=true;}}
 const modFor=k=>MODS.find(m=>m.id===X.SKILLS.find(x=>x[0]===k)[2]);
 const share='VEDYA English Explorer report: '+u.name+' ('+g.name+'), '+dn+' of 15 days done. '+X.SKILLS.map(([k,n])=>n+' '+(sc[k]==null?'not yet':sc[k]+'%')).join(', ')+'.'+(recs.length?' Suggested next step: '+recs.map(k=>modFor(k).name).join(' and ')+'.':'');
 el.innerHTML='<div class="pg"><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><span class="kick">'+(dn>=15?'End-of-course report':'Progress report · Day '+dn+' of 15')+'</span><h2 class="t">'+esc(u.name)+' · '+g.name+'</h2><p class="mut">Class '+esc(u.cls)+' · '+esc(u.board)+' · '+esc(u.level)+' level · '+(ST.enrolled?'Enrolled':'Free trial')+'</p></div>'+vImg(['akshu','shabdrik','vaakrik'][stage(u)],80)+'</div>'+
  '<div class="g4" style="margin:12px 0"><div class="stat"><b>'+dn+'/15</b><span>days done</span></div><div class="stat"><b>'+u.place.ok+'/'+u.place.n+'</b><span>placement test</span></div><div class="stat"><b>'+(best?best:'–')+'</b><span>best words a minute</span></div><div class="stat"><b>'+u.xp+'</b><span>XP · '+(u.games||0)+' games</span></div></div>'+
  '<div class="g2"><div class="card"><h3 style="font-size:20px;margin-bottom:4px">Score for each skill</h3><p class="mut" style="font-size:13px;margin:0 0 10px">From the placement test, practice, stories and the teacher\u2019s marks. Below 60% is marked as needing work.</p>'+skillBars(sc,'Teacher mark not added yet')+'</div>'+
  '<div class="card nexts"><h3 style="font-size:20px;margin-bottom:4px">'+(dn>=15?'Your next step':'Next step after Day 15')+'</h3><p class="mut" style="font-size:13px;margin:0 0 10px">'+(recs.length?(stretch?'No skill is below 60%. To go further, this module builds the lowest one:':'These skills need more work, so we suggest these modules:'):'Scores will appear as you practise.')+'</p>'+
  recs.map(k=>{const m=modFor(k);return '<div class="rec" style="--a:'+m.col+'"><span class="mi">'+I(m.ic)+'</span><div><em>'+SKN[k]+(sc[k]!=null?' · '+sc[k]+'%':'')+'</em><b>'+m.name+'</b><small>'+m.n+' sessions · at your level: '+esc(m.lv[g.id])+'</small><a class="btn sm" href="'+WA+encodeURIComponent('Hi VEDYA! '+u.name+' finished English Explorer. I want to know about the '+m.name+' module.')+'" target="_blank" rel="noopener">'+I('wa')+'Ask about this module</a></div></div>';}).join('')+
  (recs.includes('sp')?'<p class="sepn">'+I('mic')+'For more confidence on stage, there is also the separate Public Speaking course with its own teacher.</p>':'')+'</div></div>'+
  '<div class="card" style="margin-top:14px"><h3 style="font-size:20px">Share with your family</h3><p class="mut">Send this report summary on WhatsApp.</p><a class="btn" href="https://wa.me/?text='+encodeURIComponent(share)+'" target="_blank" rel="noopener">'+I('wa')+'Share with parent on WhatsApp</a></div></div>';}

/* ---------- teacher ---------- */
let TT='students',TG='g68',TM='day',TD=1,TL=null;
async function tLoad(el){TL={loading:true};vTeacher(el);
 try{const [list,enrol,marks]=await Promise.all([EES.listStudents(),EES.enrolList(),EES.allMarks()]);TL={list,enrol,marks};}
 catch(e){TL={err:'Could not load students: '+(e&&e.message||'please refresh.')};}
 if(view==='teacher')vTeacher(el);}
function tRow(s){const m=TL.marks[s.uid]||{},grp=m.group||s.group,lvl=m.level||s.level,on=!!TL.enrol[s.uid];
 const u=Object.assign({},s,{group:grp,marks:{speak:m.speak,write:m.write}});const pl=s.place||{};const wk=weakSkills(u);
 return '<tr><td><b>'+esc(s.name)+'</b><br><span class="mut" style="font-size:12px">'+esc(s.email||'')+(s.parent?' · '+esc(s.parent):'')+'</span></td><td>'+esc(s.cls)+'</td><td>'+(pl.n?pl.ok+'/'+pl.n:'–')+'</td>'+
  '<td><select data-k="'+s.uid+'" data-f="group" aria-label="Group">'+Object.values(GRP).map(g=>'<option value="'+g.id+'"'+(grp===g.id?' selected':'')+'>'+g.name.replace('Classes ','')+'</option>').join('')+'</select></td>'+
  '<td><select data-k="'+s.uid+'" data-f="level" aria-label="Level"><option'+(lvl==='Foundation'?' selected':'')+'>Foundation</option><option'+(lvl==='Advanced'?' selected':'')+'>Advanced</option></select></td>'+
  '<td>'+daysDone(s)+' / 15</td><td>'+Object.keys(s.hw||{}).length+'</td><td>'+(wk.map(x=>'<span class="chip no">'+esc(SKN[x])+'</span>').join(' ')||'<span class="mut">None</span>')+'</td>'+
  '<td><input type="number" min="0" max="10" data-k="'+s.uid+'" data-f="speak" value="'+(m.speak??'')+'" aria-label="Speaking mark" style="width:70px"></td><td><input type="number" min="0" max="10" data-k="'+s.uid+'" data-f="write" value="'+(m.write??'')+'" aria-label="Writing mark" style="width:70px"></td>'+
  '<td><label class="sw" style="margin:0"><input type="checkbox" data-k="'+s.uid+'" data-f="enrolled"'+(on?' checked':'')+'>'+(on?'Full course':'Free trial')+'</label></td></tr>';}
function vTeacher(el){
 if(!ST.auth){authCard(el,{staff:true,kick:'Teacher area',title:'Sign in with your VEDYA staff account',sub:'Founders, student success managers and teachers on the VEDYA team list can open this area.'});return;}
 if(!ST.roleChecked){el.innerHTML='<div class="pg"><p class="mut">Checking your account…</p></div>';return;}
 if(!ST.role){el.innerHTML='<div class="pg"><div class="card" style="max-width:520px;margin:20px auto;text-align:center"><div class="lock" style="padding:6px"><div class="li">'+I('key')+'</div></div><h2 class="t">This account is not on the VEDYA team list</h2><p class="mut">Signed in as '+esc(ST.auth.email)+'. The founder can add this email in VEDYA Admin, under VEDYA team. Then sign in again.</p><button class="btn gh" id="tOut2">Use another account</button></div></div>';
  $('tOut2').onclick=async()=>{await EES.logout();ST.auth=null;ST.role='';vTeacher(el);};return;}
 if(TT==='students'&&!TL){tLoad(el);return;}
 const tabs='<div class="row" style="margin-bottom:14px">'+[['students','Students'],['plans','Lesson plans and homework'],['ws','Worksheets'],['guide','Placement guide']].map(t=>'<button class="btn sm '+(TT===t[0]?'':'gh')+'" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'</div>';
 let body='';
 if(TT==='students'){
  if(TL.loading)body='<div class="card"><p class="mut">Loading students…</p></div>';
  else if(TL.err)body='<div class="card"><p style="color:var(--no);font-weight:600">'+esc(TL.err)+'</p><button class="btn sm" id="tRe">Try again</button></div>';
  else{const list=TL.list.slice().sort((a,b)=>(b.created||0)-(a.created||0));
   body='<div class="row" style="justify-content:space-between;margin-bottom:8px"><p class="mut" style="margin:0">'+list.length+' English Explorer students. Turn on Full course after the fee is paid; the student sees Days 3 to 15 the next time they open the dashboard.</p><button class="btn gh sm" id="tRe">'+I('reset')+'Refresh</button></div>'+
   (list.length?'<div class="card scroll"><table class="tb"><thead><tr><th>Student</th><th>Class</th><th>Placement</th><th>Group</th><th>Level</th><th>Days opened</th><th>Homework done</th><th>Weak skills</th><th>Speaking /10</th><th>Writing /10</th><th>Access</th></tr></thead><tbody>'+list.map(tRow).join('')+'</tbody></table></div>':'<div class="card"><p class="mut">No students have registered for English Explorer yet.</p></div>');}}
 if(TT==='plans'){const gramOK=!!X.GR[TG];if(TM==='gram'&&!gramOK)TM='day';const n=TM==='gram'?10:15;if(TD>n)TD=1;
  body='<div class="row" style="margin-bottom:10px">'+Object.values(GRP).map(g=>'<button class="btn sm '+(TG===g.id?'':'gh')+'" data-tg="'+g.id+'">'+g.name+'</button>').join('')+'</div><div class="row" style="margin-bottom:10px"><button class="btn sm '+(TM==='day'?'':'gh')+'" data-tm="day">15-day course</button>'+(gramOK?'<button class="btn sm '+(TM==='gram'?'':'gh')+'" data-tm="gram">Grammar module (after Day 15)</button>':'')+'</div><div class="days">'+Array.from({length:n},(_,i)=>'<button data-td="'+(i+1)+'" class="'+(i+1===TD?'on':'')+'">'+(i+1)+'</button>').join('')+'</div><div class="card" style="margin-top:12px">'+(TM==='gram'?gramLesson(TG,TD):dayHTML(TG,TD,true))+'</div>';}
 if(TT==='ws')body=wsHTML(null);
 if(TT==='guide')body='<div class="card"><h3 style="font-size:22px">How placement works</h3><ul><li>Classes 1 to 5 take a 12-question test that a parent can read aloud. Classes 6 to 10 take 15 questions. Both include listening.</li><li>Each student joins the group for their class: 1–3, 4–5, 6–8 or 9–10. The result shows a score for phonics, reading, vocabulary and grammar; speaking and writing are marked by the teacher on Day 1.</li><li>Practice level: 70% or more is Advanced, below 70% is Foundation.</li><li>Below 40% in Classes 4 and 5 suggests the Classes 1–3 group; below 40% in Class 6 suggests the Classes 4–5 group; below 50% in Classes 9 and 10 suggests the Classes 6–8 group.</li><li>A Class 3 student scoring 85% or more, or a Class 8 student scoring 13 or more out of 15, may move up a group.</li><li>The teacher always has the final say and can change the group and level in the Students tab.</li></ul><h3 style="font-size:22px;margin-top:12px">Course structure</h3><p>Every group follows its own common 15-day course: phonics and reading every day, plus one rotating skill. Each day has its own homework. Weak skills from the placement test get extra practice. After Day 15, the report suggests a specific module for any skill below 60%.</p><h3 style="font-size:22px;margin-top:12px">Public Speaking</h3><p>The Public Speaking module stays inside English Explorer. Students who want more can join the separate Public Speaking course with its own teacher.</p></div>';
 el.innerHTML='<div class="pg"><span class="kick">Teacher area · signed in as '+esc(ST.auth.email)+'</span><h2 class="t">English Explorer: teachers</h2>'+tabs+body+'</div>';
 el.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{TT=x.dataset.t;vTeacher(el);});
 el.querySelectorAll('[data-tg]').forEach(x=>x.onclick=()=>{TG=x.dataset.tg;vTeacher(el);});
 el.querySelectorAll('[data-tm]').forEach(x=>x.onclick=()=>{TM=x.dataset.tm;TD=1;vTeacher(el);});
 el.querySelectorAll('[data-td]').forEach(x=>x.onclick=()=>{TD=+x.dataset.td;vTeacher(el);});
 const re=$('tRe');if(re)re.onclick=()=>tLoad(el);
 el.querySelectorAll('[data-k]').forEach(x=>x.onchange=async()=>{const uid=x.dataset.k,f=x.dataset.f;x.disabled=true;
  try{if(f==='enrolled'){await EES.setEnrol(uid,x.checked);if(x.checked)TL.enrol[uid]=1;else delete TL.enrol[uid];toast(x.checked?'Full course unlocked':'Back to free trial');vTeacher(el);return;}
   const m=Object.assign({},TL.marks[uid]||{});delete m.at;delete m.by;
   if(f==='speak'||f==='write'){const v=x.value===''?null:Math.max(0,Math.min(10,+x.value));if(v==null)delete m[f];else m[f]=v;}else m[f]=x.value;
   await EES.setMarks(uid,m);TL.marks[uid]=m;toast('Saved');}
  catch(e){toast('Could not save. Check your internet and try again.');}
  x.disabled=false;});}

/* ---------- homework ---------- */
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function hwList(gid,n){const t=(window.EE_HW&&EE_HW[gid]&&EE_HW[gid][n-1])||[];return '<ol class="hwl">'+t.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>';}
function hwBtn(n){const done=me().hw&&me().hw['d'+n];return '<div class="row" style="margin-top:8px">'+(done?'<span class="chip ok">'+I('check')+'Homework done</span>':'<button class="btn gh sm" data-hw="'+n+'">'+I('check')+'I finished my homework</button>')+'<span class="mut" style="font-size:13px">Do it in your notebook and show it in the next class.</span></div>';}
function bindHw(el,redraw){el.querySelectorAll('[data-hw]').forEach(b=>b.onclick=()=>{const u=me();u.hw=u.hw||{};const k='d'+b.dataset.hw;if(!u.hw[k]){u.hw[k]=Date.now();u.xp+=5;save();toast('Well done! 5 XP added.');}redraw();});}
function vHomework(el){const u=me(),g=GG();
 const draw=()=>{const done=Object.keys(u.hw||{}).length;
  el.innerHTML='<div class="pg"><span class="kick">Homework · '+g.name+'</span><h2 class="t">Your homework for each day</h2><p class="mut">Each day\u2019s homework goes with that day\u2019s class. '+done+' of 15 done.</p>'+
   Array.from({length:15},(_,i)=>{const n=i+1,d=X.D15[g.id][i];return '<div class="card hwc'+(canOpen(n)?'':' lk')+'" style="margin-top:10px"><div class="row" style="justify-content:space-between"><b>Day '+n+' · '+esc(d.ph.t)+'</b>'+(u.hw&&u.hw['d'+n]?'<span class="chip ok">Done</span>':'')+'</div>'+
    (canOpen(n)?hwList(g.id,n)+hwBtn(n):'<p class="mut" style="margin:6px 0 0">'+I('lock')+' Unlocks after enrolment.</p>')+'</div>';}).join('')+'</div>';
  bindHw(el,draw);};draw();}

/* ---------- worksheets ---------- */
function wsHTML(gid){const W=window.EE_WS||{};const gs=gid?[gid]:Object.keys(GRP);
 return gs.map(id=>{const g=GRP[id],L=W[id]||[];return '<div class="card" style="margin-top:10px"><span class="kick" style="color:'+g.col+'">'+g.name+' · '+g.club+'</span>'+
  (L.length?'<div class="wsl">'+L.map(w=>'<a class="wsi" href="'+w.f+'" target="_blank" rel="noopener" style="--a:'+g.col+'"><span class="wsn">'+w.n+'</span><span><b>'+esc(w.t)+'</b><em>'+esc(w.d)+'</em></span>'+I('upload')+'</a>').join('')+'</div>':'<p class="mut">Worksheets are on the way.</p>')+(gid?'':'<p style="margin:10px 0 0"><a class="btn gh sm" href="worksheets/'+id+'/answer-key.pdf" target="_blank" rel="noopener">'+I('key')+'Answer key · '+g.name+'</a></p>')+'</div>';}).join('');}
function vWorksheets(el){const g=GG();el.innerHTML='<div class="pg"><span class="kick">Worksheets · '+g.name+'</span><h2 class="t">Printable worksheets</h2><p class="mut">Print a worksheet or copy it into your notebook. Bring it to class so your teacher can check it.</p>'+wsHTML(g.id)+'</div>';}

/* ---------- practice sets after Day 2: built from each day's own words and passage ---------- */
const DSET={};
function daySet(gid,n,part){const key=gid+'-'+n+'-'+part;if(DSET[key])return DSET[key];
 const plan=X.D15[gid],d=plan[n-1],jr=GRP[gid].jr,clean=w=>!/\s/.test(w);
 const today=[...new Set(d.ph.w.filter(clean))],pool=[...new Set(plan.slice(0,n).flatMap(x=>x.ph.w.filter(clean)))];
 const st=d.rd.story?X.ST.find(s=>s.id===d.rd.story):null,passage=st?st.txt:d.rd.txt;
 const qs=[],seen=new Set();
 const listen=(list,src,k)=>{shuffle(list).slice(0,k).forEach(w=>{const o=shuffle(src.filter(x=>x!==w)).slice(0,3);if(o.length===3){qs.push(['Listen. Which word did you hear?',[w].concat(o),w]);}});};
 const cloze=(txt,k,label)=>{const sents=(txt||'').match(/[^.!?]+[.!?]/g)||[];const all=[...new Set((txt||'').toLowerCase().match(/[a-z]{4,}/g)||[])];
  shuffle(sents).forEach(sn=>{if(k<=0)return;const ws=(sn.match(/[A-Za-z]{4,}/g)||[]).filter(w=>!seen.has(w.toLowerCase()));if(!ws.length)return;const w=ws[Math.floor(Math.random()*ws.length)],lw=w.toLowerCase();
   const o=shuffle(all.filter(x=>x!==lw)).slice(0,3);if(o.length<3)return;seen.add(lw);k--;
   qs.push(['Choose the missing word from '+label+': "'+sn.trim().replace(new RegExp('\\b'+w+'\\b'),'_____')+'"',[lw].concat(o)]);});};
 if(part==='a'){listen(today,today.length>=4?today:pool,jr?6:8);cloze(passage,jr?4:6,st?'the story':'today\u2019s passage');}
 else{listen(pool,pool,jr?5:8);cloze(passage,jr?3:5,st?'the story':'today\u2019s passage');cloze((d.sk.ex||[]).join(' ').replace(/_+/g,''),jr?2:4,'today\u2019s skill examples');}
 return DSET[key]=qs;}

/* ---------- start ---------- */
function streak(p){const t=today();if(p.last===t)return;const y=new Date();y.setDate(y.getDate()-1);const ys=y.getFullYear()+'-'+String(y.getMonth()+1).padStart(2,'0')+'-'+String(y.getDate()).padStart(2,'0');p.streak=p.last===ys?(p.streak||0)+1:1;p.last=t;}
let AFTER=0;
async function after(u){const my=++AFTER;ST.auth=u;ST.u=null;ST.enrolled=false;ST.role='';ST.roleChecked=false;
 if(u){const [p,en,m,role]=await Promise.all([EES.load(u),EES.enrolled(u),EES.marks(u.uid),EES.staffRole()]);if(my!==AFTER)return;
  ST.enrolled=en;ST.role=role;ST.roleChecked=true;
  if(p&&p.group){['prac','heard','seen','reads','hw','marks','place'].forEach(k=>{if(!p[k]||typeof p[k]!=='object')p[k]={};});p.xp=p.xp||0;p.games=p.games||0;
   if(m.group&&GRP[m.group])p.group=m.group;if(m.level)p.level=m.level;p.marks={};if(m.speak!=null)p.marks.speak=m.speak;if(m.write!=null)p.marks.write=m.write;
   streak(p);ST.u=p;save();}}
 let v=hashView();if(ST.u&&v==='signup')v='dash';
 go.keep=(v===view);route(v,false);}
document.getElementById('site').innerHTML='<div class="pg" style="padding:60px 20px;text-align:center"><img src="../images/vedya-logo.png" alt="VEDYA" style="height:46px"><p class="mut">Loading English Explorer…</p></div>';
if(hashView()==='course')go('course');
EES.onUser(after);

}
