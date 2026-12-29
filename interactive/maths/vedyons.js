/* VEDYA Maths Mysteries · the six Maths Vedyons (one for each step of the class) */
(function(){
let uid=0;
const V=[
 {id:'zappix',name:'Zappix',step:'Speed Sprint',power:'Speed',track:'speed',c1:'#FCD34D',c2:'#F59E0B',c3:'#C2410C',belly:'#FFF7D6',glow:'#FBBF24',eye:'#7C2D12',
  line:'Fastest mind in the squad. Every quick answer charges a lightning dash.',moves:['Quick Dash','Thunder Count','Lightning Sprint']},
 {id:'riddlo',name:'Riddlo',step:'Mystery Hook',power:'Puzzles',track:'concept',c1:'#67E8F9',c2:'#06B6D4',c3:'#0E5E75',belly:'#E6FCFF',glow:'#22D3EE',eye:'#083344',
  line:'Loves a riddle. Turns every question into a clue that hits back.',moves:['Riddle Ray','Clue Swirl','Enigma Storm']},
 {id:'fractyl',name:'Fractyl',step:'Concept Clinic',power:'Concepts',track:'concept',c1:'#93C5FD',c2:'#3B82F6',c3:'#1E3A8A',belly:'#EAF2FF',glow:'#60A5FA',eye:'#172554',
  line:'The crystal dragon of Maths. Clear concepts make its crystals shine.',moves:['Crystal Shard','Fraction Beam','Prism Burst']},
 {id:'shortix',name:'Shortix',step:'Trick of the Day',power:'Tricks',track:'speed',c1:'#86EFAC',c2:'#22C55E',c3:'#14532D',belly:'#EDFFF3',glow:'#4ADE80',eye:'#052E16',
  line:'Knows a shortcut for everything. Strikes from where you least expect.',moves:['Shortcut Strike','Arrow Flip','Trick Tornado']},
 {id:'cluevo',name:'Cluevo',step:'Case Solving',power:'Accuracy',track:'accuracy',c1:'#F9A8D4',c2:'#EC4899',c3:'#831843',belly:'#FFF0F7',glow:'#F472B6',eye:'#500724',
  line:'The detective. Never misses a trap and never wastes a move.',moves:['Lens Focus','Trap Snap','Case Closed']},
 {id:'streaka',name:'Streaka',step:'Score and Streak',power:'Confidence',track:'confidence',c1:'#D8B4FE',c2:'#A855F7',c3:'#4C1D95',belly:'#F7F0FF',glow:'#C084FC',eye:'#2E1065',
  line:'Grows stronger with every right answer in a row. A true streak keeper.',moves:['Spark Wing','Streak Flame','Phoenix Rise']}
];
function svg(v,o){
 o=o||{};const m=o.mood||'idle',k='v'+(++uid),c=v;
 const g=`<defs>
<radialGradient id="${k}b" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="${c.c1}"/><stop offset=".55" stop-color="${c.c2}"/><stop offset="1" stop-color="${c.c3}"/></radialGradient>
<radialGradient id="${k}h" cx="36%" cy="26%" r="78%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".22" stop-color="${c.c1}"/><stop offset=".62" stop-color="${c.c2}"/><stop offset="1" stop-color="${c.c3}"/></radialGradient>
<radialGradient id="${k}a" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="${c.glow}" stop-opacity=".55"/><stop offset=".6" stop-color="${c.glow}" stop-opacity=".18"/><stop offset="1" stop-color="${c.glow}" stop-opacity="0"/></radialGradient>
<linearGradient id="${k}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.c1}"/><stop offset="1" stop-color="${c.c3}"/></linearGradient>
<radialGradient id="${k}e" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="${c.c2}"/><stop offset=".6" stop-color="${c.eye}"/><stop offset="1" stop-color="#000"/></radialGradient>
<linearGradient id="${k}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="${c.c1}"/></linearGradient>
</defs>`;
 const back={
  zappix:`<path d="M138 150 L172 128 L160 150 L190 140 L158 176 L166 158 L136 168Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round"/><path d="M150 150 L170 140 L162 152" fill="#FFF7D6" opacity=".7"/>`,
  riddlo:`<path d="M58 128 C30 120 22 150 34 168 C44 160 52 158 60 160Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2"/><path d="M142 128 C170 120 178 150 166 168 C156 160 148 158 140 160Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2"/><path d="M40 150 C46 146 52 146 56 148 M44 160 C48 157 53 156 57 157 M160 150 C154 146 148 146 144 148 M156 160 C152 157 147 156 143 157" stroke="${c.belly}" stroke-width="2" fill="none" opacity=".7"/>`,
  fractyl:`<path d="M60 122 L18 92 L30 118 L10 120 L34 134 L22 146 L58 142Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round" opacity=".95"/><path d="M140 122 L182 92 L170 118 L190 120 L166 134 L178 146 L142 142Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round" opacity=".95"/><path d="M60 122 L30 118 M58 142 L34 134 M140 122 L170 118 M142 142 L166 134" stroke="${c.belly}" stroke-width="1.6" opacity=".7"/><path d="M134 166 C160 176 172 160 176 146 L186 152 L182 138 L172 142 C168 156 156 164 138 158Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round"/>`,
  shortix:`<path d="M136 160 C168 166 178 140 170 120" fill="none" stroke="${c.c3}" stroke-width="11" stroke-linecap="round"/><path d="M136 160 C168 166 178 140 170 120" fill="none" stroke="url(#${k}f)" stroke-width="7" stroke-linecap="round"/><path d="M158 118 L171 98 L184 118 L174 115 L170 124 L166 115Z" fill="${c.c1}" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round"/>`,
  cluevo:`<path d="M138 162 C164 170 170 150 158 140 C170 138 176 152 172 164 C166 180 144 178 136 170Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2"/>`,
  streaka:`<path d="M60 130 C34 112 18 122 14 100 C30 108 36 100 30 88 C46 96 52 108 50 116 C56 104 54 96 60 90 C66 106 66 120 62 132Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round"/><path d="M140 130 C166 112 182 122 186 100 C170 108 164 100 170 88 C154 96 148 108 150 116 C144 104 146 96 140 90 C134 106 134 120 138 132Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round"/><path d="M134 168 C150 184 170 178 178 160 C168 166 160 164 158 156 C170 154 176 146 176 136 C166 144 156 146 148 142 C152 154 146 164 134 160Z" fill="#FDE68A" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round"/><path d="M140 164 C154 172 164 168 170 160" stroke="#F59E0B" stroke-width="3" fill="none"/>`
 }[v.id];
 const ears={
  zappix:`<path d="M64 62 L52 10 L94 46Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2.4" stroke-linejoin="round"/><path d="M68 54 L60 24 L84 46Z" fill="#FECACA"/><path d="M136 62 L148 10 L106 46Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2.4" stroke-linejoin="round"/><path d="M132 54 L140 24 L116 46Z" fill="#FECACA"/>`,
  riddlo:`<path d="M62 54 C52 34 56 20 66 12 C70 28 80 36 88 40Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2.4" stroke-linejoin="round"/><path d="M138 54 C148 34 144 20 134 12 C130 28 120 36 112 40Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2.4" stroke-linejoin="round"/><path d="M93 40 C88 24 100 14 110 22 C118 28 112 38 104 40 C100 42 100 46 100 48" fill="none" stroke="${c.c3}" stroke-width="5" stroke-linecap="round"/><path d="M93 40 C88 24 100 14 110 22 C118 28 112 38 104 40 C100 42 100 46 100 48" fill="none" stroke="${c.c1}" stroke-width="2.4" stroke-linecap="round"/><circle cx="100" cy="54" r="3.4" fill="${c.c1}" stroke="${c.c3}" stroke-width="1.6"/>`,
  fractyl:`<path d="M70 50 L62 14 L82 40Z" fill="#DBEAFE" stroke="${c.c3}" stroke-width="2.2" stroke-linejoin="round"/><path d="M62 14 L76 44" stroke="#fff" stroke-width="1.4" opacity=".8"/><path d="M130 50 L138 14 L118 40Z" fill="#DBEAFE" stroke="${c.c3}" stroke-width="2.2" stroke-linejoin="round"/><path d="M138 14 L124 44" stroke="#fff" stroke-width="1.4" opacity=".8"/><path d="M92 40 L100 18 L108 40Z" fill="#BFDBFE" stroke="${c.c3}" stroke-width="2" stroke-linejoin="round"/>`,
  shortix:`<path d="M70 54 C56 30 54 12 60 6 C74 14 84 32 88 42Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2.4" stroke-linejoin="round"/><path d="M72 46 C64 30 62 20 64 14 C72 22 78 32 82 40Z" fill="#BBF7D0"/><path d="M130 54 C144 30 146 12 140 6 C126 14 116 32 112 42Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2.4" stroke-linejoin="round"/><path d="M128 46 C136 30 138 20 136 14 C128 22 122 32 118 40Z" fill="#BBF7D0"/>`,
  cluevo:`<path d="M60 58 C56 40 62 30 70 28 L76 44Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2.2"/><path d="M140 58 C144 40 138 30 130 28 L124 44Z" fill="url(#${k}f)" stroke="${c.c3}" stroke-width="2.2"/>`,
  streaka:`<path d="M84 42 C78 26 86 14 92 6 C94 18 98 22 100 24 C102 14 108 8 114 4 C112 16 118 20 122 30 C124 24 128 22 132 22 C130 32 124 40 116 44Z" fill="#FDE68A" stroke="${c.c3}" stroke-width="2.2" stroke-linejoin="round"/><path d="M92 40 C90 30 94 22 98 18 C100 26 104 30 110 34 C112 28 116 26 120 26 C118 34 114 40 108 42Z" fill="#F59E0B" opacity=".85"/>`
 }[v.id];
 const hat=v.id==='cluevo'?`<path d="M52 58 C56 22 144 22 148 58 C134 50 66 50 52 58Z" fill="#7C2D12" stroke="#3B0F06" stroke-width="2.4"/><path d="M58 52 C72 44 128 44 142 52" stroke="#B45309" stroke-width="3" fill="none"/><path d="M52 58 C40 58 36 66 44 70 C54 66 60 64 68 60Z M148 58 C160 58 164 66 156 70 C146 66 140 64 132 60Z" fill="#92400E" stroke="#3B0F06" stroke-width="2"/><circle cx="100" cy="30" r="4" fill="#B45309"/>`:'';
 const emb={
  zappix:`<path d="M103 136 L92 152 L100 152 L96 166 L110 148 L102 148 L106 136Z" fill="#FFF" stroke="${c.c3}" stroke-width="1.6" stroke-linejoin="round"/>`,
  riddlo:`<text x="100" y="161" text-anchor="middle" font-family="Baloo 2,Arial Black,sans-serif" font-weight="800" font-size="24" fill="#fff" stroke="${c.c3}" stroke-width="1.2">?</text>`,
  fractyl:`<text x="100" y="159" text-anchor="middle" font-family="Baloo 2,Arial Black,sans-serif" font-weight="800" font-size="19" fill="#fff" stroke="${c.c3}" stroke-width="1">½</text>`,
  shortix:`<path d="M90 152 L106 152 L106 146 L114 154 L106 162 L106 156 L90 156Z" fill="#fff" stroke="${c.c3}" stroke-width="1.4" stroke-linejoin="round"/>`,
  cluevo:`<text x="100" y="160" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="20" fill="#fff" stroke="${c.c3}" stroke-width="1">√</text>`,
  streaka:`<path d="M100 140 L104 149 L114 150 L106 156 L109 166 L100 160 L91 166 L94 156 L86 150 L96 149Z" fill="#fff" stroke="${c.c3}" stroke-width="1.4" stroke-linejoin="round"/>`
 }[v.id];
 const prop=v.id==='cluevo'?`<g transform="rotate(-20 150 140)"><rect x="146" y="148" width="8" height="26" rx="4" fill="#78350F"/><circle cx="150" cy="138" r="15" fill="#E0F2FE" fill-opacity=".55" stroke="#B45309" stroke-width="5"/><path d="M142 132 C145 128 150 127 154 128" stroke="#fff" stroke-width="2.4" fill="none"/></g>`:'';
 // face
 let eyes,mouth;
 if(m==='faint'){eyes=`<path d="M74 80 L90 94 M90 80 L74 94 M110 80 L126 94 M126 80 L110 94" stroke="${c.eye}" stroke-width="4.5" stroke-linecap="round"/>`;mouth=`<path d="M90 112 C96 106 104 106 110 112" stroke="${c.eye}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;}
 else if(m==='hit'){eyes=`<path d="M72 84 L90 90 L72 96 M128 84 L110 90 L128 96" stroke="${c.eye}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;mouth=`<ellipse cx="100" cy="110" rx="7" ry="8" fill="${c.eye}"/><ellipse cx="100" cy="113" rx="4" ry="3.4" fill="#F87171"/>`;}
 else{const brow=m==='attack'?`<path d="M70 70 L92 77 M130 70 L108 77" stroke="${c.c3}" stroke-width="4.5" stroke-linecap="round"/>`:'';
  const ey=m==='happy'?`<path d="M72 90 C76 78 90 78 94 90 M106 90 C110 78 124 78 128 90" stroke="${c.eye}" stroke-width="5" fill="none" stroke-linecap="round"/>`:
  `<ellipse cx="83" cy="88" rx="12.5" ry="15" fill="#fff" stroke="${c.c3}" stroke-width="1.6"/><ellipse cx="117" cy="88" rx="12.5" ry="15" fill="#fff" stroke="${c.c3}" stroke-width="1.6"/><ellipse cx="85" cy="90" rx="8.6" ry="10.6" fill="url(#${k}e)"/><ellipse cx="115" cy="90" rx="8.6" ry="10.6" fill="url(#${k}e)"/><circle cx="88" cy="85" r="3.6" fill="#fff"/><circle cx="118" cy="85" r="3.6" fill="#fff"/><circle cx="82.5" cy="95" r="1.7" fill="#fff" opacity=".85"/><circle cx="112.5" cy="95" r="1.7" fill="#fff" opacity=".85"/>`;
  eyes=brow+ey;
  mouth=m==='attack'?`<path d="M88 108 C94 118 106 118 112 108Z" fill="${c.eye}"/><path d="M92 109 L95 113 L98 109 M102 109 L105 113 L108 109" fill="#fff"/>`:`<path d="M90 108 C95 116 105 116 110 108" stroke="${c.eye}" stroke-width="3.4" fill="none" stroke-linecap="round"/>${v.id==='zappix'||v.id==='shortix'?`<path d="M96 104 L100 108 L104 104Z" fill="${c.eye}"/>`:''}`;}
 const beak=v.id==='riddlo'?`<path d="M94 100 L100 112 L106 100Z" fill="#FBBF24" stroke="#92400E" stroke-width="1.6" stroke-linejoin="round"/>`:'';
 const snout=v.id==='fractyl'?`<ellipse cx="100" cy="106" rx="18" ry="11" fill="${c.belly}" opacity=".9"/><circle cx="94" cy="103" r="1.8" fill="${c.c3}"/><circle cx="106" cy="103" r="1.8" fill="${c.c3}"/>`:'';
 const cheeks=m==='faint'?'':`<ellipse cx="68" cy="104" rx="8" ry="5" fill="#FB7185" opacity=".35"/><ellipse cx="132" cy="104" rx="8" ry="5" fill="#FB7185" opacity=".35"/>`;
 const marks=v.id==='zappix'?`<path d="M56 92 L64 88 L60 96 L68 94" stroke="${c.c3}" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="M144 92 L136 88 L140 96 L132 94" stroke="${c.c3}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`:'';
 const glyph=o.glyphs===false?'':`<g font-family="Baloo 2,Arial Black,sans-serif" font-weight="800" fill="${c.glow}" opacity=".55"><text x="20" y="44" font-size="18">+</text><text x="170" y="54" font-size="16">×</text><text x="176" y="96" font-size="14">π</text><text x="14" y="88" font-size="14">÷</text></g>`;
 const flip=o.flip?` transform="translate(200 0) scale(-1 1)"`:'';
 return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="vd vd-${v.id} vd-${m}" role="img" aria-label="${v.name}">${g}<g${flip}>
<circle cx="100" cy="112" r="96" fill="url(#${k}a)"/>${glyph}
<ellipse cx="100" cy="190" rx="54" ry="8" fill="#0B1B4D" opacity=".18"/>
${back}
<ellipse cx="62" cy="146" rx="11" ry="16" transform="rotate(25 62 146)" fill="url(#${k}b)" stroke="${c.c3}" stroke-width="2"/>
<ellipse cx="138" cy="146" rx="11" ry="16" transform="rotate(-25 138 146)" fill="url(#${k}b)" stroke="${c.c3}" stroke-width="2"/>
<ellipse cx="100" cy="146" rx="42" ry="38" fill="url(#${k}b)" stroke="${c.c3}" stroke-width="2.4"/>
<ellipse cx="100" cy="154" rx="27" ry="24" fill="${c.belly}" opacity=".92"/>
<circle cx="100" cy="153" r="16" fill="url(#${k}f)" stroke="#fff" stroke-width="2.2"/>${emb}
<ellipse cx="80" cy="182" rx="15" ry="8" fill="url(#${k}b)" stroke="${c.c3}" stroke-width="2"/><ellipse cx="120" cy="182" rx="15" ry="8" fill="url(#${k}b)" stroke="${c.c3}" stroke-width="2"/>
${ears}
<circle cx="100" cy="88" r="46" fill="url(#${k}h)" stroke="${c.c3}" stroke-width="2.6"/>
<ellipse cx="100" cy="100" rx="34" ry="24" fill="${c.belly}" opacity=".55"/>
${hat}${marks}${cheeks}${eyes}${snout}${beak}${mouth}
<ellipse cx="80" cy="58" rx="16" ry="8" transform="rotate(-24 80 58)" fill="#fff" opacity=".32"/>
${prop}
</g></svg>`;
}
window.MM_VEDYONS={list:V,svg,get:id=>V.find(x=>x.id===id)||V[0]};
})();
