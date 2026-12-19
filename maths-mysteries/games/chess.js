/* VEDYA Maths Mysteries · Maths Chess
   Answer the question right to make your move. A wrong answer passes the turn.
   Checkmate wins. When the clock or the questions run out, the side with more material wins. */
(function(){
const VAL={p:1,n:3,b:3,r:5,q:9,k:0};
const GLY={k:'\u265A',q:'\u265B',r:'\u265C',b:'\u265D',n:'\u265E',p:'\u265F'};
const START=['rnbqkbnr','pppppppp','........','........','........','........','PPPPPPPP','RNBQKBNR'];
let T=[],st=null;
function stop(){T.forEach(t=>{clearTimeout(t);clearInterval(t);});T=[];}
const isW=c=>c!=='.'&&c===c.toUpperCase();
const side=c=>c==='.'?0:(isW(c)?1:-1);
function moves(b,who){const out=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(side(p)!==who)continue;const t=p.toLowerCase();
 const add=(rr,cc)=>{if(rr<0||rr>7||cc<0||cc>7)return false;const q=b[rr][cc];if(side(q)===who)return false;out.push([r,c,rr,cc]);return q==='.';};
 if(t==='p'){const d=who===1?-1:1,s0=who===1?6:1;if(b[r+d]&&b[r+d][c]==='.'){out.push([r,c,r+d,c]);if(r===s0&&b[r+2*d][c]==='.')out.push([r,c,r+2*d,c]);}
  [-1,1].forEach(k=>{const q=b[r+d]&&b[r+d][c+k];if(q&&q!=='.'&&side(q)===-who)out.push([r,c,r+d,c+k]);});}
 else if(t==='n')[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(d=>add(r+d[0],c+d[1]));
 else if(t==='k')[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]].forEach(d=>add(r+d[0],c+d[1]));
 else{const dirs=t==='r'?[[1,0],[-1,0],[0,1],[0,-1]]:t==='b'?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
  dirs.forEach(d=>{let rr=r+d[0],cc=c+d[1];while(add(rr,cc)){rr+=d[0];cc+=d[1];}});}}
 return out;}
function apply(b,m){const n=b.map(x=>x.slice());const p=n[m[0]][m[1]];n[m[2]][m[3]]=p;n[m[0]][m[1]]='.';if(p==='P'&&m[2]===0)n[m[2]][m[3]]='Q';if(p==='p'&&m[2]===7)n[m[2]][m[3]]='q';return n;}
function inCheck(b,who){let kr=-1,kc=-1;const K=who===1?'K':'k';for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c]===K){kr=r;kc=c;}if(kr<0)return true;return moves(b,-who).some(m=>m[2]===kr&&m[3]===kc);}
const legal=(b,who)=>moves(b,who).filter(m=>!inCheck(apply(b,m),who));
function mat(b){let s=0;for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(p!=='.')s+=VAL[p.toLowerCase()]*side(p);}return s;}
function evalB(b){let s=mat(b);for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(p==='p')s-=r*.04;if(p==='P')s+=(7-r)*.04;if((p==='n'||p==='N')&&r>1&&r<6&&c>1&&c<6)s+=side(p)*.15;}return s;}
function ai(b){const ms=legal(b,-1);if(!ms.length)return null;let best=null,bv=Infinity;
 ms.forEach(m=>{const n=apply(b,m),rep=legal(n,1);let v;if(!rep.length)v=inCheck(n,1)?-999:0;else{v=-Infinity;rep.forEach(r2=>{const e=evalB(apply(n,r2));if(e>v)v=e;});}v+=Math.random()*.6;if(v<bv){bv=v;best=m;}});return best;}
