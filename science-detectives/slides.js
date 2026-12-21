/* VEDYA Science Detectives class slides (slides.html?c=7&d=2): interactive deck for teachers to share on screen.
   Hook, case with pictures, predict poll, clue reveals, live lab, Vedyon strike, fun round game on the day's topic
   with how-to-run steps, writing desk with model answers, one quiz question per slide, notebook and close. */
{
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=new URLSearchParams(location.search),C=+P.get('c')||7,DN=+P.get('d')||1;
let STUDENT=P.get('v')==='s';
const VN={jugnu:'Jugnu',jyotirix:'Jyotirix',mahajyoti:'Mahajyoti',leafu:'Leafu',chlorovyn:'Chlorovyn',vanadhira:'Vanadhira',ionu:'Ionu',ionyx:'Ionyx',rasayanox:'Rasayanox',prismi:'Prismi',prismara:'Prismara',prakashara:'Prakashara',terru:'Terru',terrakhan:'Terrakhan',bhoomikhan:'Bhoomikhan',vyomu:'Vyomu',vyomika:'Vyomika',brahmandika:'Brahmandika'};
const LINES={bio:['leafu','chlorovyn','vanadhira'],chem:['ionu','ionyx','rasayanox'],phys:['prismi','prismara','prakashara'],space:['vyomu','vyomika','brahmandika']};
const STAGE={6:0,7:1,8:1,9:2};
const GLITCH='<svg viewBox="0 0 200 170" aria-hidden="true"><g class="gl-body"><path d="M40 120 L28 70 L52 40 L88 22 L132 26 L166 52 L176 96 L160 132 L118 150 L70 148 Z" fill="#6D28D9" stroke="#C084FC" stroke-width="4"/><path d="M50 100 h30 M120 112 h34 M64 60 h22 M140 74 h18" stroke="#22D3EE" stroke-width="4" opacity=".7"/><circle cx="80" cy="84" r="16" fill="#fff"/><circle cx="128" cy="84" r="16" fill="#fff"/><circle cx="84" cy="88" r="7" fill="#1A0F3D"/><circle cx="124" cy="80" r="7" fill="#1A0F3D"/><path d="M78 122 q12 -8 24 0 q12 8 24 0" stroke="#FBBF24" stroke-width="4" fill="none"/></g></svg>';
const IC={prev:'<path d="M15 18l-6-6 6-6"/>',next:'<path d="M9 18l6-6-6-6"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',notes:'<path d="M6 3h9l4 4v14H6z"/><path d="M9 13h7M9 17h5"/>',down:'<path d="M12 5v14M5 12l7 7 7-7"/><path d="M4 21h16"/>',back:'<path d="M19 12H5M12 19l-7-7 7-7"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',sound:'<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7"/>'};
const I=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[n]+'</svg>';
let SND=false,AC=null;
const tone=(f,d,t,v,s)=>{if(!SND)return;try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.type=t||'sine';o.frequency.value=f;if(s)o.frequency.exponentialRampToValueAtTime(s,AC.currentTime+d);g.gain.setValueAtTime(v||.07,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}};
const sfx={click:()=>tone(660,.08,'triangle'),right:()=>{tone(523,.12,'triangle');setTimeout(()=>tone(784,.18,'triangle'),110)},wrong:()=>tone(180,.25,'sawtooth',.05),win:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.25,'sine',.06),i*90)),boom:()=>{tone(90,.5,'square',.08,40);setTimeout(()=>tone(880,.25,'triangle',.07),350)},whoosh:()=>tone(1200,.5,'sawtooth',.04,120),tick:()=>tone(1000,.05,'square',.03)};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* how to run each kind of game with the whole class */
const HOWTO={
 mythfact:['Read each statement aloud.','Everyone shows thumbs up for fact or thumbs down for myth.','Pick one student to tap the answer and another to give the reason.'],
 sort:['Split the class into two teams.','Teams take turns: the team calls the bin, one student drags the item.','A wrong drop passes the turn to the other team.'],
 match:['Read the terms aloud and give the class 20 seconds to think.','Students call out pairs by name; one student joins them on screen.','Ask why each pair belongs together before moving on.'],
 sequence:['Show the jumbled steps and let pairs agree on the order for one minute.','Take the order from one pair and set it on screen.','Check together and ask what would happen if two steps were swapped.'],
 rapidfire:['Play as a class race against the clock.','Students write the answer letter on paper or raise fingers for A to D.','Tap the answer most hands show, then discuss any question that split the class.'],
 oddone:['Show each group of four and count down from five.','Students shout the odd one out; tap it on screen.','Ask one student to explain the rule that the other three share.'],
 spoterror:['Read each line aloud slowly.','Students raise a hand when they hear the wrong word.','The first correct student fixes it and says why.'],
 battle:['Divide the class into two Vedyon teams.','Teams answer in turns; every right answer powers the Vedyon attack.','Keep score on the board and let the losing team answer the last question.']
};
const ARENA_TIP='After class, students can practise in the Game Arena on their dashboard: Myth Busters, Clue Match, Rapid Fire Lab and Vedyon Battle for their class.';

