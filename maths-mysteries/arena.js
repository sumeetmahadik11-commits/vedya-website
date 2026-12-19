/* VEDYA Maths Mysteries · Vedyon Game Arena
   Pick a Vedyon, pick a rival, answer Maths questions. A right, fast answer powers your attack. */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LV={rookie:{name:'Rookie rival',acc:.55,t:[7,11],dmg:[9,13]},pro:{name:'Pro rival',acc:.7,t:[5,9],dmg:[11,15]},champ:{name:'Champion rival',acc:.85,t:[3.5,7],dmg:[13,17]}};
const TRK={concept:{name:'Concept',time:20,lvl:1},accuracy:{name:'Accuracy',time:18,lvl:2},speed:{name:'Speed',time:9,lvl:1},confidence:{name:'Confidence',time:20,lvl:1}};
let timers=[],el=null,ctx=null,ac=null,muted=false,st=null;
const T=(f,ms)=>{const id=setTimeout(f,ms);timers.push(id);return id;};
const rnd=(a,b)=>a+Math.random()*(b-a);
function stop(){timers.forEach(clearTimeout);timers.forEach(clearInterval);timers=[];st=null;}
/* sound */
function tone(f,d,type,v,slide){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;if(slide)o.frequency.exponentialRampToValueAtTime(slide,ac.currentTime+d);g.gain.value=v||.08;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d);}catch(e){}}
function noise(d,v){if(muted)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=ac.createBufferSource(),g=ac.createGain();g.gain.value=v||.12;s.buffer=b;s.connect(g);g.connect(ac.destination);s.start();}catch(e){}}
const SFX={ok:()=>{tone(660,.12,'triangle',.08);T(()=>tone(990,.16,'triangle',.08),90);},no:()=>tone(200,.3,'sawtooth',.05,110),
 zap:()=>{tone(900,.25,'square',.04,200);noise(.15,.06);},hit:()=>{noise(.25,.16);tone(120,.25,'sine',.15,60);},big:()=>{tone(300,.5,'sawtooth',.05,1200);noise(.5,.18);},
 win:()=>[523,659,784,1047].forEach((f,i)=>T(()=>tone(f,.25,'triangle',.08),i*130)),lose:()=>[392,330,262].forEach((f,i)=>T(()=>tone(f,.3,'sine',.07),i*180))};
const I=(p,c)=>'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const SND='<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',MUTE='<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/>';

function mount(e,c){stop();el=e;ctx=c;pickScreen();}
let sel={me:null,rival:'random',lvl:'rookie',track:null,day:null};
function pickScreen(){const VD=ctx.vedyons,p=ctx.profile;sel.me=sel.me||p.vedyon||VD.list.find(v=>v.track===ctx.track)?.id||'fractyl';sel.track=sel.track||ctx.track||'speed';sel.day=sel.day||ctx.day;
 const ar=p.arena||{};
 el.innerHTML='<div class="ph"><div><span class="kick">Game Arena</span><h2>Vedyon Battlefield</h2><p class="mut" style="margin:4px 0 0">Six Maths Vedyons, one for each step of your class. Answer right and fast to power your attacks.</p></div>'+(ar.battles?'<span class="chip ok">'+ar.w+' won · '+ar.l+' lost</span>':'')+'</div>'+
 '<h3 style="font-size:21px;margin-bottom:10px">1. Choose your Vedyon</h3><div class="ar-pick" id="pk">'+VD.list.map(v=>'<button class="vc'+(v.id===sel.me?' on':'')+'" data-v="'+v.id+'" style="--gl:'+v.glow+'55"><span class="art">'+VD.svg(v,{mood:v.id===sel.me?'happy':'idle',glyphs:false})+'</span><span class="s">'+esc(v.step)+' · '+esc(v.power)+'</span><h4>'+esc(v.name)+'</h4><p>'+esc(v.line)+'</p></button>').join('')+'</div>'+
 '<div class="grid g3" style="margin-top:18px"><div class="card"><h3 style="font-size:19px;margin-bottom:10px">2. Question type</h3><div class="seg" id="tk">'+Object.keys(TRK).map(k=>'<button data-k="'+k+'" class="'+(k===sel.track?'on':'')+'">'+TRK[k].name+'</button>').join('')+'</div><p class="sm-t mut" style="margin:10px 0 0" id="tkn"></p></div>'+
 '<div class="card"><h3 style="font-size:19px;margin-bottom:10px">3. Rival level</h3><div class="seg" id="lv">'+Object.keys(LV).map(k=>'<button data-k="'+k+'" class="'+(k===sel.lvl?'on':'')+'">'+LV[k].name.split(' ')[0]+'</button>').join('')+'</div><p class="sm-t mut" style="margin:10px 0 0">The rival answers too. Higher levels answer faster and more often right.</p></div>'+
 '<div class="card"><h3 style="font-size:19px;margin-bottom:10px">4. Questions from</h3><select id="dy">'+Array.from({length:ctx.unlocked},(_,i)=>'<option value="'+(i+1)+'"'+(i+1===sel.day?' selected':'')+'>Day '+(i+1)+' and earlier</option>').join('')+'</select></div></div>'+
 '<div class="row" style="margin-top:18px"><button class="btn" id="fight">'+I('<path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/>','#fff')+'Start battle</button></div>';
 const tn={concept:'20 seconds a question. Steady and clear.',accuracy:'Harder questions with tricky options. 18 seconds each.',speed:'Mental maths. Only 9 seconds a question.',confidence:'Friendly questions. 20 seconds each.'};
 const setT=()=>{el.querySelector('#tkn').textContent=tn[sel.track];};setT();
 el.querySelectorAll('#pk .vc').forEach(b=>b.onclick=()=>{sel.me=b.dataset.v;ctx.pick&&ctx.pick(sel.me);pickScreen();});
 el.querySelectorAll('#tk button').forEach(b=>b.onclick=()=>{sel.track=b.dataset.k;el.querySelectorAll('#tk button').forEach(x=>x.classList.toggle('on',x===b));setT();});
 el.querySelectorAll('#lv button').forEach(b=>b.onclick=()=>{sel.lvl=b.dataset.k;el.querySelectorAll('#lv button').forEach(x=>x.classList.toggle('on',x===b));});
 el.querySelector('#dy').onchange=e=>{sel.day=+e.target.value;};
 el.querySelector('#fight').onclick=()=>battle();}

