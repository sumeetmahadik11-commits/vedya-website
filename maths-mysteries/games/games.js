/* VEDYA Maths Mysteries · Vedyon Game Arena
   Every registered student can play every class's games for practice.
   Only games of the student's own class count in the progress report. */
(function(){
const GAMES={
 battle:{name:'Vedyon Battle',tag:'Answer to power your Vedyon',col:'#7C3AED'},
 lift:{name:'Number Line Lift',tag:'Ride the lift up the number line',col:'#0891B2'},
 scale:{name:'Balance Scale',tag:'Add weights until both sides match',col:'#16A34A'},
 vault:{name:'Vault Heist',tag:'Crack the six-digit code before the alarm',col:'#B45309'},
 merge:{name:'Power Merge',tag:'Double the tile all the way to 512',col:'#DB2777'},
 chess:{name:'Maths Chess',tag:'Answer right to make your move',col:'#0B1B4D'},
 ratio:{name:'Ratio Kitchen',tag:'Cook four orders in the right ratio',col:'#EA580C'},
 market:{name:'Market Day',tag:'Grow ₹100 into ₹500 at the stall',col:'#059669'},
 angle:{name:'Angle & Area Hunter',tag:'Open six doors to find the gem',col:'#4F46E5'},
 coord:{name:'Coordinate Treasure Hunt',tag:'Walk the grid to the treasure',col:'#0E7490'},
 trigo:{name:'Trigo for your journey',tag:'Ratios, heights and distances',col:'#1D4ED8'}};
const PLAN={
 c67:['battle','lift','scale','vault','merge','vault','lift','chess','ratio','market','ratio','scale','angle','angle','battle'],
 c78:['battle','lift','merge','merge','vault','scale','scale','chess','ratio','market','market','ratio','angle','angle','battle'],
 c9:['battle','lift','merge','scale','vault','scale','coord','chess','coord','angle','vault','angle','scale','angle','battle']};
const ALWAYS=['battle','chess','trigo'];
const CLS=['6','7','8','9'];
const ICON={
 battle:'<path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6M16 16l4 4M19 21l2-2"/>',
 lift:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 6l-3 3h6zM12 18l-3-3h6z"/>',
 scale:'<path d="M12 3v18M7 21h10M4 7h16"/><path d="M4 7l-2 6a3 3 0 0 0 6 0zM20 7l-2 6a3 3 0 0 0 6 0z"/>',
 vault:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="4"/><path d="M12 8v1M12 15v1M8 12h1M15 12h1"/>',
 merge:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M13 7h4v4M11 17H7v-4"/>',
 chess:'<path d="M8 21h8M9 17h6l1 4H8z"/><path d="M10 17l-1-6h6l-1 6M9 11a3 3 0 1 1 6 0"/><path d="M12 3v3M10.5 4.5h3"/>',
 ratio:'<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M8 7c0-2 2-2 2-4M12 7c0-2 2-2 2-4"/>',
 market:'<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M3 9h18M9 20v-6h6v6"/>',
 angle:'<path d="M4 20h16M4 20L16 6"/><path d="M9 20a5 5 0 0 0-1.6-3.7"/>',
 coord:'<path d="M12 3v18M3 12h18"/><circle cx="17" cy="7" r="2"/><path d="M6 5l2 2M8 5l-2 2"/>',
 trigo:'<path d="M3 20h18L21 6z"/><path d="M17 20v-3h4"/><path d="M7 20a4 4 0 0 0-.6-2"/>',
 star:'<path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7L12 17.6 5.7 21.3l1.6-7L2 9.6 9 9z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 back:'<path d="M15 18l-6-6 6-6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
const ic=(n,c,cls)=>'<svg class="'+(cls||'gi')+'" viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICON[n]||'')+'</svg>';
const sg=n=>n<0?'−'+(-n):String(n);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
let O=null,root=null,sel='',timers=[];
function stop(){timers.forEach(t=>{clearTimeout(t);clearInterval(t);});timers=[];if(window.MMChess&&MMChess.stop)MMChess.stop();}
function setFor(cls){const own=O.cls;let club,lvl;
 if(cls==='6'){club='c67';lvl=1;}else if(cls==='7'){club=(own==='7'?O.club:'c78');lvl=club==='c67'?2:1;}else if(cls==='8'){club='c78';lvl=2;}else{club='c9';lvl=2;}
 return {club,lvl,counts:cls===own&&club===O.club};}
const keyOf=(cls,d,g)=>'k'+cls+'-'+(d?'d'+d:g);
const stars=n=>'<span class="gst">'+[1,2,3].map(i=>ic('star',i<=n?'#F59E0B':'#CBD5E1','gsi'+(i<=n?' on':''))).join('')+'</span>';
function played(k){const g=(O.profile.games||{})[k];return g||null;}
function mount(app,o){stop();O=o;root=app;const own=CLS.includes(o.cls)?o.cls:(o.club==='c9'?'9':o.club==='c78'?'8':'6');O.cls=O.cls&&CLS.includes(O.cls)?O.cls:own;sel=sel&&CLS.includes(sel)?sel:O.cls;if(o.pick&&CLS.includes(String(o.pick)))sel=String(o.pick);
 try{const pg=JSON.parse(localStorage.getItem('vedya_mm_pending_game')||'null');localStorage.removeItem('vedya_mm_pending_game');
  if(pg&&pg.key&&Date.now()-pg.at<3600000){const own=pg.key==='k'+O.cls+'-trigo';pg.counts=!!(pg.counts&&own);if(!pg.counts)pg.xp=0;O.record(pg);O.toast(pg.counts&&pg.xp?'Trigo climb saved. +'+pg.xp+' XP':'Trigo climb saved as practice.');}}catch(e){}
 home();}
function home(){stop();const s=setFor(sel),open=O.schedOpen(s.club),C=O.clubs[s.club],plan=PLAN[s.club];
 const tabs='<div class="gtabs" role="tablist" aria-label="Choose a class">'+CLS.map(c=>'<button role="tab" aria-selected="'+(c===sel)+'" data-c="'+c+'" class="'+(c===sel?'on':'')+'">Class '+c+(c===O.cls?'<small>Your class</small>':'')+'</button>').join('')+'</div>';
 const note=s.counts?'<p class="gnote ok">These are your own class games. Every game you win adds XP and shows in your progress report.</p>':'<p class="gnote">Practice mode. Class '+sel+' games are free to play, and they are '+(+sel>+O.cls?'harder':'easier')+' than yours. Only Class '+O.cls+' games count in your report.</p>';
 const card=(g,d,lock)=>{const k=keyOf(sel,d,g),p=played(k),G=GAMES[g];return '<button class="gcard'+(lock?' lk':'')+'" data-g="'+g+'"'+(d?' data-d="'+d+'"':'')+(lock?' data-lock="'+d+'"':'')+' style="--gc:'+G.col+'">'+
  '<span class="gic">'+ic(lock?'lock':g,'#fff')+'</span><span class="gtx">'+(d?'<span class="gday">Day '+d+'</span>':'<span class="gday">Always open</span>')+'<b>'+G.name+'</b><span class="gtp">'+(d?O.esc(C.days[d-1][0]):G.tag)+'</span>'+
  (lock?'<span class="gtp lkt">Opens on Day '+d+'</span>':p?stars(p.stars||0):'<span class="gnew">New</span>')+'</span></button>';};
 root.innerHTML='<div class="ghero"><div><span class="kick" style="color:#A5B4FC">Vedyon Game Arena</span><h2>Play, revise, level up</h2><p>Every class has its own 15 games, one for each day, matched to that day\'s topic. A new game opens each class day and stays open for revision. Each game takes under 10 minutes.</p></div>'+
  '<div class="gsq">'+['zappix','riddlo','fractyl'].map(id=>{const v=O.vedyons.get(id);return '<span>'+O.vedyons.svg(v,{mood:'happy'})+'</span>';}).join('')+'</div></div>'+tabs+note+
  '<h3 class="gh3">Always open</h3><div class="ggrid">'+ALWAYS.map(g=>card(g,0,false)).join('')+'</div>'+
  '<h3 class="gh3">Class '+sel+' · '+O.esc(C.name)+' · 15 daily games</h3><div class="ggrid">'+plan.map((g,i)=>card(g,i+1,i+1>open)).join('')+'</div>';
 root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{sel=b.dataset.c;home();});
 root.querySelectorAll('.gcard').forEach(b=>b.onclick=()=>{if(b.dataset.lock){O.toast('This game opens on Day '+b.dataset.lock+' of the class.');return;}const g=b.dataset.g,d=+b.dataset.d||0;start(g,d);});}
function start(g,d){const s=setFor(sel),open=O.schedOpen(s.club),day=d||Math.max(1,Math.min(open,15));
 if(g==='battle'){O.battle(s.club,day);return;}
 if(g==='trigo'){location.href='games/trigo.html?c='+sel+'&own='+(s.counts?1:0);return;}
 if(g==='chess'){chess(s,day);return;}
 play(g,s,day);}
/* ---------- the question engine shared by the themed games ---------- */
function qs(s,day,n){const q=O.bank.set({club:s.club,day,n,lvl:s.lvl,earlier:day>2?.3:0});return q;}
function finish(g,s,day,st,win){stop();const k=keyOf(sel,GAMES[g]&&day&&g!=='chess'?day:0,g),acc=st.n?st.ok/st.n:0,starsN=win?(acc>=.9?3:acc>=.7?2:1):0,score=st.ok*10+(win?50:0);
 const xp=s.counts?score:0;O.record({key:k,score,stars:starsN,counts:s.counts,day,items:st.items,xp});
 const G=GAMES[g];root.querySelector('.gplay').innerHTML='<div class="gend '+(win?'win':'lose')+'"><span class="gic big" style="--gc:'+G.col+'">'+ic(win?'star':g,'#fff')+'</span><h2>'+(win?'Mission complete':'So close')+'</h2>'+stars(starsN)+
  '<p>'+st.ok+' of '+st.n+' answers correct'+(st.t?' in '+Math.floor(st.t/60)+' min '+(st.t%60)+' s':'')+'.</p><p class="mut">'+(s.counts?(xp?'+'+xp+' XP added to your report.':'Win the game to earn XP.'):'Practice round. Class '+sel+' games do not count in your report.')+'</p>'+
  '<div class="row" style="justify-content:center"><button class="btn" id="gagain">Play again</button><button class="btn gh" id="gback">Back to Game Arena</button></div></div>';
 root.querySelector('#gagain').onclick=()=>start(g,day);root.querySelector('#gback').onclick=home;}
const LIMIT=480;
function play(g,s,day){stop();const G=GAMES[g],M=MECH[g],Q=qs(s,day,M.max||12),st={i:0,ok:0,n:0,bad:0,streak:0,items:[],t:0,busy:false};M.init(st);
 root.innerHTML='<div class="gplay" style="--gc:'+G.col+'"><div class="gtop"><button class="btn gh sm" id="gx">'+ic('back')+'Arena</button><div class="gtitle"><b>'+G.name+'</b><span>Class '+sel+' · Day '+day+' · '+O.esc(O.clubs[s.club].days[day-1][0])+'</span></div><span class="gclock">'+ic('clock')+'<b id="gt">8:00</b></span></div>'+
  '<p class="ggoal">'+M.goal+'</p><div class="gscene" id="gs"></div><div class="gq" id="gq"></div></div>';
 root.querySelector('#gx').onclick=home;const t0=Date.now();
 timers.push(setInterval(()=>{st.t=Math.floor((Date.now()-t0)/1000);const left=Math.max(0,LIMIT-st.t),el=root.querySelector('#gt');if(el)el.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');if(!left)finish(g,s,day,st,M.win(st));},1000));
 const draw=(fx)=>{root.querySelector('#gs').innerHTML=M.scene(st,fx||'');};
 const ask=()=>{if(M.win(st))return timers.push(setTimeout(()=>finish(g,s,day,st,true),900));if(M.lose(st)||st.i>=Q.length)return timers.push(setTimeout(()=>finish(g,s,day,st,M.win(st)),900));
  const q=Q[st.i],qt=Date.now();root.querySelector('#gq').innerHTML='<div class="gqn">Question '+(st.i+1)+'</div><div class="gqq">'+O.esc(q.q)+'</div><div class="gopts">'+q.opts.map((x,j)=>'<button data-j="'+j+'">'+O.esc(x)+'</button>').join('')+'</div><div class="gfb" aria-live="polite"></div>';
  root.querySelectorAll('.gopts button').forEach(b=>b.onclick=()=>{if(st.busy)return;st.busy=true;const pick=q.opts[+b.dataset.j],ok=pick===q.a;st.n++;st.i++;st.items.push({day:q.day||day,k:q.k,ok,sec:Math.round((Date.now()-qt)/1000)});
   root.querySelectorAll('.gopts button').forEach(x=>{x.disabled=true;if(q.opts[+x.dataset.j]===q.a)x.classList.add('right');});if(!ok)b.classList.add('wrong');
   if(ok){st.ok++;st.streak++;M.right(st);}else{st.bad++;st.streak=0;M.wrong(st);}
   draw(ok?'good':'bad');root.querySelector('.gfb').innerHTML=ok?'<b class="okt">'+M.rt(st)+'</b>':'<b class="not">'+M.wt(st)+'</b> '+O.esc(q.why||'');
   timers.push(setTimeout(()=>{st.busy=false;ask();},ok?900:2200));});};
 draw();ask();}
/* ---------- the game mechanics ---------- */
const svgw=(inner,vb)=>'<svg viewBox="'+(vb||'0 0 340 190')+'" class="gsv" role="img">'+inner+'</svg>';
const MECH={
 vault:{max:12,goal:'Each right answer reveals one digit of the vault code. Three wrong answers set off the alarm.',
  init:st=>{st.code=Array.from({length:6},()=>R(0,9));st.got=0;},right:st=>{st.got++;},wrong:()=>{},win:st=>st.got>=6,lose:st=>st.bad>=3,
  rt:st=>st.got>=6?'Code cracked. The vault opens.':'Digit '+st.got+' found.',wt:st=>'Alarm level '+st.bad+' of 3.',
  scene:(st,fx)=>svgw('<rect x="40" y="18" width="260" height="154" rx="18" fill="#1F2937"/><rect x="52" y="30" width="236" height="130" rx="12" fill="#374151"/>'+
   '<circle cx="270" cy="95" r="'+(st.got>=6?0:16)+'" fill="#9CA3AF"/>'+st.code.map((c,i)=>'<rect x="'+(66+i*32)+'" y="70" width="26" height="40" rx="6" fill="'+(i<st.got?'#FDE68A':'#111827')+'"/><text x="'+(79+i*32)+'" y="98" text-anchor="middle" font-size="22" font-weight="800" fill="'+(i<st.got?'#78350F':'#4B5563')+'">'+(i<st.got?c:'?')+'</text>').join('')+
   [0,1,2].map(i=>'<circle cx="'+(140+i*30)+'" cy="44" r="8" fill="'+(i<st.bad?'#EF4444':'#4B5563')+'" class="'+(i<st.bad&&fx==='bad'?'gblink':'')+'"/>').join('')+'<text x="170" y="145" text-anchor="middle" font-size="12" fill="#D1D5DB">ALARM</text>')},
 scale:{max:12,goal:'The left pan holds a 70 kg mystery box. Each right answer adds 10 kg to your pan. A wrong answer drops 10 kg from your pan. Balance it.',
  init:st=>{st.w=0;},right:st=>{st.w+=10;},wrong:st=>{st.w=Math.max(0,st.w-10);},win:st=>st.w>=70,lose:()=>false,
  rt:st=>st.w>=70?'Perfectly balanced.':'+10 kg. Your pan: '+st.w+' kg.',wt:st=>'−10 kg. Your pan: '+st.w+' kg.',
  scene:st=>{const a=Math.max(-18,Math.min(18,(70-st.w)/70*18));return svgw('<rect x="164" y="40" width="12" height="120" fill="#475569"/><rect x="120" y="160" width="100" height="12" rx="6" fill="#334155"/>'+
   '<g transform="rotate('+(-a)+' 170 44)"><rect x="60" y="40" width="220" height="8" rx="4" fill="#0F172A"/>'+
   '<g><line x1="70" y1="44" x2="70" y2="96" stroke="#64748B"/><path d="M40 96h60l-8 16H48z" fill="#16A34A"/><rect x="52" y="70" width="36" height="26" rx="4" fill="#78350F"/><text x="70" y="88" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">70 kg</text></g>'+
   '<g><line x1="270" y1="44" x2="270" y2="96" stroke="#64748B"/><path d="M240 96h60l-8 16h-44z" fill="#16A34A"/>'+Array.from({length:st.w/10},(x,i)=>'<rect x="'+(248+(i%4)*11)+'" y="'+(86-Math.floor(i/4)*10)+'" width="10" height="9" rx="2" fill="#F59E0B"/>').join('')+'</g></g>'+
   '<text x="170" y="186" text-anchor="middle" font-size="12" fill="#475569">Your pan: '+st.w+' kg of 70 kg</text>');}},
 lift:{max:12,goal:'Start at floor −2. A right answer lifts you one floor, and three in a row lift you two. A wrong answer drops you a floor. Reach floor 6.',
  init:st=>{st.f=-2;},right:st=>{st.f+=st.streak>=3?2:1;},wrong:st=>{st.f=Math.max(-4,st.f-1);},win:st=>st.f>=6,lose:()=>false,
  rt:st=>st.f>=6?'Top floor reached.':'Up to floor '+(st.f<0?'−'+(-st.f):st.f)+'.',wt:st=>'Down to floor '+(st.f<0?'−'+(-st.f):st.f)+'.',
  scene:st=>{const y=f=>160-(f+4)*14;let g='<rect x="140" y="12" width="60" height="164" rx="6" fill="#E0F2FE" stroke="#0891B2"/>';
   for(let f=-4;f<=6;f++)g+='<line x1="128" x2="140" y1="'+(y(f)+10)+'" y2="'+(y(f)+10)+'" stroke="#0E7490"/><text x="122" y="'+(y(f)+14)+'" text-anchor="end" font-size="11" fill="'+(f===0?'#0B1B4D':'#0E7490')+'" font-weight="'+(f===0||f===6?800:500)+'">'+(f<0?'−'+(-f):f)+'</text>';
   g+='<rect x="146" y="'+(y(Math.min(6,st.f))-2)+'" width="48" height="22" rx="4" fill="#0891B2" class="glift"/><rect x="164" y="'+(y(Math.min(6,st.f))+3)+'" width="12" height="12" rx="6" fill="#fff"/>';
   g+='<text x="220" y="'+(y(6)+14)+'" font-size="12" fill="#16A34A" font-weight="700">Goal</text><text x="220" y="'+(y(0)+14)+'" font-size="12" fill="#475569">Ground</text>';return svgw(g);}},
 merge:{max:12,goal:'Your tile starts at 2. Every right answer doubles it. A wrong answer halves it. Grow it to 512.',
  init:st=>{st.v=2;},right:st=>{st.v*=2;},wrong:st=>{st.v=Math.max(2,st.v/2);},win:st=>st.v>=512,lose:()=>false,
  rt:st=>st.v>=512?'512 reached. That is 2⁹.':'Doubled to '+st.v+'.',wt:st=>'Halved to '+st.v+'.',
  scene:st=>{const steps=[2,4,8,16,32,64,128,256,512];return svgw(steps.map((v,i)=>{const on=v<=st.v,cur=v===st.v;return '<rect x="'+(14+i*35.5)+'" y="'+(cur?62:72)+'" width="31" height="'+(cur?56:36)+'" rx="7" fill="'+(on?'hsl('+(330-i*12)+',75%,'+(cur?48:62)+'%)':'#F1F5F9')+'"/><text x="'+(29.5+i*35.5)+'" y="'+(cur?96:95)+'" text-anchor="middle" font-size="'+(v>99?10:12)+'" font-weight="800" fill="'+(on?'#fff':'#94A3B8')+'">'+v+'</text>';}).join('')+
   '<text x="170" y="150" text-anchor="middle" font-size="13" fill="#475569">Tile now: '+st.v+' = 2'+['⁰','¹','²','³','⁴','⁵','⁶','⁷','⁸','⁹'][Math.round(Math.log2(st.v))]+'</text>');}},
 ratio:{max:12,goal:'Four orders are waiting. Each dish needs two right answers to cook. A wrong answer burns half a dish.',
  init:st=>{st.p=0;},right:st=>{st.p++;},wrong:st=>{st.p=Math.max(0,st.p-1);},win:st=>st.p>=8,lose:()=>false,
  rt:st=>st.p>=8?'All four orders served.':st.p%2?'Half cooked.':'Dish '+(st.p/2)+' served.',wt:()=>'Burnt. Half a dish lost.',
  scene:st=>svgw([0,1,2,3].map(i=>{const f=Math.max(0,Math.min(2,st.p-i*2));return '<g transform="translate('+(22+i*80)+',40)"><text x="38" y="0" text-anchor="middle" font-size="11" fill="#9A3412" font-weight="700">Order '+(i+1)+'</text><path d="M4 50h68a34 34 0 0 1-68 0z" fill="#FED7AA"/><path d="M8 52h60a30 30 0 0 1-60 0z" fill="#FFF7ED"/>'+
   (f?'<path d="M'+(f>1?10:24)+' 54h'+(f>1?56:28)+'a'+(f>1?28:14)+' '+(f>1?24:14)+' 0 0 1-'+(f>1?56:28)+' 0z" fill="#EA580C"/>':'')+(f>1?'<path d="M28 30c0-6 6-6 6-14M42 30c0-6 6-6 6-14" stroke="#FDBA74" stroke-width="2" fill="none"/>':'')+'<text x="38" y="112" text-anchor="middle" font-size="11" fill="#475569">'+(f>1?'Served':f?'Cooking':'Waiting')+'</text></g>';}).join(''))},
 market:{max:12,goal:'You open the stall with ₹100. A right answer earns ₹60, and three in a row earn ₹100. A wrong answer costs ₹30. Reach ₹500.',
  init:st=>{st.m=100;},right:st=>{st.m+=st.streak>=3?100:60;},wrong:st=>{st.m=Math.max(0,st.m-30);},win:st=>st.m>=500,lose:()=>false,
  rt:st=>st.m>=500?'₹'+st.m+'. Best stall in the market.':'Cash box: ₹'+st.m+'.',wt:st=>'−₹30. Cash box: ₹'+st.m+'.',
  scene:st=>{const h=Math.min(1,st.m/500);return svgw('<path d="M40 40h170l14 26H26z" fill="#059669"/><path d="M40 40h28l-6 26H26zM96 40h28l-2 26H90zM152 40h28l2 26h-24z" fill="#34D399"/><rect x="34" y="66" width="184" height="90" fill="#ECFDF5" stroke="#059669"/>'+
   '<circle cx="80" cy="120" r="14" fill="#F59E0B"/><circle cx="112" cy="124" r="12" fill="#EF4444"/><circle cx="142" cy="120" r="14" fill="#84CC16"/><circle cx="174" cy="124" r="12" fill="#F97316"/>'+
   '<rect x="250" y="30" width="40" height="130" rx="8" fill="#F1F5F9" stroke="#CBD5E1"/><rect x="254" y="'+(156-122*h)+'" width="32" height="'+(122*h)+'" rx="6" fill="#16A34A"/><text x="270" y="178" text-anchor="middle" font-size="13" font-weight="800" fill="#065F46">₹'+st.m+'</text><text x="270" y="24" text-anchor="middle" font-size="11" fill="#475569">₹500</text>');}},
 angle:{max:12,goal:'Six doors stand between you and the gem. Each right answer opens the next door. You have three keys, and a wrong answer uses one up.',
  init:st=>{st.d=0;},right:st=>{st.d++;},wrong:()=>{},win:st=>st.d>=6,lose:st=>st.bad>=3,
  rt:st=>st.d>=6?'The gem is yours.':'Door '+st.d+' opens.',wt:st=>'A key is used up. '+(3-st.bad)+' left.',
  scene:st=>svgw(Array.from({length:6},(x,i)=>{const o=i<st.d;return '<g transform="translate('+(12+i*48)+',44)"><rect width="42" height="84" rx="4" fill="#312E81"/>'+(o?'<path d="M4 4h12l-6 76H4z" fill="#6366F1"/>':'<rect x="4" y="4" width="34" height="76" rx="3" fill="#6366F1"/><circle cx="31" cy="44" r="3" fill="#FDE68A"/><path d="M10 14l22 0M10 14l14 20" stroke="#A5B4FC" stroke-width="1.5" fill="none"/>')+'</g>';}).join('')+
   '<g transform="translate(306,80)"><path d="M0 0l12-14 12 14-12 20z" fill="'+(st.d>=6?'#22D3EE':'#334155')+'"/></g>'+[0,1,2].map(i=>'<g transform="translate('+(120+i*34)+',150)"><circle cx="6" cy="8" r="6" fill="none" stroke="'+(i<3-st.bad?'#F59E0B':'#CBD5E1')+'" stroke-width="3"/><path d="M12 8h14M22 8v6" stroke="'+(i<3-st.bad?'#F59E0B':'#CBD5E1')+'" stroke-width="3"/></g>').join(''))},
 coord:{max:12,goal:'Start at (−2, −1). Each right answer moves you one step closer to the treasure. Find it in six steps.',
  init:st=>{st.x=-2;st.y=-1;st.tx=R(0,2);st.ty=3-st.tx;st.path=[[st.x,st.y]];},
  right:st=>{const goX=st.x<st.tx&&(st.y>=st.ty||st.path.length%2===1);if(goX)st.x++;else if(st.y<st.ty)st.y++;else if(st.x<st.tx)st.x++;st.path.push([st.x,st.y]);},wrong:()=>{},
  win:st=>st.x===st.tx&&st.y===st.ty,lose:()=>false,
  rt:st=>(st.x===st.tx&&st.y===st.ty)?'Treasure found at ('+sg(st.tx)+', '+sg(st.ty)+').':'You are at ('+sg(st.x)+', '+sg(st.y)+').',wt:()=>'The path is blocked. Try again.',
  scene:st=>{const X=x=>170+x*28,Y=y=>100-y*22;let g='';for(let i=-4;i<=4;i++){g+='<line x1="'+X(i)+'" x2="'+X(i)+'" y1="12" y2="188" stroke="'+(i?'#E2E8F0':'#0E7490')+'"/>';}for(let j=-3;j<=4;j++){g+='<line y1="'+Y(j)+'" y2="'+Y(j)+'" x1="58" x2="282" stroke="'+(j?'#E2E8F0':'#0E7490')+'"/>';}
   g+='<polyline points="'+st.path.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'" fill="none" stroke="#0891B2" stroke-width="3" stroke-dasharray="5 4"/>';
   g+='<g transform="translate('+(X(st.tx)-9)+','+(Y(st.ty)-9)+')"><rect width="18" height="14" y="4" rx="3" fill="#B45309"/><rect width="18" height="5" y="4" fill="#F59E0B"/></g>';
   g+='<circle cx="'+X(st.x)+'" cy="'+Y(st.y)+'" r="8" fill="#0E7490" stroke="#fff" stroke-width="3"/><text x="'+(X(st.x)+12)+'" y="'+(Y(st.y)-10)+'" font-size="11" font-weight="700" fill="#0B1B4D">('+sg(st.x)+', '+sg(st.y)+')</text>';return svgw(g);}}};
/* ---------- Maths Chess wrapper ---------- */
function chess(s,day){stop();if(!window.MMChess){O.toast('Maths Chess could not load. Refresh the page.');return;}
 const G=GAMES.chess;root.innerHTML='<div class="gplay" style="--gc:'+G.col+'"><div class="gtop"><button class="btn gh sm" id="gx">'+ic('back')+'Arena</button><div class="gtitle"><b>Maths Chess</b><span>Class '+sel+' · questions from Days 1 to '+day+'</span></div><span class="gclock">'+ic('clock')+'<b id="gt">10:00</b></span></div><div id="gc"></div></div>';
 root.querySelector('#gx').onclick=home;let pool=[],items=[];const next=()=>{if(!pool.length)pool=O.bank.set({club:s.club,day:R(1,day),n:8,lvl:s.lvl});return pool.shift();};
 MMChess.mount(root.querySelector('#gc'),{esc:O.esc,question:next,limit:600,clock:t=>{const el=root.querySelector('#gt');if(el)el.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');},
  answered:it=>items.push(Object.assign({day},it)),
  end:res=>{const st={ok:items.filter(x=>x.ok).length,n:items.length,items,t:res.t};finish('chess',s,day,st,res.win);}});}
window.MMG={mount,stop,GAMES,PLAN};
})();