let D,day,slides=[],cur=0,mounted=[];
const unmount=()=>{mounted.forEach(m=>{try{m.destroy()}catch(e){}});mounted=[]};
const head=(k,t)=>'<div class="sh2"><span class="lg"><img src="img/vedya-logo.webp" alt="VEDYA"></span><div><div class="k">'+esc(k)+'</div><h2>'+esc(t)+'</h2></div><div class="cd">Science Detectives<br>Class '+C+' · Day '+DN+'</div></div>';
const vimg=k=>'<img src="img/'+k+'.webp" alt="'+esc(VN[k]||'')+'">';
function labxOverlay(k){const x=(window.SD_LABX||{})[k];if(!x)return;const o=document.createElement('div');o.className='lxo';
  o.innerHTML='<div class="w"><div class="t"><span style="flex:1">'+esc(x.t)+'</span><button class="btn gh sm" id="lxf">Full screen</button><button class="btn gh sm" id="lxc">Close</button></div><iframe src="labx.html#'+esc(k)+'" title="'+esc(x.t)+'" allow="fullscreen"></iframe></div>';
  document.body.appendChild(o);$('#lxc',o).onclick=()=>o.remove();$('#lxf',o).onclick=()=>{const f=$('iframe',o);try{f.requestFullscreen()}catch(e){}}}