function battle(){stop();const VD=ctx.vedyons;const me=VD.get(sel.me);const others=VD.list.filter(v=>v.id!==me.id);const rv=others[Math.floor(Math.random()*others.length)];
 const tr=TRK[sel.track],L=LV[sel.lvl],bk=ctx.bank;
 const qs=bk.set({club:ctx.club,day:sel.day,n:40,lvl:tr.lvl,kinds:bk.TRACKS[sel.track].kinds,earlier:.35});
 st={me,rv,tr,L,qs,qi:0,hp:[100,100],en:0,combo:0,best:0,items:[],round:0,busy:false,xp:0};
 const gl=['+','−','×','÷','π','√','%','='];
 el.innerHTML='<div class="ar-top"><button class="btn gh sm" id="qt">'+I('<path d="M15 18l-6-6 6-6"/>')+'Leave battle</button><span class="row"><span class="chip v">'+esc(tr.name)+' · Day '+sel.day+'</span><span class="chip o">'+esc(L.name)+'</span><button class="ico-btn" id="mu" aria-label="Sound on or off">'+I(muted?MUTE:SND)+'</button></span></div>'+
 '<div class="stage" id="stg"><div class="stars"></div><div class="glyphs">'+gl.map((g,i)=>'<span style="left:'+(6+i*12)+'%;top:'+(20+(i%3)*18)+'%;animation-delay:-'+i+'s">'+g+'</span>').join('')+'</div><div class="floor"></div><div class="ring l"></div><div class="ring r"></div>'+
 hud('l',me,'You')+hud('r',rv,'Rival')+
 '<div class="fighter l idle" id="fl">'+VD.svg(me,{mood:'idle',glyphs:false})+'</div><div class="fighter r idle" id="fr">'+VD.svg(rv,{mood:'idle',glyphs:false,flip:true})+'</div></div>'+
 '<div class="apanel" id="ap"></div>';
 el.querySelector('#qt').onclick=()=>{if(confirm('Leave this battle? It will not count.')){stop();pickScreen();}};
 el.querySelector('#mu').onclick=e=>{muted=!muted;e.currentTarget.innerHTML=I(muted?MUTE:SND);};
 callout(me.name+' vs '+rv.name,'#fff');T(ask,1300);}
function hud(s,v,who){return '<div class="hud '+s+'"><div class="nm">'+(s==='r'?'<small>'+who+'</small>':'')+esc(v.name)+(s==='l'?'<small>'+who+'</small>':'')+'</div><div class="hp"><i id="hp'+s+'" style="width:100%"></i></div><div class="hpn" id="hn'+s+'">100 / 100</div>'+(s==='l'?'<div class="en" id="en">'+'<b></b>'.repeat(5)+'</div>':'')+'</div>';}
function setHud(){['l','r'].forEach((s,i)=>{const h=Math.max(0,Math.round(st.hp[i])),b=el.querySelector('#hp'+s);if(!b)return;b.style.width=h+'%';b.className=h<30?'low':h<60?'mid':'';el.querySelector('#hn'+s).textContent=h+' / 100';});
 el.querySelectorAll('#en b').forEach((b,i)=>b.classList.toggle('on',i<st.en));}
