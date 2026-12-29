/* VEDYA 3D Vedyons for Maths Mysteries.
   The same 3D Vedyon models as the VEDYA Interactive Chapters (Class 10 Maths Fractyl and the Chemistry Vedyon body),
   one per Maths Mysteries Vedyon in its own colours. Needs three.min.js loaded first.
   Every MM_VEDYONS.svg(...) on the site now draws a live 3D canvas; moods: happy → cheer, faint/sad → worry. */
const CFG={
 fractyl:{base:"math",O:0xff9a1f,D:0xe0720a,belly:0xffe2a8,spots:0xffc86b,ring:0xf57c00},
 zappix:{base:"math",O:0xf8b500,D:0xc2410c,belly:0xfff7d6,spots:0xfde68a,ring:0xf59e0b},
 shortix:{base:"math",O:0x22c55e,D:0x15803d,belly:0xedfff3,spots:0xbbf7d0,ring:0x16a34a},
 riddlo:{base:"chem",P:0x06b6d4,D:0x0e7490,belly:0xe0fbff,stripe:0x0891b2,snout:0x67e8f9,horn:0xfcd34d,wing:0xa5f3fc},
 cluevo:{base:"chem",P:0xec4899,D:0xbe185d,belly:0xfff0f7,stripe:0xdb2777,snout:0xf9a8d4,horn:0xfde047,wing:0xfbcfe8},
 streaka:{base:"chem",P:0xa855f7,D:0x6d28d9,belly:0xf7f0ff,stripe:0x9333ea,snout:0xd8b4fe,horn:0xfcd34d,wing:0xe9d5ff},
 ionyx:{base:"chem",P:0x7c5cf0,D:0x5b3fd0,belly:0xffd257,stripe:0xe0a52e,snout:0x9579ff,horn:0xffc043,wing:0xa78bfa},
 master:{base:"master"}};
