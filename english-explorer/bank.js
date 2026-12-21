/* VEDYA English Explorer: Daily 60 practice. Answer is always the first option; the page shuffles them. */
(function(){
const L='Listen. Which word did you hear?';
function li(arr){return arr.map(a=>[L,a,a[0]]);}
function same(snd,key,arr){return arr.map(a=>['Which word has the '+snd+' sound, as in \u201c'+key+'\u201d?',a]);}
const B={};
B['c68-1-a']=[].concat(
 li([['bat','bet','bit','but'],['pen','pan','pin','pun'],['hut','hat','hit','hot'],['big','bag','beg','bug'],['lock','lack','lick','luck'],['fan','fin','fun','fat'],['mop','map','mug','man'],['pit','pat','pet','pot'],['sock','sack','sick','suck'],['dig','dog','dug','dot']]),
 same('short a','apple',[['cat','cake','car','cot'],['jam','jail','jar','gem']]),
 same('short e','egg',[['bed','bee','bead','bird'],['ten','teen','tan','tune']]),
 same('short i','igloo',[['sit','site','seat','sat'],['pin','pine','pen','pan']]),
 same('short o','octopus',[['hot','hope','hoot','hat'],['fox','fax','folk','fix']]),
 same('short u','umbrella',[['cup','cube','cap','cop'],['sun','sin','soon','sane']]),
 [
 ['Which is a complete sentence?',['The boy runs fast.','The boy in the park.','Runs very fast.','Very fast boy.']],
 ['Find the subject: \u201cThe old man smiled.\u201d',['The old man','smiled','old','man smiled']],
 ['Find the predicate: \u201cBirds fly in the sky.\u201d',['fly in the sky','Birds','in the sky','Birds fly']],
 ['Which sentence is a question?',['Where is my bag?','Close the door.','What a lovely day!','I like mangoes.']],
 ['\u201cPlease sit down.\u201d is a',['command','statement','question','exclamation']],
 ['\u201cWhat a beautiful garden!\u201d ends with',['an exclamation mark','a full stop','a question mark','a comma']],
 ['Which sentence begins correctly?',['My dog is brown.','my dog is brown.','my Dog is brown.','MY dog is brown.']],
 ['Complete: \u201cThe cat ___ on the mat.\u201d',['sat','sit on','sitting','to sit']],
 ['In \u201cRiya and her brother went to the zoo\u201d, \u201cRiya and her brother\u201d is the',['subject','predicate','verb','object']],
 ['Put the words in order: is / my / Ravi / friend',['Ravi is my friend.','My is Ravi friend.','Friend my is Ravi.','Is friend Ravi my.']]
 ]);
B['c68-1-b']=[].concat(
 li([['send','sand','sound','sent'],['left','lift','loft','laughed'],['fist','fast','feast','first'],['pocket','packet','bucket','ticket'],['kitten','cotton','button','mitten'],['dusk','desk','disk','dash'],['crest','crust','crisp','cross'],['plant','plump','plum','plan'],['robber','rubber','rabbit','ribbon'],['puppy','poppy','pepper','pipe']]),
 [
 ['Which word does NOT have a short vowel sound?',['kite','cat','cut','cot']],
 ['Which word does NOT have a short vowel sound?',['bead','bed','bad','bud']],
 ['Which word does NOT have a short vowel sound?',['soap','sock','sick','sack']],
 ['Which word does NOT have a short vowel sound?',['pine','pin','pan','pun']],
 ['Which word does NOT have a short vowel sound?',['huge','hug','hog','hag']],
 ['How many sounds are in \u201cfrog\u201d?',['4','3','5','2']],
 ['How many sounds are in \u201cstamp\u201d?',['5','4','6','3']],
 ['Change the vowel in \u201cbig\u201d to make a word for an insect.',['bug','bag','beg','bog']],
 ['Change the vowel in \u201ccap\u201d to make something you drink from.',['cup','cop','cape','cab']],
 ['Which pair has the same vowel sound?',['cat and map','cat and cake','pin and pine','hot and hope']],
 ['Find the predicate: \u201cThe students of Class 7 visited the science museum.\u201d',['visited the science museum','The students of Class 7','Class 7 visited','the science museum']],
 ['Find the subject: \u201cUnder the tree sat an old monkey.\u201d',['an old monkey','Under the tree','sat','the tree']],
 ['Find the subject: \u201cHave you finished your work?\u201d',['you','Have','your work','finished']],
 ['Which is a command (imperative sentence)?',['Don\u2019t touch the wire.','Did you touch the wire?','He touched the wire.','How hot the wire is!']],
 ['Which is NOT a complete sentence?',['Because it was raining.','It was raining.','It rained all day.','Was it raining?']],
 ['Turn into a question: \u201cShe is reading a book.\u201d',['Is she reading a book?','She is reading a book?','Does she reading a book?','Is reading she a book?']],
 ['Which is punctuated correctly?',['What a surprise!','what a surprise!','What a surprise?','What, a surprise!']],
 ['In which sentence is the subject a pronoun?',['They won the match.','The team won the match.','Our school won the match.','Riya won the match.']],
 ['Which is an exclamation?',['How tall this building is!','How tall is this building?','This building is tall.','Look at this tall building.']],
 ['\u201cThe sun rises in the east.\u201d The verb is',['rises','sun','east','in']]
 ]);
B['c68-2-a']=[].concat(
 li([['chip','ship','sip','zip'],['thin','tin','fin','sin'],['shop','chop','stop','top'],['wheel','real','meal','seal'],['phone','bone','cone','tone'],['duck','dug','dock','deck'],['ring','rink','rig','rim'],['mash','math','mat','mass']]),
 [
 ['Which word begins with the same sound as \u201cship\u201d?',['shell','sip','chip','hip']],
 ['Which word begins with the same sound as \u201cchin\u201d?',['chair','shin','kin','tin']],
 ['Which word begins with the same sound as \u201cphone\u201d?',['fan','pan','hone','bone']],
 ['Which word begins with the same sound as \u201cwhale\u201d?',['wet','hat','vet','bat']],
 ['Which digraph completes the word: __ip (a big boat)?',['sh','ch','th','ph']],
 ['Which digraph completes the word: lun__ (the afternoon meal)?',['ch','sh','th','ck']],
 ['Which digraph completes the word: du__ (a bird that quacks)?',['ck','ch','sh','ng']],
 ['Which digraph completes the word: ki__ (the ruler of a country)?',['ng','nk','ck','ch']],
 ['Which digraph completes the word: __one (you call people on it)?',['ph','wh','th','sh']],
 ['Which digraph completes the word: __ree (the number after two)?',['th','sh','ch','wh']],
 ['Which is a proper noun?',['Delhi','city','river','school']],
 ['Which is a common noun?',['teacher','Mrs Rao','Monday','India']],
 ['Choose the collective noun: a ___ of birds',['flock','herd','team','bunch']],
 ['Choose the collective noun: a ___ of cattle',['herd','swarm','pack','crowd']],
 ['Choose the collective noun: a ___ of bees',['swarm','flock','school','herd']],
 ['The plural of \u201cbox\u201d is',['boxes','boxs','boxies','box']],
 ['The plural of \u201cchild\u201d is',['children','childs','childrens','childes']],
 ['The plural of \u201cleaf\u201d is',['leaves','leafs','leafes','leaf']],
 ['Which word is a noun? \u201cHonesty is the best policy.\u201d',['Honesty','is','best','the']],
 ['Which word needs a capital letter?',['mumbai','city','river','bread']],
 ['The plural of \u201cbaby\u201d is',['babies','babys','babyes','babbies']],
 ['Which word is NOT a noun?',['quickly','kindness','school','dog']]
 ]);
B['c68-2-b']=[].concat(
 li([['whale','wail','well','will']].slice(1)),
 [
 ['Which word begins with the same sound as \u201cthin\u201d?',['thick','this','then','tin']],
 ['Which word begins with the same sound as \u201cthis\u201d?',['that','thin','three','sit']],
 ['Which word has the f sound spelt ph?',['graph','grape','group','grip']],
 ['Which word ends with the same sound as \u201cking\u201d?',['song','sink','skin','kind']],
 ['In which word does ch say k?',['school','chair','chin','much']],
 ['In which word does ch say sh?',['chef','cheap','chest','chin']],
 ['How many sounds are in \u201cship\u201d?',['3','4','2','5']],
 ['How many sounds are in \u201clunch\u201d?',['4','5','3','6']],
 ['How many sounds are in \u201cphone\u201d?',['3','5','4','2']],
 ['How many sounds are in \u201cthick\u201d?',['3','5','4','2']],
 ['Which word has a digraph and a blend?',['shrink','ship','stop','cat']],
 ['Which word has the buzzing th, as in \u201cthis\u201d?',['mother','think','bath','three']],
 ['Which spelling is correct?',['elephant','elefant','eliphant','elephent']],
 ['Choose the collective noun: an ___ of soldiers',['army','flock','bunch','litter']],
 ['Choose the collective noun: a ___ of puppies',['litter','herd','swarm','school']],
 ['Choose the collective noun: a ___ of fish',['school','flock','gang','pride']],
 ['Choose the collective noun: a ___ of lions',['pride','pack','herd','flock']],
 ['The plural of \u201cmouse\u201d is',['mice','mouses','meese','mices']],
 ['The plural of \u201cpotato\u201d is',['potatoes','potatos','potatoe','potatys']],
 ['The plural of \u201csheep\u201d is',['sheep','sheeps','sheepes','shep']],
 ['The abstract noun from \u201cbrave\u201d is',['bravery','bravely','braver','braving']],
 ['The abstract noun from \u201cwise\u201d is',['wisdom','wisely','wiser','wising']],
 ['Which sentence uses capital letters correctly?',['We visited the Taj Mahal in Agra.','we visited the taj mahal in agra.','We visited the Taj mahal in agra.','We Visited The Taj Mahal In Agra.']],
 ['The toys belong to many children. Choose: \u201cThe ___ toys are in the box.\u201d',['children\u2019s','childrens\u2019','childs\u2019','children']],
 ['Find the collective noun: \u201cThe jury gave its decision.\u201d',['jury','decision','gave','its']],
 ['Which noun is uncountable?',['water','bottle','glass','cup']],
 ['Which word is a proper noun?',['Diwali','festival','lamp','sweet']],
 ['The feminine of \u201clion\u201d is',['lioness','lionin','lionet','lionie']],
 ['Which words are all nouns in \u201cThe teacher gave Riya a prize.\u201d?',['teacher, Riya, prize','gave, prize','The, a','teacher, gave']],
 ['The plural of \u201ctooth\u201d is',['teeth','tooths','teeths','toothes']]
 ]);
B['c910-1-a']=[].concat(
 li([['sheep','ship','shop','shape'],['live','leave','love','life'],['fool','full','fall','fill'],['seat','sit','set','sat'],['pull','pool','pole','pill'],['heel','hill','hell','hall'],['fill','feel','fall','fell'],['still','steal','stall','stale']]),
 [
 ['Which word has the vowel /iː/?',['sea','sit','set','sat']],
 ['Which word has the vowel /ɪ/?',['fish','feet','fun','fat']],
 ['Which word has the vowel /uː/?',['moon','book','cup','cot']],
 ['Which word has the vowel /ʊ/?',['book','boot','bat','bit']],
 ['Which word has the vowel /æ/?',['cat','cut','cart','kit']],
 ['Which word has the vowel /ʌ/?',['cup','cap','cop','cope']],
 ['Which word has the vowel /e/?',['bed','bead','bad','bud']],
 ['In IPA, the mark ː means',['the vowel is long','the vowel is silent','the syllable is stressed','the word is a noun']],
 ['In /ˈtiːtʃə/, the mark ˈ shows',['the stressed syllable','a long vowel','a silent letter','a pause']],
 ['About how many sounds does English have?',['44','26','52','36']],
 ['She ___ to school every day.',['walks','walked','is walking','has walked']],
 ['Look! It ___.',['is raining','rains','rained','has rain']],
 ['We ___ the match yesterday.',['watched','watch','have watched','are watching']],
 ['I ___ my homework already.',['have finished','finish','am finishing','will finished']],
 ['They ___ football when it started to rain.',['were playing','are playing','play','have played']],
 ['By next year, she ___ her course.',['will have completed','completes','has completed','completed']],
 ['He ___ here since 2019.',['has lived','lives','is living','lived']],
 ['The train ___ before we reached the station.',['had left','has left','leaves','is leaving']],
 ['I ___ you tomorrow.',['will call','called','have called','am call']],
 ['Name the tense: \u201cThey have been waiting for an hour.\u201d',['present perfect continuous','present continuous','past perfect','present perfect']],
 ['Name the tense: \u201cShe had written the letter.\u201d',['past perfect','simple past','present perfect','past continuous']],
 ['Name the tense: \u201cI will be travelling at 9 pm.\u201d',['future continuous','simple future','future perfect','present continuous']]
 ]);
B['c910-1-b']=[].concat(
 li([['living','leaving','loving','laving'],['feeling','filling','falling','felling'],['eat','it','at','ate'],['bin','bean','ban','bone'],['will','wheel','well','wall'],['slip','sleep','slap','slope'],['look','luck','lock','lake'],['food','foot','fat','fit']]),
 [
 ['Which word has the vowel /ɜː/?',['bird','bead','bad','bud']],
 ['Which word has the vowel /ɑː/?',['car','cat','cut','cot']],
 ['Which word has the vowel /ɔː/?',['door','dog','done','dish']],
 ['The schwa /ə/ is heard in the first syllable of',['about','apple','army','airport']],
 ['Which pair is a minimal pair?',['ship and sheep','ship and ships','fish and ship','sheep and lamb']],
 ['Which word is /fʊl/?',['full','fool','fill','feel']],
 ['Which word is /buːt/?',['boot','but','bout','bought']],
 ['Which word is /kʌp/?',['cup','cap','cop','coop']],
 ['In \u201cwomen\u201d, the first vowel sound is',['/ɪ/','/ʊ/','/əʊ/','/ɒ/']],
 ['Which word has a different vowel sound from the other three?',['food','blood','flood','mud']],
 ['If it ___ tomorrow, we will cancel the trip.',['rains','will rain','rained','is raining']],
 ['She ___ for two hours when the power went off.',['had been studying','has been studying','was studied','studies']],
 ['I ___ him since we were in Class 3.',['have known','know','am knowing','knew']],
 ['Water ___ at 100 °C at sea level.',['boils','is boiling','boiled','will boil']],
 ['When I reached home, my mother ___ dinner, so I helped her.',['was cooking','cooks','is cooking','will cook']],
 ['The film ___ by the time we got to the cinema.',['had already started','has already started','already starts','is already starting']],
 ['Choose the correct sentence.',['I saw that film last week.','I have seen that film last week.','I have saw that film last week.','I seen that film last week.']],
 ['Choose the correct sentence.',['She has been working here for five years.','She is working here since five years.','She works here since five years.','She has worked here since five years.']],
 ['Next month, they ___ married for 25 years.',['will have been','will be being','are','have been']],
 ['He usually ___ tea, but today he ___ coffee.',['drinks; is drinking','is drinking; drinks','drink; drinks','drank; drink']],
 ['Name the tense: \u201cThe guests will have left by midnight.\u201d',['future perfect','future continuous','simple future','present perfect']],
 ['I ___ to Delhi three times.',['have been','was been','have went','am been']]
 ]);
B['c910-2-a']=[].concat(
 li([['van','fan','ban','pan'],['zip','sip','ship','chip'],['west','vest','best','rest'],['vine','wine','fine','line'],['view','few','new','chew'],['thin','tin','sin','fin'],['very','wary','merry','ferry'],['save','safe','same','sale']]),
 [
 ['Which sound is voiced?',['/v/','/f/','/p/','/s/']],
 ['Which sound is voiceless?',['/s/','/z/','/b/','/d/']],
 ['The voiced partner of /p/ is',['/b/','/t/','/k/','/f/']],
 ['The voiced partner of /s/ is',['/z/','/ʃ/','/θ/','/t/']],
 ['The voiceless partner of /v/ is',['/f/','/w/','/b/','/p/']],
 ['For /v/, the top teeth touch',['the lower lip','the tongue','the top lip','nothing']],
 ['For /w/, the lips are',['rounded and not touching the teeth','pressed together','touching the teeth','wide open']],
 ['Which word begins with /ð/?',['this','thin','thank','three']],
 ['Which word begins with /θ/?',['think','they','these','those']],
 ['Which word begins with /w/?',['wet','vet','fret','net']],
 ['The boy ___ cricket every evening.',['plays','play','playing','are playing']],
 ['My parents ___ teachers.',['are','is','was','has']],
 ['Each of the students ___ a book.',['has','have','are having','were having']],
 ['Everyone ___ present today.',['is','are','were','have']],
 ['The news ___ good.',['is','are','were','have been']],
 ['Mathematics ___ my favourite subject.',['is','are','were','have']],
 ['Ravi and Sam ___ best friends.',['are','is','was','has']],
 ['One of my friends ___ in Pune.',['lives','live','are living','have lived']],
 ['The scissors ___ on the table.',['are','is','was','has been']],
 ['Neither Riya nor her friends ___ late.',['were','was','is','has']],
 ['Either my brothers or my sister ___ coming.',['is','are','were','have']],
 ['Bread and butter ___ my favourite breakfast.',['is','are','were','have']]
 ]);
B['c910-2-b']=[].concat(
 li([['vet','wet','bet','net'],['worse','verse','nurse','purse'],['veil','whale','sale','tale'],['wary','vary','marry','carry'],['proof','prove','groove','roof'],['rise','rice','ride','ripe'],['buzz','bus','but','bud'],['breath','breathe','bread','breed']]),
 [
 ['In \u201cbreathe\u201d, th is',['voiced /ð/','voiceless /θ/','silent','/t/']],
 ['In \u201cbreath\u201d, th is',['voiceless /θ/','voiced /ð/','silent','/d/']],
 ['Which pair differs only in voicing?',['bus and buzz','bus and bun','bus and boss','buzz and fuzz']],
 ['Which pair has /s/ in the noun and /z/ in the verb?',['advice and advise','belief and believe','proof and prove','cloth and clothe']],
 ['Which pair has /f/ in the noun and /v/ in the verb?',['belief and believe','advice and advise','cloth and clothe','use and use']],
 ['Which word does NOT begin with a voiced sound?',['pen','bin','van','zoo']],
 ['Which word ends with a voiced sound?',['dogs','cats','books','ships']],
 ['Which word begins with /w/ but is spelt with o?',['one','own','oven','open']],
 ['Which word has a silent w?',['write','wet','wind','way']],
 ['Which word begins with /v/?',['vote','wait','what','won']],
 ['The quality of these mangoes ___ excellent.',['is','are','were','have been']],
 ['A number of students ___ absent today.',['are','is','was','has been']],
 ['The number of students in our class ___ forty.',['is','are','were','have']],
 ['Physics ___ difficult for some students.',['is','are','were','have']],
 ['The committee ___ its decision.',['has announced','have announced','are announcing','were announced']],
 ['Ten kilometres ___ a long distance to walk.',['is','are','were','have']],
 ['Not only the students but also the teacher ___ excited.',['was','were','are','have']],
 ['Everybody in the hostels ___ to follow the rules.',['has','have','are','were']],
 ['Neither of the answers ___ correct.',['is','are','were','have']],
 ['The teacher, along with her students, ___ the museum today.',['is visiting','are visiting','were visiting','have visited']],
 ['There ___ many reasons for his success.',['are','is','was','has']],
 ['Choose the correct sentence.',['Each of the girls has her own room.','Each of the girls have their own room.','Each of the girls have her own room.','Each of the girl has her own room.']]
 ]);

B['g13-1-a']=[].concat(
 li([['sun','run','fun','bun'],['cat','cot','cut','kit'],['pig','peg','pug','pin'],['dog','log','fog','dig'],['bed','bad','bud','bid']]),
 [
 ['Which word starts with the same sound as \u201csun\u201d?',['sock','map','top','bat']],
 ['Which word starts with the same sound as \u201cmap\u201d?',['moon','cat','dog','pen']],
 ['Which word starts with the same sound as \u201cball\u201d?',['bat','doll','cap','fan']],
 ['Which word starts with the same sound as \u201cfish\u201d?',['fan','hen','lip','nut']],
 ['Which word has the short a sound, as in \u201capple\u201d?',['hat','hot','hut','hit']],
 ['Which word rhymes with \u201ccat\u201d?',['hat','cup','dog','sun']],
 ['Which word rhymes with \u201cpen\u201d?',['ten','pin','pan','pot']],
 ['Which letter does \u201cdog\u201d start with?',['d','b','g','p']],
 ['Which is a full sentence?',['The dog is big.','the dog','Big dog the','dog is']],
 ['What comes at the end of a sentence?',['a full stop','a capital letter','a comma','a number']]
 ]);
B['g13-1-b']=[].concat(
 li([['ship','sip','chip','shop'],['frog','fog','from','flag'],['tent','ten','test','text'],['jump','bump','lump','dump'],['clap','cap','lap','slap']]),
 [
 ['How many sounds are in \u201ccat\u201d?',['3','2','4','1']],
 ['How many sounds are in \u201cship\u201d?',['3','4','2','5']],
 ['How many sounds are in \u201cfrog\u201d?',['4','3','5','2']],
 ['Which word has sh?',['shell','sell','cell','bell']],
 ['Which word has ch?',['chin','shin','thin','tin']],
 ['Put the sounds together: d-u-ck',['duck','dock','deck','dusk']],
 ['Put the sounds together: s-t-o-p',['stop','spot','step','top']],
 ['Which word needs a capital letter?',['riya','cat','ball','tree']],
 ['Which word rhymes with \u201cring\u201d?',['sing','rung','rang','ran']],
 ['Choose: I ___ a red ball.',['have','has','having','is']]
 ]);
B['g45-1-a']=[].concat(
 li([['black','back','block','lack'],['clap','cap','clip','lap'],['flag','flat','lag','bag'],['green','grin','grown','greet'],['train','rain','trim','tray'],['stop','top','step','shop']]),
 [
 ['Which word begins with a blend?',['frog','ship','cat','egg']],
 ['Which word begins with a blend?',['spoon','moon','soon','noon']],
 ['Which blend completes __ain (it runs on rails)?',['tr','br','dr','gr']],
 ['Which blend completes __ag (cloth on a pole)?',['fl','bl','cl','sl']],
 ['Which blend completes __oon (you eat soup with it)?',['sp','st','sw','sk']],
 ['One dog, two ___',['dogs','doges','doggs','dog']],
 ['One bus, two ___',['buses','buss','bus','bues']],
 ['Which word is a noun?',['tree','run','happy','slowly']],
 ['Which word is a verb?',['jump','table','green','soft']]
 ]);
B['g45-1-b']=[].concat(
 li([['street','treat','sweet','stream'],['spring','sing','string','sting'],['splash','slash','smash','flash'],['scrub','crab','club','shrub']]),
 [
 ['How many sounds are in \u201cstreet\u201d?',['5','6','4','3']],
 ['How many sounds are in \u201cspring\u201d?',['5','6','4','7']],
 ['Which word has a three-letter blend?',['string','sting','ring','sing']],
 ['Which word has a digraph, not a blend?',['chip','clip','crib','crisp']],
 ['Which spelling is correct?',['splash','splach','spalsh','splsh']],
 ['Choose the pronoun: Riya lost ___ pen.',['her','she','hers','herself']],
 ['Choose: ___ and I went to the park.',['He','Him','His','Me']],
 ['The plural of \u201cchild\u201d is',['children','childs','childes','childrens']],
 ['Which sentence is correct?',['The birds sing sweetly.','The birds sings sweetly.','The bird sing sweetly.','The birds singing sweetly.']],
 ['Find the describing word: \u201cThe tall girl ran.\u201d',['tall','girl','ran','The']],
 ['Choose the opposite of \u201chot\u201d.',['cold','warm','big','wet']]
 ]);
['1','2'].forEach(d=>['a','b'].forEach(p=>{B['g68-'+d+'-'+p]=B['c68-'+d+'-'+p];B['g910-'+d+'-'+p]=B['c910-'+d+'-'+p];}));
window.EE_BANK=B;
})();