function build(){
  const d=day,v=d.v,T=d.teacher||{},S=[];
  const add=(kind,notes,render,dark,bg,story)=>S.push({kind,notes,render,dark,bg,story});
  const CAST=['Chief Anvesha','Kabir','Meher','Ishaan'];
  add('Title',T.flow,el=>{el.innerHTML='<div class="title-s"><div><div class="lgw"><img src="img/vedya-logo.webp" alt="VEDYA"></div><div class="kk">Science Detectives · Class '+C+' · Day '+DN+' of 15</div><h1>'+esc(d.case)+'</h1><div class="tp">'+esc(d.topic)+'</div><div class="vp">Vedyon partner: '+esc(VN[v]||v)+'</div></div><div class="im">'+vimg(v)+'</div></div>'},true,'bg-title');
  add('Hook','Read the story aloud like a mystery. Pause before the last line and ask the class what they think is going on.',(el)=>{el.innerHTML=head(d.review?(d.grand?'Grand case':'Case review'):'Case file '+DN,'The case opens')+'<div class="body"><div class="col big">'+d.hook.map(t=>'<p style="margin:0">'+esc(t)+'</p>').join('')+'</div><div class="pic">'+vimg('jugnu')+'</div></div>'});
  add('Myth','Take a quick hands-up vote and tap the counters. Do not tell them the answer yet.',el=>{el.innerHTML=head('The Glitchling strikes','True or false?')+'<div class="body"><div class="glitch" style="flex:1;min-height:0"><div class="gwrap">'+GLITCH+'<div class="myth" style="font-size:clamp(22px,2.6vw,40px)">\u201C'+esc(d.myth)+'.\u201D</div><small>Hands up: who believes it?</small></div></div><div class="col" style="justify-content:center"><div class="lbl">Class vote</div><div class="poll"><button data-p="t">True<b>0</b></button><button data-p="f">False<b>0</b></button></div><p class="mid" style="color:#3A4A6B">Tap a button once for each hand. We will check the vote at the Vedyon strike.</p></div></div>';
    $$('.poll button',el).forEach(b=>b.onclick=()=>{const n=$('b',b);n.textContent=+n.textContent+1;sfx.tick()})});
  if(!d.review){
    const pr=d.predict;
    add('Predict','Let students pick, then tap their choice to reveal.',el=>{el.innerHTML=head('Predict first',pr.q)+'<div class="body"><div class="col"><div class="opts2">'+pr.o.map((o,j)=>'<button data-j="'+j+'"><i>'+'ABCD'[j]+'</i>'+esc(o)+'</button>').join('')+'</div><div class="fb2" id="pf"></div></div><div class="pic">'+vimg(v)+'</div></div>';
      $$('.opts2 button',el).forEach(b=>b.onclick=()=>{const j=+b.dataset.j;$$('.opts2 button',el).forEach(x=>{if(+x.dataset.j===pr.a)x.classList.add('right')});if(j!==pr.a)b.classList.add('wrong');(j===pr.a?sfx.right:sfx.wrong)();$('#pf',el).textContent=(pr.e||[])[j]||''})});
    d.clues.forEach((cl,i)=>add('Clue '+(i+1),i===0?T.watch:'',el=>{
      el.innerHTML=head('Clue '+(i+1)+' of '+d.clues.length,cl.h.replace(/^Clue \d+:\s*/,''))+'<div class="body"><button class="seal" id="sl"><img src="img/jugnu.webp" alt="">Open clue '+(i+1)+'<span class="mid" style="color:#3A4A6B">\u201CJugnu, use Spotlight!\u201D</span></button></div>';
      $('#sl',el).onclick=()=>{sfx.whoosh();$('.body',el).innerHTML='<div class="col reveal"><div class="tile b big">'+esc(cl.t)+'</div></div><div class="pic">'+vimg(v)+'</div>'}}));
    const lab=d.lab,ex=((window.SD_LABX_MAP||{})[C]||{})[DN]||[];
    add('Lab','Run the lab on screen and let students tell you what to press next. '+(ex.length?'Extra chemistry experiments are under the lab.':''),el=>{
      el.innerHTML=head('Detective lab',lab.title)+'<div class="body" style="flex-direction:column"><div class="mid"><b style="color:#1D4ED8">Aim:</b> '+esc(lab.aim||'')+'</div><div class="dk dkp"><div id="lw"></div></div>'+(ex.length?'<div class="tile b"><div class="lbl">More experiments for this case</div><div class="chips2">'+ex.map(k=>'<button class="btn gh sm" data-lx="'+k+'">'+esc(SD_LABX[k].t)+'</button>').join('')+'</div></div>':'')+'</div>';
      if(window.SDLabs)mounted.push(SDLabs.mount($('#lw',el),lab,{sfx,vedyon:{key:v,name:VN[v],img:'img/'+v+'.webp'},cmd:d.cmd,myth:d.myth,onDone(){}}));
      $$('[data-lx]',el).forEach(b=>b.onclick=()=>labxOverlay(b.dataset.lx))});
    add('Strike','Ask one student to read the command aloud, then press it. Compare with the class vote.',el=>{
      el.innerHTML=head('Vedyon strike','Bust the myth')+'<div class="body"><div class="col" style="justify-content:center"><button class="cmdbtn" id="cm" style="font-size:clamp(18px,2vw,28px)"><img src="img/'+v+'.webp" alt=""><b>\u201C'+esc(d.cmd)+'\u201D</b></button><div class="tile g" id="cn" style="display:none"><div class="lbl">In daily life</div><div class="mid">'+esc(d.strike.connect)+'</div></div></div><div class="glitch" id="gl" style="flex:1"><div class="comet"></div><div class="gwrap">'+GLITCH+'<div class="myth">\u201C'+esc(d.myth)+'.\u201D</div></div><div class="stamp" style="font-size:clamp(15px,1.6vw,24px)">'+esc(d.strike.bust)+'</div></div></div>';
      $('#cm',el).onclick=()=>{const g=$('#gl',el);g.classList.remove('busted');void g.offsetWidth;g.classList.add('busted');sfx.whoosh();setTimeout(sfx.boom,550);$('#cn',el).style.display=''}});
  }else{
    const rc=d.recap||[];
    for(let i=0;i<rc.length;i+=2)add('Recap','Ask a different student to retell each case in one line before you show it.',el=>{
      el.innerHTML=head('What we cracked','Case recap')+'<div class="body">'+rc.slice(i,i+2).map(r=>'<div class="col"><div class="tile b"><div class="lbl">'+esc(r.h)+'</div><div class="mid">'+esc(r.t)+'</div></div></div>').join('')+'</div>'});
  }
  const g=d.game;
  if(g&&g.type){
    add('Fun round','Keep it to about five minutes. '+(HOWTO[g.type]||[]).join(' '),el=>{
      el.innerHTML=head('Fun round · '+esc(g.title||'Game'),'Game time: '+(g.title||'Play together'))+'<div class="body"><div class="tile y howto" style="flex:none;width:clamp(200px,24vw,340px)"><div class="lbl">How to play in class</div><div class="mid">'+esc(g.intro||'')+'</div><ol class="mid">'+(HOWTO[g.type]||[]).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><p style="color:#3A4A6B;margin:8px 0 0">Time: about 5 minutes.</p></div><div class="dk dkp"><div id="gw"></div></div></div>';
      const pool=shuffle([].concat(...D.slice(0,DN).map(x=>x.quiz)));
      const k=LINES[{bio:'bio',chem:'chem'}[g.line]||'space'][STAGE[C]];
      if(window.SDGames)mounted.push(SDGames.mount($('#gw',el),g,{sfx,vedyon:{key:v,name:VN[v],img:'img/'+v+'.webp'},cmd:d.cmd,myth:d.myth,pool,onDone(){sfx.win()}}))});
  }
  const W=d.write,items=W.reasons.map(x=>['Give reason',x,2]).concat(W.short.map(x=>['Short answer',x,2]),[['Explain',W.explain,3]]);
  for(let i=0;i<items.length;i+=3)add('Writing desk',T.marking,el=>{
    el.innerHTML=head('Writing desk','Write like a detective')+'<div class="body"><div class="col">'+items.slice(i,i+3).map(([t,x,m],j)=>'<div class="wq2"><div class="q mid">'+(i+j+1)+'. '+esc(x.q)+' <span style="color:#3A4A6B;font-weight:500">('+t+', '+m+' marks)</span></div><button class="btn gh sm">Show model answer</button><div class="m mid">'+esc(x.model)+'<div class="kw">Key words: '+esc(x.keys.join(', '))+'</div></div></div>').join('')+'</div></div>';
    $$('.wq2 button',el).forEach(b=>b.onclick=()=>{b.parentNode.classList.toggle('open');b.textContent=b.parentNode.classList.contains('open')?'Hide model answer':'Show model answer'})});
  d.quiz.forEach((q,i)=>add('Quiz '+(i+1),'Answer: '+'ABCD'[q.a]+'. '+(q.e||''),el=>{
    const part=d.review?(d.grand?'Grand case test':'Review test'):(i<5?'Case quiz · Part A':'Case quiz · Part B');
    el.innerHTML=head(part+' · Question '+(i+1)+' of '+d.quiz.length,q.q)+'<div class="body"><div class="col"><div class="opts2">'+q.o.map((o,j)=>'<button data-j="'+j+'"><i>'+'ABCD'[j]+'</i>'+esc(o)+'</button>').join('')+'</div><div class="fb2"></div></div></div>';
    $$('.opts2 button',el).forEach(b=>b.onclick=()=>{const j=+b.dataset.j;$$('.opts2 button',el).forEach(x=>{if(+x.dataset.j===q.a)x.classList.add('right')});if(j!==q.a)b.classList.add('wrong');(j===q.a?sfx.right:sfx.wrong)();$('.fb2',el).textContent=q.e||''})}));
  const H=d.home;
  add('Notebook','Show this slide at the end and send the homework PDF on the class WhatsApp group.',el=>{
    el.innerHTML=head('Homework',H?'Detective Notebook':'Before the next case')+'<div class="body">'+(H?'<div class="col mid"><ol style="margin:0 0 0 22px;padding:0">'+H.steps.map(s=>'<li style="margin:4px 0">'+esc(s)+'</li>').join('')+'</ol><div class="tile b"><div class="lbl">Write in your notebook</div>'+esc(H.record)+'</div></div><div class="col" style="flex:none;width:clamp(200px,26vw,360px)"><div class="tile"><div class="lbl">Kit</div><div class="mid">'+H.kit.map(esc).join('<br>')+'</div></div><div class="tile y"><div class="lbl">Safety</div>'+esc(H.safety)+'</div></div>':'<div class="col big"><p>Revise the class notes for every case so far.</p><p>Finish the writing desk answers in your notebook.</p><p>Play your class games in the Game Arena.</p></div>')+'</div>'});
  add('Close',ARENA_TIP,el=>{el.innerHTML='<div class="title-s"><div><div class="lgw"><img src="img/vedya-logo.webp" alt="VEDYA"></div><h1>'+(d.grand?'You are a Science Detective':'Case closed')+'</h1><div class="tp" style="color:#C9D6FF;font-weight:500">Great detective work today. Practise in the Game Arena on your dashboard: Myth Busters, Clue Match, Rapid Fire Lab and Vedyon Battle.</div></div><div class="im">'+vimg(v)+'</div></div>'},true);
  return S;
}
const SCENE={Title:['bg-title',''],Hook:['bg-night','Jugnu lights the portal at the Bureau of Science Detectives.'],Myth:['bg-glitch','Lord Bhram\u2019s Glitchling has spread a myth across the city.'],
  Predict:['bg-board','Chief Anvesha asks the team for a first guess.'],Clue:['bg-file',''],Lab:['bg-lab','Meher opens the Bureau lab to test the clues.'],Strike:['bg-energy','Ishaan gives the command. Time to bust the myth.'],
  Recap:['bg-file','The team reopens the case board to review every case.'],'Fun round':['bg-fun','Training break: the team plays to lock in today\u2019s clues.'],'Writing desk':['bg-notebook','Every detective writes a report for the case file.'],
  Quiz:['bg-quiz','Chief Anvesha checks the case file, one question at a time.'],Notebook:['bg-home','Your mission at home: a Detective Notebook experiment.'],Close:['bg-title','']};