CFG.math=CFG.fractyl;CFG.chem=CFG.ionyx;
/* 3D Vedyons: one hidden WebGL renderer paints every Vedyon canvas on screen */
const V3=(()=>{
let R;try{R=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});R.setSize(420,420,false)}catch(e){return null}
const M=(c,e=0,o=1)=>new THREE.MeshPhongMaterial({color:c,shininess:45,specular:0x444444,emissive:e,transparent:o<1,opacity:o,side:THREE.DoubleSide});
const add=(p,geo,mat,x=0,y=0,z=0,sx=1,sy=sx,sz=sx)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);p.add(m);return m};
const ball=(p,c,r,x,y,z,sx,sy,sz)=>add(p,new THREE.SphereGeometry(r,28,22),M(c),x,y,z,sx||1,sy||sx||1,sz||sx||1);
const cone=(p,c,r,h,x,y,z,rz=0,rx=0)=>{const m=add(p,new THREE.ConeGeometry(r,h,18),M(c),x,y,z);m.rotation.z=rz;m.rotation.x=rx;return m};
const tube=(p,c,pts,r)=>add(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(a=>new THREE.Vector3(...a))),32,r,10,false),M(c));
const wing=(p,c,side,o)=>{const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.5,.9,1.15,.75);s.quadraticCurveTo(.9,.5,1,.25);s.quadraticCurveTo(.7,.3,.65,0);s.quadraticCurveTo(.4,.1,0,0);const g=new THREE.Group();add(g,new THREE.ShapeGeometry(s),M(c,0,o));g.position.set(side*.4,-.25,-.35);g.scale.x=side;p.add(g);return g};
function face(head,r,gap,eyeY,z,skin,mouthY,mouthZ){const eyes=[],brows=[];[-1,1].forEach(s=>{const e=new THREE.Group();e.position.set(s*gap,eyeY,z);head.add(e);ball(e,0xffffff,r);ball(e,0x1b1035,r*.62,0,0,r*.55);ball(e,0xffffff,r*.2,r*.22,r*.25,r*1.1);eyes.push(e);
const b=add(head,new THREE.CylinderGeometry(.028,.028,r*1.7,8),M(0x2a1150),s*gap,eyeY+r*1.35,z+r*.5);b.rotation.z=Math.PI/2;brows.push(b)});
const open=ball(head,0x4a0d2e,.15,0,mouthY,mouthZ,1,.6,.45),tongue=ball(open,0xff6f91,.09,0,-.06,.08,1,.5,1);
const smile=add(head,new THREE.TorusGeometry(.17,.03,10,24,Math.PI),M(0x3a1030),0,mouthY+.07,mouthZ+.04);smile.rotation.z=Math.PI;
[-1,1].forEach(s=>ball(head,0xff8fb1,.09,s*(gap+r*.9),eyeY-r*1.5,z-.04,1,.7,.3));return{eyes,brows,open,smile,eyeY,r}}
function build(key){const C=CFG[key]||CFG.fractyl,kind=C.base;const scene=new THREE.Scene(),root=new THREE.Group();scene.add(root);
scene.add(new THREE.HemisphereLight(0xffffff,0x4a4f8a,.7));const d=new THREE.DirectionalLight(0xffffff,.65);d.position.set(2,3,4);scene.add(d);const rim=new THREE.DirectionalLight(0x66ccff,.6);rim.position.set(-3,1,-2);scene.add(rim);
const body=new THREE.Group(),head=new THREE.Group();root.add(body);root.add(head);let arms=[],wings=[],f,extra;
const limbs=(skin)=>[-1,1].forEach(s=>{const a=new THREE.Group();a.position.set(s*.55,-.35,.15);ball(a,skin,.15,s*.14,-.18,0,1,1.7,1);ball(a,skin,.13,s*.18,-.42,.04);body.add(a);arms.push(a);ball(body,skin,.22,s*.32,-1.12,.15,1,.75,1.35)});
if(kind=="chem"){const P=C.P,D=C.D;ball(body,P,.66,0,-.55,0,1,1.05,.95);ball(body,C.belly,.5,0,-.62,.28,.86,.95,.8);[-.82,-.62,-.42].forEach(y=>add(body,new THREE.TorusGeometry(.3,.02,8,24,Math.PI),M(C.stripe),0,y,.67).rotation.z=Math.PI);
head.position.y=.45;ball(head,P,.7,0,0,0,1.05,.95,.95);ball(head,C.snout,.34,0,-.24,.5,1.15,.75,.9);[-1,1].forEach(s=>{ball(head,D,.035,s*.11,-.14,.82);cone(head,C.horn,.13,.45,s*.34,.68,0,-s*.4)});
f=face(head,.17,.25,.12,.56,P,-.36,.76);wings=[-1,1].map(s=>wing(body,C.wing,s,1));limbs(P);
tube(body,D,[[.3,-.9,-.4],[1,-1,-.2],[1.25,-.55,0],[1.1,-.2,0]],.1);extra=[0xff5a5a,0x35a7ff,0xff5a5a].map((c,i)=>ball(body,c,.12,0,0,0))}
if(kind=="math"){const O=C.O,D=C.D;ball(body,O,.6,0,-.55,0,1.05,1,1);ball(body,C.belly,.45,0,-.6,.3,.85,.95,.75);
head.position.y=.4;ball(head,O,.68,0,-.05,0,1.2,.85,.95);[-1,1].forEach(s=>ball(head,O,.3,s*.36,.38,.1));[[0,.56,.2],[-.2,.45,.45],[.22,.44,.46],[-.62,.02,.35],[.64,0,.33]].forEach(a=>ball(head,C.spots,.07,...a,1,1,.5));
f=face(head,.2,.36,.38,.32,O,-.22,.66);limbs(O);tube(body,D,[[.3,-.85,-.4],[.75,-.85,-.3],[.95,-.65,-.1]],.11);
extra=[.98,1.34].map(x=>add(body,new THREE.TorusGeometry(.2,.07,12,32),M(C.ring,0x2a1000),x,-.55,-.05))}
if(kind=="master"){const B=0x5a3b8c;ball(body,B,.48,0,-.45,0,1,1.1,1);extra=[ball(body,0xffe45c,.46,0,-.9,-.08,1,.95,1)];extra[0].material=M(0xffe45c,0xb98a00);
extra.push(ball(body,0xfff3a0,.72,0,-.9,-.1));extra[1].material=M(0xfff3a0,0xffd83d,.18);
head.position.y=.35;ball(head,B,.62,0,0,0,1.05,.95,.95);ball(head,0xffe9c7,.46,0,-.08,.3,1,.92,.75);[-1,1].forEach(s=>{tube(head,0x3d2766,[[s*.22,.55,0],[s*.38,.95,0],[s*.6,1.02,0]],.03);ball(head,0xffe45c,.09,s*.62,1.02,0)});
add(head,new THREE.TorusGeometry(.3,.04,10,36),M(0xffc531,0x885c00),0,.78,0).rotation.x=1.35;
f=face(head,.15,.2,.05,.6,B,-.27,.68);wings=[-1,1].map(s=>wing(body,0xbdeaff,s,.62));[-1,1].forEach(s=>{const a=new THREE.Group();a.position.set(s*.42,-.35,.2);ball(a,B,.11,s*.14,-.14,0,1,1.7,1);body.add(a);arms.push(a)})}
const cam=new THREE.PerspectiveCamera(32,1,.1,30);cam.position.set(0,.2,6.1);cam.lookAt(0,-.02,0);return{kind,scene,cam,root,head,body,arms,wings,f,extra}}
const cache={};
function pose(id,t,mood,talk,flip){const c=cache[id]||(cache[id]=build(id)),f=c.f,k=c.kind;
c.root.position.y=Math.sin(t*2.2)*.06+(mood=="cheer"?Math.abs(Math.sin(t*5))*.28-.08:0);
c.root.rotation.y=Math.sin(t*.9)*.28+(k=="math"?-.12:0)+(flip?-.85:0);
c.head.rotation.z=mood=="think"||mood=="worry"?.16+Math.sin(t*2)*.04:Math.sin(t*1.3)*.05;
c.head.rotation.x=talk?Math.sin(t*9)*.06:mood=="worry"?.14:0;
const blink=(t+(k=="math"?1:0))%3.1<.14?.1:1;f.eyes.forEach(e=>e.scale.y=blink);
f.brows.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=Math.PI/2+(mood=="worry"?-s*.35:mood=="think"&&i?.3:s*-.08);b.position.y=f.eyeY+f.r*(mood=="cheer"?1.6:1.35)});
const speaking=talk||mood=="cheer";f.open.visible=speaking;f.smile.visible=!speaking;f.open.scale.y=talk?.2+Math.abs(Math.sin(t*11))*.8:.75;
f.smile.rotation.z=mood=="worry"?0:Math.PI;
c.arms.forEach((a,i)=>{const s=i?1:-1;a.rotation.z=mood=="cheer"?s*(2.3+Math.sin(t*9)*.3):mood=="hand"&&i?2.1+Math.sin(t*6)*.25:talk?s*(.25+Math.sin(t*5+i*2)*.3):s*Math.sin(t*2)*.08});
c.wings.forEach((w,i)=>w.rotation.y=(i?1:-1)*(.25+Math.sin(t*(k=="master"?16:5))*(k=="master"?.5:.28)));
if(k=="chem")c.extra.forEach((b,i)=>b.position.set(1.1+Math.cos(t*2+i*2.1)*.24,.02+Math.sin(t*2+i*2.1)*.24,Math.sin(t*3+i)*.15));
if(k=="math")c.extra.forEach((r,i)=>r.rotation.y=Math.sin(t*2+i)*.6);
if(k=="master")c.extra[1].scale.setScalar(1+Math.sin(t*3)*.12);
R.setClearColor(0,0);R.render(c.scene,c.cam)}
let last=0;(function loop(now){requestAnimationFrame(loop);if(now-last<33)return;last=now;const t=now/1000;
document.querySelectorAll("canvas.v3").forEach(cv=>{const r=cv.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
pose(cv.dataset.k,t,cv.dataset.mood||"",!!cv.closest(".talking"),cv.dataset.flip=="1");const g=cv.getContext("2d");g.clearRect(0,0,cv.width,cv.height);g.drawImage(R.domElement,0,0,cv.width,cv.height)})})(0);
return true})();
const v3=(k,mood="",size=240)=>`<canvas class="v3" data-k="${k}" data-mood="${mood}" width="${size}" height="${size}"></canvas>`;

const V3MOOD={happy:"cheer",cheer:"cheer",faint:"worry",sad:"worry",worry:"worry",think:"think",hand:"hand"};
(function(){const MV=window.MM_VEDYONS;if(!MV||!V3)return;const flat=MV.svg;MV.flat=flat;
 MV.svg=(v,o)=>{o=o||{};if(!v)v=MV.get("fractyl");const sz=o.size||240;return `<canvas class="v3 vd vd-${v.id}" data-k="${v.id}" data-mood="${V3MOOD[o.mood]||""}" data-flip="${o.flip?1:""}" width="${sz}" height="${sz}" role="img" aria-label="${v.name}"></canvas>`}})();
