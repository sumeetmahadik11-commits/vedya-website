window.SDC = window.SDC || {};
window.SDC[6] = [
{
  day: 1,
  case: "The Case of the Curious Detective",
  topic: "The Wonderful World of Science",
  v: "jugnu",
  cmd: "Jugnu, use Spotlight!",
  myth: "Science only happens inside a lab",
  hook: [
    "On a winter evening in Pune, Kabir notices that sugar vanishes quickly in his grandmother's hot tea but sits at the bottom of his cold lemonade. He wants to find out why, but his cousin laughs and says, 'You cannot ask science questions without a big laboratory.'",
    "Jugnu lights the portal and a Glitchling flickers out, whispering that science only happens inside a lab. Can Kabir prove that a kitchen, a garden or a balcony is also a place for science?"
  ],
  predict: {
    q: "Where can a science investigation take place?",
    o: ["Only in a laboratory with costly equipment", "Only in a school science room", "Anywhere we observe, ask questions and test", "Only inside a scientist's mind"],
    a: 2,
    e: [
      "Not quite. Labs help, but many discoveries began with simple observations outside a lab.",
      "No. A school lab is one place, but science also happens at home, in fields and in the sky.",
      "Correct. Science is a way of finding out, and it can happen wherever we observe, question and test.",
      "No. Thinking is important, but science also needs observing and testing in the real world."
    ]
  },
  clues: [
    { h: "Clue 1: Science is a way of finding out", t: "Science is not a place; it is a way of finding out about the world around us. It begins with curiosity, so a kitchen, a farm, a playground or the night sky can all be places for science." },
    { h: "Clue 2: The detective steps", t: "Science detectives observe carefully, ask a question, make a prediction (a sensible guess), test it with an experiment and then draw a conclusion. They also share what they found so others can check it." },
    { h: "Clue 3: Keep the test fair", t: "In a fair test we change only one thing at a time and keep everything else the same. Then we know that the change we made caused the result." },
    { h: "Clue 4: Record and repeat", t: "Detectives write observations in a notebook so nothing is forgotten. They repeat an experiment to make sure the result was not a mistake or a chance happening, and they accept a result even if it proves their prediction wrong." }
  ],
  lab: {
    type: "bench",
    title: "Clue Lab: The Sugar Speed Test",
    aim: "To practise the detective steps by testing whether sugar dissolves faster in warm water than in water at room temperature.",
    materials: ["Glass beaker", "Water at room temperature", "Warm water", "Sugar", "Spoon for stirring", "Stopwatch", "Thermometer"],
    safety: "Use warm, not hot, water and never taste anything in a science test unless your teacher says it is safe.",
    vessel: "beaker",
    start: { color: "#dbeafe", level: 0.55, solid: null, label: "Observe: tap water", temp: 25 },
    steps: [
      { b: "Observe the water", fx: { label: "Water at 25 °C" }, obs: "The water is clear and colourless and the thermometer reads 25 °C. A detective notes colour, level and temperature before starting." },
      { b: "Add one spoon of sugar", fx: { solid: "#f7f5ee", label: "Sugar added" }, obs: "White crystals sink to the bottom. Question: will sugar disappear faster in warm water? Prediction: yes, it will." },
      { b: "Stir for one minute", fx: { label: "25 °C: some sugar left" }, obs: "After one minute of stirring, some sugar crystals are still lying at the bottom of the room-temperature water." },
      { b: "Repeat with warm water", fx: { temp: 50, solid: null, label: "50 °C: all sugar gone" }, obs: "In warm water at 50 °C, the same amount of sugar disappears completely within one minute. Only the temperature was changed, so the test is fair." },
      { b: "Repeat both tests twice more", fx: { label: "Same result 3 times" }, obs: "Warm water wins all three times. Because the result repeats, the detectives conclude that sugar dissolves faster in warm water." }
    ],
    result: "Science is a way of finding out: observe, ask a question, predict, test fairly, repeat and conclude, and it can be done in any kitchen."
  },
  strike: {
    bust: "Myth busted: science is a way of finding out by observing, questioning, predicting and testing, and it happens everywhere, from kitchens and fields to the sky.",
    connect: "When you test which corner of your home dries clothes the fastest, you are already doing science."
  },
  write: {
    reasons: [
      { q: "Give reason: A scientist repeats an experiment more than once before trusting the result.", model: "A single result may be wrong because of a small mistake or by chance. Repeating the experiment checks whether the same result comes again. If the results agree, the conclusion is reliable.", keys: ["mistake", "chance", "same result", "reliable", "repeat"] },
      { q: "Give reason: In a fair test only one thing is changed at a time.", model: "If two things are changed together, we cannot tell which one caused the result. Changing only one thing and keeping everything else the same lets us compare fairly. Then the result can be linked to that one change.", keys: ["one thing", "same", "caused", "compare", "fair"] }
    ],
    short: [
      { q: "List the five steps a science detective follows to investigate a question.", model: "1. Observe carefully. 2. Ask a question. 3. Predict a possible answer. 4. Test it with an experiment. 5. Conclude from the results and share them.", keys: ["observe", "question", "predict", "test", "conclude"] },
      { q: "Differentiate between an observation and a prediction.", model: "An observation is what we notice using our senses or instruments, for example 'the sugar disappeared'. A prediction is a sensible guess about what will happen, made before testing, for example 'sugar will dissolve faster in warm water'.", keys: ["senses", "notice", "guess", "before", "test"] }
    ],
    explain: { q: "Write a plan like a detective: Kabir wants to know whether curd sets faster in a warm place or a cold place. Plan his fair test.", model: "Aim: to find whether temperature affects how fast curd sets. What I will do: take two equal bowls with the same amount of warm milk and add the same amount of curd starter to each. Keep one bowl in a warm kitchen corner and the other in the fridge, keeping everything else the same. Prediction: the curd in the warm place will set first. Check both after 6 hours and repeat on another day before concluding.", keys: ["aim", "same amount", "warm", "fridge", "prediction", "repeat"] }
  },
  game: {
    type: "spoterror",
    title: "Spot the Error",
    intro: "The Glitchling has sneaked one wrong word into each line of Kabir's detective notebook. Find it and fix it.",
    items: [
      { s: "A prediction is made after the experiment is finished.", wrong: "after", fix: "before", why: "We predict first and then test to check the prediction." },
      { s: "A fair test changes every factor at the same time.", wrong: "every", fix: "only one", why: "Only one factor is changed so that we know what caused the result." },
      { s: "Scientists repeat experiments to make their results less reliable.", wrong: "less", fix: "more", why: "Repeating checks for mistakes and makes results more reliable." },
      { s: "A good scientist hides the results of an experiment from others.", wrong: "hides", fix: "shares", why: "Results are shared so that others can check and use them." },
      { s: "Science happens in kitchens, gardens and the sky, so it is found nowhere around us.", wrong: "nowhere", fix: "everywhere", why: "Science is a way of finding out, so it can happen everywhere." }
    ]
  },
  quiz: [
    { q: "Which of these is usually the first step of a science investigation?", o: ["Concluding", "Observing", "Testing", "Sharing"], a: 1, e: "Investigations begin with careful observation, which leads to a question." },
    { q: "A sensible guess about what will happen in an experiment is called a", o: ["conclusion", "measurement", "prediction", "observation"], a: 2, e: "A prediction is made before testing and can be checked by an experiment." },
    { q: "Why is a notebook useful to a science detective?", o: ["It records observations so they are not forgotten", "It makes the experiment work faster", "It removes the need to test", "It changes the result"], a: 0, e: "Written records help us remember, compare and share what we observed." },
    { q: "Which of these can be a place for science?", o: ["Only a laboratory", "Only a university", "Only a science museum", "A kitchen, a garden or a playground"], a: 3, e: "Science can happen anywhere we observe, question and test." },
    { q: "If a result does not match your prediction, a good scientist should", o: ["hide the result", "change the numbers", "accept it and think again", "stop the investigation for ever"], a: 2, e: "A wrong prediction is still useful; it tells us to think again and test more." },
    { q: "Ishaan tests whether bean plants grow taller with more sunlight. What must be kept the same for both pots?", o: ["The amount of sunlight", "The amount of water and the type of soil", "The height of each plant at the end", "Nothing needs to be the same"], a: 1, e: "Sunlight is the one thing being changed, so water, soil and pot size must stay the same." },
    { q: "Meher's wet cloth dried in 2 hours on a sunny day and in 5 hours on a cloudy day. What should she do before saying that sunlight dries clothes faster?", o: ["Repeat the test a few times with the same kind of cloth", "Trust the first result at once", "Ask a friend to guess the answer", "Change the cloth and the place together"], a: 0, e: "Repeating a fair test checks that the result was not a chance happening." },
    { q: "Which statement about science is correct?", o: ["Science is a list of facts that never change", "Science only uses costly machines", "Only adults can do science", "Scientific ideas can change when new evidence is found"], a: 3, e: "Science keeps checking its ideas, so they can change when new evidence appears." }
  ],
  home: {
    kit: ["A shoebox or a covered steel dabba", "5 small household objects such as a key, an eraser, a spoon, a cotton ball and a bottle cap", "A cloth to cover the box", "Notebook and pencil"],
    steps: [
      "Ask a family member to hide one object in the box without showing you.",
      "Shake the box gently and listen; note the sound, such as a rattle, a clink or a soft thud.",
      "Close your eyes, put one hand inside and feel the shape, texture and weight.",
      "Write your prediction with two clues that support it.",
      "Open the box to check, then repeat with the next object."
    ],
    safety: "Use only safe objects with no sharp edges, glass, batteries or very small parts.",
    record: "Aim: to identify hidden objects using sound and touch. What I did: make a table with object number, sound clue, touch clue, my prediction and correct or not. What I saw: how many predictions were right. What I learnt: why more than one clue gives a better prediction."
  },
  teacher: {
    flow: "Case 0–5: read the hook and ask students where they think science happens. Clue hunt 5–17: build the five detective steps on the board as a flow chart. Lab 17–27: pause after step 2 and let students write their own prediction. Strike 27–32: ask each student for one place at home where they could do science. Writing desk 32–45: model the first give-reason answer together. Game and quiz 45–55. Notebook 55–60: set the mystery box task.",
    watch: "Students think a prediction must be right; stress that a wrong prediction is still useful. In fair-test plans they often change two things at once. They mix up an observation (what is seen) with a conclusion (what it means).",
    marking: "Give reason: 1 mark for 'one result may be wrong by mistake or chance', 1 mark for 'repeating gives the same result, so the conclusion is reliable'. Short answers: half a mark for each correct step or point. Explain: 1 mark each for aim, one change only, other things kept the same, prediction and repeating the test."
  }
},
{
  day: 2,
  case: "The Case of the Mixed-Up Leaves",
  topic: "Diversity in the Living World",
  v: "leafu",
  cmd: "Leafu, use Leaf Lens!",
  myth: "All leaves have the same vein pattern",
  hook: [
    "Meher collected leaves on a school nature walk in Bengaluru for her scrapbook, but her little brother mixed up all the labels. Her friend shrugs and says it does not matter, because every leaf is the same inside.",
    "Jugnu lights the portal and a leafy Glitchling rustles out, claiming that all leaves have the same vein pattern. Can Meher sort her leaves, and even guess their roots, just by reading their veins?"
  ],
  predict: {
    q: "Meher looks at a blade of grass through Leaf Lens. What vein pattern will she see?",
    o: ["A net of branching veins", "Veins running side by side along the length", "No veins at all", "Veins only along the edge"],
    a: 1,
    e: [
      "No. A net of veins is seen in leaves like peepal and mango, not in grass.",
      "Correct. Grass has parallel venation: the veins run side by side from base to tip.",
      "No. Almost all leaves have veins to carry water and food.",
      "No. Veins run through the whole leaf blade, not just the edge."
    ]
  },
  clues: [
    { h: "Clue 1: A world full of variety", t: "The huge variety of plants and animals around us is called biodiversity. To study them, we group living things by shared features, such as plants with soft green stems (herbs), woody stems branching near the base (shrubs) and one thick woody trunk (trees)." },
    { h: "Clue 2: Read the veins", t: "Veins are thin lines in a leaf that carry water and food. In reticulate venation the veins form a net on both sides of the midrib, as in peepal, mango and hibiscus. In parallel venation the veins run side by side, as in grass, wheat, maize and banana." },
    { h: "Clue 3: Look underground", t: "A taproot has one thick main root with thinner side roots (lateral roots), as in mustard, bean and hibiscus. Fibrous roots are a bunch of thin roots of similar size growing from the base of the stem, as in wheat, maize, grass and onion." },
    { h: "Clue 4: Leaves give away the roots", t: "In most plants, net-like venation goes with a taproot and parallel venation goes with fibrous roots. So a detective can look at the leaf and predict the root without digging up the plant." }
  ],
  lab: {
    type: "bench",
    title: "Leaf Lens Lab: Veins and Roots",
    aim: "To observe the vein patterns of leaves and the root types of plants and find how they are linked.",
    materials: ["Peepal leaf", "Grass blade", "Mustard seedling", "Wheat seedling", "Hand lens", "Tray of water to wash roots"],
    safety: "Wash your hands after handling soil and plants, and do not pluck leaves or uproot plants without need.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Peepal leaf", temp: null },
    steps: [
      { b: "Hold the peepal leaf to the light", fx: { glow: "#86efac", label: "Peepal: net of veins" }, obs: "Veins branch out from the midrib and join to form a net over the whole leaf. This is reticulate venation." },
      { b: "Switch to a grass blade", fx: { glow: "#bbf7d0", label: "Grass: parallel veins" }, obs: "The veins run side by side from the base to the tip and never form a net. This is parallel venation." },
      { b: "Wash the roots of a mustard seedling", fx: { glow: null, label: "Mustard: taproot" }, obs: "There is one thick main root going straight down with thin side roots branching from it. This is a taproot." },
      { b: "Wash the roots of a wheat seedling", fx: { label: "Wheat: fibrous roots" }, obs: "A bunch of thin roots of about the same size grows from the base of the stem. There is no main root. These are fibrous roots." },
      { b: "Compare the two plants", fx: { label: "Net veins go with taproot" }, obs: "The mustard leaf has net-like veins and a taproot. The wheat leaf has parallel veins and fibrous roots." }
    ],
    result: "Leaves have different vein patterns; in most plants reticulate venation goes with a taproot and parallel venation goes with fibrous roots."
  },
  strike: {
    bust: "Myth busted: leaves show different vein patterns, mainly reticulate (net-like) and parallel, and the pattern often tells us the type of root.",
    connect: "The tulsi in your balcony has net-like veins and a taproot, while the grass on your school field has parallel veins and fibrous roots."
  },
  write: {
    reasons: [
      { q: "Give reason: A plant whose leaves have parallel veins usually has fibrous roots.", model: "In plants, the type of venation and the type of root are linked features. Plants such as wheat, maize and grass have parallel venation and also have a bunch of thin fibrous roots. So parallel veins usually tell us that the roots are fibrous, while net-like veins usually go with a taproot.", keys: ["parallel", "fibrous", "wheat", "linked", "taproot"] },
      { q: "Give reason: Scientists group plants and animals.", model: "There are lakhs of kinds of living things, too many to study one by one. Grouping them by common features makes them easier to study, identify and remember. It also shows how different living things are similar to each other.", keys: ["kinds", "common features", "easier", "study", "identify"] }
    ],
    short: [
      { q: "Differentiate between a taproot and fibrous roots, with one example each.", model: "Taproot: one thick main root with thin side (lateral) roots; example: mustard. Fibrous roots: many thin roots of similar size growing from the base of the stem, with no main root; example: wheat.", keys: ["main root", "lateral", "similar size", "mustard", "wheat"] },
      { q: "State one feature each of herbs, shrubs and trees, with an example of each.", model: "Herbs: short plants with soft, green stems; example: mint. Shrubs: medium-height plants with hard, woody stems that branch near the base; example: rose. Trees: tall plants with one thick, woody trunk that branches higher up; example: mango.", keys: ["soft", "green", "woody", "near the base", "trunk"] }
    ],
    explain: { q: "Draw and label a leaf with reticulate venation and a leaf with parallel venation, and explain the difference in your own words.", model: "Reticulate leaf (peepal): label the petiole, midrib, veins and leaf blade; the veins branch from the midrib and join to form a net. Parallel leaf (grass): label the veins and leaf blade; the veins run side by side from base to tip and do not form a net. Reticulate venation is seen in mustard and mango, and parallel venation in wheat, maize and banana.", keys: ["midrib", "net", "side by side", "petiole", "peepal", "grass"] }
  },
  game: {
    type: "sort",
    title: "Sort It: leaf veins",
    intro: "The Glitchling has shuffled Meher's leaf collection. Drop each leaf into the right vein-pattern bin.",
    bins: ["Reticulate (net)", "Parallel"],
    items: [
      { t: "Peepal leaf", bin: 0 },
      { t: "Grass blade", bin: 1 },
      { t: "Mango leaf", bin: 0 },
      { t: "Wheat leaf", bin: 1 },
      { t: "Hibiscus leaf", bin: 0 },
      { t: "Maize leaf", bin: 1 },
      { t: "Tulsi leaf", bin: 0 },
      { t: "Banana leaf", bin: 1 },
      { t: "Rose leaf", bin: 0 },
      { t: "Sugarcane leaf", bin: 1 }
    ]
  },
  quiz: [
    { q: "The net-like arrangement of veins in a peepal leaf is called", o: ["parallel venation", "reticulate venation", "fibrous venation", "taproot venation"], a: 1, e: "Reticulate means net-like; the veins of peepal form a net." },
    { q: "Which plant has fibrous roots?", o: ["Mustard", "Hibiscus", "Wheat", "Mango"], a: 2, e: "Wheat has a bunch of thin roots of similar size; the others have taproots." },
    { q: "A plant with a hard, woody stem that branches near the base is a", o: ["herb", "creeper", "tree", "shrub"], a: 3, e: "Shrubs such as rose and hibiscus branch close to the ground." },
    { q: "The variety of living things found in a place is called", o: ["biodiversity", "venation", "germination", "excretion"], a: 0, e: "Bio means life; biodiversity is the variety of life." },
    { q: "Which leaf shows parallel venation?", o: ["Banana", "Peepal", "Tulsi", "Rose"], a: 0, e: "Banana leaves have veins running side by side; the others have net-like veins." },
    { q: "Kabir digs up a plant with a thick main root and side roots. Its leaves most likely show", o: ["parallel venation", "no veins", "reticulate venation", "veins only on the edge"], a: 2, e: "A taproot usually goes with reticulate (net-like) venation." },
    { q: "A pea plant has a weak stem and holds on to supports with thin curly tendrils. It is a", o: ["shrub", "tree", "herb that stands upright", "climber"], a: 3, e: "Climbers have weak stems and climb up supports using tendrils or by twining." },
    { q: "Which pair is correctly matched?", o: ["Maize – taproot", "Grass – reticulate venation", "Mustard – taproot", "Banana – reticulate venation"], a: 2, e: "Mustard has a taproot; maize has fibrous roots and grass and banana have parallel venation." }
  ],
  home: {
    kit: ["6 fallen leaves of different plants", "Plain white paper", "Wax crayons with the wrapper peeled off", "Notebook and glue"],
    steps: [
      "Collect six fallen leaves of different plants from a garden or roadside.",
      "Place one leaf with its vein side up under a sheet of paper.",
      "Rub the side of a crayon gently over the paper until the vein pattern appears.",
      "Label each rubbing with the plant name, if you know it, and its venation type.",
      "Sort the rubbings into net-like and parallel groups and predict the root type of each plant."
    ],
    safety: "Pick only fallen leaves, avoid thorny plants and plants with milky sap, never taste any leaf and wash your hands afterwards.",
    record: "Aim: to sort leaves by their vein pattern. What I did: made rubbings of six leaves. What I saw: which leaves had net-like veins and which had parallel veins. What I learnt: write the root type you predict for each plant and why."
  },
  teacher: {
    flow: "Case 0–5: show a peepal leaf and a grass blade and ask what is different. Clue hunt 5–17: draw both venation types and both root types side by side. Lab 17–27: let students predict the root before each root step. Strike 27–32: link tulsi and grass to the rule. Writing desk 32–45: model the taproot and fibrous root difference as a two-column table. Game and quiz 45–55. Notebook 55–60: set the leaf rubbing task.",
    watch: "Students think banana has net-like veins because the leaf is broad. They call any thick root a taproot, even in maize. They forget that the venation and root rule is true for most, not all, plants.",
    marking: "Give reason: 1 mark for 'venation and root type are linked', 1 mark for a correct example such as wheat or maize. Short answers: 1 mark for each correct feature with example. Explain: 1 mark for each correctly labelled diagram and 1 mark for the difference in words."
  }
},
{
  day: 3,
  case: "The Case of the Hidden Starch",
  topic: "Mindful Eating: A Path to a Healthy Body",
  v: "leafu",
  cmd: "Leafu, use Photon Snack!",
  myth: "Only junk food contains fat",
  hook: [
    "At lunch break in a Hyderabad school, Ishaan's classmate proudly says he never eats fat because he has given up chips, yet he eats groundnut chikki and buttered parathas every day. Ishaan is not so sure.",
    "Jugnu lights the portal and a greasy Glitchling slides out, claiming that only junk food contains fat. Which foods really contain starch and fat, and how can a detective test them?"
  ],
  predict: {
    q: "Ishaan rubs a crushed groundnut on a piece of paper, lets it dry and holds it to the light. What will he see?",
    o: ["Nothing at all", "A blue-black spot", "A translucent, oily patch", "The paper turns red"],
    a: 2,
    e: [
      "No. Groundnuts contain a lot of oil, so they leave a mark.",
      "No. Blue-black is the colour iodine gives with starch, not the paper test for fat.",
      "Correct. Fat soaks into the paper and makes a patch that light can pass through.",
      "No. Paper does not change colour in this test."
    ]
  },
  clues: [
    { h: "Clue 1: Food has nutrients", t: "The useful substances in food are called nutrients: carbohydrates, proteins, fats, vitamins and minerals. We also need dietary fibre (roughage) and water, even though they do not give us nutrients." },
    { h: "Clue 2: Energy givers", t: "Carbohydrates (starch and sugars) and fats give us energy. Rice, wheat, potato and millets such as ragi and bajra are rich in starch, while ghee, butter, oil, groundnuts and milk contain fats." },
    { h: "Clue 3: Builders and protectors", t: "Proteins from dal, eggs, milk, paneer and soybean help the body grow and repair itself. Vitamins and minerals from fruits, vegetables and milk protect us; a lack of them causes deficiency diseases such as scurvy (vitamin C), night blindness (vitamin A), rickets (vitamin D) and anaemia (iron)." },
    { h: "Clue 4: Detective food tests", t: "Iodine solution turns blue-black where starch is present. Food that leaves a translucent patch on paper after drying contains fat. A balanced diet has all nutrients in the right amounts, and mindful eating means eating slowly, in the right quantity and with less junk food." }
  ],
  lab: {
    type: "bench",
    title: "Photon Snack Lab: Testing for Starch and Fat",
    aim: "To test foods for starch using iodine solution and for fat using the paper patch test.",
    materials: ["Raw potato slice", "Boiled egg white", "Crushed groundnuts", "Apple slice", "Dilute iodine solution", "Dropper", "White paper", "Petri dish"],
    safety: "Iodine stains skin and clothes and is harmful if swallowed; never taste foods used in a test.",
    vessel: "dish",
    start: { color: null, level: 0, solid: "#efe3bf", label: "Raw potato slice", temp: null },
    steps: [
      { b: "Add 2 drops of dilute iodine", fx: { solid: "#1e1b4b", label: "Blue-black: starch" }, obs: "The brown iodine turns blue-black on the potato slice. Starch is present." },
      { b: "Test boiled egg white with iodine", fx: { solid: "#c58b3c", label: "Stays brown: no starch" }, obs: "The iodine stays yellowish-brown on the egg white. It has little or no starch; egg white is rich in protein." },
      { b: "Rub groundnuts on paper and let it dry", fx: { solid: "#e9d6a6", label: "Groundnut rubbed on paper" }, obs: "An oily mark is left on the paper. Wait ten minutes so that any water can dry off." },
      { b: "Hold the paper up to the light", fx: { glow: "#fde68a", label: "Translucent patch: fat" }, obs: "Light shines through the patch: it is translucent. Groundnuts contain fat." },
      { b: "Repeat the paper test with apple", fx: { glow: null, label: "Apple: no oily patch" }, obs: "The wet mark from the apple dries up completely and no translucent patch remains. Apple has very little fat." }
    ],
    result: "Iodine turns blue-black with starch and a translucent patch on paper shows fat; fat is present in many healthy foods such as groundnuts, ghee and milk, not only in junk food."
  },
  strike: {
    bust: "Myth busted: fat is present in many healthy foods such as groundnuts, milk, ghee, paneer and seeds; the body needs some fat, but junk food has too much fat, salt and sugar.",
    connect: "Your glass of milk and the tadka in your dal both contain fat that gives you energy for the day."
  },
  write: {
    reasons: [
      { q: "Give reason: Paper turns translucent when an oily food is rubbed on it.", model: "Oily food contains fat. The fat soaks into the paper and fills the tiny air gaps between its fibres. Unlike water, fat does not dry up, so light passes through that spot and the patch looks translucent.", keys: ["fat", "soaks", "does not dry", "light passes", "translucent"] },
      { q: "Give reason: We should not eat junk food regularly.", model: "Junk food has too much fat, salt and sugar but very little protein, vitamins, minerals and fibre. Eating it often can lead to obesity and other health problems. It also fills the stomach and leaves less room for nutritious food.", keys: ["fat", "salt", "sugar", "fibre", "obesity"] }
    ],
    short: [
      { q: "Name the deficiency disease caused by a lack of (a) vitamin C (b) vitamin D (c) iron (d) iodine.", model: "(a) Scurvy: bleeding gums and slow healing of wounds. (b) Rickets: soft and bent bones. (c) Anaemia: tiredness and pale skin. (d) Goitre: swelling in the neck.", keys: ["scurvy", "rickets", "anaemia", "goitre"] },
      { q: "What is a balanced diet? Why do we need roughage in it?", model: "A balanced diet contains all nutrients (carbohydrates, proteins, fats, vitamins and minerals) along with roughage and water in the right amounts. Roughage does not give nutrients but helps the body get rid of undigested food easily and prevents constipation.", keys: ["all nutrients", "right amounts", "water", "roughage", "constipation"] }
    ],
    explain: { q: "Write the observation report for the starch test on a potato slice.", model: "Aim: to test a potato slice for starch. What I did: placed a thin slice of raw potato on a plate and added two drops of dilute iodine solution. What I saw: the brown iodine turned blue-black on the slice. What I learnt: potato contains starch, because a blue-black colour with iodine shows that starch is present.", keys: ["aim", "iodine", "blue-black", "starch", "potato"] }
  },
  game: {
    type: "match",
    title: "Match the Clue: food and nutrient",
    intro: "The Glitchling has torn the labels off the food jars in the Bureau canteen. Match each food to the nutrient it is rich in.",
    pairs: [
      ["Ragi (finger millet)", "Starch for energy"],
      ["Ghee", "Fat for energy"],
      ["Dal (pulses)", "Protein for growth and repair"],
      ["Amla", "Vitamin C, prevents scurvy"],
      ["Iodised salt", "Iodine, prevents goitre"],
      ["Wheat bran", "Roughage, helps remove undigested food"]
    ]
  },
  quiz: [
    { q: "Which colour shows that starch is present when iodine is added to a food?", o: ["Red", "Blue-black", "Yellow", "Green"], a: 1, e: "Iodine changes from brown to blue-black in the presence of starch." },
    { q: "Which nutrient is mainly provided by dal and paneer?", o: ["Protein", "Starch", "Fat", "Roughage"], a: 0, e: "Pulses and paneer are rich in proteins, the body-building nutrients." },
    { q: "A lack of vitamin A causes", o: ["scurvy", "rickets", "night blindness", "goitre"], a: 2, e: "Vitamin A is needed for good eyesight, especially in dim light." },
    { q: "Which of these foods is rich in fat?", o: ["Cucumber", "Rice", "Apple", "Butter"], a: 3, e: "Butter is mostly fat; the other foods have very little fat." },
    { q: "Which of these does not give nutrients but is still needed in our diet?", o: ["Protein", "Vitamin", "Roughage", "Carbohydrate"], a: 2, e: "Roughage gives no nutrients but helps the body remove undigested food." },
    { q: "A food sample turns blue-black with iodine and leaves no oily patch on paper. It contains", o: ["starch but very little fat", "fat but no starch", "both starch and a lot of fat", "neither starch nor fat"], a: 0, e: "Blue-black shows starch; no translucent patch shows very little fat." },
    { q: "Riya's gums bleed often and her cuts heal slowly. Which foods should she eat more of?", o: ["White bread and biscuits", "Amla, lemons and oranges", "Fried chips", "Sweets and candy"], a: 1, e: "These are signs of scurvy, which is prevented by vitamin C from citrus fruits and amla." },
    { q: "Why does an athlete in training need more carbohydrates and fats than a person who sits at a desk all day?", o: ["The athlete needs only vitamins", "The athlete needs more roughage", "The athlete uses more energy", "Fats directly build muscles"], a: 2, e: "Carbohydrates and fats are energy-giving foods, and an athlete uses much more energy." }
  ],
  home: {
    kit: ["5 foods: a groundnut, a small piece of paneer or cheese, an apple slice, a little boiled rice and a biscuit", "Plain white paper or a brown paper bag", "A raw potato slice", "Tincture iodine from the first-aid box, handled by an adult", "A cotton bud and a spoon"],
    steps: [
      "Draw five circles on the paper and write one food name in each.",
      "Rub each food gently inside its circle and leave the paper to dry for ten minutes.",
      "Hold the paper up to a window and look for translucent patches.",
      "With an adult, mix a few drops of tincture iodine in a spoon of water and put one drop on the potato slice using a cotton bud.",
      "Compare and record which foods showed fat and whether the potato turned blue-black."
    ],
    safety: "Do the iodine step only with an adult; iodine stains, must never be tasted or put near the eyes, and the tested potato must be thrown away.",
    record: "Aim: to find which foods contain fat and whether potato contains starch. What I did: paper patch test on five foods and iodine test on a potato. What I saw: make a table with food, patch seen (yes or no) and colour with iodine. What I learnt: which healthy foods contain fat."
  },
  teacher: {
    flow: "Case 0–5: ask who in the class eats no fat at all and collect answers. Clue hunt 5–17: build a nutrient table with columns nutrient, function, sources. Lab 17–27: ask for a prediction before each step. Strike 27–32: list healthy foods with fat on the board. Writing desk 32–45: practise the deficiency disease table. Game and quiz 45–55. Notebook 55–60: explain the home test and the adult rule for iodine.",
    watch: "Students say fat is always bad; teach that the body needs some fat. They read a wet water mark as a fat patch; stress letting the paper dry. They count roughage and water as nutrients.",
    marking: "Give reason: 1 mark for 'fat soaks into paper and fills the gaps', 1 mark for 'fat does not dry, so light passes and the patch looks translucent'. Short answers: half a mark for each correct disease or point. Explain: 1 mark each for aim, method, observation and conclusion."
  }
},
{
  day: 4,
  case: "The Case of the Stuck Spoon",
  topic: "Exploring Magnets",
  v: "prismi",
  cmd: "Prismi, use Prism Scan!",
  myth: "Magnets attract every metal",
  hook: [
    "In Kabir's colony in Nagpur, the kabadiwala uses a big magnet to pull iron pieces out of a pile of scrap. Kabir tries his own fridge magnet at home: a steel spoon gets stuck to it, but his mother's aluminium kadhai does not, and his friend says the magnet must be broken.",
    "Jugnu lights the portal and a clanking Glitchling rolls out, insisting that magnets attract every metal. Which materials does a magnet really attract, and where is its pull strongest?"
  ],
  predict: {
    q: "Kabir brings a strong magnet near an aluminium tiffin box. What will happen?",
    o: ["It will stick strongly because it is a metal", "It will be pushed away", "The tiffin box will become a magnet", "Nothing, because aluminium is non-magnetic"],
    a: 3,
    e: [
      "No. Being a metal is not enough; only some metals are attracted.",
      "No. Only another magnet can push a magnet away.",
      "No. A non-magnetic material does not become a magnet.",
      "Correct. Aluminium is a metal, but it is non-magnetic."
    ]
  },
  clues: [
    { h: "Clue 1: Magnetic or not", t: "Materials that a magnet attracts are called magnetic materials, such as iron, nickel and cobalt. Many metals, like aluminium, copper, brass, gold and silver, are non-magnetic, and so are wood, plastic and glass." },
    { h: "Clue 2: The strong ends", t: "A magnet's pull is strongest at its two ends, called poles: the north pole and the south pole. Every magnet has both poles, and even if it is broken, each piece has a north and a south pole." },
    { h: "Clue 3: The north–south rule", t: "A freely hanging bar magnet always comes to rest in the north–south direction. A compass uses this rule: its small magnetised needle points north–south and helps travellers and sailors find direction." },
    { h: "Clue 4: Push and pull", t: "Like poles (north–north or south–south) repel each other, and unlike poles (north–south) attract. Repulsion is the sure test for a magnet, because only a magnet can push another magnet away. Heating, hammering or dropping a magnet again and again weakens it." }
  ],
  lab: {
    type: "bench",
    title: "Prism Scan Lab: Magnet Detective",
    aim: "To find which materials a magnet attracts, where its pull is strongest and how a freely hanging magnet rests.",
    materials: ["Bar magnet", "Iron nail", "Aluminium foil", "Copper wire", "Iron filings on paper", "Thread and stand", "Magnetic compass"],
    safety: "Keep magnets away from phones, cards and computers, and do not rub your eyes after handling iron filings.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Bar magnet", temp: null },
    steps: [
      { b: "Bring the magnet near an iron nail", fx: { glow: "#f87171", label: "Iron nail: attracted" }, obs: "The nail jumps towards the magnet and sticks to it. Iron is a magnetic material." },
      { b: "Try aluminium foil and copper wire", fx: { glow: null, label: "Aluminium, copper: no pull" }, obs: "Nothing moves. Aluminium and copper are metals, but they are non-magnetic." },
      { b: "Roll the magnet in iron filings", fx: { glow: "#94a3b8", label: "Filings crowd at the ends" }, obs: "Most filings cling to the two ends and very few stick near the middle. The pull is strongest at the poles." },
      { b: "Hang the magnet freely by a thread", fx: { glow: null, label: "Rests north–south" }, obs: "The magnet swings and then settles in the north–south direction. The end pointing north is its north pole." },
      { b: "Bring a compass near the north pole", fx: { glow: "#60a5fa", label: "Unlike poles attract" }, obs: "The south end of the compass needle swings towards the magnet's north pole. Unlike poles attract, like poles repel." }
    ],
    result: "Magnets attract only magnetic materials such as iron, nickel and cobalt; their pull is strongest at the poles, and a freely hanging magnet rests in the north–south direction."
  },
  strike: {
    bust: "Myth busted: magnets attract only magnetic materials such as iron, nickel and cobalt; metals such as aluminium, copper and brass are not attracted.",
    connect: "A fridge magnet sticks to the iron-based steel door of a refrigerator but slides right off an aluminium kadhai."
  },
  write: {
    reasons: [
      { q: "Give reason: A freely hanging bar magnet always comes to rest in the north–south direction.", model: "The Earth itself behaves like a giant magnet. The poles of a freely hanging bar magnet are pulled by the Earth's magnetism, which turns the magnet until it lines up north and south. Its north-seeking end always points towards the north.", keys: ["earth", "giant magnet", "north", "south", "north-seeking"] },
      { q: "Give reason: Repulsion is the surest test to find out whether an object is a magnet.", model: "A magnet attracts a plain iron bar at either end, so attraction alone cannot tell a magnet from plain iron. Only two magnets can repel each other, when their like poles face each other. So if an object repels a magnet, it must itself be a magnet.", keys: ["iron", "attracts", "like poles", "repel", "two magnets"] }
    ],
    short: [
      { q: "Write two rules about the poles of a magnet.", model: "1. Like poles repel each other (north–north or south–south). 2. Unlike poles attract each other (north–south). Also, poles always exist in pairs: a magnet broken into two still has a north and a south pole in each piece.", keys: ["like poles", "repel", "unlike poles", "attract", "pairs"] },
      { q: "List two ways in which a magnet can lose its magnetism, and one way to store bar magnets safely.", model: "A magnet loses its magnetism if it is heated, hammered or dropped from a height again and again. Bar magnets should be stored in pairs with unlike poles on the same side, a piece of wood between them, and soft iron pieces (keepers) across their ends.", keys: ["heated", "hammered", "dropped", "pairs", "keepers"] }
    ],
    explain: { q: "Explain in your own words how you would make a simple compass at home using a sewing needle.", model: "Stroke a steel needle about 30 times from one end to the other with one pole of a bar magnet, always in the same direction, lifting the magnet away at the end of each stroke. The needle becomes a magnet. Fix it on a small piece of cork and float it in a bowl of water. It turns and settles in the north–south direction, so it works as a compass.", keys: ["same direction", "needle", "cork", "water", "north", "compass"] }
  },
  game: {
    type: "mythfact",
    title: "Myth or Fact",
    intro: "The Glitchling has scrambled true and false magnet facts on the Bureau notice board. Decide which are facts and which are myths.",
    items: [
      { t: "A magnet attracts an aluminium can.", fact: false, why: "Aluminium is a non-magnetic metal." },
      { t: "Nickel is a magnetic material.", fact: true, why: "Iron, nickel and cobalt are magnetic materials." },
      { t: "If you break a bar magnet into two, each piece has a north and a south pole.", fact: true, why: "Magnetic poles always exist in pairs." },
      { t: "The pull of a bar magnet is strongest at its middle.", fact: false, why: "The pull is strongest at the two poles, near the ends." },
      { t: "Two north poles repel each other.", fact: true, why: "Like poles repel." },
      { t: "Heating or hammering a magnet makes it stronger.", fact: false, why: "Heating and hammering make a magnet lose its magnetism." },
      { t: "A compass needle is a tiny magnet.", fact: true, why: "That is why it settles in the north–south direction." },
      { t: "A very strong magnet can pick up a plastic ruler.", fact: false, why: "Plastic is non-magnetic, so magnets do not attract it." }
    ]
  },
  quiz: [
    { q: "Which of these is attracted by a magnet?", o: ["Copper wire", "Iron nail", "Gold ring", "Aluminium foil"], a: 1, e: "Iron is a magnetic material; copper, gold and aluminium are not." },
    { q: "The two ends of a magnet where its pull is strongest are called", o: ["poles", "sides", "centres", "edges"], a: 0, e: "A magnet has a north pole and a south pole at its ends." },
    { q: "The unlike poles of two magnets", o: ["repel", "have no effect on each other", "attract", "lose their magnetism"], a: 2, e: "A north pole and a south pole attract each other." },
    { q: "A magnetic compass is used to find", o: ["temperature", "weight", "speed", "direction"], a: 3, e: "Its needle points north–south, which gives us directions." },
    { q: "Which material is non-magnetic?", o: ["Cobalt", "Nickel", "Iron", "Brass"], a: 3, e: "Brass is a non-magnetic metal made of copper and zinc." },
    { q: "Meher has two bars that look the same: one is a magnet and the other is plain iron. Which test will tell her which bar is the magnet?", o: ["Hang each bar freely: the one that rests north–south is the magnet", "Weigh both: the magnet is heavier", "Rub both on paper", "Dip both in water"], a: 0, e: "Only a magnet comes to rest in the north–south direction when hung freely." },
    { q: "A bar magnet breaks into three pieces. How many north poles are there now?", o: ["One", "Two", "Three", "None"], a: 2, e: "Each piece becomes a complete magnet with its own north and south pole." },
    { q: "A scrap dealer moves a large magnet over a mixed pile of scrap. What will it pick up?", o: ["Plastic bottles", "Copper wires", "Iron rods and nails", "Aluminium cans"], a: 2, e: "Only magnetic materials like iron are attracted." }
  ],
  home: {
    kit: ["A fridge magnet or bar magnet", "10 household objects such as a steel spoon, a safety pin, aluminium foil, a key, an eraser, a paper clip, a pencil, a plastic button, a hairpin and a wooden spoon", "A sewing needle", "A small piece of cork or a plastic bottle cap", "A bowl of water"],
    steps: [
      "Predict for each object whether the magnet will attract it, and write yes or no.",
      "Test each object with the magnet and write the result next to your prediction.",
      "With an adult, stroke the needle about 30 times with one end of the magnet, always in the same direction.",
      "Tape the needle on the cork and float it gently in the bowl of water.",
      "Watch where the needle settles and compare it with the direction where the Sun rises (east)."
    ],
    safety: "Handle the needle with an adult, and keep magnets away from phones, cards and small children who might swallow them.",
    record: "Aim: to find which household objects are magnetic and to make a floating compass. What I did: tested ten objects and floated a magnetised needle. What I saw: a table of object, prediction and result, and the direction the needle pointed. What I learnt: which of my predictions were wrong and why."
  },
  teacher: {
    flow: "Case 0–5: show a steel spoon and an aluminium spoon and take predictions. Clue hunt 5–17: draw a bar magnet with filings at the poles and the pole rules. Lab 17–27: ask students to predict each material before testing. Strike 27–32: list magnetic and non-magnetic metals. Writing desk 32–45: model the repulsion give-reason answer. Game and quiz 45–55. Notebook 55–60: set the household magnet test and needle compass.",
    watch: "Students think all metals, or all shiny things, are magnetic. They believe the pull is strongest in the middle. They think attraction proves an object is a magnet, forgetting that iron is also attracted.",
    marking: "Give reason: 1 mark for 'Earth behaves like a magnet', 1 mark for 'the magnet lines up north and south'. Short answers: 1 mark for each correct rule or method. Explain: 1 mark each for stroking in one direction, needle becomes a magnet, floating on cork, north–south direction."
  }
},
{
  day: 5,
  review: true,
  case: "Case Review 1: The Four Glitchlings",
  topic: "Days 1 to 4 mixed",
  v: "jugnu",
  cmd: "Jugnu, use Light Trail!",
  myth: "All four Glitchlings return together",
  hook: [
    "Chief Anvesha calls the team to the Bureau: the four Glitchlings busted this week have escaped from the Myth Vault together. Kabir, Meher and Ishaan must use everything they learnt about the detective method, leaves, food tests and magnets.",
    "Jugnu lights a glowing trail through the portal, and each Glitchling shouts its old myth again. Can the detectives bust all four in one battle?"
  ],
  recap: [
    { h: "Day 1: Curious Detective", t: "Science is a way of finding out that happens everywhere: observe, question, predict, test fairly with one change, repeat and conclude." },
    { h: "Day 2: Mixed-Up Leaves", t: "Leaves show reticulate (net) or parallel venation; net-like veins usually go with a taproot and parallel veins with fibrous roots." },
    { h: "Day 3: Hidden Starch", t: "Iodine turns blue-black with starch and oily foods leave a translucent patch; fat is in healthy foods too, and a balanced diet has every nutrient in the right amount." },
    { h: "Day 4: Stuck Spoon", t: "Magnets attract only magnetic materials such as iron, nickel and cobalt; like poles repel, unlike poles attract and a freely hanging magnet rests north–south." }
  ],
  game: { type: "battle", title: "Vedyon Battle: The Four Glitchlings", intro: "All four Glitchlings attack the Bureau at once. Answer fast and correctly to power up your Vedyon partners and send them back to the Myth Vault." },
  write: {
    reasons: [
      { q: "Give reason: A compass should not be kept near a magnet when we use it to find direction.", model: "A compass needle is itself a small magnet. A nearby magnet attracts or repels the needle, so it no longer points north–south. The direction we read would then be wrong.", keys: ["small magnet", "attracts", "repels", "north", "wrong"] },
      { q: "Give reason: Rice and potato are called energy-giving foods.", model: "Rice and potato are rich in carbohydrates, mainly starch. The body breaks down starch to release energy for work and play. So they are called energy-giving foods.", keys: ["carbohydrates", "starch", "energy", "breaks down", "work"] }
    ],
    short: [
      { q: "Ishaan says, 'Tomato plants grow faster when music is played to them.' Write a prediction and a fair test to check his idea.", model: "Prediction: plants that hear music will grow taller in two weeks than plants that do not. Fair test: take two similar tomato seedlings in the same soil, light and water; play music near only one, measure both heights every day, and repeat with more plants.", keys: ["prediction", "same", "only one", "measure", "repeat"] },
      { q: "Write the root type and venation of (a) wheat (b) mustard.", model: "(a) Wheat: fibrous roots and parallel venation. (b) Mustard: taproot and reticulate venation.", keys: ["fibrous", "parallel", "taproot", "reticulate"] }
    ],
    explain: { q: "Explain in your own words how a science detective can find out (a) whether a mystery white powder contains starch and (b) whether a grey metal bar is a magnet.", model: "(a) Put a little powder on a dish and add a few drops of dilute iodine solution. If it turns blue-black, starch is present; if it stays brown, there is no starch. (b) Bring one end of the bar near the north pole of a known magnet, then try the other end. If either end repels the magnet, the bar is a magnet, because only a magnet can repel a magnet. Repeat each test to be sure.", keys: ["iodine", "blue-black", "starch", "repel", "magnet", "repeat"] }
  },
  quiz: [
    { q: "Which step comes right after asking a question in a science investigation?", o: ["Concluding", "Predicting", "Sharing", "Publishing"], a: 1, e: "After asking a question, the detective makes a prediction that can be tested." },
    { q: "Changing only one thing and keeping everything else the same is called", o: ["a fair test", "a guess", "a conclusion", "an observation"], a: 0, e: "A fair test lets us know which change caused the result." },
    { q: "Which plant has a taproot?", o: ["Maize", "Grass", "Onion", "Mustard"], a: 3, e: "Mustard has one main root with side roots; the others have fibrous roots." },
    { q: "The leaf of a sugarcane plant shows", o: ["reticulate venation", "parallel venation", "no venation", "circular venation"], a: 1, e: "Like grass and maize, sugarcane has veins running side by side." },
    { q: "Which test shows the presence of fat in a food?", o: ["Iodine test", "Taste test", "Translucent patch on paper", "Smell test"], a: 2, e: "Fat leaves a translucent patch on paper that does not dry up." },
    { q: "A lack of vitamin D in children causes", o: ["rickets", "scurvy", "anaemia", "goitre"], a: 0, e: "Vitamin D is needed for strong bones; its lack causes rickets." },
    { q: "Which nutrient helps the body grow and repair itself?", o: ["Fat", "Roughage", "Water", "Protein"], a: 3, e: "Proteins are called body-building foods." },
    { q: "A magnetised needle floating on a cork in water settles pointing", o: ["east–west", "towards the nearest wall", "north–south", "in any direction"], a: 2, e: "A freely moving magnet always rests in the north–south direction." },
    { q: "Which pair will repel each other?", o: ["North pole and south pole", "North pole and north pole", "South pole and north pole", "North pole and an iron nail"], a: 1, e: "Like poles repel; an iron nail is always attracted." },
    { q: "Kabir's magnet picks up paper clips but not an aluminium spoon. What should he conclude?", o: ["His magnet is too weak", "Aluminium is non-magnetic", "Paper clips are made of aluminium", "Magnets attract all metals"], a: 1, e: "Aluminium is a metal but it is not attracted by magnets." }
  ],
  teacher: {
    flow: "Case 0–5: read the hook and let students name the four myths. Recap cards 5–15: each student explains one card in their own words. Vedyon Battle 15–30. Writing desk 30–45: students write, then swap and mark using the keys. Review test 45–55: ten questions, timed. Notebook 55–60: check the four home experiment reports and award the first Vedyon evolution badge.",
    watch: "Students mix up the iodine test (starch) and the paper test (fat). They still think every metal is magnetic. In fair-test plans they forget to keep the other conditions the same.",
    marking: "Give reason: 1 mark for each correct scientific point. Short answers: 1 mark for the prediction and 1 for a fair test with one change; half a mark for each correct root or venation. Explain: 2 marks for the starch test with result, 2 marks for the repulsion test with reason."
  }
},
{
  day: 6,
  case: "The Case of the Stretchy Footsteps",
  topic: "Measurement of Length and Motion",
  v: "prismi",
  cmd: "Prismi, use Inertia Dash!",
  myth: "A hand span is good enough for exact measuring",
  hook: [
    "Kabir's housing society in Thane is holding a rangoli contest, and each team must mark a square of 10 footsteps on each side. Tall Kabir and little Meher both measure with their own feet, and their squares come out of very different sizes, so the teams start arguing.",
    "Jugnu lights the portal and a wobbly Glitchling stretches out, claiming that a hand span is good enough for exact measuring. How can the detectives measure so that everyone gets the same answer?"
  ],
  predict: {
    q: "Kabir and Meher measure the same table using their own hand spans. What will happen?",
    o: ["They will get exactly the same number", "They may get different numbers", "The table will change its length", "Hand spans always give answers in metres"],
    a: 1,
    e: [
      "No. Their hands are of different sizes, so the counts can differ.",
      "Correct. A hand span changes from person to person, so the numbers may not match.",
      "No. The table stays the same; only the measuring unit differs.",
      "No. A hand span is a body unit, not a standard unit like the metre."
    ]
  },
  clues: [
    { h: "Clue 1: Body units vary", t: "Long ago people measured with hand spans, cubits (elbow to fingertip), foot spans and angul (finger width). These change from person to person, so the same object can get different measurements." },
    { h: "Clue 2: Standard units", t: "A standard unit is the same everywhere in the world. The SI unit of length is the metre (m); 1 km = 1000 m, 1 m = 100 cm and 1 cm = 10 mm." },
    { h: "Clue 3: Measure like a detective", t: "Place the scale along the object, start from the zero mark (or from a full mark if the end is broken, and subtract it), and keep your eye exactly above the reading. For a curved line, lay a thread along it, mark the end, straighten the thread and measure it on the scale." },
    { h: "Clue 4: Types of motion", t: "An object is in motion when its position changes with time. Linear motion is along a straight line (a train on a straight track), circular motion is along a circle (the tip of a fan blade), and periodic motion repeats itself after a fixed time (a swing or a pendulum)." }
  ],
  lab: {
    type: "bench",
    title: "Inertia Dash Lab: Measure and Move",
    aim: "To compare body units with standard units, practise correct scale reading and identify types of motion.",
    materials: ["School desk", "Metre scale", "30 cm scale with a broken end", "Pencil", "Toy car", "Merry-go-round model", "Swing model"],
    safety: "Hold the metre scale carefully and do not swing it near other students.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "School desk", temp: null },
    steps: [
      { b: "Measure the desk with hand spans", fx: { label: "Kabir: 6 spans, Meher: 8 spans" }, obs: "Two detectives get different answers for the same desk, because their hand spans are of different sizes." },
      { b: "Measure the desk with a metre scale", fx: { glow: "#34d399", label: "Desk: 120 cm = 1.2 m" }, obs: "Everyone who uses the metre scale gets 120 cm. A standard unit gives the same answer for all." },
      { b: "Read the pencil with your eye at a slant", fx: { glow: "#f87171", label: "Wrong: eye at a slant" }, obs: "Looking from the side makes the pencil tip seem to line up with a different mark, giving a wrong reading. The eye must be exactly above the mark." },
      { b: "Use the broken scale from the 1 cm mark", fx: { glow: "#34d399", label: "12.5 cm − 1.0 cm = 11.5 cm" }, obs: "The pencil starts at 1.0 cm and ends at 12.5 cm. Subtracting the starting mark gives its true length: 11.5 cm." },
      { b: "Watch the three toys move", fx: { glow: null, label: "Linear, circular, periodic" }, obs: "The toy car moves along a straight line (linear), the merry-go-round seat moves in a circle (circular), and the swing repeats its to-and-fro motion (periodic)." }
    ],
    result: "Exact measuring needs a standard unit such as the metre, the scale placed correctly and the eye directly above the mark; moving objects can show linear, circular or periodic motion."
  },
  strike: {
    bust: "Myth busted: hand spans differ from person to person, so exact measuring needs standard units like the metre and the correct method of using a scale.",
    connect: "Because a tailor's tape is marked in centimetres, your uniform fits no matter which tailor stitches it."
  },
  write: {
    reasons: [
      { q: "Give reason: We need standard units of measurement instead of hand spans.", model: "The length of a hand span is different for different people. So the same object can get different measurements, which causes confusion in buying, selling and building. Standard units like the metre are the same everywhere, so everyone gets the same result.", keys: ["different people", "different measurements", "same everywhere", "metre", "standard"] },
      { q: "Give reason: The eye should be kept exactly above the mark while reading a scale.", model: "If we look at the scale from a slant, the end of the object seems to line up with a wrong mark. This gives a wrong reading. Looking straight from above the mark gives the correct reading.", keys: ["slant", "wrong mark", "wrong reading", "straight", "above"] }
    ],
    short: [
      { q: "Convert: (a) 3.5 m into cm (b) 250 mm into cm (c) 4 km into m.", model: "(a) 3.5 m = 3.5 × 100 = 350 cm. (b) 250 mm = 250 ÷ 10 = 25 cm. (c) 4 km = 4 × 1000 = 4000 m.", keys: ["350 cm", "25 cm", "4000 m", "100", "1000"] },
      { q: "Give one example each of linear, circular and periodic motion.", model: "Linear motion: a car moving on a straight road. Circular motion: the tip of a moving ceiling fan blade. Periodic motion: a swing moving to and fro.", keys: ["linear", "straight", "circular", "fan", "periodic", "swing"] }
    ],
    explain: { q: "Explain in your own words how you would measure the length of a curved road on a map.", model: "Place a thread carefully along the curved road, starting exactly at one end. Mark the thread where the road ends, without stretching it. Straighten the thread along a scale, starting from the zero mark, and read the length up to the mark. That reading is the length of the curved road on the map.", keys: ["thread", "along", "mark", "straighten", "scale", "zero"] }
  },
  game: {
    type: "rapidfire",
    title: "Rapid Fire: units",
    intro: "The Glitchling has scrambled the Bureau's measuring tapes. Beat the clock and answer each units question before it wriggles away.",
    seconds: 12,
    qs: [
      { q: "1 m = ? cm", o: ["10", "100", "1000", "0.1"], a: 1 },
      { q: "1 km = ? m", o: ["100", "10", "1000", "10000"], a: 2 },
      { q: "1 cm = ? mm", o: ["10", "100", "1", "1000"], a: 0 },
      { q: "SI unit of length?", o: ["Centimetre", "Kilometre", "Foot", "Metre"], a: 3 },
      { q: "2.5 m = ?", o: ["25 cm", "250 cm", "2500 cm", "0.25 cm"], a: 1 },
      { q: "A swing shows which motion?", o: ["Linear", "Circular only", "Periodic", "No motion"], a: 2 },
      { q: "60 mm = ?", o: ["6 cm", "600 cm", "0.6 cm", "60 cm"], a: 0 },
      { q: "Best unit for Mumbai to Pune?", o: ["mm", "cm", "m", "km"], a: 3 }
    ]
  },
  quiz: [
    { q: "The length from the elbow to the tip of the middle finger is called a", o: ["hand span", "cubit", "foot span", "angul"], a: 1, e: "A cubit is an old body unit measured from the elbow to the fingertip." },
    { q: "Which is the SI unit of length?", o: ["Kilogram", "Second", "Metre", "Litre"], a: 2, e: "The metre is the SI unit of length; kilogram, second and litre measure other things." },
    { q: "How many millimetres are there in 5 cm?", o: ["50", "500", "5", "0.5"], a: 0, e: "1 cm = 10 mm, so 5 cm = 5 × 10 = 50 mm." },
    { q: "The motion of a ball rolling along a straight path is", o: ["circular motion", "periodic motion", "random motion", "linear motion"], a: 3, e: "Motion along a straight line is called linear motion." },
    { q: "Which is the best way to measure the length of a curved line?", o: ["A thread and a scale", "A thermometer", "A weighing balance", "A stopwatch"], a: 0, e: "A thread follows the curve and can then be straightened and measured on a scale." },
    { q: "The zero mark of a scale is broken. A pencil starts at the 2.0 cm mark and ends at the 13.5 cm mark. Its length is", o: ["13.5 cm", "15.5 cm", "11.5 cm", "2.0 cm"], a: 2, e: "Length = 13.5 cm − 2.0 cm = 11.5 cm." },
    { q: "The tip of the hour hand moving around a clock face shows", o: ["linear motion", "circular motion", "no motion", "straight-line motion"], a: 1, e: "The tip moves along a circular path around the centre of the clock." },
    { q: "A school ground is 0.8 km long. What is its length in metres?", o: ["8 m", "80 m", "8000 m", "800 m"], a: 3, e: "1 km = 1000 m, so 0.8 km = 0.8 × 1000 = 800 m." }
  ],
  home: {
    kit: ["A thread or string", "A 30 cm scale or measuring tape", "A sketch pen", "A curvy line drawn on paper or the rim of a steel plate", "Notebook"],
    steps: [
      "Draw a curvy line about as long as your notebook page, or use the rim of a steel plate.",
      "Lay the thread carefully along the curve, holding the start in place with your thumb.",
      "Mark the thread with a sketch pen where the curve ends.",
      "Straighten the thread along the scale from the zero mark and read the length.",
      "Repeat two more times and check whether your three readings agree."
    ],
    safety: "If you need to cut the thread, use child-safe scissors or ask an adult.",
    record: "Aim: to measure the length of a curved line. What I did: used a thread and a scale. What I saw: my three readings in a table, in cm and mm. What I learnt: why my readings were close but not exactly the same, and how I could measure more carefully."
  },
  teacher: {
    flow: "Case 0–5: let two students of different heights measure the same desk in hand spans. Clue hunt 5–17: write the unit ladder km, m, cm, mm with the conversion factors. Lab 17–27: stop at the slanted-eye step and let students try it on real scales. Strike 27–32: ask where standard units are used at home. Writing desk 32–45: practise the conversion sums together. Game and quiz 45–55. Notebook 55–60: explain the thread method.",
    watch: "Students multiply when they should divide in conversions, for example writing 250 mm as 2500 cm. They start measuring from the edge of the scale instead of the zero mark. They think a swing shows circular motion only and miss that it is periodic.",
    marking: "Give reason: 1 mark for 'hand spans differ from person to person', 1 mark for 'standard units are the same everywhere, giving the same result'. Short answers: 1 mark for each correct conversion with working (deduct for missing units), and 1 mark for each correct example. Explain: 1 mark each for thread along the curve, marking, straightening, reading from zero."
  }
},
{
  day: 7,
  case: "The Case of the See-Through Window",
  topic: "Materials Around Us",
  v: "ionu",
  cmd: "Ionu, use Indicator Eye!",
  myth: "Heavy things always sink",
  hook: [
    "Ishaan's family has just moved into a flat in Chennai. His little sister asks why the bathroom window has cloudy frosted glass instead of clear glass, and during her bath her big wooden toy boat floats while a tiny hairpin sinks straight to the bottom.",
    "Jugnu lights the portal and a heavy-footed Glitchling stomps out, declaring that heavy things always sink. What decides whether light passes through a material, and whether an object floats?"
  ],
  predict: {
    q: "Ionu drops a large wooden block and a tiny iron nail into a bucket of water. What happens?",
    o: ["Both sink because they are solid", "The heavy block sinks and the light nail floats", "Both float", "The block floats and the nail sinks"],
    a: 3,
    e: [
      "No. Being solid does not decide sinking; wood floats.",
      "No. This is exactly the Glitchling's myth; weight alone does not decide.",
      "No. The iron nail sinks even though it is tiny.",
      "Correct. Wood is light for its size and floats, while iron is heavy for its size and sinks."
    ]
  },
  clues: [
    { h: "Clue 1: Objects are made of materials", t: "A material is what an object is made of; a tumbler may be made of steel, glass or plastic. We group materials by properties such as shine, hardness, solubility in water, floating or sinking, and how much light passes through them." },
    { h: "Clue 2: How much light passes", t: "Transparent materials let almost all light pass, so we see clearly through them (clear glass, water, air). Translucent materials let some light pass and things look blurred (butter paper, frosted glass). Opaque materials let no light pass (wood, cardboard, metal sheets)." },
    { h: "Clue 3: Shine, hardness and solubility", t: "Lustrous materials shine, like metals such as copper and gold. Iron is hard while cotton and sponge are soft and easy to press. Sugar and salt are soluble in water, while sand and chalk powder are insoluble." },
    { h: "Clue 4: Float or sink", t: "Whether an object floats depends on its material and how heavy it is for its size, not on its weight alone. A large wooden log floats while a small iron nail or a stone sinks; oil, wax and ice also float on water." }
  ],
  lab: {
    type: "bench",
    title: "Indicator Eye Lab: Light and Floating",
    aim: "To group materials as transparent, translucent or opaque and to test which objects float or sink in water.",
    materials: ["Glass beaker of water", "Torch", "Butter paper", "Cardboard", "Large wooden block", "Small iron nail"],
    safety: "Handle glass carefully and wipe up spilled water at once so that nobody slips.",
    vessel: "beaker",
    start: { color: "#dbeafe", level: 0.7, solid: null, label: "Beaker of water", temp: null },
    steps: [
      { b: "Shine a torch through the beaker", fx: { glow: "#fef9c3", label: "Glass: transparent" }, obs: "The torch light passes straight through and you can see clearly through the glass and water. They are transparent." },
      { b: "Hold butter paper in front of the torch", fx: { glow: "#fde68a", label: "Butter paper: translucent" }, obs: "Some light passes through, but the torch looks blurred. Butter paper is translucent." },
      { b: "Hold cardboard in front of the torch", fx: { glow: null, label: "Cardboard: opaque" }, obs: "No light passes through and nothing can be seen behind it. Cardboard is opaque." },
      { b: "Drop in a large wooden block", fx: { label: "Heavy wooden block floats" }, obs: "The big, heavy block bobs and floats on the surface of the water." },
      { b: "Drop in a small iron nail", fx: { solid: "#6b7280", label: "Tiny iron nail sinks" }, obs: "The light nail sinks straight to the bottom. Floating depends on the material, not on how heavy the object is." }
    ],
    result: "Materials can be transparent, translucent or opaque, and a heavy wooden block floats while a light iron nail sinks, so weight alone does not decide whether an object sinks."
  },
  strike: {
    bust: "Myth busted: whether an object sinks depends on its material and how heavy it is for its size, so a heavy wooden log floats while a light iron pin sinks.",
    connect: "Large wooden boats float on the Kerala backwaters, yet a key dropped from one sinks at once."
  },
  write: {
    reasons: [
      { q: "Give reason: Frosted glass is used in bathroom windows.", model: "Frosted glass is translucent. It lets some light pass into the bathroom, so the room stays bright. But things behind it look blurred, so people outside cannot see clearly inside and privacy is kept.", keys: ["translucent", "some light", "blurred", "privacy", "bright"] },
      { q: "Give reason: A large wooden log floats on water but a small iron nail sinks.", model: "Floating does not depend on weight alone. Wood is light for its size, so even a big log floats. Iron is very heavy for its size, so even a small nail sinks.", keys: ["weight", "size", "wood", "iron", "floats", "sinks"] }
    ],
    short: [
      { q: "Differentiate between transparent and opaque materials, with two examples of each.", model: "Transparent materials let almost all light pass, so objects behind them are seen clearly; examples: clear glass, water. Opaque materials let no light pass, so objects behind them cannot be seen; examples: wood, cardboard.", keys: ["all light", "clearly", "no light", "glass", "wood"] },
      { q: "Group these as soluble or insoluble in water: sugar, sand, salt, chalk powder.", model: "Soluble: sugar and salt, because they dissolve and disappear in water. Insoluble: sand and chalk powder, because they do not dissolve and settle down or stay floating as particles.", keys: ["soluble", "sugar", "salt", "insoluble", "sand", "chalk"] }
    ],
    explain: { q: "Write an observation report: testing whether a wooden spoon, a steel spoon, a plastic bottle cap, a stone and a candle piece float or sink.", model: "Aim: to find which objects float or sink in water. What I did: wrote my prediction for each object, then gently dropped each one into a bucket of water. What I saw: the wooden spoon, plastic cap and candle piece floated; the steel spoon and the stone sank. What I learnt: floating depends on the material, not only on how heavy an object looks.", keys: ["aim", "prediction", "float", "sank", "material"] }
  },
  game: {
    type: "sort",
    title: "Sort It: see-through or not",
    intro: "The Glitchling has smudged the labels on the Bureau's window samples. Sort each material by how much light it lets through.",
    bins: ["Transparent", "Translucent", "Opaque"],
    items: [
      { t: "Clear window glass", bin: 0 },
      { t: "Butter paper", bin: 1 },
      { t: "Cardboard", bin: 2 },
      { t: "Clean water", bin: 0 },
      { t: "Frosted glass", bin: 1 },
      { t: "Wooden door", bin: 2 },
      { t: "Plastic cling film", bin: 0 },
      { t: "Thin tissue paper", bin: 1 },
      { t: "Steel plate", bin: 2 },
      { t: "Brick", bin: 2 }
    ]
  },
  quiz: [
    { q: "Which material is translucent?", o: ["Clear glass", "Butter paper", "Wood", "Iron sheet"], a: 1, e: "Butter paper lets some light through, so things look blurred behind it." },
    { q: "Shiny materials such as gold and copper are called", o: ["lustrous", "opaque", "soluble", "soft"], a: 0, e: "Lustre means shine; metals are usually lustrous." },
    { q: "Which of these is insoluble in water?", o: ["Salt", "Sugar", "Sand", "Glucose"], a: 2, e: "Sand does not dissolve in water; it settles at the bottom." },
    { q: "Which object will float on water?", o: ["Iron key", "Stone", "Steel spoon", "Dry leaf"], a: 3, e: "A dry leaf is very light for its size and floats." },
    { q: "Through which material can we see objects clearly?", o: ["Cardboard", "Frosted glass", "Clear plastic sheet", "Mud wall"], a: 2, e: "Clear plastic is transparent; frosted glass makes things look blurred." },
    { q: "A pebble and a large wooden plank are dropped into a pond. Which statement is correct?", o: ["The plank sinks because it is heavier", "Both sink", "The pebble floats because it is lighter", "The plank floats and the pebble sinks"], a: 3, e: "Wood is light for its size and floats; stone is heavy for its size and sinks." },
    { q: "Which property makes glass a good choice for spectacle lenses?", o: ["It is opaque", "It is transparent", "It is soluble", "It is soft"], a: 1, e: "Lenses must let light pass so that we can see clearly through them." },
    { q: "Ishaan wants a lampshade that lets some light through but softens the glare. He should choose", o: ["thin cloth or translucent paper", "an aluminium sheet", "plywood", "clear glass"], a: 0, e: "Translucent materials let some light pass and spread it out softly." }
  ],
  home: {
    kit: ["A bucket or large bowl of water", "8 items: a steel spoon, a wooden spoon, a potato, a lemon, a plastic bottle cap, a coin, a candle piece and an ice cube", "Notebook", "A towel"],
    steps: [
      "Write the name of each item and predict whether it will float or sink, with a reason.",
      "Lower each item gently into the water, one at a time.",
      "Write float or sink next to your prediction.",
      "Circle any surprises, such as a big item that floated or a small one that sank.",
      "Dry all items and wipe the floor after the test."
    ],
    safety: "Do this on the bathroom floor or outdoors and wipe up spilled water so that nobody slips.",
    record: "Aim: to find which kitchen items float or sink. What I did: predicted, then tested eight items in water. What I saw: a table of item, prediction and result. What I learnt: whether the heaviest items were the ones that sank, and what this tells me about the Glitchling's myth."
  },
  teacher: {
    flow: "Case 0–5: show frosted and clear glass pictures and ask why bathrooms use frosted glass. Clue hunt 5–17: make a three-column chart of transparent, translucent, opaque. Lab 17–27: take a class vote before the wooden block and nail drops. Strike 27–32: discuss boats and ships. Writing desk 32–45: model the frosted glass give-reason answer. Game and quiz 45–55. Notebook 55–60: set the float-or-sink test.",
    watch: "Students say translucent and transparent mean the same thing. They believe big or heavy objects always sink and small ones always float. They call a dissolved substance 'gone' instead of 'present but not visible'.",
    marking: "Give reason: 1 mark for 'frosted glass is translucent and lets some light in', 1 mark for 'things look blurred, so privacy is kept'. Short answers: 1 mark for the difference and 1 mark for correct examples. Explain: 1 mark each for aim, prediction, correct results and conclusion."
  }
},
{
  day: 8,
  case: "The Case of the Lying Hand",
  topic: "Temperature and Its Measurement",
  v: "prismi",
  cmd: "Prismi, use Prism Scan!",
  myth: "Your hand can tell the exact temperature",
  hook: [
    "Meher's little brother feels unwell in their home in Lucknow. Her grandmother touches his forehead and says it is only a slight fever, but Meher's mother wants to check with a thermometer before giving any medicine.",
    "Jugnu lights the portal and a shivering Glitchling appears, claiming that your hand can tell the exact temperature. Can touch be trusted, and which thermometer should the family use?"
  ],
  predict: {
    q: "Meher keeps her left hand in ice water and her right hand in warm water for a minute, then puts both hands into the same bowl of tap water. What will she feel?",
    o: ["Both hands feel the same", "The left hand feels warm and the right hand feels cool", "The left hand feels cool and the right hand feels warm", "Both hands feel very hot"],
    a: 1,
    e: [
      "No. Each hand compares the tap water with what it touched before.",
      "Correct. To the cold hand the tap water feels warm, and to the warm hand it feels cool.",
      "No. This is the other way round; the cold hand feels the water as warmer.",
      "No. Tap water is not very hot."
    ]
  },
  clues: [
    { h: "Clue 1: Touch can trick you", t: "If one hand is in cold water and the other in warm water, the same lukewarm water then feels warm to one hand and cool to the other. So touch tells us only roughly whether something is hotter or colder, never the exact temperature." },
    { h: "Clue 2: Temperature and its units", t: "Temperature tells us how hot or cold an object is. In daily life we measure it in degree Celsius (°C) with a thermometer; the SI unit of temperature is the kelvin (K)." },
    { h: "Clue 3: The clinical thermometer", t: "A clinical thermometer measures body temperature and usually reads from 35 °C to 42 °C. Normal human body temperature is about 37 °C. Digital thermometers are now preferred, because mercury is poisonous if a glass thermometer breaks." },
    { h: "Clue 4: The laboratory thermometer", t: "A laboratory thermometer usually reads from −10 °C to 110 °C and is used for water, air and other substances. Keep it upright, keep its bulb surrounded by the substance without touching the container, and read it with your eye level with the top of the liquid thread while the bulb is still inside." }
  ],
  lab: {
    type: "bench",
    title: "Prism Scan Lab: Reading the Thermometer",
    aim: "To show that touch is unreliable and to measure the temperature of water correctly with a laboratory thermometer.",
    materials: ["Beaker of tap water", "Laboratory thermometer", "Clinical thermometer", "Burner and stand (teacher only)", "Bowls of ice water and warm water"],
    safety: "Heating is done only by the teacher, and a clinical thermometer must never be put into hot or boiling water.",
    vessel: "beaker",
    start: { color: "#dbeafe", level: 0.6, solid: null, label: "Tap water", temp: null },
    steps: [
      { b: "Dip your hand in after warm water", fx: { label: "Hand says: cool" }, obs: "After warm water, this tap water feels cool; after ice water, the same tap water feels warm. The hand gives two different answers." },
      { b: "Dip a laboratory thermometer", fx: { temp: 25, label: "Lab thermometer: 25 °C" }, obs: "The liquid thread rises and stops at 25 °C. The bulb is fully inside the water and not touching the bottom or sides." },
      { b: "Heat the water gently", fx: { temp: 60, steam: true, flame: true, label: "60 °C" }, obs: "The thread climbs to 60 °C and a little steam rises from the surface." },
      { b: "Keep heating until it boils", fx: { temp: 100, bubbles: true, steam: true, flame: true, label: "Boiling: about 100 °C" }, obs: "Big bubbles form all through the water and the thread stops rising at about 100 °C. A clinical thermometer could break here, because it reads only up to 42 °C." },
      { b: "Check Meher's brother with a clinical thermometer", fx: { temp: 38.5, bubbles: false, steam: false, flame: false, label: "Clinical: 38.5 °C, fever" }, obs: "His temperature reads 38.5 °C, which is above the normal 37 °C, so he has a fever. Grandmother's 'slight fever' guess by touch was not exact." }
    ],
    result: "Touch is not reliable; a thermometer gives the exact temperature in degree Celsius, using a clinical thermometer (35 °C to 42 °C) for the body and a laboratory thermometer (about −10 °C to 110 °C) for other things."
  },
  strike: {
    bust: "Myth busted: our hand gives only a rough and often misleading feeling of hot and cold; the exact temperature must be measured with a thermometer in degree Celsius.",
    connect: "When you have a fever, the doctor relies on a thermometer reading, not a hand on your forehead, to decide your medicine."
  },
  write: {
    reasons: [
      { q: "Give reason: A clinical thermometer is not used to measure the temperature of boiling water.", model: "A clinical thermometer can measure only from 35 °C to 42 °C. Boiling water is at about 100 °C, far above this range. The liquid inside would expand too much and the thermometer could break, so a laboratory thermometer is used instead.", keys: ["35", "42", "100", "range", "break", "laboratory thermometer"] },
      { q: "Give reason: We should not judge temperature by touch.", model: "Touch only tells whether something feels hotter or colder than our skin. The same object can feel warm or cold depending on what our hand touched before. So touch is not reliable, and a thermometer is needed to know the exact temperature.", keys: ["feels", "depending", "touched before", "not reliable", "thermometer"] }
    ],
    short: [
      { q: "Differentiate between a clinical thermometer and a laboratory thermometer (any two points).", model: "Clinical thermometer: measures human body temperature; range 35 °C to 42 °C; it has a kink (in the glass type) so the reading does not fall at once. Laboratory thermometer: measures the temperature of other substances; range about −10 °C to 110 °C; it has no kink, so it is read while its bulb is still in the substance.", keys: ["body", "35", "42", "110", "kink"] },
      { q: "List three precautions while using a laboratory thermometer.", model: "1. Keep the thermometer upright, not tilted. 2. Keep the bulb surrounded by the liquid without touching the bottom or sides of the container. 3. Read the scale with your eye level with the top of the thread, while the bulb is still in the liquid.", keys: ["upright", "bulb", "without touching", "eye", "level"] }
    ],
    explain: { q: "Write the observation report for the three-bowl experiment.", model: "Aim: to check whether touch can tell temperature correctly. What I did: kept my left hand in cold water and my right hand in warm water for one minute, then put both hands into a bowl of tap water. What I saw: in the same water the left hand felt warm and the right hand felt cool. What I learnt: touch is not reliable, so we need a thermometer to measure temperature.", keys: ["aim", "cold", "warm", "same water", "not reliable", "thermometer"] }
  },
  game: {
    type: "rapidfire",
    title: "Read the Scale",
    intro: "The Glitchling is fogging up every thermometer in the Bureau clinic. Read each scale correctly before the timer runs out.",
    seconds: 12,
    qs: [
      { q: "Normal body temperature is about", o: ["27 °C", "37 °C", "47 °C", "100 °C"], a: 1 },
      { q: "Range of a clinical thermometer?", o: ["0 °C to 100 °C", "−10 °C to 110 °C", "35 °C to 42 °C", "20 °C to 50 °C"], a: 2 },
      { q: "10 equal marks between 36 °C and 37 °C: each mark is", o: ["0.1 °C", "1 °C", "0.5 °C", "10 °C"], a: 0 },
      { q: "Thread is 4 small marks (0.1 °C each) above 37 °C. Reading?", o: ["37.04 °C", "41 °C", "37.4 °C", "38.4 °C"], a: 2 },
      { q: "Water boils at about", o: ["0 °C", "50 °C", "37 °C", "100 °C"], a: 3 },
      { q: "Pure ice melts at", o: ["0 °C", "10 °C", "−10 °C", "100 °C"], a: 0 },
      { q: "A body temperature of 39 °C means", o: ["normal", "fever", "too cold", "a broken thermometer"], a: 1 },
      { q: "Marks are 1 °C apart; thread is 3 marks above 20 °C. Reading?", o: ["20.3 °C", "17 °C", "30 °C", "23 °C"], a: 3 }
    ]
  },
  quiz: [
    { q: "Temperature is a measure of", o: ["how heavy an object is", "how hot or cold an object is", "how long an object is", "how fast an object moves"], a: 1, e: "Temperature tells us the degree of hotness or coldness." },
    { q: "Which thermometer is used to measure human body temperature?", o: ["Laboratory thermometer", "Oven thermometer", "Clinical thermometer", "Room thermometer"], a: 2, e: "A clinical thermometer is made for the range of body temperatures." },
    { q: "The SI unit of temperature is the", o: ["kelvin", "degree Celsius", "metre", "gram"], a: 0, e: "The kelvin (K) is the SI unit; degree Celsius is used in daily life." },
    { q: "The usual range of a laboratory thermometer is", o: ["35 °C to 42 °C", "0 °C to 50 °C", "90 °C to 200 °C", "−10 °C to 110 °C"], a: 3, e: "This wide range lets it measure ice-cold to boiling water." },
    { q: "Why are digital thermometers now preferred over mercury thermometers?", o: ["Mercury is poisonous if the glass breaks", "Mercury is very costly", "Digital thermometers never need batteries", "Mercury does not expand on heating"], a: 0, e: "Mercury is a harmful substance, so digital thermometers are safer." },
    { q: "Kabir's thermometer shows 38.5 °C. What should he conclude?", o: ["His temperature is normal", "He has a fever", "He is too cold", "He used a laboratory thermometer"], a: 1, e: "Normal body temperature is about 37 °C, so 38.5 °C means fever." },
    { q: "Ishaan takes a laboratory thermometer out of hot water before reading it. What is wrong with this?", o: ["He kept it upright", "He used the bulb end", "The reading changes once it leaves the water, so it must be read while inside", "He read it in degree Celsius"], a: 2, e: "A laboratory thermometer has no kink, so its thread starts to fall as soon as it is taken out." },
    { q: "Meher wants to measure the temperature of tea at about 80 °C. Which is the correct choice?", o: ["A clinical thermometer", "A laboratory thermometer", "Her finger", "A measuring tape"], a: 1, e: "80 °C is outside the clinical range but within the laboratory range." }
  ],
  home: {
    kit: ["Three bowls", "Cold water with a few ice cubes", "Warm water that is comfortable to touch, prepared by an adult", "Tap water", "A towel", "A thermometer, if available"],
    steps: [
      "Ask an adult to fill one bowl with comfortably warm water, one with ice water and one with tap water.",
      "Place the bowls in a row with the tap water in the middle.",
      "Keep your left hand in the cold bowl and your right hand in the warm bowl for one minute.",
      "Move both hands together into the middle bowl and note how each hand feels.",
      "If you have a thermometer, measure the middle bowl and compare the reading with what your hands told you."
    ],
    safety: "An adult must prepare the warm water; it must never be hot enough to hurt, and keep a towel ready for spills.",
    record: "Aim: to test whether touch can tell temperature. What I did: the three-bowl test. What I saw: how each hand felt in the middle bowl, and the thermometer reading if I had one. What I learnt: why the Glitchling's myth about the hand is wrong."
  },
  teacher: {
    flow: "Case 0–5: ask how families usually check a fever at home. Clue hunt 5–17: draw both thermometers side by side with their ranges. Lab 17–27: show how to read the scale with the eye level with the thread. Strike 27–32. Writing desk 32–45: practise the clinical versus laboratory table. Game and quiz 45–55: work out the first scale-reading question together. Notebook 55–60: explain the three-bowl test and the adult rule.",
    watch: "Students think a clinical thermometer can measure anything. They forget to count the value of each small division before reading a scale. They take a laboratory thermometer out of the liquid to read it.",
    marking: "Give reason: 1 mark for the range 35 °C to 42 °C, 1 mark for 'boiling water is about 100 °C, so it could break'. Short answers: 1 mark for each correct difference or precaution (half marks if the range is missing units). Explain: 1 mark each for aim, method, observation and conclusion."
  }
},
{
  day: 9,
  case: "The Case of the Vanishing Puddle",
  topic: "A Journey Through States of Water",
  v: "terru",
  cmd: "Terru, use Root Grip!",
  myth: "Water only evaporates when it boils",
  hook: [
    "After a morning shower at Meher's school in Indore, the assembly ground is full of puddles. By lunchtime they have vanished, even though the sunshine was only pleasant and nowhere near hot enough to boil water.",
    "Jugnu lights the portal and a soggy Glitchling drips out, insisting that water only evaporates when it boils. Where did the puddles go, and what makes water disappear faster?"
  ],
  predict: {
    q: "A rainwater puddle on the school ground disappears by evening on a sunny day. Where did most of the water go?",
    o: ["It changed into water vapour and went into the air", "It boiled away", "It was destroyed and no longer exists", "It turned into ice"],
    a: 0,
    e: [
      "Correct. Water evaporated from the surface as invisible water vapour (some also soaked into the soil).",
      "No. The ground never reached 100 °C, so the water did not boil.",
      "No. Water is not destroyed; it only changes its state.",
      "No. It was a warm day, so the water could not freeze."
    ]
  },
  clues: [
    { h: "Clue 1: Three states of water", t: "Water exists as a solid (ice), a liquid (water) and a gas (water vapour). Ice melts at 0 °C, water freezes at 0 °C, and water boils at 100 °C." },
    { h: "Clue 2: Evaporation happens quietly", t: "Evaporation is the change of liquid water into water vapour from its surface, and it takes place at all temperatures. That is why puddles, wet clothes and water in a saucer slowly disappear without boiling." },
    { h: "Clue 3: What speeds it up", t: "Evaporation is faster when the temperature is higher, when wind blows, when the water is spread over a larger surface area and when the air is dry (low humidity). Evaporation also causes cooling, which is why water in a matka stays cool and sweat cools our body." },
    { h: "Clue 4: Condensation and the water cycle", t: "When water vapour cools, it turns back into tiny drops of water; this is condensation, seen as drops outside a cold glass and as clouds. Evaporation, condensation and rain together keep water moving around in the water cycle." }
  ],
  lab: {
    type: "particles",
    title: "Root Grip Lab: Water Particles on the Move",
    aim: "To see how water particles behave in ice, water and vapour, and how evaporation and condensation happen.",
    mode: "states",
    tasks: [
      "Slide the temperature down to −10 °C and watch the particles of ice only vibrate in their fixed places.",
      "Slide to 25 °C and look at the surface: notice whether some fast particles escape into the air even though the water is not boiling. This is evaporation.",
      "Slide up to 100 °C and watch bubbles of vapour form all through the liquid. This is boiling.",
      "Slide back down and watch the vapour particles slow down and come together as liquid again. This is condensation."
    ],
    result: "Water can be a solid, a liquid or a gas; it evaporates from its surface at all temperatures, faster when it is warm, windy or spread out, and water vapour condenses back into liquid on cooling."
  },
  strike: {
    bust: "Myth busted: water evaporates from its surface at all temperatures, not only when it boils; heat, wind, a larger surface area and dry air make it faster.",
    connect: "Your school uniform dries on the clothesline in a few hours without anyone boiling it."
  },
  write: {
    reasons: [
      { q: "Give reason: Wet clothes dry faster on a windy day.", model: "Wet clothes dry by evaporation. Wind carries away the water vapour that collects around the clothes, so more water can evaporate quickly. Therefore the rate of evaporation increases and the clothes dry faster.", keys: ["evaporation", "wind", "carries away", "vapour", "faster"] },
      { q: "Give reason: Water kept in a matka (earthen pot) stays cool in summer.", model: "A matka has tiny pores through which water slowly seeps out to its outer surface. This water evaporates and takes heat from the pot and the water inside. So the water inside becomes cool.", keys: ["pores", "seeps", "evaporates", "takes heat", "cool"] }
    ],
    short: [
      { q: "Define (a) evaporation (b) condensation.", model: "(a) Evaporation: the change of liquid water into water vapour from its surface, at any temperature. (b) Condensation: the change of water vapour into liquid water on cooling.", keys: ["liquid", "vapour", "surface", "any temperature", "cooling"] },
      { q: "List four factors that increase the rate of evaporation.", model: "1. Higher temperature (heat or sunlight). 2. Wind or moving air. 3. A larger surface area of the water. 4. Less moisture (humidity) in the air.", keys: ["temperature", "wind", "surface area", "humidity"] }
    ],
    explain: { q: "Explain in your own words why drops of water appear on the outside of a glass of ice-cold water.", model: "The air around the glass contains invisible water vapour. When this air touches the cold surface on the outside of the glass, it cools down. The water vapour condenses into tiny drops of liquid water on the outside. The water has not leaked from inside, because the glass has no holes.", keys: ["air", "water vapour", "cold surface", "condenses", "drops", "not leaked"] }
  },
  game: {
    type: "sequence",
    title: "Sequence It: water cycle",
    intro: "The Glitchling has scattered the steps of the water cycle across the sky. Put them back in the right order.",
    steps: [
      "Sun heats water in seas and lakes",
      "Water evaporates as invisible water vapour",
      "Warm, moist air rises and cools",
      "Vapour condenses into droplets, forming clouds",
      "Tiny droplets join and become heavy",
      "Water falls as rain, snow or hail",
      "Rainwater flows back to rivers and seas"
    ],
    why: "Water must first evaporate and rise, then cool and condense into clouds, before it can fall and flow back to start the cycle again."
  },
  quiz: [
    { q: "The change of ice into water is called", o: ["freezing", "melting", "condensation", "evaporation"], a: 1, e: "Melting is the change from solid to liquid." },
    { q: "At what temperature does pure water boil at sea level?", o: ["0 °C", "37 °C", "100 °C", "50 °C"], a: 2, e: "Pure water boils at 100 °C at sea level." },
    { q: "Evaporation takes place", o: ["only at 100 °C", "only in sunlight", "only in winter", "at all temperatures"], a: 3, e: "Water evaporates from its surface at any temperature, faster when warm." },
    { q: "The gaseous state of water is called", o: ["water vapour", "ice", "dew", "hail"], a: 0, e: "Water vapour is the invisible gas form of water." },
    { q: "Clouds are formed by", o: ["condensation of water vapour", "melting of ice", "freezing of rain", "boiling of seawater"], a: 0, e: "Rising water vapour cools high up and condenses into tiny droplets." },
    { q: "Two identical wet towels are hung up, one folded and one spread out. Which dries first and why?", o: ["The folded one, because it is thicker", "The spread one, because it has a larger surface area", "Both dry together, because area does not matter", "Neither, because towels dry only in wind"], a: 1, e: "A larger surface area lets more water evaporate at the same time." },
    { q: "On a humid day in Mumbai, clothes take longer to dry because", o: ["the clothes become heavier", "water stops evaporating", "there is no sunlight at all", "the air already holds a lot of water vapour"], a: 3, e: "When the air is moist, evaporation becomes slower." },
    { q: "Sweating cools our body on a hot day because", o: ["sweat is always cold", "evaporating sweat takes heat from the skin", "sweat blocks sunlight", "sweat turns into ice"], a: 1, e: "Evaporation takes heat from the surface, which causes cooling." }
  ],
  home: {
    kit: ["Two handkerchiefs of the same size", "Water", "Two clips or hangers", "A table fan", "A dry steel glass", "Ice cubes", "A dry cloth"],
    steps: [
      "Wet both handkerchiefs equally and squeeze them out in the same way.",
      "Hang one in front of the fan and the other in a still corner of the same room.",
      "Touch both every 15 minutes and note which one dries first.",
      "Put ice cubes and water in a dry steel glass and wait for five minutes.",
      "Look at the outside of the glass and wipe it with a dry cloth to feel the drops."
    ],
    safety: "Keep wet hands away from the fan's switch and plug, and ask an adult to switch the fan on.",
    record: "Aim: to see how wind affects evaporation and how condensation forms drops. What I did: compared two wet handkerchiefs and watched a cold glass. What I saw: which handkerchief dried first and how long it took; where the drops on the glass appeared. What I learnt: name the process in each part."
  },
  teacher: {
    flow: "Case 0–5: ask where puddles go and list answers on the board. Clue hunt 5–17: draw ice, water and vapour as particle boxes. Lab 17–27: pause at 25 °C and ask whether evaporation is happening. Strike 27–32: collect everyday examples of evaporation and condensation. Writing desk 32–45: model the windy day answer with the word 'rate'. Game and quiz 45–55. Notebook 55–60: set the handkerchief and cold-glass test.",
    watch: "Students think water must boil to become vapour. They think the drops on a cold glass leaked from inside. They call white steam 'water vapour', although the visible white cloud is really tiny condensed droplets.",
    marking: "Give reason: 1 mark for 'clothes dry by evaporation', 1 mark for 'wind removes vapour, so evaporation is faster'. Short answers: 1 mark for each correct definition and half a mark for each factor. Explain: 1 mark each for vapour in air, cooling at the cold surface, condensation, not leaking."
  }
},
{
  day: 10,
  review: true,
  case: "Case Review 2: The Lab Break-in",
  topic: "Days 6 to 9 mixed",
  v: "jugnu",
  cmd: "Jugnu, use Light Trail!",
  myth: "Glitchlings mix up units and states",
  hook: [
    "Someone has broken into the Bureau lab overnight: the metre scale is snapped, a clinical thermometer has been left in a pot of boiling water and a puddle on the floor is slowly vanishing. Chief Anvesha suspects this week's four Glitchlings.",
    "Jugnu's Light Trail shows clues mixing up units and states of water. The detectives must sort out lengths, materials, temperatures and evaporation to catch them."
  ],
  recap: [
    { h: "Day 6: Stretchy Footsteps", t: "Body units like hand spans vary, so we use standard SI units such as the metre (1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm); motion can be linear, circular or periodic." },
    { h: "Day 7: See-Through Window", t: "Materials are transparent, translucent or opaque; floating depends on the material and how heavy it is for its size, not on weight alone." },
    { h: "Day 8: Lying Hand", t: "Touch is unreliable; a clinical thermometer (35 °C to 42 °C) measures body temperature and a laboratory thermometer (about −10 °C to 110 °C) measures other things." },
    { h: "Day 9: Vanishing Puddle", t: "Water evaporates at all temperatures, faster with heat, wind, a larger surface and dry air; water vapour condenses on cooling, which drives the water cycle." }
  ],
  game: { type: "battle", title: "Vedyon Battle: The Lab Break-in", intro: "The four Glitchlings are hiding among the broken lab instruments. Answer correctly to help your Vedyons track them down and lock them back in the Myth Vault." },
  write: {
    reasons: [
      { q: "Give reason: Butter paper is called a translucent material.", model: "Butter paper lets only some light pass through it. Objects seen through it look blurred and not clear. Materials that let some light pass in this way are called translucent.", keys: ["some light", "blurred", "not clear", "translucent", "pass"] },
      { q: "Give reason: A laboratory thermometer must be read while its bulb is still in the liquid.", model: "A laboratory thermometer has no kink to hold the reading. Once the bulb is taken out, the liquid thread quickly rises or falls towards the temperature of the surrounding air. So the reading taken outside would be wrong.", keys: ["no kink", "taken out", "air", "falls", "wrong"] }
    ],
    short: [
      { q: "Convert: (a) 7 m into cm (b) 1500 m into km (c) 45 mm into cm.", model: "(a) 7 m = 7 × 100 = 700 cm. (b) 1500 m = 1500 ÷ 1000 = 1.5 km. (c) 45 mm = 45 ÷ 10 = 4.5 cm.", keys: ["700 cm", "1.5 km", "4.5 cm", "1000", "10"] },
      { q: "Name the change of state in each: (a) ice cream melting (b) drops forming on a cold bottle (c) a puddle drying.", model: "(a) Melting: solid to liquid. (b) Condensation: water vapour to liquid. (c) Evaporation: liquid to water vapour.", keys: ["melting", "condensation", "evaporation", "vapour", "liquid"] }
    ],
    explain: { q: "Explain in your own words: Ishaan says, 'My height is 10 hand spans, and the water in my bottle feels cold, so it is 10 °C.' Correct both statements like a detective.", model: "Hand spans are not standard, because they differ from person to person, so Ishaan should stand straight against a wall and measure his height with a measuring tape in centimetres or metres, reading with his eye level with the mark. Touch is not reliable for finding temperature, so he should dip a laboratory thermometer into the water, keep the bulb inside and read the scale in degree Celsius.", keys: ["not standard", "measuring tape", "centimetres", "not reliable", "laboratory thermometer", "degree celsius"] }
  },
  quiz: [
    { q: "Which unit is best for measuring the thickness of a coin?", o: ["Kilometre", "Metre", "Millimetre", "Centimetre"], a: 2, e: "A coin is only a couple of millimetres thick, so millimetres are the best unit." },
    { q: "A foot span is not a standard unit because", o: ["it is too short", "it varies from person to person", "it is not used in India", "it can measure only cloth"], a: 1, e: "Different people have different foot sizes, so results do not match." },
    { q: "The blades of a moving ceiling fan show", o: ["linear motion", "random motion", "no motion", "circular motion"], a: 3, e: "Each blade moves in a circle around the centre of the fan." },
    { q: "Which material is opaque?", o: ["Clear glass", "Clean water", "Plywood", "Butter paper"], a: 2, e: "Plywood lets no light pass through it." },
    { q: "Which object floats on water?", o: ["Ice cube", "Iron nail", "Glass marble", "Stone"], a: 0, e: "Ice is lighter than the same volume of water, so it floats." },
    { q: "The normal body temperature of a healthy person is about", o: ["35 °C", "37 °C", "40 °C", "42 °C"], a: 1, e: "About 37 °C is normal; higher values usually mean fever." },
    { q: "Which thermometer would you use to measure the temperature of hot milk?", o: ["Laboratory thermometer", "Clinical thermometer", "Your palm", "A ruler"], a: 0, e: "Hot milk is above 42 °C, so a laboratory thermometer is needed." },
    { q: "Dew drops on grass on a winter morning are formed by", o: ["evaporation", "melting", "condensation", "boiling"], a: 2, e: "Water vapour in the air cools at night and condenses on the cold grass." },
    { q: "Water in a wide plate evaporates faster than the same water in a narrow glass because", o: ["the plate is colder", "the plate gives a larger surface area", "the glass makes water heavier", "plates contain less water"], a: 1, e: "A larger surface area lets more water evaporate at once." },
    { q: "A train covers 2.5 km on a straight track. What is this distance in metres, and what type of motion is it?", o: ["250 m, circular", "25 m, periodic", "2500 m, periodic", "2500 m, linear"], a: 3, e: "2.5 × 1000 = 2500 m, and motion along a straight track is linear." }
  ],
  teacher: {
    flow: "Case 0–5: read the break-in story and list the four clues on the board. Recap cards 5–15: students explain each card and give one example. Vedyon Battle 15–30. Writing desk 30–45: students attempt, then self-mark with the keys. Review test 45–55: ten questions, timed. Notebook 55–60: check the week's home experiment reports and award the second Vedyon evolution badge.",
    watch: "Students multiply instead of divide when converting smaller units into bigger ones. They still believe heavy things sink. They mix up evaporation and condensation and forget that evaporation happens at all temperatures.",
    marking: "Give reason: 1 mark for each correct scientific point. Short answers: 1 mark for each conversion with working and units; 1 mark for each correctly named change of state. Explain: 2 marks for correcting the length statement, 2 marks for correcting the temperature statement."
  }
},
{
  day: 11,
  case: "The Case of the Sandy Salt",
  topic: "Methods of Separation in Everyday Life",
  v: "ionu",
  cmd: "Ionu, use Fizz Bubble!",
  myth: "Once salt is mixed, it is lost for ever",
  hook: [
    "In Ishaan's home in Ahmedabad, his little sister tipped the whole salt jar into her play sand to make 'snow' for her dolls. Their mother sighs that the salt is wasted now, because nobody can pick out such tiny white grains.",
    "Jugnu lights the portal and a gritty Glitchling crunches out, claiming that once salt is mixed, it is lost for ever. Can Ishaan use separation methods to get the salt back?"
  ],
  predict: {
    q: "Ishaan pours salty water through filter paper. What will collect in the beaker below?",
    o: ["Pure water with no salt", "Only salt crystals", "Salty water, because dissolved salt passes through", "Nothing, because the paper blocks everything"],
    a: 2,
    e: [
      "No. Dissolved salt is too fine to be stopped by filter paper.",
      "No. Salt stays dissolved in the water; it does not come out as crystals here.",
      "Correct. Dissolved salt passes through the pores of the paper with the water.",
      "No. Filter paper lets liquids pass and only stops undissolved particles."
    ]
  },
  clues: [
    { h: "Clue 1: Why separate?", t: "We separate mixtures to remove unwanted or harmful parts, to get a useful part, or to get a pure substance. The method we choose depends on how the parts differ, such as in size, weight, or whether they dissolve in water." },
    { h: "Clue 2: Methods for solids", t: "Handpicking removes stones from rice, threshing beats grain off the stalks, winnowing uses wind to blow away the light husk, and sieving lets fine flour pass while bran and bigger bits stay on the sieve." },
    { h: "Clue 3: Solids from liquids", t: "In sedimentation the heavier insoluble solid settles at the bottom, and in decantation the liquid above is gently poured off. Filtration passes the mixture through filter paper or cloth: insoluble particles stay behind and the clear liquid, called the filtrate, passes through." },
    { h: "Clue 4: Getting dissolved solids back", t: "A dissolved solid such as salt passes through filter paper with the water. Evaporation removes the water as vapour and leaves the salt behind, which is how salt is made from seawater in salt pans." }
  ],
  lab: {
    type: "bench",
    title: "Fizz Bubble Lab: Rescue the Salt",
    aim: "To separate salt from a mixture of salt and sand using dissolving, sedimentation, decantation, filtration and evaporation.",
    materials: ["Salt and sand mixture", "Beaker", "Water", "Glass rod", "Funnel and filter paper", "China dish", "Burner (teacher only)"],
    safety: "Heating is done only by the teacher or with an adult, and nothing in the lab is tasted.",
    vessel: "beaker",
    start: { color: null, level: 0, solid: "#d9c7a0", label: "Salt and sand mixture", temp: null },
    steps: [
      { b: "Add water and stir", fx: { color: "#e6d9bb", level: 0.6, label: "Salt dissolves, sand does not" }, obs: "The salt dissolves and disappears. The sand stays as grains and makes the water look muddy." },
      { b: "Leave it still for 10 minutes", fx: { color: "#eef2f7", solid: "#c9b48a", label: "Sand settles: sedimentation" }, obs: "The heavier sand settles at the bottom. The salty water above becomes almost clear." },
      { b: "Pour off the top water gently", fx: { level: 0.45, label: "Decantation" }, obs: "The clear salty water is poured into another beaker, leaving most of the sand behind." },
      { b: "Filter through filter paper", fx: { color: "#f3f6fa", solid: null, label: "Filtrate: clear salty water" }, obs: "The last fine sand stays on the filter paper. The filtrate is clear, but the salt is still dissolved in it." },
      { b: "Heat the filtrate in a china dish", fx: { level: 0.05, steam: true, flame: true, solid: "#ffffff", label: "Salt crystals: evaporation" }, obs: "The water escapes as vapour and white salt crystals are left behind. The salt was never lost." }
    ],
    result: "Salt mixed with sand can be recovered by dissolving it, letting the sand settle, decanting, filtering and finally evaporating the water; a mixed substance is not lost."
  },
  strike: {
    bust: "Myth busted: dissolved salt is not lost; it stays in the water and comes back as crystals when the water evaporates.",
    connect: "Much of the salt in Indian kitchens is made by letting seawater evaporate in the sun in the salt pans of Gujarat."
  },
  write: {
    reasons: [
      { q: "Give reason: Filtration cannot separate salt from salt water.", model: "Salt dissolves completely in water and breaks into particles too tiny to see. These tiny particles pass through the pores of the filter paper along with the water. So the filtrate is still salty and the salt is not separated.", keys: ["dissolves", "tiny particles", "pores", "pass through", "filtrate"] },
      { q: "Give reason: Winnowing is done where the wind is blowing.", model: "In winnowing, the mixture of grain and husk is dropped from a height. The wind blows away the light husk, which forms a separate heap. The heavier grains fall straight down, so wind is needed to separate them.", keys: ["light husk", "wind", "blows away", "heavier grains", "fall"] }
    ],
    short: [
      { q: "Differentiate between sedimentation and decantation.", model: "Sedimentation: the heavier insoluble solid in a liquid settles at the bottom when the mixture is left undisturbed. Decantation: the clear liquid above the settled solid is gently poured into another container without disturbing the sediment.", keys: ["settles", "bottom", "undisturbed", "pour", "without disturbing"] },
      { q: "Name the method used to separate: (a) stones from rice (b) bran from flour (c) butter from curd (d) tea leaves from tea.", model: "(a) Handpicking. (b) Sieving. (c) Churning. (d) Filtration, using a strainer.", keys: ["handpicking", "sieving", "churning", "filtration"] }
    ],
    explain: { q: "Write the observation report: getting salt back from a mixture of salt and sand.", model: "Aim: to separate salt from a mixture of salt and sand. What I did: added water and stirred so that the salt dissolved, let the sand settle and decanted the liquid, filtered it through cloth, and left the clear liquid in sunlight to evaporate. What I saw: sand stayed on the cloth, and white salt crystals were left after the water dried. What I learnt: dissolving, filtration and evaporation can be used one after another to separate a mixture.", keys: ["dissolve", "filter", "sand", "evaporate", "crystals"] }
  },
  game: {
    type: "match",
    title: "Match the Clue: mixture and method",
    intro: "The Glitchling has mixed up the Bureau kitchen's jars. Match each mixture to the method that separates it.",
    pairs: [
      ["Stones in dal", "Handpicking"],
      ["Husk with wheat grains", "Winnowing in the wind"],
      ["Bran in wheat flour", "Sieving"],
      ["Tea leaves in tea", "Filtration with a strainer"],
      ["Salt in seawater", "Evaporation in salt pans"],
      ["Butter in curd", "Churning"]
    ]
  },
  quiz: [
    { q: "Which method separates light husk from heavier grain using wind?", o: ["Sieving", "Winnowing", "Threshing", "Handpicking"], a: 1, e: "In winnowing the wind carries the light husk away." },
    { q: "The clear liquid that passes through filter paper is called the", o: ["sediment", "residue", "filtrate", "husk"], a: 2, e: "The liquid collected after filtration is the filtrate." },
    { q: "Beating harvested stalks to separate the grain is called", o: ["threshing", "churning", "decantation", "evaporation"], a: 0, e: "Threshing loosens the grain from the stalks." },
    { q: "Which method is used to get salt from seawater?", o: ["Filtration", "Sieving", "Handpicking", "Evaporation"], a: 3, e: "The sun evaporates the water and leaves the salt behind." },
    { q: "Heavy insoluble particles settling at the bottom of a liquid is called", o: ["decantation", "sedimentation", "condensation", "winnowing"], a: 1, e: "The settled layer is called the sediment." },
    { q: "Which is the correct order of steps to separate sand and salt?", o: ["Filter, dissolve, evaporate", "Evaporate, filter, dissolve", "Dissolve, filter, evaporate", "Filter, evaporate, dissolve"], a: 2, e: "Salt must first be dissolved, sand filtered out, and then the water evaporated." },
    { q: "Iron pins have fallen into a box of sawdust. What is the quickest way to separate them?", o: ["Winnowing", "Using a magnet", "Evaporation", "Sedimentation"], a: 1, e: "Iron is magnetic, so a magnet picks out the pins and leaves the sawdust." },
    { q: "When Meher strains sweet tea, the strainer holds back the tea leaves but not the sugar. Why?", o: ["Sugar is heavier than tea leaves", "The strainer has no holes", "Tea leaves dissolve in hot water", "The sugar has dissolved, but the tea leaves have not"], a: 3, e: "Dissolved substances pass through a strainer; only undissolved solids are held back." }
  ],
  home: {
    kit: ["2 spoons of salt", "4 spoons of clean sand or fine soil", "A steel bowl and a glass", "Water", "A clean cotton handkerchief or thin cloth", "A wide steel plate", "A spoon"],
    steps: [
      "Mix the salt and sand in the bowl and notice that you cannot pick the salt out.",
      "Add half a glass of water, stir well and let the sand settle for ten minutes.",
      "Slowly pour the liquid through the cloth into the glass, keeping the sand back.",
      "Pour the clear liquid into the wide plate and keep it in bright sunlight for one or two days.",
      "Look for white crystals and compare them with kitchen salt."
    ],
    safety: "Do not taste the mixture or the crystals, because the sand may be dirty, and wash your hands after the test.",
    record: "Aim: to get salt back from a salt and sand mixture. What I did: dissolved, settled, filtered through cloth and evaporated in sunlight. What I saw: what stayed on the cloth and what was left on the plate, and how many days it took. What I learnt: name each separation method I used and why it worked."
  },
  teacher: {
    flow: "Case 0–5: show a salt and sand mixture and ask if the salt is lost. Clue hunt 5–17: make a table of method, mixture, property used. Lab 17–27: ask why filtering alone is not enough before step 5. Strike 27–32: talk about salt pans. Writing desk 32–45: model the filtration give-reason answer. Game and quiz 45–55. Notebook 55–60: explain the home test and why nothing is tasted.",
    watch: "Students think filtration removes dissolved salt. They mix up sedimentation (settling) and decantation (pouring). They think evaporation destroys the water instead of changing it into vapour.",
    marking: "Give reason: 1 mark for 'salt dissolves into tiny particles', 1 mark for 'they pass through the pores of the filter paper'. Short answers: 1 mark for each correct difference and half a mark for each correct method. Explain: 1 mark each for aim, dissolving, filtering, evaporation and the result."
  }
},
{
  day: 12,
  case: "The Case of the Sleeping Seed",
  topic: "Living Creatures: Exploring Their Characteristics",
  v: "leafu",
  cmd: "Leafu, use Stomata Puff!",
  myth: "Seeds are non-living because they do not move",
  hook: [
    "In her grandmother's store room in Nashik, Meher finds a jar of moong seeds. Her friend rattles the jar and says the seeds are just like tiny pebbles: they do not move, eat or grow, so they must be non-living.",
    "Jugnu lights the portal and a sleepy Glitchling yawns out, claiming that seeds are non-living because they do not move. Is a seed living or non-living, and how can Meher prove it?"
  ],
  predict: {
    q: "Meher keeps moong seeds on wet cotton and on dry cotton for three days. What will she most likely see?",
    o: ["Both sets sprout equally", "Only the seeds on wet cotton sprout", "Only the seeds on dry cotton sprout", "Neither set sprouts, because seeds are non-living"],
    a: 1,
    e: [
      "No. Seeds need water to start growing, so the dry ones stay the same.",
      "Correct. With water, air and warmth, the living seeds germinate; the dry seeds stay resting.",
      "No. Without water the seeds cannot germinate.",
      "No. Seeds are living; given water they sprout within a day or two."
    ]
  },
  clues: [
    { h: "Clue 1: Signs of life", t: "Living things need food, respire, grow, respond to changes around them, get rid of wastes (excretion), reproduce and finally die. Movement alone does not decide whether something is living." },
    { h: "Clue 2: Plants are alive too", t: "Plants do not walk, but they show movement in other ways: roots grow towards water, shoots bend towards light and the leaves of touch-me-not (Mimosa) fold when touched. Plants also make their own food and get rid of wastes." },
    { h: "Clue 3: The sleeping seed", t: "A seed contains a tiny baby plant (embryo) and stored food, covered by a seed coat. A dry seed rests and shows almost no activity, but it is alive and respires very slowly." },
    { h: "Clue 4: Waking the seed", t: "The sprouting of a seed into a young plant (seedling) is called germination. It needs water, air and a suitable temperature; without them a living seed keeps resting, while a dead or roasted seed never germinates." }
  ],
  lab: {
    type: "bench",
    title: "Stomata Puff Lab: The Seed Wakes Up",
    aim: "To observe how moong seeds germinate day by day and to find the conditions they need.",
    materials: ["Moong seeds", "Petri dish lined with cotton", "Water", "Dropper", "Hand lens", "Refrigerator"],
    safety: "Do not eat seeds used in an experiment, and wash your hands after handling damp cotton.",
    vessel: "dish",
    start: { color: null, level: 0, solid: "#7cb342", label: "Dry moong on dry cotton", temp: null },
    steps: [
      { b: "Keep the seeds dry for two days", fx: { label: "Dry cotton: no change" }, obs: "The seeds on dry cotton look exactly the same after two days. They are resting, not dead." },
      { b: "Wet the cotton", fx: { color: "#dbeafe", level: 0.15, label: "Day 1: seeds swell" }, obs: "The seeds soak up water, swell up and their green seed coats begin to split." },
      { b: "Wait one more day", fx: { glow: "#fef3c7", label: "Day 2: a tiny root appears" }, obs: "A small white root pushes out of each seed and grows downwards." },
      { b: "Wait three more days", fx: { glow: "#86efac", label: "Day 5: shoot and green leaves" }, obs: "A shoot grows upwards and the first green leaves open. The seedling is growing." },
      { b: "Keep a wet dish in the fridge", fx: { glow: null, temp: 4, label: "Cold and wet: hardly sprouts" }, obs: "Wet seeds kept in the cold fridge hardly sprout. Seeds need a suitable warm temperature as well as water and air." }
    ],
    result: "A seed is a living thing in a resting state; given water, air and a suitable temperature it germinates and grows into a seedling."
  },
  strike: {
    bust: "Myth busted: a seed is living even though it does not move, because it has a baby plant inside that respires and germinates when it gets water, air and warmth.",
    connect: "The sprouted moong in your breakfast chaat is a batch of living seeds that have woken up."
  },
  write: {
    reasons: [
      { q: "Give reason: A seed is called living even though it does not move.", model: "A seed contains a baby plant (embryo) and stored food. It respires slowly even when it is dry. When it gets water, air and a suitable temperature, it germinates and grows into a new plant, which only living things can do.", keys: ["baby plant", "respires", "water", "air", "germinates", "grows"] },
      { q: "Give reason: A car moves, but it is not a living thing.", model: "A car moves only when its fuel is burnt and someone drives it. It cannot grow, reproduce or respond to changes on its own, and it does not take in food for its body. Since it does not show the other signs of life, it is non-living.", keys: ["cannot grow", "reproduce", "respond", "signs of life", "non-living"] }
    ],
    short: [
      { q: "List any four characteristics of living things.", model: "1. They need food. 2. They respire. 3. They grow. 4. They respond to changes around them (stimuli). Also, they excrete wastes and reproduce.", keys: ["food", "respire", "grow", "respond", "reproduce"] },
      { q: "What is germination? Name three conditions needed for it.", model: "Germination is the process in which a seed sprouts and grows into a seedling. It needs water, air and a suitable (warm) temperature.", keys: ["seed", "seedling", "water", "air", "temperature"] }
    ],
    explain: { q: "Write the observation report of your moong germination experiment.", model: "Aim: to find out what seeds need to germinate. What I did: kept ten moong seeds on wet cotton and ten on dry cotton, side by side in the same room, and observed them for five days. What I saw: the seeds on wet cotton swelled on day 1, showed a white root on day 2 and green leaves by day 5; the seeds on dry cotton did not change. What I learnt: seeds are living and need water to germinate.", keys: ["aim", "wet cotton", "dry cotton", "root", "leaves", "water"] }
  },
  game: {
    type: "mythfact",
    title: "Myth or Fact: living or not",
    intro: "The Glitchling has mixed up the Bureau's life cards. Decide which statements about living things are facts and which are myths.",
    items: [
      { t: "Plants are living even though they cannot walk.", fact: true, why: "Plants grow, respire, respond, make food and reproduce." },
      { t: "A burning candle grows smaller and gives out heat, so it is living.", fact: false, why: "A candle does not grow, respire or reproduce; burning is not a life process." },
      { t: "Touch-me-not leaves fold when touched, which shows a response to a stimulus.", fact: true, why: "Responding to touch is a sign of life." },
      { t: "A dry seed is dead until it is watered.", fact: false, why: "A dry seed is alive but resting; it respires very slowly." },
      { t: "Clouds move and grow bigger, so they are living.", fact: false, why: "Clouds do not feed, respire or reproduce; they are only water droplets." },
      { t: "All living things reproduce to make more of their own kind.", fact: true, why: "Reproduction keeps each kind of living thing going." },
      { t: "Plants do not need to respire because they make their own food.", fact: false, why: "Plants respire all the time, day and night." },
      { t: "Excretion means getting rid of wastes made inside the body.", fact: true, why: "All living things remove wastes produced by their body." }
    ]
  },
  quiz: [
    { q: "Which of these is a living thing?", o: ["A moving bus", "A growing mango sapling", "A flowing river", "A burning candle"], a: 1, e: "A sapling grows, respires and responds; the others only seem to change." },
    { q: "A change in the surroundings that a living thing responds to is called a", o: ["stimulus", "seed coat", "fuel", "shadow"], a: 0, e: "Light, touch, heat and sound are examples of stimuli." },
    { q: "Which of these is not needed for a seed to germinate?", o: ["Water", "Air", "Suitable temperature", "Soil"], a: 3, e: "Seeds can germinate on wet cotton without any soil." },
    { q: "Getting rid of wastes from the body is called", o: ["respiration", "growth", "excretion", "reproduction"], a: 2, e: "Excretion removes wastes made inside the body." },
    { q: "The young plant that comes out of a germinating seed is called a", o: ["seedling", "bud", "flower", "fruit"], a: 0, e: "A germinating seed grows into a seedling." },
    { q: "Roasted moong seeds are kept on wet cotton in a warm room for a week. What happens?", o: ["They sprout faster than raw seeds", "They germinate only at night", "They do not germinate, because the baby plant inside has been killed", "They grow leaves but no roots"], a: 2, e: "Roasting kills the embryo, so the seed can no longer germinate." },
    { q: "A potted plant on a window sill slowly bends towards the window. This shows", o: ["excretion", "a response to light", "reproduction", "respiration"], a: 1, e: "The shoot responds to light by growing towards it." },
    { q: "Which feature is shown by all living things but not by a toy robot?", o: ["Moving from place to place", "Using energy", "Reproducing on its own", "Making sounds"], a: 2, e: "A robot can move, use energy and make sounds, but it cannot reproduce." }
  ],
  home: {
    kit: ["20 moong seeds", "Two small bowls or katoris", "Cotton wool", "Water", "A phone camera or notebook for drawings", "Paper labels"],
    steps: [
      "Line both bowls with cotton and label them Wet and Dry.",
      "Place ten moong seeds in each bowl.",
      "Wet the cotton in the Wet bowl and keep it damp every morning; leave the other bowl dry.",
      "Keep both bowls side by side in the same room so that air and temperature are the same.",
      "Take a photo or make a drawing of both bowls every day for five days."
    ],
    safety: "Do not eat the seeds from the experiment, and wash your hands after handling damp cotton.",
    record: "Aim: to find whether seeds need water to germinate. What I did: wet cotton and dry cotton test for five days. What I saw: a day-by-day photo log or drawings with the length of the root. What I learnt: why this experiment shows that seeds are living."
  },
  teacher: {
    flow: "Case 0–5: pass round dry and sprouted moong and ask which are living. Clue hunt 5–17: list the signs of life as a checklist. Lab 17–27: ask students which condition each dish tests. Strike 27–32: test the checklist on a seed, a candle and a cloud. Writing desk 32–45: model the seed give-reason answer. Game and quiz 45–55. Notebook 55–60: set up the five-day germination log.",
    watch: "Students use movement as the only test of life. They think a dry seed is dead. They believe soil is needed for germination and that plants do not respire.",
    marking: "Give reason: 1 mark for 'baby plant inside that respires', 1 mark for 'germinates and grows when given water, air and warmth'. Short answers: half a mark for each correct characteristic or condition. Explain: 1 mark each for aim, fair set-up, observations by day and conclusion."
  }
},
{
  day: 13,
  case: "The Case of the Last Drop",
  topic: "Nature's Treasures",
  v: "terru",
  cmd: "Terru, use Mud Slide!",
  myth: "Coal and petrol will never run out",
  hook: [
    "At a petrol pump in Kolkata, Kabir's father grumbles about rising fuel prices. Kabir's friend shrugs and says petrol is made in factories, so it can never finish, and coal mines are bottomless anyway.",
    "Jugnu lights the portal and a sooty Glitchling puffs out, claiming that coal and petrol will never run out. Which of nature's treasures can run out, and how can we make them last?"
  ],
  predict: {
    q: "Solar energy and coal are both natural resources. Which of them can run out if we keep using it?",
    o: ["Coal", "Solar energy", "Both of them", "Neither of them"],
    a: 0,
    e: [
      "Correct. Coal took millions of years to form and its stock is limited.",
      "No. Sunlight reaches Earth every day and will not run out for billions of years.",
      "No. Sunlight keeps coming every day; only coal is limited.",
      "No. Coal is limited and can be used up."
    ]
  },
  clues: [
    { h: "Clue 1: Nature's treasures", t: "Anything in nature that is useful to us, such as air, water, sunlight, soil, plants, animals, minerals and fuels, is called a natural resource." },
    { h: "Clue 2: Renewable resources", t: "Renewable resources are replaced by nature in a short time, such as sunlight, wind, water (refilled by the water cycle) and forests that regrow. Even these can be harmed if we pollute them or use them faster than nature replaces them." },
    { h: "Clue 3: Non-renewable resources", t: "Coal, petroleum and natural gas are fossil fuels formed from the remains of living things buried for millions of years. Their stock is limited, so once used up they cannot be replaced in a human lifetime; minerals such as iron ore are also limited." },
    { h: "Clue 4: Save the treasure", t: "We can conserve resources by reducing waste, reusing and recycling things, saving water and electricity, using public transport, planting trees and using solar and wind energy. Using resources so that future generations also have enough is called sustainable use." }
  ],
  lab: {
    type: "bench",
    title: "Mud Slide Lab: The Resource Map",
    aim: "To sort natural resources on a map into renewable and non-renewable and to see what happens when fuels are overused.",
    materials: ["Interactive resource map", "Resource cards: Sun, wind, river, forest, coal mine, oil well", "Time slider"],
    safety: "This is a map activity; never go near real mines, oil wells or fuel pumps to explore.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Resource map of India", temp: null },
    steps: [
      { b: "Tap the Sun on the map", fx: { glow: "#facc15", label: "Sunlight: renewable" }, obs: "Sunlight reaches Earth every day and will not run out for billions of years. It is a renewable resource." },
      { b: "Tap the river and the forest", fx: { glow: "#38bdf8", label: "Water, forests: renewable if used wisely" }, obs: "Rain refills rivers through the water cycle and forests can regrow, but only if we do not use them up or pollute them faster than nature replaces them." },
      { b: "Tap the coal mine", fx: { glow: "#6b7280", label: "Coal: non-renewable" }, obs: "Coal formed from plants buried millions of years ago. Once it is dug up and burnt, it cannot be replaced in our lifetime." },
      { b: "Tap the oil well", fx: { glow: "#b45309", label: "Petroleum: non-renewable" }, obs: "Petroleum formed from the remains of tiny sea creatures buried over millions of years. Petrol and diesel are made from it, and burning them also pollutes the air." },
      { b: "Slide the clock forward 100 years", fx: { glow: "#ef4444", label: "Coal and oil stocks shrinking" }, obs: "If we keep using fuels at today's rate, the stocks of coal and oil keep shrinking. Saving fuel and using solar and wind energy makes them last longer." }
    ],
    result: "Sunlight, wind and water are renewable, but coal, petroleum and natural gas are non-renewable and will run out if we keep using them carelessly."
  },
  strike: {
    bust: "Myth busted: coal and petroleum took millions of years to form and their stock is limited, so they will run out if we keep using them carelessly.",
    connect: "Switching off fans and lights when you leave a room saves electricity, much of which in India is made by burning coal."
  },
  write: {
    reasons: [
      { q: "Give reason: Coal and petroleum are called non-renewable resources.", model: "Coal and petroleum were formed from the remains of plants and animals buried deep inside the Earth over millions of years. Their stock is limited. Once used up, they cannot be replaced in a short time, so they are called non-renewable.", keys: ["remains", "millions of years", "limited", "cannot be replaced", "non-renewable"] },
      { q: "Give reason: We should use public transport or cycle for short trips.", model: "Vehicles burn petrol and diesel, which come from petroleum, a non-renewable fuel. A shared bus or a bicycle uses much less fuel per person. This saves fuel for the future and also reduces air pollution.", keys: ["petrol", "non-renewable", "less fuel", "saves", "pollution"] }
    ],
    short: [
      { q: "Differentiate between renewable and non-renewable resources, with two examples of each.", model: "Renewable resources are replaced by nature in a short time and will not run out if used wisely; examples: sunlight, wind. Non-renewable resources are limited in stock and take millions of years to form; examples: coal, petroleum.", keys: ["short time", "sunlight", "wind", "limited", "coal", "petroleum"] },
      { q: "List four ways in which a family can save water at home.", model: "1. Close the tap while brushing teeth. 2. Use a bucket instead of a shower. 3. Get leaking taps repaired. 4. Reuse water from washing vegetables to water plants. Rainwater can also be collected.", keys: ["tap", "bucket", "leaking", "reuse", "rainwater"] }
    ],
    explain: { q: "Explain in your own words what sustainable use of resources means, with two examples.", model: "Sustainable use means using natural resources carefully so that we meet our needs today and enough is left for future generations. For example, planting new trees when some are cut, and using solar panels for electricity instead of depending only on coal. We should also reduce, reuse and recycle things so that resources last longer.", keys: ["carefully", "future generations", "planting", "solar", "reduce", "recycle"] }
  },
  game: {
    type: "sort",
    title: "Sort It: renewable or not",
    intro: "The Glitchling has emptied the Bureau's treasure chest onto the floor. Sort each treasure into the right bin before it runs off with the fuels.",
    bins: ["Renewable", "Non-renewable"],
    items: [
      { t: "Sunlight", bin: 0 },
      { t: "Coal", bin: 1 },
      { t: "Wind", bin: 0 },
      { t: "Petrol", bin: 1 },
      { t: "Flowing river water", bin: 0 },
      { t: "Natural gas", bin: 1 },
      { t: "Wood from replanted forests", bin: 0 },
      { t: "Diesel", bin: 1 },
      { t: "Biogas from cow dung", bin: 0 },
      { t: "Iron ore", bin: 1 }
    ]
  },
  quiz: [
    { q: "Which of these is a renewable resource?", o: ["Coal", "Wind", "Petroleum", "Natural gas"], a: 1, e: "Wind keeps blowing and is not used up." },
    { q: "Fossil fuels were formed from", o: ["the remains of plants and animals buried long ago", "rocks melted by the Sun", "rainwater stored underground", "sea salt"], a: 0, e: "Buried remains changed slowly into coal, petroleum and natural gas over millions of years." },
    { q: "Which of these is a fossil fuel?", o: ["Solar energy", "Wind", "Wood", "Coal"], a: 3, e: "Coal is a fossil fuel; wood comes from trees that are alive today." },
    { q: "Using resources so that future generations also have enough is called", o: ["wastage", "pollution", "sustainable use", "mining"], a: 2, e: "Sustainable use means using resources wisely, keeping the future in mind." },
    { q: "Petrol and diesel are obtained from", o: ["coal", "natural gas", "biogas", "petroleum"], a: 3, e: "Petroleum is refined to make petrol, diesel and kerosene." },
    { q: "Why is water called a renewable resource even though clean water can become scarce?", o: ["It is refilled by the water cycle, but pollution and overuse can make clean water scarce", "It never gets polluted", "It is made in factories", "It is found only in oceans"], a: 0, e: "The water cycle refills water, but we must not waste or pollute it." },
    { q: "Which action saves a non-renewable resource?", o: ["Leaving lights on all night", "Using a solar water heater", "Driving a car for a 200 m trip", "Burning more coal"], a: 1, e: "A solar heater uses sunlight instead of electricity made from coal or gas." },
    { q: "A city gets most of its electricity from a coal power plant. How does switching off unused fans help?", o: ["Fans make coal", "Less coal needs to be burnt at the power plant", "Coal becomes renewable", "Fans run on wind energy"], a: 1, e: "Saving electricity means less coal is burnt to produce it." }
  ],
  home: {
    kit: ["A 1-litre bottle or a mug to estimate amounts", "A notebook with a table", "A pencil", "Help from family members"],
    steps: [
      "Make a table with three columns: activity, number of times, litres used.",
      "Ask family members to tell you each time they use water for bathing, brushing, cooking, washing and cleaning during one day.",
      "Estimate the litres by counting buckets or mugs; check how many litres your bucket holds using the 1-litre bottle.",
      "Add up the total litres used by the family in the day.",
      "Circle two activities where water was wasted and write one way to save water in each."
    ],
    safety: "Do not climb onto or open water tanks; ask an adult if you need to check a tank or a water meter.",
    record: "Aim: to find how much water my family uses in one day. What I did: a one-day water-use audit. What I saw: my table and the total in litres. What I learnt: two ways my family can save water, and why saving resources matters."
  },
  teacher: {
    flow: "Case 0–5: ask whether petrol is made in a factory or comes from the ground. Clue hunt 5–17: draw a two-column chart of renewable and non-renewable resources. Lab 17–27: ask students to predict before the 100-year slider. Strike 27–32: link electricity at home to coal. Writing desk 32–45: model the non-renewable give-reason answer. Game and quiz 45–55. Notebook 55–60: explain how to estimate litres using a bucket.",
    watch: "Students think petrol is made in factories from nothing; explain that it is refined from petroleum dug out of the ground. They think renewable means 'can never be harmed'. They call wood a fossil fuel.",
    marking: "Give reason: 1 mark for 'formed from remains over millions of years', 1 mark for 'limited stock that cannot be replaced quickly'. Short answers: 1 mark for the difference and 1 mark for correct examples; half a mark for each water-saving way. Explain: 1 mark for the meaning, 1 mark each for two examples."
  }
},
{
  day: 14,
  case: "The Case of the Wandering Stars",
  topic: "Beyond Earth",
  v: "vyomu",
  cmd: "Vyomu, use Star Twinkle!",
  myth: "The Sun is not a star",
  hook: [
    "On the terrace of his grandparents' house in a village in Madhya Pradesh, far from city lights, Kabir sees thousands of stars. His cousin points out that the stars seem to slide across the sky during the night and insists that the Sun is something completely different, not a star.",
    "Jugnu lights the portal and a sparkling Glitchling flickers out, declaring that the Sun is not a star. Is the Sun a star, and why do the stars seem to wander across the night sky?"
  ],
  predict: {
    q: "Why can we not see other stars during the daytime?",
    o: ["Stars disappear during the day", "The bright sunlight in the sky hides their much fainter light", "Stars move to the other side of the Earth", "Stars are formed only at night"],
    a: 1,
    e: [
      "No. Stars are still in the sky during the day.",
      "Correct. The Sun lights up the whole sky so brightly that the faint light of distant stars cannot be seen.",
      "No. Stars are all around the Earth, day and night.",
      "No. Stars last for millions to billions of years; they are not formed every night."
    ]
  },
  clues: [
    { h: "Clue 1: The Sun is a star", t: "Stars are huge, very hot balls of glowing gases that make their own heat and light. The Sun is a medium-sized star; it looks big and bright only because it is the nearest star to Earth, about 15 crore km away." },
    { h: "Clue 2: Day and night", t: "Earth spins on its axis from west to east once in about 24 hours; this is called rotation. The half facing the Sun has day and the other half has night, which is also why the Sun and the stars seem to move from east to west across the sky." },
    { h: "Clue 3: Moon, planets and the solar system", t: "The Moon has no light of its own; it shines by reflecting sunlight and goes round Earth about once a month. The Sun, the eight planets (Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune), their moons, asteroids and comets together form the solar system." },
    { h: "Clue 4: Reading the night sky", t: "A group of stars that forms a recognisable pattern is a constellation, such as Saptarishi (part of Ursa Major) and Orion (Mriga). The Pole Star (Dhruva tara) stays almost fixed in the northern sky and helps us find north. Planets slowly change their position among the stars, which is why ancient sky watchers called them wanderers." }
  ],
  lab: {
    type: "moon3d",
    title: "Star Twinkle Lab: Sun, Earth and Moon",
    aim: "To see that the Sun is a star, that Earth's rotation causes day and night, and that the Moon shines by reflecting sunlight as it goes round Earth.",
    tasks: [
      "Press Star Map and find the Sun among the stars: it is a star too, simply the one nearest to Earth.",
      "Move the slider to spin the Earth and watch a place move from the sunlit half (day) into the dark half (night).",
      "Press Orbit Ring and move the slider to send the Moon round the Earth; notice that only the half of the Moon facing the Sun is ever lit, because the Moon only reflects sunlight.",
      "Find the Moon position where its lit half faces away from Earth (Amavasya) and the position where its lit half faces Earth fully (Purnima)."
    ],
    result: "The Sun is a star that makes its own light; Earth's rotation causes day and night, and the Moon, which has no light of its own, goes round Earth and shines by reflecting sunlight."
  },
  strike: {
    bust: "Myth busted: the Sun is a star, the nearest one to Earth, which is why it looks so much bigger and brighter than the stars we see at night.",
    connect: "The sunlight warming your balcony left the Sun about 8 minutes ago and travelled about 15 crore km to reach you."
  },
  write: {
    reasons: [
      { q: "Give reason: The Sun looks much bigger and brighter than other stars.", model: "The Sun is a star like the others we see at night. It is the nearest star to Earth, about 15 crore km away, while other stars are lakhs of times farther away. Because it is so close, it looks much bigger and brighter.", keys: ["star", "nearest", "15 crore", "farther", "bigger", "brighter"] },
      { q: "Give reason: Stars appear to move from east to west across the night sky.", model: "The stars do not really move across the sky in one night. The Earth rotates on its axis from west to east. Because we are on the spinning Earth, the stars appear to move the opposite way, from east to west.", keys: ["earth rotates", "west to east", "appear", "opposite", "east to west"] }
    ],
    short: [
      { q: "Differentiate between a star and a planet (any two points).", model: "Star: a huge ball of hot gases that glows and makes its own light and heat; stars usually twinkle. Planet: has no light of its own and shines by reflecting the light of a star; planets usually do not twinkle and they go round a star.", keys: ["own light", "hot gases", "reflect", "twinkle", "go round"] },
      { q: "What is a constellation? Name two constellations.", model: "A constellation is a group of stars that seems to form a recognisable pattern or shape in the night sky. Examples: Saptarishi (part of Ursa Major, the Great Bear) and Orion (Mriga).", keys: ["group of stars", "pattern", "saptarishi", "orion", "ursa major"] }
    ],
    explain: { q: "Draw a diagram and explain in your own words how day and night happen on Earth.", model: "Draw the Sun on one side and the Earth as a circle with its axis, shading the half that faces away from the Sun. The Earth rotates on its axis once in about 24 hours. The half facing the Sun gets sunlight and has day, while the other half is dark and has night. As the Earth spins, every place moves from day into night and back again.", keys: ["rotates", "axis", "24 hours", "facing the sun", "day", "night"] }
  },
  game: {
    type: "oddone",
    title: "Odd One Out",
    intro: "The Glitchling has slipped an impostor into each group of sky objects. Spot the odd one out in every round.",
    rounds: [
      { o: ["Moon", "Sirius", "Pole Star", "Sun"], a: 0, why: "The Moon is Earth's natural satellite; the others are stars that make their own light." },
      { o: ["Mars", "Saptarishi", "Jupiter", "Venus"], a: 1, why: "Saptarishi is a group of stars; the others are planets." },
      { o: ["Orion", "Ursa Major", "Cassiopeia", "Saturn"], a: 3, why: "Saturn is a planet; the others are constellations." },
      { o: ["Chandrayaan-3", "Aditya-L1", "Moon", "Mangalyaan"], a: 2, why: "The Moon is a natural satellite; the others are Indian spacecraft." },
      { o: ["Makes its own light", "Reflects sunlight", "Twinkles", "Very hot glowing gases"], a: 1, why: "Reflecting sunlight describes planets and the Moon; the others describe stars." }
    ]
  },
  quiz: [
    { q: "The Sun is a", o: ["planet", "star", "satellite", "comet"], a: 1, e: "The Sun is a star that makes its own heat and light." },
    { q: "Day and night are caused by", o: ["the Earth's rotation on its axis", "the Moon going round the Earth", "clouds covering the Sun", "the Sun going round the Earth"], a: 0, e: "As the Earth spins, each place faces towards and then away from the Sun." },
    { q: "The Moon shines because it", o: ["burns like a fire", "makes its own light", "reflects sunlight", "is a star"], a: 2, e: "The Moon has no light of its own." },
    { q: "How many planets are there in our solar system?", o: ["Seven", "Nine", "Ten", "Eight"], a: 3, e: "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune." },
    { q: "The star that helps us find the north direction is the", o: ["Sun", "Sirius", "Pole Star", "Morning Star"], a: 2, e: "The Pole Star stays almost fixed above the north." },
    { q: "On the night of Amavasya we cannot see the Moon because", o: ["the Moon is destroyed", "its sunlit half faces away from the Earth", "the Earth's shadow covers it completely", "it stops reflecting light"], a: 1, e: "The lit half points away from us, so the side facing Earth is dark." },
    { q: "Meher sees a bright point that does not twinkle and slowly changes its position among the stars over several weeks. It is most likely", o: ["a star", "a constellation", "a planet", "the Pole Star"], a: 2, e: "Planets shine steadily and slowly wander among the background stars." },
    { q: "Sunlight takes about 8 minutes to reach Earth. What does this tell us?", o: ["The Sun is very far away", "The Sun is very close", "Light does not need time to travel", "The Sun is behind the Moon"], a: 0, e: "Even light, the fastest thing known, needs about 8 minutes to cover about 15 crore km." }
  ],
  home: {
    kit: ["A clear night sky away from bright lights", "An empty paper cup or a cardboard tube", "Black paper", "A rubber band", "A pin (used with an adult)", "A torch"],
    steps: [
      "Draw the star pattern of Saptarishi or Orion on a circle of black paper.",
      "With an adult, poke a small hole through each star dot using the pin.",
      "Fix the paper over the open end of the cup or tube with a rubber band.",
      "In a dark room, shine a torch through it onto a wall to see your constellation.",
      "On a clear night, look for the same pattern in the real sky and note the direction and the time."
    ],
    safety: "Use the pin only with an adult, go stargazing on a terrace only with an adult and away from the edges, and never look directly at the Sun.",
    record: "Aim: to make a constellation viewer and find a constellation in the sky. What I did: made a pinhole viewer and went stargazing. What I saw: a drawing of the pattern I found, with the direction and time. What I learnt: why the stars seemed to move if I looked again an hour later."
  },
  teacher: {
    flow: "Case 0–5: ask students to vote on whether the Sun is a star. Clue hunt 5–17: show the Sun beside other stars and discuss distance. Lab 17–27: let students drive the rotation and Moon tasks in pairs. Strike 27–32. Writing desk 32–45: model the Sun give-reason answer with the distance figure. Game and quiz 45–55. Notebook 55–60: demonstrate the pinhole viewer.",
    watch: "Students think the Sun goes round the Earth to cause day and night. They think the Moon makes its own light. They believe Amavasya happens because the Earth's shadow covers the Moon, which confuses phases with eclipses.",
    marking: "Give reason: 1 mark for 'the Sun is a star', 1 mark for 'it is the nearest star, so it looks bigger and brighter'. Short answers: 1 mark for each correct difference, 1 mark for the definition and 1 for examples. Explain: 1 mark for a labelled diagram, 1 mark for rotation in 24 hours, 1 mark for the sunlit half having day."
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
    "Lord Bhram is furious that fourteen of his Glitchlings have been busted. He throws open the Myth Vault and sends every Glitchling at the VEDYA Bureau at once, filling the halls with old myths.",
    "Jugnu turns its Spotlight on the whole team: Chief Anvesha, Kabir, Meher and Ishaan, with all their Vedyon partners, must crack every case one last time to protect the Bureau for good."
  ],
  recap: [
    { h: "Day 1: Detective method", t: "Science happens everywhere: observe, question, predict, test fairly by changing one thing, repeat and conclude." },
    { h: "Days 2, 3 and 12: Living things and food", t: "Net veins usually go with taproots and parallel veins with fibrous roots; iodine shows starch and a translucent paper patch shows fat; seeds are living and germinate with water, air and warmth." },
    { h: "Days 4 and 6: Magnets and measuring", t: "Magnets attract only iron, nickel and cobalt and rest north–south; exact measuring needs standard units like the metre and the correct method." },
    { h: "Days 7 and 11: Materials and mixtures", t: "Materials are transparent, translucent or opaque, and floating depends on material, not just weight; mixtures are separated by handpicking, winnowing, sieving, filtration and evaporation." },
    { h: "Days 8 and 9: Temperature and water", t: "Thermometers, not hands, measure temperature; water evaporates at all temperatures and condenses on cooling, driving the water cycle." },
    { h: "Days 13 and 14: Resources and the sky", t: "Coal and petroleum are non-renewable and must be saved; the Sun is our nearest star, Earth's rotation gives day and night and the Moon reflects sunlight." }
  ],
  game: { type: "battle", title: "Grand Vedyon Battle: The Bureau Mystery", intro: "Every Glitchling from all fourteen cases attacks at once. Answer questions from the whole course to power up all your Vedyons and seal the Myth Vault for ever." },
  write: {
    reasons: [
      { q: "Give reason: Sawdust and iron filings can be separated using a magnet.", model: "Iron is a magnetic material, so a magnet attracts iron filings. Sawdust is made of wood, which is non-magnetic. When a magnet is moved over the mixture, only the iron filings stick to it and the sawdust is left behind.", keys: ["iron", "magnetic", "attracts", "sawdust", "non-magnetic"] },
      { q: "Give reason: A wet towel spread out on a line dries faster than a folded one.", model: "A towel dries by evaporation from its surface. A spread-out towel has a larger surface area exposed to the air. So more water evaporates at the same time and it dries faster.", keys: ["evaporation", "surface area", "larger", "air", "faster"] },
      { q: "Give reason: We should not depend only on petrol and diesel for transport.", model: "Petrol and diesel come from petroleum, a non-renewable fossil fuel with a limited stock. Burning them also pollutes the air. Using public transport, cycles and cleaner options saves these fuels and keeps the air cleaner.", keys: ["petroleum", "non-renewable", "limited", "pollutes", "saves"] }
    ],
    short: [
      { q: "Name the instrument or method used for: (a) measuring a fever (b) separating husk from grain (c) finding direction (d) testing a food for starch.", model: "(a) Clinical thermometer. (b) Winnowing. (c) Magnetic compass. (d) Iodine test, which gives a blue-black colour.", keys: ["clinical thermometer", "winnowing", "compass", "iodine"] },
      { q: "Differentiate between (a) transparent and translucent materials (b) evaporation and condensation.", model: "(a) Transparent materials let almost all light pass, so we see clearly through them; translucent materials let only some light pass, so things look blurred. (b) Evaporation is the change of liquid water into vapour; condensation is the change of water vapour back into liquid on cooling.", keys: ["all light", "some light", "blurred", "liquid", "vapour", "cooling"] }
    ],
    explain: { q: "Write a complete observation report on any one experiment you did in this course (for example the float-or-sink test, the moong germination test or the salt rescue).", model: "Aim: to find whether moong seeds need water to germinate. What I did: kept ten seeds on wet cotton and ten on dry cotton side by side in the same room for five days, changing only the water. What I saw: seeds on wet cotton swelled on day 1, showed roots on day 2 and leaves by day 5, while dry seeds did not change. What I learnt: seeds are living and need water to germinate; I would repeat the test to make sure the result is reliable.", keys: ["aim", "what i did", "what i saw", "what i learnt", "repeat"] }
  },
  quiz: [
    { q: "A good prediction is", o: ["a guess made after seeing the result", "a sensible guess that can be tested", "the final conclusion", "a measurement"], a: 1, e: "Predictions are made before testing and must be possible to check." },
    { q: "Which plant has parallel venation and fibrous roots?", o: ["Maize", "Mango", "Mustard", "Hibiscus"], a: 0, e: "Maize has parallel veins and a bunch of fibrous roots." },
    { q: "Which food will turn blue-black with iodine?", o: ["Boiled rice", "Ghee", "Cooking oil", "Plain water"], a: 0, e: "Rice is rich in starch." },
    { q: "Anaemia is caused by a lack of", o: ["vitamin C", "iodine", "vitamin D", "iron"], a: 3, e: "Iron is needed to make healthy blood." },
    { q: "Which metal is not attracted by a magnet?", o: ["Iron", "Nickel", "Cobalt", "Copper"], a: 3, e: "Copper is a non-magnetic metal." },
    { q: "When the north pole of one magnet is brought near the north pole of another, they", o: ["attract", "repel", "stick together", "lose their magnetism"], a: 1, e: "Like poles repel each other." },
    { q: "How many centimetres are there in 1.5 m?", o: ["15", "1500", "150", "0.15"], a: 2, e: "1.5 × 100 = 150 cm." },
    { q: "The to-and-fro motion of a pendulum is", o: ["periodic motion", "linear motion", "circular motion", "random motion"], a: 0, e: "It repeats itself after a fixed interval of time." },
    { q: "Which material is correctly matched with how it lets light through?", o: ["Wood – transparent", "Frosted glass – translucent", "Clear glass – opaque", "Butter paper – transparent"], a: 1, e: "Frosted glass lets some light through and makes things look blurred." },
    { q: "A large piece of wood floats while a small pebble sinks because", o: ["the pebble is bigger", "wood is always heavier", "pebbles are magnetic", "floating depends on the material, not just weight"], a: 3, e: "Wood is light for its size; stone is heavy for its size." },
    { q: "The range of a clinical thermometer is", o: ["−10 °C to 110 °C", "35 °C to 42 °C", "0 °C to 100 °C", "37 °C to 50 °C"], a: 1, e: "Body temperatures fall within this narrow range." },
    { q: "Pure water freezes at", o: ["0 °C", "37 °C", "100 °C", "−37 °C"], a: 0, e: "Water freezes and ice melts at 0 °C." },
    { q: "Which change takes place when a wet floor dries after mopping?", o: ["Condensation", "Melting", "Evaporation", "Freezing"], a: 2, e: "The water changes into vapour without boiling." },
    { q: "Which method uses paper to separate tiny insoluble particles from a liquid?", o: ["Sieving", "Winnowing", "Threshing", "Filtration"], a: 3, e: "Filter paper holds back insoluble particles and lets the liquid pass." },
    { q: "Salt is obtained from seawater by", o: ["filtration", "sieving", "evaporation", "handpicking"], a: 2, e: "The sun evaporates the water in salt pans." },
    { q: "Which sign of life does a germinating seed show?", o: ["It grows", "It melts", "It shines", "It is magnetic"], a: 0, e: "Growth is a sign of life." },
    { q: "Which of these is a non-renewable resource?", o: ["Sunlight", "Wind", "Natural gas", "Flowing water"], a: 2, e: "Natural gas is a fossil fuel with limited stock." },
    { q: "Which of these is a star?", o: ["Moon", "Mars", "Sun", "Earth"], a: 2, e: "The Sun is the star nearest to Earth." },
    { q: "The Pole Star is useful because it", o: ["gives us sunlight", "stays almost fixed in the northern sky", "is the brightest planet", "causes day and night"], a: 1, e: "It helps travellers find the north direction at night." },
    { q: "Which of these happens because the Earth rotates on its axis?", o: ["Seasons", "Phases of the Moon", "Eclipses", "Day and night"], a: 3, e: "Rotation turns each place towards and away from the Sun." }
  ],
  teacher: {
    flow: "Case 0–5: read Lord Bhram's final attack and show the Glitchling gallery. Recap cards 5–15: one card per group, each group teaches the class. Grand Vedyon Battle 15–30. Writing desk 30–40: three give-reason questions and the observation report. Final test 40–55: twenty questions, timed. Certificates and progress report 55–60: present the detective certificates and share each student's report with parents.",
    watch: "Watch for the course's most stubborn myths returning: all metals are magnetic, heavy things sink, water must boil to evaporate, the Sun goes round the Earth. Check that observation reports have all four parts. Check unit conversions for multiply-or-divide errors.",
    marking: "Give reason: 2 marks each, 1 mark per correct scientific point. Short answers: 1 mark for each correct name or difference. Explain: 1 mark each for aim, method with one change, observations, conclusion and the idea of repeating. Final test: 1 mark per question; report the score out of 20 along with the writing desk score."
  }
}
];
