window.SDC = window.SDC || {};
window.SDC[8] = [
{
  day: 1,
  case: "The Case of the Spoiled Bread",
  topic: "The Invisible Living World",
  v: "chlorovyn",
  cmd: "Chlorovyn, use Leaf Lens!",
  myth: "All microbes cause disease",
  hook: [
    "On a rainy Monday in a Pune housing colony, Meher opens the bread tin and finds fuzzy grey-green spots on the last slices. Her grandmother frowns: 'Microbes did this. Throw out the curd too, it is full of microbes!'",
    "Jugnu lights the portal and a Glitchling whispers its rumour across the colony: every microbe is a germ that makes us sick. Detectives, are all microbes really our enemies?"
  ],
  predict: {
    q: "Curd sets when a spoonful of old curd is added to warm milk. What makes it set?",
    o: ["Heat from the milk alone", "Bacteria from the old curd", "Sugar added to the milk", "Air entering the bowl"],
    a: 1,
    e: [
      "Warmth helps, but warm milk on its own does not turn into curd.",
      "Correct. Lactobacillus bacteria in the old curd multiply and turn milk into curd.",
      "No sugar is needed; curd sets without it.",
      "Air does not set curd; covered bowls set curd perfectly well."
    ]
  },
  clues: [
    { h: "Clue 1: A world too small to see", t: "Microorganisms, or microbes, are living things so small that most can be seen only with a microscope. The main groups are bacteria, fungi, protozoa and algae. Viruses are even smaller and can multiply only inside living cells." },
    { h: "Clue 2: The mould on the bread", t: "The fuzzy patches on stale bread are a fungus called bread mould. Its thin threads grow into the bread, and its tiny spores float in the air and start new patches wherever they land on moist food." },
    { h: "Clue 3: Microbes that help us", t: "Lactobacillus turns milk into curd, and yeast, a fungus, makes dough rise. Rhizobium in the root nodules of pea and gram plants fixes nitrogen, decomposers turn dead matter into compost, and some moulds give us antibiotics such as penicillin." },
    { h: "Clue 4: Microbes that harm us", t: "Only some microbes, called pathogens, cause diseases such as cholera, typhoid and malaria. Others spoil food and may make it poisonous. Keeping food cool, dry and covered slows down their growth." }
  ],
  lab: {
    type: "bench",
    title: "Virtual Lab: The Breathing Yeast",
    aim: "To find out what yeast does to warm sugar water and which gas it gives out.",
    materials: ["Conical flask", "Lukewarm water", "Sugar", "Dry yeast", "Delivery tube", "Lime water"],
    safety: "Virtual lab. In a real lab use only lukewarm water, never boiling water, and do not taste anything.",
    vessel: "flask",
    start: { color: "#dbeafe", level: 0.45, solid: null, label: "Warm sugar water", temp: 37 },
    steps: [
      { b: "Add a spoon of dry yeast", fx: { color: "#efe6cf", label: "Yeast + sugar water" }, obs: "The water turns pale cream and cloudy. Nothing else seems to happen at first." },
      { b: "Wait 30 minutes", fx: { bubbles: true, level: 0.6, label: "Froth rising" }, obs: "Tiny bubbles rise and a froth forms on top. The flask smells a little like alcohol." },
      { b: "Pass the gas into lime water", fx: { color: "#eef0f2", label: "Lime water turns milky" }, obs: "The clear lime water turns milky. This shows the gas given out by the yeast is carbon dioxide." },
      { b: "Repeat with ice-cold water", fx: { color: "#efe6cf", bubbles: false, level: 0.45, temp: 5, label: "Cold: hardly any bubbles" }, obs: "In ice-cold water only a few bubbles appear even after 30 minutes. Yeast works very slowly in the cold." }
    ],
    result: "Yeast feeds on sugar and gives out carbon dioxide gas and a little alcohol; warmth helps it work, and cold slows it down."
  },
  strike: {
    bust: "Myth busted: only a few microbes cause disease; most are harmless and many, like yeast, Lactobacillus, Rhizobium and decomposers, are useful.",
    connect: "Every bowl of curd, every soft idli and every rich compost pit is the work of friendly microbes."
  },
  write: {
    reasons: [
      { q: "Give reason: Bread dough rises when yeast is added to it.", model: "Yeast is a fungus that respires using the sugar in the dough. It gives out carbon dioxide gas. The gas bubbles get trapped in the dough, so it swells and becomes soft and spongy.", keys: ["yeast", "sugar", "carbon dioxide", "bubbles", "trapped"] },
      { q: "Give reason: Farmers often grow pea or gram between two wheat crops.", model: "Pea and gram are legumes. Rhizobium bacteria in their root nodules fix nitrogen from the air into compounds that plants can use. This adds nitrogen to the soil naturally, so the next wheat crop needs less fertiliser.", keys: ["legume", "rhizobium", "root nodules", "fix nitrogen", "fertiliser"] }
    ],
    short: [
      { q: "Name two useful and two harmful microorganisms and state what each does.", model: "Useful: Lactobacillus turns milk into curd; yeast makes dough rise. Harmful: the cholera bacterium spreads through dirty water and causes cholera; the protozoan Plasmodium causes malaria.", keys: ["lactobacillus", "yeast", "cholera", "plasmodium", "malaria"] },
      { q: "What is fermentation? Give one example.", model: "Fermentation is the process in which microorganisms such as yeast break down sugar, producing alcohol and carbon dioxide (or acids). Example: yeast fermenting the sugar in bread dough or idli batter.", keys: ["microorganisms", "sugar", "yeast", "alcohol", "carbon dioxide"] }
    ],
    explain: { q: "Write an observation report: one moist slice of bread was kept in a closed box at room temperature and one dry slice in a refrigerator for four days. What would you see, and why?", model: "Aim: to find what helps bread mould grow. Observation: the moist, warm slice grows fuzzy grey-green patches of mould; the cold, dry slice shows little or no mould. Reason: mould spores from the air grow fast where there is moisture, warmth and food. Conclusion: cold and dry conditions slow the growth of microbes, which is why we refrigerate food.", keys: ["spores", "moisture", "warmth", "mould", "refrigerator", "slows"] }
  },
  game: {
    type: "sort",
    title: "Sort It: useful or harmful microbes",
    intro: "The Glitchling has mixed up the Microbe Files; drag each microbe job into the right drawer.",
    bins: ["Useful", "Harmful"],
    items: [
      { t: "Lactobacillus sets curd", bin: 0 },
      { t: "Cholera bacteria in water", bin: 1 },
      { t: "Yeast raises bread dough", bin: 0 },
      { t: "Malaria protozoan Plasmodium", bin: 1 },
      { t: "Rhizobium fixes nitrogen", bin: 0 },
      { t: "Mould spoiling stored grain", bin: 1 },
      { t: "Decomposers make compost", bin: 0 },
      { t: "Common cold virus", bin: 1 },
      { t: "Penicillin from a mould", bin: 0 },
      { t: "Rust fungus on wheat", bin: 1 }
    ]
  },
  quiz: [
    { q: "Which of these is a fungus that makes bread dough rise?", o: ["Lactobacillus", "Rhizobium", "Yeast", "Amoeba"], a: 2, e: "Yeast is a single-celled fungus used in baking." },
    { q: "Which gas makes bread dough and idli batter puff up?", o: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], a: 0, e: "Fermenting microbes give out carbon dioxide, which gets trapped as bubbles." },
    { q: "Viruses are different from bacteria because viruses", o: ["are larger than bacteria", "make their own food", "live freely in soil", "multiply only inside living cells"], a: 3, e: "Viruses can reproduce only inside the cells of a host." },
    { q: "Rhizobium bacteria live in the root nodules of", o: ["wheat", "pea and gram plants", "rice", "mango trees"], a: 1, e: "Rhizobium lives in the root nodules of legumes such as pea and gram." },
    { q: "Amoeba and Plasmodium belong to which group of microorganisms?", o: ["Bacteria", "Fungi", "Protozoa", "Algae"], a: 2, e: "Both are single-celled protozoa." },
    { q: "A bakery's dough did not rise on a very cold morning. The best explanation is that", o: ["the yeast turned into bacteria", "sugar cannot be used by yeast", "cold air pushed the dough down", "yeast works slowly at low temperature, so little gas formed"], a: 3, e: "Yeast is most active in warmth; in the cold it produces very little carbon dioxide." },
    { q: "Penicillin, the first antibiotic, was obtained from", o: ["a mould (fungus)", "a virus", "an alga", "a protozoan"], a: 0, e: "Alexander Fleming found penicillin in the mould Penicillium." },
    { q: "Which method of preserving food works mainly by removing the water that microbes need?", o: ["Refrigeration", "Drying in the sun", "Adding vinegar", "Boiling"], a: 1, e: "Microbes cannot grow without moisture, so dried food keeps longer." }
  ],
  home: {
    kit: ["Clean plastic bottle", "Balloon", "Dry yeast (1 teaspoon)", "Sugar (2 teaspoons)", "Lukewarm water (half a cup)", "A second bottle and balloon with cold water"],
    steps: [
      "Pour lukewarm water, warm like a bath and not hot, into the bottle.",
      "Add the sugar and the yeast and swirl gently to mix.",
      "Stretch the balloon over the mouth of the bottle.",
      "Keep the bottle in a warm place and check the balloon every 10 minutes for 40 minutes.",
      "Set up the second bottle with cold water in the same way and compare the two balloons."
    ],
    safety: "Use only lukewarm tap water, never boiling water, and do not drink the mixture; ask an adult before using the kitchen.",
    record: "Aim, what I did, drawings of both balloons at 0, 20 and 40 minutes, what I saw (froth, swelling, smell) and what I learnt about the gas yeast gives out."
  },
  teacher: {
    flow: "Case 0–5: show the mouldy bread and a bowl of curd and ask 'friend or foe?'. Clue hunt 5–17: one clue every three minutes; pause on Clue 3 to list microbe jobs at home. Lab 17–27: run the yeast flask and take predictions before the lime water step. Strike 27–32: students say the bust line aloud. Writing desk 32–45: model the first give-reason answer on screen, students write the second alone. Game and quiz 45–55: sort game in teams, then the 8 MCQs. Notebook 55–60: explain the balloon experiment for home.",
    watch: "Students think all microbes are germs; they call yeast a bacterium (it is a fungus); they believe viruses are a kind of bacteria or can be killed by antibiotics.",
    marking: "Give reason: 1 mark for yeast using sugar, 1 mark for carbon dioxide given out and trapped as bubbles. Short answers: 1 mark per two correct microbe-and-role pairs, or for a correct definition plus example. Report: 1 mark each for observation, reason (moisture, warmth, spores) and conclusion."
  }
},
{
  day: 2,
  case: "The Case of the Spreading Cold",
  topic: "Health: The Ultimate Treasure",
  v: "vanadhira",
  cmd: "Vanadhira, use Antibody Lock!",
  myth: "Antibiotics cure a cold",
  hook: [
    "After the monsoon picnic, half of Class 8B at a Chennai school is sneezing and coughing. Ishaan's neighbour says confidently, 'Just take an antibiotic, it finishes a cold in one day.'",
    "Jugnu lights the portal and the Glitchling floats its rumour through the staffroom: antibiotics cure every cold. Detectives, what really defeats a cold virus?"
  ],
  predict: {
    q: "The common cold is caused by a virus. What actually destroys the virus inside the body?",
    o: ["An antibiotic tablet", "The body's own immune system", "Eating cold ice cream", "A hot water bath"],
    a: 1,
    e: [
      "Antibiotics act on bacteria, not on viruses.",
      "Correct. White blood cells and antibodies clear the virus, usually within a week.",
      "Ice cream neither causes nor cures a cold.",
      "A warm bath may feel nice but does not kill viruses inside the body."
    ]
  },
  clues: [
    { h: "Clue 1: Health is more than no illness", t: "Good health means being well in body, mind and social life, not just being free of disease. Balanced food, clean water, sleep, exercise and hygiene keep the body's defences strong." },
    { h: "Clue 2: Diseases that spread", t: "Communicable diseases such as cold, flu, tuberculosis, cholera and dengue are caused by pathogens and spread through air, water, food, touch or carriers like mosquitoes. Non-communicable diseases such as diabetes do not pass from person to person." },
    { h: "Clue 3: Antibiotics fight bacteria, not viruses", t: "Antibiotics kill bacteria or stop them growing by attacking parts that only bacteria have, such as the cell wall. Viruses have no such parts and hide inside our own cells, so antibiotics cannot harm them. Using antibiotics when not needed helps bacteria become resistant." },
    { h: "Clue 4: The body remembers", t: "White blood cells make antibodies that fit one particular germ, like a key in a lock. After an infection or a vaccine, memory cells stay ready, so the next attack is stopped quickly. A vaccine uses a weakened, killed or harmless part of a germ to train this memory." }
  ],
  lab: {
    type: "bench",
    title: "Virtual Lab: The Germ Plate",
    aim: "To see how handwashing and antibiotics affect the growth of bacteria on a nutrient plate.",
    materials: ["Sealed nutrient agar dish", "Soap and water", "Antibiotic paper disc", "Warm incubator"],
    safety: "Virtual lab. Real germ plates are kept sealed, handled only by a teacher and then destroyed safely.",
    vessel: "dish",
    start: { color: "#f2e3b3", level: 0.3, solid: null, label: "Fresh agar plate", temp: null },
    steps: [
      { b: "Touch the plate with an unwashed finger", fx: { label: "Unwashed finger print" }, obs: "Nothing can be seen yet. The microbes from the finger are far too small to see." },
      { b: "Keep the plate warm for two days", fx: { ppt: "#d8a838", temp: 37, label: "Many colonies grew" }, obs: "Dozens of round cream and yellow spots appear. Each spot is a colony of millions of bacteria that grew from just a few." },
      { b: "Repeat with a soap-washed finger", fx: { ppt: "#efdfa0", label: "Only a few colonies" }, obs: "This plate shows only a few small colonies. Washing with soap for 20 seconds removed most of the microbes." },
      { b: "Place an antibiotic disc on the bacteria", fx: { glow: "#ffffff", label: "Clear ring around the disc" }, obs: "After a day, a clear ring forms around the disc where bacteria could not grow. A cold virus would not be stopped this way, because antibiotics do not act on viruses." }
    ],
    result: "Soap washing removes most microbes and antibiotics stop bacteria, but antibiotics have no effect on viruses such as the cold virus."
  },
  strike: {
    bust: "Myth busted: antibiotics act only on bacteria, so they cannot cure a cold, which is caused by a virus; rest, fluids and the body's immunity clear it.",
    connect: "Take antibiotics only when a doctor prescribes them, and finish the full course, so bacteria do not become resistant."
  },
  write: {
    reasons: [
      { q: "Give reason: Antibiotics do not cure the common cold.", model: "The common cold is caused by viruses. Antibiotics work only against bacteria by attacking parts like the cell wall, which viruses do not have. Viruses also multiply inside our own cells, so antibiotics cannot reach or kill them.", keys: ["virus", "bacteria", "cell wall", "inside our cells", "antibiotics"] },
      { q: "Give reason: A vaccinated child usually does not fall ill when the real germ attacks later.", model: "A vaccine contains a weakened, killed or harmless part of a germ. It makes the body produce antibodies and memory cells against that germ. When the real germ enters later, the memory cells recognise it and destroy it quickly, before it can cause disease.", keys: ["weakened", "antibodies", "memory cells", "recognise", "quickly"] }
    ],
    short: [
      { q: "Differentiate between communicable and non-communicable diseases with one example each.", model: "Communicable diseases are caused by pathogens and spread from one person to another, for example tuberculosis or chickenpox. Non-communicable diseases are not caused by germs passed between people and do not spread by contact, for example diabetes or high blood pressure.", keys: ["pathogens", "spread", "person to person", "diabetes", "tuberculosis"] },
      { q: "List four ways in which communicable diseases spread.", model: "Through air (coughs and sneezes); through contaminated water and food; through direct contact or touch; through carriers such as mosquitoes and houseflies.", keys: ["air", "water", "food", "contact", "mosquitoes"] }
    ],
    explain: { q: "Explain in your own words how a vaccine trains the body, using the idea of a lock and a key.", model: "Each germ has a special shape on its surface, like a lock. White blood cells make antibodies shaped like a key that fits only that lock. A vaccine shows the body a harmless copy of the lock, so the body practises making the right key and keeps memory cells. When the real germ arrives later, the keys are made fast and the germ is locked down before we fall ill.", keys: ["antibodies", "white blood cells", "harmless", "memory cells", "fits only", "fast"] }
  },
  game: {
    type: "mythfact",
    title: "Myth or Fact",
    intro: "The Glitchling has pinned eight health notices on the school board; stamp each one Myth or Fact.",
    items: [
      { t: "Antibiotics kill the viruses that cause flu.", fact: false, why: "Antibiotics act on bacteria; flu is caused by a virus." },
      { t: "Washing hands with soap for 20 seconds removes most germs.", fact: true, why: "Soap lifts germs off the skin and water rinses them away." },
      { t: "The female Anopheles mosquito spreads malaria.", fact: true, why: "It carries the Plasmodium protozoan from one person to another." },
      { t: "You should stop an antibiotic course as soon as you feel better.", fact: false, why: "Stopping early can leave strong bacteria alive, which may become resistant." },
      { t: "Diabetes can spread by sharing a lunch box.", fact: false, why: "Diabetes is a non-communicable disease and does not spread." },
      { t: "Vaccines train the body to make antibodies before a real infection.", fact: true, why: "They build memory cells so the body reacts quickly later." },
      { t: "Covering your mouth while sneezing reduces the spread of colds.", fact: true, why: "It stops droplets carrying viruses from flying into the air." },
      { t: "A person who looks healthy can never carry germs.", fact: false, why: "Some people carry and spread germs without showing symptoms." }
    ]
  },
  quiz: [
    { q: "Antibiotics are effective against", o: ["viruses", "bacteria", "all germs", "allergies"], a: 1, e: "Antibiotics kill or stop the growth of bacteria only." },
    { q: "Which of these is a non-communicable disease?", o: ["Tuberculosis", "Chickenpox", "Cholera", "Diabetes"], a: 3, e: "Diabetes does not spread from one person to another." },
    { q: "Dengue spreads mainly through", o: ["mosquito bites", "contaminated water", "handshakes", "eating sweets"], a: 0, e: "The Aedes mosquito carries the dengue virus." },
    { q: "The proteins made by white blood cells that lock onto a particular germ are called", o: ["hormones", "enzymes", "antibodies", "vitamins"], a: 2, e: "Antibodies are made to fit one specific germ." },
    { q: "Which statement about vaccines is correct?", o: ["They are given only after a person falls ill", "They contain antibiotics", "They are made only for adults", "They prepare the immune system before infection"], a: 3, e: "Vaccines build immunity in advance." },
    { q: "Rohan stopped his antibiotics on day 2 of a 5-day course because he felt fine. The main risk is that", o: ["his illness will turn into a virus", "surviving bacteria may multiply again and become resistant", "the medicine will turn into a vaccine", "his antibodies will stop working forever"], a: 1, e: "The bacteria that survive are the toughest ones, and they can become resistant." },
    { q: "Polio drops given to young children are an example of", o: ["an antibiotic", "a painkiller", "a vaccine", "a vitamin supplement"], a: 2, e: "The oral polio vaccine trains the body to resist the polio virus." },
    { q: "Cholera and typhoid are best prevented in a community by", o: ["drinking safe boiled or filtered water", "taking antibiotics every week", "wearing woollen clothes", "staying out of sunlight"], a: 0, e: "Both spread through contaminated water and food." }
  ],
  home: {
    kit: ["A pinch of craft glitter", "A few drops of cooking oil or hand cream", "Soap and water", "Paper towel", "A family member to help"],
    steps: [
      "Rub a few drops of oil on your palms and sprinkle a pinch of glitter: these are your 'germs'.",
      "Shake hands with a family member, then touch a doorknob, a pencil and a cup.",
      "Count how many people and objects now have glitter on them.",
      "Rinse your hands with plain water for 5 seconds and look at how much glitter is left.",
      "Wash again with soap for 20 seconds, scrubbing between fingers and under nails, and compare."
    ],
    safety: "Keep glitter away from eyes and mouth, wipe every surface you touched afterwards and wash your hands well.",
    record: "Aim, what I did, a list of objects that picked up glitter, how much was left after a water-only rinse and after a soap wash, and what this teaches me about how germs spread."
  },
  teacher: {
    flow: "Case 0–5: show the coughing class and take a quick vote on 'antibiotics cure colds'. Clue hunt 5–17: spend extra time on Clues 3 and 4 with the lock-and-key picture. Lab 17–27: run the germ plate; before step 4 ask what would happen with a virus. Strike 27–32: bust line plus the 'finish the course' rule. Writing desk 32–45: model reason 1, students try reason 2 and one short answer. Game and quiz 45–55: Myth or Fact as a class vote, then the quiz. Notebook 55–60: brief the glitter test.",
    watch: "Students use 'germ', 'bacteria' and 'virus' as the same word; they think vaccines are taken to cure a disease after infection; they think antibiotics can be stopped once symptoms go.",
    marking: "Give reason: 1 mark for 'the cold is caused by a virus', 1 mark for 'antibiotics act only on bacteria' with the reason. Short answers: 1 mark per correct point or example pair. Explain: 1 mark each for antibodies, fit to one germ (lock and key), memory cells and quick response."
  }
},
{
  day: 3,
  case: "The Case of the Magnetic Nail",
  topic: "Electricity: Magnetic and Heating Effects",
  v: "prismara",
  cmd: "Prismara, use Prism Scan!",
  myth: "Only a magnet can make a magnetic field",
  hook: [
    "During a power cut in a Lucknow colony, Kabir's uncle shows him the fuse box, and then points at the scrap yard next door, where a crane lifts old cars with no hook at all. 'That crane has a magnet you can switch on and off,' he says.",
    "Jugnu lights the portal and the Glitchling buzzes its rumour: only a real magnet can make a magnetic field. Detectives, can an electric current act like a magnet?"
  ],
  predict: {
    q: "Insulated wire is wound around an iron nail and connected to a cell through a switch. What happens when the switch is closed?",
    o: ["Nothing, iron cannot become a magnet", "The cell turns into a magnet", "The nail becomes a magnet and attracts pins", "The nail melts at once"],
    a: 2,
    e: [
      "Iron becomes magnetised easily when it is placed inside a current-carrying coil.",
      "The cell only supplies the current; it does not become a magnet.",
      "Correct. The current in the coil produces a magnetic field that magnetises the nail.",
      "A small cell gives a small current; the nail only gets slightly warm at most."
    ]
  },
  clues: [
    { h: "Clue 1: Current moves a compass", t: "When current flows through a wire, a compass needle placed near it turns away from north. This shows that an electric current produces a magnetic field around the wire, an effect first noticed by Hans Christian Oersted." },
    { h: "Clue 2: The electromagnet", t: "A coil of insulated wire wound on an iron core becomes a magnet when current flows and loses its magnetism when the current stops. Its strength increases with more turns of wire and with more current." },
    { h: "Clue 3: Current also makes heat", t: "A wire carrying current gets warm; this is the heating effect of current. More current, or a thin wire of a material like nichrome, produces more heat, which is why nichrome is used in heaters, irons and kettles." },
    { h: "Clue 4: The fuse, a safety guard", t: "A fuse is a short wire made of a material with a low melting point. If too much current flows, the fuse wire heats up, melts and breaks the circuit, protecting the wiring and appliances from fire. Many homes now use MCBs, which switch off by themselves." }
  ],
  lab: {
    type: "bench",
    title: "Virtual Lab: Build an Electromagnet",
    aim: "To show that a current-carrying coil makes a magnet and to test how the number of turns changes its strength.",
    materials: ["Iron nail", "Insulated copper wire", "1.5 V cells", "Switch", "Steel pins", "Compass", "Fuse wire"],
    safety: "Virtual lab. Use only dry cells, never a wall socket, and disconnect quickly because the coil can get warm.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Nail, coil and cell ready", temp: null },
    steps: [
      { b: "Close the switch with 20 turns", fx: { glow: "#7dd3fc", label: "20 turns: lifts about 4 pins" }, obs: "The nail lifts about 4 pins. The current in the coil has turned the iron nail into a magnet." },
      { b: "Wind the coil to 40 turns", fx: { glow: "#38bdf8", label: "40 turns: lifts about 9 pins" }, obs: "With more turns, the same nail now holds about 9 pins. More turns make a stronger electromagnet." },
      { b: "Open the switch", fx: { glow: null, label: "Current off: pins drop" }, obs: "The pins fall off at once. An electromagnet is a temporary magnet that works only while current flows." },
      { b: "Hold a compass near the wire", fx: { label: "Compass needle deflects" }, obs: "With the current on, the compass needle swings away from north. It swings back when the current is switched off." },
      { b: "Pass a large current through fuse wire", fx: { glow: "#ff7a1a", label: "Fuse wire glows and melts" }, obs: "The thin fuse wire becomes very hot, glows and melts, breaking the circuit so no more current flows." }
    ],
    result: "An electric current produces a magnetic effect, used in electromagnets, and a heating effect, used in a fuse to protect circuits."
  },
  strike: {
    bust: "Myth busted: an electric current flowing through a wire also produces a magnetic field, so a coil and a cell can make a magnet.",
    connect: "Electric bells, scrap-yard cranes, loudspeakers and the motor in a mixer all use electromagnets."
  },
  write: {
    reasons: [
      { q: "Give reason: A fuse wire melts when too much current flows through it.", model: "A fuse wire is made of a material with a low melting point. Current produces heat in a wire, and a large current produces a lot of heat. This heat raises the fuse wire above its melting point, so it melts and breaks the circuit.", keys: ["low melting point", "heat", "large current", "melts", "breaks the circuit"] },
      { q: "Give reason: An electromagnet, not a permanent magnet, is used in a scrap-yard crane.", model: "An electromagnet is magnetic only while current flows. The crane can lift iron scrap by switching the current on and drop it in the right place by switching it off. Its strength can also be increased by increasing the current or the number of turns.", keys: ["switched on", "switched off", "drop", "strength", "turns"] }
    ],
    short: [
      { q: "State two ways to increase the strength of an electromagnet.", model: "Increase the number of turns of wire in the coil. Increase the current, for example by using more cells. Using an iron core also makes it much stronger.", keys: ["number of turns", "current", "more cells", "iron core"] },
      { q: "Name two appliances that use the heating effect and two that use the magnetic effect of current.", model: "Heating effect: electric iron, room heater, kettle, toaster. Magnetic effect: electric bell, electric motor, crane electromagnet, loudspeaker.", keys: ["iron", "heater", "kettle", "electric bell", "motor"] }
    ],
    explain: { q: "Draw and label an electromagnet and explain how it works.", model: "Labels: iron nail (core), coil of insulated copper wire, cell, switch, pins being attracted. When the switch is closed, current flows through the coil and produces a magnetic field. The iron core becomes magnetised and attracts the pins. When the switch is opened, the current stops and the nail loses most of its magnetism.", keys: ["iron core", "insulated wire", "coil", "cell", "switch", "magnetic field"] }
  },
  game: {
    type: "spoterror",
    title: "Spot the Error",
    intro: "The Glitchling has scribbled over the class notes on electricity; find the one wrong word in each line.",
    items: [
      { s: "An electromagnet loses its magnetism when the current is switched on.", wrong: "on", fix: "off", why: "It is magnetic only while current flows, so switching off removes the magnetism." },
      { s: "A fuse wire is made of a material with a high melting point.", wrong: "high", fix: "low", why: "It must melt quickly when the current becomes too large." },
      { s: "Fewer turns of wire make an electromagnet stronger.", wrong: "Fewer", fix: "More", why: "More turns of wire give a stronger magnetic field." },
      { s: "The heating element of an electric iron is made of copper.", wrong: "copper", fix: "nichrome", why: "Nichrome gets very hot without melting; copper is used for connecting wires." },
      { s: "A current-carrying wire produces an electric field that turns a compass needle.", wrong: "electric", fix: "magnetic", why: "It is the magnetic field around the wire that deflects the needle." }
    ]
  },
  quiz: [
    { q: "The magnetic effect of electric current was first noticed when a current-carrying wire deflected a", o: ["compass needle", "bulb filament", "fuse wire", "thermometer"], a: 0, e: "Oersted saw a compass needle move near a wire carrying current." },
    { q: "Which material is used for the heating element of a room heater?", o: ["Copper", "Aluminium", "Nichrome", "Plastic"], a: 2, e: "Nichrome gets red hot without melting or burning." },
    { q: "An electromagnet is called a temporary magnet because", o: ["it is made of copper", "it is very weak", "it attracts only steel", "its magnetism disappears when the current stops"], a: 3, e: "It is magnetic only while current flows through the coil." },
    { q: "Which change will make an electromagnet weaker?", o: ["Adding more cells", "Reducing the number of turns", "Using an iron core", "Increasing the current"], a: 1, e: "Fewer turns produce a weaker magnetic field." },
    { q: "The purpose of a fuse in a household circuit is to", o: ["increase the current", "store electricity", "break the circuit when too much current flows", "make bulbs brighter"], a: 2, e: "The fuse melts and cuts off the current during an overload." },
    { q: "An electric bell rings because", o: ["an electromagnet repeatedly pulls an iron strip, making the hammer strike the gong", "the gong heats up and expands", "the cell vibrates by itself", "a permanent magnet spins the gong"], a: 0, e: "The electromagnet switches on and off rapidly, pulling the strip each time." },
    { q: "Two electromagnets use the same nail and the same current. A has 30 turns and B has 60 turns. Which statement is correct?", o: ["A is stronger", "Both are equally strong", "Neither is magnetic", "B is stronger"], a: 3, e: "More turns of wire make a stronger electromagnet." },
    { q: "Why should a blown fuse never be replaced with a thick copper wire?", o: ["Copper is too costly", "Copper has a high melting point and will not melt during an overload, so it cannot protect the circuit", "Copper stops all current", "Copper makes the fuse box magnetic"], a: 1, e: "A fuse must melt easily; thick copper will not, so wires could overheat and catch fire." }
  ],
  home: {
    kit: ["Large iron nail (about 7 cm)", "1 metre of thin insulated copper wire", "One 1.5 V cell (AA)", "Tape", "Steel pins or paper clips", "Compass (optional)"],
    steps: [
      "Leave 15 cm of wire free and wind 20 neat turns around the nail in one direction.",
      "With an adult, tape the two bare wire ends to the two ends of the cell.",
      "Bring the tip of the nail near the pins and count how many it lifts.",
      "Disconnect, wind 20 more turns, reconnect and count again.",
      "Disconnect after each test so that the wire and the cell do not heat up."
    ],
    safety: "Do this with an adult; use only one small dry cell, never a wall socket or a car battery, and let go at once if the wire feels warm.",
    record: "Aim, a labelled drawing of my electromagnet, a table of turns and pins lifted, what happened when the cell was removed, and what I learnt."
  },
  teacher: {
    flow: "Case 0–5: show a crane picture and ask how it drops the cars. Clue hunt 5–17: Clues 1 and 2 together, then Clues 3 and 4 on heating. Lab 17–27: students predict pin counts before each step. Strike 27–32: list five uses of electromagnets in 60 seconds. Writing desk 32–45: model the fuse reason, students write the crane reason. Game and quiz 45–55: Spot the Error in pairs, then the quiz. Notebook 55–60: brief the home electromagnet with the adult-only rule.",
    watch: "Students think any metal becomes an electromagnet (copper and aluminium do not); they think a fuse works by magnetism instead of heating; they confuse the nichrome heating element with copper connecting wire.",
    marking: "Fuse reason: 1 mark for low melting point, 1 mark for heat from a large current melting it and breaking the circuit. Short answers: 1 mark per correct method or per correct pair of appliances. Diagram: 2 marks for at least five labels, 1 mark for the working explanation."
  }
},
{
  day: 4,
  case: "The Case of the Stuck Box",
  topic: "Exploring Forces",
  v: "prismara",
  cmd: "Prismara, use Photon Dart!",
  myth: "Heavier objects fall faster",
  hook: [
    "Ishaan and his sister push hard on a heavy steel trunk on the rough stone floor of their Jaipur home, but it will not budge until their father slides it onto a trolley with wheels. Up on the terrace, a cousin drops a cricket ball and a paper sheet and says, 'See, heavy things always fall faster.'",
    "Jugnu lights the portal and the Glitchling spreads its rumour: heavier objects always fall faster. Detectives, what really decides how things fall and slide?"
  ],
  predict: {
    q: "A coin and a feather are dropped together inside a tube from which all the air has been removed. What happens?",
    o: ["The coin lands first", "The feather lands first", "Both land at the same time", "Neither of them falls"],
    a: 2,
    e: [
      "In air the coin wins, but here there is no air to slow the feather.",
      "Nothing pulls the feather down faster than the coin.",
      "Correct. With no air resistance, gravity makes both speed up at the same rate.",
      "Gravity still acts inside the tube, so both fall."
    ]
  },
  clues: [
    { h: "Clue 1: A force is a push or a pull", t: "A force can make a still object move, stop or change the speed of a moving one, change its direction, or change its shape. Forces are measured in newtons (N)." },
    { h: "Clue 2: Contact and non-contact forces", t: "Muscular force and friction act only when objects touch, so they are contact forces. Magnetic, electrostatic and gravitational forces can act from a distance, so they are non-contact forces." },
    { h: "Clue 3: Friction opposes motion", t: "Friction acts between two surfaces in contact and opposes their motion. Rough surfaces give more friction than smooth ones, and rolling friction is much smaller than sliding friction, which is why wheels and ball bearings help." },
    { h: "Clue 4: Why things fall together", t: "Gravity pulls every object towards Earth, and the force of gravity on an object is its weight. Without air, all objects speed up at the same rate whatever their weight; in air, a light, spread-out object like a feather is slowed more by air resistance." }
  ],
  lab: {
    type: "bench",
    title: "Virtual Lab: Drop Test and Friction Track",
    aim: "To compare how objects fall in air and in a vacuum, and how different surfaces change friction.",
    materials: ["Coin", "Feather", "Glass tube with a vacuum pump", "Wooden block", "Spring balance", "Glass, wood and sandpaper surfaces"],
    safety: "Virtual lab. Vacuum tubes are handled only by a teacher; drop objects only from a low height.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Drop tube and friction track", temp: null },
    steps: [
      { b: "Drop a coin and a feather in air", fx: { label: "Coin lands first" }, obs: "The coin hits the bottom quickly while the feather drifts down slowly. Air resistance slows the feather much more." },
      { b: "Pump out the air and drop again", fx: { glow: "#c4b5fd", label: "Vacuum: both land together" }, obs: "With no air inside, the coin and the feather fall side by side and land at the same moment." },
      { b: "Pull the block across glass", fx: { glow: null, label: "Glass: about 2 N" }, obs: "The spring balance reads about 2 N to keep the block moving on smooth glass." },
      { b: "Pull the block across wood", fx: { label: "Wood: about 4 N" }, obs: "On the wooden surface the reading rises to about 4 N because the surface is rougher." },
      { b: "Pull the block across sandpaper", fx: { label: "Sandpaper: about 7 N" }, obs: "On sandpaper the reading is about 7 N. The roughest surface gives the most friction." }
    ],
    result: "Without air, all objects fall at the same rate whatever their weight, and rougher surfaces produce more friction."
  },
  strike: {
    bust: "Myth busted: in the absence of air, heavy and light objects fall at the same rate; air resistance, not weight, makes a feather fall slowly.",
    connect: "Parachutes use air resistance to slow a fall, while the treads on shoes and tyres use friction to stop us slipping."
  },
  write: {
    reasons: [
      { q: "Give reason: Ball bearings are used between the moving parts of machines.", model: "Ball bearings roll between the moving parts instead of letting them slide. Rolling friction is much less than sliding friction. This reduces wear and tear and heating, and saves energy.", keys: ["rolling friction", "sliding friction", "less", "wear and tear", "heat"] },
      { q: "Give reason: A feather falls more slowly than a coin in air, but not in a vacuum.", model: "In air, the light, spread-out feather is slowed a lot by air resistance. In a vacuum there is no air, so there is no air resistance. Gravity then makes both objects speed up at the same rate, and they land together.", keys: ["air resistance", "vacuum", "no air", "gravity", "same rate"] }
    ],
    short: [
      { q: "Differentiate between contact and non-contact forces with two examples each.", model: "Contact forces act only when objects touch each other, for example muscular force and friction. Non-contact forces act from a distance without touching, for example magnetic force and gravitational force (electrostatic force is another).", keys: ["touch", "distance", "muscular", "friction", "magnetic", "gravitational"] },
      { q: "State any four effects of a force.", model: "A force can move an object at rest, stop a moving object, change its speed, change its direction of motion and change its shape.", keys: ["move", "stop", "speed", "direction", "shape"] }
    ],
    explain: { q: "Write the observation report for the friction track, where a block was pulled over glass, wood and sandpaper.", model: "Aim: to compare friction on different surfaces. What I did: pulled the same block at a steady speed with a spring balance over glass, wood and sandpaper. What I saw: readings of about 2 N, 4 N and 7 N. What I learnt: friction depends on the nature of the surfaces; rougher surfaces give more friction because their tiny bumps lock together more.", keys: ["same block", "spring balance", "readings", "rougher", "more friction"] }
  },
  game: {
    type: "sort",
    title: "Sort It: contact or non-contact force",
    intro: "The Glitchling has jumbled the Force Files; sort each action by the kind of force behind it.",
    bins: ["Contact force", "Non-contact force"],
    items: [
      { t: "Kicking a football", bin: 0 },
      { t: "Magnet pulling iron pins", bin: 1 },
      { t: "Brakes slowing a cycle", bin: 0 },
      { t: "A mango falling down", bin: 1 },
      { t: "Lifting a school bag", bin: 0 },
      { t: "Charged comb lifting paper", bin: 1 },
      { t: "Rubbing hands for warmth", bin: 0 },
      { t: "Moon pulled by Earth", bin: 1 },
      { t: "Stretching a rubber band", bin: 0 },
      { t: "Compass needle pointing north", bin: 1 }
    ]
  },
  quiz: [
    { q: "The SI unit of force is the", o: ["kilogram", "joule", "metre", "newton"], a: 3, e: "Force is measured in newtons (N)." },
    { q: "Which of these is a non-contact force?", o: ["Friction", "Magnetic force", "Muscular force", "Pushing a door"], a: 1, e: "A magnet can attract iron without touching it." },
    { q: "Friction always acts", o: ["opposite to the direction of motion", "in the direction of motion", "only on wet surfaces", "only between magnets"], a: 0, e: "Friction opposes the motion between surfaces." },
    { q: "A coin and a feather are dropped together in a vacuum. They", o: ["fall at different speeds", "do not fall", "land at the same time", "float upwards"], a: 2, e: "With no air resistance, both fall at the same rate." },
    { q: "The weight of an object is", o: ["the amount of matter in it", "the force of gravity on it", "its size", "its speed"], a: 1, e: "Weight is a force, measured in newtons; mass is the amount of matter." },
    { q: "Why do car tyres have deep treads?", o: ["To look attractive", "To make the car lighter", "To make the car faster on ice only", "To increase friction and grip the road better"], a: 3, e: "Treads increase friction, giving a better grip, especially on wet roads." },
    { q: "A wooden box is hard to push on a rough floor. Which change makes it easiest to move?", o: ["Pushing on its top edge", "Adding more books into it", "Putting rollers under it", "Sprinkling sand on the floor"], a: 2, e: "Rollers replace sliding friction with much smaller rolling friction." },
    { q: "A spring balance reads 10 N when a bag hangs from it. This 10 N is", o: ["the weight of the bag, the pull of gravity on it", "the mass of the bag", "the friction on the bag", "the magnetic force on the bag"], a: 0, e: "A spring balance measures the downward pull of gravity, which is weight." }
  ],
  home: {
    kit: ["Toy car", "Three or four books", "Stiff cardboard or a tray for a ramp", "Towel or a piece of carpet", "Smooth floor tile", "Sheet of paper", "Ruler or measuring tape"],
    steps: [
      "Lean the cardboard on a stack of books to make a ramp of fixed height.",
      "Let the toy car roll down without pushing and measure how far it travels on the tile floor.",
      "Repeat with the car running onto a towel or carpet.",
      "Repeat with the car running onto a sheet of paper taped to the floor.",
      "Do three runs on each surface and work out the average distance."
    ],
    safety: "Keep the ramp low and clear the area so that nobody trips over the books or the car.",
    record: "Aim, a sketch of the ramp, a table of distances on each surface with three runs and the average, which surface gave the most friction, and what I learnt."
  },
  teacher: {
    flow: "Case 0–5: drop a ball and a flat sheet of paper, then crumple the paper and drop again. Clue hunt 5–17: link Clue 4 back to the crumpled paper. Lab 17–27: vacuum drop first, then the three surfaces while students record readings. Strike 27–32: bust line and the parachute example. Writing desk 32–45: model the ball bearing reason, students write the feather reason. Game and quiz 45–55: sort game, then the quiz. Notebook 55–60: brief the ramp test and how to average three runs.",
    watch: "Students believe heavier objects always fall faster; they confuse mass (kg) with weight (N); they think friction is always harmful and forget it lets us walk and hold things.",
    marking: "Ball bearing reason: 1 mark for rolling instead of sliding, 1 mark for rolling friction being smaller with a benefit (less wear, heat or energy loss). Short answers: half a mark per correct point, up to 2. Report: 1 mark each for method, readings and the conclusion about rough surfaces."
  }
},
{
  day: 5,
  review: true,
  case: "Case Review 1: The Invisible Thief",
  topic: "Days 1 to 4 mixed",
  v: "jugnu",
  cmd: "Jugnu, use Light Trail!",
  myth: "All four Glitchlings return together",
  hook: [
    "Something is stealing the Bureau's case files at night: the bread turns mouldy, a cold spreads, the electromagnet stops working and the heavy trunk refuses to move. Chief Anvesha calls Kabir, Meher and Ishaan to the Case Room.",
    "Jugnu lights the portal with its Light Trail and all four Glitchlings from this week burst out together. Only detectives who remember every clue can win the Vedyon Battle."
  ],
  recap: [
    { h: "Day 1: The Spoiled Bread", t: "Most microbes are harmless or useful (yeast, Lactobacillus, Rhizobium, decomposers); only some, called pathogens, cause disease or spoil food." },
    { h: "Day 2: The Spreading Cold", t: "Antibiotics act only on bacteria, and colds are caused by viruses. Vaccines train antibodies and memory cells before an infection." },
    { h: "Day 3: The Magnetic Nail", t: "A current-carrying coil makes an electromagnet, stronger with more turns or more current; the heating effect of current melts a fuse during an overload." },
    { h: "Day 4: The Stuck Box", t: "Forces are contact or non-contact; friction opposes motion and rolling friction is smaller than sliding friction; in a vacuum all objects fall at the same rate." }
  ],
  game: { type: "battle", title: "Vedyon Battle: The Invisible Thief", intro: "All four Glitchlings attack the Bureau at once; answer fast to power up your Vedyon partners and drive them back through the portal." },
  write: {
    reasons: [
      { q: "Give reason: Food kept in a refrigerator stays fresh for longer.", model: "Microbes that spoil food grow and multiply quickly in warm, moist conditions. A refrigerator keeps food at a low temperature. This slows down the growth of microbes, so the food spoils much later.", keys: ["microbes", "low temperature", "slows", "growth", "spoil"] },
      { q: "Give reason: The coil of an electromagnet is made of insulated wire.", model: "The turns of the coil touch one another. If the wire were bare, current would jump straight across from turn to turn instead of going round the coil, which is a short circuit. Insulation makes the current flow through every turn, so the magnetic field is strong.", keys: ["insulated", "turns touch", "short circuit", "every turn", "magnetic field"] }
    ],
    short: [
      { q: "Name the type of microorganism and its role: (a) Plasmodium (b) Lactobacillus.", model: "(a) Plasmodium is a protozoan that causes malaria; it is spread by the female Anopheles mosquito. (b) Lactobacillus is a bacterium that turns milk into curd.", keys: ["protozoan", "malaria", "mosquito", "bacterium", "curd"] },
      { q: "Give two ways of reducing friction and two ways of increasing it.", model: "Reduce: use lubricants such as oil or grease; use wheels or ball bearings; polish the surfaces. Increase: make treads on tyres and shoe soles; sprinkle sand on a slippery road.", keys: ["lubricants", "ball bearings", "polish", "treads", "sand"] }
    ],
    explain: { q: "Explain in your own words how each Vedyon power this week busted a myth: microbes, antibiotics, electromagnets and falling objects.", model: "Leaf Lens showed yeast and Lactobacillus doing useful jobs, so not all microbes cause disease. Antibody Lock showed antibodies and memory cells fighting a cold virus, which antibiotics cannot kill. Prism Scan revealed the magnetic field around a current-carrying coil, so magnets can be made with electricity. Photon Dart dropped a coin and a feather in a vacuum, where they landed together, so weight does not decide falling speed.", keys: ["useful microbes", "virus", "antibodies", "electromagnet", "vacuum", "same rate"] }
  },
  quiz: [
    { q: "Which microbe is used to turn milk into curd?", o: ["Yeast", "Lactobacillus", "Rhizobium", "Amoeba"], a: 1, e: "Lactobacillus bacteria convert milk into curd." },
    { q: "Which of these diseases is caused by a virus?", o: ["Cholera", "Typhoid", "Malaria", "Common cold"], a: 3, e: "The common cold is caused by viruses; cholera and typhoid by bacteria, malaria by a protozoan." },
    { q: "An electromagnet becomes stronger when", o: ["the number of turns is increased", "the switch is opened", "the iron core is removed", "fewer cells are used"], a: 0, e: "More turns produce a stronger magnetic field." },
    { q: "Which pair are both non-contact forces?", o: ["Friction and muscular force", "Muscular force and magnetic force", "Gravitational force and electrostatic force", "Friction and gravitational force"], a: 2, e: "Both gravitational and electrostatic forces act from a distance." },
    { q: "Bread mould is a", o: ["bacterium", "protozoan", "fungus", "virus"], a: 2, e: "Bread mould is a fungus that spreads by spores." },
    { q: "A fuse protects a circuit by using the", o: ["heating effect of current", "magnetic effect of current", "chemical effect of current", "lighting effect of current"], a: 0, e: "Excess current heats the fuse wire until it melts." },
    { q: "Which is the best example of vaccination protecting a whole community?", o: ["Taking antibiotics for a cold", "Drinking cold water in summer", "Using painkillers for headaches", "Giving polio drops to all young children"], a: 3, e: "Mass vaccination stops the polio virus from spreading." },
    { q: "In air, a crumpled paper ball falls faster than a flat sheet of the same paper because", o: ["it is heavier", "it faces less air resistance", "gravity pulls only on balls", "it has more friction with the ground"], a: 1, e: "Both weigh the same; the flat sheet meets far more air resistance." },
    { q: "Rhizobium is helpful to farmers because it", o: ["kills pests", "makes curd", "fixes nitrogen in the root nodules of legumes", "spoils crops"], a: 2, e: "It turns nitrogen from the air into compounds that enrich the soil." },
    { q: "Oiling the hinges of a squeaky door", o: ["reduces friction", "increases friction", "magnetises the hinges", "makes the door heavier"], a: 0, e: "Oil is a lubricant that forms a smooth layer between surfaces." }
  ],
  teacher: {
    flow: "Case 0–5: replay this week's four myths as quick headlines. Recap 5–15: students give a one-line summary before each card is revealed. Battle 15–30: run the Vedyon Battle in teams. Writing desk 30–42: two reasons and two short answers, timed. Review quiz 42–55: the 10-question test, then discuss the wrong options. Notebook 55–60: check notebooks and award the first Vedyon evolution badge.",
    watch: "Mixing up viruses and bacteria; thinking all metals make electromagnets; confusing mass and weight; saying friction is always bad.",
    marking: "Each give-reason: 2 marks (cause plus effect). Short answers: 1 mark per correctly named microbe and role, or per correct method. Explain: 1 mark per myth correctly busted with its Vedyon evidence, up to 4. Quiz: 1 mark each, out of 10."
  }
},
{
  day: 6,
  case: "The Case of the Crushed Bottle",
  topic: "Pressure, Winds, Storms, and Cyclones",
  v: "terrakhan",
  cmd: "Terrakhan, use Core Scan!",
  myth: "Air has no weight and no pressure",
  hook: [
    "After a picnic in Nagpur, Kabir pours the last of his hot tea out of a plastic bottle, screws the cap on tightly and leaves the bottle in the cool car. An hour later it is crushed almost flat, though nobody touched it.",
    "Jugnu lights the portal and the Glitchling laughs its rumour: air weighs nothing and pushes on nothing. Detectives, what crushed the bottle?"
  ],
  predict: {
    q: "Why did the closed bottle get crushed as it cooled?",
    o: ["The plastic melted in the car", "The air pressure outside became greater than the pressure inside", "The bottle became lighter", "Cold air sucks bottles inwards"],
    a: 1,
    e: [
      "The bottle was cooling down, not heating up, so it did not melt.",
      "Correct. The vapour inside condensed, the pressure inside fell, and outside air pressure pushed the walls in.",
      "Its mass did not change; something pushed on it from outside.",
      "Air does not suck; the push comes from the higher pressure outside."
    ]
  },
  clues: [
    { h: "Clue 1: Pressure is force on an area", t: "Pressure is the force acting on a unit area: pressure = force ÷ area. Its SI unit is the newton per square metre (N/m²), also called the pascal (Pa). The same force on a smaller area gives a larger pressure." },
    { h: "Clue 2: Liquids press in every direction", t: "Liquids exert pressure on the bottom and on the walls of their container. This pressure increases with depth, so water comes out with the greatest force from the lowest hole in a bottle, and dams are built thicker at the base." },
    { h: "Clue 3: Air presses on us too", t: "Air has weight, and the atmosphere presses on everything with atmospheric pressure, about 100 000 Pa at sea level. We are not crushed because the pressure inside our bodies balances it. Atmospheric pressure decreases as we go higher." },
    { h: "Clue 4: Winds, storms and cyclones", t: "Uneven heating makes warm air rise, leaving a region of low pressure, and air moves from high pressure to low pressure as wind. Over warm seas, rising moist air can build a cyclone: a huge spinning storm with a calm, low-pressure eye at its centre." }
  ],
  lab: {
    type: "bench",
    title: "Virtual Lab: The Crushed Bottle",
    aim: "To show that air exerts pressure by cooling a closed bottle that held hot water.",
    materials: ["Empty plastic bottle with cap", "Hot water (handled by the teacher)", "Bowl of ice-cold water", "Tongs"],
    safety: "Virtual lab. In real life only an adult handles hot water, using a bottle meant for warm drinks.",
    vessel: "flask",
    start: { color: "#dbeafe", level: 0.15, solid: null, label: "Bottle with a little hot water", temp: 80 },
    steps: [
      { b: "Swirl the hot water", fx: { steam: true, label: "Steam fills the bottle" }, obs: "Steam and warm air fill the bottle and push much of the cooler air out." },
      { b: "Pour out the water and cap it tightly", fx: { level: 0, color: null, steam: false, temp: 70, label: "Capped, full of warm vapour" }, obs: "The bottle is now closed and holds hot water vapour and thin, warm air." },
      { b: "Pour ice-cold water over the bottle", fx: { temp: 10, label: "Bottle crushes inwards" }, obs: "With a loud crackle the bottle caves in. The vapour inside condenses, the pressure inside drops, and the greater air pressure outside crushes it." },
      { b: "Open the cap", fx: { label: "Air rushes in, bottle pops out" }, obs: "A hiss is heard as outside air rushes in. The bottle partly springs back once the pressure inside and outside is equal again." }
    ],
    result: "Air exerts pressure from all sides; when the pressure inside a closed bottle falls, the atmospheric pressure outside crushes it."
  },
  strike: {
    bust: "Myth busted: air has weight and exerts pressure on everything, about 100 000 Pa at sea level, even though we do not feel it.",
    connect: "Drinking juice with a straw, filling a syringe and reading the weather map before a cyclone all depend on air pressure."
  },
  write: {
    reasons: [
      { q: "Give reason: A sharp knife cuts better than a blunt one.", model: "Pressure = force ÷ area. A sharp knife has a very thin edge, so the area in contact is very small. The same force then produces a much larger pressure, which cuts through the food easily.", keys: ["pressure", "force", "area", "thin edge", "larger pressure"] },
      { q: "Give reason: The walls of a dam are made thicker at the bottom.", model: "Water pressure increases with depth. The deepest water at the base pushes on the dam with the greatest pressure. A thicker base makes the dam strong enough to withstand this large pressure.", keys: ["increases with depth", "bottom", "greatest pressure", "thicker", "withstand"] }
    ],
    short: [
      { q: "Define pressure and give its SI unit. Calculate the pressure when a force of 200 N acts on an area of 4 m².", model: "Pressure is the force acting per unit area: pressure = force ÷ area. SI unit: newton per square metre (N/m²), also called the pascal (Pa). Pressure = 200 N ÷ 4 m² = 50 Pa.", keys: ["force", "unit area", "pascal", "50", "pa"] },
      { q: "List three safety measures to take when a cyclone warning is issued.", model: "Stay indoors in a strong building or go to a cyclone shelter; keep drinking water, dry food, a torch and medicines ready; stay away from the sea coast and do not go fishing; switch off the main power supply and follow official warnings on radio or TV.", keys: ["stay indoors", "shelter", "drinking water", "away from the coast", "warnings"] }
    ],
    explain: { q: "Explain in your own words how a cyclone forms over a warm sea.", model: "The warm sea heats the air above it. Warm, moist air rises, leaving a region of low pressure below. Air from the surroundings rushes in, is warmed and rises too. As water vapour condenses into clouds it releases heat, which keeps the air rising even faster. Earth's rotation makes the incoming air spin, forming a huge rotating storm with a calm, low-pressure eye at the centre.", keys: ["warm sea", "rises", "low pressure", "condenses", "spin", "eye"] }
  },
  game: {
    type: "rapidfire",
    title: "Rapid Fire: pressure sums",
    intro: "The Glitchling has jammed the Bureau's pressure gauges; solve each sum before the timer runs out.",
    seconds: 12,
    qs: [
      { q: "100 N on 2 m². Pressure?", o: ["200 Pa", "50 Pa", "102 Pa", "0.02 Pa"], a: 1 },
      { q: "300 N on 3 m². Pressure?", o: ["100 Pa", "900 Pa", "33 Pa", "303 Pa"], a: 0 },
      { q: "SI unit of pressure?", o: ["newton", "joule", "pascal", "watt"], a: 2 },
      { q: "1 Pa is equal to", o: ["1 N/m", "1 N × m²", "1 kg/m²", "1 N/m²"], a: 3 },
      { q: "500 N gives 250 Pa. Area?", o: ["2 m²", "0.5 m²", "750 m²", "125 m²"], a: 0 },
      { q: "Same force, area halved. Pressure?", o: ["Halves", "Doubles", "Stays the same", "Becomes zero"], a: 1 },
      { q: "40 Pa on 5 m². Force?", o: ["8 N", "45 N", "200 N", "35 N"], a: 2 },
      { q: "400 N on 0.02 m². Pressure?", o: ["8 Pa", "800 Pa", "2000 Pa", "20 000 Pa"], a: 3 }
    ]
  },
  quiz: [
    { q: "Pressure is defined as", o: ["force × area", "area ÷ force", "force ÷ area", "force + area"], a: 2, e: "Pressure is the force acting on a unit area." },
    { q: "Compared with near the top, the liquid pressure at the bottom of a water tank is", o: ["greater", "smaller", "the same", "zero"], a: 0, e: "Liquid pressure increases with depth." },
    { q: "Wind blows from", o: ["low pressure to high pressure", "cold areas towards space", "the ground straight upwards only", "high pressure to low pressure"], a: 3, e: "Air moves from regions of high pressure to regions of low pressure." },
    { q: "The calm central region of a cyclone is called the", o: ["tail", "eye", "core", "funnel"], a: 1, e: "The eye is a calm area of very low pressure." },
    { q: "As we climb a high mountain, atmospheric pressure", o: ["increases", "stays the same", "becomes zero at once", "decreases"], a: 3, e: "There is less air above us at a height, so the pressure is lower." },
    { q: "Camels walk easily on desert sand because their broad feet", o: ["make them lighter", "increase friction", "spread their weight over a large area, lowering the pressure", "push the sand away"], a: 2, e: "A larger area means less pressure, so the feet do not sink much." },
    { q: "A brick of weight 60 N rests on a face of area 0.1 m². The pressure on the ground is", o: ["6 Pa", "600 Pa", "0.6 Pa", "6000 Pa"], a: 1, e: "Pressure = 60 N ÷ 0.1 m² = 600 Pa." },
    { q: "When you suck air out of a straw, the juice rises because", o: ["atmospheric pressure on the juice surface pushes it up the straw", "the juice becomes lighter", "the straw pulls the juice by magnetism", "your breath heats the juice"], a: 0, e: "Pressure inside the straw falls, so the higher outside air pressure pushes juice up." }
  ],
  home: {
    kit: ["Steel or plastic tumbler", "Water", "Stiff postcard or thin cardboard", "Empty 1-litre plastic bottle", "A pin or thumb tack (adult use)", "Tape", "Sink or bucket"],
    steps: [
      "Fill the tumbler to the brim with water and slide the card over the top so that no air is trapped.",
      "Hold the card, turn the tumbler upside down over the sink and slowly take your hand away from the card.",
      "Ask an adult to make three small holes one above the other in the bottle, and cover them with one strip of tape.",
      "Fill the bottle with water, stand it at the edge of the sink and pull off the tape.",
      "Compare how strongly water comes out of the top, middle and bottom holes."
    ],
    safety: "An adult must make the holes with the pin; do both tests over a sink and wipe up spills so that nobody slips.",
    record: "Aim, drawings of the card trick and the three water streams, what I saw, and what I learnt about air pressure and about liquid pressure increasing with depth."
  },
  teacher: {
    flow: "Case 0–5: show a crushed-bottle photo and take guesses. Clue hunt 5–17: work two pressure sums with units on the board during Clue 1. Lab 17–27: run the bottle steps and ask 'which side has more pressure?' before step 3. Strike 27–32: straw and syringe examples. Writing desk 32–45: model the knife reason using the formula, students write the dam reason. Game and quiz 45–55: rapid-fire sums, then the quiz. Notebook 55–60: brief the card trick and the three-hole bottle.",
    watch: "Students write pressure = force × area; they leave out units or write N instead of Pa; they think air pressure acts only downwards; they think the eye of a cyclone is its most violent part.",
    marking: "Knife reason: 1 mark for the pressure formula or idea, 1 mark for 'small area gives large pressure'. Numericals: 1 mark for formula with substitution, 1 mark for the answer with the unit Pa. Cyclone explanation: 1 mark each for any four of warm moist air rising, low pressure, condensation releasing heat, spinning and the eye."
  }
},
{
  day: 7,
  case: "The Case of the Spreading Smell",
  topic: "Particulate Nature of Matter",
  v: "ionyx",
  cmd: "Ionyx, use Indicator Eye!",
  myth: "Particles of a solid do not move at all",
  hook: [
    "Meher's mother lights an incense stick in the corner of their Kolkata flat, and within minutes Meher can smell sandalwood out on the far balcony. Next day in class her friend insists, 'Gas particles move, but the particles in this steel desk are perfectly still.'",
    "Jugnu lights the portal and the Glitchling hums its rumour: particles of a solid do not move at all. Detectives, what are particles doing inside every state of matter?"
  ],
  predict: {
    q: "How does the smell of incense reach the far end of a room?",
    o: ["The smoke stays still and our noses pick it up from far away", "Scent particles move and spread out between the air particles", "Air particles turn into scent particles", "The smell travels only along the floor"],
    a: 1,
    e: [
      "A smell can only be sensed when scent particles actually reach the nose.",
      "Correct. Moving scent particles mix with air particles by diffusion.",
      "Air particles do not change into other substances; they just mix with the scent.",
      "Scent spreads in all directions, upwards and sideways too."
    ]
  },
  clues: [
    { h: "Clue 1: Matter is made of particles", t: "All matter is made of extremely tiny particles. Between them are gaps called interparticle spaces, and the particles pull on one another with interparticle forces of attraction." },
    { h: "Clue 2: Particles never stop moving", t: "Particles are always in motion. In a solid they vibrate about fixed positions, in a liquid they slide past one another, and in a gas they move freely and quickly in all directions." },
    { h: "Clue 3: Three states, three arrangements", t: "Solids have closely packed particles with strong attraction, so they keep a fixed shape and volume. Liquids have slightly larger spaces and weaker attraction, so they flow but keep a fixed volume. Gases have large spaces and very weak attraction, so they fill any container and are easy to compress." },
    { h: "Clue 4: Diffusion and heat", t: "Diffusion is the spreading of the particles of one substance between those of another on their own. Heating gives particles more energy, so they move faster: diffusion speeds up, solids melt and liquids boil." }
  ],
  lab: {
    type: "particles",
    title: "Virtual Lab: The Particle Thermometer",
    aim: "To watch how particles are arranged and how they move in a solid, a liquid and a gas as the temperature changes.",
    mode: "states",
    tasks: [
      "Slide the temperature to −10 °C and watch the ice particles vibrate in their fixed places.",
      "Raise it past 0 °C and see the particles break out of their pattern and slide past one another.",
      "Push it past 100 °C and notice how far apart the gas particles fly.",
      "Lower the temperature slowly and describe the order in which the changes reverse."
    ],
    result: "Particles move in every state; heating makes them move faster and spread farther apart, changing a solid into a liquid and then a gas."
  },
  strike: {
    bust: "Myth busted: particles of a solid are always vibrating about fixed positions; they never stop moving, they just cannot move about freely.",
    connect: "A tight metal lid loosens under hot water because its particles vibrate more and move slightly apart, so the lid expands."
  },
  write: {
    reasons: [
      { q: "Give reason: The smell of burning incense spreads through the whole room.", model: "Burning incense releases scent particles into the air. Gas particles move fast in all directions and there are large spaces between air particles. The scent particles mix with the air particles by diffusion and reach every part of the room.", keys: ["particles", "move", "spaces", "diffusion", "air"] },
      { q: "Give reason: Gases can be compressed easily but solids cannot.", model: "In a gas the particles are far apart with large interparticle spaces, so pressing pushes them closer together. In a solid the particles are already closely packed with very small spaces, so they cannot be squeezed much closer.", keys: ["large spaces", "far apart", "closely packed", "small spaces", "compressed"] }
    ],
    short: [
      { q: "Differentiate between solids and gases on the basis of interparticle spaces and forces of attraction.", model: "Solids: very small interparticle spaces and strong forces of attraction, so they have a fixed shape and volume. Gases: very large interparticle spaces and very weak forces of attraction, so they have no fixed shape or volume.", keys: ["interparticle spaces", "forces of attraction", "strong", "weak", "fixed shape"] },
      { q: "Define diffusion and give two examples from daily life.", model: "Diffusion is the mixing of the particles of one substance with those of another on their own, because the particles are moving. Examples: the smell of food spreading from the kitchen; a drop of ink spreading through water.", keys: ["mixing", "particles", "moving", "ink", "smell"] }
    ],
    explain: { q: "Draw the arrangement of particles in a solid, a liquid and a gas, and explain what happens to the particles when ice is heated until it becomes steam.", model: "Solid: particles packed in a regular pattern, touching. Liquid: particles close together but irregular, with small gaps. Gas: a few particles far apart. On heating, the ice particles gain energy and vibrate faster; at 0 °C they break free of their fixed positions and the ice melts. With more heat they move faster still, and at 100 °C the water boils and the particles escape as steam, moving freely with large gaps between them.", keys: ["regular pattern", "energy", "vibrate faster", "melts", "boils", "far apart"] }
  },
  game: {
    type: "oddone",
    title: "Odd One Out",
    intro: "The Glitchling has slipped an impostor into every particle line-up; find it before it escapes.",
    rounds: [
      { o: ["Ice", "Steam", "Stone", "Wood"], a: 1, why: "Steam is a gas; the others are solids." },
      { o: ["Milk", "Oil", "Juice", "Air"], a: 3, why: "Air is a gas; the others are liquids." },
      { o: ["Ink spreading in water", "Perfume smell spreading", "Ice melting in a glass", "Smoke spreading in a room"], a: 2, why: "Melting is a change of state; the others are examples of diffusion." },
      { o: ["Flows easily", "Fixed shape", "Fixed volume", "Closely packed"], a: 0, why: "Solids have a fixed shape, a fixed volume and closely packed particles, but they do not flow." },
      { o: ["Melting", "Boiling", "Evaporation", "Freezing"], a: 3, why: "Freezing happens when heat is removed; the other changes need heat to be supplied." }
    ]
  },
  quiz: [
    { q: "In which state are the particles packed most closely?", o: ["Gas", "Solid", "Liquid", "Vapour"], a: 1, e: "Solid particles are tightly packed with very small spaces." },
    { q: "The gaps between particles are called", o: ["particle holes", "atomic rooms", "interparticle spaces", "vacuum lines"], a: 2, e: "Interparticle spaces are the gaps between particles." },
    { q: "The particles of a solid", o: ["vibrate about fixed positions", "do not move at all", "move freely in all directions", "slide past one another easily"], a: 0, e: "Solid particles vibrate but stay in place." },
    { q: "Diffusion is fastest in", o: ["solids", "liquids", "ice", "gases"], a: 3, e: "Gas particles move fastest and have the largest spaces." },
    { q: "When a liquid is heated, its particles", o: ["move faster", "move slower", "stop moving", "become larger"], a: 0, e: "Heat gives particles more energy, so they move faster." },
    { q: "A crystal of potassium permanganate is dropped into hot water and into cold water. In which does the colour spread faster, and why?", o: ["Cold water, because its particles are closer together", "Both equally, because colour does not depend on temperature", "Hot water, because its particles move faster", "Cold water, because it is heavier"], a: 2, e: "Faster-moving particles in hot water spread the colour more quickly." },
    { q: "Why does a gas fill the whole container it is put in?", o: ["Its particles are heavy", "Its particles attract one another strongly", "Its particles are fixed in place", "Its particles move freely with very weak attraction"], a: 3, e: "Weak attraction lets gas particles spread out in every direction." },
    { q: "A balloon left in the sun swells slightly. The best explanation is that", o: ["the rubber melts", "the air particles inside move faster and push harder on the walls", "the air particles become bigger", "sunlight adds new air particles"], a: 1, e: "Particles do not grow; they move faster, so they push outwards more strongly." }
  ],
  home: {
    kit: ["Two clear glasses of the same size", "Hot tap water (with adult help) and cold water", "Liquid food colour", "Dropper or teaspoon", "Clock or phone timer"],
    steps: [
      "Fill one glass with hot tap water and the other with cold water to the same level.",
      "Leave both glasses still for one minute.",
      "Add one drop of food colour to the centre of each glass at the same moment, without stirring.",
      "Start the timer and note how long each glass takes to become evenly coloured.",
      "Sketch both glasses at 1 minute, 5 minutes and 10 minutes."
    ],
    safety: "Use hot tap water only, never boiling water, and ask an adult to pour it; food colour stains, so work on a tray.",
    record: "Aim, what I did, sketches of both glasses over time, the time each glass took to colour evenly, and what I learnt about temperature and the movement of particles."
  },
  teacher: {
    flow: "Case 0–5: show the incense scene and ask students how the smell crossed the room. Clue hunt 5–17: students act out solid, liquid and gas particles with their hands on camera. Lab 17–27: run the particle thermometer, pausing at 0 °C and 100 °C. Strike 27–32: the hot-lid example. Writing desk 32–45: model the incense reason, students write the compression reason. Game and quiz 45–55: Odd One Out, then the quiz. Notebook 55–60: brief the timed food colour test.",
    watch: "Students say solid particles do not move; they think particles themselves get bigger on heating (the spaces grow, not the particles); they mix up diffusion with melting or dissolving.",
    marking: "Incense reason: 1 mark for moving particles with spaces between air particles, 1 mark for naming diffusion. Short answers: 1 mark per correctly compared feature, or a definition plus two examples. Explain: 1 mark for three correct drawings, 2 marks for describing the gain in energy and the changes at melting and boiling."
  }
},
{
  day: 8,
  case: "The Case of the Iron and Sulphur",
  topic: "Nature of Matter: Elements, Compounds and Mixtures",
  v: "ionyx",
  cmd: "Ionyx, use Bond Weave!",
  myth: "Air is a single pure substance",
  hook: [
    "In Ishaan's school lab in Bhopal, the teacher stirs grey iron filings and yellow sulphur powder together in one dish, and heats a second portion in a test tube until it turns into a black lump. Ishaan's friend shrugs: 'Same stuff, just cooked.' Another classmate adds that air is just one gas called air.",
    "Jugnu lights the portal and the Glitchling spreads its rumour: air is a single pure substance. Detectives, how is a mixture different from a compound?"
  ],
  predict: {
    q: "A magnet is moved over a mixture of iron filings and sulphur powder. What happens?",
    o: ["Nothing moves at all", "The sulphur sticks to the magnet", "The iron filings stick to the magnet and the sulphur is left behind", "The mixture turns black"],
    a: 2,
    e: [
      "Iron is attracted by a magnet even when it is mixed with something else.",
      "Sulphur is not magnetic.",
      "Correct. In a mixture, iron keeps its magnetic property, so the two can be separated.",
      "The black colour appears only after heating, when a new substance forms."
    ]
  },
  clues: [
    { h: "Clue 1: Elements", t: "An element is a pure substance made of only one kind of atom, such as iron, copper, oxygen or carbon. It cannot be broken down into simpler substances by chemical means." },
    { h: "Clue 2: Compounds", t: "A compound forms when two or more elements combine chemically in a fixed ratio. Its properties differ from those of its elements: water (H₂O) is a liquid at room temperature though hydrogen and oxygen are gases, and carbon dioxide (CO₂) has one carbon atom joined to two oxygen atoms." },
    { h: "Clue 3: Mixtures", t: "In a mixture, substances are simply mixed in any proportion and keep their own properties. They can be separated by physical methods such as a magnet, filtration, evaporation or distillation. Soil, sea water and lemonade are mixtures." },
    { h: "Clue 4: Air is a mixture", t: "Air contains about 78% nitrogen and 21% oxygen, with small amounts of argon, carbon dioxide and water vapour. Its make-up varies from place to place and its gases can be separated, which shows that it is a mixture, not a pure substance." }
  ],
  lab: {
    type: "bench",
    title: "Virtual Lab: Iron Plus Sulphur",
    aim: "To compare a mixture of iron and sulphur with the compound formed when they are heated together.",
    materials: ["Iron filings", "Sulphur powder", "Test tube", "Bar magnet", "Burner (teacher demonstration only)", "Test tube holder"],
    safety: "Virtual lab. Heating sulphur gives off harmful fumes, so in a real lab only the teacher does this, in a fume cupboard.",
    vessel: "tube",
    start: { color: null, level: 0, solid: "#8f8a52", label: "Iron + sulphur mixture", temp: null },
    steps: [
      { b: "Bring a magnet near the mixture", fx: { label: "Iron filings cling to the magnet" }, obs: "Grey iron filings jump to the magnet and the yellow sulphur stays behind. In a mixture, each substance keeps its own properties." },
      { b: "Heat the mixture strongly", fx: { flame: true, glow: "#ff8a3d", label: "Mixture glows red-hot" }, obs: "The mixture starts to glow red-hot as iron and sulphur react and give out heat. A chemical change is taking place." },
      { b: "Remove the flame and let it cool", fx: { flame: false, glow: null, solid: "#2a2a2a", label: "Black solid: iron sulphide" }, obs: "A black solid is left. It looks nothing like grey iron or yellow sulphur. This new substance is the compound iron sulphide." },
      { b: "Bring the magnet near the black solid", fx: { label: "Not attracted by the magnet" }, obs: "The magnet does not pull the black solid. The iron is now chemically joined to sulphur and has lost its own properties." }
    ],
    result: "In a mixture, iron and sulphur keep their properties and can be separated by a magnet; when heated, they combine into iron sulphide, a compound with new properties."
  },
  strike: {
    bust: "Myth busted: air is a mixture of nitrogen, oxygen, argon, carbon dioxide and water vapour in varying amounts, not a single pure substance.",
    connect: "Hospital oxygen cylinders are filled with oxygen separated from air, which is possible only because air is a mixture."
  },
  write: {
    reasons: [
      { q: "Give reason: Water is a compound but air is a mixture.", model: "In water, hydrogen and oxygen are chemically combined in a fixed ratio (two hydrogen atoms to one oxygen atom), and water has properties different from both gases. In air, gases such as nitrogen and oxygen are only mixed in varying amounts, keep their own properties and can be separated by physical methods.", keys: ["chemically combined", "fixed ratio", "different properties", "varying", "own properties", "separated"] },
      { q: "Give reason: Iron sulphide is not attracted by a magnet, though iron is.", model: "When iron and sulphur are heated, they combine chemically to form a new compound, iron sulphide. A compound has properties different from those of its elements. So the magnetic property of iron is lost in iron sulphide.", keys: ["chemically", "new compound", "different properties", "iron sulphide", "magnetic"] }
    ],
    short: [
      { q: "Differentiate between a compound and a mixture (any two points).", model: "Compound: elements are chemically combined in a fixed ratio; it has new properties; it can be separated only by chemical methods. Mixture: components are mixed in any ratio; each keeps its own properties; it can be separated by physical methods.", keys: ["fixed ratio", "any ratio", "chemical methods", "physical methods", "properties"] },
      { q: "Write the formula of water, carbon dioxide and oxygen gas, and name the elements present in each.", model: "Water: H₂O, made of hydrogen and oxygen. Carbon dioxide: CO₂, made of carbon and oxygen. Oxygen gas: O₂, made of oxygen only, so it is an element.", keys: ["hydrogen and oxygen", "carbon and oxygen", "oxygen only", "element"] }
    ],
    explain: { q: "Write the observation report for the iron and sulphur experiment.", model: "Aim: to compare a mixture and a compound of iron and sulphur. What I did: tested the mixture with a magnet; the teacher then heated the mixture and I tested the product with the magnet. What I saw: in the mixture the iron filings stuck to the magnet; on heating the mixture glowed and formed a black solid that the magnet did not attract. What I learnt: a mixture keeps the properties of its parts and can be separated physically, while a compound forms by a chemical change and has new properties.", keys: ["magnet", "mixture", "glowed", "black solid", "compound", "new properties"] }
  },
  game: {
    type: "sort",
    title: "Sort It: element, compound, mixture",
    intro: "The Glitchling has emptied the Bureau's chemical shelf onto one table; put every jar back in the right cupboard.",
    bins: ["Element", "Compound", "Mixture"],
    items: [
      { t: "Iron", bin: 0 },
      { t: "Water", bin: 1 },
      { t: "Air", bin: 2 },
      { t: "Oxygen gas", bin: 0 },
      { t: "Carbon dioxide", bin: 1 },
      { t: "Sea water", bin: 2 },
      { t: "Copper", bin: 0 },
      { t: "Common salt", bin: 1 },
      { t: "Soil", bin: 2 },
      { t: "Lemonade", bin: 2 }
    ]
  },
  quiz: [
    { q: "Which of these is an element?", o: ["Water", "Common salt", "Air", "Copper"], a: 3, e: "Copper is made of only one kind of atom." },
    { q: "The chemical formula of carbon dioxide is", o: ["CO₂", "CO", "C₂O", "CO₃"], a: 0, e: "Carbon dioxide has one carbon atom and two oxygen atoms." },
    { q: "Which statement is true for a mixture?", o: ["Its components are always in a fixed ratio", "It is formed only by a chemical change", "Its components keep their own properties", "It cannot be separated"], a: 2, e: "Each part of a mixture keeps its own properties." },
    { q: "About what percentage of air is nitrogen?", o: ["21%", "78%", "1%", "50%"], a: 1, e: "Nitrogen makes up about 78% of air." },
    { q: "The best way to separate iron filings from sand is", o: ["filtration", "using a magnet", "evaporation", "boiling"], a: 1, e: "Iron is magnetic and sand is not." },
    { q: "Hydrogen burns and oxygen helps things burn, yet water puts out fire. This shows that", o: ["water is a mixture", "water contains no oxygen", "hydrogen is not an element", "a compound has properties different from its elements"], a: 3, e: "When elements combine into a compound, the new substance has new properties." },
    { q: "Which observation shows that iron sulphide is a compound?", o: ["It is not attracted by a magnet and looks different from both iron and sulphur", "It can be separated with a magnet", "It contains iron and sulphur in any ratio", "It is yellow in colour"], a: 0, e: "New properties show that a new substance has formed." },
    { q: "Air near a busy road has more carbon dioxide than air in a forest. This supports the idea that air", o: ["is an element", "is a compound", "is a mixture whose composition can vary", "contains only nitrogen"], a: 2, e: "A compound has a fixed composition; a mixture can vary." }
  ],
  home: {
    kit: ["A handful of dry sand", "A few steel paper clips", "A bar magnet or fridge magnet", "A thin plastic bag", "Two plates"],
    steps: [
      "Mix the sand and the paper clips on a plate and look at the mixture closely.",
      "Wrap the magnet in the thin plastic bag so that the clips can be removed easily.",
      "Move the wrapped magnet slowly over the mixture.",
      "Hold the magnet over the second plate and pull off the bag to drop the clips.",
      "Check whether the sand or the clips have changed in any way."
    ],
    safety: "Keep the magnet away from phones, cards and computers, and do not let sand get into your eyes.",
    record: "Aim, what I did, a drawing of the mixture before and after, whether it is a mixture or a compound with two reasons, and what I learnt."
  },
  teacher: {
    flow: "Case 0–5: show the two dishes, the grey-yellow powder and the black lump. Clue hunt 5–17: draw O₂, H₂O and CO₂ as atom models on the board. Lab 17–27: run the iron and sulphur bench; students predict the magnet result before step 4. Strike 27–32: list the gases of air with their percentages. Writing desk 32–45: model the water versus air reason, students write the iron sulphide reason. Game and quiz 45–55: three-cupboard sort, then the quiz. Notebook 55–60: brief the magnet separation.",
    watch: "Students call air or water an element; they think anything made of two substances is a compound; they believe a compound keeps the properties of its elements; they write CO₂ as Co2.",
    marking: "Water versus air reason: 1 mark for water being chemically combined in a fixed ratio with new properties, 1 mark for air being physically mixed, variable and separable. Short answers: 1 mark per correct pair of differences, or per two correct formulas with elements. Report: 1 mark each for the magnet result, the heating result and the conclusion."
  }
},
{
  day: 9,
  case: "The Case of the Saturated Sugar",
  topic: "The Amazing World of Solutes, Solvents and Solutions",
  v: "ionyx",
  cmd: "Ionyx, use Covalent Chain!",
  myth: "Dissolved sugar is destroyed",
  hook: [
    "At a wedding in Indore, Ishaan watches the cook stir sugar into a huge pan of water for sherbet until not a single grain can be seen. A cousin teases, 'Where did the sugar go? It is gone, destroyed!' Yet the sherbet tastes sweet.",
    "Jugnu lights the portal and the Glitchling whispers its rumour: dissolved sugar is destroyed. Detectives, where does the sugar go, and how much can water hold?"
  ],
  predict: {
    q: "100 g of water and 20 g of sugar are weighed, then the sugar is dissolved in the water. What is the mass of the sugar solution?",
    o: ["100 g", "80 g", "20 g", "120 g"],
    a: 3,
    e: [
      "That would mean the sugar vanished, but it is still there, spread through the water.",
      "Mass cannot drop below that of the water alone.",
      "That is only the sugar; the water is still there too.",
      "Correct. Mass of solution = 100 g of water + 20 g of sugar."
    ]
  },
  clues: [
    { h: "Clue 1: Solute, solvent, solution", t: "When sugar dissolves in water, sugar is the solute, water is the solvent and the sweet liquid is the solution. The sugar breaks up into particles far too small to see, which spread out in the spaces between water particles." },
    { h: "Clue 2: Nothing is destroyed", t: "The total mass stays the same when a solute dissolves: mass of solution = mass of solute + mass of solvent. The sugar can be got back by evaporating the water, which shows it was there all along." },
    { h: "Clue 3: Saturated solutions", t: "A solution that cannot dissolve any more solute at a given temperature is saturated; one that can still dissolve more is unsaturated. The amount of solute that dissolves in 100 g of solvent at a given temperature is its solubility." },
    { h: "Clue 4: Temperature changes solubility", t: "Most solids, such as sugar and salt, dissolve more in hot water than in cold water. Gases behave the opposite way: oxygen dissolves less in warm water, which is why fish may gasp at the surface of a warm pond." }
  ],
  lab: {
    type: "particles",
    title: "Virtual Lab: Saturation Station",
    aim: "To watch sugar particles fit between water particles and find out when a solution becomes saturated.",
    mode: "dissolve",
    tasks: [
      "Add sugar one scoop at a time and watch its particles slip into the spaces between water particles.",
      "Keep adding until sugar starts to pile up at the bottom: the solution is now saturated.",
      "Raise the temperature and watch the leftover sugar dissolve.",
      "Cool the solution again and look for sugar coming back out of the solution."
    ],
    result: "Sugar particles spread between water particles until the solution is saturated, and hot water can hold more sugar than cold water."
  },
  strike: {
    bust: "Myth busted: dissolved sugar is not destroyed; its particles spread between water particles, the total mass stays the same and the sugar can be recovered by evaporation.",
    connect: "Making sherbet, sugar syrup for gulab jamun or ORS for a sick person all depends on dissolving solutes completely in water."
  },
  write: {
    reasons: [
      { q: "Give reason: More sugar dissolves in hot water than in cold water.", model: "In hot water the particles have more energy, move faster and spread farther apart. This makes more room between water particles for sugar particles to fit in. So the solubility of sugar increases with temperature.", keys: ["solubility", "temperature", "move faster", "more space", "particles"] },
      { q: "Give reason: Fish and other aquatic animals may suffer when water becomes too warm.", model: "Aquatic animals breathe the oxygen dissolved in water. Gases dissolve less in warm water than in cold water. When water becomes too warm, the dissolved oxygen decreases, so fish may not get enough oxygen to breathe.", keys: ["dissolved oxygen", "gases", "less", "warm water", "breathe"] }
    ],
    short: [
      { q: "Define a saturated solution. State two ways to make it unsaturated again.", model: "A saturated solution is one in which no more solute can dissolve at that temperature. It can be made unsaturated by heating it or by adding more solvent.", keys: ["no more solute", "temperature", "heating", "more solvent"] },
      { q: "Identify the solute and the solvent in: (a) salt water (b) lemonade (c) the fizz in a soda.", model: "(a) Solute: salt; solvent: water. (b) Solutes: sugar and lemon juice; solvent: water. (c) Solute: carbon dioxide gas; solvent: water.", keys: ["salt", "water", "sugar", "carbon dioxide", "solvent"] }
    ],
    explain: { q: "Write the observation report for adding sugar spoon by spoon to cold water and to warm water.", model: "Aim: to compare how much sugar dissolves in cold and in warm water. What I did: added level spoons of sugar one at a time to equal volumes of cold and warm water, stirring each time, and stopped when sugar stayed at the bottom. What I saw: the warm water dissolved more spoons before it became saturated, and a solution of 100 g water and 10 g sugar weighed 110 g. What I learnt: solubility increases with temperature, and dissolving does not destroy the sugar.", keys: ["equal volumes", "saturated", "warm water", "more spoons", "mass", "solubility"] }
  },
  game: {
    type: "rapidfire",
    title: "Rapid Fire: solutions",
    intro: "The Glitchling has scrambled the labels on the Bureau's jars; answer each question before the timer runs out.",
    seconds: 12,
    qs: [
      { q: "In salt water, the solvent is", o: ["salt", "water", "air", "the glass"], a: 1 },
      { q: "50 g sugar + 200 g water. Solution mass?", o: ["150 g", "200 g", "250 g", "50 g"], a: 2 },
      { q: "Can dissolve no more solute:", o: ["saturated", "dilute", "unsaturated", "impure"], a: 0 },
      { q: "Most solids dissolve more in", o: ["cold water", "ice", "oil", "hot water"], a: 3 },
      { q: "Gases dissolve better in", o: ["cold water", "hot water", "boiling water", "no water"], a: 0 },
      { q: "Get salt back from salt water by", o: ["filtration", "a magnet", "evaporation", "freezing"], a: 2 },
      { q: "Solution 300 g, solute 60 g. Solvent?", o: ["360 g", "240 g", "60 g", "5 g"], a: 1 },
      { q: "Which does not dissolve in water?", o: ["Salt", "Sugar", "Lemon juice", "Sand"], a: 3 }
    ]
  },
  quiz: [
    { q: "In a solution of sugar in water, sugar is the", o: ["solute", "solvent", "precipitate", "suspension"], a: 0, e: "The substance that dissolves is the solute." },
    { q: "A solution in which more solute can still dissolve is", o: ["saturated", "concentrated", "insoluble", "unsaturated"], a: 3, e: "An unsaturated solution can take in more solute." },
    { q: "The solubility of most solids in water", o: ["decreases with temperature", "increases with temperature", "does not depend on temperature", "becomes zero when heated"], a: 1, e: "Most solids dissolve more as water gets hotter." },
    { q: "Water is often called a universal solvent because", o: ["it dissolves nothing", "it is a gas", "it dissolves a very large number of substances", "it is always hot"], a: 2, e: "More substances dissolve in water than in any other common liquid." },
    { q: "When 10 g of salt dissolves completely in 90 g of water, the mass of the solution is", o: ["90 g", "80 g", "100 g", "10 g"], a: 2, e: "10 g + 90 g = 100 g; no mass is lost." },
    { q: "A saturated sugar solution at 60 °C is cooled to 20 °C. What will you observe?", o: ["Some sugar crystals appear at the bottom", "The solution dissolves even more sugar", "The sugar is destroyed", "The water turns into gas"], a: 0, e: "Cold water holds less sugar, so the extra sugar comes out as crystals." },
    { q: "An opened soft drink goes flat faster in a warm room than in a fridge because", o: ["carbon dioxide dissolves better in warm drinks", "carbon dioxide dissolves less at higher temperature and escapes", "the sugar turns into gas", "the fridge adds gas to the drink"], a: 1, e: "Gases are less soluble in warm liquids." },
    { q: "Riya dissolved 36 g of salt in 100 g of water at 25 °C; any more salt she added stayed undissolved. What can she conclude?", o: ["Salt is insoluble in water", "The water has turned into salt", "She can dissolve any amount by stirring longer", "The solubility of salt at 25 °C is about 36 g per 100 g of water"], a: 3, e: "Solubility is the mass that saturates 100 g of solvent at that temperature." }
  ],
  home: {
    kit: ["Two identical tumblers", "100 mL cold water and 100 mL warm tap water", "Sugar", "A teaspoon", "A spoon for stirring", "A kitchen scale and a cup (if available)"],
    steps: [
      "Pour equal volumes of cold water and warm tap water into the two tumblers.",
      "Add one level teaspoon of sugar to each, stir until it disappears, and keep a tally of spoons.",
      "Stop adding to a tumbler when sugar stays at the bottom even after a minute of stirring.",
      "Compare the number of spoons dissolved in the cold water and in the warm water.",
      "If you have a scale, set it to zero with an empty cup, add 100 g of water and 10 g of sugar, dissolve it and check whether the reading is still 110 g."
    ],
    safety: "Use warm tap water only, never boiling water, and ask an adult before using hot water or the scale; use the sugar water later for lemonade instead of wasting it.",
    record: "Aim, a table of spoons dissolved in cold and warm water, the mass reading before and after dissolving, and what I learnt about saturation, temperature and whether sugar is destroyed."
  },
  teacher: {
    flow: "Case 0–5: stir sugar into a glass of water on camera and ask 'where did it go?'. Clue hunt 5–17: work the mass sum from Clue 2 on the board. Lab 17–27: run the saturation station and have students call out 'saturated' when sugar piles up. Strike 27–32: evaporation gets the sugar back. Writing desk 32–45: model the hot water reason, students write the fish reason. Game and quiz 45–55: rapid fire, then the quiz. Notebook 55–60: brief the spoon-by-spoon test.",
    watch: "Students say sugar 'melts' in water instead of 'dissolves'; they think dissolved substances disappear or lose mass; they assume gases also dissolve more in hot water.",
    marking: "Hot water reason: 1 mark for faster-moving particles making more space, 1 mark for 'solubility increases with temperature'. Short answers: 1 mark per correct definition or method, half a mark per correct solute-solvent pair. Report: 1 mark each for a fair method with equal volumes, the comparison result and the conclusion about solubility and mass."
  }
},
{
  day: 10,
  review: true,
  case: "Case Review 2: The Pressure Puzzle",
  topic: "Days 6 to 9 mixed",
  v: "jugnu",
  cmd: "Jugnu, use Light Trail!",
  myth: "Glitchlings mix up particles and mixtures",
  hook: [
    "A storm warning flashes on the Bureau screen, a bottle crushes itself, a strange smell drifts in and the sugar jar looks empty. Chief Anvesha warns Kabir, Meher and Ishaan that the Glitchlings are trying to confuse pressure, particles and mixtures.",
    "Jugnu lights the portal with its Light Trail and four Glitchlings burst out together. Detectives must sort pressure from particles and mixtures from solutions to win the Vedyon Battle."
  ],
  recap: [
    { h: "Day 6: The Crushed Bottle", t: "Pressure = force ÷ area, measured in pascals; liquid pressure increases with depth, air exerts pressure, and wind blows from high to low pressure." },
    { h: "Day 7: The Spreading Smell", t: "Matter is made of moving particles with spaces and attraction between them; even solid particles vibrate, and heating speeds up diffusion." },
    { h: "Day 8: The Iron and Sulphur", t: "Elements have one kind of atom; compounds are elements chemically combined in a fixed ratio with new properties; mixtures, like air, keep the properties of their parts." },
    { h: "Day 9: The Saturated Sugar", t: "A dissolved solute is not destroyed and the mass is conserved; most solids dissolve more in hot water, but gases dissolve less." }
  ],
  game: { type: "battle", title: "Vedyon Battle: The Pressure Puzzle", intro: "Four Glitchlings whip up a storm of mixed-up clues; answer quickly to charge your Vedyons and calm the storm." },
  write: {
    reasons: [
      { q: "Give reason: School bags are made with broad straps.", model: "Pressure = force ÷ area. Broad straps increase the area of contact with the shoulders. For the same weight of the bag, a larger area gives less pressure, so the bag hurts less.", keys: ["pressure", "larger area", "less pressure", "same weight", "shoulders"] },
      { q: "Give reason: Sea water is a mixture, not a compound.", model: "Sea water contains salts and other substances dissolved in water in varying amounts. Each component keeps its own properties, such as the salty taste of salt. The salt can be separated by evaporation, a physical method, so sea water is a mixture.", keys: ["varying", "own properties", "evaporation", "physical method", "mixture"] }
    ],
    short: [
      { q: "A box of weight 120 N rests on the floor with an area of contact of 0.4 m². Calculate the pressure it exerts.", model: "Pressure = force ÷ area = 120 N ÷ 0.4 m² = 300 N/m² = 300 Pa.", keys: ["pressure", "force", "area", "300", "pa"] },
      { q: "State two differences between the particles of a liquid and those of a gas.", model: "Liquid particles are close together with small spaces, while gas particles are far apart with large spaces. Liquid particles have moderate forces of attraction and slide past one another, while gas particles have very weak attraction and move freely in all directions.", keys: ["close together", "far apart", "attraction", "move freely", "spaces"] }
    ],
    explain: { q: "Explain, using the idea of particles, what happens when sugar is stirred into water and why the mass does not change.", model: "Water particles have spaces between them and are always moving. When sugar is stirred in, it breaks into tiny particles that move into these spaces and spread evenly, so we can no longer see them. No particles are lost or destroyed; they are only spread out. So the mass of the solution equals the mass of the sugar plus the mass of the water.", keys: ["spaces", "particles", "spread", "not destroyed", "mass", "sugar plus"] }
  },
  quiz: [
    { q: "The SI unit of pressure is the", o: ["newton", "joule", "pascal", "kelvin"], a: 2, e: "1 pascal = 1 newton per square metre." },
    { q: "Which of these is a compound?", o: ["Water", "Air", "Oxygen gas", "Soil"], a: 0, e: "Water is hydrogen and oxygen chemically combined in a fixed ratio." },
    { q: "Wind blows from", o: ["low to high pressure", "the land to the Moon", "cold sea floors into space", "high to low pressure"], a: 3, e: "Air flows from high pressure towards low pressure." },
    { q: "In which state do particles slide past one another while staying close together?", o: ["Solid", "Liquid", "Gas", "None of these"], a: 1, e: "Liquid particles are close but free to slide, so liquids flow." },
    { q: "A sugar solution with undissolved sugar lying at the bottom after long stirring is", o: ["saturated", "unsaturated", "a compound", "an element"], a: 0, e: "No more sugar can dissolve, so it is saturated at that temperature." },
    { q: "Oxygen gas (O₂) is", o: ["a compound", "a mixture", "an element", "a solution"], a: 2, e: "O₂ contains only oxygen atoms, so it is an element." },
    { q: "A force of 90 N acts on an area of 3 m². The pressure is", o: ["270 Pa", "87 Pa", "93 Pa", "30 Pa"], a: 3, e: "Pressure = 90 N ÷ 3 m² = 30 Pa." },
    { q: "The smell of perfume spreads faster on a hot day because", o: ["the air becomes thinner", "particles move faster at a higher temperature", "the perfume turns into water", "the particles stop moving"], a: 1, e: "Higher temperature means faster particles and faster diffusion." },
    { q: "Iron can be removed from a mixture of iron and sulphur with a magnet. This shows that the mixture", o: ["keeps the properties of its components", "has completely new properties", "is a compound", "is an element"], a: 0, e: "Iron is still magnetic because it is only mixed, not combined." },
    { q: "Which of these dissolves less as water becomes warmer?", o: ["Sugar", "Salt", "Oxygen gas", "Copper sulphate"], a: 2, e: "Gases are less soluble in warm water." }
  ],
  teacher: {
    flow: "Case 0–5: replay this week's four myths. Recap 5–15: students state the pressure formula, the three states, the element-compound-mixture difference and the saturation idea before each card is shown. Battle 15–30: Vedyon Battle in teams. Writing desk 30–42: the strap reason and the pressure sum with units. Review quiz 42–55: the 10 questions, then discuss the traps. Notebook 55–60: check notebooks and award the second Vedyon evolution badge.",
    watch: "Leaving out units in pressure sums; calling a solution a compound; thinking dissolved sugar disappears; saying solid particles are completely still.",
    marking: "Give reasons: 2 marks each (principle plus application). Pressure sum: 1 mark for formula and substitution, 1 mark for the answer with Pa. Particle differences: 1 mark each. Explain: 1 mark each for spaces, spreading, nothing lost and the mass equation, up to 4. Quiz: 1 mark each, out of 10."
  }
},
{
  day: 11,
  case: "The Case of the Spoon Face",
  topic: "Light: Mirrors and Lenses",
  v: "prismara",
  cmd: "Prismara, use Convex Focus!",
  myth: "A convex mirror makes things look bigger",
  hook: [
    "Waiting for breakfast in their Hyderabad kitchen, Kabir looks at his face in a shiny steel spoon: in the hollow side it appears upside down, and on the back it is upright but tiny. His friend claims that the curved mirror on a scooter makes the cars behind look bigger.",
    "Jugnu lights the portal and the Glitchling chuckles its rumour: a convex mirror makes things look bigger. Detectives, what do curved mirrors and lenses really do to images?"
  ],
  predict: {
    q: "You look at your face in the back, bulging side of a steel spoon. The image is",
    o: ["upside down and bigger", "upright and smaller", "upright and the same size", "not formed at all"],
    a: 1,
    e: [
      "An upside-down image appears in the hollow side of the spoon when it is held away from you.",
      "Correct. The back of the spoon is a convex mirror, which always gives a smaller, upright image.",
      "A same-size image is formed by a flat, plane mirror.",
      "A shiny curved surface still reflects light and forms an image."
    ]
  },
  clues: [
    { h: "Clue 1: Plane mirrors", t: "A plane mirror forms an image that is upright, the same size as the object, as far behind the mirror as the object is in front, and laterally inverted, so left and right appear swapped. The image cannot be caught on a screen, so it is called virtual." },
    { h: "Clue 2: Concave and convex mirrors", t: "A concave mirror curves inwards like the hollow of a spoon and brings light rays together. It gives an enlarged, upright image when the object is very close, and an inverted image that can be caught on a screen when the object is farther away. A convex mirror bulges outwards, spreads rays apart and always gives a smaller, upright image of a wide area." },
    { h: "Clue 3: Convex and concave lenses", t: "A convex lens is thicker in the middle and converges light; it can focus sunlight to a bright spot and works as a magnifying glass. A concave lens is thinner in the middle, spreads light apart and always gives a smaller, upright image." },
    { h: "Clue 4: The eye has a lens too", t: "Light enters the eye through the clear cornea and passes through the pupil, an opening whose size is controlled by the coloured iris. The convex eye lens focuses the light onto the retina, forming a real, inverted image that the brain makes us see upright." }
  ],
  lab: {
    type: "model",
    model: "eye",
    title: "3D Lab: Inside the Human Eye",
    aim: "To locate the parts of the eye that let in, control and focus light, and to see where the image is formed.",
    tasks: [
      "Rotate the eye and find the transparent cornea at the front.",
      "Find the coloured iris and the pupil at its centre, and note that the iris makes the pupil smaller in bright light.",
      "Locate the convex eye lens just behind the pupil.",
      "Follow the path of light to the retina at the back, where the lens forms a real, inverted image."
    ],
    result: "The cornea and the convex eye lens focus light that enters through the pupil, forming a real, inverted image on the retina, which the brain interprets as upright."
  },
  strike: {
    bust: "Myth busted: a convex mirror always forms a smaller, upright image, which is why it shows a wider area behind a vehicle.",
    connect: "That is why the side mirrors of many vehicles carry the warning that objects in the mirror are closer than they appear."
  },
  write: {
    reasons: [
      { q: "Give reason: Convex mirrors are used as rear-view mirrors in vehicles.", model: "A convex mirror always forms an upright image. The image is smaller than the object, so the mirror shows a much wider area of the road behind. This lets the driver see more traffic in a small mirror.", keys: ["upright", "smaller", "wider", "area", "traffic"] },
      { q: "Give reason: Dentists use concave mirrors to examine teeth.", model: "When a tooth is very close to a concave mirror, the mirror forms an enlarged, upright image of it. This lets the dentist see the tooth clearly and in detail. The mirror also reflects and concentrates light onto the tooth.", keys: ["concave", "close", "enlarged", "upright", "detail"] }
    ],
    short: [
      { q: "Differentiate between a convex lens and a concave lens.", model: "Convex lens: thicker at the centre than at the edges; converges light; can form enlarged images and real images, for example in a magnifying glass. Concave lens: thinner at the centre; spreads light apart (diverges); always forms smaller, upright, virtual images.", keys: ["thicker", "thinner", "converges", "diverges", "magnifying glass"] },
      { q: "List four characteristics of the image formed by a plane mirror.", model: "It is upright (erect); it is the same size as the object; it is laterally inverted; it is virtual and cannot be caught on a screen; it is as far behind the mirror as the object is in front.", keys: ["upright", "same size", "laterally inverted", "virtual", "behind"] }
    ],
    explain: { q: "Draw and label a simple diagram of the human eye and explain how an image is formed on the retina.", model: "Labels: cornea, iris, pupil, eye lens, retina, optic nerve. Light from an object enters through the cornea and passes through the pupil, whose size is controlled by the iris. The convex eye lens focuses the light, and a real, inverted image forms on the retina. The optic nerve carries signals to the brain, which makes us see the object upright.", keys: ["cornea", "pupil", "iris", "lens", "retina", "inverted"] }
  },
  game: {
    type: "match",
    title: "Match the Clue: mirror, lens and use",
    intro: "The Glitchling has shuffled the Bureau's optics drawer; match each mirror or lens to its job.",
    pairs: [
      ["Convex mirror", "Rear-view mirror on a scooter"],
      ["Concave mirror", "Dentist's mirror showing an enlarged tooth"],
      ["Plane mirror", "Dressing mirror with a same-size image"],
      ["Convex lens", "Magnifying glass for tiny print"],
      ["Concave lens", "Thinner at centre, spreads light apart"],
      ["Eye lens", "Focuses an image on the retina"]
    ]
  },
  quiz: [
    { q: "The image formed by a plane mirror is", o: ["inverted and larger", "real and smaller", "upright, the same size and laterally inverted", "upright and smaller"], a: 2, e: "A plane mirror gives an upright, same-size, laterally inverted, virtual image." },
    { q: "The shiny hollow inside of a spoon acts as a", o: ["plane mirror", "concave mirror", "convex mirror", "convex lens"], a: 1, e: "It curves inwards, like a concave mirror." },
    { q: "Which mirror always forms a smaller, upright image?", o: ["Plane mirror", "Concave mirror", "None of these", "Convex mirror"], a: 3, e: "A convex mirror always gives a diminished, upright image." },
    { q: "A magnifying glass is a", o: ["convex lens", "concave lens", "plane mirror", "convex mirror"], a: 0, e: "A convex lens gives an enlarged, upright image of a nearby object." },
    { q: "The opening in the eye through which light enters is the", o: ["retina", "pupil", "iris", "optic nerve"], a: 1, e: "Light passes through the pupil; the iris controls its size." },
    { q: "The reflectors of torches and car headlights are concave because", o: ["they make the bulb look smaller", "they absorb extra light", "they send the light out as a strong, nearly parallel beam", "they spread light in all directions"], a: 2, e: "A bulb placed at the right point in a concave mirror gives a strong, nearly parallel beam." },
    { q: "Sunlight passing through a lens is focused to a bright, hot spot on paper. The lens must be", o: ["concave, because it spreads light", "a flat sheet of glass", "concave, because it is thinner at the centre", "convex, because it converges light"], a: 3, e: "Only a converging (convex) lens brings sunlight to a point." },
    { q: "The image formed on the retina of the eye is", o: ["real and inverted", "virtual and upright", "real and upright", "virtual and inverted"], a: 0, e: "The eye lens forms a real, inverted image; the brain makes us see it upright." }
  ],
  home: {
    kit: ["A shiny steel tablespoon", "A clear plastic sheet or a clean plastic bag", "Water and a dropper or straw", "A newspaper or book with small print"],
    steps: [
      "Hold the spoon at arm's length and look into the hollow, curved-in side; note how your face looks.",
      "Bring the hollow side very close to one eye and note what changes.",
      "Turn the spoon over and look into the bulging back at different distances.",
      "Lay the plastic sheet on the newspaper and place one round drop of water on it over small print.",
      "Look through the drop from above and compare the letters with those outside the drop."
    ],
    safety: "Never look at the Sun through the water drop, a lens or a spoon, and do not shine light into anyone's eyes.",
    record: "Aim, sketches of my face in both sides of the spoon (upright or inverted, bigger or smaller), what the water-drop lens did to the letters, and which mirror or lens each one acted like."
  },
  teacher: {
    flow: "Case 0–5: students look at their faces in a spoon on camera. Clue hunt 5–17: draw converging and spreading rays on the board for Clues 2 and 3. Lab 17–27: open the 3D eye and trace light from the cornea to the retina. Strike 27–32: the 'objects are closer than they appear' warning. Writing desk 32–45: model the rear-view reason, students write the dentist reason and the plane mirror list. Game and quiz 45–55: matching game, then the quiz. Notebook 55–60: brief the spoon and water-drop tests.",
    watch: "Students mix up convex and concave, and mirror and lens; they think convex mirrors magnify; they think the image on the retina is upright; they call lateral inversion 'upside down'.",
    marking: "Rear-view reason: 1 mark for an upright, smaller image, 1 mark for the wider view of traffic. Lens differences: half a mark per correct contrast, up to 2. Eye diagram: 2 marks for five correct labels, 1 mark for describing a real, inverted image on the retina."
  }
},
{
  day: 12,
  case: "The Case of the Lost Calendar",
  topic: "Keeping Time with the Skies",
  v: "vyomika",
  cmd: "Vyomika, use Orbit Ring!",
  myth: "A month is always 30 days because of the Moon",
  hook: [
    "During the Diwali holidays, Meher notices that her grandmother's Marathi panchang and the school's printed calendar give different month names for the same day, and that Ramzan began earlier this year than last year. Her cousin declares, 'Every month is 30 days because the Moon takes exactly 30 days.'",
    "Jugnu lights the portal and the Glitchling spins its rumour: a month is always 30 days because of the Moon. Detectives, how do the Sun, Earth and Moon really keep our time?"
  ],
  predict: {
    q: "About how long does the Moon take to go from one full moon to the next?",
    o: ["7 days", "24 hours", "29.5 days", "365 days"],
    a: 2,
    e: [
      "Seven days is only about one quarter of the cycle, from new moon to first quarter.",
      "24 hours is one day, caused by Earth spinning.",
      "Correct. The cycle of phases repeats in about 29.5 days.",
      "About 365 days is the time Earth takes to go around the Sun."
    ]
  },
  clues: [
    { h: "Clue 1: A day from spinning", t: "Earth rotates on its axis once in about 24 hours. As it spins, each place turns towards the Sun (day) and then away from it (night), so the day is our basic unit of time." },
    { h: "Clue 2: A year from going round", t: "Earth revolves around the Sun once in about 365.25 days. Calendars use 365 days and add an extra day, 29 February, every fourth year, called a leap year, to stay in step with the seasons." },
    { h: "Clue 3: A month from the Moon", t: "The Moon's phases go from Amavasya (new moon) to Purnima (full moon) and back in about 29.5 days. This lunar month gave us the idea of a month, but 12 lunar months add up to only about 354 days, about 11 days short of a year." },
    { h: "Clue 4: Calendars that follow the sky", t: "The Gregorian calendar uses months of 28 to 31 days fixed to the solar year, not to the Moon. A purely lunar calendar such as the Hijri calendar moves about 11 days earlier each year, while lunisolar calendars such as many Indian panchangs add an extra month, adhik maas, roughly every three years to stay in line with the seasons." }
  ],
  lab: {
    type: "moon3d",
    title: "3D Lab: The Orbit Ring Calendar",
    aim: "To see how Earth's rotation, Earth's revolution and the Moon's orbit give us the day, the year and the month.",
    tasks: [
      "Spin the Earth once with the slider and watch one place move from day into night and back again: that is one day.",
      "Switch on the Orbit Ring and move the Moon from Amavasya to Purnima and back, counting about 29.5 days.",
      "Move Earth a quarter of the way around the Sun and notice how its tilted axis changes the way sunlight falls, giving seasons.",
      "Take Earth through one full orbit and count about 12 and one-third lunar months in one year."
    ],
    result: "The day comes from Earth's rotation, the year from its revolution around the Sun, and the month from the Moon's cycle of phases, which takes about 29.5 days."
  },
  strike: {
    bust: "Myth busted: the Moon's cycle of phases takes about 29.5 days, not 30, and calendar months of 28 to 31 days were set by people to fit the solar year.",
    connect: "Festivals such as Diwali, Eid and Holi follow the Moon, which is why their dates move around on the school calendar every year."
  },
  write: {
    reasons: [
      { q: "Give reason: A lunar month and a calendar month are not always the same length.", model: "A lunar month is the time from one new moon to the next, about 29.5 days. Months of the Gregorian calendar are fixed at 28, 29, 30 or 31 days so that 12 months fit the 365-day solar year. So the two do not match exactly and their starting days drift apart.", keys: ["29.5 days", "new moon", "phases", "28 to 31", "solar year"] },
      { q: "Give reason: An extra day is added to February every fourth year.", model: "Earth takes about 365.25 days to go once around the Sun, but a normal calendar year has 365 days. The extra quarter of a day adds up to about one whole day in four years. Adding 29 February in a leap year keeps the calendar in step with the seasons.", keys: ["365.25", "quarter", "four years", "leap year", "seasons"] }
    ],
    short: [
      { q: "State what causes (a) day and night and (b) a year.", model: "(a) Day and night are caused by the rotation of Earth on its axis, once in about 24 hours. (b) A year is the time Earth takes to revolve once around the Sun, about 365.25 days.", keys: ["rotation", "axis", "24 hours", "revolve", "365"] },
      { q: "Differentiate between a lunar calendar and a solar calendar.", model: "A lunar calendar is based on the phases of the Moon; its 12 months total about 354 days, so its dates drift against the seasons. A solar calendar is based on Earth's revolution around the Sun; its year of 365 or 366 days keeps dates fixed to the seasons.", keys: ["phases", "354 days", "drift", "revolution", "seasons"] }
    ],
    explain: { q: "Write the observation report for a shadow-stick clock observed at 9 am, 12 noon and 3 pm.", model: "Aim: to use shadows to track the time of day. What I did: fixed a stick upright in sunlight and marked the tip of its shadow at 9 am, 12 noon and 3 pm. What I saw: the morning shadow was long and pointed west, the noon shadow was the shortest, and the afternoon shadow was long again and pointed east. What I learnt: the Sun appears to move across the sky because Earth rotates, so shadows can be used as a clock, which is how a sundial works.", keys: ["shadow", "long", "shortest", "noon", "earth rotates", "sundial"] }
  },
  game: {
    type: "sequence",
    title: "Sequence It: sky calendar",
    intro: "The Glitchling has torn out the pages of the Moon diary; put the phases back in order, starting from Amavasya.",
    steps: ["New moon (Amavasya)", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon (Purnima)", "Waning gibbous", "Last quarter"],
    why: "After the new moon, the lit part we see grows until the full moon and then shrinks again, completing the cycle in about 29.5 days."
  },
  quiz: [
    { q: "Day and night are caused by", o: ["Earth's revolution", "Earth's rotation", "the Moon's rotation", "the Sun's revolution"], a: 1, e: "Earth spins on its axis, turning each place towards and away from the Sun." },
    { q: "The time between two full moons is about", o: ["29.5 days", "27 hours", "15 days", "365 days"], a: 0, e: "The cycle of phases repeats every 29.5 days or so." },
    { q: "A leap year has", o: ["364 days", "365 days", "360 days", "366 days"], a: 3, e: "February gets a 29th day in a leap year." },
    { q: "About how long does Earth take to revolve once around the Sun?", o: ["24 hours", "29.5 days", "365.25 days", "12 months of 30 days"], a: 2, e: "One revolution takes about 365.25 days." },
    { q: "The night when the Moon cannot be seen at all is called", o: ["Amavasya", "Purnima", "Ekadashi", "Sankranti"], a: 0, e: "Amavasya is the new moon; Purnima is the full moon." },
    { q: "Twelve lunar months add up to about 354 days. Compared with a 365-day year, this is short by about", o: ["1 day", "30 days", "4 days", "11 days"], a: 3, e: "365 − 354 = 11 days." },
    { q: "Eid comes about 11 days earlier each year on the Gregorian calendar because the Hijri calendar is", o: ["solar", "purely lunar", "based on the stars only", "made of 13 months"], a: 1, e: "A purely lunar year is about 11 days shorter than a solar year." },
    { q: "Many Indian calendars add an extra month every few years. Its purpose is to", o: ["give more holidays", "change the Moon's phases", "keep festivals in the right season of the solar year", "replace leap years"], a: 2, e: "The extra month, adhik maas, brings the lunar months back in line with the seasons." }
  ],
  home: {
    kit: ["A straight stick or pencil about 30 cm long", "A lump of clay or a pot of soil", "Chalk or small stones for marking", "A ruler", "A notebook for a Moon diary"],
    steps: [
      "Fix the stick upright in a sunny spot on the balcony, terrace or in the garden.",
      "Mark the tip of its shadow and measure the shadow's length at 9 am, 12 noon and 3 pm.",
      "Note the direction in which the shadow points each time.",
      "Every evening for two weeks, sketch the shape of the Moon and write the date and time.",
      "Compare your Moon sketches with the dates of Amavasya and Purnima on a calendar."
    ],
    safety: "Never look directly at the Sun; go out at night to observe the Moon only with an adult, and stay in a safe, well-lit place.",
    record: "Aim, a table of shadow lengths and directions, a two-week Moon diary with sketches, and what I learnt about the day and the lunar month."
  },
  teacher: {
    flow: "Case 0–5: show a panchang page beside a school calendar. Clue hunt 5–17: act out rotation and revolution with a ball or a student as Earth. Lab 17–27: use the moon3d scene and count days from Amavasya to Purnima together. Strike 27–32: list festivals that follow the Moon. Writing desk 32–45: model the lunar month reason, students write the leap year reason. Game and quiz 45–55: sequence the phases, then the quiz. Notebook 55–60: brief the shadow clock and the Moon diary.",
    watch: "Students think the Moon's cycle takes exactly 30 or 28 days; they mix up rotation and revolution; they believe phases are caused by Earth's shadow, which actually causes a lunar eclipse.",
    marking: "Lunar month reason: 1 mark for a lunar month of about 29.5 days based on phases, 1 mark for calendar months fixed at 28 to 31 days to fit the solar year. Short answers: 1 mark per correct cause or contrast. Report: 1 mark each for method, shadow pattern and the link to Earth's rotation."
  }
},
{
  day: 13,
  case: "The Case of the Broken Food Chain",
  topic: "How Nature Works in Harmony",
  v: "chlorovyn",
  cmd: "Chlorovyn, use Vine Link!",
  myth: "Removing one predator only helps its prey",
  hook: [
    "Visiting her uncle's village near Kanha, Meher hears that some farmers once killed the snakes near their paddy fields to 'protect' the frogs and birds. Within a few seasons rats were everywhere, eating the stored rice.",
    "Jugnu lights the portal and the Glitchling hisses its rumour: removing one predator only helps its prey. Detectives, how is every living thing in a food web linked to the others?"
  ],
  predict: {
    q: "All the tigers are removed from a forest. What is most likely to happen after a few years?",
    o: ["Deer increase, overgraze the plants, and then many deer starve", "Nothing changes in the forest", "Grass grows taller and deer numbers stay the same", "Deer disappear at once"],
    a: 0,
    e: [
      "Correct. Without a predator, deer multiply, eat too much, and then suffer when food runs out.",
      "Every species is linked, so removing a top predator always causes changes.",
      "More deer means more grazing, so the grass is eaten faster, not left to grow.",
      "Deer have just lost their predator, so their numbers rise first."
    ]
  },
  clues: [
    { h: "Clue 1: Producers, consumers, decomposers", t: "Green plants are producers that make food by photosynthesis. Animals are consumers: herbivores eat plants, carnivores eat other animals and omnivores eat both. Decomposers such as bacteria and fungi break down dead plants and animals." },
    { h: "Clue 2: Food chains", t: "A food chain shows who eats whom, for example grass → grasshopper → frog → snake → eagle. Energy from the Sun passes from producers to consumers, and only a small part moves on at each step, so food chains are short." },
    { h: "Clue 3: Food webs", t: "Most animals eat more than one kind of food, so many food chains are linked into a food web. Removing one species therefore affects many others in the web, not just one." },
    { h: "Clue 4: Balance and recycling", t: "Predators keep prey numbers in check, and the amount of prey limits the number of predators. Decomposers return nutrients to the soil for plants to reuse. Together these links keep an ecosystem balanced and healthy." }
  ],
  lab: {
    type: "bench",
    title: "Virtual Lab: The Food Web Test",
    aim: "To see what happens to a grassland food web when the top predator is removed and then brought back.",
    materials: ["Food web board: grass, deer, tigers and decomposers", "Population counters"],
    safety: "Virtual lab. In real life, food webs are studied only by observing, never by harming living things.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Grassland food web", temp: null },
    steps: [
      { b: "Count the balanced web", fx: { glow: "#4ade80", label: "Grass plenty, deer steady, tigers few" }, obs: "Tigers eat some deer, deer eat grass, and decomposers recycle dead matter. All the numbers stay fairly steady." },
      { b: "Remove the tigers", fx: { glow: "#facc15", label: "Deer numbers shoot up" }, obs: "With no predator, more deer survive and the herd doubles within a few seasons." },
      { b: "Wait two more seasons", fx: { glow: "#b45309", label: "Grass overgrazed, soil bare" }, obs: "The large herd eats grass faster than it can grow back. The soil is left bare and starts to wash away in the rain." },
      { b: "Check on the deer again", fx: { glow: "#ef4444", label: "Deer starve, numbers crash" }, obs: "Without enough grass, many deer become weak and die. Removing the predator has ended up harming the prey too." },
      { b: "Bring the tigers back", fx: { glow: "#4ade80", label: "Balance slowly returns" }, obs: "Tigers once again keep the deer in check, the grass recovers and the web slowly becomes balanced." }
    ],
    result: "Every species in a food web is linked, so removing a predator upsets the whole ecosystem, including the prey it used to eat."
  },
  strike: {
    bust: "Myth busted: removing a predator lets its prey multiply, overuse their food and then crash, so the whole ecosystem, the prey included, suffers.",
    connect: "Protecting tigers in reserves like Kanha also protects the forests, grasslands and rivers that they help keep in balance."
  },
  write: {
    reasons: [
      { q: "Give reason: Decomposers are important in an ecosystem.", model: "Decomposers such as bacteria and fungi break down dead plants, dead animals and wastes. This releases nutrients back into the soil, where plants can use them again. Without decomposers, dead matter would pile up and nutrients would not be recycled.", keys: ["bacteria and fungi", "break down", "dead", "nutrients", "soil", "recycled"] },
      { q: "Give reason: A food web is more stable than a single food chain.", model: "In a food web, most animals have more than one source of food. If one food source becomes scarce, they can eat another. So the loss of one species does not break down the whole system as quickly as it would in a single chain.", keys: ["more than one", "food source", "another", "loss of one species", "stable"] }
    ],
    short: [
      { q: "Define producers and consumers and give one example of each.", model: "Producers are organisms that make their own food by photosynthesis, for example grass or a mango tree. Consumers are organisms that depend on other organisms for food, for example a deer (herbivore) or a lion (carnivore).", keys: ["make their own food", "photosynthesis", "depend on", "grass", "deer"] },
      { q: "Write a food chain with four links from a pond and name its producer and its top consumer.", model: "Algae → mosquito larva → small fish → kingfisher. Producer: algae. Top consumer: kingfisher.", keys: ["algae", "larva", "fish", "producer", "top consumer"] }
    ],
    explain: { q: "Explain in your own words how killing all the frogs near a paddy field could harm the farmer.", model: "Frogs eat insects that feed on rice plants. If the frogs are removed, the insect pests multiply quickly because nothing controls them. They eat more rice leaves and grains, so the harvest falls. Snakes and birds that eat frogs also lose food and may leave or die, so the balance of the whole food web is upset.", keys: ["frogs eat insects", "pests multiply", "harvest", "snakes", "balance", "food web"] }
  },
  game: {
    type: "sequence",
    title: "Build the Food Chain",
    intro: "The Glitchling has snapped the Bureau's food chain into pieces; link them back from the energy source to the top predator.",
    steps: ["Sun (energy source)", "Grass (producer)", "Grasshopper (herbivore)", "Frog (eats insects)", "Snake (eats frogs)", "Eagle (top predator)"],
    why: "Energy flows from the Sun to the producer and then step by step to each consumer, ending at the top predator."
  },
  quiz: [
    { q: "Which of these is a producer?", o: ["Deer", "Mushroom", "Mango tree", "Eagle"], a: 2, e: "Green plants make their own food by photosynthesis." },
    { q: "Mushrooms and many bacteria are", o: ["producers", "herbivores", "carnivores", "decomposers"], a: 3, e: "They break down dead matter and recycle nutrients." },
    { q: "In the food chain grass → rabbit → fox, the fox is a", o: ["carnivore", "producer", "decomposer", "herbivore"], a: 0, e: "The fox eats another animal, the rabbit." },
    { q: "Many interconnected food chains together form a", o: ["food pyramid", "food web", "habitat", "population"], a: 1, e: "Linked food chains make up a food web." },
    { q: "The original source of energy for almost all food chains is", o: ["the soil", "water", "the Sun", "decomposers"], a: 2, e: "Producers capture the Sun's energy by photosynthesis." },
    { q: "All the snakes in a field are killed. Which change is most likely to happen first?", o: ["The grass disappears", "Rats and frogs increase", "Eagles increase", "Rainfall decreases"], a: 1, e: "With their predator gone, prey animals such as rats and frogs multiply." },
    { q: "If all decomposers vanished from a forest, the main problem would be", o: ["dead matter piling up and nutrients not returning to the soil", "too much sunlight reaching the ground", "more oxygen in the air", "animals growing faster"], a: 0, e: "Decomposers recycle nutrients from dead matter." },
    { q: "Why are food chains rarely longer than four or five links?", o: ["Animals dislike long chains", "Plants stop growing", "Predators eat only plants", "Only a small part of the energy passes on to each next level"], a: 3, e: "So much energy is used up at each level that little is left for more links." }
  ],
  home: {
    kit: ["A clear plastic jar with a few holes punched in the lid by an adult", "Garden soil", "Vegetable peels and dry leaves", "A small piece of plastic wrapper (for comparison)", "Water", "A marker for labels"],
    steps: [
      "Put a layer of soil at the bottom of the jar.",
      "Add chopped vegetable peels, dry leaves and the piece of plastic wrapper, and cover them with a little soil.",
      "Sprinkle water to keep it damp but not soaked, and close the lid with holes.",
      "Keep the jar in a shady place and stir gently with a stick every three days.",
      "Observe changes in colour, smell and size of the waste for two weeks."
    ],
    safety: "An adult should punch the holes in the lid; wear gloves or wash your hands after handling soil and waste, and keep the jar away from food.",
    record: "Aim, a table of observations every three days, sketches of the jar on day 1 and day 14, what happened to the peels compared with the plastic, and what I learnt about decomposers."
  },
  teacher: {
    flow: "Case 0–5: tell the paddy-field story and ask who won when the snakes went. Clue hunt 5–17: build a food chain with students naming each link in turn. Lab 17–27: run the food web test and take predictions before steps 2 and 4. Strike 27–32: link the idea to tiger reserves. Writing desk 32–45: model the decomposer reason, students write the food web reason. Game and quiz 45–55: build the chain, then the quiz. Notebook 55–60: brief the compost jar.",
    watch: "Students draw arrows from predator to prey (arrows show energy flow, from the eaten to the eater); they think removing a predator only helps the prey; they leave out decomposers and the Sun.",
    marking: "Decomposer reason: 1 mark for breaking down dead matter, 1 mark for returning nutrients to the soil. Food chain: 1 mark for a correct chain with arrows pointing the right way, 1 mark for naming the producer and the top consumer. Explain: 1 mark each for pest increase, crop loss and wider web effects."
  }
},
{
  day: 14,
  case: "The Case of the Goldilocks Planet",
  topic: "Our Home: Earth, a Unique Life-Sustaining Planet",
  v: "terrakhan",
  cmd: "Terrakhan, use Root Bind!",
  myth: "Any planet with water can support life",
  hook: [
    "Watching a space documentary in their Bengaluru flat, Kabir learns that ice has been found on Mars and that Jupiter's moon Europa may hide an ocean under its icy crust. His friend says, 'Then there must be life there too; water is all you need.'",
    "Jugnu lights the portal and the Glitchling twinkles its rumour: any planet with water can support life. Detectives, what makes Earth the only known home for life?"
  ],
  predict: {
    q: "Mars has frozen water. Why is it not a home for life like Earth, as far as we know?",
    o: ["It is too close to the Sun", "Its thin atmosphere and freezing cold mean water cannot stay liquid on its surface", "It is made entirely of water", "It has too much oxygen"],
    a: 1,
    e: [
      "Mars is farther from the Sun than Earth, not closer.",
      "Correct. Water alone is not enough; Mars lacks a thick air blanket and warm enough conditions.",
      "Mars is a rocky planet, with ice only at its poles and under the ground.",
      "Mars has almost no oxygen; its thin air is mostly carbon dioxide."
    ]
  },
  clues: [
    { h: "Clue 1: Just the right distance", t: "Earth lies at a distance from the Sun where temperatures allow water to stay liquid over most of the planet. Venus, closer to the Sun, is far too hot, and Mars, farther away, is mostly frozen." },
    { h: "Clue 2: A protective blanket of air", t: "Earth's atmosphere is about 78% nitrogen and 21% oxygen. It gives oxygen for breathing and carbon dioxide for plants, and its greenhouse gases trap some heat, keeping the average temperature near 15 °C instead of about −18 °C." },
    { h: "Clue 3: Shields in the sky", t: "The ozone layer in the stratosphere absorbs most of the Sun's harmful ultraviolet rays, and Earth's magnetic field turns away charged particles streaming from the Sun. The atmosphere also burns up most small meteors before they reach the ground." },
    { h: "Clue 4: Layers of Earth and air", t: "Earth has a thin rocky crust, a thick hot mantle and a core made mostly of iron and nickel. Above us, the atmosphere has layers: the troposphere where weather happens, the stratosphere with the ozone layer, then the mesosphere, thermosphere and exosphere." }
  ],
  lab: {
    type: "bench",
    title: "Virtual Lab: The Greenhouse Jar",
    aim: "To show how a covering traps heat from sunlight, like Earth's atmosphere does.",
    materials: ["Two identical glass jars", "Two thermometers", "A lid or cling film", "A sunny window sill", "A clock"],
    safety: "Virtual lab. In a real test, do not touch jars left in strong sunlight with bare hands, as they can get hot.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Both jars at room temperature", temp: 28 },
    steps: [
      { b: "Place both jars in sunlight", fx: { label: "Start: both jars 28 °C", temp: 28 }, obs: "Both thermometers read 28 °C. One jar is left open and the other is covered with a lid." },
      { b: "Read the open jar after 20 minutes", fx: { label: "Open jar: 31 °C", temp: 31 }, obs: "The open jar has warmed a little, to about 31 °C, because warm air can escape from it." },
      { b: "Read the covered jar", fx: { glow: "#fb923c", label: "Covered jar: 36 °C", temp: 36 }, obs: "The covered jar reads about 36 °C. Sunlight got in, but the lid trapped the warmed air and its heat inside." },
      { b: "Remove the lid and wait 10 minutes", fx: { glow: null, label: "Uncovered jar cools to 32 °C", temp: 32 }, obs: "Once uncovered, the trapped heat escapes and the jar cools. Earth's atmosphere acts like a gentle lid that keeps some heat in." }
    ],
    result: "A covering lets sunlight in but traps heat, just as greenhouse gases keep Earth warm enough for liquid water and life; too much of them can overheat the planet."
  },
  strike: {
    bust: "Myth busted: water alone is not enough; life on Earth also depends on the right distance from the Sun, a breathable atmosphere, a moderate temperature, the ozone layer and a magnetic field working together.",
    connect: "Cutting air pollution and protecting forests helps keep the very atmosphere that makes Earth unique."
  },
  write: {
    reasons: [
      { q: "Give reason: Earth is called a unique planet.", model: "Earth is the only known planet that supports life. It is at the right distance from the Sun, so it has liquid water and moderate temperatures. Its atmosphere provides oxygen, and the ozone layer and magnetic field protect living things from harmful radiation.", keys: ["only known planet", "life", "right distance", "liquid water", "oxygen", "ozone layer"] },
      { q: "Give reason: The ozone layer is called Earth's protective shield.", model: "The ozone layer in the stratosphere absorbs most of the harmful ultraviolet rays from the Sun. These rays can cause skin cancer and eye damage and can harm plants. By blocking them, the ozone layer protects life on Earth.", keys: ["stratosphere", "absorbs", "ultraviolet", "harmful", "protects"] }
    ],
    short: [
      { q: "Name the three main layers of Earth from the outside in, with one feature of each.", model: "Crust: the thin outer rocky layer on which we live. Mantle: a thick layer of very hot rock, partly able to flow, below the crust. Core: the innermost part, made mostly of iron and nickel and extremely hot.", keys: ["crust", "mantle", "core", "iron", "rocky"] },
      { q: "List four conditions that make life possible on Earth.", model: "Liquid water; a suitable range of temperature; an atmosphere with oxygen and carbon dioxide; protection from ultraviolet rays by the ozone layer; a magnetic field; fertile soil.", keys: ["liquid water", "temperature", "oxygen", "ozone", "magnetic field"] }
    ],
    explain: { q: "Write the observation report for the greenhouse jar experiment.", model: "Aim: to see whether covering a jar traps heat. What I did: kept two jars with thermometers in sunlight, one open and one covered, and read both after 20 minutes. What I saw: the covered jar became about 5 °C warmer than the open jar. What I learnt: a covering lets sunlight in but traps heat, just as greenhouse gases keep Earth warm; too much of these gases can cause global warming.", keys: ["two jars", "covered", "warmer", "traps heat", "greenhouse gases", "global warming"] }
  },
  game: {
    type: "mythfact",
    title: "Myth or Fact",
    intro: "The Glitchling has stuck eight 'space facts' on the Bureau wall; stamp each one Myth or Fact.",
    items: [
      { t: "Water has been found as ice on Mars.", fact: true, why: "Ice exists at the poles of Mars and under its surface." },
      { t: "Any planet with water must have life.", fact: false, why: "Life also needs the right temperature, atmosphere and protection from radiation." },
      { t: "About 21% of Earth's air is oxygen.", fact: true, why: "Air is about 78% nitrogen and 21% oxygen." },
      { t: "The ozone layer is found in the troposphere.", fact: false, why: "Most ozone is in the stratosphere, above the troposphere." },
      { t: "Without the greenhouse effect, Earth would be far colder.", fact: true, why: "Its average temperature would be about −18 °C instead of about 15 °C." },
      { t: "Venus is cooler than Earth because thick clouds cover it.", fact: false, why: "Its thick carbon dioxide atmosphere traps heat, making it the hottest planet." },
      { t: "Earth's core is made mostly of iron and nickel.", fact: true, why: "These heavy metals sank to the centre as Earth formed." },
      { t: "Earth's magnetic field causes the seasons.", fact: false, why: "Seasons are caused by the tilt of Earth's axis as it goes around the Sun." }
    ]
  },
  quiz: [
    { q: "The layer of the atmosphere in which weather happens is the", o: ["stratosphere", "mesosphere", "exosphere", "troposphere"], a: 3, e: "Clouds, rain and storms occur in the troposphere, the lowest layer." },
    { q: "The ozone layer protects us from the Sun's", o: ["infrared rays", "ultraviolet rays", "visible light", "radio waves"], a: 1, e: "Ozone absorbs most harmful ultraviolet rays." },
    { q: "The outermost solid layer of Earth is the", o: ["core", "mantle", "crust", "ozone layer"], a: 2, e: "The crust is the thin rocky layer we live on." },
    { q: "Which gas makes up the largest part of air?", o: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"], a: 0, e: "Nitrogen makes up about 78% of air." },
    { q: "Earth's average surface temperature is about", o: ["−18 °C", "100 °C", "465 °C", "15 °C"], a: 3, e: "The greenhouse effect keeps Earth near 15 °C on average." },
    { q: "Venus has a very thick atmosphere of carbon dioxide. As a result, its surface is", o: ["extremely hot because of a strong greenhouse effect", "frozen solid", "covered with liquid oceans", "cooler than Mars"], a: 0, e: "The thick carbon dioxide traps heat, so Venus is hotter than Mercury." },
    { q: "In the greenhouse jar experiment, the covered jar became warmer because", o: ["the lid produced its own heat", "the thermometer was faulty", "heat from sunlight was trapped and could not escape", "the lid blocked all the sunlight"], a: 2, e: "Sunlight entered, but the warmed air could not escape." },
    { q: "Scientists searching for life on other worlds look first for liquid water. Why is water alone not enough?", o: ["Water is poisonous", "Life also needs a suitable temperature, an atmosphere and protection from radiation", "Water always freezes", "Only Earth has hydrogen"], a: 1, e: "Several conditions together make a planet habitable." }
  ],
  home: {
    kit: ["Two identical clear jars or bottles", "Two thermometers (or one used in turn)", "Cling film or a lid", "A sunny window sill", "A clock or timer"],
    steps: [
      "Place a thermometer in each jar and note the starting temperatures.",
      "Cover one jar tightly with cling film or a lid and leave the other open.",
      "Keep both jars side by side in direct sunlight.",
      "Read both thermometers every 10 minutes for 30 minutes.",
      "Note which jar warms faster and by how much."
    ],
    safety: "Handle thermometers carefully and ask an adult to handle any glass thermometer; let the jars cool before touching them.",
    record: "Aim, a table of temperatures for both jars every 10 minutes, a labelled drawing, what I saw, and how the jars model Earth's atmosphere and the greenhouse effect."
  },
  teacher: {
    flow: "Case 0–5: show photos of Mars, Venus and Earth side by side. Clue hunt 5–17: draw Earth's layers and the atmosphere's layers on the board. Lab 17–27: run the greenhouse jar after taking predictions. Strike 27–32: list the full set of conditions for life. Writing desk 32–45: model the unique planet reason, students write the ozone reason. Game and quiz 45–55: Myth or Fact vote, then the quiz. Notebook 55–60: brief the greenhouse jar test.",
    watch: "Students think water alone means life; they confuse the ozone layer with the greenhouse effect; they place the ozone layer in the troposphere; they think the greenhouse effect is entirely harmful.",
    marking: "Unique planet reason: 1 mark for 'the only known planet with life', 1 mark for any two conditions (distance, liquid water, oxygen, ozone, magnetic field). Short answers: 1 mark per two correct points. Report: 1 mark each for method, temperature comparison and the link to the atmosphere."
  }
},
{
  day: 15,
  review: true,
  grand: true,
  case: "Grand Case: The Bureau Mystery",
  topic: "All 14 cases",
  v: "jugnu",
  cmd: "Jugnu, use Spotlight!",
  myth: "Lord Bhram sends every Glitchling at once",
  hook: [
    "Lord Bhram has broken into the Bureau's vault, and every case file from the past two weeks is swirling in the air: microbes, magnets, pressure, particles, mirrors, the Moon and the food web. Chief Anvesha calls Kabir, Meher and Ishaan for one final case.",
    "Jugnu lights the portal with its Spotlight and every Glitchling appears at once. Only detectives who can connect all fourteen cases will seal the portal and earn their Science Detective certificates."
  ],
  recap: [
    { h: "Living world: microbes and health", t: "Most microbes are useful or harmless, and only pathogens cause disease. Antibiotics act only on bacteria, and vaccines train antibodies and memory cells." },
    { h: "Electricity and forces", t: "Current produces heat (fuses, heaters) and magnetism (electromagnets). Friction opposes motion, and in a vacuum all objects fall at the same rate." },
    { h: "Pressure and weather", t: "Pressure = force ÷ area, in pascals. Liquid pressure rises with depth, air presses on everything, and wind flows from high to low pressure, building cyclones over warm seas." },
    { h: "Matter and its kinds", t: "Matter is made of ever-moving particles. Elements, compounds and mixtures differ in how their particles are combined, and a dissolved solute is never destroyed." },
    { h: "Light and the sky", t: "Convex mirrors give smaller upright images, while concave mirrors and convex lenses can magnify; the eye lens forms an inverted image on the retina. Day, year and month come from rotation, revolution and the Moon's 29.5-day cycle." },
    { h: "Life in balance on a unique planet", t: "Food webs link producers, consumers and decomposers, so removing one species affects all. Earth's distance from the Sun, water, air, ozone layer and magnetic field make it the only known home for life." }
  ],
  game: { type: "battle", title: "Grand Vedyon Battle: The Bureau Mystery", intro: "Lord Bhram sends every Glitchling at once; answer questions from all fourteen cases to power up every Vedyon and seal the portal for good." },
  write: {
    reasons: [
      { q: "Give reason: Doctors advise finishing the full course of antibiotics.", model: "Antibiotics kill bacteria gradually over several days. If the course is stopped early, the toughest bacteria may survive and multiply. These can become resistant, so the same antibiotic may not work the next time.", keys: ["bacteria", "stopped early", "survive", "resistant", "full course"] },
      { q: "Give reason: It is easier to walk on soft sand in flat sandals than in pointed heels.", model: "Pressure = force ÷ area. Flat sandals spread the body's weight over a large area, so the pressure on the sand is small and the feet sink very little. Pointed heels have a tiny area, so the pressure is large and they sink into the sand.", keys: ["pressure", "large area", "small pressure", "pointed heels", "sink"] },
      { q: "Give reason: Wet clothes dry faster on a warm, windy day.", model: "Clothes dry by evaporation, when water particles escape into the air. On a warm day the particles have more energy and escape faster. The wind carries away the water vapour near the clothes, making room for more water to evaporate.", keys: ["evaporation", "particles", "energy", "wind", "water vapour"] }
    ],
    short: [
      { q: "Differentiate between a concave mirror and a convex mirror, with one use of each.", model: "Concave mirror: curves inwards, brings light rays together, and can form enlarged or real images; used by dentists and in torch reflectors. Convex mirror: bulges outwards, spreads light rays apart, and always forms smaller, upright images; used as rear-view mirrors in vehicles.", keys: ["curves inwards", "bulges outwards", "together", "apart", "rear-view", "dentist"] },
      { q: "State two differences between a compound and a mixture, using water and air as examples.", model: "Water (compound): hydrogen and oxygen are chemically combined in a fixed ratio, and water has new properties. Air (mixture): its gases are mixed in varying proportions, keep their own properties and can be separated by physical methods.", keys: ["chemically combined", "fixed ratio", "varying", "own properties", "physical methods"] }
    ],
    explain: { q: "Choose any one myth from the course and write a detective's case report: the myth, the evidence that busts it, the conclusion and one daily-life connection.", model: "Myth: heavier objects fall faster. Evidence: in a vacuum tube, a coin and a feather fall together and land at the same moment; in air, the feather is slowed by air resistance. Conclusion: gravity makes all objects speed up at the same rate, and air resistance, not weight, causes the difference in air. Connection: parachutes use air resistance to slow a fall safely.", keys: ["myth", "evidence", "experiment", "conclusion", "connection"] }
  },
  quiz: [
    { q: "Curd is formed from milk by", o: ["yeast", "Rhizobium", "Lactobacillus", "Plasmodium"], a: 2, e: "Lactobacillus bacteria turn milk into curd." },
    { q: "Antibiotics are useful against diseases caused by", o: ["bacteria", "viruses", "allergies", "lack of vitamins"], a: 0, e: "Antibiotics act only on bacteria." },
    { q: "The heating element of an electric kettle is usually made of", o: ["copper", "iron", "plastic", "nichrome"], a: 3, e: "Nichrome gets very hot without melting." },
    { q: "Compared with sliding friction, rolling friction is", o: ["greater", "smaller", "equal", "zero"], a: 1, e: "That is why wheels and ball bearings make movement easier." },
    { q: "A force of 80 N acts on an area of 4 m². The pressure is", o: ["320 Pa", "20 Pa", "84 Pa", "0.05 Pa"], a: 1, e: "Pressure = 80 N ÷ 4 m² = 20 Pa." },
    { q: "Which state of matter has the largest interparticle spaces?", o: ["Solid", "Liquid", "Gas", "All are equal"], a: 2, e: "Gas particles are far apart." },
    { q: "Air is best described as", o: ["a mixture of gases", "a compound of nitrogen and oxygen", "an element", "a single pure substance"], a: 0, e: "Air's gases are mixed in varying amounts and keep their own properties." },
    { q: "A saturated solution is one that", o: ["contains no solute", "is always hot", "contains only a gas", "cannot dissolve any more solute at that temperature"], a: 3, e: "No more solute can dissolve at that temperature." },
    { q: "The mirror used as a rear-view mirror in vehicles is a", o: ["plane mirror", "concave mirror", "convex lens", "convex mirror"], a: 3, e: "A convex mirror gives an upright, smaller image of a wide area." },
    { q: "The image on the retina is focused mainly by the cornea and the", o: ["iris", "eye lens", "pupil", "optic nerve"], a: 1, e: "The convex eye lens focuses light onto the retina." },
    { q: "The lunar month is about", o: ["24 hours", "7 days", "29.5 days", "365 days"], a: 2, e: "The Moon's phases repeat in about 29.5 days." },
    { q: "Which organisms return nutrients from dead matter to the soil?", o: ["Decomposers", "Producers", "Herbivores", "Carnivores"], a: 0, e: "Bacteria and fungi break down dead matter." },
    { q: "The ozone layer is found in the", o: ["stratosphere", "troposphere", "crust", "core"], a: 0, e: "Most ozone lies in the stratosphere." },
    { q: "Which of these is a non-contact force?", o: ["Friction", "Muscular force", "A push on a door", "Gravitational force"], a: 3, e: "Gravity acts from a distance without touching." },
    { q: "Ritu dissolves 25 g of salt in 75 g of water. The mass of the solution is", o: ["50 g", "100 g", "75 g", "25 g"], a: 1, e: "25 g + 75 g = 100 g; mass is conserved." },
    { q: "An electromagnet holds 6 pins with 25 turns of wire. With 50 turns and the same current, it will most likely hold", o: ["no pins", "fewer pins", "more pins", "exactly 6 pins"], a: 2, e: "More turns make a stronger electromagnet." },
    { q: "A capped plastic bottle that held hot water gets crushed as it cools. This shows that", o: ["air has no pressure", "the air pressure outside became greater than the pressure inside", "plastic attracts air", "cold air has no weight"], a: 1, e: "Atmospheric pressure pushes the walls in when the pressure inside falls." },
    { q: "In a forest, all the frogs die from a disease. Which change is most likely?", o: ["Insects decrease", "Snakes increase", "Plants stop growing", "Insects increase and snakes lose a food source"], a: 3, e: "Frogs control insects and feed snakes, so both are affected." },
    { q: "The smell of hot food reaches us faster than that of cold food because", o: ["hot food is heavier", "cold food has no particles", "at a higher temperature, particles move and diffuse faster", "hot food contains more air"], a: 2, e: "Heat gives particles more energy, so diffusion is faster." },
    { q: "Which combination best explains why Earth supports life but Mars, as far as we know, does not?", o: ["Earth has liquid water, a thick protective atmosphere and moderate temperatures", "Earth is the biggest planet", "Mars has no gravity", "Earth is the planet closest to the Sun"], a: 0, e: "Several conditions together make Earth habitable." }
  ],
  teacher: {
    flow: "Case 0–5: show the swirling case files and the Glitchling gallery. Recap 5–13: students name the six big ideas before each card is shown. Grand battle 13–25: teams play the Grand Vedyon Battle. Writing desk 25–38: three reasons, two short answers and the case report. Final test 38–55: the 20-mark test. Certificates 55–60: share the progress report, award Science Detective certificates and send the parent report.",
    watch: "Watch for the classic mix-ups from the course: virus versus bacteria, convex versus concave, mass versus weight, compound versus mixture, rotation versus revolution, and the direction of arrows in a food chain.",
    marking: "Each give-reason: 2 marks (scientific principle plus link to the situation). Short answers: 1 mark per correct point, up to 2 each. Case report: 1 mark each for the myth, the evidence, the conclusion and the connection. Final test: 1 mark per question, out of 20."
  }
}
];