function mount(el,o){stop();st={b:START.map(r=>r.split('')),turn:'q',sel:null,targets:[],t:0,n:0,max:14,done:false,last:null,msg:'Answer the question to make your first move. You play the light pieces.'};
 const t0=Date.now();T.push(setInterval(()=>{st.t=Math.floor((Date.now()-t0)/1000);const left=Math.max(0,o.limit-st.t);o.clock(left);if(!left&&!st.done)end('time');},1000));
 function end(why){if(st.done)return;st.done=true;stop();const m=mat(st.b),win=why==='mate'?true:why==='mated'?false:m>0;
  st.msg=why==='mate'?'Checkmate. You win the game.':why==='mated'?'Checkmate. The Vedyon AI wins this time.':why==='stale'?'Stalemate. '+(win?'You are ahead on material, so you win.':'Material decides: no win this time.'):(why==='time'?'Time is up. ':'All questions used. ')+(m>0?'You are ahead by '+m+' points, so you win.':m<0?'The AI is ahead by '+(-m)+' points.':'Material is level. Win by being ahead next time.');
  draw();T.push(setTimeout(()=>o.end({win,t:st.t}),1800));}
 function aiTurn(){st.turn='ai';draw();T.push(setTimeout(()=>{const m=ai(st.b);if(!m){end(inCheck(st.b,-1)?'mate':'stale');return;}st.b=apply(st.b,m);st.last=m;
  if(!legal(st.b,1).length){end(inCheck(st.b,1)?'mated':'stale');return;}if(st.n>=st.max){end('q');return;}st.turn='q';st.msg=inCheck(st.b,1)?'Check. Answer right to get out of it.':'Your turn. Answer to move.';draw();},650));}
 function draw(){const b=st.b,m=mat(b);let h='<div class="chw"><div class="chb" role="grid" aria-label="Chess board">';
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c],dark=(r+c)%2,tg=st.targets.some(x=>x[2]===r&&x[3]===c),sl=st.sel&&st.sel[0]===r&&st.sel[1]===c,lm=st.last&&((st.last[0]===r&&st.last[1]===c)||(st.last[2]===r&&st.last[3]===c));
   h+='<button class="csq'+(dark?' d':'')+(tg?' tg':'')+(sl?' sl':'')+(lm?' lm':'')+'" data-r="'+r+'" data-c="'+c+'" aria-label="'+'abcdefgh'[c]+(8-r)+'">'+(p!=='.'?'<span class="pc '+(isW(p)?'w':'b')+'">'+GLY[p.toLowerCase()]+'\uFE0E</span>':'')+'</button>';}
  h+='</div><div class="chs"><div class="chm"><span>Material</span><b class="'+(m>0?'okt':m<0?'not':'')+'">'+(m>0?'+':'')+m+'</b><span>Question '+Math.min(st.n+(st.turn==='q'?1:0),st.max)+' of '+st.max+'</span></div><p class="chmsg">'+o.esc(st.msg)+'</p><div id="chq"></div></div></div>';
  el.innerHTML=h;el.querySelectorAll('.csq').forEach(s=>s.onclick=()=>tap(+s.dataset.r,+s.dataset.c));
  if(st.turn==='q'&&!st.done)ask();}
 function ask(){const q=o.question(),qt=Date.now(),box=el.querySelector('#chq');if(!q){st.turn='move';st.msg='Make your move.';draw();return;}
  box.innerHTML='<div class="gqq">'+o.esc(q.q)+'</div><div class="gopts">'+q.opts.map((x,j)=>'<button data-j="'+j+'">'+o.esc(x)+'</button>').join('')+'</div><div class="gfb"></div>';
  box.querySelectorAll('button').forEach(bt=>bt.onclick=()=>{const ok=q.opts[+bt.dataset.j]===q.a;st.n++;o.answered({k:q.k,ok,sec:Math.round((Date.now()-qt)/1000)});
   box.querySelectorAll('button').forEach(x=>{x.disabled=true;if(q.opts[+x.dataset.j]===q.a)x.classList.add('right');});if(!ok)bt.classList.add('wrong');
   if(ok){st.turn='move';st.msg='Correct. Tap one of your pieces, then tap where it should go.';T.push(setTimeout(draw,600));}
   else{box.querySelector('.gfb').innerHTML='<b class="not">Not this time.</b> '+o.esc(q.why||'')+' You lose this turn.';st.turn='wait';T.push(setTimeout(()=>{if(st.n>=st.max){end('q');return;}aiTurn();},2200));}});}
 function tap(r,c){if(st.turn!=='move'||st.done)return;const p=st.b[r][c];
  if(st.sel){const mv=st.targets.find(x=>x[2]===r&&x[3]===c);if(mv){st.b=apply(st.b,mv);st.last=mv;st.sel=null;st.targets=[];
    if(!legal(st.b,-1).length){draw();end(inCheck(st.b,-1)?'mate':'stale');return;}if(st.n>=st.max){draw();end('q');return;}aiTurn();return;}}
  if(side(p)===1){st.sel=[r,c];st.targets=legal(st.b,1).filter(x=>x[0]===r&&x[1]===c);st.msg=st.targets.length?'Tap a highlighted square.':'That piece cannot move. Pick another.';}
  else{st.sel=null;st.targets=[];}draw();}
 draw();}
window.MMChess={mount,stop,_t:{moves,legal,apply,inCheck,ai,START}};
})();
