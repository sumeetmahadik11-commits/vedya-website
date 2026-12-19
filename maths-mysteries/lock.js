/* VEDYA Maths Mysteries · opens Days 3 to 15 for enrolled students (key comes from VEDYA, never stored in this file) */
(function(){
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),tob=u=>btoa(String.fromCharCode.apply(null,u));
let opened=false;
async function fromPass(pass){const s=crypto.subtle,enc=new TextEncoder();
 const kb=await s.importKey('raw',enc.encode(pass),'PBKDF2',false,['deriveBits']);
 return tob(new Uint8Array(await s.deriveBits({name:'PBKDF2',salt:enc.encode('vedya-mm-course-key-v1'),iterations:250000,hash:'SHA-256'},kb,256)));}
async function open(k){if(opened)return true;const L=window.MM_LOCK;if(!L||!k)return false;
 try{const key=await crypto.subtle.importKey('raw',b64(k),'AES-GCM',false,['decrypt']);
  const d=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(L.iv)},key,b64(L.ct))));
  const C=window.MM_CONTENT=window.MM_CONTENT||{},H=window.MM_HOMEWORK=window.MM_HOMEWORK||{};
  for(const club in d.content){C[club]=C[club]||[];H[club]=H[club]||[];d.content[club].forEach((x,i)=>{C[club][d.free+i]=x;});(d.homework[club]||[]).forEach((x,i)=>{H[club][d.free+i]=x;});}
  opened=true;return true;}catch(e){return false;}}
window.MML={fromPass,open,get free(){return (window.MM_LOCK||{}).free||2;},get opened(){return opened;}};
})();