function mood(s,m){const v=s==='l'?st.me:st.rv,f=el.querySelector('#f'+s);if(!f)return;f.innerHTML=ctx.vedyons.svg(v,{mood:m,glyphs:false,flip:s==='r'});}
function callout(t,c){const s=el.querySelector('#stg');if(!s)return;const d=document.createElement('div');d.className='callout';d.style.color=c||'#fff';d.textContent=t;s.appendChild(d);T(()=>d.remove(),1200);}
function ask(){if(!st)return;if(st.qi>=st.qs.length||st.round>=20)return end(st.hp[0]>=st.hp[1]);
 const q=st.qs[st.qi++];st.round++;st.q=q;st.ai=q.opts.indexOf(q.a);st.t0=Date.now();st.busy=false;const ap=el.querySelector('#ap');
 ap.innerHTML='<div class="row" style="justify-content:space-between"><span class="sm-t mut">Round '+st.round+(q.day?' · Day '+q.day:'')+'</span><span class="sm-t mut">'+(st.combo>=2?'Combo '+st.combo+' · ':'')+'Energy '+st.en+'/5</span></div><div class="qtxt" style="margin:6px 0 4px">'+esc(q.q)+'</div><div class="atime"><i id="tb" style="width:100%"></i></div><div class="opts">'+q.opts.map((o,j)=>'<button class="opt" data-j="'+j+'"><span class="l">'+'ABCD'[j]+'</span><span>'+esc(o)+'</span></button>').join('')+'</div><div class="alog" id="lg" style="margin-top:10px"></div>';
 ap.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(+b.dataset.j));
 const tb=ap.querySelector('#tb'),lim=st.tr.time*1000;
 st.cpuT=rnd(st.L.t[0],st.L.t[1])*(st.tr.time/12)*1000;st.cpuOk=Math.random()<st.L.acc;
 const iv=setInterval(()=>{if(!st||st.busy){clearInterval(iv);return;}const left=Math.max(0,1-(Date.now()-st.t0)/lim);tb.style.width=(left*100)+'%';tb.style.backgroundPosition=(100-left*100)+'% 0';if(left<=0){clearInterval(iv);answer(-1);}},100);timers.push(iv);}
function answer(j){if(!st||st.busy)return;st.busy=true;const q=st.q,sec=(Date.now()-st.t0)/1000,ok=j===st.ai,lim=st.tr.time;
 st.items.push({day:q.day,k:q.k,ok,sec:Math.round(sec*10)/10});
 el.querySelectorAll('#ap .opt').forEach((b,k)=>{b.disabled=true;if(k===st.ai)b.classList.add('ok');if(k===j&&!ok)b.classList.add('no');});
 const lg=el.querySelector('#lg');
 if(ok){SFX.ok();st.combo++;st.best=Math.max(st.best,st.combo);st.en=Math.min(5,st.en+1);}else{SFX.no();st.combo=0;}
 const speedF=sec<lim/3?1:sec<lim*2/3?.85:.7;
 const pFirst=ok&&(sec*1000<st.cpuT||!st.cpuOk);
 const seq=[];
 if(ok){let mv=0,base=15;if(st.en>=5){mv=2;base=34;st.en=0;}else if(st.combo>=3){mv=1;base=22;}const dmg=Math.round(base*speedF+rnd(0,3));seq.push(['l',mv,dmg,speedF===1&&mv<2?'Fast answer!':'']);}
 if(st.cpuOk){const dmg=Math.round(rnd(st.L.dmg[0],st.L.dmg[1])*(ok?1:1.15));seq.push(['r',Math.random()<.25?1:0,dmg,'']);}
 else if(!ok)seq.push(['r',0,Math.round(rnd(st.L.dmg[0],st.L.dmg[1])),'']);
 if(!pFirst&&seq.length===2)seq.reverse();
 lg.innerHTML=ok?'<b style="color:#15803D">Correct!</b> '+esc(q.why||''):'<b style="color:#B91C1C">'+(j<0?'Time up.':'Not quite.')+'</b> The answer is <b>'+esc(q.a)+'</b>. '+esc(q.why||'');
 if(!seq.length){T(ask,1600);return;}
 let t=ok?500:1200;seq.forEach(s=>{T(()=>attack(s[0],s[1],s[2],s[3]),t);t+=1500;});
 T(()=>{if(!st)return;if(st.hp[1]<=0)return end(true);if(st.hp[0]<=0)return end(false);setHud();ask();},t+300);}
