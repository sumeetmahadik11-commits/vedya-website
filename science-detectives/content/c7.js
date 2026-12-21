window.SDC = window.SDC || {};
window.SDC[7] = [
// ---------- DAY 1 ----------
{
  day: 1,
  case: "The Case of the Colour-Changing Tea",
  topic: "Exploring Substances: Acidic, Basic and Neutral",
  v: "ionu",
  cmd: "Ionu, use Litmus Shield!",
  myth: "Every sour thing is a dangerous acid",
  hook: [
    "At a Sunday get-together in Ishaan's colony, an aunt pours a cup of bright blue aparajita (butterfly pea) flower tea and squeezes in some lemon and the tea turns purple-pink in seconds, and the younger cousins scream that the lemon has poisoned the cup.",
    "Jugnu flashes open the case portal and a Glitchling whispers through it: every sour thing is a dangerous acid. Detectives, why did the tea change colour, and is a sour lemon really something to fear?"
  ],
  predict: {
    q: "What do you think made the blue tea turn purple-pink?",
    o: ["The lemon juice burnt the tea leaves", "The tea got colder", "The flower colour reacts to the acid in lemon", "Lemon juice is a blue dye"],
    a: 2,
    e: [
      "No. Lemon juice cannot burn anything; it is a weak, safe food acid.",
      "No. Cooling does not change the colour of the tea.",
      "Correct. The blue flower colour is a natural indicator that changes colour in an acid.",
      "No. Lemon juice is pale yellow, and adding a blue dye would not make the tea pink."
    ]
  },
  clues: [
    { h: "Clue 1: Acids taste sour", t: "Lemon juice (citric acid), vinegar (acetic acid), curd (lactic acid) and tamarind (tartaric acid) taste sour because they contain acids. These food acids are weak and safe; only strong laboratory acids are dangerous." },
    { h: "Clue 2: Bases feel soapy", t: "Bases usually taste bitter and feel slippery or soapy. Baking soda, soap solution, lime water and milk of magnesia are basic. We never taste or touch unknown chemicals to test them." },
    { h: "Clue 3: Indicators reveal the truth", t: "An indicator changes colour in an acid or a base. Litmus, made from lichens, turns blue litmus red in an acid and red litmus blue in a base. Turmeric turns red in a base, and china rose turns dark pink in an acid and green in a base." },
    { h: "Clue 4: Neutral means no change", t: "Substances that are neither acidic nor basic are neutral, like pure water, sugar solution and common salt solution. They do not change the colour of red or blue litmus." }
  ],
  lab: {
    type: "bench",
    title: "Litmus Shield Test Lab",
    aim: "To find out whether household solutions are acidic, basic or neutral using litmus and turmeric.",
    materials: ["Purple litmus solution", "Test tubes", "Lemon juice", "Soap solution", "Sugar solution", "Turmeric solution", "Dropper"],
    safety: "Never taste any test liquid; use a dropper and wash your hands after the lab.",
    vessel: "tube",
    start: { color: "#7b5ea7", level: 0.45, solid: null, label: "Purple litmus solution", temp: null },
    steps: [
      { b: "Add lemon juice", fx: { color: "#e0413a", label: "Lemon juice: acidic" }, obs: "The purple litmus turns red. Lemon juice is acidic." },
      { b: "Test soap solution in a fresh tube", fx: { color: "#2f5fd0", label: "Soap solution: basic" }, obs: "In a fresh tube of litmus, soap solution turns it blue. Soap solution is basic." },
      { b: "Test sugar solution in a fresh tube", fx: { color: "#7b5ea7", label: "Sugar solution: neutral" }, obs: "The litmus stays purple. Sugar solution is neutral." },
      { b: "Test turmeric solution with soap", fx: { color: "#b3261e", label: "Turmeric turns red" }, obs: "Yellow turmeric solution turns red with soap solution, because soap is basic." }
    ],
    result: "Acids turn litmus red, bases turn litmus blue and turmeric red, and neutral substances cause no colour change."
  },
  strike: {
    bust: "Myth busted: Many sour things contain weak, safe food acids, and only strong laboratory acids are dangerous.",
    connect: "The lemon in your nimbu pani, the curd in your raita and the tamarind in your sambar are all acids you eat safely every day."
  },
  write: {
    reasons: [
      {
        q: "Give reason: A turmeric stain on a white cloth turns red when it is washed with soap.",
        model: "Turmeric is a natural indicator. Soap solution is basic in nature. Turmeric turns red in a basic solution, so the yellow stain turns red when soap is applied.",
        keys: ["turmeric", "indicator", "soap", "basic", "red"]
      },
      {
        q: "Give reason: We should never taste a substance to find out whether it is an acid or a base.",
        model: "Some acids and bases are strong and can burn or harm the mouth and body. Unknown substances may also be poisonous. So we use indicators like litmus to test them safely.",
        keys: ["strong", "harm", "poisonous", "indicator", "safely"]
      }
    ],
    short: [
      {
        q: "Differentiate between acids and bases (any two points).",
        model: "Acids taste sour, while bases taste bitter and feel soapy. Acids turn blue litmus red, while bases turn red litmus blue. Example: lemon juice is an acid; baking soda is a base.",
        keys: ["sour", "bitter", "soapy", "blue litmus red", "red litmus blue"]
      },
      {
        q: "Name two natural indicators and state the colour each shows in a basic solution.",
        model: "Turmeric turns red in a basic solution. China rose indicator turns green in a basic solution. (Red cabbage juice also turns green in a base.)",
        keys: ["turmeric", "red", "china rose", "green", "basic"]
      }
    ],
    explain: {
      q: "Write the observation report: testing lemon juice, soap solution and sugar solution with red and blue litmus paper.",
      model: "Aim: To classify three solutions as acidic, basic or neutral. What I did: I put a drop of each solution on red and blue litmus paper. What I saw: lemon juice turned blue litmus red; soap solution turned red litmus blue; sugar solution changed neither. What I learnt: lemon juice is acidic, soap solution is basic and sugar solution is neutral.",
      keys: ["aim", "blue litmus red", "red litmus blue", "no change", "neutral"]
    }
  },
  game: {
    type: "sort",
    title: "Colour Detective",
    intro: "The Glitchling peeled the labels off every bottle in the lab; read the indicator clues and sort each one back into the right shelf.",
    bins: ["Acidic", "Basic", "Neutral"],
    items: [
      { t: "Lemon juice", bin: 0 },
      { t: "Soap solution", bin: 1 },
      { t: "Sugar solution", bin: 2 },
      { t: "Vinegar", bin: 0 },
      { t: "Lime water", bin: 1 },
      { t: "Common salt solution", bin: 2 },
      { t: "Tamarind water", bin: 0 },
      { t: "Baking soda solution", bin: 1 },
      { t: "Pure water", bin: 2 },
      { t: "Milk of magnesia", bin: 1 }
    ]
  },
  quiz: [
    { q: "Which acid is found in curd?", o: ["Citric acid", "Acetic acid", "Lactic acid", "Tartaric acid"], a: 2, e: "Curd contains lactic acid, which gives it a sour taste." },
    { q: "Litmus is obtained from:", o: ["Lichens", "Turmeric roots", "China rose petals", "Red cabbage"], a: 0, e: "Litmus is a natural dye extracted from lichens." },
    { q: "A basic solution turns red litmus:", o: ["Yellow", "Colourless", "Green", "Blue"], a: 3, e: "Bases turn red litmus blue." },
    { q: "Sugar dissolved in water is:", o: ["Acidic", "Neutral", "Basic", "Strongly acidic"], a: 1, e: "Sugar solution does not change the colour of red or blue litmus, so it is neutral." },
    { q: "China rose indicator in a basic solution turns:", o: ["Dark pink", "Blue", "Green", "Red"], a: 2, e: "China rose indicator turns green in bases and dark pink (magenta) in acids." },
    { q: "Solution P turns turmeric red but does not change blue litmus. Solution P is:", o: ["Basic", "Acidic", "Neutral", "Pure water"], a: 0, e: "Turning turmeric red shows a base; a base also leaves blue litmus blue." },
    { q: "A liquid leaves red litmus red and blue litmus blue. The liquid could be:", o: ["Vinegar", "Soap solution", "Lime water", "Common salt solution"], a: 3, e: "No change in either litmus means the liquid is neutral, like salt solution." },
    { q: "Red cabbage juice turns pinkish-red in liquid Q. Liquid Q is most likely:", o: ["Baking soda solution", "Lemon juice", "Soap solution", "Milk of magnesia"], a: 1, e: "Red cabbage indicator turns red or pink in acids such as lemon juice." }
  ],
  home: {
    kit: ["Turmeric powder", "White paper or blotting paper", "Soap and water", "Half a red cabbage", "Hot water", "Lemon juice", "Vinegar", "Baking soda", "Three small glasses"],
    steps: [
      "Make a thick paste of turmeric with a little water, spread it on white paper and let it dry, then cut it into strips.",
      "Put a drop of soap solution on a turmeric strip and watch its colour.",
      "With an adult, chop the red cabbage, soak it in hot water for 15 minutes and strain out the purple juice.",
      "Pour a little purple juice into three glasses and add lemon juice to one, vinegar to the second and baking soda solution to the third.",
      "Compare the colours and decide which liquids are acidic and which are basic."
    ],
    safety: "Use the knife and hot water only with an adult, never taste any test liquid, and wash your hands afterwards.",
    record: "Observation report: aim, what I did, a colour table for turmeric paper and red cabbage juice with each liquid, and what I learnt about which liquids are acidic or basic."
  },
  teacher: {
    flow: "Case 0–5: show the aparajita tea colour change as a mystery. Clue hunt 5–17: one clue every 3 minutes, ask students to name sour and soapy foods at home. Lab 17–27: run the four bench steps and have students predict each colour first. Strike 27–32: bust the myth and connect to food acids. Writing desk 32–45: model the turmeric reason, students write the second. Game and quiz 45–55. Notebook 55–60: explain the home kit.",
    watch: "Students think all acids are dangerous, or that tasting is a fair test. They mix up which litmus changes in which substance (acid turns blue to red, base turns red to blue). Some think neutral substances turn litmus purple or white.",
    marking: "Give-reason answers: 1 mark for naming turmeric as an indicator, 1 mark for stating soap is basic and the red colour. Short answers: 1 mark per correct point with an example. Observation report: 1 mark each for aim, observations and conclusion."
  }
},
// ---------- DAY 2 ----------
{
  day: 2,
  case: "The Case of the Ant Bite",
  topic: "Neutralisation in daily life",
  v: "ionyx",
  cmd: "Ionyx, use Neutralise Wave!",
  myth: "Mixing an acid and a base makes something stronger",
  hook: [
    "During a school garden clean-up, Ishaan's friend gets bitten by red ants and the bite stings and burns. The gardener calmly rubs a paste of baking soda on it, and within minutes the pain begins to fade.",
    "Jugnu opens the portal and a Glitchling spreads a rumour: mixing an acid and a base makes something even stronger and more dangerous. Detectives, what really happens when an acid meets a base?"
  ],
  predict: {
    q: "What happens when an acid and a base are mixed in the right amounts?",
    o: ["The mixture becomes a stronger acid", "They cancel each other and form salt and water", "A poisonous gas is always formed", "Nothing at all happens"],
    a: 1,
    e: [
      "No. The acid gets used up, so the mixture becomes less acidic, not more.",
      "Correct. This is neutralisation: the acid and base cancel each other's effect and form a salt and water.",
      "No. Neutralisation in daily life, like treating an ant bite, does not make poisonous gas.",
      "No. A reaction does happen; the mixture even becomes slightly warm."
    ]
  },
  clues: [
    { h: "Clue 1: Acid plus base", t: "When an acid reacts with a base, they cancel each other's effect. This reaction is called neutralisation. Word equation: acid + base → salt + water." },
    { h: "Clue 2: Heat is released", t: "Neutralisation gives out heat, so the mixture becomes slightly warm. Detectives can feel this by touching the outside of the test tube." },
    { h: "Clue 3: The pink signal", t: "Phenolphthalein is an indicator that is colourless in acidic and neutral solutions but turns pink in basic solutions. When acid is added slowly to a pink basic solution, the pink fades once the base is used up." },
    { h: "Clue 4: Neutralisation around us", t: "An ant sting injects formic acid, so a base such as baking soda soothes it. Antacids like milk of magnesia neutralise extra stomach acid, acidic soil is treated with slaked lime, and acidic factory waste is neutralised before it is released into rivers." }
  ],
  lab: {
    type: "bench",
    title: "Neutralise Wave Flask",
    aim: "To observe neutralisation between dilute hydrochloric acid and sodium hydroxide solution using phenolphthalein.",
    materials: ["Conical flask", "Dilute hydrochloric acid", "Dilute sodium hydroxide solution", "Phenolphthalein", "Dropper", "Thermometer"],
    safety: "Teacher demonstration only: wear goggles and gloves, use only dilute solutions, and wash any splash with plenty of water.",
    vessel: "flask",
    start: { color: "#e8eef9", level: 0.35, solid: null, label: "Dilute hydrochloric acid", temp: 25 },
    steps: [
      { b: "Add two drops of phenolphthalein", fx: { label: "Still colourless" }, obs: "The solution stays colourless because it is acidic." },
      { b: "Add sodium hydroxide drop by drop", fx: { level: 0.45, color: "#f3e4ee", label: "Pink flashes and fades", temp: 27 }, obs: "A pink colour appears where each drop falls but disappears on swirling, so acid is still left in the flask." },
      { b: "Add one more drop and swirl", fx: { level: 0.5, color: "#ffd1e8", label: "Faint pink stays", temp: 29 }, obs: "A faint pink colour now stays. All the acid has just been used up, and the flask feels warm because heat is released." },
      { b: "Add a few drops of acid", fx: { color: "#e8eef9", label: "Colourless again", temp: 29 }, obs: "The pink colour disappears again because a little extra acid is now present." }
    ],
    result: "An acid and a base neutralise each other to form salt and water, giving out heat, and phenolphthalein shows the change from acidic to basic."
  },
  strike: {
    bust: "Myth busted: An acid and a base cancel each other's effect in neutralisation, forming a salt and water instead of something stronger.",
    connect: "Every time someone takes an antacid for acidity or rubs baking soda on an ant bite, neutralisation is at work."
  },
  write: {
    reasons: [
      {
        q: "Give reason: Baking soda is applied to the skin after an ant bite.",
        model: "An ant bite injects formic acid into the skin, which causes pain and burning. Baking soda is basic in nature. It neutralises the formic acid and gives relief.",
        keys: ["formic acid", "baking soda", "basic", "neutralises", "relief"]
      },
      {
        q: "Give reason: Farmers add slaked lime to acidic soil.",
        model: "Most crops do not grow well in soil that is too acidic. Slaked lime (calcium hydroxide) is a base. It neutralises the extra acid and makes the soil suitable for plants.",
        keys: ["acidic soil", "slaked lime", "base", "neutralises", "plants"]
      }
    ],
    short: [
      {
        q: "What is neutralisation? Write its word equation.",
        model: "The reaction between an acid and a base in which they cancel each other's effect is called neutralisation. Acid + base → salt + water. Heat is given out in this reaction.",
        keys: ["acid", "base", "salt", "water", "heat"]
      },
      {
        q: "State the colour of phenolphthalein in an acidic, a basic and a neutral solution.",
        model: "Acidic solution: colourless. Basic solution: pink. Neutral solution: colourless.",
        keys: ["acidic", "colourless", "basic", "pink", "neutral"]
      }
    ],
    explain: {
      q: "Explain in your own words why we are advised to brush our teeth after eating sweets.",
      model: "Bacteria in the mouth break down bits of sweet food left on the teeth and produce acids. These acids slowly damage the tooth enamel and cause tooth decay. Toothpaste is basic, so brushing neutralises the acids and also removes the food bits.",
      keys: ["bacteria", "acids", "tooth decay", "toothpaste", "basic", "neutralises"]
    }
  },
  game: {
    type: "match",
    title: "Match the Clue: acid, base, neutral",
    intro: "The Glitchling has scrambled the first-aid cards in the detective kit; match each clue to its correct card before the next sting.",
    pairs: [
      ["Ant sting", "Injects formic acid into skin"],
      ["Baking soda paste", "A base that soothes ant bites"],
      ["Milk of magnesia", "Antacid that relieves acidity"],
      ["Slaked lime", "Treats soil that is too acidic"],
      ["Compost (organic matter)", "Added to soil that is too basic"],
      ["Phenolphthalein", "Turns pink in a basic solution"]
    ]
  },
  quiz: [
    { q: "An ant sting contains:", o: ["Acetic acid", "Citric acid", "Lactic acid", "Formic acid"], a: 3, e: "Ants inject formic acid, which causes the burning pain." },
    { q: "The products of neutralisation are:", o: ["Salt and water", "Acid and water", "Base and gas", "Sugar and water"], a: 0, e: "Acid + base → salt + water." },
    { q: "During neutralisation, heat is:", o: ["Absorbed", "Neither given out nor taken in", "Given out", "Turned into light only"], a: 2, e: "Neutralisation releases heat, so the mixture warms up." },
    { q: "Phenolphthalein added to lime water turns:", o: ["Pink", "Colourless", "Blue", "Green"], a: 0, e: "Lime water is basic, and phenolphthalein turns pink in a base." },
    { q: "Which of these is used as an antacid?", o: ["Vinegar", "Milk of magnesia", "Lemon juice", "Tamarind"], a: 1, e: "Milk of magnesia is a mild base that neutralises extra stomach acid." },
    { q: "Acidic waste from a factory should be treated with ____ before it is released into a river.", o: ["more acid", "a basic substance", "sugar", "common salt"], a: 1, e: "A base neutralises the acid so that it does not harm fish and plants in the river." },
    { q: "A farmer finds that the soil is too basic. What should be added?", o: ["Slaked lime", "Quicklime", "Organic matter like compost", "Baking soda"], a: 2, e: "Organic matter releases acids as it decomposes and lowers the basic nature of the soil." },
    { q: "Dilute acid is added drop by drop to a pink solution of sodium hydroxide and phenolphthalein. When the base is fully neutralised, the solution becomes:", o: ["Dark pink", "Blue", "Green", "Colourless"], a: 3, e: "Phenolphthalein is colourless in neutral and acidic solutions." }
  ],
  home: {
    kit: ["Red cabbage juice (made with an adult)", "Vinegar", "Baking soda", "Water", "Two small glasses", "A spoon or dropper"],
    steps: [
      "Pour two spoons of vinegar into a glass and add a little red cabbage juice; note the colour.",
      "In the second glass, dissolve half a spoon of baking soda in water.",
      "Add the baking soda solution to the vinegar a few drops at a time, stirring after each addition.",
      "Watch for the colour change from pinkish-red towards purple, and stop when it turns purple.",
      "Add a few more drops and see the colour move towards blue-green."
    ],
    safety: "Make the cabbage juice with an adult because it needs hot water and a knife; never drink the mixtures.",
    record: "Observation report: aim, what I did, the colours I saw as baking soda was added, the point where the colour turned purple, and what I learnt about neutralisation."
  },
  teacher: {
    flow: "Case 0–5: tell the ant-bite story and ask how baking soda could help. Clue hunt 5–17: write the word equation on the board early. Lab 17–27: pause at each drop and let students predict pink or colourless. Strike 27–32: bust the myth and list four daily-life uses. Writing desk 32–45: students write both reasons with keywords underlined. Game and quiz 45–55. Notebook 55–60: home cabbage neutralisation.",
    watch: "Students think neutral means the acid is destroyed and nothing is formed, forgetting salt and water. Many say phenolphthalein turns red in acid. Some believe adding more acid to an acid neutralises it.",
    marking: "Give-reason: 1 mark for naming the acid (formic acid) or the problem, 1 mark for the base and the word neutralises. Short answers: definition 1 mark, word equation 1 mark. Explain: 1 mark each for bacteria making acid, decay, and toothpaste neutralising."
  }
},
// ---------- DAY 3 ----------
{
  day: 3,
  case: "The Case of the Dead Torch",
  topic: "Electricity: Circuits and their Components",
  v: "prismara",
  cmd: "Prismara, use Ray Bridge!",
  myth: "A bulb lights up with just one wire",
  hook: [
    "During a power cut in the colony, Kabir puts two new cells into the family torch, but it stays dark. Kabir's little cousin says the torch is broken and that a bulb only needs one wire from a cell to glow.",
    "Jugnu lights the portal and a Glitchling giggles: a bulb lights up with just one wire. Detectives, what does a bulb really need to glow, and why is Kabir's torch dead?"
  ],
  predict: {
    q: "Kabir joins one wire from the positive terminal of a cell to a bulb, and nothing else. Will the bulb glow?",
    o: ["Yes, brightly", "Yes, but dimly", "No, because the path is not complete", "Only if Kabir shakes the cell"],
    a: 2,
    e: [
      "No. Without a complete path back to the cell, no current flows.",
      "No. A bulb cannot glow even dimly when the circuit is open.",
      "Correct. Current flows only in a closed path from one terminal of the cell, through the bulb, to the other terminal.",
      "No. Shaking the cell does not complete the circuit."
    ]
  },
  clues: [
    { h: "Clue 1: The electric cell", t: "A cell has two terminals: a positive terminal (the metal cap) and a negative terminal (the flat metal disc). In the symbol of a cell, the longer line is positive. Two or more cells joined positive to negative make a battery." },
    { h: "Clue 2: Inside the bulb", t: "A bulb has a thin coiled wire called the filament, which glows when current passes through it. The filament is joined to the bulb's two terminals. If the filament breaks, the bulb is fused and cannot glow." },
    { h: "Clue 3: Closed and open circuits", t: "A circuit is closed when there is a complete path from the positive terminal, through the bulb, back to the negative terminal. A switch closes or opens this path; when the path is broken, the circuit is open and the bulb goes off." },
    { h: "Clue 4: Conductors and insulators", t: "Materials that allow current to pass through them, like copper, aluminium, iron and graphite, are conductors. Materials that do not, like rubber, plastic, dry wood and glass, are insulators." }
  ],
  lab: {
    type: "circuit",
    title: "Ray Bridge Circuit Builder",
    aim: "To build a simple circuit and test which objects are conductors and which are insulators.",
    items: [
      { name: "Steel spoon", conductor: true },
      { name: "Plastic ruler", conductor: false },
      { name: "Aluminium foil", conductor: true },
      { name: "Rubber eraser", conductor: false },
      { name: "Pencil lead (graphite)", conductor: true },
      { name: "Dry wooden stick", conductor: false },
      { name: "Iron nail", conductor: true },
      { name: "Glass bangle", conductor: false }
    ],
    tasks: [
      "Close the switch with the gap joined by a wire and watch the bulb glow.",
      "Open the switch and notice that the bulb goes off because the path is broken.",
      "Place each object in the gap one at a time and record whether the bulb glows.",
      "Sort the objects into conductors and insulators and look for a pattern in what they are made of."
    ],
    result: "The bulb glows only in a closed circuit, and only conductors such as metals and graphite complete the circuit."
  },
  strike: {
    bust: "Myth busted: A bulb glows only when it is part of a closed circuit, connected to both terminals of a cell.",
    connect: "When you press a torch switch, you close the circuit; Kabir's torch was dead because one cell had been put in the wrong way round."
  },
  write: {
    reasons: [
      {
        q: "Give reason: Electricians use screwdrivers with plastic handles.",
        model: "Plastic is an insulator, so it does not allow electric current to pass through it. The plastic handle stops current from reaching the electrician's hand. This protects the electrician from an electric shock.",
        keys: ["plastic", "insulator", "current", "does not pass", "electric shock"]
      },
      {
        q: "Give reason: A fused bulb does not glow even in a closed circuit.",
        model: "In a fused bulb, the filament is broken. The broken filament breaks the path for the current. So no current flows through the bulb and it cannot glow.",
        keys: ["fused", "filament", "broken", "path", "no current"]
      }
    ],
    short: [
      {
        q: "Differentiate between an open circuit and a closed circuit.",
        model: "In a closed circuit, there is a complete path from one terminal of the cell to the other, so current flows and the bulb glows. In an open circuit, the path is broken (for example, the switch is off), so no current flows and the bulb does not glow.",
        keys: ["complete path", "current flows", "glows", "broken", "no current"]
      },
      {
        q: "List the four basic components of a simple circuit and state the job of each.",
        model: "Cell: provides the electric current. Wires: connect the parts and carry the current. Switch: opens or closes the circuit. Bulb: glows when current flows and shows that the circuit is complete.",
        keys: ["cell", "wires", "switch", "bulb", "current"]
      }
    ],
    explain: {
      q: "Explain how you would use a cell, a bulb, wires and a switch to test whether an object is a conductor.",
      model: "Connect the cell, switch and bulb with wires, leaving a gap between two free wire ends. Place the object across the gap and close the switch. If the bulb glows, the object completes the circuit and is a conductor. If the bulb does not glow, the object is an insulator.",
      keys: ["gap", "close the switch", "bulb glows", "conductor", "insulator"]
    }
  },
  game: {
    type: "spoterror",
    title: "Spot the Error: circuits",
    intro: "The Glitchling has sneaked one wrong word into each line of Kabir's circuit notes; find it and fix it.",
    items: [
      { s: "The longer line in the symbol of a cell shows the negative terminal.", wrong: "negative", fix: "positive", why: "The longer line stands for the positive terminal of the cell." },
      { s: "A bulb glows only when the circuit is open.", wrong: "open", fix: "closed", why: "Current flows only through a closed, complete path." },
      { s: "An electric cell has three terminals.", wrong: "three", fix: "two", why: "A cell has two terminals: positive and negative." },
      { s: "Rubber is a good conductor of electricity.", wrong: "conductor", fix: "insulator", why: "Rubber does not let current pass, so it is an insulator." },
      { s: "The thin wire in a bulb that glows is called the terminal.", wrong: "terminal", fix: "filament", why: "The glowing coiled wire inside a bulb is the filament." }
    ]
  },
  quiz: [
    { q: "In the symbol of an electric cell, the longer line represents the:", o: ["Negative terminal", "Positive terminal", "Switch", "Filament"], a: 1, e: "The longer line is the positive terminal and the shorter line is the negative terminal." },
    { q: "The job of a switch in a circuit is to:", o: ["Make the cell last longer", "Store electricity", "Open or close the circuit", "Make the bulb brighter"], a: 2, e: "A switch completes or breaks the path of current." },
    { q: "Which of these is an insulator?", o: ["Copper wire", "Iron nail", "Aluminium foil", "Rubber band"], a: 3, e: "Rubber does not allow current to pass through it." },
    { q: "The part of a bulb that glows is the:", o: ["Filament", "Glass cover", "Base", "Terminal"], a: 0, e: "The thin filament glows when current flows through it." },
    { q: "A battery is:", o: ["A single cell", "A switch and a bulb", "Two or more cells joined together", "A type of wire"], a: 2, e: "Two or more cells joined positive to negative make a battery." },
    { q: "A torch has two cells, but one is inserted the wrong way round. What happens?", o: ["The bulb glows brighter", "The bulb does not glow", "The bulb glows normally", "The cells get charged"], a: 1, e: "The reversed cell works against the other, so current does not flow and the bulb stays off." },
    { q: "When a key is placed in the gap of a tester circuit, the bulb glows. The key is made of a:", o: ["Conductor", "Insulator", "Plastic", "Glass"], a: 0, e: "Only a conductor completes the circuit and lets the bulb glow." },
    { q: "Electric wires are covered with plastic because plastic:", o: ["Makes current flow faster", "Is a good conductor", "Makes wires heavier", "Is an insulator and prevents shocks"], a: 3, e: "The plastic covering is an insulator that keeps current inside the wire and protects us." }
  ],
  home: {
    kit: ["Two AA cells in a cell holder (or one 3 V coin cell)", "One LED", "Three pieces of insulated wire with ends stripped", "Sticky tape", "Eight test objects: coin, plastic spoon, eraser, key, pencil lead, paper, safety pin, wooden ice-cream stick"],
    steps: [
      "Tape one wire to the positive end of the cell holder and the longer leg of the LED.",
      "Tape the second wire to the shorter leg of the LED, and a third short wire to the negative end, leaving two free ends as a gap.",
      "Touch the two free ends together to check that the LED glows.",
      "Place each test object across the gap and note whether the LED glows.",
      "Make a table of conductors and insulators."
    ],
    safety: "Use only small cells, never a wall socket; ask an adult to strip the wire ends, and do not leave the free wire ends touching for long.",
    record: "Observation report: aim, a labelled drawing of my tester, a table of the eight objects with glows or does not glow, and what I learnt about conductors and insulators."
  },
  teacher: {
    flow: "Case 0–5: show a torch with one cell reversed. Clue hunt 5–17: draw the cell and bulb symbols as each clue is read. Lab 17–27: students run the circuit builder and fill an 8-row table. Strike 27–32: bust the one-wire myth and solve Kabir's torch. Writing desk 32–45: model the screwdriver reason, students write the fused-bulb reason. Game and quiz 45–55. Notebook 55–60: home tester, stress cells only.",
    watch: "Students think current flows out of one terminal and gets used up in the bulb, so one wire is enough. They mix up the long and short lines of the cell symbol. Some think all metals are insulators when painted, or that graphite is an insulator.",
    marking: "Give-reason: 1 mark for insulator or broken filament, 1 mark for the effect on current and safety. Short answers: 1 mark per correct point. Explain: 1 mark each for setting up the gap, the test and the conclusion."
  }
},
// ---------- DAY 4 ----------
{
  day: 4,
  case: "The Case of the Ringing Spoon",
  topic: "The World of Metals and Non-metals",
  v: "ionyx",
  cmd: "Ionyx, use Ion Blast!",
  myth: "All metals are hard solids",
  hook: [
    "In the school canteen, Ishaan drops a steel spoon and it rings loudly, while a wooden spoon just lands with a dull thud. A friend says that is because all metals are hard solids, and anything soft or runny cannot be a metal.",
    "Jugnu flashes the portal awake and a Glitchling repeats the claim: all metals are hard solids. Detectives, what properties really make a metal a metal, and are there any exceptions?"
  ],
  predict: {
    q: "The silvery liquid inside an old clinical thermometer is:",
    o: ["Water with silver paint", "A non-metal", "Melted plastic", "Mercury, a metal"],
    a: 3,
    e: [
      "No. Water would freeze and boil too easily for a thermometer, and it is not silvery.",
      "No. It shines and conducts electricity like a metal.",
      "No. Plastic is not liquid at room temperature.",
      "Correct. Mercury is a metal that is a liquid at room temperature, so not all metals are hard solids."
    ]
  },
  clues: [
    { h: "Clue 1: Shine and sound", t: "Metals have lustre, which means they shine, especially when freshly cut or rubbed. Metals are also sonorous: they make a ringing sound when struck." },
    { h: "Clue 2: Beaten and drawn", t: "Metals are malleable, so they can be beaten into thin sheets like aluminium foil. They are ductile, so they can be drawn into thin wires like copper wire." },
    { h: "Clue 3: Good conductors", t: "Metals are good conductors of heat and electricity, which is why cooking pans and electric wires are made of metals." },
    { h: "Clue 4: Non-metals and exceptions", t: "Non-metals like sulfur, carbon and oxygen are usually dull, brittle and poor conductors. Exceptions: mercury is a liquid metal, sodium is so soft it can be cut with a knife, iodine is a shiny non-metal, and graphite is a non-metal that conducts electricity." }
  ],
  lab: {
    type: "bench",
    title: "Ion Blast Property Tests",
    aim: "To compare the properties of metals and non-metals using simple tests.",
    materials: ["Iron nail", "Copper wire", "Aluminium foil", "Sulfur piece", "Coal piece", "Sandpaper", "Hammer", "Tester circuit with bulb"],
    safety: "Hammer samples only on a hard surface with an adult; do not touch or smell the sulfur, and wash your hands after the tests.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Samples: iron, copper, aluminium, sulfur, coal", temp: null },
    steps: [
      { b: "Rub each sample with sandpaper", fx: { glow: "#e5e7eb", label: "Lustre test" }, obs: "Iron, copper and aluminium shine after rubbing; sulfur and coal stay dull." },
      { b: "Hammer each sample gently", fx: { glow: null, label: "Malleability test" }, obs: "Aluminium and copper flatten into thin sheets; sulfur and coal break into powder because they are brittle." },
      { b: "Strike each sample with a metal rod", fx: { label: "Sonority test" }, obs: "The metals give a ringing sound; sulfur and coal give a dull sound." },
      { b: "Place each sample in the tester circuit", fx: { glow: "#fde047", label: "Conduction test" }, obs: "The bulb glows for iron, copper and aluminium; it stays off for sulfur and coal." },
      { b: "Look at mercury in a thermometer", fx: { glow: "#cbd5e1", label: "Mercury: a liquid metal" }, obs: "Mercury shines like a metal but is a liquid at room temperature, an exception to the rule." }
    ],
    result: "Metals are lustrous, malleable, sonorous and good conductors, while non-metals are usually dull, brittle and poor conductors, with a few exceptions."
  },
  strike: {
    bust: "Myth busted: Most metals are hard solids, but mercury is a liquid and sodium is soft enough to cut with a knife.",
    connect: "The temple bell, the copper wire in your charger and the aluminium foil around your tiffin are all chosen for their metal properties."
  },
  write: {
    reasons: [
      {
        q: "Give reason: Metals are used to make bells and cooking pans.",
        model: "Metals are sonorous, so a metal bell makes a loud ringing sound when struck. Metals are good conductors of heat, so a metal pan passes heat quickly to the food. Metals are also strong and malleable, so they can be shaped easily.",
        keys: ["sonorous", "ringing sound", "good conductor", "heat", "malleable"]
      },
      {
        q: "Give reason: Aluminium can be made into foil, but coal cannot.",
        model: "Aluminium is a metal and is malleable, so it can be beaten into thin sheets. Coal is a form of carbon, which is a non-metal. It is brittle and breaks into pieces when hammered.",
        keys: ["aluminium", "malleable", "thin sheets", "coal", "brittle"]
      }
    ],
    short: [
      {
        q: "Define malleability and ductility, with one example each.",
        model: "Malleability is the property of being beaten into thin sheets, for example aluminium foil. Ductility is the property of being drawn into thin wires, for example copper wire.",
        keys: ["malleability", "thin sheets", "ductility", "thin wires", "copper"]
      },
      {
        q: "Name a metal that is liquid at room temperature and a non-metal that conducts electricity.",
        model: "Mercury is a metal that is liquid at room temperature. Graphite, a form of carbon, is a non-metal that conducts electricity.",
        keys: ["mercury", "liquid", "graphite", "carbon", "conducts"]
      }
    ],
    explain: {
      q: "Explain, using two properties each, why copper is used for electric wires and why sulfur is not.",
      model: "Copper is a good conductor of electricity, so current flows through it easily. Copper is also ductile, so it can be drawn into thin wires. Sulfur is a poor conductor of electricity and it is brittle, so it would break and would not carry current.",
      keys: ["good conductor", "ductile", "thin wires", "poor conductor", "brittle"]
    }
  },
  game: {
    type: "sort",
    title: "Sort It: metal or non-metal",
    intro: "The Glitchling has mixed up the element cards in the Bureau vault; send each element to the right side before the vault locks.",
    bins: ["Metal", "Non-metal"],
    items: [
      { t: "Iron", bin: 0 },
      { t: "Sulfur", bin: 1 },
      { t: "Copper", bin: 0 },
      { t: "Oxygen", bin: 1 },
      { t: "Mercury", bin: 0 },
      { t: "Carbon", bin: 1 },
      { t: "Aluminium", bin: 0 },
      { t: "Iodine", bin: 1 },
      { t: "Sodium", bin: 0 },
      { t: "Nitrogen", bin: 1 }
    ]
  },
  quiz: [
    { q: "Metals produce a ringing sound when struck. This property is called:", o: ["Ductility", "Lustre", "Sonority", "Brittleness"], a: 2, e: "Sonorous materials ring when struck, like a metal bell." },
    { q: "The property of being drawn into thin wires is:", o: ["Ductility", "Malleability", "Lustre", "Sonority"], a: 0, e: "Ductile metals like copper can be drawn into wires." },
    { q: "Which metal is a liquid at room temperature?", o: ["Iron", "Sodium", "Aluminium", "Mercury"], a: 3, e: "Mercury is the only common metal that is liquid at room temperature." },
    { q: "Which non-metal is a good conductor of electricity?", o: ["Sulfur", "Graphite", "Oxygen", "Iodine"], a: 1, e: "Graphite, a form of carbon, conducts electricity and is used in some cells." },
    { q: "A metal that is so soft it can be cut with a knife is:", o: ["Copper", "Iron", "Sodium", "Silver"], a: 2, e: "Sodium is a very soft metal and is stored in kerosene." },
    { q: "Aluminium can be beaten into foil for wrapping food because it is:", o: ["Malleable", "Brittle", "Sonorous", "A non-metal"], a: 0, e: "Malleable metals can be hammered into thin sheets." },
    { q: "Iodine is a non-metal, but it is unusual because it:", o: ["Is a liquid", "Is very malleable", "Conducts electricity well", "Has lustre"], a: 3, e: "Iodine crystals are shiny, though non-metals are usually dull." },
    { q: "Magnesium burns to form magnesium oxide. A solution of this oxide in water turns red litmus:", o: ["Blue", "Colourless", "Pink", "It stays red"], a: 0, e: "Metal oxides like magnesium oxide are basic, so they turn red litmus blue." }
  ],
  home: {
    kit: ["Steel spoon", "Wooden spoon", "Pencil with lead (graphite)", "A steel plate or bowl to tap on"],
    steps: [
      "Hold the steel spoon loosely by its end and tap it gently on the steel plate.",
      "Tap the wooden spoon on the plate in the same way.",
      "Tap the pencil lead tip lightly on the plate.",
      "Compare the sounds: which one rings and which ones give a dull thud?",
      "Rub the steel spoon and the pencil lead on paper and compare how they shine."
    ],
    safety: "Tap gently, keep away from glass and faces, and do not hit anything with force.",
    record: "Observation report: aim, what I did, a table of object, sound (ringing or dull) and shine, and what I learnt about sonority and lustre."
  },
  teacher: {
    flow: "Case 0–5: drop a steel spoon and a wooden spoon. Clue hunt 5–17: show real samples (foil, wire, nail) for each property. Lab 17–27: run the five bench tests and fill a property table. Strike 27–32: bust the myth with mercury and sodium. Writing desk 32–45: model the bells and pans reason, students write the foil reason. Game and quiz 45–55. Notebook 55–60: home tapping test.",
    watch: "Students think every shiny thing is a metal or that every metal is magnetic. They forget the exceptions (mercury, sodium, iodine, graphite). Many confuse malleable (sheets) with ductile (wires).",
    marking: "Give-reason: 1 mark for each correct property linked to its use. Short answers: 1 mark per definition with example. Explain: 1 mark each for two copper properties and the sulfur properties."
  }
},
// ---------- DAY 5 (REVIEW) ----------
{
  day: 5,
  review: true,
  case: "Case Review 1: The Indicator Trap",
  topic: "Days 1 to 4 mixed",
  v: "jugnu",
  cmd: "Jugnu, use Light Trail!",
  myth: "All four Glitchlings return together",
  hook: [
    "On Friday evening the Bureau alarm rings: the Glitchlings of acids, neutralisation, circuits and metals have escaped together and set an Indicator Trap in the school lab. Chief Anvesha calls Kabir, Meher and Ishaan to the briefing room.",
    "Jugnu lights a trail through the dark lab. Detectives, use everything from your first four cases to break the trap and win your first Vedyon evolution badge."
  ],
  recap: [
    { h: "Day 1: Colour-Changing Tea", t: "Acids turn blue litmus red, bases turn red litmus blue, and neutral substances cause no change. Many food acids are weak and safe." },
    { h: "Day 2: Ant Bite", t: "An acid and a base neutralise each other to form salt and water, giving out heat. Baking soda soothes an ant's formic acid sting." },
    { h: "Day 3: Dead Torch", t: "A bulb glows only in a closed circuit joined to both terminals of a cell. Conductors complete a circuit; insulators do not." },
    { h: "Day 4: Ringing Spoon", t: "Metals are lustrous, malleable, ductile, sonorous and good conductors, with exceptions like liquid mercury and soft sodium." }
  ],
  game: {
    type: "battle",
    title: "Vedyon Battle: The Indicator Trap",
    intro: "Four Glitchlings attack at once in the lab; every correct answer powers up Ionu, Ionyx and Prismara to break the trap."
  },
  write: {
    reasons: [
      {
        q: "Give reason: Toothpaste helps prevent tooth decay.",
        model: "Bacteria in the mouth produce acids from leftover food, which damage tooth enamel. Toothpaste is basic. It neutralises these acids and protects the teeth.",
        keys: ["bacteria", "acids", "toothpaste", "basic", "neutralises"]
      },
      {
        q: "Give reason: Copper is used for making electric wires.",
        model: "Copper is a metal and a good conductor of electricity. It is also ductile, so it can be drawn into thin wires. Hence it carries current easily in wires.",
        keys: ["copper", "good conductor", "electricity", "ductile", "thin wires"]
      }
    ],
    short: [
      {
        q: "How would you show that lime water is basic using two different indicators?",
        model: "Add red litmus paper to lime water: it turns blue. Add a drop of phenolphthalein: the lime water turns pink. Both changes show that lime water is basic.",
        keys: ["red litmus", "blue", "phenolphthalein", "pink", "basic"]
      },
      {
        q: "List two properties of non-metals and name two non-metals.",
        model: "Non-metals are usually dull and brittle. They are poor conductors of heat and electricity. Examples: sulfur and oxygen (also carbon).",
        keys: ["dull", "brittle", "poor conductors", "sulfur", "oxygen"]
      }
    ],
    explain: {
      q: "Explain in your own words how an indicator helps a detective identify an unknown liquid without tasting it.",
      model: "An indicator is a substance that changes colour in an acid or a base. A few drops of the liquid are added to litmus, turmeric or china rose. If blue litmus turns red, the liquid is acidic; if red litmus turns blue or turmeric turns red, it is basic; if there is no change, it is neutral. This is safe because we never taste or touch the liquid.",
      keys: ["indicator", "changes colour", "acidic", "basic", "neutral", "safe"]
    }
  },
  quiz: [
    { q: "Tamarind tastes sour because it contains:", o: ["Formic acid", "Tartaric acid", "Lactic acid", "Baking soda"], a: 1, e: "Tamarind contains tartaric acid." },
    { q: "Which pair of substances are both basic?", o: ["Vinegar and lemon juice", "Sugar and salt solution", "Soap solution and lime water", "Curd and tamarind"], a: 2, e: "Soap solution and lime water both turn red litmus blue." },
    { q: "Turmeric paper turns red when dipped in:", o: ["Lemon juice", "Vinegar", "Sugar solution", "Baking soda solution"], a: 3, e: "Turmeric turns red in basic solutions like baking soda solution." },
    { q: "When an acid is neutralised by a base, the mixture:", o: ["Becomes warm", "Becomes very cold", "Turns into a metal", "Glows"], a: 0, e: "Neutralisation releases heat." },
    { q: "Indigestion caused by too much stomach acid is treated with:", o: ["Lemon juice", "An antacid", "Vinegar", "Curd"], a: 1, e: "An antacid like milk of magnesia neutralises extra acid." },
    { q: "A bulb in a circuit does not glow even though the switch is closed and the cell is new. The most likely reason is:", o: ["The filament is broken", "The wires are copper", "The cell is too new", "The switch is plastic"], a: 0, e: "A fused bulb with a broken filament breaks the circuit." },
    { q: "Which object, placed in the gap of a tester, will make the bulb glow?", o: ["Plastic comb", "Glass marble", "Steel safety pin", "Rubber band"], a: 2, e: "Steel is a metal and a conductor." },
    { q: "Which property makes metals suitable for making temple bells?", o: ["Ductility", "Brittleness", "Low melting point", "Sonority"], a: 3, e: "Sonorous metals ring when struck." },
    { q: "Which of these is a non-metal that is shiny?", o: ["Sulfur", "Iodine", "Coal", "Oxygen"], a: 1, e: "Iodine has lustre even though it is a non-metal." },
    { q: "A liquid turns china rose indicator green and phenolphthalein pink. It is:", o: ["Basic", "Acidic", "Neutral", "Pure water"], a: 0, e: "Both indicators show these colours only in a base." }
  ],
  teacher: {
    flow: "Case 0–5: read the Indicator Trap story and show the four Glitchlings. Recap 5–17: students give the one idea from each day before the card is revealed. Battle 17–32: run the Vedyon Battle in teams. Writing desk 32–45: two new reasons and the explain answer, timed like a board test. Review quiz 45–55: 10 questions, discuss the two most missed. Notebook 55–60: notebook check and first evolution badge.",
    watch: "Students mix up litmus colour changes in acids and bases, and confuse turmeric (base turns red) with litmus. They forget that neutralisation gives out heat. In circuits they still think one wire is enough. In metals they forget exceptions.",
    marking: "Give-reason: 1 mark for the property or substance named, 1 mark for the correct explanation with the keyword. Short answers: 1 mark per indicator or property with result. Explain: up to 3 marks for definition, three outcomes and safety. Award the first badge for a complete notebook with four observation reports."
  }
},
// ---------- DAY 6 ----------
{
  day: 6,
  case: "The Case of the Rusty Gate",
  topic: "Changes Around Us: Physical and Chemical",
  v: "ionyx",
  cmd: "Ionyx, use Bond Weave!",
  myth: "Every change can be reversed",
  hook: [
    "After the monsoon, the old iron gate of Ishaan's building is covered in flaky brown rust. A neighbour says not to worry: just as ice melts and freezes again, the rust will turn back into shiny iron once the weather dries.",
    "Jugnu lights the portal and a Glitchling cackles: every change can be reversed. Detectives, which changes can be undone, which cannot, and how can we tell?"
  ],
  predict: {
    q: "If the rusty gate is left in the hot sun for a week, what will happen to the rust?",
    o: ["It will turn back into shiny iron", "It will stay as rust, because rust is a new substance", "It will melt and drip away", "It will turn into water"],
    a: 1,
    e: [
      "No. Rust is a new substance and does not change back into iron by drying.",
      "Correct. Rusting is a chemical change, so the rust does not turn back into iron.",
      "No. Sunlight is not hot enough to melt rust.",
      "No. Rust is iron oxide, not water."
    ]
  },
  clues: [
    { h: "Clue 1: Physical changes", t: "In a physical change, only the shape, size or state changes and no new substance is formed. Melting ice, dissolving sugar and tearing paper are physical changes, and many of them can be reversed." },
    { h: "Clue 2: Chemical changes", t: "In a chemical change, one or more new substances are formed. Signs include a change in colour, release of a gas, heat or light, a new smell, or a solid forming. Most chemical changes cannot be reversed easily." },
    { h: "Clue 3: Two classic reactions", t: "Magnesium ribbon burns with a dazzling white light and forms white magnesium oxide. Baking soda and vinegar fizz and give carbon dioxide gas, which turns lime water milky." },
    { h: "Clue 4: Rusting", t: "Iron reacts with oxygen and water (moisture) to form rust, a brown substance (iron oxide). Rusting is prevented by painting, greasing, or galvanisation, which coats iron with zinc." }
  ],
  lab: {
    type: "bench",
    title: "Bond Weave Change Lab",
    aim: "To observe the signs of chemical change in two reactions: baking soda with vinegar, and burning magnesium ribbon.",
    materials: ["Test tube with delivery tube", "Vinegar", "Baking soda", "Lime water", "Magnesium ribbon", "Tongs", "Spirit lamp", "Red litmus paper"],
    safety: "Teacher demonstration: hold magnesium with tongs, never look straight at the burning ribbon, and keep the flame away from hair and papers.",
    vessel: "tube",
    start: { color: "#eef3fb", level: 0.3, solid: null, label: "Vinegar", temp: null },
    steps: [
      { b: "Add a spoon of baking soda", fx: { bubbles: true, level: 0.5, label: "Fizzing: a gas forms" }, obs: "The mixture fizzes strongly as a gas is given off." },
      { b: "Pass the gas through lime water", fx: { bubbles: false, color: "#eef0f2", level: 0.4, label: "Lime water turns milky" }, obs: "The gas from the tube bubbles into clear lime water and turns it milky, so the gas is carbon dioxide." },
      { b: "Burn a magnesium ribbon with tongs", fx: { flame: true, glow: "#ffffff", label: "Dazzling white light" }, obs: "The ribbon burns with a dazzling white flame and leaves a white powder called magnesium oxide." },
      { b: "Dissolve the white ash in water", fx: { flame: false, glow: null, color: "#2f5fd0", label: "Red litmus turns blue" }, obs: "The ash dissolves a little in water and turns red litmus blue, so magnesium oxide is basic." }
    ],
    result: "Both reactions form new substances (carbon dioxide and magnesium oxide), so they are chemical changes that cannot be reversed easily."
  },
  strike: {
    bust: "Myth busted: Chemical changes like rusting and burning form new substances and cannot be reversed easily.",
    connect: "That is why we paint gates and grills before the monsoon: preventing rust is far easier than undoing it."
  },
  write: {
    reasons: [
      {
        q: "Give reason: Rusting of iron is a chemical change.",
        model: "During rusting, iron reacts with oxygen and water to form a new substance called rust (iron oxide). Rust has different properties from iron: it is brown and flaky. The change cannot be reversed easily, so it is a chemical change.",
        keys: ["oxygen", "water", "new substance", "iron oxide", "cannot be reversed"]
      },
      {
        q: "Give reason: Iron gates and grills are painted regularly.",
        model: "Rusting needs both oxygen and moisture to reach the iron surface. A coat of paint acts as a barrier and keeps air and water away from the iron. This prevents rusting and makes the gate last longer.",
        keys: ["oxygen", "moisture", "paint", "barrier", "prevents rusting"]
      }
    ],
    short: [
      {
        q: "Differentiate between a physical change and a chemical change, with one example each.",
        model: "In a physical change, no new substance is formed and the change is often reversible, for example melting of ice. In a chemical change, a new substance is formed and the change is usually irreversible, for example burning of paper.",
        keys: ["no new substance", "reversible", "new substance", "irreversible", "example"]
      },
      {
        q: "Write the word equation for rusting and state two ways to prevent it.",
        model: "Iron + oxygen (from air) + water → rust (iron oxide). Rusting can be prevented by painting or greasing the iron, or by galvanisation (coating it with zinc).",
        keys: ["iron", "oxygen", "water", "rust", "painting", "galvanisation"]
      }
    ],
    explain: {
      q: "Write the observation report for adding baking soda to vinegar and passing the gas through lime water.",
      model: "Aim: To test the gas formed when baking soda reacts with vinegar. What I did: I added baking soda to vinegar in a test tube and passed the gas through lime water. What I saw: the mixture fizzed and the lime water turned milky. What I learnt: carbon dioxide gas is formed, and a new substance shows this is a chemical change.",
      keys: ["aim", "fizzed", "lime water", "milky", "carbon dioxide", "chemical change"]
    }
  },
  game: {
    type: "sort",
    title: "Sort It: physical or chemical",
    intro: "The Glitchling has thrown every change in the town into one heap; sort them before it convinces everyone that all changes can be undone.",
    bins: ["Physical change", "Chemical change"],
    items: [
      { t: "Melting of ice", bin: 0 },
      { t: "Rusting of iron", bin: 1 },
      { t: "Dissolving sugar in water", bin: 0 },
      { t: "Burning paper", bin: 1 },
      { t: "Tearing paper", bin: 0 },
      { t: "Curdling of milk", bin: 1 },
      { t: "Boiling water", bin: 0 },
      { t: "Cooking an egg", bin: 1 },
      { t: "Salt crystals from seawater", bin: 0 },
      { t: "Ripening of a mango", bin: 1 }
    ]
  },
  quiz: [
    { q: "Which of these is a physical change?", o: ["Burning wood", "Melting of ice", "Rusting of iron", "Cooking rice"], a: 1, e: "Melting only changes the state; no new substance is formed." },
    { q: "Which gas turns lime water milky?", o: ["Oxygen", "Hydrogen", "Nitrogen", "Carbon dioxide"], a: 3, e: "Carbon dioxide turns lime water milky." },
    { q: "For iron to rust, it needs:", o: ["Both oxygen and water", "Only oxygen", "Only water", "Only sunlight"], a: 0, e: "Rusting needs both oxygen and moisture together." },
    { q: "When magnesium ribbon burns in air, it forms:", o: ["Magnesium chloride", "Rust", "Magnesium oxide", "Carbon dioxide"], a: 2, e: "Magnesium combines with oxygen to form white magnesium oxide." },
    { q: "Galvanisation is the coating of iron with:", o: ["Paint", "Zinc", "Grease", "Copper"], a: 1, e: "A zinc layer protects iron from rusting." },
    { q: "Three iron nails are kept in (A) dry air with a drying agent, (B) boiled water covered with oil, and (C) tap water open to air. Which nail rusts?", o: ["Nail A", "Nail B", "All three equally", "Nail C"], a: 3, e: "Only nail C gets both oxygen and water." },
    { q: "Which of these is NOT a sign of a chemical change?", o: ["Change of shape", "Release of a gas", "Change of colour", "Formation of a new smell"], a: 0, e: "A change of shape alone is a physical change." },
    { q: "Iron railings near the seaside rust faster because:", o: ["The sea is cold", "There is no oxygen near the sea", "Moist, salty air speeds up rusting", "Sunlight is weaker there"], a: 2, e: "Salt and high humidity make rusting faster." }
  ],
  home: {
    kit: ["Three clean iron nails", "Three small jars with lids", "A spoon of uncooked rice or a silica gel packet", "Tap water", "Boiled and cooled water", "Cooking oil"],
    steps: [
      "Jar A: put a nail with the dry rice or silica gel packet and close the lid tightly to keep the air dry.",
      "Jar B: put a nail in tap water so that half of it is in water and half in air.",
      "Jar C: put a nail in boiled and cooled water and pour a thin layer of oil on top to keep air out.",
      "Leave the jars for four to five days and look at them every day.",
      "Compare the nails and note which one rusted most."
    ],
    safety: "Ask an adult to boil the water, never eat the silica gel, handle nails carefully, and wash your hands after touching rust.",
    record: "Observation report: aim, a labelled drawing of the three jars, a daily table of what I saw, and what I learnt about what iron needs to rust."
  },
  teacher: {
    flow: "Case 0–5: show a rusty nail and a shiny one. Clue hunt 5–17: list signs of chemical change on the board. Lab 17–27: show the four bench steps; ask for the sign of change at each step. Strike 27–32: bust the myth with rust and burnt paper. Writing desk 32–45: model the rusting reason; students write the painting reason. Game and quiz 45–55. Notebook 55–60: set up the three-nail test at home.",
    watch: "Students think all physical changes are reversible (tearing paper is physical but not easily reversed). Many think rusting needs only water or only air. Some call dissolving sugar a chemical change because the sugar seems to disappear.",
    marking: "Give-reason: 1 mark for naming oxygen and water or the barrier, 1 mark for the new substance or the prevention idea. Short answers: 1 mark per correct difference with example, 1 mark for word equation, 1 for two methods. Observation report: 1 mark each for aim, observation and conclusion."
  }
},
// ---------- DAY 7 ----------
{
  day: 7,
  case: "The Case of the Hot Spoon Handle",
  topic: "Heat Transfer in Nature",
  v: "terrakhan",
  cmd: "Terrakhan, use Core Scan!",
  myth: "Cold flows into things",
  hook: [
    "Meher leaves a steel spoon in a pot of hot dal and yelps on grabbing the handle a minute later. A cousin holding an ice cube says the ice is pushing cold into the cousin's hand, just as the dal pushed heat into the spoon.",
    "Jugnu opens the portal and a Glitchling insists: cold flows into things. Detectives, which way does heat really travel, and how does it move through solids, liquids, gases and even empty space?"
  ],
  predict: {
    q: "When you hold an ice cube, why does your hand feel cold?",
    o: ["Cold flows from the ice into your hand", "Heat flows from your hand into the ice", "The ice gives out cold rays", "Your hand stops making heat"],
    a: 1,
    e: [
      "No. There is no such thing as flowing cold; cold just means less heat.",
      "Correct. Heat always flows from a hotter object to a colder one, so your hand loses heat to the ice.",
      "No. Ice does not send out cold rays.",
      "No. Your body keeps making heat, but it loses some to the ice."
    ]
  },
  clues: [
    { h: "Clue 1: Heat flows from hot to cold", t: "Heat always flows from a hotter object to a colder object. Cold is not something that flows; an object feels cold because it takes heat away from your body." },
    { h: "Clue 2: Conduction", t: "In solids, heat passes from particle to particle without the particles moving from their places. Metals are good conductors of heat; wood, plastic and air are poor conductors (insulators)." },
    { h: "Clue 3: Convection", t: "In liquids and gases, the warmer part becomes lighter and rises while the cooler part sinks, setting up convection currents. During the day, land heats faster than the sea, so warm air over land rises and cooler sea air flows in as a sea breeze; at night the land cools faster and a land breeze blows from land to sea." },
    { h: "Clue 4: Radiation", t: "Heat from the Sun reaches the Earth by radiation, which needs no medium. Dark surfaces absorb more radiant heat, while light-coloured surfaces reflect more, which is why white clothes keep us cooler in summer." }
  ],
  lab: {
    type: "particles",
    title: "Core Scan Convection Tank",
    aim: "To observe convection currents in a heated pan of water and understand sea and land breezes.",
    mode: "convection",
    tasks: [
      "Turn on the heater under one side of the pan and watch the warm particles rise.",
      "Follow the cooler particles as they sink and complete the convection loop.",
      "Switch to the sea breeze scene and notice how the land heats faster than the sea during the day.",
      "Turn the heater off and compare how fast the particles move when the water cools."
    ],
    result: "Warm fluid rises and cool fluid sinks, forming convection currents, which also drive sea breezes by day and land breezes by night."
  },
  strike: {
    bust: "Myth busted: Heat always flows from a hotter object to a colder one; cold does not flow at all.",
    connect: "Ventilators near the ceiling let hot air escape, and wooden handles on pans keep conducted heat away from our hands."
  },
  write: {
    reasons: [
      {
        q: "Give reason: A sea breeze blows from the sea towards the land during the day.",
        model: "During the day, land heats up faster than the sea. The air above the land becomes warm, lighter and rises. Cooler air from above the sea moves in to take its place, so the breeze blows from the sea towards the land.",
        keys: ["land", "heats faster", "warm air rises", "cooler air", "from the sea"]
      },
      {
        q: "Give reason: Cooking pans have handles made of wood or plastic.",
        model: "Wood and plastic are poor conductors of heat (insulators). They do not let heat from the hot pan reach our hands. So we can hold the pan safely without getting burnt.",
        keys: ["wood", "plastic", "poor conductors", "insulators", "safely"]
      }
    ],
    short: [
      {
        q: "Name the three modes of heat transfer and give one example of each.",
        model: "Conduction: the handle of a steel spoon in hot tea becomes hot. Convection: warm water rises in a pan being heated. Radiation: we feel the Sun's heat on a sunny day.",
        keys: ["conduction", "convection", "radiation", "spoon", "sun"]
      },
      {
        q: "Differentiate between a sea breeze and a land breeze.",
        model: "A sea breeze blows during the day from the sea towards the land, because the land heats faster. A land breeze blows at night from the land towards the sea, because the land cools faster.",
        keys: ["sea breeze", "day", "land breeze", "night", "cools faster"]
      }
    ],
    explain: {
      q: "Explain in your own words why an ice cube feels cold when you hold it.",
      model: "My hand is warmer than the ice cube. Heat flows from my warmer hand into the colder ice by conduction. As my hand loses heat, it feels cold. Cold does not flow into my hand; only heat moves, from hot to cold.",
      keys: ["warmer", "heat flows", "hand", "conduction", "loses heat", "hot to cold"]
    }
  },
  game: {
    type: "match",
    title: "Match the Clue: conduction, convection, radiation",
    intro: "The Glitchling has cut the wires between Terrakhan's heat clues; reconnect each term to its correct meaning.",
    pairs: [
      ["Conduction", "Heat passes particle to particle in solids"],
      ["Convection", "Warm fluid rises and cool fluid sinks"],
      ["Radiation", "Heat travels without needing any medium"],
      ["Sea breeze", "Daytime wind from sea to land"],
      ["Land breeze", "Night-time wind from land to sea"],
      ["Woollen sweater", "Traps air, a poor heat conductor"]
    ]
  },
  quiz: [
    { q: "Heat travels through a solid mainly by:", o: ["Conduction", "Convection", "Radiation", "Evaporation"], a: 0, e: "In solids, heat passes from particle to particle by conduction." },
    { q: "The mode of heat transfer that does not need any medium is:", o: ["Conduction", "Convection", "Radiation", "Insulation"], a: 2, e: "Radiation can travel through empty space, as from the Sun." },
    { q: "Heat travels through liquids and gases mainly by:", o: ["Radiation", "Convection", "Conduction only", "Reflection"], a: 1, e: "In fluids, warm parts rise and cool parts sink, forming convection currents." },
    { q: "Which of these is the best conductor of heat?", o: ["Wood", "Plastic", "Air", "Copper"], a: 3, e: "Metals like copper are good conductors of heat." },
    { q: "A land breeze blows:", o: ["From sea to land during the day", "From land to sea at night", "From sea to land at night", "Only in winter"], a: 1, e: "At night the land cools faster, so air flows from land to sea." },
    { q: "In summer we prefer light-coloured clothes because they:", o: ["Absorb more heat", "Are thicker", "Make sweat evaporate slower", "Reflect more of the Sun's heat"], a: 3, e: "Light colours reflect more radiant heat, keeping us cooler." },
    { q: "Ventilators are fitted near the ceiling of a room because:", o: ["Warm air rises and escapes through them", "Cool air rises", "Light enters only from the top", "Dust settles near the ceiling"], a: 0, e: "Warm air is lighter and rises, so it leaves through openings near the ceiling." },
    { q: "A metal spoon and a wooden spoon are left in the same hot soup. After two minutes:", o: ["Both handles are equally hot", "The wooden handle is hotter", "The metal handle is hotter", "Both handles become colder"], a: 2, e: "Metal conducts heat much better than wood." }
  ],
  home: {
    kit: ["Two clear glasses", "Hot water from the tap or kettle", "Cold water", "Food colour", "Ice cube tray", "A bowl of lukewarm water"],
    steps: [
      "With an adult, fill one glass with hot water and another with cold water, and let them stand still for a minute.",
      "Gently add one drop of food colour to each glass and watch how the colour moves.",
      "The day before, freeze some water mixed with food colour in an ice tray to make coloured ice cubes.",
      "Place a coloured ice cube in a bowl of lukewarm water and watch the coloured cold water as the ice melts.",
      "Draw arrows showing which way the warm and cold water moved."
    ],
    safety: "Handle hot water only with an adult and keep it away from the edge of the table; do not drink the coloured water.",
    record: "Observation report: aim, what I did, a drawing of both glasses and the ice cube bowl with arrows for the moving colour, and what I learnt about convection."
  },
  teacher: {
    flow: "Case 0–5: ask whether cold can flow. Clue hunt 5–17: show a steel and a wooden spoon in hot water for conduction. Lab 17–27: run the convection tank, then the sea breeze scene. Strike 27–32: bust the myth using the ice cube. Writing desk 32–45: model the sea breeze answer with a labelled sketch; students write the pan handle reason. Game and quiz 45–55. Notebook 55–60: home convection with food colour.",
    watch: "Students say cold flows or that ice gives out coldness. Many reverse sea and land breezes or think the sea heats faster than land. Some believe radiation needs air to travel.",
    marking: "Give-reason: 1 mark for land heating faster or wood being an insulator, 1 mark for warm air rising and cooler air moving in, or for safety. Short answers: 1 mark per mode with example, 1 mark per breeze with time and reason. Explain: 1 mark each for heat flowing from hand to ice and for stating cold does not flow."
  }
},
// ---------- DAY 8 ----------
{
  day: 8,
  case: "The Case of the Swinging Clock",
  topic: "Measurement of Time and Motion",
  v: "prismara",
  cmd: "Prismara, use Prism Scan!",
  myth: "A heavier bob swings faster",
  hook: [
    "In Kabir's grandparents' house there is an old wall clock with a swinging pendulum. A friend wants to make it tick faster by tying a heavy metal nut to the pendulum, because surely a heavier bob swings faster.",
    "Jugnu lights the portal and a Glitchling agrees: a heavier bob swings faster. Detectives, what really controls how fast a pendulum swings, and how do we measure speed?"
  ],
  predict: {
    q: "If the bob of a pendulum is made twice as heavy but the thread length stays the same, its time period will:",
    o: ["Become half", "Become double", "Stay about the same", "Become zero"],
    a: 2,
    e: [
      "No. A heavier bob does not make the pendulum swing faster.",
      "No. A heavier bob does not slow it down either.",
      "Correct. For a given length, the time period stays about the same whatever the mass of the bob.",
      "No. The pendulum will keep swinging."
    ]
  },
  clues: [
    { h: "Clue 1: Measuring time", t: "People once used sundials, water clocks and hourglasses to measure time. The SI unit of time is the second; 60 seconds make a minute and 3600 seconds make an hour." },
    { h: "Clue 2: The simple pendulum", t: "A simple pendulum is a small bob hung by a thread from a fixed point. One oscillation is the movement from one extreme position to the other and back again. The time taken for one oscillation is the time period." },
    { h: "Clue 3: What changes the time period", t: "The time period of a pendulum depends on its length: a longer pendulum swings more slowly. It does not depend on the mass of the bob, and for a given length it stays constant, which makes pendulums good for clocks." },
    { h: "Clue 4: Speed", t: "Speed is the distance covered in unit time: speed = distance ÷ time. Its SI unit is metre per second (m/s); km/h is also common. Motion at a steady speed along a straight line is uniform; motion with changing speed is non-uniform." }
  ],
  lab: {
    type: "bench",
    title: "Prism Scan Pendulum Lab",
    aim: "To find out whether the length or the mass of the bob changes the time period of a pendulum, and to calculate speed.",
    materials: ["Stand and clamp", "Thread", "Two bobs of different mass", "Metre scale", "Stopwatch", "Toy car"],
    safety: "Keep the swing small and stand to one side so the bob does not hit anyone.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Pendulum: 50 cm long, light bob", temp: null },
    steps: [
      { b: "Time 10 oscillations", fx: { label: "10 oscillations: about 14 s" }, obs: "Ten oscillations take about 14.2 s, so one oscillation takes about 1.4 s." },
      { b: "Swap in a heavier bob", fx: { label: "Heavier bob: still about 14 s" }, obs: "With the heavier bob and the same length, ten oscillations still take about 14 s. Mass does not change the time period." },
      { b: "Shorten the thread to 25 cm", fx: { label: "25 cm: about 10 s for 10" }, obs: "Ten oscillations now take about 10 s, so the time period is about 1 s. A shorter pendulum swings faster." },
      { b: "Lengthen the thread to 100 cm", fx: { label: "100 cm: about 20 s for 10" }, obs: "Ten oscillations take about 20 s, so the time period is about 2 s. A longer pendulum swings more slowly." },
      { b: "Time a toy car over 2 m", fx: { label: "Speed = 2 m ÷ 4 s = 0.5 m/s" }, obs: "The toy car covers 2 m in 4 s, so its speed is 2 m ÷ 4 s = 0.5 m/s." }
    ],
    result: "The time period of a pendulum depends on its length but not on the mass of its bob, and speed is found by dividing distance by time."
  },
  strike: {
    bust: "Myth busted: A heavier bob does not swing faster; only a shorter length makes a pendulum swing faster.",
    connect: "Old clockmakers set the length of the pendulum, not its weight, to make a clock tick correctly."
  },
  write: {
    reasons: [
      {
        q: "Give reason: A pendulum was used to keep time in old clocks.",
        model: "For a given length, a pendulum always takes the same time for one oscillation. This regular time period does not change with the mass of the bob. So each swing can be counted to measure time accurately.",
        keys: ["given length", "same time", "time period", "regular", "oscillation"]
      },
      {
        q: "Give reason: The motion of a car in city traffic is non-uniform motion.",
        model: "In city traffic, a car keeps speeding up, slowing down and stopping. It does not cover equal distances in equal intervals of time. So its speed keeps changing and its motion is non-uniform.",
        keys: ["speeding up", "slowing down", "equal distances", "equal intervals", "speed changes"]
      }
    ],
    short: [
      {
        q: "Define the time period of a pendulum. What is the SI unit of time?",
        model: "The time period of a pendulum is the time it takes to complete one oscillation. The SI unit of time is the second (s).",
        keys: ["time", "one oscillation", "si unit", "second"]
      },
      {
        q: "Differentiate between uniform and non-uniform motion, with one example each.",
        model: "In uniform motion, an object moving along a straight line covers equal distances in equal intervals of time, for example a train moving at a steady speed on a straight track. In non-uniform motion, the speed keeps changing, for example a bus in city traffic.",
        keys: ["uniform", "equal distances", "equal intervals", "non-uniform", "speed changes"]
      }
    ],
    explain: {
      q: "A student times 20 oscillations of a pendulum as 32 s. Find the time period and explain how the student can make the pendulum swing faster.",
      model: "Time period = total time ÷ number of oscillations = 32 s ÷ 20 = 1.6 s. To make it swing faster, the student should shorten the thread. Changing the bob to a heavier one will not change the time period.",
      keys: ["32", "20", "1.6 s", "shorten", "length", "mass"]
    }
  },
  game: {
    type: "rapidfire",
    title: "Rapid Fire: speed sums",
    intro: "The Glitchling has jammed the Bureau clock; answer each speed sum before the timer runs out to restart it.",
    seconds: 12,
    qs: [
      { q: "A runner covers 100 m in 20 s. Speed?", o: ["2 m/s", "20 m/s", "5 m/s", "50 m/s"], a: 2 },
      { q: "A bus travels 150 km in 3 h. Speed?", o: ["50 km/h", "45 km/h", "450 km/h", "30 km/h"], a: 0 },
      { q: "36 km/h in m/s is:", o: ["3.6 m/s", "36 m/s", "1 m/s", "10 m/s"], a: 3 },
      { q: "A car at 60 km/h for 2 h covers:", o: ["30 km", "120 km", "62 km", "600 km"], a: 1 },
      { q: "SI unit of time:", o: ["Minute", "Hour", "Second", "Day"], a: 2 },
      { q: "20 oscillations take 30 s. Time period?", o: ["1.5 s", "0.6 s", "10 s", "50 s"], a: 0 },
      { q: "At 90 km/h, time to cover 45 km?", o: ["2 h", "45 min", "1 h", "30 min"], a: 3 },
      { q: "A sprinter runs 200 m in 25 s. Speed?", o: ["5 m/s", "8 m/s", "25 m/s", "10 m/s"], a: 1 }
    ]
  },
  quiz: [
    { q: "The SI unit of speed is:", o: ["km/h", "cm/s", "m/s", "m/min"], a: 2, e: "The SI unit of speed is metre per second (m/s)." },
    { q: "The time period of a simple pendulum depends on its:", o: ["Length", "Mass of bob", "Colour of bob", "Material of thread"], a: 0, e: "Only the length (for small swings) changes the time period." },
    { q: "One oscillation of a pendulum is the movement:", o: ["From the mean position to one extreme", "From one extreme to the mean position", "Halfway across", "From one extreme to the other and back"], a: 3, e: "One complete oscillation brings the bob back to where it started." },
    { q: "An ancient device that measured time using falling sand is the:", o: ["Sundial", "Hourglass", "Water clock", "Pendulum"], a: 1, e: "An hourglass measures time by sand flowing through a narrow neck." },
    { q: "Speed is calculated as:", o: ["Distance × time", "Distance ÷ time", "Time ÷ distance", "Distance + time"], a: 1, e: "Speed = distance covered ÷ time taken." },
    { q: "A train covers 240 km in 4 hours. Its average speed is:", o: ["40 km/h", "960 km/h", "80 km/h", "60 km/h"], a: 3, e: "240 km ÷ 4 h = 60 km/h." },
    { q: "Pendulum A is 1 m long and pendulum B is 25 cm long, with the same bob. Which is true?", o: ["B has a shorter time period", "A has a shorter time period", "Both have the same time period", "B does not swing"], a: 0, e: "A shorter pendulum swings faster, so B has the shorter time period." },
    { q: "Two towns are 18 km apart. A cyclist rides at 12 km/h. Time taken:", o: ["6 h", "2 h", "1.5 h", "1 h"], a: 2, e: "Time = distance ÷ speed = 18 km ÷ 12 km/h = 1.5 h." }
  ],
  home: {
    kit: ["Strong thread about 1 m long", "A metal nut or a key as the bob", "A second nut", "Sticky tape", "Measuring tape or scale", "Phone stopwatch"],
    steps: [
      "Tie the nut to the thread and tape the other end to the edge of a table so the pendulum is 50 cm long.",
      "Pull the nut a little to one side, let go, and time 10 oscillations with the stopwatch.",
      "Divide the time by 10 to find the time period.",
      "Tie on a second nut to make the bob heavier, keep the same length, and time 10 oscillations again.",
      "Shorten the thread to 25 cm and time 10 oscillations once more."
    ],
    safety: "Swing the bob gently and away from faces, glass and screens.",
    record: "Observation report: aim, what I did, a table of length, bob, time for 10 oscillations and time period, and what I learnt about what changes the time period."
  },
  teacher: {
    flow: "Case 0–5: swing two pendulums of the same length but different bobs side by side. Clue hunt 5–17: practise one speed sum on the board after clue 4. Lab 17–27: students predict before each step and copy the result table. Strike 27–32: bust the heavy-bob myth. Writing desk 32–45: model the clock reason and the 1.6 s numerical with steps and units. Game and quiz 45–55: rapid fire then quiz. Notebook 55–60: home pendulum.",
    watch: "Students think a heavier bob or a bigger push swings faster. Many count half swings as one oscillation. In sums they forget units, mix km/h and m/s, or divide time by distance.",
    marking: "Give-reason: 1 mark for the constant time period for a given length, 1 mark for its use in counting time. Short answers: 1 mark for the definition, 1 mark for the unit or example. Numerical: 1 mark for the formula, 1 mark for 1.6 s with unit, 1 mark for shortening the length."
  }
},
// ---------- DAY 9 ----------
{
  day: 9,
  case: "The Case of the Racing Heart",
  topic: "Life Processes in Animals",
  v: "chlorovyn",
  cmd: "Chlorovyn, use Leaf Lens!",
  myth: "Blood in our veins is blue",
  hook: [
    "After the inter-house relay race, Meher's heart is thumping and a strong pulse beats at Meher's wrist. Looking at the bluish lines under the skin there, a teammate announces that the blood inside veins is blue until it touches air.",
    "Jugnu opens the portal and a Glitchling repeats the rumour: blood in our veins is blue. Detectives, how does the heart move blood around the body, and what colour is blood really?"
  ],
  predict: {
    q: "What colour is the blood inside your veins?",
    o: ["Blue", "Dark red", "Colourless", "Green"],
    a: 1,
    e: [
      "No. Veins only look bluish through the skin; the blood inside is never blue.",
      "Correct. Blood in the veins carries less oxygen, so it is dark red, not blue.",
      "No. Blood is red because of the pigment haemoglobin in red blood cells.",
      "No. Human blood is never green."
    ]
  },
  clues: [
    { h: "Clue 1: The heart is a pump", t: "The heart is a muscular organ about the size of your fist. It has four chambers: two upper chambers called atria and two lower chambers called ventricles. It pumps blood all around the body." },
    { h: "Clue 2: Arteries and veins", t: "Arteries carry blood away from the heart to all parts of the body; they have thick, elastic walls. Veins bring blood back to the heart; they have thinner walls. Tiny capillaries join arteries to veins." },
    { h: "Clue 3: Blood is always red", t: "Red blood cells contain a red pigment called haemoglobin, which carries oxygen. Oxygen-rich blood is bright red and oxygen-poor blood is dark red. Veins only look bluish because of the way light passes through skin." },
    { h: "Clue 4: Heartbeat and pulse", t: "Each heartbeat pushes blood into the arteries, causing a throb called the pulse, which can be felt at the wrist or neck. A doctor listens to heartbeats with a stethoscope. Exercise makes the heart beat faster to supply more oxygen to the muscles." }
  ],
  lab: {
    type: "model",
    model: "heart",
    title: "Leaf Lens Heart Explorer",
    aim: "To identify the chambers of the human heart and trace the path of blood in and out of it.",
    tasks: [
      "Rotate the heart and find the four chambers: the two upper atria and the two lower ventricles.",
      "Find the large artery (aorta) that carries blood away from the left ventricle to the body.",
      "Find the large veins that bring blood back from the body into the right atrium.",
      "Compare the walls of the left and right ventricles and notice that the left wall is thicker, because it pumps blood to the whole body."
    ],
    result: "The heart is a four-chambered pump: arteries carry blood away from it and veins bring blood back to it."
  },
  strike: {
    bust: "Myth busted: Blood is always red: bright red when rich in oxygen and dark red in the veins.",
    connect: "When a doctor takes blood from a vein in your arm for a test, it comes out dark red, never blue."
  },
  write: {
    reasons: [
      {
        q: "Give reason: Our pulse rate goes up after running.",
        model: "While running, our muscles work harder and need more oxygen and energy. The heart beats faster to pump more blood to the muscles. Since each heartbeat causes one pulse, the pulse rate goes up.",
        keys: ["muscles", "more oxygen", "energy", "heart beats faster", "pulse"]
      },
      {
        q: "Give reason: Arteries have thick, elastic walls.",
        model: "Arteries carry blood away from the heart. The heart pumps this blood out with great force, so it flows under high pressure. Thick, elastic walls let arteries bear this pressure without bursting.",
        keys: ["away from the heart", "force", "high pressure", "thick", "elastic"]
      }
    ],
    short: [
      {
        q: "Differentiate between arteries and veins (any two points).",
        model: "Arteries carry blood away from the heart, while veins carry blood back to the heart. Arteries have thick, elastic walls, while veins have thinner walls. Blood flows under high pressure in arteries and under lower pressure in veins.",
        keys: ["away from the heart", "back to the heart", "thick walls", "thin walls", "pressure"]
      },
      {
        q: "What is pulse? Name two places where it can be felt.",
        model: "The throbbing movement felt in an artery each time the heart pumps blood is called the pulse. It can be felt at the wrist and at the side of the neck.",
        keys: ["throbbing", "artery", "heart pumps", "wrist", "neck"]
      }
    ],
    explain: {
      q: "Explain in your own words why veins look blue even though the blood in them is not blue.",
      model: "Blood always contains haemoglobin, which is red. Blood in veins carries less oxygen, so it is dark red. Veins lie under the skin, and the way light passes through skin and reflects back makes them look bluish. The blood itself is never blue.",
      keys: ["haemoglobin", "red", "less oxygen", "dark red", "skin", "light"]
    }
  },
  game: {
    type: "sequence",
    title: "Sequence It: path of blood",
    intro: "The Glitchling has scattered the map of the blood highway; put the stops back in order to follow one loop of blood.",
    steps: [
      "Oxygen-poor blood returns from body through veins",
      "Blood enters the right side of heart",
      "Right side pumps blood to the lungs",
      "Blood picks up oxygen in the lungs",
      "Oxygen-rich blood enters the left side",
      "Left ventricle pumps blood into arteries",
      "Arteries carry blood to all body parts"
    ],
    why: "Blood must visit the lungs to collect oxygen before the left side of the heart can pump it to the rest of the body."
  },
  quiz: [
    { q: "How many chambers does the human heart have?", o: ["Two", "Four", "Three", "Six"], a: 1, e: "Two atria and two ventricles make four chambers." },
    { q: "Blood vessels that carry blood away from the heart are called:", o: ["Arteries", "Veins", "Capillaries", "Nerves"], a: 0, e: "Arteries carry blood from the heart to the body." },
    { q: "Which instrument does a doctor use to listen to heartbeats?", o: ["Thermometer", "Microscope", "Stethoscope", "Barometer"], a: 2, e: "A stethoscope amplifies the sound of the heartbeat." },
    { q: "The pulse is most easily felt at the:", o: ["Elbow", "Knee", "Ankle bone", "Wrist"], a: 3, e: "An artery runs close to the skin at the wrist." },
    { q: "The red pigment in blood that carries oxygen is:", o: ["Haemoglobin", "Chlorophyll", "Melanin", "Plasma"], a: 0, e: "Haemoglobin in red blood cells carries oxygen." },
    { q: "Blood inside a vein is actually:", o: ["Blue", "Colourless", "Bright green", "Dark red"], a: 3, e: "Oxygen-poor blood is dark red; veins only look bluish through skin." },
    { q: "Aarav's pulse is 72 per minute at rest and 120 per minute after skipping. This is because Aarav's:", o: ["Blood turned blue", "Muscles need more oxygen", "Heart stopped for a while", "Veins became thicker"], a: 1, e: "Working muscles need more oxygen, so the heart pumps faster." },
    { q: "After blood picks up oxygen in the lungs, it returns to the:", o: ["Right side of the heart", "Stomach", "Left side of the heart", "Kidneys"], a: 2, e: "Oxygen-rich blood from the lungs enters the left side of the heart, which pumps it to the body." }
  ],
  home: {
    kit: ["Phone stopwatch or a clock with a seconds hand", "Skipping rope (or jog on the spot)", "Notebook and pen"],
    steps: [
      "Sit quietly for two minutes, then place two fingers (not your thumb) on the inner side of your wrist below the thumb.",
      "Count the beats for 30 seconds and multiply by 2 to get your resting pulse per minute.",
      "Skip or jog on the spot for 1 minute.",
      "Count your pulse again at once for 30 seconds and multiply by 2.",
      "Rest for two minutes and count once more to see how fast it returns to normal."
    ],
    safety: "Skip only if you feel well, use a non-slippery floor, and stop at once if you feel dizzy or breathless.",
    record: "Observation report: aim, what I did, a table of pulse at rest, after skipping and after rest, a simple bar graph, and what I learnt about why the pulse rises."
  },
  teacher: {
    flow: "Case 0–5: have everyone find their wrist pulse. Clue hunt 5–17: show a fist for heart size and draw a four-box heart. Lab 17–27: open the heart model and do the four tasks. Strike 27–32: bust the blue-blood myth. Writing desk 32–45: model the pulse reason; students write the artery reason. Game and quiz 45–55: blood path sequence then quiz. Notebook 55–60: home pulse test.",
    watch: "Students believe blood is blue in veins, or that arteries carry blood to the heart. They mix up atria and ventricles (upper and lower). Some think the pulse is a separate heartbeat in the wrist rather than a throb in an artery.",
    marking: "Give-reason: 1 mark for more oxygen or high pressure, 1 mark for the heart beating faster or thick elastic walls. Short answers: 1 mark per correct difference, 1 mark for the definition of pulse and 1 for two places. Explain: 1 mark for haemoglobin and dark red, 1 mark for skin and light."
  }
},
// ---------- DAY 10 (REVIEW) ----------
{
  day: 10,
  review: true,
  case: "Case Review 2: The Missing Pulse",
  topic: "Days 6 to 9 mixed",
  v: "jugnu",
  cmd: "Jugnu, use Light Trail!",
  myth: "Glitchlings mix up changes, heat and motion",
  hook: [
    "The Bureau's training robot has stopped working: its pendulum timer is jammed, its iron frame is rusting and its heart-pump light shows no pulse. Chief Anvesha gathers Kabir, Meher and Ishaan to restart it.",
    "Jugnu lights a trail into the robot's circuits, where the Glitchlings have mixed up changes, heat and motion. Detectives, use your last four cases to bring back the missing pulse and earn your second evolution badge."
  ],
  recap: [
    { h: "Day 6: Rusty Gate", t: "Chemical changes like rusting and burning form new substances and cannot be reversed easily; physical changes form no new substance." },
    { h: "Day 7: Hot Spoon Handle", t: "Heat flows from hot to cold by conduction in solids, convection in fluids and radiation without a medium; land heats and cools faster than the sea." },
    { h: "Day 8: Swinging Clock", t: "A pendulum's time period depends on its length, not the mass of its bob. Speed = distance ÷ time, measured in m/s." },
    { h: "Day 9: Racing Heart", t: "The four-chambered heart pumps blood; arteries carry it away and veins bring it back. Blood is always red, and the pulse rises with exercise." }
  ],
  game: {
    type: "battle",
    title: "Vedyon Battle: The Missing Pulse",
    intro: "The Glitchlings hide inside the robot's gears; every right answer lets Ionyx, Terrakhan, Prismara and Chlorovyn restart one system."
  },
  write: {
    reasons: [
      {
        q: "Give reason: A land breeze blows from the land towards the sea at night.",
        model: "At night, land cools down faster than the sea. The air above the sea stays warmer, becomes lighter and rises. Cooler air from the land moves towards the sea to take its place.",
        keys: ["night", "land cools faster", "sea", "warmer air rises", "from the land"]
      },
      {
        q: "Give reason: Burning of paper is a chemical change.",
        model: "When paper burns, it forms new substances such as ash, smoke and gases, and it gives out heat and light. The ash cannot be turned back into paper. So burning is a chemical change.",
        keys: ["new substances", "ash", "heat and light", "cannot be", "chemical change"]
      }
    ],
    short: [
      {
        q: "A car travels 90 km in 1.5 hours. Find its speed in km/h and state the formula used.",
        model: "Speed = distance ÷ time. Speed = 90 km ÷ 1.5 h = 60 km/h.",
        keys: ["speed", "distance", "time", "90", "60 km/h"]
      },
      {
        q: "Name the four chambers of the heart and state the job of the ventricles.",
        model: "The four chambers are the right atrium, right ventricle, left atrium and left ventricle. The ventricles are the lower chambers that pump blood out of the heart: the right ventricle to the lungs and the left ventricle to the whole body.",
        keys: ["right atrium", "left atrium", "ventricle", "pump", "lungs"]
      }
    ],
    explain: {
      q: "Explain in your own words how you would show that rusting needs both air and water.",
      model: "I would take three iron nails. One is kept in dry air with a drying agent, one in boiled water covered with oil so no air can enter, and one in ordinary water open to air. After a few days only the nail in water with air rusts. This shows that iron needs both air (oxygen) and water to rust.",
      keys: ["three nails", "dry air", "boiled water", "oil", "both", "oxygen"]
    }
  },
  quiz: [
    { q: "Which of these is a chemical change?", o: ["Melting butter", "Folding a paper", "Souring of milk", "Breaking a pencil"], a: 2, e: "Souring of milk forms new substances." },
    { q: "Rust is chemically:", o: ["Iron oxide", "Zinc oxide", "Magnesium oxide", "Carbon dioxide"], a: 0, e: "Rust is mainly iron oxide formed from iron, oxygen and water." },
    { q: "Crystallisation of salt from seawater is a:", o: ["Chemical change", "Physical change", "Neutralisation", "Rusting"], a: 1, e: "No new substance is formed; salt only separates from water." },
    { q: "Woollen clothes keep us warm in winter because:", o: ["Wool produces heat", "Wool is a good conductor", "Wool absorbs cold", "Air trapped in wool is a poor conductor"], a: 3, e: "Trapped air is an insulator and reduces heat loss from the body." },
    { q: "Heat from the Sun reaches the Earth by:", o: ["Conduction", "Convection", "Radiation", "Reflection only"], a: 2, e: "Radiation can travel through empty space." },
    { q: "A pendulum completes 10 oscillations in 18 s. Its time period is:", o: ["1.8 s", "18 s", "0.18 s", "180 s"], a: 0, e: "18 s ÷ 10 = 1.8 s." },
    { q: "To make a pendulum swing more slowly, you should:", o: ["Use a heavier bob", "Use a lighter bob", "Push it harder", "Make the thread longer"], a: 3, e: "A longer pendulum has a longer time period." },
    { q: "A cyclist covers 600 m in 2 minutes. Speed in m/s:", o: ["300 m/s", "5 m/s", "10 m/s", "1.2 m/s"], a: 1, e: "2 min = 120 s; 600 m ÷ 120 s = 5 m/s." },
    { q: "Which blood vessels bring blood back to the heart?", o: ["Arteries", "Veins", "Capillaries only", "Nerves"], a: 1, e: "Veins return blood to the heart." },
    { q: "The pulse rate of a person is highest:", o: ["While sleeping", "While sitting quietly", "Right after running", "While reading"], a: 2, e: "Exercise makes the heart beat faster." }
  ],
  teacher: {
    flow: "Case 0–5: show the jammed robot story. Recap 5–17: teams race to give each day's main idea. Battle 17–32: Vedyon Battle in teams. Writing desk 32–45: two reasons and the speed sum, timed as a test. Review quiz 45–55: 10 questions, discuss the most missed. Notebook 55–60: notebook check and second evolution badge.",
    watch: "Students still call dissolving or crystallisation chemical changes. They reverse sea and land breezes. In speed sums they forget to convert minutes to seconds. In the heart they confuse arteries and veins.",
    marking: "Give-reason: 1 mark for the cause, 1 mark for the effect with keywords. Speed sum: 1 mark formula, 1 mark answer with unit. Heart: 1 mark for four chambers, 1 mark for the job of ventricles. Explain: up to 3 marks for the three-nail set-up and conclusion. Award the second badge for a complete notebook."
  }
},
// ---------- DAY 11 ----------
{
  day: 11,
  case: "The Case of the Thirsty Celery",
  topic: "Life Processes in Plants",
  v: "chlorovyn",
  cmd: "Chlorovyn, use Xylem Surge!",
  myth: "Plants take their food from the soil",
  hook: [
    "For the class science corner, Meher stands a celery stalk in a glass of blue-coloured water. By the next morning, thin blue lines run up the stalk right into the leaves, and a classmate says this proves the plant is drinking its food out of the soil and water.",
    "Jugnu lights the portal and a Glitchling whispers: plants take their food from the soil. Detectives, what does a plant really take from the soil, and where is its food made?"
  ],
  predict: {
    q: "Where does a green plant get its food from?",
    o: ["Ready-made food from the soil", "It makes its own food in its leaves", "From rainwater only", "From insects that land on it"],
    a: 1,
    e: [
      "No. Soil gives water and minerals, not ready-made food.",
      "Correct. Green leaves make food by photosynthesis using sunlight, water and carbon dioxide.",
      "No. Water is only one of the raw materials.",
      "No. Only a few special plants trap insects, and even they make their own food."
    ]
  },
  clues: [
    { h: "Clue 1: Photosynthesis", t: "Green plants make their own food by photosynthesis. Using sunlight and the green pigment chlorophyll, they turn carbon dioxide and water into glucose (a sugar) and give out oxygen. Carbon dioxide + water → glucose + oxygen (in sunlight, with chlorophyll)." },
    { h: "Clue 2: Stomata", t: "Stomata are tiny pores, mostly on the lower surface of a leaf, each guarded by two guard cells that open and close it. Carbon dioxide enters and oxygen leaves through the stomata." },
    { h: "Clue 3: Xylem and phloem", t: "Roots absorb water and minerals from the soil. Xylem tubes carry water and minerals up to the leaves, and phloem tubes carry the food made in the leaves to all parts of the plant." },
    { h: "Clue 4: Starch and transpiration", t: "Extra glucose is stored as starch, which turns blue-black with iodine. Plants also lose water as vapour through stomata; this transpiration cools the leaf and helps pull water up through the xylem." }
  ],
  lab: {
    type: "bench",
    title: "Xylem Surge Leaf Lab",
    aim: "To test a leaf for starch and to observe water moving up through the xylem.",
    materials: ["Green leaf from a plant kept in sunlight", "Beaker of water", "Alcohol (spirit) in a test tube", "Water bath", "Iodine solution", "Petri dish", "Celery stalk", "Coloured water"],
    safety: "Teacher demonstration: alcohol catches fire easily, so warm it only in a water bath, never over a direct flame.",
    vessel: "beaker",
    start: { color: "#dbeafe", level: 0.5, solid: null, label: "Green leaf in water", temp: 25 },
    steps: [
      { b: "Boil the leaf in water", fx: { steam: true, temp: 100, label: "Leaf softens" }, obs: "After a few minutes of boiling, the leaf becomes soft and limp." },
      { b: "Warm the leaf in alcohol in a water bath", fx: { steam: false, color: "#86efac", temp: 70, label: "Alcohol turns green" }, obs: "The alcohol turns green as chlorophyll dissolves out, and the leaf becomes pale." },
      { b: "Rinse the leaf and add iodine", fx: { color: "#1e1b4b", temp: 25, label: "Blue-black: starch present" }, obs: "The pale leaf turns blue-black with iodine, so it contains starch made by photosynthesis." },
      { b: "Test a leaf kept in the dark for two days", fx: { color: "#b45309", label: "Brown: no starch" }, obs: "This leaf only takes the brown colour of iodine, so without sunlight no starch was made." },
      { b: "Stand a celery stalk in coloured water", fx: { color: "#e0413a", label: "Coloured lines in the stalk" }, obs: "After a few hours, coloured lines rise up the stalk into the leaves, showing that xylem carries water upwards." }
    ],
    result: "Leaves make starch only in sunlight, and xylem carries water and minerals up from the roots, so plants make their own food rather than taking it from the soil."
  },
  strike: {
    bust: "Myth busted: Plants take only water and minerals from the soil and make their own food in their leaves by photosynthesis.",
    connect: "Every roti, apple and grain of rice you eat began as sugar made in a leaf using sunlight."
  },
  write: {
    reasons: [
      {
        q: "Give reason: Leaves are called the food factories of a plant.",
        model: "Leaves contain chlorophyll, which traps sunlight. Using this energy, leaves make glucose from carbon dioxide and water by photosynthesis. This food is then sent to all parts of the plant, so leaves are called food factories.",
        keys: ["chlorophyll", "sunlight", "photosynthesis", "carbon dioxide", "water", "glucose"]
      },
      {
        q: "Give reason: Water droplets appear inside a plastic bag tied over the leaves of a potted plant kept in sunlight.",
        model: "Leaves lose water in the form of vapour through their stomata; this is called transpiration. The vapour collects inside the bag. It cools and condenses on the inner surface to form water droplets.",
        keys: ["water vapour", "stomata", "transpiration", "condenses", "droplets"]
      }
    ],
    short: [
      {
        q: "Write the word equation for photosynthesis and name two conditions it needs.",
        model: "Carbon dioxide + water → glucose + oxygen. Photosynthesis needs sunlight and chlorophyll.",
        keys: ["carbon dioxide", "water", "glucose", "oxygen", "sunlight", "chlorophyll"]
      },
      {
        q: "Differentiate between xylem and phloem.",
        model: "Xylem carries water and minerals from the roots up to the leaves. Phloem carries food made in the leaves to all parts of the plant. Water in xylem moves mainly upwards, while food in phloem moves both up and down.",
        keys: ["xylem", "water and minerals", "upwards", "phloem", "food", "all parts"]
      }
    ],
    explain: {
      q: "Write the observation report: a celery stalk placed in coloured water for a few hours.",
      model: "Aim: To show how water moves up a stem. What I did: I placed a fresh celery stalk in water mixed with food colour and left it for a few hours. What I saw: coloured lines appeared along the stalk and the leaf veins turned coloured. What I learnt: water travels up the stem through xylem tubes to reach the leaves.",
      keys: ["aim", "celery", "coloured lines", "leaves", "xylem", "upwards"]
    }
  },
  game: {
    type: "match",
    title: "Label It: leaf",
    intro: "The Glitchling has stripped every label off Chlorovyn's giant leaf model; match each part to what it does.",
    pairs: [
      ["Stomata", "Tiny pores for exchange of gases"],
      ["Guard cells", "Open and close each stoma"],
      ["Xylem", "Carries water and minerals upwards"],
      ["Phloem", "Carries food to all plant parts"],
      ["Chlorophyll", "Green pigment that traps sunlight"],
      ["Leaf blade", "Broad, flat surface that catches sunlight"]
    ]
  },
  quiz: [
    { q: "The green pigment in leaves that traps sunlight is:", o: ["Haemoglobin", "Starch", "Chlorophyll", "Glucose"], a: 2, e: "Chlorophyll absorbs light energy for photosynthesis." },
    { q: "Which gas is given out during photosynthesis?", o: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], a: 0, e: "Plants release oxygen as a by-product of photosynthesis." },
    { q: "Iodine solution turns starch:", o: ["Red", "Green", "Yellow", "Blue-black"], a: 3, e: "The blue-black colour with iodine is the test for starch." },
    { q: "Water and minerals travel up a plant through the:", o: ["Phloem", "Xylem", "Stomata", "Guard cells"], a: 1, e: "Xylem tubes carry water and minerals from roots to leaves." },
    { q: "Loss of water vapour from leaves through stomata is called:", o: ["Photosynthesis", "Respiration", "Transpiration", "Condensation"], a: 2, e: "Transpiration is evaporation of water from the leaves." },
    { q: "A leaf with green and white patches is tested with iodine. Which parts turn blue-black?", o: ["Only the white parts", "The whole leaf", "No part", "Only the green parts"], a: 3, e: "Only the green parts have chlorophyll, so only they make starch." },
    { q: "From the soil, a plant absorbs:", o: ["Water and minerals", "Glucose and starch", "Ready-made food", "Oxygen only"], a: 0, e: "Roots take in water and minerals; food is made in the leaves." },
    { q: "Extra food made by photosynthesis is stored in plants as:", o: ["Protein", "Starch", "Fat only", "Vitamins"], a: 1, e: "Glucose is changed into starch for storage." }
  ],
  home: {
    kit: ["A fresh celery stalk with leaves (or a white flower such as a white carnation or chrysanthemum)", "A glass of water", "Food colour", "A potted plant", "A clear plastic bag", "A thread or rubber band"],
    steps: [
      "Ask an adult to trim the bottom of the celery stalk, then stand it in a glass of water mixed with plenty of food colour.",
      "Check the stalk and leaves after 2 hours and again the next morning.",
      "Cover a few leaves of a watered potted plant with a clear plastic bag and tie it loosely around the stem.",
      "Keep the plant in sunlight for a few hours and then look inside the bag.",
      "Remove the bag after your observation so the leaves stay healthy."
    ],
    safety: "Use a knife only with an adult, do not tie the bag tightly or leave it on overnight, and wash your hands after using food colour.",
    record: "Observation report: aim, what I did, drawings of the celery (before and after) and of the bag on the leaves, what I saw, and what I learnt about xylem and transpiration."
  },
  teacher: {
    flow: "Case 0–5: show a celery stalk that has stood in coloured water. Clue hunt 5–17: write the photosynthesis word equation and show a leaf peel picture of stomata. Lab 17–27: run the starch test steps, then the celery step. Strike 27–32: bust the soil-food myth. Writing desk 32–45: model the food factory reason; students write the plastic bag reason. Game and quiz 45–55. Notebook 55–60: home celery and bag test.",
    watch: "Students think plants eat soil or that fertiliser is plant food. They confuse xylem (water) and phloem (food). Many say plants take in oxygen and give out carbon dioxide during photosynthesis, which is the reverse.",
    marking: "Give-reason: 1 mark for chlorophyll and sunlight or for transpiration through stomata, 1 mark for making glucose or for condensation. Short answers: 1 mark for the equation, 1 mark for conditions; 1 mark per correct difference. Observation report: 1 mark each for aim, observation and conclusion."
  }
},
// ---------- DAY 12 ----------
{
  day: 12,
  case: "The Case of the Growing Changes",
  topic: "Adolescence: A Stage of Growth and Change",
  v: "chlorovyn",
  cmd: "Chlorovyn, use Vine Link!",
  myth: "Everyone grows at the same pace",
  hook: [
    "At the school health check-up, Meher notices that the heights in the class range from quite short to very tall, though everyone is about twelve. Meher's friend Tanvi quietly worries that something is wrong, being one of the shortest.",
    "Jugnu softly lights the portal and a Glitchling spreads a worry: everyone grows at the same pace. Detectives, what is adolescence, and why do friends of the same age grow and change at different times?"
  ],
  predict: {
    q: "Two healthy friends are both 12 years old, but one is 10 cm taller. What is the most likely reason?",
    o: ["The shorter friend is unhealthy", "The taller friend ate more sweets", "People start their growth spurt at different ages", "Height stops changing at 12"],
    a: 2,
    e: [
      "No. Being shorter at 12 is very common and usually perfectly healthy.",
      "No. Sweets do not make you grow taller.",
      "Correct. Each person has their own timetable of growth, partly decided by family traits.",
      "No. Most people keep growing taller for several more years."
    ]
  },
  clues: [
    { h: "Clue 1: What adolescence is", t: "Adolescence is the stage of life between childhood and adulthood, roughly from 10 to 19 years of age. The body and mind change a lot during these years." },
    { h: "Clue 2: Hormones, the messengers", t: "Hormones are chemical messengers made by glands and carried by the blood. During adolescence, hormones cause a growth spurt in height and weight, changes in voice and body shape, and more active sweat and oil glands." },
    { h: "Clue 3: Each person has their own pace", t: "Changes begin at different ages for different people, and girls often start their growth spurt a little earlier than boys. Height depends on family traits, food, sleep and exercise, so comparing yourself with friends is not a fair test." },
    { h: "Clue 4: Caring for a growing body", t: "A balanced diet with proteins, calcium, iron and vitamins, enough sleep, daily exercise and good hygiene keep adolescents healthy. Feeling moody or sensitive at times is normal, and talking to a trusted adult helps." }
  ],
  lab: {
    type: "bench",
    title: "Vine Link Growth Chart Explorer",
    aim: "To understand from a sample growth chart that healthy people grow at different paces during adolescence.",
    materials: ["Sample growth chart of five classmates (made-up data)", "Scale", "Healthy plate poster"],
    safety: "This is a chart activity only; we never compare or comment on any real classmate's body.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Sample growth chart: age 12", temp: null },
    steps: [
      { b: "Plot the heights of five sample friends", fx: { label: "Same age, different heights" }, obs: "Five sample friends, all aged 12, have heights from 140 cm to 158 cm, and all of them are healthy." },
      { b: "Show one friend's height over five years", fx: { label: "Growth spurt" }, obs: "For a few years, this friend grows much faster than before; this fast growth is called the growth spurt." },
      { b: "Compare when the spurts begin", fx: { label: "Different starting ages" }, obs: "Each friend's growth spurt starts at a different age; on average, girls start a little earlier and boys often catch up later." },
      { b: "Open the healthy plate", fx: { glow: "#34D399", label: "Protein, calcium, iron, vitamins" }, obs: "Dal, milk, eggs or paneer, green leafy vegetables, fruits and whole grains give a growing body what it needs." }
    ],
    result: "Growth during adolescence follows each person's own timetable, and a balanced diet, sleep and exercise support healthy growth."
  },
  strike: {
    bust: "Myth busted: Every person grows at their own pace during adolescence, and being taller or shorter than friends is usually normal.",
    connect: "Instead of comparing heights with friends, focus on good food, enough sleep and daily play, which help your own growth."
  },
  write: {
    reasons: [
      {
        q: "Give reason: A balanced diet is especially important during adolescence.",
        model: "During adolescence, the body grows rapidly in height and weight. This growth needs more proteins for body-building, calcium for bones and iron for blood. A balanced diet supplies all these nutrients for healthy growth.",
        keys: ["grows rapidly", "proteins", "calcium", "iron", "nutrients"]
      },
      {
        q: "Give reason: Adolescents should bathe daily and keep their skin clean.",
        model: "During adolescence, sweat glands and oil glands in the skin become more active. Sweat can cause body odour and extra oil can lead to pimples. Bathing daily and washing the face keeps the skin clean and healthy.",
        keys: ["sweat glands", "oil glands", "more active", "body odour", "pimples"]
      }
    ],
    short: [
      {
        q: "What are hormones? State two changes they bring about during adolescence.",
        model: "Hormones are chemical messengers made by glands and carried by the blood to different parts of the body. During adolescence they cause a growth spurt in height and changes in voice (also more active sweat and oil glands).",
        keys: ["chemical messengers", "glands", "blood", "growth", "voice"]
      },
      {
        q: "List four healthy habits for an adolescent.",
        model: "Eat a balanced diet with fruits, vegetables, pulses and milk. Sleep for about nine hours. Exercise or play outdoors every day. Bathe daily and keep clothes clean.",
        keys: ["balanced diet", "sleep", "exercise", "bathe", "clean"]
      }
    ],
    explain: {
      q: "Explain in your own words why two friends of the same age can look very different in height.",
      model: "Every person has their own timetable of growth. The growth spurt during adolescence begins at different ages for different people. Height also depends on family traits, diet, sleep and exercise. So two healthy friends of the same age can have different heights, and both are normal.",
      keys: ["own timetable", "growth spurt", "different ages", "family", "diet", "normal"]
    }
  },
  game: {
    type: "mythfact",
    title: "Myth or Fact",
    intro: "The Glitchling has left a pile of rumours about growing up in the school corridor; sort the facts from the myths.",
    items: [
      { t: "Adolescence is roughly the period from 10 to 19 years of age.", fact: true, why: "This is the stage between childhood and adulthood." },
      { t: "Everyone starts their growth spurt at exactly the same age.", fact: false, why: "Growth spurts begin at different ages for different people." },
      { t: "Hormones are chemical messengers that help control growth.", fact: true, why: "Glands make hormones, which the blood carries around the body." },
      { t: "Pimples mean that a person does not wash.", fact: false, why: "Pimples are mainly due to more active oil glands; washing helps but does not always prevent them." },
      { t: "Most 12- and 13-year-olds need around nine hours of sleep each night.", fact: true, why: "The body grows and repairs itself during sleep." },
      { t: "Skipping meals is a healthy way to stay fit during adolescence.", fact: false, why: "A growing body needs regular, balanced meals." },
      { t: "Feeling moody or sensitive at times is a normal part of adolescence.", fact: true, why: "Changing hormones also affect feelings; talking to a trusted adult helps." },
      { t: "Junk food gives growing bodies all the nutrients they need.", fact: false, why: "Junk food is high in fat, salt or sugar and low in proteins, vitamins and minerals." }
    ]
  },
  quiz: [
    { q: "Adolescence is roughly the period between:", o: ["2 and 6 years", "10 and 19 years", "20 and 30 years", "40 and 50 years"], a: 1, e: "Adolescence lasts roughly from 10 to 19 years of age." },
    { q: "Hormones are best described as:", o: ["Types of bones", "Germs", "Vitamins in food", "Chemical messengers"], a: 3, e: "Hormones are chemical messengers made by glands." },
    { q: "Pimples during adolescence are mainly due to:", o: ["More active oil glands in the skin", "Eating fruits", "Drinking water", "Sleeping well"], a: 0, e: "Extra oil can block skin pores and cause pimples." },
    { q: "Which food is a good source of iron?", o: ["Potato chips", "Soft drinks", "Green leafy vegetables", "Sugar"], a: 2, e: "Green leafy vegetables and jaggery provide iron." },
    { q: "Calcium in the diet is needed mainly for:", o: ["Strong bones and teeth", "Good eyesight only", "Making hair black", "Digesting fat"], a: 0, e: "Calcium from milk and curd builds strong bones and teeth." },
    { q: "Riya is 12 and shorter than most friends in class. What is the best advice?", o: ["Stop eating to stay light", "Take any medicine from the shop", "Avoid playing games", "Everyone grows at their own pace; eat well, sleep and exercise"], a: 3, e: "Growth timing varies; healthy habits support growth." },
    { q: "A balanced diet contains:", o: ["Only carbohydrates", "Carbohydrates, proteins, fats, vitamins, minerals, fibre and water", "Only proteins", "Only fruits"], a: 1, e: "A balanced diet has all nutrients in the right amounts." },
    { q: "If you feel worried about the changes in your body, the best step is to:", o: ["Keep it a secret forever", "Search random websites", "Talk to a trusted adult such as a parent, teacher or doctor", "Compare yourself with film stars"], a: 2, e: "A trusted adult can give correct information and support." }
  ],
  home: {
    kit: ["A plain card or a sheet of paper", "Pen and colour pencils"],
    steps: [
      "Draw a simple plate and colour in the healthy foods you ate today, such as dal, roti, vegetables, fruit or milk.",
      "Write how many hours you slept last night and one way to get a little more rest.",
      "Write one hygiene habit you follow every day, such as bathing or washing your face.",
      "Write one thing that made you feel happy or calm this week.",
      "Set one small healthy goal for the coming week and keep the card somewhere private."
    ],
    safety: "This card is private: share it only if you want to, with a parent, teacher or another trusted adult.",
    record: "In the Detective Notebook, write only the general lesson: aim, what I did (made a healthy-habits card), what I noticed about my habits, and what I learnt about caring for a growing body."
  },
  teacher: {
    flow: "Case 0–5: tell the health check-up story calmly and set a respectful tone. Clue hunt 5–17: keep language simple and factual; invite questions in writing if students feel shy. Lab 17–27: use only the made-up growth chart, never real students. Strike 27–32: bust the same-pace myth. Writing desk 32–45: model the balanced diet reason; students write the hygiene reason. Game and quiz 45–55. Notebook 55–60: explain that the reflection card is private.",
    watch: "Students may tease or compare classmates: stop this firmly and kindly. Common misconceptions: pimples mean poor hygiene, skipping meals keeps you fit, and being shorter means being unhealthy. Some think hormones are medicines rather than natural body messengers.",
    marking: "Give-reason: 1 mark for rapid growth or more active glands, 1 mark for the nutrients or hygiene effect with keywords. Short answers: 1 mark for the definition of hormones, 1 mark for two changes; half a mark per healthy habit. Explain: 1 mark each for own timetable, factors affecting height, and both being normal."
  }
},
// ---------- DAY 13 ----------
{
  day: 13,
  case: "The Case of the Backwards Letters",
  topic: "Light: Shadows and Reflections",
  v: "prismara",
  cmd: "Prismara, use Reflect Flash!",
  myth: "A mirror image is exactly the same as the object",
  hook: [
    "Outside the colony gate, Kabir spots an ambulance with the word AMBULANCE written backwards on its bonnet. A friend laughs that the painter made a mistake, because a mirror shows things exactly as they are anyway.",
    "Jugnu lights the portal and a Glitchling insists: a mirror image is exactly the same as the object. Detectives, how does light travel and reflect, and what is different about the image in a mirror?"
  ],
  predict: {
    q: "Kabir raises the right hand in front of a mirror. The image seems to raise its:",
    o: ["Right hand", "Left hand", "Both hands", "No hand, because images cannot move"],
    a: 1,
    e: [
      "No. The image looks like a person facing you, so its raised hand is on the other side.",
      "Correct. A plane mirror swaps left and right; this is called lateral inversion.",
      "No. Only one hand is raised, so only one hand appears raised.",
      "No. An image in a plane mirror copies every movement at once."
    ]
  },
  clues: [
    { h: "Clue 1: Light travels in straight lines", t: "Light travels in straight lines, which is why we cannot see around a corner. A pinhole camera uses this idea: light from the top of an object goes down through the pinhole, so the image on the screen is upside down (inverted)." },
    { h: "Clue 2: Shadows", t: "Objects are transparent (let light pass, like clear glass), translucent (let some light pass, like butter paper) or opaque (block light, like wood). An opaque object in the path of light forms a dark shadow on the other side." },
    { h: "Clue 3: Reflection", t: "When light falls on a shiny surface like a mirror, it bounces back; this is reflection. The angle at which light strikes the mirror (angle of incidence) is equal to the angle at which it bounces off (angle of reflection)." },
    { h: "Clue 4: The plane mirror image", t: "The image in a plane mirror is upright, the same size as the object, as far behind the mirror as the object is in front, and cannot be caught on a screen (virtual). Its left and right sides are swapped, which is called lateral inversion." }
  ],
  lab: {
    type: "bench",
    title: "Reflect Flash Mirror Lab",
    aim: "To study the image formed by a plane mirror and the image formed by a pinhole camera.",
    materials: ["Plane mirror with stand", "Small toy", "Scale", "Torch with a slit cover", "Protractor", "White screen", "Pinhole camera"],
    safety: "Handle the mirror by its edges and never shine the torch or a reflected beam into anyone's eyes.",
    vessel: "none",
    start: { color: null, level: 0, solid: null, label: "Plane mirror on the table", temp: null },
    steps: [
      { b: "Place the toy 10 cm in front of the mirror", fx: { label: "Image 10 cm behind the mirror" }, obs: "The image is upright, the same size as the toy, and appears 10 cm behind the mirror." },
      { b: "Hold up a card with the letter R", fx: { label: "Letter appears reversed" }, obs: "In the mirror, the letter R appears reversed from left to right: this is lateral inversion." },
      { b: "Shine a light ray at 30° to the normal", fx: { glow: "#fde047", label: "Reflected at 30°" }, obs: "The ray bounces off at 30° on the other side of the normal, so the angle of incidence equals the angle of reflection." },
      { b: "Try to catch the image on a screen", fx: { glow: null, label: "No image on the screen" }, obs: "No image forms on the screen placed behind the mirror, so the image is virtual." },
      { b: "Point a pinhole camera at a lit bulb", fx: { glow: "#fbbf24", label: "Upside-down image" }, obs: "A small, upside-down image of the bulb appears on the screen, because light travels in straight lines through the pinhole." }
    ],
    result: "A plane mirror forms an upright, same-size, virtual and laterally inverted image, while a pinhole camera forms an inverted image because light travels in straight lines."
  },
  strike: {
    bust: "Myth busted: A mirror image is the same size and upright, but its left and right are swapped and it cannot be caught on a screen.",
    connect: "Ambulances have reversed lettering so that drivers ahead can read it correctly in their rear-view mirrors and make way."
  },
  write: {
    reasons: [
      {
        q: "Give reason: AMBULANCE is written in reverse on the front of an ambulance.",
        model: "A plane mirror swaps left and right; this is called lateral inversion. When the driver of a vehicle ahead looks in the rear-view mirror, the reversed word appears correctly as AMBULANCE. The driver can read it quickly and give way.",
        keys: ["lateral inversion", "left and right", "rear-view mirror", "read correctly", "give way"]
      },
      {
        q: "Give reason: We cannot see an object hidden around a corner.",
        model: "We see an object when light from it reaches our eyes. Light travels in straight lines and cannot bend around the corner by itself. So light from the hidden object does not reach our eyes.",
        keys: ["light", "straight lines", "cannot bend", "reach our eyes", "corner"]
      }
    ],
    short: [
      {
        q: "List four characteristics of the image formed by a plane mirror.",
        model: "The image is upright (erect). It is the same size as the object. It is virtual and cannot be obtained on a screen. It is laterally inverted, and it is as far behind the mirror as the object is in front.",
        keys: ["upright", "same size", "virtual", "laterally inverted", "same distance"]
      },
      {
        q: "Differentiate between transparent, translucent and opaque objects, with one example each.",
        model: "Transparent objects let almost all light pass through, for example clear glass. Translucent objects let only some light pass, for example butter paper. Opaque objects do not let any light pass, for example a wooden board.",
        keys: ["transparent", "glass", "translucent", "butter paper", "opaque", "wood"]
      }
    ],
    explain: {
      q: "Explain in your own words how a pinhole camera forms an upside-down image.",
      model: "Light travels in straight lines. Light from the top of an object passes through the pinhole and reaches the bottom of the screen, while light from the bottom of the object reaches the top of the screen. So the image formed on the screen is inverted.",
      keys: ["straight lines", "pinhole", "top", "bottom", "screen", "inverted"]
    }
  },
  game: {
    type: "rapidfire",
    title: "Mirror Writing Challenge",
    intro: "The Glitchling has reversed every sign in the Bureau; answer fast to set the mirrors right.",
    seconds: 12,
    qs: [
      { q: "Which word looks the same in a mirror?", o: ["DAD", "BOB", "MOM", "PIP"], a: 2 },
      { q: "Which letter looks unchanged in a mirror?", o: ["F", "H", "R", "L"], a: 1 },
      { q: "Object 15 cm in front: image is", o: ["15 cm behind", "30 cm behind", "15 cm in front", "7.5 cm behind"], a: 0 },
      { q: "You walk 1 m towards a mirror. The gap to your image shrinks by", o: ["1 m", "2 m", "0.5 m", "No change"], a: 1 },
      { q: "Angle of incidence 40°. Angle of reflection?", o: ["50°", "90°", "80°", "40°"], a: 3 },
      { q: "Image in a pinhole camera is", o: ["Upright", "Inverted", "Virtual", "Not formed"], a: 1 },
      { q: "Which is opaque?", o: ["Clear glass", "Butter paper", "Wooden board", "Clean water"], a: 2 },
      { q: "Your right hand appears in the mirror as", o: ["No hand", "Both hands", "Right hand", "Left hand"], a: 3 }
    ]
  },
  quiz: [
    { q: "Light travels in:", o: ["Straight lines", "Curved lines only", "Zig-zag lines", "Circles"], a: 0, e: "Light travels in straight lines in a uniform medium." },
    { q: "Butter paper is an example of a:", o: ["Transparent object", "Luminous object", "Translucent object", "Opaque object"], a: 2, e: "Butter paper lets only some light pass through." },
    { q: "The image formed by a plane mirror is:", o: ["Real and inverted", "Virtual and upright", "Real and smaller", "Virtual and inverted"], a: 1, e: "A plane mirror image is virtual and erect." },
    { q: "The swapping of left and right in a mirror image is called:", o: ["Reflection", "Refraction", "Shadow", "Lateral inversion"], a: 3, e: "Lateral inversion means left appears right and right appears left." },
    { q: "If the angle of incidence is 25°, the angle of reflection is:", o: ["50°", "25°", "65°", "90°"], a: 1, e: "Angle of incidence always equals angle of reflection." },
    { q: "Rohan stands 2 m in front of a plane mirror. The distance between Rohan and the image is:", o: ["2 m", "1 m", "3 m", "4 m"], a: 3, e: "The image is 2 m behind the mirror, so the total gap is 2 m + 2 m = 4 m." },
    { q: "The shadow of a red ball on a white wall is:", o: ["Dark", "Red", "White", "Rainbow coloured"], a: 0, e: "A shadow is formed where light is blocked, so it is dark whatever the colour of the object." },
    { q: "The image of a tree in a pinhole camera is:", o: ["Upright and coloured", "Laterally inverted only", "Inverted", "Not formed at all"], a: 2, e: "Because light travels in straight lines, the pinhole image is upside down." }
  ],
  home: {
    kit: ["An empty shoe box with its lid", "Butter paper or tracing paper", "Sticky tape", "A pin", "Scissors", "A dark cloth or towel"],
    steps: [
      "With an adult, cut a square window about 5 cm wide in the middle of one short end of the box and tape butter paper over it as a screen.",
      "Ask the adult to make a single small hole with a pin in the middle of the opposite end.",
      "Put the lid on, cover your head and the screen end with the dark cloth, and point the pinhole at a brightly lit window or a lamp.",
      "Look at the image on the butter paper and notice which way up it is.",
      "Move closer to and farther from the object and see how the image size changes."
    ],
    safety: "Use the pin and scissors only with an adult, and never point the camera at the Sun or look at the Sun through it.",
    record: "Observation report: aim, a labelled drawing of my pinhole camera, a drawing of the image I saw, and what I learnt about how light travels."
  },
  teacher: {
    flow: "Case 0–5: show a photo of an ambulance front. Clue hunt 5–17: shine a torch past a hand to show a shadow, then hold up a mirror. Lab 17–27: run the five steps; students write the image characteristics. Strike 27–32: bust the myth with lateral inversion. Writing desk 32–45: model the ambulance reason; students write the corner reason. Game and quiz 45–55: mirror rapid fire then quiz. Notebook 55–60: pinhole camera at home.",
    watch: "Students think a mirror image is upside down, or that the image is on the mirror surface rather than behind it. Many think shadows take the colour of the object. Some think a pinhole camera image is laterally inverted only, not upside down.",
    marking: "Give-reason: 1 mark for lateral inversion or straight-line travel, 1 mark for the use or consequence. Short answers: half a mark per image characteristic; 1 mark per correct type with example. Explain: 1 mark for straight lines, 1 mark for top-bottom swap, 1 mark for inverted image."
  }
},
// ---------- DAY 14 ----------
{
  day: 14,
  case: "The Case of the Shrinking Moon",
  topic: "Earth, Moon and the Sun",
  v: "vyomika",
  cmd: "Vyomika, use Star Map!",
  myth: "The Moon makes its own light",
  hook: [
    "For a week, Meher sketches the Moon from the balcony and sees it growing night after night, then shrinking again after Purnima. Meher's younger cousin is sure the Moon is a giant lamp that turns its own light up and down.",
    "Jugnu lights the portal and a Glitchling agrees: the Moon makes its own light. Detectives, where does moonlight come from, why does the Moon change shape, and when can eclipses happen?"
  ],
  predict: {
    q: "Why does the Moon shine at night?",
    o: ["It burns like a fire", "It is a glowing ball of gas like the Sun", "It is covered with shiny ice that glows", "It reflects light from the Sun"],
    a: 3,
    e: [
      "No. There is no fire on the Moon; it has no air to burn anything.",
      "No. The Moon is a rocky body, not a star.",
      "No. The Moon's surface is mostly grey rock and dust, and it does not glow by itself.",
      "Correct. The Moon has no light of its own; it reflects sunlight towards the Earth."
    ]
  },
  clues: [
    { h: "Clue 1: Borrowed light", t: "The Moon is not luminous: it does not make its own light. We see it because it reflects sunlight. At any time, the half of the Moon facing the Sun is lit and the other half is dark." },
    { h: "Clue 2: Phases of the Moon", t: "As the Moon moves around the Earth, we see different amounts of its sunlit half. It goes from Amavasya (new moon, not visible) to Purnima (full moon) and back in about 29.5 days. These changing shapes are called phases." },
    { h: "Clue 3: Two fortnights", t: "The bright fortnight, when the lit part grows from Amavasya to Purnima, is Shukla paksha. The dark fortnight, when it shrinks back to Amavasya, is Krishna paksha. Seen from India, a growing Moon is lit on its right side." },
    { h: "Clue 4: Eclipses", t: "A lunar eclipse happens when the Earth comes between the Sun and the Moon, so it can occur only on a Purnima night. A solar eclipse happens when the Moon comes between the Sun and the Earth, only on Amavasya. Eclipses do not happen every month because the Moon's orbit is tilted by about 5° to the Earth's orbit. Never look at the Sun directly, even during an eclipse." }
  ],
  lab: {
    type: "moon3d",
    title: "Star Map Moon Phase Simulator",
    aim: "To understand how the positions of the Sun, Earth and Moon cause the phases of the Moon and eclipses.",
    tasks: [
      "Drag the slider to move the Moon around the Earth and watch the lit part seen from Earth change from Amavasya to Purnima and back.",
      "Turn on the Orbit Ring and notice that the Moon's orbit is tilted, so it usually passes above or below the Earth's shadow.",
      "Line up the Sun, Earth and Moon with the Moon behind the Earth to create a lunar eclipse, and check that it is a Purnima night.",
      "Use the Star Map to see that the same face of the Moon always points towards the Earth."
    ],
    result: "Half the Moon is always lit by the Sun; its phases come from how much of that lit half we see, and eclipses happen only when the Sun, Earth and Moon line up exactly."
  },
  strike: {
    bust: "Myth busted: The Moon has no light of its own; it shines by reflecting sunlight, and its shape seems to change because we see different parts of its lit half.",
    connect: "Many Indian festivals follow the Moon: Diwali falls on an Amavasya night and Guru Purnima on a full moon night."
  },
  write: {
    reasons: [
      {
        q: "Give reason: A lunar eclipse can happen only on a full moon night.",
        model: "A lunar eclipse happens when the Earth comes between the Sun and the Moon, and the Earth's shadow falls on the Moon. The Sun, Earth and Moon line up in this order only on a full moon night (Purnima). So a lunar eclipse can occur only on a full moon night.",
        keys: ["earth", "between", "sun and the moon", "shadow", "full moon"]
      },
      {
        q: "Give reason: We always see the same face of the Moon from the Earth.",
        model: "The Moon spins once on its axis in the same time that it takes to go once around the Earth. Because these two times are equal, the same side of the Moon always faces the Earth. The other side is never seen from the Earth.",
        keys: ["spins", "same time", "around the earth", "same side", "faces the earth"]
      }
    ],
    short: [
      {
        q: "Differentiate between Shukla paksha and Krishna paksha.",
        model: "Shukla paksha is the bright fortnight from Amavasya to Purnima, when the visible lit part of the Moon grows each night. Krishna paksha is the dark fortnight from Purnima to Amavasya, when the visible lit part shrinks each night.",
        keys: ["shukla paksha", "amavasya to purnima", "grows", "krishna paksha", "shrinks"]
      },
      {
        q: "Differentiate between a solar eclipse and a lunar eclipse (two points).",
        model: "In a solar eclipse, the Moon comes between the Sun and the Earth; in a lunar eclipse, the Earth comes between the Sun and the Moon. A solar eclipse can occur only on Amavasya, while a lunar eclipse can occur only on Purnima.",
        keys: ["moon between", "earth between", "amavasya", "purnima", "shadow"]
      }
    ],
    explain: {
      q: "Explain in your own words why the Moon seems to change its shape during a month.",
      model: "The Moon does not make its own light; it reflects sunlight, and half of it is always lit. As the Moon moves around the Earth in about 29.5 days, we see different amounts of this lit half. On Amavasya we see none of it, on Purnima we see all of it, and in between we see crescent, half and gibbous shapes.",
      keys: ["reflects sunlight", "half", "moves around the earth", "29.5 days", "amavasya", "purnima"]
    }
  },
  game: {
    type: "sequence",
    title: "Sequence It: Moon phases",
    intro: "The Glitchling has shuffled Meher's Moon diary; put the phases back in order starting from Amavasya, as seen from India.",
    steps: [
      "Amavasya (new moon): no Moon seen",
      "Thin crescent lit on the right",
      "First quarter: right half lit",
      "Waxing gibbous: more than half lit",
      "Purnima (full moon): whole face lit",
      "Waning gibbous: dark part grows from right",
      "Last quarter: left half lit"
    ],
    why: "As the Moon moves around the Earth, we see more of its sunlit half each night until Purnima, and then less each night until the next Amavasya."
  },
  quiz: [
    { q: "The Moon shines at night because it:", o: ["Burns gases", "Has volcanoes that glow", "Makes its own light", "Reflects sunlight"], a: 3, e: "The Moon is not luminous; it reflects light from the Sun." },
    { q: "One complete cycle of the Moon's phases takes about:", o: ["7 days", "29.5 days", "365 days", "24 hours"], a: 1, e: "From one Amavasya to the next takes about 29.5 days." },
    { q: "The full moon day is called:", o: ["Purnima", "Amavasya", "Ashtami", "Ekadashi"], a: 0, e: "Purnima is the full moon day; Amavasya is the new moon day." },
    { q: "A solar eclipse occurs when:", o: ["The Earth is between the Sun and the Moon", "The Sun is between the Earth and the Moon", "The Moon is between the Sun and the Earth", "Clouds cover the Sun"], a: 2, e: "The Moon blocks sunlight from reaching part of the Earth." },
    { q: "How much of the Moon is lit by the Sun at any time?", o: ["All of it", "Half of it", "A quarter of it", "None of it"], a: 1, e: "The half facing the Sun is always lit, whatever phase we see." },
    { q: "Seen from India, the Moon's lit part is on the right side and grows each night. This is:", o: ["Krishna paksha", "A lunar eclipse", "A solar eclipse", "Shukla paksha"], a: 3, e: "A growing (waxing) Moon lit on the right belongs to Shukla paksha." },
    { q: "Eclipses do not happen every month because:", o: ["The Sun moves away every month", "The Moon stops moving", "The Moon's orbit is tilted by about 5°", "The Earth stops rotating"], a: 2, e: "Because of the tilt, the Moon usually passes above or below the Earth's shadow." },
    { q: "The Earth rotates from west to east, so the Sun appears to rise in the:", o: ["East", "West", "North", "South"], a: 0, e: "As the Earth spins west to east, the Sun appears to move from east to west across the sky." }
  ],
  home: {
    kit: ["A torch", "A ball (or an orange) on a stick or pencil", "A dark room", "Notebook for a 7-night Moon diary"],
    steps: [
      "In a dark room, ask a family member to hold the torch still on one side of the room as the Sun.",
      "Hold the ball at arm's length slightly above your head; you are the Earth and the ball is the Moon.",
      "Turn slowly on the spot so the ball moves around you, and watch how much of its lit side you see.",
      "Find the positions for Amavasya, half moon and Purnima, and draw each one.",
      "For the next seven nights, look at the Moon at the same time and draw its shape in your Moon diary."
    ],
    safety: "Never shine the torch into anyone's eyes, go outside at night only with an adult, and never look directly at the Sun.",
    record: "Observation report: aim, what I did with the ball and torch, drawings of the phases I made, a 7-night Moon diary table (date, time, shape drawn), and what I learnt about why phases happen."
  },
  teacher: {
    flow: "Case 0–5: show Meher's week of Moon sketches. Clue hunt 5–17: demonstrate with a ball and a torch after clue 2. Lab 17–27: run the Moon simulator tasks, ending with the lunar eclipse. Strike 27–32: bust the myth with the half-lit Moon. Writing desk 32–45: model the lunar eclipse reason with a line diagram (Sun, Earth, Moon); students write the same-face reason. Game and quiz 45–55: phase sequence then quiz. Notebook 55–60: start the 7-night Moon diary.",
    watch: "Students think phases are caused by the Earth's shadow falling on the Moon (that is an eclipse). Many think a lunar eclipse can happen on any night or every full moon. Some mix up which side is lit in Shukla and Krishna paksha.",
    marking: "Give-reason: 1 mark for the correct order of Sun, Earth and Moon or equal spin and orbit times, 1 mark for the shadow or same face idea. Short answers: 1 mark per correct difference with timing. Explain: 1 mark for reflected sunlight and half lit, 1 mark for movement around the Earth, 1 mark for Amavasya and Purnima examples."
  }
},
// ---------- DAY 15 (GRAND CASE) ----------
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
    "On the final day, the Bureau lights flicker off and Lord Bhram's voice echoes through the halls: every Glitchling from all fourteen cases has been released at once. Chief Anvesha gathers Kabir, Meher and Ishaan for the biggest case of all.",
    "Jugnu shines a spotlight into the darkness, revealing every myth hiding in the shadows. Detectives, use everything you have learnt to bust them all and earn your Science Detective certificate."
  ],
  recap: [
    { h: "Days 1–2: Tea and Ant Bite", t: "Indicators show acids, bases and neutral substances; acids and bases neutralise each other to form salt and water, giving out heat." },
    { h: "Days 3–4: Torch and Spoon", t: "A bulb glows only in a closed circuit; metals are lustrous, malleable, ductile, sonorous and good conductors, with exceptions like mercury and graphite." },
    { h: "Days 6–7: Gate and Spoon Handle", t: "Chemical changes like rusting form new substances; heat flows from hot to cold by conduction, convection and radiation." },
    { h: "Days 8–9: Clock and Heart", t: "A pendulum's time period depends on its length, speed = distance ÷ time, and the four-chambered heart pumps red blood through arteries and veins." },
    { h: "Days 11–12: Celery and Growing Up", t: "Leaves make food by photosynthesis while xylem carries water up; during adolescence everyone grows at their own pace, helped by good food, sleep and hygiene." },
    { h: "Days 13–14: Letters and Moon", t: "A plane mirror image is upright, same size, virtual and laterally inverted; the Moon reflects sunlight, and its phases and eclipses depend on the Sun, Earth and Moon positions." }
  ],
  game: {
    type: "battle",
    title: "Grand Vedyon Battle: The Bureau Mystery",
    intro: "Every Glitchling attacks at once; all the Vedyons stand with the detectives, and each correct answer drives Lord Bhram's army back."
  },
  write: {
    reasons: [
      {
        q: "Give reason: Lime water turns milky when carbon dioxide is passed through it.",
        model: "Carbon dioxide reacts with lime water (calcium hydroxide solution). This forms a new white substance, calcium carbonate, which does not dissolve in water. The tiny white particles make the lime water look milky.",
        keys: ["carbon dioxide", "lime water", "calcium carbonate", "white", "does not dissolve"]
      },
      {
        q: "Give reason: White or light-coloured clothes are preferred in summer.",
        model: "Light-coloured surfaces reflect most of the Sun's radiant heat. They absorb less heat than dark clothes. So white clothes keep the body cooler in summer.",
        keys: ["light-coloured", "reflect", "heat", "absorb less", "cooler"]
      },
      {
        q: "Give reason: The image formed by a plane mirror cannot be obtained on a screen.",
        model: "Reflected light rays from a plane mirror do not actually meet behind the mirror; they only appear to come from there. Such an image is called a virtual image. A virtual image cannot be caught on a screen.",
        keys: ["reflected rays", "do not meet", "appear", "virtual", "screen"]
      }
    ],
    short: [
      {
        q: "Differentiate between conductors and insulators of electricity, with two examples each.",
        model: "Conductors allow electric current to pass through them, for example copper and iron. Insulators do not allow electric current to pass through them, for example rubber and plastic.",
        keys: ["conductors", "allow current", "copper", "insulators", "do not allow", "rubber"]
      },
      {
        q: "Write the word equation for photosynthesis and state where in the plant it takes place.",
        model: "Carbon dioxide + water → glucose + oxygen, in the presence of sunlight and chlorophyll. It takes place mainly in the green leaves of the plant.",
        keys: ["carbon dioxide", "water", "glucose", "oxygen", "leaves"]
      }
    ],
    explain: {
      q: "Write a detective report: choose any one myth from this course and explain, with one experiment or observation, how you busted it.",
      model: "Myth: A heavier bob swings faster. Experiment: I made a pendulum 50 cm long and timed 10 oscillations with one nut and then with two nuts. Observation: both took about 14 seconds. Conclusion: the time period does not depend on the mass of the bob; only changing the length changes it. The myth is busted.",
      keys: ["myth", "experiment", "observation", "conclusion", "busted"]
    }
  },
  quiz: [
    { q: "Which indicator is obtained from lichens?", o: ["Turmeric", "China rose", "Litmus", "Phenolphthalein"], a: 2, e: "Litmus is a natural dye made from lichens." },
    { q: "Toothpaste helps prevent tooth decay because it is:", o: ["Acidic", "Basic", "Neutral", "Sweet"], a: 1, e: "Basic toothpaste neutralises acids made by bacteria in the mouth." },
    { q: "In a circuit with the switch open, the bulb:", o: ["Glows brightly", "Glows dimly", "Does not glow", "Fuses at once"], a: 2, e: "An open switch breaks the path, so no current flows." },
    { q: "Which material is both a good conductor and ductile, and is used for wires?", o: ["Copper", "Sulfur", "Iodine", "Wood"], a: 0, e: "Copper conducts electricity well and can be drawn into wires." },
    { q: "Which of these changes cannot be reversed?", o: ["Melting wax", "Freezing water", "Dissolving salt", "Burning wood"], a: 3, e: "Burning forms new substances like ash and gases." },
    { q: "Painting an iron gate prevents rusting because the paint:", o: ["Adds zinc to the iron", "Keeps air and moisture away", "Turns iron into a non-metal", "Absorbs the rust"], a: 1, e: "Rusting needs air and moisture; paint acts as a barrier." },
    { q: "A sea breeze blows from sea to land:", o: ["During the day", "At night", "Only in winter", "Only during rain"], a: 0, e: "By day, land heats faster and cooler air from the sea moves in." },
    { q: "A steel plate and a wooden table are in the same room, yet the steel feels colder to touch because steel:", o: ["Is at a lower temperature", "Gives out cold", "Reflects light", "Conducts heat away from your hand faster"], a: 3, e: "Both are at room temperature, but steel draws heat from your hand faster." },
    { q: "54 km/h is equal to:", o: ["15 m/s", "54 m/s", "5.4 m/s", "150 m/s"], a: 0, e: "54 × 1000 m ÷ 3600 s = 15 m/s." },
    { q: "Which change makes a pendulum swing faster?", o: ["A heavier bob", "A lighter bob", "A shorter thread", "A longer thread"], a: 2, e: "A shorter pendulum has a shorter time period." },
    { q: "The two lower chambers of the heart are called:", o: ["Atria", "Ventricles", "Valves", "Veins"], a: 1, e: "The ventricles are the lower, pumping chambers." },
    { q: "Thick-walled blood vessels that carry blood away from the heart are:", o: ["Veins", "Capillaries", "Nerves", "Arteries"], a: 3, e: "Arteries carry blood under high pressure away from the heart." },
    { q: "Which raw material for photosynthesis does a leaf take from the air?", o: ["Oxygen", "Nitrogen", "Carbon dioxide", "Water vapour"], a: 2, e: "Carbon dioxide enters the leaf through the stomata." },
    { q: "Food made in the leaves is carried to other parts of the plant by:", o: ["Xylem", "Phloem", "Stomata", "Root hairs"], a: 1, e: "Phloem carries food from the leaves to all plant parts." },
    { q: "Changes in the body during adolescence are controlled by:", o: ["Hormones", "Vitamins", "Bones", "Muscles"], a: 0, e: "Hormones are chemical messengers that control growth and change." },
    { q: "Which habit best supports healthy growth in adolescence?", o: ["Skipping breakfast", "Eating only fried snacks", "Sleeping only four hours", "Eating a balanced diet and sleeping well"], a: 3, e: "Balanced food and enough sleep help the body grow." },
    { q: "The image of a person in a plane mirror is:", o: ["Smaller and upright", "Larger and upright", "Inverted", "Same size and laterally inverted"], a: 3, e: "A plane mirror image is the same size, upright and laterally inverted." },
    { q: "A shadow is formed when light is blocked by a/an:", o: ["Opaque object", "Transparent glass sheet", "Clean water", "Air"], a: 0, e: "Opaque objects do not let light pass through, so a shadow forms behind them." },
    { q: "A solar eclipse can occur only on:", o: ["Purnima", "Amavasya", "Any day of the month", "The first quarter day"], a: 1, e: "The Moon comes between the Sun and the Earth only at new moon (Amavasya)." },
    { q: "The Moon shows phases because:", o: ["The Earth's shadow falls on it every night", "Clouds hide parts of it", "We see different parts of its sunlit half", "The Moon changes its size"], a: 2, e: "As the Moon orbits the Earth, we see changing amounts of its lit half." }
  ],
  teacher: {
    flow: "Case 0–5: play the Lord Bhram story and open the Glitchling gallery. Recap 5–12: students call out one idea per pair of days before each card is shown. Grand battle 12–25: all Vedyons, teams compete. Final test 25–50: 3 give-reasons, 2 short answers, the detective report and the 20-question quiz (20 marks). Progress report 50–60: show each student's scores, award certificates, and explain the parent report.",
    watch: "Watch for the stubborn mix-ups of the course: litmus colours in acids and bases, open versus closed circuits, sea versus land breeze, heavier bob myth, arteries versus veins, xylem versus phloem, phases versus eclipses. Encourage students who were shy on Day 12 without singling anyone out.",
    marking: "Final test out of 20: quiz 20 questions × half a mark = 10 marks; three give-reasons × 2 marks = 6 marks; two short answers × 1 mark = 2 marks; detective report 2 marks (1 for the myth and experiment, 1 for the observation and conclusion). Use the keys listed for each answer; accept correct ideas in the student's own words."
  }
}
];
