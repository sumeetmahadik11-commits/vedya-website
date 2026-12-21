/* VEDYA Science Detectives · sign-in and saved progress.
   On vedya.live it uses the VEDYA Firebase project (firebase-config.js), the same Google sign-in
   helper as Maths Mysteries (google-signin.js) and the same staff list (vedya_staff/{email}).
   Students are saved in sd_students/{uid}. Progress is always kept on the device too.
   Anywhere else (a preview) it runs in preview mode: no Firebase, the viewer picks Student or Teacher. */
(function(){
var V='10.12.2',B='https://www.gstatic.com/firebasejs/'+V+'/';
var LIVE=/(^|\.)vedya\.live$/.test(location.hostname)||location.hostname==='localhost';
var LP='vedya_sd_p_',LU='vedya_sd_user';
var A=null,F=null,auth=null,db=null,user=null,cbs=[],timer=null,pending=null;
var FOUNDER='u8fa4fOsLFSCVA3cHywqnasYZpE3';
function emit(){cbs.forEach(function(c){try{c(user)}catch(e){}})}
var ready=LIVE&&window.VEDYA_FB?Promise.race([
  Promise.all([import(B+'firebase-app.js'),import(B+'firebase-auth.js'),import(B+'firebase-firestore.js')]).then(function(m){
    var app=m[0].initializeApp(window.VEDYA_FB);A=m[1];F=m[2];auth=A.getAuth(app);db=F.getFirestore(app);
    A.getRedirectResult(auth).catch(function(){});
    A.onAuthStateChanged(auth,function(u){
      if(!u){user=null;emit();return;}
      var base={uid:u.uid,email:u.email||'',name:u.displayName||'',local:false,role:'student'};
      api.staffRole(base).then(function(r){base.role=r?'teacher':'student';base.staff=r;user=base;emit();});
    });return true;}),
  new Promise(function(_,r){setTimeout(function(){r(new Error('timeout'))},10000)})
]).catch(function(){A=null;return false;}):Promise.resolve(false);
if(!LIVE||!window.VEDYA_FB){try{user=JSON.parse(localStorage.getItem(LU)||'null')}catch(e){user=null}}

function msg(e){var c=(e&&e.code)||'';return ({
 'auth/email-already-in-use':'This email already has an account. Use Log in instead.',
 'auth/invalid-email':'Enter a valid email address.',
 'auth/weak-password':'Use a password of at least 6 characters.',
 'auth/invalid-credential':'Email or password is not correct.',
 'auth/wrong-password':'Email or password is not correct.',
 'auth/user-not-found':'No account found for this email. Use Register.',
 'auth/too-many-requests':'Too many tries. Wait a few minutes and try again.'
}[c])||(window.VG&&VG.text(e))||'Something went wrong. Please try again.';}

var api={
  LIVE:LIVE, ready:ready,
  get user(){return user},
  get online(){return !!A},
  onUser:function(cb){cbs.push(cb);ready.then(function(){if(!A)cb(user)})},
  /* Continue with Google: popup, with redirect when the browser blocks popups */
  google:function(){return ready.then(function(){
    if(!A)throw new Error('Could not reach VEDYA right now. Check your internet and refresh.');
    if(window.VG)VG.guard();
    var p=window.VG?VG.provider(A):new A.GoogleAuthProvider();
    return A.signInWithPopup(auth,p).catch(function(e){
      if(e&&e.code==='auth/popup-blocked')return A.signInWithRedirect(auth,p);
      var x=new Error(msg(e));x.code=e&&e.code;x.vg=!!(e&&e.vg);throw x;});
  })},
  login:function(email,pass){return ready.then(function(){if(!A)throw new Error('Could not reach VEDYA right now.');
    return A.signInWithEmailAndPassword(auth,email,pass).catch(function(e){throw new Error(msg(e))})})},
  register:function(o){return ready.then(function(){if(!A)throw new Error('Could not reach VEDYA right now.');
    return A.createUserWithEmailAndPassword(auth,o.email,o.pass).then(function(r){return A.updateProfile(r.user,{displayName:o.name}).catch(function(){}).then(function(){return r.user})}).catch(function(e){throw new Error(msg(e))})})},
  /* preview only: pick a role without Firebase */
  preview:function(role,name){user={uid:'preview_'+role,email:'',name:name||(role==='teacher'?'Preview founder':'Preview student'),local:true,role:role,staff:role==='teacher'?'founder':''};
    try{localStorage.setItem(LU,JSON.stringify(user))}catch(e){}emit();return user},
  logout:function(){try{localStorage.removeItem(LU)}catch(e){}var p=A&&auth?A.signOut(auth).catch(function(){}):Promise.resolve();user=null;return p.then(emit)},
  staffRole:function(u){if(!A||!db||!u||u.local)return Promise.resolve('');if(u.uid===FOUNDER)return Promise.resolve('founder');
    return F.getDoc(F.doc(db,'vedya_staff',String(u.email||'').toLowerCase())).then(function(d){return d.exists()?String(d.data().role||''):''}).catch(function(){return ''})},
  blank:function(u){return {v:1,uid:u.uid,email:u.email||'',name:u.name||'',cls:'',board:'',created:Date.now(),updated:Date.now(),days:{},arena:{}}},
  local:function(uid){try{return JSON.parse(localStorage.getItem(LP+uid)||'null')}catch(e){return null}},
  load:function(u){return ready.then(function(){var loc=api.local(u.uid);
    if(!A||!db||u.local)return loc;
    return F.getDoc(F.doc(db,'sd_students',u.uid)).then(function(d){var rem=d.exists()?d.data():null;return rem&&(!loc||(rem.updated||0)>=(loc.updated||0))?rem:loc}).catch(function(){return loc})})},
  save:function(p){p.updated=Date.now();try{localStorage.setItem(LP+p.uid,JSON.stringify(p))}catch(e){}
    if(!A||!db||!user||user.local||user.uid!==p.uid||user.role==='teacher')return;
    pending=p;clearTimeout(timer);timer=setTimeout(api.flush,1200)},
  flush:function(){if(!pending||!A)return Promise.resolve();clearTimeout(timer);var q=pending;pending=null;
    return F.setDoc(F.doc(db,'sd_students',q.uid),JSON.parse(JSON.stringify(q))).catch(function(){})},
  /* enrolment: sd_enrol/{uid} = {on:true}. Preview students count as enrolled so every day can be seen. */
  enrolled:function(u){return ready.then(function(){if(!u)return false;if(u.local)return true;if(!A||!db)return false;
    return F.getDoc(F.doc(db,'sd_enrol',u.uid)).then(function(d){return d.exists()&&!!d.data().on}).catch(function(){return false})})},
  setEnrol:function(uid,on){return ready.then(function(){if(!A||!db||!user||user.local)throw new Error('preview');
    return F.setDoc(F.doc(db,'sd_enrol',uid),{on:!!on,by:user.email||'',at:Date.now()})})},
  enrolList:function(){return ready.then(function(){if(!A||!db||!user||user.local)throw new Error('preview');
    return F.getDocs(F.collection(db,'sd_enrol')).then(function(s){var o={};s.forEach(function(d){o[d.id]=!!d.data().on});return o})})},
  /* founder: the VEDYA team list (vedya_staff/{email}), the same list VEDYA Admin uses */
  staffList:function(){return ready.then(function(){if(!A||!db||!user||user.local)throw new Error('preview');
    return F.getDocs(F.collection(db,'vedya_staff')).then(function(s){var o=[];s.forEach(function(d){o.push(Object.assign({email:d.id},d.data()))});return o})})},
  addStaff:function(o){return ready.then(function(){if(!A||!db||!user||user.local)throw new Error('preview');var em=String(o.email||'').trim().toLowerCase();
    return F.setDoc(F.doc(db,'vedya_staff',em),{email:em,name:o.name||'',role:o.role||'teacher',at:Date.now(),by:user.email||user.uid})})},
  removeStaff:function(em){return ready.then(function(){if(!A||!db||!user||user.local)throw new Error('preview');return F.deleteDoc(F.doc(db,'vedya_staff',em))})},
  /* live class schedule set by staff: sd_schedule/c6..c9 = {batch,start,time,days,join,over:{day:{date,time,join}}} */
  schedule:function(){return ready.then(function(){
    if(!A||!db||!user||user.local){try{return JSON.parse(localStorage.getItem('vedya_sd_schedule')||'{}')}catch(e){return {}}}
    return F.getDocs(F.collection(db,'sd_schedule')).then(function(s){var o={};s.forEach(function(d){o[d.id]=d.data()});return o}).catch(function(){return {}})})},
  saveSchedule:function(k,data){return ready.then(function(){data=JSON.parse(JSON.stringify(data));data.updated=Date.now();
    if(!A||!db||!user||user.local){var o={};try{o=JSON.parse(localStorage.getItem('vedya_sd_schedule')||'{}')}catch(e){}o[k]=data;localStorage.setItem('vedya_sd_schedule',JSON.stringify(o));return}
    data.by=user.email||'';return F.setDoc(F.doc(db,'sd_schedule',k),data)})},
  /* teacher: every student's saved progress */
  students:function(){return ready.then(function(){if(!A||!db||!user||user.local)throw new Error('preview');
    return F.getDocs(F.collection(db,'sd_students')).then(function(s){var out=[];s.forEach(function(d){out.push(d.data())});return out})})}
};
window.addEventListener('pagehide',function(){api.flush()});
window.SDS=api;
})();
