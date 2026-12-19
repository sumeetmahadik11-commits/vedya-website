/* VEDYA Maths Mysteries · sign-in and saved progress.
   Uses the VEDYA Firebase project (firebase-config.js). Progress is also kept on the device,
   so nothing is lost if the internet drops. */
(function(){
const V='10.12.2',B='https://www.gstatic.com/firebasejs/'+V+'/';
const LP='vedya_mm_p_',LU='vedya_mm_local_user';
let A=null,F=null,auth=null,db=null,user=null,cbs=[],remoteOK=true,timer=null,pending=null;
const ready=Promise.race([
 Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]).then(([a,au,f])=>{
  const app=a.initializeApp(window.VEDYA_FB);A=au;F=f;auth=A.getAuth(app);db=F.getFirestore(app);
  A.onAuthStateChanged(auth,u=>{user=u?{uid:u.uid,email:u.email||'',name:u.displayName||'',local:false}:null;cbs.forEach(c=>c(user));});
  return true;}),
 new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),10000))
]).catch(()=>{A=null;try{const lu=JSON.parse(localStorage.getItem(LU)||'null');user=lu;}catch(e){user=null;}setTimeout(()=>cbs.forEach(c=>c(user)),0);return false;});

function msg(e){const c=(e&&e.code)||'';return ({
 'auth/email-already-in-use':'This email already has an account. Use Log in instead.',
 'auth/invalid-email':'Enter a valid email address.',
 'auth/weak-password':'Use a password of at least 6 characters.',
 'auth/invalid-credential':'Email or password is not correct.',
 'auth/wrong-password':'Email or password is not correct.',
 'auth/user-not-found':'No account found for this email. Use Register.',
 'auth/too-many-requests':'Too many tries. Wait a few minutes and try again.',
 'auth/popup-closed-by-user':'The Google window was closed. Try again.',
 'auth/popup-blocked':'Your browser blocked the Google window. Allow pop-ups and try again.',
 'auth/operation-not-allowed':'Google sign-in is not switched on yet. Please use email and password.',
 'auth/unauthorized-domain':'Google sign-in is not set up for this website yet. Please use email and password.',
 'auth/network-request-failed':'No internet connection. Check it and try again.'
}[c])||'Something went wrong. Please try again.';}