function attack(side,mv,dmg,note){if(!st)return;const stg=el.querySelector('#stg');if(!stg)return;const A=side==='l'?st.me:st.rv,D=side==='l'?'r':'l',fa=el.querySelector('#f'+side),fd=el.querySelector('#f'+D);
 if(st.hp[0]<=0||st.hp[1]<=0)return;
 mood(side,'attack');fa.classList.remove('idle');fa.classList.add('lunge');
 callout(A.moves[mv]+(note?' · '+note:''),mv===2?'#FDE68A':'#fff');
 const W=stg.clientWidth;
 if(mv===2){SFX.big();const f=document.createElement('div');f.className='flash';f.style.background='radial-gradient(circle,'+A.glow+',transparent 70%)';stg.appendChild(f);T(()=>f.remove(),600);}else SFX.zap();
 const b=document.createElement('div');b.className='beam';const x1=side==='l'?W*.26:W*.28,len=W*.46;b.style.left=x1+'px';b.style.width=len+'px';b.style.transformOrigin=side==='l'?'left center':'right center';
 b.style.background='linear-gradient(90deg,'+(side==='l'?'transparent,'+A.glow+',#fff':'#fff,'+A.glow+',transparent')+')';b.style.boxShadow='0 0 24px '+A.glow+',0 0 48px '+A.glow;if(mv>=1)b.style.height=mv===2?'34px':'22px';
 stg.appendChild(b);requestAnimationFrame(()=>b.classList.add('go'));
 T(()=>{b.remove();SFX.hit();const di=side==='l'?1:0;st.hp[di]=Math.max(0,st.hp[di]-dmg);setHud();
  fd.classList.remove('idle');fd.classList.add('hit');mood(D,st.hp[di]<=0?'faint':'hit');
  const bu=document.createElement('div');bu.className='burst';bu.style.background='radial-gradient(circle,#fff,'+A.glow+' 40%,transparent 70%)';bu.style.left=(D==='r'?W*.72:W*.12)+'px';bu.style.bottom='28%';stg.appendChild(bu);T(()=>bu.remove(),650);
  const d=document.createElement('div');d.className='dmg';d.textContent='−'+dmg;d.style.left=(D==='r'?W*.74:W*.16)+'px';d.style.top='22%';stg.appendChild(d);T(()=>d.remove(),1000);
  if(side==='l')st.xp+=Math.round(dmg/2);
 },420);
 T(()=>{if(!fa||!fd)return;fa.classList.remove('lunge');fa.classList.add('idle');fd.classList.remove('hit');const di=side==='l'?1:0;
  if(st&&st.hp[di]>0){fd.classList.add('idle');mood(D,'idle');}else{fd.classList.add('faint');}if(st&&st.hp[side==='l'?0:1]>0)mood(side,'idle');},1100);}
function end(win){if(!st)return;const s=st;stop();const VD=ctx.vedyons;const c=s.items.filter(x=>x.ok).length,n=s.items.length;
 const xp=s.xp+(win?80:20);win?SFX.win():SFX.lose();
 ctx.save({win,items:s.items,xp,combo:s.best,track:sel.track,day:sel.day,vedyon:s.me.id});
 el.innerHTML='<div class="card ar-res"><span class="kick">'+(win?'Victory':'Battle over')+'</span><div class="duo"><span class="'+(win?'':'lose')+'">'+VD.svg(s.me,{mood:win?'happy':'faint',glyphs:false})+'</span><span class="'+(win?'lose':'')+'">'+VD.svg(s.rv,{mood:win?'faint':'happy',glyphs:false,flip:true})+'</span></div>'+
 '<h2 style="font-size:32px">'+(win?esc(s.me.name)+' wins the battle!':esc(s.rv.name)+' won this time')+'</h2><p class="mut">'+(win?'Your Maths powered every attack.':'Faster, surer answers will turn it around. Try again!')+'</p>'+
 '<div class="grid g4" style="margin-top:14px;text-align:left"><div class="card stat"><b>'+c+' / '+n+'</b><span>Right answers</span></div><div class="card stat"><b>'+(n?Math.round(c/n*100):0)+'%</b><span>Accuracy</span></div><div class="card stat"><b>'+s.best+'</b><span>Best combo</span></div><div class="card stat"><b>+'+xp+'</b><span>XP earned</span></div></div>'+
 '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn" id="ag">Battle again</button><button class="btn gh" id="ch">Change Vedyon</button></div></div>';
 el.querySelector('#ag').onclick=()=>battle();el.querySelector('#ch').onclick=()=>pickScreen();}
window.MMA={mount,stop};
})();
