/* VEDYA English Explorer: short courses, combo packs and the class format. */
(function(){
var WA='https://wa.me/918010996985?text=';
var ICON={
 phon:'<path d="M3 10v4"/><path d="M7 7v10"/><path d="M11 4v16"/><path d="M15 8v8"/><path d="M19 11v2"/>',
 read:'<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
 voc:'<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
 gram:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 spk:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
 wri:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
 pub:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
 pack:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>'
};
var C=[
 {id:'phon',name:'Phonics & Sound Mastery',n:7,age:'Ages 3–7',col:'#DB2777',
  aim:'Build sound awareness and help beginners connect letters with sounds, blend sounds and read simple words.',
  s:['Letter names versus letter sounds; listening for beginning sounds.','Short vowel sounds and consonant sounds.','Blending: combining sounds to read simple CVC words (cat, pen, sit).','Segmenting: breaking simple words into individual sounds.','Common consonant digraphs (sh, ch, th, ck) and simple word families.','Reading short phrases and simple decodable sentences.','Revision, reading check and individual feedback.'],
  o:['Recognise common letter sounds.','Blend and segment simple words.','Read age-appropriate decodable words and short sentences.']},
 {id:'read',name:'Reading Champion',n:7,age:'Ages 5–10',col:'#7C3AED',
  aim:'Develop accuracy, fluency, vocabulary and basic understanding while reading age-appropriate text.',
  s:['Reading readiness: print direction, tracking and picture clues.','Sight words and high-frequency word practice.','Reading short words and simple sentences with accuracy.','Pausing at punctuation; expression and phrasing.','Finding who, what, where and when in a short passage.','Retelling a story in sequence; beginning, middle and end.','Read-aloud check, comprehension questions and feedback.'],
  o:['Read a level-appropriate passage more accurately.','Use punctuation cues when reading aloud.','Answer simple comprehension questions and retell key events.']},
 {id:'voc',name:'Vocabulary Builder',n:7,age:'Ages 7–14',col:'#0891B2',
  aim:'Expand useful vocabulary and learn to use new words in meaningful sentences.',
  s:['Everyday vocabulary: home, school, food, places and actions.','Naming words, action words and describing words.','Synonyms and antonyms at the right level.','Word families, prefixes and suffixes, and word building.','Context clues: guessing meaning from a sentence or picture.','Using new words in spoken sentences and short descriptions.','Vocabulary game, mini-quiz and a personal word bank.'],
  o:['Learn and recall new words by topic.','Identify simple word relationships.','Use new vocabulary correctly in sentences.']},
 {id:'gram',name:'Grammar Made Easy',n:10,age:'Ages 7–14',col:'#1D4ED8',
  aim:'Build core sentence skills and practical grammar foundations.',
  s:['Sentence basics: words, phrases and complete sentences.','Nouns: common and proper nouns, singular and plural forms.','Pronouns and replacing repeated nouns.','Verbs: action verbs and subject–verb agreement basics.','Adjectives: describing people, places and things.','Articles (a, an, the) and basic prepositions.','Simple present tense and everyday usage.','Simple past and simple future tense.','Capital letters, full stops, question marks and sentence correction.','Sentence-building check and revision.'],
  o:['Identify common parts of speech.','Build clear basic sentences.','Apply the basic rules of punctuation and tense.']},
 {id:'spk',name:'Spoken English Starter',n:10,age:'Ages 7–14',col:'#0F766E',
  aim:'Improve everyday communication, listening, sentence formation and speaking confidence.',
  s:['Introductions: name, age, interests and greetings.','Classroom and everyday expressions; polite requests.','Talking about family, routines and hobbies.','Asking and answering WH- questions.','Describing objects, people and places.','Talking about likes, dislikes and preferences.','Simple present for habits and daily routines.','Role-play: at a shop, at school, on a phone call and meeting someone.','Short talks: About Me and a familiar topic.','Conversation practice, speaking check and feedback.'],
  o:['Introduce themselves confidently.','Ask and answer common questions.','Speak in short, clear sentences in familiar situations.']},
 {id:'wri',name:'Creative Writing',n:7,age:'Ages 8–14',col:'#EA580C',
  aim:'Plan and write clear sentences, paragraphs and short imaginative pieces.',
  s:['Sentence expansion: who, what, where, when and how.','Describing words and sensory details.','Writing a well-ordered paragraph with a topic sentence.','Story structure: characters, setting, problem and ending.','Sequencing words and linking ideas.','Writing a short story, diary entry or personal experience.','Editing for capitals, punctuation, spelling and clarity; sharing the final piece.'],
  o:['Write connected sentences and a structured paragraph.','Organise a short story with a clear sequence.','Review and improve a first draft.']},
 {id:'pub',name:'Public Speaking for Kids',n:7,age:'Ages 7–14',col:'#B45309',
  aim:'Build confidence, clear delivery and age-appropriate presentation skills.',
  s:['What makes a good speaker: posture, voice and eye contact.','Breathing, volume, pace and clear pronunciation.','Organising a short talk: opening, 2–3 points and closing.','Speaking about a favourite book, person, hobby or object.','Storytelling with expression and audience awareness.','Asking and answering questions; managing nervousness.','Final 1–2 minute presentation and helpful feedback.'],
  o:['Prepare and deliver a short, organised talk.','Use a clear voice, a steady pace and confident body language.','Answer simple questions from the audience.']}
];
var P=[
 {id:'pr',name:'Phonics + Reading',n:14,col:'#DB2777',sub:'For young readers',
  parts:[['Sessions 1–7','Phonics & Sound Mastery, from letter sounds to reading short sentences.'],['Sessions 8–14','Reading Champion, with passages chosen to practise the phonics just learned.']]},
 {id:'ec',name:'English Confidence',n:15,col:'#0F766E',sub:'Speak, write and use new words',
  parts:[['Sessions 1–5','Spoken English: introductions, everyday expressions, questions and answers, describing and role-play.'],['Sessions 6–10','Grammar essentials: sentence structure, nouns, pronouns, verbs, adjectives and basic tenses.'],['Sessions 11–15','Vocabulary in context: topic words, synonyms and antonyms, context clues and a final speaking task.']]},
 {id:'ex',name:'English Excellence Camp',n:20,col:'#7C3AED',sub:'The complete English journey',
  parts:[['Sessions 1–4','Phonics and sound awareness: letter sounds, blending, segmenting and word reading.'],['Sessions 5–8','Reading skills: fluency, punctuation, vocabulary in text and comprehension.'],['Sessions 9–12','Grammar: parts of speech, sentence structure, articles and basic tenses.'],['Sessions 13–16','Writing: sentence expansion, paragraphs, sequencing and short creative writing.'],['Sessions 17–20','Speaking and presentation: conversation, role-play, short talks and a final presentation.']]}
];
function ic(p,c){return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';}
var XI=ic('<path d="M18 6 6 18M6 6l12 12"/>');
function wa(t){return WA+encodeURIComponent('Hi VEDYA! I want to know about the '+t+' English course: next batch, timings and fees.');}
function cards(){
 var el=document.getElementById('enCourses');if(!el)return;
 el.innerHTML=C.map(function(c){return '<button class="ec" data-c="'+c.id+'" style="--a:'+c.col+'"><span class="eci">'+ic(ICON[c.id],'#fff')+'</span><span class="ecm"><b>'+c.name+'</b><span class="ecs">'+c.n+' sessions · '+c.age+'</span></span><span class="eca">'+c.aim+'</span><span class="see">See all '+c.n+' sessions</span></button>';}).join('');
 el.querySelectorAll('.ec').forEach(function(b){b.onclick=function(){open(b.dataset.c);};});
 var pk=document.getElementById('enPacks');
 if(pk){pk.innerHTML=P.map(function(p){return '<div class="epk" style="--a:'+p.col+'"><div class="eph"><span class="eci">'+ic(ICON.pack,'#fff')+'</span><div><b>'+p.name+'</b><span>'+p.n+' sessions · '+p.sub+'</span></div></div><ul>'+p.parts.map(function(x){return '<li><em>'+x[0]+'</em>'+x[1]+'</li>';}).join('')+'</ul><a class="btn gh sm" href="'+wa(p.name)+'" target="_blank" rel="noopener">Ask about this pack</a></div>';}).join('');}
}
function open(id){
 var i=C.findIndex(function(c){return c.id===id;});var c=C[i];
 var old=document.querySelector('.dmod');if(old)old.remove();
 var m=document.createElement('div');m.className='dmod';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label',c.name);
 var h='<div class="mb"><button class="x" aria-label="Close">'+XI+'</button><span class="kick" style="color:'+c.col+'">English Explorer · '+c.n+' sessions · '+c.age+'</span><h3>'+c.name+'</h3><p style="color:var(--mut)">'+c.aim+'</p>'+
  '<h4 style="color:'+c.col+'">'+ic(ICON[c.id])+'Session by session</h4><ol class="eso">'+c.s.map(function(x,j){return '<li><b>Session '+(j+1)+'</b><span>'+x+'</span></li>';}).join('')+'</ol>'+
  '<h4 style="color:#16A34A">'+ic('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>')+'By the end, your child can</h4><ul class="chk">'+c.o.map(function(x){return '<li>'+ic('<path d="M20 6 9 17l-5-5"/>','#16A34A')+x+'</li>';}).join('')+'</ul>'+
  '<div class="nav2"><div class="row">'+(i>0?'<button class="btn gh sm" data-go="'+C[i-1].id+'">'+C[i-1].name+'</button>':'')+(i<C.length-1?'<button class="btn gh sm" data-go="'+C[i+1].id+'">'+C[i+1].name+'</button>':'')+'</div><a class="btn sm" href="'+wa(c.name)+'" target="_blank" rel="noopener">Ask about this course</a></div></div>';
 m.innerHTML=h;document.body.appendChild(m);document.body.style.overflow='hidden';
 function close(){m.remove();document.body.style.overflow='';document.removeEventListener('keydown',esc);}
 function esc(e){if(e.key==='Escape')close();}
 document.addEventListener('keydown',esc);
 m.querySelector('.x').onclick=close;m.onclick=function(e){if(e.target===m)close();};
 m.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){document.removeEventListener('keydown',esc);document.body.style.overflow='';open(b.dataset.go);};});
 m.querySelector('.x').focus();
}
window.VEDYA_EN={courses:C,packs:P,open:open};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',cards);else cards();
})();