const api={
 ready,
 get user(){return user;},
 get online(){return !!A;},
 onUser(cb){cbs.push(cb);ready.then(()=>{if(!A)cb(user);});},
 async register(o){await ready;if(!A)return api.localSignIn(o);
  try{const r=await A.createUserWithEmailAndPassword(auth,o.email,o.pass);try{await A.updateProfile(r.user,{displayName:o.name});}catch(e){}
   user={uid:r.user.uid,email:r.user.email,name:o.name,local:false};return user;}catch(e){throw new Error(msg(e));}},
 async login(email,pass){await ready;if(!A)throw new Error('Could not reach VEDYA right now. Check your internet and refresh.');
  try{const r=await A.signInWithEmailAndPassword(auth,email,pass);return r.user;}catch(e){throw new Error(msg(e));}},
 async google(){await ready;if(!A)throw new Error('Could not reach VEDYA right now. Check your internet and refresh.');
  try{const r=await A.signInWithPopup(auth,new A.GoogleAuthProvider());return r.user;}catch(e){throw new Error(msg(e));}},
 async reset(email){await ready;if(!A)throw new Error('Could not reach VEDYA right now.');
  try{await A.sendPasswordResetEmail(auth,email);}catch(e){throw new Error(msg(e));}},
 localSignIn(o){const em=String(o.email||'').trim().toLowerCase();user={uid:'local_'+em.replace(/[^a-z0-9]/g,'_'),email:em,name:o.name||'',local:true};
  localStorage.setItem(LU,JSON.stringify(user));cbs.forEach(c=>c(user));return user;},
 async logout(){localStorage.removeItem(LU);if(A&&auth)try{await A.signOut(auth);}catch(e){}user=null;},
 blank(u){return {v:1,uid:u.uid,email:u.email||'',name:u.name||'',cls:'',club:'',track:'',vedyon:'',parent:'',created:Date.now(),updated:Date.now(),
  xp:0,best:0,streakDays:0,lastActive:'',daily:{},tracks:{},topics:{},hist:[],tests:{},arena:{w:0,l:0,battles:0,bestCombo:0},cases:[],seen:{}};},
 local(uid){try{return JSON.parse(localStorage.getItem(LP+uid)||'null');}catch(e){return null;}},
 async load(u){await ready;const loc=api.local(u.uid);let rem=null;
  if(A&&db&&!u.local){try{const d=await F.getDoc(F.doc(db,'mm_students',u.uid));rem=d.exists()?d.data():null;}catch(e){remoteOK=false;}}
  let p=rem&&(!loc||(rem.updated||0)>=(loc.updated||0))?rem:loc;
  if(p){const b=api.blank(u);for(const k in b)if(p[k]===undefined)p[k]=b[k];}
  return p;},
 save(p){p.updated=Date.now();try{localStorage.setItem(LP+p.uid,JSON.stringify(p));}catch(e){}
  if(!A||!db||!user||user.local||user.uid!==p.uid)return;pending=p;clearTimeout(timer);
  timer=setTimeout(()=>{const q=pending;pending=null;F.setDoc(F.doc(db,'mm_students',q.uid),JSON.parse(JSON.stringify(q))).then(()=>{remoteOK=true;}).catch(()=>{remoteOK=false;});},1200);},
 flush(){if(pending){clearTimeout(timer);const q=pending;pending=null;return F.setDoc(F.doc(db,'mm_students',q.uid),JSON.parse(JSON.stringify(q))).catch(()=>{});}return Promise.resolve();},
 get synced(){return remoteOK;},
 /* enrolment, homework marks and the course key (Firestore rules: only staff can write these) */
 async enrolled(u){await ready;const k='vedya_mm_enrol_'+u.uid;
  if(A&&db&&!u.local){try{const d=await F.getDoc(F.doc(db,'mm_enrol',u.uid));const on=d.exists();if(on)localStorage.setItem(k,'1');else localStorage.removeItem(k);return on;}catch(e){return localStorage.getItem(k)==='1';}}
  return localStorage.getItem(k)==='1';},
 async courseKey(u){await ready;const k='vedya_mm_ck';
  if(A&&db&&u&&!u.local){try{const d=await F.getDoc(F.doc(db,'mm_keys','course'));if(d.exists()&&d.data().k){localStorage.setItem(k,d.data().k);return d.data().k;}}catch(e){}}
  return localStorage.getItem(k)||'';},
 async marks(uid){await ready;const k='vedya_mm_marks_'+uid;let loc=null;try{loc=JSON.parse(localStorage.getItem(k)||'null');}catch(e){}
  if(A&&db&&user&&!user.local){try{const d=await F.getDoc(F.doc(db,'mm_marks',uid));const m=d.exists()?d.data():{};localStorage.setItem(k,JSON.stringify(m));return m;}catch(e){}}
  return loc||{};},
 get staffOnline(){return !!(A&&db&&user&&!user.local);},
 async setEnrol(uid,on){await ready;const k='vedya_mm_enrol_'+uid;
  if(api.staffOnline){const r=F.doc(db,'mm_enrol',uid);if(on)await F.setDoc(r,{on:true,at:Date.now(),by:user.email||user.uid});else await F.deleteDoc(r);}
  if(on)localStorage.setItem(k,'1');else localStorage.removeItem(k);},
 async enrolList(){await ready;const out={};
  if(api.staffOnline){const s=await F.getDocs(F.collection(db,'mm_enrol'));s.forEach(d=>{out[d.id]=1;});return out;}
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.indexOf('vedya_mm_enrol_')===0)out[k.slice(15)]=1;}return out;},
 async allMarks(){await ready;const out={};
  if(api.staffOnline){const s=await F.getDocs(F.collection(db,'mm_marks'));s.forEach(d=>{out[d.id]=d.data();});return out;}
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.indexOf('vedya_mm_marks_')===0){try{out[k.slice(15)]=JSON.parse(localStorage.getItem(k));}catch(e){}}}return out;},
 async setMarks(uid,m){await ready;m=JSON.parse(JSON.stringify(m||{}));
  if(api.staffOnline)await F.setDoc(F.doc(db,'mm_marks',uid),m);
  localStorage.setItem('vedya_mm_marks_'+uid,JSON.stringify(m));},
 async putCourseKey(k){await ready;localStorage.setItem('vedya_mm_ck',k);if(!api.staffOnline)return false;
  try{const r=F.doc(db,'mm_keys','course');const d=await F.getDoc(r);if(!d.exists()||d.data().k!==k)await F.setDoc(r,{k,at:Date.now()});return true;}catch(e){return false;}},
 FOUNDER:'u8fa4fOsLFSCVA3cHywqnasYZpE3',
 /* VEDYA staff list (vedya_staff/{email}): role founder | ssm | teacher. Only founders can change it. */
 async staffRole(){await ready;if(!api.staffOnline)return '';if(user.uid===api.FOUNDER)return 'founder';
  try{const d=await F.getDoc(F.doc(db,'vedya_staff',String(user.email||'').toLowerCase()));return d.exists()?String(d.data().role||''):'';}catch(e){return '';}},
 async listStaff(){await ready;if(!api.staffOnline)return [];const s=await F.getDocs(F.collection(db,'vedya_staff'));const out=[];s.forEach(d=>out.push(Object.assign({email:d.id},d.data())));return out;},
 async putStaff(email,o){await ready;email=String(email||'').trim().toLowerCase();if(!api.staffOnline||!email)throw new Error('offline');
  await F.setDoc(F.doc(db,'vedya_staff',email),{email,name:String(o.name||'').trim(),role:o.role,at:Date.now(),by:user.email||user.uid});},
 async removeStaff(email){await ready;if(!api.staffOnline)throw new Error('offline');await F.deleteDoc(F.doc(db,'vedya_staff',String(email).toLowerCase()));},
 /* Live classes on Google Meet, one list per club (mm_live/{club}) */
 async liveClasses(club){await ready;const k='vedya_mm_live_'+club;
  if(A&&db&&user&&!user.local){try{const d=await F.getDoc(F.doc(db,'mm_live',club));const l=d.exists()?(d.data().classes||[]):[];localStorage.setItem(k,JSON.stringify(l));return l;}catch(e){}}
  try{return JSON.parse(localStorage.getItem(k)||'[]');}catch(e){return [];}},
 async setLive(club,list){await ready;list=JSON.parse(JSON.stringify(list||[]));
  if(api.staffOnline)await F.setDoc(F.doc(db,'mm_live',club),{classes:list,at:Date.now(),by:user.email||user.uid});
  localStorage.setItem('vedya_mm_live_'+club,JSON.stringify(list));},
 async listStudents(){await ready;if(!A||!db)throw new Error('offline');const s=await F.getDocs(F.collection(db,'mm_students'));const out=[];s.forEach(d=>out.push(d.data()));return out;}
};
window.addEventListener('pagehide',()=>{api.flush();});
window.MMS=api;
})();