const CAST=['Kabir','Meher','Ishaan','Chief Anvesha'];
function show(i){
  cur=Math.max(0,Math.min(slides.length-1,i));unmount();
  const s=slides[cur],el=$('#slide'),key=s.kind.replace(/ \d+$/,''),sc=SCENE[key]||['',''];
  const dark=s.dark||key==='Hook'||key==='Myth';
  el.className='slide '+sc[0]+(dark?' dark':'');el.innerHTML='';s.render(el);
  let story=sc[1];if(key==='Clue'){const n=+s.kind.split(' ')[1];story=CAST[(n-1)%4]+' pins clue '+n+' on the case board.'}
  const h=$('.sh2',el);if(h&&story)h.insertAdjacentHTML('afterend','<div class="story2">'+esc(story)+'</div>');

  $('#cnt').textContent=(cur+1)+' / '+slides.length;$('#prog').style.width=((cur+1)/slides.length*100)+'%';
  $('#tn').innerHTML='<b>Teacher note · '+esc(s.kind)+'</b><br>'+esc(s.notes||'No extra note for this slide.');
  $('#pv').disabled=cur===0;$('#nx').disabled=cur===slides.length-1;
  history.replaceState(null,'','#'+(cur+1));
}
function start(){
  day=D[DN-1];if(!day){$('#slide').innerHTML='<div class="gate">This day was not found.</div>';return}
  document.title='Class '+C+' Day '+DN+' slides | VEDYA Science Detectives';
  slides=build();
  const M=((window.SD_MATERIAL||{})[C])||{},nn=String(DN).padStart(2,'0'),base='material/class-'+C+'/day-'+nn;
  const dlp=M['day-'+nn+'-slides.pptx']!=null?'<a class="nb2" href="'+base+'-slides.pptx" download>'+I('down')+'PPT</a>':'';
  const dlf=M['day-'+nn+'-slides.pdf']!=null?'<a class="nb2" href="'+base+'-slides.pdf" download>'+I('down')+'PDF</a>':'';
  if(STUDENT){$('#bar').innerHTML='<a class="nb2" href="dashboard.html#home" title="Back to my dashboard">'+I('back')+'</a><span class="ttl">'+esc(day.case)+'</span><button class="nb2" id="pv" aria-label="Previous slide">'+I('prev')+'</button><span class="cnt" id="cnt"></span><button class="nb2" id="nx" aria-label="Next slide">'+I('next')+'</button><button class="nb2" id="sd" aria-pressed="false">'+I('sound')+'</button><button class="nb2" id="fs">'+I('full')+'Full screen</button>';
    document.body.classList.add('student')}else
  $('#bar').innerHTML='<a class="nb2" href="teacher.html#material-'+C+'" title="Back to course material">'+I('back')+'</a><span class="ttl">'+esc(day.case)+'</span><button class="nb2" id="pv" aria-label="Previous slide">'+I('prev')+'</button><span class="cnt" id="cnt"></span><button class="nb2" id="nx" aria-label="Next slide">'+I('next')+'</button><button class="nb2" id="nt" aria-pressed="false">'+I('notes')+'Notes</button><button class="nb2" id="sd" aria-pressed="false">'+I('sound')+'</button>'+dlp+dlf+'<button class="nb2" id="fs">'+I('full')+'Full screen</button>';
  $('#pv').onclick=()=>show(cur-1);$('#nx').onclick=()=>show(cur+1);
  if($('#nt'))$('#nt').onclick=()=>{document.body.classList.toggle('notes');$('#nt').setAttribute('aria-pressed',document.body.classList.contains('notes'))};
  $('#sd').onclick=()=>{SND=!SND;$('#sd').setAttribute('aria-pressed',SND);sfx.click()};
  $('#fs').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
  document.addEventListener('keydown',e=>{if(/input|textarea|select/i.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='PageDown')show(cur+1);else if(e.key==='ArrowLeft'||e.key==='PageUp')show(cur-1);else if((e.key==='n'||e.key==='N')&&$('#nt'))$('#nt').click()});
  show((+location.hash.slice(1)||1)-1);
}
function load(){const s=document.createElement('script');s.src='content/c'+C+'.js';s.onload=()=>{D=(window.SDC||{})[C];start()};s.onerror=()=>{$('#slide').innerHTML='<div class="gate">Could not load this class. Check your connection.</div>'};document.head.appendChild(s)}
/* teachers only on vedya.live; the preview opens directly */
if(window.SDS&&SDS.LIVE){SDS.onUser(u=>{if(u){STUDENT=u.role!=='teacher';load()}else $('#slide').innerHTML='<div class="gate"><h2>Please sign in</h2><p>Open the class slides from your Science Detectives dashboard or the teacher area.</p><a class="btn" href="index.html">Student login</a> <a class="btn gh" href="teacher.html">Teacher area</a></div>'})}
else load();
window.SDDeck={show:i=>show(i),count:()=>slides.length,get cur(){return cur}};
}
