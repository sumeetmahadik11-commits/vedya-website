/* VEDYA English Explorer · sign-in and saved progress.
   Its own login and profile (ee_students), separate from Maths Mysteries.
   Uses the VEDYA Firebase project (firebase-config.js). Progress is also kept on the device. */
(function(){
const V='10.12.2',B='https://www.gstatic.com/firebasejs/'+V+'/';
const LP='vedya_ee_p_',LU='vedya_ee_local_user';
let A=null,F=null,auth=null,db=null,user=null,cbs=[],remoteOK=true,timer=null,pending=null;
const ready=Promise.race([
 Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]).then(([a,au,f])=>{
  const app=a.initializeApp(window.VEDYA_FB);A=au;F=f;auth=A.getAuth(app);db=F.getFirestore(app);
  A.onAuthStateChanged(auth,u=>{user=u?{uid:u.uid,email:u.email||'',name:u.displayName||'',local:false}:null;cbs.forEach(c=>c(user));});
  return true;}),
 new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),10000))
]).catch(()=>{A=null;try{user=JSON.parse(localStorage.getItem(LU)||'null');}catch(e){user=null;}setTimeout(()=>cbs.forEach(c=>c(user)),0);return false;});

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
 'auth/network-request-failed':'No internet connection. Check it and try again.'
}[c])||(window.VG&&VG.text(e))||'Something went wrong. Please try again.';}
function fail(e){const x=new Error(msg(e));x.code=e&&e.code;x.vg=!!(e&&e.vg);return x;}
const OFF='Could not reach VEDYA right now. Check your internet and refresh.';
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};

const api={
 ready,
 get user(){return user;},
 get online(){return !!A;},
 onUser(cb){cbs.push(cb);ready.then(()=>{if(!A)cb(user);});},
 async register(o){await ready;if(!A)return api.localSignIn(o);
  try{const r=await A.createUserWithEmailAndPassword(auth,o.email,o.pass);try{await A.updateProfile(r.user,{displayName:o.name});}catch(e){}
   user={uid:r.user.uid,email:r.user.email,name:o.name,local:false};return user;}catch(e){throw fail(e);}},
 async login(email,pass){await ready;if(!A)throw new Error(OFF);
  try{return (await A.signInWithEmailAndPassword(auth,email,pass)).user;}catch(e){throw fail(e);}},
 async google(){await ready;if(!A)throw new Error(OFF);if(window.VG)VG.guard();
  try{return (await A.signInWithPopup(auth,window.VG?VG.provider(A):new A.GoogleAuthProvider())).user;}catch(e){throw fail(e);}},
 async reset(email){await ready;if(!A)throw new Error(OFF);try{await A.sendPasswordResetEmail(auth,email);}catch(e){throw fail(e);}},
 localSignIn(o){const em=String(o.email||'').trim().toLowerCase();user={uid:'local_'+em.replace(/[^a-z0-9]/g,'_'),email:em,name:o.name||'',local:true};
  localStorage.setItem(LU,JSON.stringify(user));cbs.forEach(c=>c(user));return user;},
 async logout(){await api.flush();localStorage.removeItem(LU);if(A&&auth)try{await A.signOut(auth);}catch(e){}user=null;},
 /* the student's English profile: ee_students/{uid} */
 async load(u){await ready;const loc=lsGet(LP+u.uid);let rem=null;
  if(A&&db&&!u.local){try{const d=await F.getDoc(F.doc(db,'ee_students',u.uid));rem=d.exists()?d.data():null;}catch(e){remoteOK=false;}}
  return rem&&(!loc||(rem.updated||0)>=(loc.updated||0))?rem:loc;},
 save(p){p.updated=Date.now();try{localStorage.setItem(LP+p.uid,JSON.stringify(p));}catch(e){}
  if(!A||!db||!user||user.local||user.uid!==p.uid)return;pending=p;clearTimeout(timer);
  timer=setTimeout(api.flush,1200);},
 flush(){clearTimeout(timer);if(!pending||!F)return Promise.resolve();const q=pending;pending=null;
  return F.setDoc(F.doc(db,'ee_students',q.uid),JSON.parse(JSON.stringify(q))).then(()=>{remoteOK=true;}).catch(()=>{remoteOK=false;});},
 get synced(){return remoteOK;},
 /* enrolment and teacher settings (only staff can write these) */
 async enrolled(u){await ready;const k='vedya_ee_enrol_'+u.uid;
  if(A&&db&&!u.local){try{const d=await F.getDoc(F.doc(db,'ee_enrol',u.uid));const on=d.exists();if(on)localStorage.setItem(k,'1');else localStorage.removeItem(k);return on;}catch(e){}}
  return localStorage.getItem(k)==='1';},
 async marks(uid){await ready;const k='vedya_ee_marks_'+uid;
  if(A&&db&&user&&!user.local){try{const d=await F.getDoc(F.doc(db,'ee_marks',uid));const m=d.exists()?d.data():{};localStorage.setItem(k,JSON.stringify(m));return m;}catch(e){}}
  return lsGet(k)||{};},
 get staffOnline(){return !!(A&&db&&user&&!user.local);},
 FOUNDER:'u8fa4fOsLFSCVA3cHywqnasYZpE3',
 async staffRole(){await ready;if(!api.staffOnline)return '';if(user.uid===api.FOUNDER)return 'founder';
  try{const d=await F.getDoc(F.doc(db,'vedya_staff',String(user.email||'').toLowerCase()));return d.exists()?String(d.data().role||''):'';}catch(e){return '';}},
 async listStudents(){await ready;if(!api.staffOnline)throw new Error(OFF);const s=await F.getDocs(F.collection(db,'ee_students'));const out=[];s.forEach(d=>out.push(Object.assign({uid:d.id},d.data())));return out;},
 async enrolList(){await ready;const out={};if(!api.staffOnline)return out;const s=await F.getDocs(F.collection(db,'ee_enrol'));s.forEach(d=>{out[d.id]=1;});return out;},
 async allMarks(){await ready;const out={};if(!api.staffOnline)return out;const s=await F.getDocs(F.collection(db,'ee_marks'));s.forEach(d=>{out[d.id]=d.data();});return out;},
 async setEnrol(uid,on){await ready;if(!api.staffOnline)throw new Error(OFF);const r=F.doc(db,'ee_enrol',uid);
  if(on)await F.setDoc(r,{on:true,at:Date.now(),by:user.email||user.uid});else await F.deleteDoc(r);},
 async setMarks(uid,m){await ready;if(!api.staffOnline)throw new Error(OFF);m=JSON.parse(JSON.stringify(m||{}));m.at=Date.now();m.by=user.email||user.uid;
  await F.setDoc(F.doc(db,'ee_marks',uid),m);}
};
window.addEventListener('pagehide',()=>{api.flush();});
window.EES=api;
})();
