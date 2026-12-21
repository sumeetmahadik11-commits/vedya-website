window.SDC = window.SDC || {};
window.SDC[9] = [
  {
    day: 1,
    case: "The Case of the Swollen Raisin",
    topic: "Cell: The Building Block of Life",
    v: "vanadhira",
    cmd: "Vanadhira, use Cell Wall Guard!",
    myth: "Plant and animal cells are identical",
    hook: [
      "Meher's grandmother soaked a handful of dry raisins in water for Sunday kheer in their Pune flat. Two hours later the shrivelled raisins had turned plump and smooth, and Meher wanted to know exactly why.",
      "Jugnu lights the portal and a Glitchling whispers that plant and animal cells are exactly the same, so a raisin cell and a cheek cell must behave alike. Detectives, what is a cell made of, and what makes a plant cell different?"
    ],
    predict: {
      q: "A shrivelled raisin is left in plain water for a few hours. What will happen to it?",
      o: ["It shrinks even more", "It swells up", "It dissolves completely", "Nothing changes"],
      a: 1,
      e: [
        "Shrinking happens in a strong salt or sugar solution, where water moves out of the cells.",
        "Correct: water enters the raisin's cells by osmosis, so the raisin swells.",
        "The cell walls and skin hold the raisin together, so it does not dissolve.",
        "Water does move: from the plain water outside into the concentrated cell sap inside."
      ]
    },
    clues: [
      { h: "Clue 1: The unit of life", t: "Every living thing is made of cells, the basic structural and functional unit of life. Robert Hooke first saw tiny box-like cells in a thin slice of cork in 1665. Some organisms, such as Amoeba, are a single cell, while our body has trillions." },
      { h: "Clue 2: The gatekeeper membrane", t: "The plasma membrane is selectively permeable: it lets some substances through and stops others. Water crosses it by osmosis, moving from a region of higher water concentration to lower water concentration. In a dilute solution a cell gains water (endosmosis); in a concentrated one it loses water (exosmosis)." },
      { h: "Clue 3: Control room and power plants", t: "The nucleus holds chromosomes made of DNA and controls the cell's activities. Mitochondria release energy from food as ATP, ribosomes make proteins, the endoplasmic reticulum and Golgi apparatus make, pack and send materials, and lysosomes digest waste." },
      { h: "Clue 4: Plant cell extras", t: "Plant cells have a rigid cellulose cell wall outside the membrane, a large central vacuole and plastids such as chloroplasts. Animal cells have no cell wall or chloroplasts, only small vacuoles, and usually a centrosome with centrioles. So the two share many organelles but are not identical." }
    ],
    lab: {
      type: "bench",
      title: "Raisin Osmosis Test",
      aim: "To observe how water moves into and out of plant cells by osmosis.",
      materials: ["10 dry raisins", "Beaker", "Water", "Common salt", "Spoon", "Tissue paper"],
      safety: "Do not eat raisins used in an experiment, and wipe up spills at once.",
      vessel: "beaker",
      start: { color: "#dbeafe", level: 0.55, solid: null, label: "Plain water", temp: 25 },
      steps: [
        { b: "Drop in the dry raisins", fx: { solid: "#5b3a29", label: "Dry, wrinkled raisins" }, obs: "The raisins sink and look shrivelled, because most of their water was removed when the grapes were dried." },
        { b: "Wait for four hours", fx: { solid: "#7a4a33", label: "Raisins swell" }, obs: "The raisins are now plump and smooth. The cell sap was more concentrated than the water outside, so water moved into the cells by endosmosis." },
        { b: "Stir in five spoons of salt", fx: { color: "#e6eefc", label: "Strong salt solution" }, obs: "The water around the swollen raisins is now a concentrated salt solution, with less free water than the cell sap." },
        { b: "Wait for another four hours", fx: { solid: "#4a2c20", label: "Raisins shrink" }, obs: "The raisins wrinkle again because water left the cells by exosmosis. While they were swollen, the cell walls kept the cells from bursting." }
      ],
      result: "Water moves across the selectively permeable membrane by osmosis: plant cells swell in plain water and shrink in strong salt solution, while the cell wall stops them from bursting."
    },
    strike: {
      bust: "Myth busted: plant and animal cells share organelles such as the nucleus, mitochondria and plasma membrane, but only plant cells have a cell wall, chloroplasts and a large central vacuole.",
      connect: "Salting raw mango for pickle pulls water out of its cells by the same osmosis that made the raisins swell."
    },
    write: {
      reasons: [
        { q: "Give reason: A raisin swells when it is kept in water.", model: "The cells of a raisin contain concentrated cell sap. When the raisin is placed in water, water enters the cells through the selectively permeable membrane by osmosis (endosmosis). The cells fill with water, so the raisin swells.", keys: ["osmosis", "endosmosis", "selectively permeable", "concentrated", "water enters"] },
        { q: "Give reason: Plant cells do not burst when placed in pure water, but red blood cells do.", model: "Plant cells have a rigid cell wall made of cellulose. As water enters, the wall resists further swelling and the cell becomes firm (turgid). Red blood cells have no cell wall, so they keep taking in water and burst.", keys: ["cell wall", "cellulose", "rigid", "turgid", "burst"] }
      ],
      short: [
        { q: "List three differences between a plant cell and an animal cell.", model: "Plant cell: has a cellulose cell wall; animal cell: has no cell wall. Plant cell: has chloroplasts; animal cell: has no chloroplasts. Plant cell: one large central vacuole; animal cell: small vacuoles, if any.", keys: ["cell wall", "chloroplasts", "large", "vacuole", "small vacuoles"] },
        { q: "State the function of (a) mitochondria and (b) lysosomes.", model: "(a) Mitochondria break down food in respiration and release energy as ATP, so they are called the powerhouse of the cell. (b) Lysosomes contain digestive enzymes that break down worn-out cell parts and germs, so they are called the suicide bags of the cell.", keys: ["energy", "atp", "powerhouse", "digestive enzymes", "suicide bags"] }
      ],
      explain: { q: "Write the observation report: one raisin in plain water and one in strong salt water, checked after six hours.", model: "Aim: to study osmosis in raisins. What I did: put one raisin in plain water and one in strong salt water for six hours. What I saw: the raisin in plain water swelled and became smooth; the raisin in salt water stayed wrinkled or shrank a little more. What I learnt: water moves through a selectively permeable membrane from a region of higher water concentration to lower water concentration; this is osmosis.", keys: ["aim", "osmosis", "swelled", "wrinkled", "higher water concentration", "selectively permeable"] }
    },
    game: {
      type: "match",
      title: "Label It: cell",
      intro: "A Glitchling scrambled the name tags on the Bureau's giant cell model; match each part to its real job.",
      pairs: [
        ["Nucleus", "Controls the cell and holds DNA"],
        ["Mitochondria", "Release energy from food as ATP"],
        ["Ribosomes", "Make proteins"],
        ["Cell wall", "Rigid cellulose layer in plant cells"],
        ["Chloroplast", "Makes food using sunlight"],
        ["Lysosome", "Digests waste and worn-out parts"]
      ]
    },
    quiz: [
      { q: "Who first observed cells, in a thin slice of cork?", o: ["Robert Brown", "Anton van Leeuwenhoek", "Robert Hooke", "Rudolf Virchow"], a: 2, e: "Robert Hooke saw box-like cells in cork in 1665." },
      { q: "Which part of a cell is selectively permeable?", o: ["Plasma membrane", "Cell wall", "Nucleolus", "Starch grain"], a: 0, e: "The plasma membrane lets only some substances pass; the cell wall is freely permeable." },
      { q: "Which organelle is found in plant cells but not in animal cells?", o: ["Mitochondrion", "Ribosome", "Nucleus", "Chloroplast"], a: 3, e: "Chloroplasts (a type of plastid) occur in plant cells, not in animal cells." },
      { q: "The cell wall of a plant cell is mainly made of", o: ["protein", "cellulose", "fat", "chitin"], a: 1, e: "Plant cell walls are made of cellulose; fungal cell walls contain chitin." },
      { q: "Which organelle is called the powerhouse of the cell?", o: ["Golgi apparatus", "Lysosome", "Mitochondrion", "Vacuole"], a: 2, e: "Mitochondria release the energy stored in food as ATP." },
      { q: "A fresh grape is placed in a concentrated sugar solution. After some hours it will", o: ["swell and burst", "shrink as water leaves its cells", "stay exactly the same", "absorb sugar and swell up"], a: 1, e: "The outside solution has less free water, so water leaves the cells by exosmosis." },
      { q: "When a living plant cell loses water and its contents pull away from the cell wall, the process is called", o: ["imbibition", "diffusion", "endosmosis", "plasmolysis"], a: 3, e: "Plasmolysis is the shrinking of cell contents away from the wall because of exosmosis." },
      { q: "Why are lysosomes called the suicide bags of the cell?", o: ["Their enzymes can digest the cell itself if it is damaged", "They store poisonous gases", "They release all the cell's energy at once", "They make the cell divide without stopping"], a: 0, e: "If a cell is badly damaged, lysosomes may burst and their enzymes digest the cell." }
    ],
    home: {
      kit: ["6 to 8 dry raisins", "Two small bowls or glasses", "Water", "Two spoons of salt", "Spoon", "Paper towel"],
      steps: [
        "Look closely at a dry raisin, notice its wrinkles and sketch it.",
        "Fill both bowls with the same amount of water and stir two spoons of salt into one bowl.",
        "Put the same number of raisins in each bowl and note the time.",
        "After six hours, lift the raisins out, pat them dry and compare their size and feel.",
        "Press one raisin from each bowl gently and note which one is firmer."
      ],
      safety: "Do not eat the soaked raisins, and wash your hands after the activity.",
      record: "Aim, what I did, labelled sketches of the raisins before and after in both bowls, what I saw, and what I learnt about osmosis and the cell wall."
    },
    teacher: {
      flow: "Case 0–5: show real dry and soaked raisins on camera and take the prediction poll. Clue hunt 5–17: spend most time on Clue 2 (osmosis) and Clue 4 (plant versus animal table). Lab 17–27: run the raisin test and ask students to name endosmosis or exosmosis at each step. Strike 27–32: Vanadhira's Cell Wall Guard shows why plant cells do not burst. Writing desk 32–45: model the first give-reason answer on screen, then students write the second alone. Game and quiz 45–55: Label It match, then the 8-question quiz. Notebook 55–60: set up the home raisin test.",
      watch: "Students often say water moves towards the dilute side; correct it to water moving towards the more concentrated solution. Many think the cell wall is selectively permeable, but it is the plasma membrane. Some believe animal cells have no vacuoles at all; they have small ones.",
      marking: "Give reason (2 marks): 1 mark for naming osmosis or endosmosis through a selectively permeable membrane, 1 mark for the direction of water (into the concentrated cell sap) and the result. Short answers: 1 mark per correct difference or function. Observation report: aim, method, observation and conclusion, 1 mark each, with osmosis named in the conclusion."
    }
  },
  {
    day: 2,
    case: "The Case of the Bending Stem",
    topic: "Tissues in Action",
    v: "vanadhira",
    cmd: "Vanadhira, use Vine Link!",
    myth: "Every plant cell keeps dividing",
    hook: [
      "After a stormy night in Nagpur, Meher noticed that the young money-plant stem on the balcony had bent with the wind but not snapped, while a dry twig beside it had broken. Meher also wondered why the plant grows longer only at its tips.",
      "Jugnu lights the portal and a Glitchling claims that every plant cell keeps dividing all its life. Detectives, which plant cells really divide, and how do different tissues share the work?"
    ],
    predict: {
      q: "In a growing plant, where are most of the dividing cells found?",
      o: ["Evenly in every part of the plant", "Only in the leaves", "At the tips of roots and shoots", "Only in the bark"],
      a: 2,
      e: [
        "Most plant cells stop dividing once they mature into permanent tissue.",
        "Young leaves grow for a while, but they are not the main growing zones.",
        "Correct: apical meristem at root and shoot tips keeps dividing and makes the plant longer.",
        "The cambium lies just inside the bark and thickens the stem, but growth in length happens at the tips."
      ]
    },
    clues: [
      { h: "Clue 1: Teams of cells", t: "A tissue is a group of cells, similar in structure, that work together to perform a particular function. Multicellular organisms divide the labour among tissues, so one tissue carries water while another gives support." },
      { h: "Clue 2: The dividing zones", t: "Meristematic tissue has small, actively dividing cells with dense cytoplasm, thin cellulose walls, a large nucleus and no large vacuoles. Apical meristem at root and shoot tips increases length, lateral meristem (cambium) increases girth, and intercalary meristem at the base of leaves or internodes adds length there." },
      { h: "Clue 3: Cells that settle down", t: "New cells from meristems take up a fixed shape and job and lose the ability to divide; this is differentiation, and they become permanent tissue. Parenchyma stores food, collenchyma lets young stems and leaf stalks bend without breaking, and sclerenchyma, with lignin in its thick walls, makes parts hard, like coconut husk." },
      { h: "Clue 4: Transport and animal tissues", t: "Xylem (tracheids, vessels, xylem parenchyma, xylem fibres) carries water and minerals upward, and phloem (sieve tubes, companion cells, phloem parenchyma, phloem fibres) carries food in both directions. Animals have epithelial, connective, muscular and nervous tissue; muscle can be striated (voluntary), smooth (involuntary) or cardiac (involuntary and never tiring)." }
    ],
    lab: {
      type: "bench",
      title: "Celery Highway Test",
      aim: "To show that xylem in the vascular bundles carries water up the stem.",
      materials: ["Fresh celery stalk with leaves", "Beaker of water", "Red food colour", "Knife (used by the teacher)", "Hand lens"],
      safety: "Only the teacher uses the knife; food colour can stain hands and clothes.",
      vessel: "beaker",
      start: { color: "#dbeafe", level: 0.5, solid: null, label: "Water", temp: null },
      steps: [
        { b: "Add red food colour", fx: { color: "#e0413a", label: "Coloured water" }, obs: "The water turns deep red, so we can trace where it travels inside the plant." },
        { b: "Stand the celery stalk in it", fx: { label: "Celery placed" }, obs: "The cut end sits in the red water while the leaves stay in the air, where they lose water by transpiration." },
        { b: "Wait for four hours", fx: { level: 0.42, label: "Leaf veins turn red" }, obs: "The water level has dropped and red lines show along the stalk and in the leaf veins. Water has climbed through narrow tubes." },
        { b: "Cut the stalk crosswise", fx: { label: "Red dots = vascular bundles" }, obs: "A ring of red dots appears on the cut surface. Each dot is a vascular bundle, and the red-stained part is the xylem." },
        { b: "Pull out a stringy strand", fx: { glow: "#e0413a", label: "Bundle with collenchyma" }, obs: "The tough strings that peel away are vascular bundles with strands of supporting collenchyma beside them, which is why celery is stringy yet bends easily." }
      ],
      result: "Water and minerals travel up the stem through xylem in the vascular bundles, while supporting tissues around them keep the stalk strong yet flexible."
    },
    strike: {
      bust: "Myth busted: only meristematic cells keep dividing; most plant cells differentiate into permanent tissues and stop dividing.",
      connect: "Mowing a lawn does not kill the grass, because intercalary meristem near the base of each leaf keeps adding new growth."
    },
    write: {
      reasons: [
        { q: "Give reason: Meristematic tissue is found at the tips of roots and shoots.", model: "Meristematic cells divide actively throughout the life of the plant. This apical meristem at the root and shoot tips adds new cells there, causing growth in length. In this way roots reach deeper for water and shoots grow towards light.", keys: ["divide", "apical meristem", "length", "growth", "tips"] },
        { q: "Give reason: The heart muscle can work all through life without getting tired.", model: "The heart is made of cardiac muscle, an involuntary muscle with branched, cylindrical, uninucleate cells. It contracts and relaxes rhythmically throughout life without fatigue, so the heart keeps pumping blood.", keys: ["cardiac muscle", "involuntary", "branched", "rhythmic", "without fatigue"] }
      ],
      short: [
        { q: "Differentiate between xylem and phloem (any two points).", model: "Xylem carries water and minerals; phloem carries food. Xylem transport is mainly upward from the roots; phloem transport can be in both directions. Tracheids and vessels of xylem are dead at maturity; sieve tubes and companion cells of phloem are living.", keys: ["water and minerals", "food", "upward", "both directions", "dead", "living"] },
        { q: "Name the three types of muscle tissue and state where each is found.", model: "Striated (skeletal) muscle: attached to bones of the arms and legs; voluntary. Smooth muscle: in the walls of the stomach, intestine and blood vessels; involuntary. Cardiac muscle: in the heart; involuntary.", keys: ["striated", "smooth", "cardiac", "bones", "intestine", "heart"] }
      ],
      explain: { q: "Explain in your own words how meristematic tissue becomes permanent tissue, giving two examples of permanent tissue and their jobs.", model: "Meristem cells divide to make new cells. The new cells take up a permanent shape, size and function and stop dividing; this change is called differentiation. They then form permanent tissue. Example 1: collenchyma gives flexibility to young stems and leaf stalks. Example 2: sclerenchyma, with lignified walls, makes coconut husk and seed coats hard.", keys: ["divide", "differentiation", "stop dividing", "permanent", "collenchyma", "sclerenchyma"] }
    },
    game: {
      type: "match",
      title: "Match the Clue: tissue and job",
      intro: "A Glitchling swapped the job cards of the Bureau's tissue team; put each tissue back on its real job.",
      pairs: [
        ["Apical meristem", "Increases length at root and shoot tips"],
        ["Xylem", "Carries water and minerals upward"],
        ["Phloem", "Carries food to all parts"],
        ["Collenchyma", "Lets young stems bend without breaking"],
        ["Sclerenchyma", "Makes coconut husk hard and stiff"],
        ["Cardiac muscle", "Contracts rhythmically without ever tiring"]
      ]
    },
    quiz: [
      { q: "Which tissue increases the girth (thickness) of a stem?", o: ["Apical meristem", "Lateral meristem", "Intercalary meristem", "Parenchyma"], a: 1, e: "Lateral meristem (cambium) adds cells sideways and thickens the stem." },
      { q: "The hardness of a coconut husk is due to", o: ["parenchyma", "collenchyma", "phloem", "sclerenchyma"], a: 3, e: "Sclerenchyma cells have thick walls with lignin, which makes the husk hard." },
      { q: "Which of these is a living component of phloem?", o: ["Companion cell", "Tracheid", "Vessel", "Xylem fibre"], a: 0, e: "Companion cells and sieve tubes of phloem are living; tracheids, vessels and xylem fibres belong to xylem." },
      { q: "Which muscle is voluntary?", o: ["Cardiac muscle", "Smooth muscle of the intestine", "Striated muscle of the arm", "Muscle in the wall of a blood vessel"], a: 2, e: "Striated muscles attached to bones move when we decide to move them." },
      { q: "Blood is called a connective tissue because it", o: ["covers the body surface", "has cells in a fluid matrix and links body parts by transport", "carries nerve impulses", "contracts to move bones"], a: 1, e: "Blood has cells floating in a liquid matrix, plasma, and connects all parts of the body." },
      { q: "Grass grows back after mowing mainly because of", o: ["intercalary meristem", "apical meristem of the roots", "sclerenchyma", "xylem vessels"], a: 0, e: "Intercalary meristem near the base of grass leaves keeps dividing after the tops are cut." },
      { q: "A plant cell has dense cytoplasm, a large nucleus, thin walls and no vacuole. It most likely belongs to", o: ["xylem", "cork", "sclerenchyma", "meristem"], a: 3, e: "These are the features of actively dividing meristematic cells." },
      { q: "Which tissue joins a muscle to a bone?", o: ["Ligament", "Cartilage", "Tendon", "Areolar tissue"], a: 2, e: "Tendons are tough, less flexible connective tissue joining muscle to bone; ligaments join bone to bone." }
    ],
    home: {
      kit: ["One fresh celery stalk, or a palak (spinach) stem", "A glass of water", "Food colour or a little washable ink", "Hand lens or phone camera zoom", "Plate"],
      steps: [
        "Stand the celery stalk in coloured water for four to six hours.",
        "Ask an adult to cut a thin slice across the stalk, and look for coloured dots on the cut surface.",
        "Snap the stalk gently and pull out the stringy strands.",
        "Look at the strands and the dots with a hand lens or phone zoom and sketch them.",
        "Compare how easily the fresh stalk bends with how easily a dry twig snaps."
      ],
      safety: "Let an adult do all the cutting with the knife; food colour may stain clothes.",
      record: "Aim, what I did, a sketch of the cut stalk with the coloured vascular bundles labelled, what I saw, and what I learnt about xylem and supporting tissues."
    },
    teacher: {
      flow: "Case 0–5: show a bent money-plant stem and a snapped twig, then take the prediction poll. Clue hunt 5–17: draw a plant on the board and mark apical, lateral and intercalary meristem while teaching Clue 2. Lab 17–27: run the celery test and pause on the cross-section to name xylem. Strike 27–32: Vanadhira's Vine Link joins meristem to permanent tissue to bust the myth. Writing desk 32–45: build the xylem versus phloem table together, then students write the give-reason answers. Game and quiz 45–55: tissue match, then the quiz. Notebook 55–60: explain the celery home experiment.",
      watch: "Students think all plant cells divide or that only roots grow. Many mix up the direction of transport in xylem and phloem. Some use tendon and ligament as if they meant the same thing.",
      marking: "Give reason: 1 mark for active division in meristem, 1 mark for linking it to growth in length at the tips. Short answers: 1 mark per correct point of difference, or half a mark per muscle type with location. Explain: 1 mark for division, 1 for differentiation and loss of division, 1 for each correct example with its job."
    }
  },
  {
    day: 3,
    case: "The Case of the Speeding Scooter",
    topic: "Describing Motion Around Us",
    v: "prakashara",
    cmd: "Prakashara, use Prism Scan!",
    myth: "Distance and displacement are always equal",
    hook: [
      "Kabir's cousin Arjun rides a scooter 2 km from home to the school gate in Indore, then rides straight back for a forgotten lunch box. The trip meter shows 4 km, but Kabir says that, in one sense, Arjun has gone nowhere at all.",
      "Jugnu lights the portal and a Glitchling insists that distance and displacement are always equal. Detectives, how do we describe motion precisely using distance, displacement, speed, velocity and acceleration?"
    ],
    predict: {
      q: "Arjun rides 2 km to school and 2 km back home along the same road. What is Arjun's displacement for the whole trip?",
      o: ["4 km", "2 km", "0 km", "1 km"],
      a: 2,
      e: [
        "4 km is the distance, the total length of the path travelled.",
        "2 km is the displacement only at the school gate, before Arjun turns back.",
        "Correct: Arjun ends at the starting point, so the displacement is zero.",
        "Displacement depends only on the start and end points, not on halving the distance."
      ]
    },
    clues: [
      { h: "Clue 1: Path versus straight line", t: "Distance is the total length of the path travelled; it has only magnitude, so it is a scalar. Displacement is the shortest straight-line distance from the starting point to the final point in a stated direction, so it is a vector. Displacement can be smaller than the distance, or even zero, but never larger." },
      { h: "Clue 2: Speed and velocity", t: "Speed = distance ÷ time and velocity = displacement ÷ time, both measured in m/s. Average speed is total distance ÷ total time. Equal distances in equal intervals of time means uniform motion; otherwise the motion is non-uniform. To change km/h into m/s, multiply by 5/18." },
      { h: "Clue 3: Changing velocity", t: "Acceleration is the rate of change of velocity: a = (v − u) ÷ t, measured in m/s². It is negative (retardation) when a body slows down. For uniform acceleration we use v = u + at, s = ut + ½at² and v² = u² + 2as." },
      { h: "Clue 4: Reading the graphs", t: "On a distance-time graph, a straight sloping line shows uniform speed, and its slope gives the speed. On a velocity-time graph, the slope gives the acceleration and the area under the line gives the displacement. A body moving in a circle at constant speed is still accelerating, because its direction keeps changing." }
    ],
    lab: {
      type: "bench",
      title: "Scooter Motion Tracker",
      aim: "To track a scooter's motion and work out its speed, acceleration and displacement from numbers and graphs.",
      materials: ["Virtual scooter on a straight road", "Stopwatch", "Distance markers every 10 m", "Distance-time and velocity-time plotters"],
      safety: "Real motion experiments are done only in a safe, traffic-free space, never on a road.",
      vessel: "none",
      start: { color: null, level: 0, solid: null, label: "Scooter at rest: u = 0 m/s", temp: null },
      steps: [
        { b: "Accelerate for 5 seconds", fx: { glow: "#7cc4ff", label: "v = 10 m/s after 5 s" }, obs: "The velocity rises from 0 to 10 m/s in 5 s, so a = (10 − 0) ÷ 5 = 2 m/s². The v-t graph is a straight line sloping upward, and the distance covered is s = ½ × 2 × 5² = 25 m." },
        { b: "Cruise for 10 seconds", fx: { glow: null, label: "Steady 10 m/s" }, obs: "The v-t graph is now flat, showing zero acceleration, and the d-t graph is a straight sloping line. Distance covered = 10 × 10 = 100 m." },
        { b: "Apply the brakes", fx: { glow: "#ff8a65", label: "Stops in 4 s" }, obs: "The velocity falls from 10 m/s to 0 in 4 s, so a = −2.5 m/s² (retardation). The area under this part of the v-t graph is ½ × 4 × 10 = 20 m." },
        { b: "Add up the whole trip", fx: { glow: null, label: "Total 145 m in 19 s" }, obs: "Total distance = 25 + 100 + 20 = 145 m in 5 + 10 + 4 = 19 s, so the average speed is about 7.6 m/s." },
        { b: "Ride one lap of the park track", fx: { glow: "#a78bfa", label: "Distance 300 m, displacement 0 m" }, obs: "After one full round of a 300 m circular track, the scooter is back at its starting point: the distance is 300 m but the displacement is zero." }
      ],
      result: "Distance and speed tell how much ground is covered, while displacement, velocity and acceleration also include direction, and motion graphs show all of these at a glance."
    },
    strike: {
      bust: "Myth busted: distance is the whole path length but displacement is only the straight-line change in position, so the two are equal only when a body moves in a straight line without turning back.",
      connect: "An auto-rickshaw meter charges you for the distance travelled, while the straight line between two pins on a map app shows your displacement."
    },
    write: {
      reasons: [
        { q: "Give reason: Displacement can be zero even when the distance travelled is not zero.", model: "Displacement is the shortest straight-line distance between the initial and final positions. If a body comes back to its starting point, for example after one round of a circular track, its initial and final positions are the same. So the displacement is zero, though the distance is the full path length.", keys: ["shortest", "initial and final", "starting point", "zero", "path length"] },
        { q: "Give reason: Uniform circular motion is called accelerated motion.", model: "In circular motion the direction of motion changes at every point. Velocity includes direction, so the velocity keeps changing even at constant speed. A change in velocity means acceleration, so the motion is accelerated.", keys: ["direction", "changes", "velocity", "constant speed", "acceleration"] }
      ],
      short: [
        { q: "Differentiate between speed and velocity (two points).", model: "Speed is the distance travelled per unit time; velocity is the displacement per unit time. Speed is a scalar with magnitude only; velocity is a vector with magnitude and direction. Speed is never negative, but velocity can be negative or zero.", keys: ["distance", "displacement", "scalar", "vector", "direction"] },
        { q: "A car starts from rest and reaches 20 m/s in 10 s. Find its acceleration and the distance it covers.", model: "u = 0, v = 20 m/s, t = 10 s. a = (v − u) ÷ t = (20 − 0) ÷ 10 = 2 m/s². s = ut + ½at² = 0 + ½ × 2 × 10² = 100 m.", keys: ["u = 0", "2 m/s", "100 m", "s = ut"] }
      ],
      explain: { q: "Explain in your own words what the distance-time and velocity-time graphs look like for (a) a body moving with uniform velocity and (b) a body moving with uniform acceleration from rest.", model: "(a) Uniform velocity: the distance-time graph is a straight line sloping upward, and its slope gives the speed. The velocity-time graph is a horizontal line parallel to the time axis, showing zero acceleration. (b) Uniform acceleration from rest: the distance-time graph is a curve that gets steeper with time. The velocity-time graph is a straight sloping line from the origin; its slope gives the acceleration and the area under it gives the displacement.", keys: ["straight line", "slope", "parallel to the time axis", "curve", "area", "acceleration"] }
    },
    game: {
      type: "rapidfire",
      title: "Graph Detective",
      intro: "A Glitchling smudged the numbers on Kabir's motion graphs; read them back before the timer runs out.",
      seconds: 12,
      qs: [
        { q: "A car covers 120 km in 2 h. Average speed?", o: ["240 km/h", "60 km/h", "30 km/h", "122 km/h"], a: 1 },
        { q: "The slope of a distance-time graph gives", o: ["acceleration", "displacement", "speed", "force"], a: 2 },
        { q: "A v-t line parallel to the time axis means", o: ["zero acceleration", "object at rest", "increasing speed", "negative velocity"], a: 0 },
        { q: "Rest to 20 m/s in 5 s. Acceleration?", o: ["100 m/s²", "0.25 m/s²", "15 m/s²", "4 m/s²"], a: 3 },
        { q: "The area under a v-t graph gives", o: ["speed", "displacement", "acceleration", "time"], a: 1 },
        { q: "72 km/h in m/s is", o: ["20 m/s", "7.2 m/s", "72 m/s", "259 m/s"], a: 0 },
        { q: "One full lap of a 400 m track. Displacement?", o: ["400 m", "200 m", "800 m", "0 m"], a: 3 },
        { q: "10 m/s to rest in 5 s. Acceleration?", o: ["2 m/s²", "−50 m/s²", "−2 m/s²", "0.5 m/s²"], a: 2 }
      ]
    },
    quiz: [
      { q: "Which of these is a vector quantity?", o: ["Velocity", "Distance", "Speed", "Time"], a: 0, e: "Velocity has both magnitude and direction." },
      { q: "The SI unit of acceleration is", o: ["m/s", "m", "m/s²", "km/h"], a: 2, e: "Acceleration is change in velocity (m/s) per second, so its unit is m/s²." },
      { q: "A body covers equal distances in equal intervals of time. Its motion is", o: ["non-uniform", "uniform", "accelerated", "circular"], a: 1, e: "Equal distances in equal time intervals is the definition of uniform motion." },
      { q: "The slope of a velocity-time graph gives", o: ["distance", "speed", "displacement", "acceleration"], a: 3, e: "Slope = change in velocity ÷ time = acceleration." },
      { q: "For a body moving in a straight line in one direction only, the displacement is", o: ["equal to the distance", "greater than the distance", "always zero", "double the distance"], a: 0, e: "Without turning, the path and the straight line between start and end are the same." },
      { q: "A train moving at 20 m/s is brought to rest in 40 s with uniform retardation. The distance it covers while stopping is", o: ["800 m", "200 m", "40 m", "400 m"], a: 3, e: "s = average velocity × time = ((20 + 0) ÷ 2) × 40 = 400 m, the area of the v-t triangle." },
      { q: "A girl walks 3 m east and then 4 m north. Her distance and displacement are", o: ["7 m and 7 m", "5 m and 7 m", "7 m and 5 m", "1 m and 5 m"], a: 2, e: "Distance = 3 + 4 = 7 m; displacement = √(3² + 4²) = 5 m towards the north-east." },
      { q: "A ball is thrown straight up and caught again at the same point. For the whole trip,", o: ["distance and displacement are both zero", "displacement is zero but distance is not", "distance is zero but displacement is not", "average speed is zero"], a: 1, e: "The ball returns to its starting point, so displacement is zero, but it travelled up and down." }
    ],
    home: {
      kit: ["A long plank, tray or stiff cardboard to make a ramp", "Two or three books", "A marble or small ball", "Phone stopwatch", "Chalk or tape to mark distances", "Measuring tape"],
      steps: [
        "Raise one end of the ramp on two books and mark 20 cm, 40 cm, 60 cm and 80 cm from the top.",
        "Release the ball from the top without pushing and time how long it takes to reach each mark.",
        "Repeat each timing three times and work out the average time.",
        "Plot a distance-time graph with time on the x-axis and distance on the y-axis.",
        "Check whether the graph is a straight line or a curve, and decide if the motion is uniform or accelerated."
      ],
      safety: "Roll the ball on a table or the floor away from stairs, and pick it up afterwards so nobody slips on it.",
      record: "Aim, what I did, a table of distance and average time, the distance-time graph, what I saw (a curve that gets steeper) and what I learnt about accelerated motion."
    },
    teacher: {
      flow: "Case 0–5: draw Arjun's 2 km trip on the board and take the prediction poll. Clue hunt 5–17: use a circular track for distance versus displacement, then write the three equations of motion with units. Lab 17–27: run the scooter tracker and let students calculate before revealing each observation. Strike 27–32: Prakashara's Prism Scan splits distance from displacement. Writing desk 32–45: model the numerical layout (given, formula, substitution, answer with unit), then students write. Game and quiz 45–55: Graph Detective rapid fire, then the quiz. Notebook 55–60: explain the ramp experiment and the graph.",
      watch: "Students give 4 km as the displacement of a return trip; insist on start and end points. Many forget to convert km/h to m/s before using the equations. Some read a velocity-time graph as if it were a picture of the path.",
      marking: "Give reason: 1 mark for the definition of displacement (initial to final position), 1 mark for an example where the body returns to its start. Numericals: 1 mark for the correct formula and substitution, 1 mark for the answer with the correct unit. Explain: 1 mark for each correct graph shape and 1 mark for linking slope and area to the right quantities."
    }
  },
  {
    day: 4,
    case: "The Case of the Sudden Brake",
    topic: "How Forces Affect Motion",
    v: "prakashara",
    cmd: "Prakashara, use Inertia Dash!",
    myth: "A moving object needs a force to keep moving",
    hook: [
      "Ishaan is standing in a crowded BEST bus in Mumbai when the driver brakes hard to avoid a stray dog. Everyone lurches forward, and Ishaan's water bottle keeps rolling along the floor even after the bus has stopped.",
      "Jugnu lights the portal and a Glitchling announces that a moving object needs a force to keep moving, so somebody must have pushed the bottle. Detectives, what do Newton's laws say about force, inertia and motion?"
    ],
    predict: {
      q: "A ball rolls on a perfectly smooth floor with no friction and no air. What will it do?",
      o: ["Keep moving at the same speed in a straight line", "Slow down and stop soon", "Speed up by itself", "Move in a circle"],
      a: 0,
      e: [
        "Correct: with no unbalanced force acting, it keeps its velocity, as Newton's first law says.",
        "On real floors friction slows a ball down; with no friction, nothing slows it.",
        "No force is acting, so its speed cannot increase.",
        "Moving in a circle needs a force acting towards the centre."
      ]
    },
    clues: [
      { h: "Clue 1: Balanced and unbalanced forces", t: "A force is a push or a pull that can change an object's speed, direction of motion or shape. Balanced forces cancel and do not change the state of motion; an unbalanced (net) force changes the velocity. Friction is a force that opposes motion, which is why rolling objects slow down." },
      { h: "Clue 2: The first law and inertia", t: "An object stays at rest, or keeps moving uniformly in a straight line, unless an unbalanced force acts on it. This tendency to resist a change in its state of motion is inertia, and mass is its measure, so a loaded truck has much more inertia than a bicycle." },
      { h: "Clue 3: Momentum and the second law", t: "Momentum p = mv, measured in kg m/s. The rate of change of momentum is proportional to the applied force and happens in the direction of the force, which gives F = ma. One newton is the force that gives a 1 kg mass an acceleration of 1 m/s²." },
      { h: "Clue 4: Action, reaction and conservation", t: "To every action there is an equal and opposite reaction; the two forces act on different bodies, so they never cancel each other. When no outside force acts, the total momentum before a collision or explosion equals the total momentum after it, which is why a gun recoils when it fires." }
    ],
    lab: {
      type: "bench",
      title: "Inertia and Rocket Bench",
      aim: "To observe inertia of rest and of motion, and action-reaction forces.",
      materials: ["Glass tumbler", "Playing card", "One-rupee coin", "Toy bus with a loose toy passenger", "Balloon", "Straw", "String", "Tape"],
      safety: "Flick the card sideways on a steady table, and never release a balloon close to anyone's face.",
      vessel: "none",
      start: { color: null, level: 0, solid: null, label: "Coin on a card on a glass", temp: null },
      steps: [
        { b: "Flick the card sharply", fx: { label: "Coin drops into the glass" }, obs: "The card shoots away but the coin falls straight into the glass. The quick flick acted on the card, while the coin's inertia of rest kept it in place." },
        { b: "Push the toy bus and stop it suddenly", fx: { glow: "#ff8a65", label: "Passenger tips forward" }, obs: "The bus stops, but the toy passenger keeps moving forward because of its inertia of motion." },
        { b: "Release the balloon on the string", fx: { glow: "#7cc4ff", label: "Air backward, balloon forward" }, obs: "Air rushes out backward (action) and the balloon zooms forward along the string (reaction). The two forces act on different bodies: the air and the balloon." },
        { b: "Blow the balloon bigger and repeat", fx: { glow: "#7cc4ff", label: "Faster and farther" }, obs: "More air leaves with more backward momentum, so the balloon gains more forward momentum and travels farther along the string." }
      ],
      result: "Objects resist changes in their motion because of inertia, and every push produces an equal and opposite push on another body."
    },
    strike: {
      bust: "Myth busted: a moving object keeps moving on its own; a force is needed only to change its velocity or to overcome friction.",
      connect: "Seat belts stop passengers from continuing forward with their inertia when a car brakes suddenly."
    },
    write: {
      reasons: [
        { q: "Give reason: Passengers fall forward when a moving bus stops suddenly.", model: "When the bus is moving, the passengers move with it. When it stops suddenly, their feet in contact with the floor stop with the bus, but the upper body keeps moving forward because of inertia of motion. So the passengers fall forward.", keys: ["inertia of motion", "feet", "upper body", "keeps moving", "stops"] },
        { q: "Give reason: A fielder pulls the hands backward while catching a fast cricket ball.", model: "Pulling the hands back increases the time taken to stop the ball. Force equals the rate of change of momentum, so for the same change in momentum a longer time means a smaller force on the hands (Newton's second law). This reduces the sting and the chance of injury.", keys: ["time", "rate of change of momentum", "smaller force", "increases", "second law"] }
      ],
      short: [
        { q: "State Newton's three laws of motion in one line each.", model: "First law: a body stays at rest or in uniform motion in a straight line unless an unbalanced force acts on it. Second law: the rate of change of momentum is proportional to the applied force and is in the direction of the force (F = ma). Third law: to every action there is an equal and opposite reaction, acting on a different body.", keys: ["unbalanced force", "rate of change of momentum", "f = ma", "equal and opposite", "different body"] },
        { q: "A force of 50 N acts on a 10 kg trolley at rest. Find its acceleration and its velocity after 4 s.", model: "a = F ÷ m = 50 ÷ 10 = 5 m/s². v = u + at = 0 + 5 × 4 = 20 m/s.", keys: ["5 m/s", "20 m/s", "v = u + at", "f ÷ m"] }
      ],
      explain: { q: "Explain in your own words how a balloon rocket moves, using Newton's third law and the conservation of momentum.", model: "The balloon pushes air out backward; this is the action. The air pushes the balloon forward with an equal and opposite force; this is the reaction, acting on a different body. Before release, the total momentum is zero. After release, the backward momentum of the air equals the forward momentum of the balloon, so the total momentum stays zero; momentum is conserved. A real rocket works the same way with hot gases.", keys: ["action", "reaction", "equal and opposite", "momentum", "conserved", "backward"] }
    },
    game: {
      type: "rapidfire",
      title: "Spot the Law",
      intro: "A Glitchling erased the law labels in the Bureau's force files; name the law or the number within 12 seconds.",
      seconds: 12,
      qs: [
        { q: "Force to give 2 kg an acceleration of 3 m/s²?", o: ["5 N", "1.5 N", "6 N", "0.67 N"], a: 2 },
        { q: "Momentum of a 50 kg boy running at 2 m/s?", o: ["100 kg m/s", "25 kg m/s", "52 kg m/s", "200 kg m/s"], a: 0 },
        { q: "Beating a carpet removes dust. Which law?", o: ["Third law", "First law", "Second law", "Law of gravitation"], a: 1 },
        { q: "A rocket rises by pushing gases down. Which law?", o: ["First law", "Second law", "Law of inertia", "Third law"], a: 3 },
        { q: "10 N acts on a 5 kg box. Acceleration?", o: ["50 m/s²", "2 m/s²", "0.5 m/s²", "15 m/s²"], a: 1 },
        { q: "Which has the greatest inertia?", o: ["A football", "A bicycle", "A car", "A loaded truck"], a: 3 },
        { q: "A 1000 kg car accelerates at 2 m/s². Net force?", o: ["500 N", "1002 N", "2000 N", "200 N"], a: 2 },
        { q: "A gun recoils when fired. This shows", o: ["conservation of momentum", "inertia of rest", "balanced forces", "friction"], a: 0 }
      ]
    },
    quiz: [
      { q: "The SI unit of momentum is", o: ["N", "kg m/s²", "J", "kg m/s"], a: 3, e: "Momentum = mass × velocity, so its unit is kg m/s." },
      { q: "The inertia of a body depends on its", o: ["speed", "mass", "shape", "colour"], a: 1, e: "Mass is the measure of inertia." },
      { q: "Two forces of 5 N act on a box in opposite directions along the same line. The box", o: ["does not change its state of motion", "accelerates to the left", "accelerates to the right", "breaks apart"], a: 0, e: "The forces are balanced, so the net force is zero and the motion does not change." },
      { q: "Action and reaction forces do not cancel each other because they", o: ["are unequal", "act in the same direction", "act on different bodies", "act at different times"], a: 2, e: "Forces cancel only when they act on the same body; action and reaction act on two different bodies." },
      { q: "1 newton is equal to", o: ["1 kg m/s", "1 g cm/s²", "1 kg m²/s", "1 kg m/s²"], a: 3, e: "From F = ma, 1 N = 1 kg × 1 m/s²." },
      { q: "A 0.2 kg ball moving at 10 m/s is stopped by a player in 0.1 s. The average force needed is", o: ["20 N", "2 N", "200 N", "0.2 N"], a: 0, e: "Change in momentum = 0.2 × 10 = 2 kg m/s; F = 2 ÷ 0.1 = 20 N." },
      { q: "A 4 kg gun fires a 0.02 kg bullet at 200 m/s. The recoil speed of the gun is", o: ["4 m/s", "0.4 m/s", "1 m/s", "10 m/s"], a: 2, e: "Total momentum stays zero: 4 × v = 0.02 × 200 = 4, so v = 1 m/s backward." },
      { q: "Why does a high jumper land on a thick foam bed instead of hard ground?", o: ["The foam reduces the jumper's mass", "The foam increases the stopping time, so the force is smaller", "The foam removes all momentum instantly", "The foam pushes the jumper upward"], a: 1, e: "A longer stopping time means a smaller rate of change of momentum, so a smaller force." }
    ],
    home: {
      kit: ["Glass tumbler", "Playing card or postcard", "One-rupee coin", "Balloon", "Drinking straw", "3 to 4 m of string", "Sticky tape", "Two chairs"],
      steps: [
        "Place the card on the glass and put the coin in the middle of the card.",
        "Flick the card sharply sideways with your finger and watch where the coin goes.",
        "Thread the straw onto the string and tie the string tightly between two chairs.",
        "Blow up the balloon, pinch its neck shut and tape it under the straw.",
        "Let go of the balloon's neck, measure how far it travels, and repeat with a bigger balloon."
      ],
      safety: "Use a steady table so the glass cannot fall, keep the balloon away from faces, and skip the balloon if you have a latex allergy.",
      record: "Aim, what I did, sketches of both set-ups with action and reaction arrows, the distances travelled, what I saw, and which law each part shows."
    },
    teacher: {
      flow: "Case 0–5: act out a sudden bus stop with a toy on a book and take the prediction poll. Clue hunt 5–17: link Clue 2 to the hook, then solve one F = ma and one momentum example on the board. Lab 17–27: run the inertia and rocket bench; ask which law each step shows. Strike 27–32: Prakashara's Inertia Dash freezes the bus to bust the myth. Writing desk 32–45: model the bus give-reason answer, then students write the fielder answer and the numerical. Game and quiz 45–55: Spot the Law, then the quiz. Notebook 55–60: explain the coin and balloon home experiments.",
      watch: "Students believe a force is needed to keep motion going, which is the myth itself. Many think action and reaction cancel because they are equal. Some confuse mass with weight when talking about inertia.",
      marking: "Give reason: 1 mark for naming inertia of motion (or the rate of change of momentum), 1 mark for explaining which part stops and which keeps moving (or why a longer time reduces force). Laws: 1 mark each. Numerical: 1 mark for acceleration, 1 mark for velocity, both with units. Explain: action-reaction (2 marks) and conservation of momentum (2 marks)."
    }
  },
  {
    day: 5,
    review: true,
    case: "Case Review 1: The Frozen Lab",
    topic: "Days 1 to 4 mixed",
    v: "jugnu",
    cmd: "Jugnu, use Light Trail!",
    myth: "All four Glitchlings return together",
    hook: [
      "On Friday morning the Bureau's lab freezes: the cell model, the celery stalk, Kabir's scooter tracker and the toy bus all stop mid-motion under a grey frost.",
      "Jugnu blazes a Light Trail and finds all four Glitchlings from this week back together, each guarding one frozen exhibit. Detectives, only correct answers can melt each exhibit, so are you ready?"
    ],
    recap: [
      { h: "Day 1: The Swollen Raisin", t: "Cells are the unit of life; water crosses the selectively permeable membrane by osmosis, and only plant cells have a cell wall, chloroplasts and a large central vacuole." },
      { h: "Day 2: The Bending Stem", t: "Only meristems keep dividing; differentiated permanent tissues such as collenchyma, sclerenchyma, xylem and phloem each do a special job." },
      { h: "Day 3: The Speeding Scooter", t: "Displacement is the straight-line change in position; velocity includes direction, and acceleration = (v − u) ÷ t." },
      { h: "Day 4: The Sudden Brake", t: "Objects keep their state of motion unless an unbalanced force acts; F = ma, p = mv, and action-reaction pairs act on different bodies." }
    ],
    game: {
      type: "battle",
      title: "Vedyon Battle: The Frozen Lab",
      intro: "Four Glitchlings have frozen the Bureau's lab; every correct answer lets your Vedyon melt one exhibit and push a Glitchling back through the portal."
    },
    write: {
      reasons: [
        { q: "Give reason: Salt sprinkled on cucumber slices makes them watery after some time.", model: "The salt dissolves in the moisture on the slices and forms a concentrated solution outside the cucumber cells. Water moves out of the cells into this solution by osmosis (exosmosis). The water collects on the surface, so the slices look watery and become limp.", keys: ["concentrated", "exosmosis", "osmosis", "water moves out", "limp"] },
        { q: "Give reason: It is easier to stop a tennis ball than a cricket ball moving at the same speed.", model: "Momentum = mass × velocity. A cricket ball has more mass, so at the same speed it has more momentum. Stopping a body with more momentum needs a larger force (or a longer time), so the tennis ball is easier to stop.", keys: ["momentum", "mass", "velocity", "more momentum", "larger force"] }
      ],
      short: [
        { q: "Name the tissue responsible for: (a) movement of food in plants (b) flexibility in leaf stalks (c) carrying messages in animals (d) increase in length of a root.", model: "(a) Phloem (b) Collenchyma (c) Nervous tissue (d) Apical meristem.", keys: ["phloem", "collenchyma", "nervous", "apical meristem"] },
        { q: "A cyclist moves at 18 km/h. Convert this to m/s and find the distance covered in 2 minutes.", model: "18 km/h = 18 × 5/18 = 5 m/s. Time = 2 min = 120 s. Distance = speed × time = 5 × 120 = 600 m.", keys: ["5/18", "5 m/s", "120 s", "600 m"] }
      ],
      explain: { q: "Explain in your own words why each of this week's four myths was wrong, giving one piece of evidence for each.", model: "Myth 1, plant and animal cells are identical: a raisin's cell wall stops it bursting in water, but red blood cells, with no wall, burst. Myth 2, every plant cell keeps dividing: only meristems at the tips and the cambium divide; permanent tissues have stopped dividing. Myth 3, distance always equals displacement: one round of a track gives a distance but zero displacement. Myth 4, motion needs a force: passengers keep moving forward when a bus stops, because of inertia.", keys: ["cell wall", "meristem", "permanent", "zero displacement", "inertia"] }
    },
    quiz: [
      { q: "Which organelle contains the chromosomes?", o: ["Ribosome", "Vacuole", "Nucleus", "Golgi apparatus"], a: 2, e: "Chromosomes made of DNA are found in the nucleus." },
      { q: "Endoplasmic reticulum with ribosomes attached to its surface is called", o: ["rough ER", "smooth ER", "Golgi body", "plastid"], a: 0, e: "Ribosomes give the rough ER its rough look; it helps make proteins." },
      { q: "Which plant tissue has cells with lignin-thickened walls and no living contents at maturity?", o: ["Parenchyma", "Collenchyma", "Meristem", "Sclerenchyma"], a: 3, e: "Sclerenchyma cells are dead, with thick lignified walls." },
      { q: "Which tissue forms the lining of the mouth and the outer layer of the skin?", o: ["Connective", "Epithelial", "Muscular", "Nervous"], a: 1, e: "Epithelial tissue covers body surfaces and lines cavities." },
      { q: "A runner completes half a lap of a circular track of radius 7 m. The displacement is", o: ["22 m", "44 m", "14 m", "7 m"], a: 2, e: "Half a lap ends at the opposite end of a diameter, so displacement = 2r = 14 m; the distance is πr = 22 m." },
      { q: "A car's velocity changes from 5 m/s to 25 m/s in 4 s. Its acceleration is", o: ["20 m/s²", "5 m/s²", "7.5 m/s²", "100 m/s²"], a: 1, e: "a = (25 − 5) ÷ 4 = 5 m/s²." },
      { q: "Which equation of motion relates final velocity and displacement without time?", o: ["v = u + at", "s = ut + ½at²", "a = (v − u) ÷ t", "v² = u² + 2as"], a: 3, e: "v² = u² + 2as contains no t." },
      { q: "When a horse suddenly starts running, a careless rider tends to fall", o: ["backward", "forward", "sideways to the left", "straight down"], a: 0, e: "The rider's upper body stays at rest because of inertia of rest while the horse moves ahead." },
      { q: "A net force of 12 N gives a body an acceleration of 4 m/s². Its mass is", o: ["48 kg", "16 kg", "3 kg", "8 kg"], a: 2, e: "m = F ÷ a = 12 ÷ 4 = 3 kg." },
      { q: "A boy jumps from a small boat onto the shore. The boat", o: ["moves towards the shore", "moves away from the shore", "rises upward", "stays still"], a: 1, e: "The boy pushes the boat backward as the boat pushes him forward; momentum is conserved." }
    ],
    teacher: {
      flow: "Case 0–5: replay the frozen-lab story and form four teams, one for each Glitchling. Recap 5–15: one student explains each recap card in their own words. Battle 15–35: run the Vedyon Battle and pause after each wrong answer to fix the idea. Writing desk 35–48: students write the two give-reason answers and the numerical, then peer-mark with the keys. Quiz 48–57: the 10-question review quiz. Notebook 57–60: check notebooks for days 1 to 4 and award the first evolution badge.",
      watch: "Students mix up endosmosis and exosmosis. Many forget to convert minutes to seconds or km/h to m/s. Some still say action and reaction cancel each other.",
      marking: "Give reason: 1 mark for the correct principle (osmosis or momentum), 1 mark for linking it to the observation. Short answers: half a mark per correct tissue; numerical: 1 mark for the conversion and 1 mark for the final answer with unit. Explain: 1 mark for each myth with valid evidence (4 marks)."
    }
  },
  {
    day: 6,
    case: "The Case of the Lazy Lever",
    topic: "Work, Energy and Simple Machines",
    v: "prakashara",
    cmd: "Prakashara, use Ray Bridge!",
    myth: "Holding a heavy bag still is doing work",
    hook: [
      "Kabir's aunt stood at a Kochi bus stop holding a heavy vegetable bag for ten minutes and felt completely tired. That evening Kabir watched the society watchman raise a water can to the terrace with a rope and pulley, and started to wonder what work really means.",
      "Jugnu lights the portal and a Glitchling declares that holding a heavy bag still is hard work in science too. Detectives, what is work in science, how is energy stored and changed, and how do simple machines help us?"
    ],
    predict: {
      q: "A person holds a 5 kg bag still for 10 minutes. How much work is done on the bag in the scientific sense?",
      o: ["A lot, because the person feels tired", "Zero, because the bag does not move", "50 J", "It depends on how strong the person is"],
      a: 1,
      e: [
        "Tiredness comes from the muscles using energy inside the body, not from work done on the bag.",
        "Correct: work = force × displacement, and the displacement is zero, so the work done on the bag is zero.",
        "Any amount of work would need the bag to move in the direction of the force.",
        "Strength does not matter here; without displacement there is no work on the bag."
      ]
    },
    clues: [
      { h: "Clue 1: Work needs movement", t: "Work is done when a force moves an object in the direction of the force: W = F × s, measured in joules (1 J = 1 N × 1 m). If the displacement is zero, or the force acts at right angles to the motion, that force does no work. Work is negative when the force opposes the motion, as friction does." },
      { h: "Clue 2: Energy of motion and position", t: "Energy is the capacity to do work and is also measured in joules. Kinetic energy, KE = ½mv², is the energy of motion; potential energy, PE = mgh, is energy stored because of height (g = 9.8 m/s², often taken as 10 m/s²). Energy is never created or destroyed; it only changes from one form to another." },
      { h: "Clue 3: Power", t: "Power is the rate of doing work: P = W ÷ t, measured in watts (1 W = 1 J/s). The commercial unit of energy is the kilowatt-hour: 1 kWh = 3.6 × 10⁶ J, the unit shown on an electricity bill." },
      { h: "Clue 4: Simple machines", t: "A lever is a rigid bar that turns about a fixed point, the fulcrum; it balances when load × load arm = effort × effort arm. Mechanical advantage = load ÷ effort. A single fixed pulley mainly changes the direction of the effort, so pulling down lifts the load up; ideally its mechanical advantage is 1." }
    ],
    lab: {
      type: "bench",
      title: "Lever and Pendulum Bench",
      aim: "To find the balance condition of a lever and to watch energy change between potential and kinetic forms.",
      materials: ["30 cm ruler", "Round pencil as fulcrum", "Identical one-rupee coins", "Pendulum bob of mass 0.1 kg on a string", "Metre scale"],
      safety: "Keep the swinging bob away from faces and stop coins from rolling off the table.",
      vessel: "none",
      start: { color: null, level: 0, solid: null, label: "Ruler balanced on a pencil at 15 cm", temp: null },
      steps: [
        { b: "Place 4 coins 5 cm left of the fulcrum", fx: { label: "Ruler tips left" }, obs: "The ruler tips towards the coins, because there is a turning effect (moment) on the left side only." },
        { b: "Place 2 coins 10 cm right of the fulcrum", fx: { glow: "#7dd3a8", label: "Balanced: 4 × 5 = 2 × 10" }, obs: "The ruler balances. Load × load arm = 4 × 5 = 20 and effort × effort arm = 2 × 10 = 20, so the moments are equal. A longer arm lets a smaller effort balance a bigger load." },
        { b: "Raise the pendulum bob by 0.2 m", fx: { glow: "#ffd36b", label: "PE = 0.1 × 10 × 0.2 = 0.2 J" }, obs: "Taking g = 10 m/s², the raised bob stores potential energy mgh = 0.2 J. It has no kinetic energy because it is held at rest." },
        { b: "Release the bob", fx: { glow: "#7cc4ff", label: "Lowest point: KE = 0.2 J, v = 2 m/s" }, obs: "At the lowest point the potential energy has turned into kinetic energy: ½ × 0.1 × 2² = 0.2 J. The bob then rises on the other side to almost the same height." },
        { b: "Hold the bob still at one side", fx: { glow: null, label: "Displacement 0, work 0 J" }, obs: "Holding the bob still needs a force but produces no displacement, so no work is done on the bob, exactly like holding a heavy bag." }
      ],
      result: "A lever balances when the moments on both sides are equal, a swinging pendulum changes potential energy into kinetic energy and back, and a force without displacement does no work."
    },
    strike: {
      bust: "Myth busted: in science, work is done only when a force causes displacement in its own direction, so holding a bag still does no work on the bag even though the muscles get tired.",
      connect: "A long spanner, a bottle opener and a see-saw let a small effort balance a big load because of the lever principle."
    },
    write: {
      reasons: [
        { q: "Give reason: No work is done when a person holds a heavy bag still.", model: "Work = force × displacement in the direction of the force. When the bag is held still, an upward force acts on it but its displacement is zero. So W = F × 0 = 0, and no work is done on the bag.", keys: ["force", "displacement", "zero", "no work", "direction"] },
        { q: "Give reason: A porter carrying a load on the head and walking on level ground does no work against gravity.", model: "The porter supports the load with an upward force that balances gravity, which acts vertically downward. The load moves horizontally, at right angles to this force. Since there is no displacement in the direction of the force, the work done against gravity is zero.", keys: ["vertical", "horizontal", "right angles", "displacement", "zero"] }
      ],
      short: [
        { q: "Calculate the kinetic energy of a 1000 kg car moving at 20 m/s, and state the work needed to stop it.", model: "KE = ½mv² = ½ × 1000 × 20² = ½ × 1000 × 400 = 200000 J (2 × 10⁵ J). The work needed to stop the car equals its kinetic energy, 200000 J, done by the brakes against its motion.", keys: ["kinetic energy", "400", "200000", "stop"] },
        { q: "Name the three classes of levers with one example each.", model: "Class I: fulcrum between effort and load, for example a see-saw or scissors. Class II: load between fulcrum and effort, for example a nutcracker or wheelbarrow. Class III: effort between fulcrum and load, for example tongs or the human forearm.", keys: ["fulcrum", "load", "effort", "see-saw", "nutcracker", "tongs"] }
      ],
      explain: { q: "Explain in your own words the energy changes in a swinging pendulum, and why it finally stops.", model: "At the highest point the bob is momentarily at rest, so its energy is all potential energy. As it swings down, potential energy changes into kinetic energy, which is greatest at the lowest point. As it rises again, kinetic energy changes back into potential energy. The total mechanical energy stays nearly constant, but air resistance and friction at the support slowly change it into heat, so the pendulum stops. The energy is not destroyed; it changes form.", keys: ["potential", "kinetic", "highest point", "lowest point", "air resistance", "heat"] }
    },
    game: {
      type: "rapidfire",
      title: "Rapid Fire: work and energy",
      intro: "A Glitchling jammed the Bureau's energy meter; answer each work and energy question before the needle drops.",
      seconds: 12,
      qs: [
        { q: "10 N moves a box 5 m. Work done?", o: ["2 J", "15 J", "0.5 J", "50 J"], a: 3 },
        { q: "KE of a 2 kg ball at 3 m/s?", o: ["9 J", "6 J", "18 J", "3 J"], a: 0 },
        { q: "PE of 5 kg on a 2 m shelf (g = 10 m/s²)?", o: ["10 J", "100 J", "50 J", "25 J"], a: 1 },
        { q: "The SI unit of power is the", o: ["joule", "newton", "watt", "kilowatt-hour"], a: 2 },
        { q: "A motor does 600 J in 10 s. Power?", o: ["6000 W", "60 W", "610 W", "6 W"], a: 1 },
        { q: "A nutcracker is which class of lever?", o: ["Class I", "Class III", "Class II", "Not a lever"], a: 2 },
        { q: "Doubling the speed makes KE", o: ["four times", "double", "half", "unchanged"], a: 0 },
        { q: "1 kWh equals", o: ["1000 J", "3600 J", "3.6 × 10⁵ J", "3.6 × 10⁶ J"], a: 3 }
      ]
    },
    quiz: [
      { q: "The SI unit of work is the", o: ["watt", "joule", "newton", "pascal"], a: 1, e: "Work is measured in joules; 1 J = 1 N × 1 m." },
      { q: "The work done by a force is zero when the force is", o: ["along the direction of motion", "opposite to the motion", "very large", "at right angles to the motion"], a: 3, e: "A force perpendicular to the displacement does no work." },
      { q: "A stretched rubber band has", o: ["kinetic energy", "sound energy", "potential energy", "no energy"], a: 2, e: "Energy is stored in the band because of its changed shape: elastic potential energy." },
      { q: "In a lever, the fixed point about which it turns is called the", o: ["fulcrum", "effort", "load", "arm"], a: 0, e: "The lever rotates about the fulcrum." },
      { q: "A single fixed pulley mainly helps by", o: ["reducing the load", "changing the direction of the effort", "doubling the effort", "increasing the mass"], a: 1, e: "Its ideal mechanical advantage is 1; it lets us pull down to lift a load up." },
      { q: "A 50 kg student climbs stairs 4 m high in 10 s. The power developed is (g = 10 m/s²)", o: ["2000 W", "20 W", "200 W", "500 W"], a: 2, e: "Work = mgh = 50 × 10 × 4 = 2000 J; power = 2000 ÷ 10 = 200 W." },
      { q: "A 2 kg stone is dropped from 5 m. Its kinetic energy just before hitting the ground is (g = 10 m/s², no air resistance)", o: ["100 J", "10 J", "50 J", "20 J"], a: 0, e: "PE lost = mgh = 2 × 10 × 5 = 100 J, and all of it becomes kinetic energy." },
      { q: "A load of 300 N is placed 20 cm from the fulcrum of a lever. What effort applied 60 cm from the fulcrum will balance it?", o: ["900 N", "150 N", "50 N", "100 N"], a: 3, e: "Load × load arm = effort × effort arm: 300 × 20 = E × 60, so E = 100 N." }
    ],
    home: {
      kit: ["30 cm ruler", "Round pencil", "10 identical coins", "Notebook"],
      steps: [
        "Balance the ruler on the pencil at its 15 cm mark.",
        "Stack 4 coins on the 10 cm mark, which is 5 cm from the pencil.",
        "Find where 2 coins must sit on the other side to balance the ruler, and note that distance.",
        "Repeat with 3 coins and then 5 coins on the other side, recording each balance distance.",
        "Multiply the number of coins by the distance on each side and compare the two products."
      ],
      safety: "Work on a table, keep coins away from small children, and wash your hands after handling coins.",
      record: "Aim, what I did, a table of coins and distances on both sides with their products, what I saw, and what I learnt about the principle of the lever."
    },
    teacher: {
      flow: "Case 0–5: ask a student to hold a heavy bag on camera and take the prediction poll. Clue hunt 5–17: solve one W = F × s, one KE and one PE example on the board, stating g each time. Lab 17–27: run the lever and pendulum bench and let students predict the balance distance first. Strike 27–32: Prakashara's Ray Bridge links force and displacement to bust the myth. Writing desk 32–45: model the numerical layout, then students write both give-reason answers. Game and quiz 45–55: rapid fire, then the quiz. Notebook 55–60: explain the coin lever home experiment.",
      watch: "Students think feeling tired means work is done. Many forget to square the velocity in KE = ½mv². Some mix up Class II and Class III levers.",
      marking: "Give reason: 1 mark for W = F × s with displacement in the direction of the force, 1 mark for showing the displacement is zero (or perpendicular). Numerical: 1 mark for substitution, 1 mark for the answer in joules. Levers: 1 mark per class with a correct example (accept two correct as full marks if asked for 2). Explain: PE to KE and back (2 marks), loss to heat by air resistance and friction (1 mark), energy conserved (1 mark)."
    }
  },
  {
    day: 7,
    case: "The Case of the Mystery Ink",
    topic: "Exploring Mixtures and Their Separation",
    v: "rasayanox",
    cmd: "Rasayanox, use Ion Blast!",
    myth: "Black ink is one single colour",
    hook: [
      "Ishaan's little sister drew a cat with a black sketch pen at their home in Lucknow, and a drop of water fell on the drawing. Around the black line, rings of blue, yellow and pink slowly spread across the paper.",
      "Jugnu lights the portal and a Glitchling insists that black ink is one single colour and the rings are a trick. Detectives, how do we tell a pure substance from a mixture, and how can mixtures be separated?"
    ],
    predict: {
      q: "Water slowly spreads through a dot of black sketch-pen ink on tissue paper. What will you most likely see?",
      o: ["The dot stays black and does not move", "The ink spreads as one grey patch", "The ink disappears completely", "Different coloured bands separate out"],
      a: 3,
      e: [
        "Water dissolves the dyes, so the ink moves along with the water.",
        "Different dyes travel at different speeds, so they do not stay as one patch.",
        "The dyes do not vanish; they spread out along the paper.",
        "Correct: black ink is a mixture of dyes, and each dye travels a different distance (chromatography)."
      ]
    },
    clues: [
      { h: "Clue 1: Pure or mixed", t: "A pure substance has only one kind of particle and fixed properties; elements such as iron and compounds such as water are pure substances. A mixture has two or more substances that are not chemically combined, in any proportion, each keeping its own properties. Homogeneous mixtures (salt water, air) are uniform throughout; heterogeneous mixtures (sand in water) are not." },
      { h: "Clue 2: Solutions, colloids and suspensions", t: "In a true solution the particles are smaller than about 1 nm; they never settle and they pass through filter paper. In a suspension the particles are big enough to see, settle on standing and can be filtered. In a colloid such as milk, fog or smoke, the particles are in between: they do not settle and cannot be filtered, but they scatter light." },
      { h: "Clue 3: The Tyndall effect", t: "Colloid particles scatter a beam of light so its path becomes visible: the Tyndall effect, seen when sunlight streams through a dusty room or misty trees. A true solution shows no Tyndall effect because its particles are too small. The concentration of a solution can be given as mass by mass percentage = (mass of solute ÷ mass of solution) × 100." },
      { h: "Clue 4: Choosing a separation method", t: "Chromatography separates dyes that dissolve in the same solvent but travel at different speeds. Evaporation recovers salt from sea water, crystallisation gives pure crystals, centrifugation separates cream from milk, a separating funnel separates oil from water, sublimation separates camphor or ammonium chloride from salt, and distillation separates miscible liquids with different boiling points." }
    ],
    lab: {
      type: "bench",
      title: "Ink Chromatography and Tyndall Test",
      aim: "To separate the dyes in black ink and to tell a colloid from a true solution using a light beam.",
      materials: ["Strip of filter paper", "Black water-based sketch pen", "Beaker", "Water", "Torch", "Milk", "Common salt"],
      safety: "Use a low-power torch and never shine any light into anyone's eyes.",
      vessel: "beaker",
      start: { color: "#dbeafe", level: 0.15, solid: null, label: "Paper strip, ink dot above water", temp: null },
      steps: [
        { b: "Dip the strip with the dot above water", fx: { label: "Water climbs the paper" }, obs: "Water rises up the paper strip and soon reaches the black ink dot." },
        { b: "Wait for ten minutes", fx: { glow: "#ff5fae", label: "Blue, yellow and pink bands" }, obs: "The black dot splits into separate bands of blue, yellow and pink at different heights. Each dye dissolves in water but moves up at a different speed, so black ink is a mixture." },
        { b: "Refill the beaker with salt water", fx: { color: "#e8f1fd", level: 0.6, glow: null, label: "Salt water: true solution" }, obs: "The salt dissolves completely and the liquid looks clear; nothing settles at the bottom." },
        { b: "Shine the torch through the salt water", fx: { label: "No beam visible" }, obs: "The beam's path cannot be seen inside the liquid, because dissolved salt particles are far too small to scatter light." },
        { b: "Add a few drops of milk and shine again", fx: { color: "#f1f5f9", glow: "#fff3b0", label: "Beam visible: colloid" }, obs: "The liquid turns slightly cloudy and the torch beam now shows as a bright path. Milk's colloid particles scatter the light: the Tyndall effect." }
      ],
      result: "Black ink is a mixture of dyes that chromatography can separate, and a colloid such as diluted milk shows the Tyndall effect while a true solution such as salt water does not."
    },
    strike: {
      bust: "Myth busted: black ink is a mixture of several dyes, which chromatography separates because each dye travels a different distance with the solvent.",
      connect: "Forensic experts use chromatography to compare inks on documents, and food testers use it to detect added colours in sweets and spices."
    },
    write: {
      reasons: [
        { q: "Give reason: A beam of light is seen through milky water but not through salt water.", model: "Milky water is a colloid whose particles are large enough to scatter light, so the path of the beam becomes visible; this is the Tyndall effect. Salt water is a true solution with particles smaller than about 1 nm, which do not scatter light. So no beam is seen in salt water.", keys: ["colloid", "scatter", "tyndall effect", "true solution", "particles"] },
        { q: "Give reason: Cream is separated from milk by centrifugation and not by filtration.", model: "Fat droplets are spread through milk as a colloid and are too small to be held back by filter paper. In a centrifuge, fast spinning pushes the denser liquid outward while the lighter cream collects separately. So centrifugation separates cream, but filtration cannot.", keys: ["colloid", "too small", "filter paper", "spinning", "lighter", "denser"] }
      ],
      short: [
        { q: "Differentiate between a true solution and a suspension (any three points).", model: "True solution: homogeneous; particles smaller than about 1 nm; particles do not settle; cannot be separated by filtration; does not show the Tyndall effect. Suspension: heterogeneous; particles large and visible; particles settle on standing; can be separated by filtration; scatters a beam of light while the particles are spread through it.", keys: ["homogeneous", "heterogeneous", "settle", "filtration", "visible", "tyndall"] },
        { q: "20 g of salt is dissolved in 180 g of water. Find the mass by mass percentage of the solution.", model: "Mass of solution = mass of solute + mass of solvent = 20 + 180 = 200 g. Mass percentage = (mass of solute ÷ mass of solution) × 100 = (20 ÷ 200) × 100 = 10%.", keys: ["200 g", "solute", "solution", "10%"] }
      ],
      explain: { q: "Write the observation report for sketch-pen chromatography on tissue paper.", model: "Aim: to find whether black sketch-pen ink is a single colour or a mixture. What I did: put a dot of black ink 2 cm above the bottom of a tissue strip and dipped the edge in water, keeping the dot above the water. What I saw: water rose up the strip and the dot split into coloured bands, such as blue, yellow and pink, at different heights. What I learnt: black ink is a mixture of dyes; each dye dissolves in water but travels at a different speed, so chromatography separates them.", keys: ["aim", "above the water", "bands", "mixture", "different speed", "chromatography"] }
    },
    game: {
      type: "match",
      title: "Match the Clue: mixture and method",
      intro: "A Glitchling tipped every mixture in the Bureau's lab into one heap; match each mixture to the method that separates it.",
      pairs: [
        ["Salt from sea water", "Evaporation"],
        ["Cream from milk", "Centrifugation"],
        ["Oil from water", "Separating funnel"],
        ["Camphor from common salt", "Sublimation"],
        ["Dyes in black ink", "Chromatography"],
        ["Acetone from water", "Distillation"]
      ]
    },
    quiz: [
      { q: "Which of these is a compound?", o: ["Air", "Brass", "Water", "Oxygen"], a: 2, e: "Water is made of hydrogen and oxygen chemically combined in a fixed ratio." },
      { q: "Which of these shows the Tyndall effect?", o: ["Milk", "Salt solution", "Sugar solution", "Copper sulphate solution"], a: 0, e: "Milk is a colloid, so it scatters light; the others are true solutions." },
      { q: "Which mixture is homogeneous?", o: ["Sand and water", "Salt dissolved in water", "Oil and water", "Chalk powder in water"], a: 1, e: "Salt dissolves completely and the solution is uniform throughout." },
      { q: "Which method separates ammonium chloride from common salt?", o: ["Filtration", "Centrifugation", "Chromatography", "Sublimation"], a: 3, e: "Ammonium chloride sublimes on heating, while salt stays behind." },
      { q: "In a true solution, the solute particles", o: ["settle at the bottom", "can be seen with the naked eye", "pass through filter paper", "scatter a beam of light"], a: 2, e: "The particles are so small that they pass through filter paper." },
      { q: "Two miscible liquids boil at 56 °C and 100 °C. They can be separated by", o: ["a separating funnel", "simple distillation", "filtration", "sublimation"], a: 1, e: "Miscible liquids with a large difference in boiling points are separated by simple distillation." },
      { q: "A solution contains 15 g of sugar in 135 g of water. Its mass by mass percentage is", o: ["10%", "11.1%", "15%", "90%"], a: 0, e: "Mass of solution = 15 + 135 = 150 g; (15 ÷ 150) × 100 = 10%." },
      { q: "Which statement about a colloid is correct?", o: ["Its particles settle quickly on standing", "It is always a true solution", "It can be separated by ordinary filter paper", "It looks uniform but is actually heterogeneous"], a: 3, e: "A colloid appears homogeneous, but its particles are larger than solution particles, so it is heterogeneous." }
    ],
    home: {
      kit: ["White tissue paper or a coffee filter", "Black and brown water-based sketch pens", "A glass of water", "A pencil and a clip or tape", "Torch", "A glass of water with a few drops of milk", "A glass of salt water"],
      steps: [
        "Cut a long strip of tissue paper and draw a thick black dot 2 cm from the bottom.",
        "Hang the strip from a pencil across the glass so that only the bottom edge touches the water.",
        "Watch for ten minutes and mark how far each colour travels; repeat with the brown pen.",
        "In a dark room, shine the torch from the side through the milky water and then through the salt water.",
        "Note in which glass the path of the beam is visible."
      ],
      safety: "Ask an adult before using scissors, and never shine the torch into anyone's eyes.",
      record: "Aim, what I did, the dried chromatogram pasted in or sketched with colours labelled, a sketch of the two torch-beam glasses, what I saw, and what I learnt about mixtures and colloids."
    },
    teacher: {
      flow: "Case 0–5: show a wet black sketch-pen drawing and take the prediction poll. Clue hunt 5–17: build a table comparing solution, colloid and suspension while teaching Clues 2 and 3, and solve one mass percentage example. Lab 17–27: run the chromatography and Tyndall bench. Strike 27–32: Rasayanox's Ion Blast splits the black dot into its dyes. Writing desk 32–45: model the Tyndall give-reason answer, then students write the centrifugation answer and the numerical. Game and quiz 45–55: mixture and method match, then the quiz. Notebook 55–60: explain both home experiments.",
      watch: "Students call milk a solution; it is a colloid. Many think distillation and evaporation are the same process. In chromatography, some dip the ink dot under the water, which washes the ink away.",
      marking: "Give reason: 1 mark for naming milky water a colloid that scatters light (Tyndall effect), 1 mark for salt water being a true solution with tiny particles. Short answers: 1 mark per correct point of difference; numerical: 1 mark for the mass of solution, 1 mark for the final percentage. Report: aim, method, observation and conclusion, 1 mark each."
    }
  },
  {
    day: 8,
    case: "The Case of the Empty Atom",
    topic: "Journey Inside the Atom",
    v: "rasayanox",
    cmd: "Rasayanox, use Indicator Eye!",
    myth: "Atoms are solid little balls",
    hook: [
      "Ishaan's cousin in Hyderabad is building an atom model from solid plastic balls for a science exhibition. Ishaan reads that if an atom were as big as a cricket stadium, its nucleus would be no bigger than a tiny bead at the centre, and finds it hard to believe.",
      "Jugnu lights the portal and a Glitchling insists that atoms are solid little balls packed tightly together. Detectives, what is inside an atom, and how did scientists find out without ever seeing one?"
    ],
    predict: {
      q: "Fast alpha particles are fired at a very thin sheet of gold foil. What do most of them do?",
      o: ["Bounce straight back", "Pass straight through", "Stick to the foil", "Turn into gold"],
      a: 1,
      e: [
        "Only about 1 in 12000 bounced back in Rutherford's experiment.",
        "Correct: most passed straight through, showing that the atom is mostly empty space.",
        "The particles did not stick; they were detected on a screen around the foil.",
        "Alpha particles do not change into gold or turn the foil into anything else."
      ]
    },
    clues: [
      { h: "Clue 1: Smaller than the atom", t: "Dalton thought atoms could not be divided. Then J.J. Thomson discovered the negatively charged electron in 1897, and E. Goldstein's canal rays led to the discovery of the positive proton. Thomson pictured the atom as a positive sphere with electrons embedded in it, like seeds in a watermelon." },
      { h: "Clue 2: The gold foil surprise", t: "Rutherford fired alpha particles (positively charged helium nuclei) at gold foil about 1000 atoms thick. Most went straight through, some were deflected by small angles, and very few, about 1 in 12000, bounced back. He concluded that an atom is mostly empty space with a tiny, dense, positively charged nucleus at its centre, about 10⁵ times smaller than the atom." },
      { h: "Clue 3: Bohr's shells", t: "Rutherford's model could not explain why revolving electrons do not lose energy and fall into the nucleus. Niels Bohr proposed that electrons move only in certain fixed orbits, or shells (K, L, M, N), and do not radiate energy while in them. A shell can hold at most 2n² electrons, and the outermost shell holds at most 8." },
      { h: "Clue 4: Counting the particles", t: "James Chadwick discovered the neutral neutron in 1932; protons and neutrons together form the nucleus. Atomic number (Z) is the number of protons, and mass number (A) is protons + neutrons. Isotopes have the same Z but different A (carbon-12 and carbon-14); isobars have the same A but different Z (calcium-40 and argon-40). Electrons in the outermost shell decide the valency." }
    ],
    lab: {
      type: "bench",
      title: "Gold Foil Scattering Bench",
      aim: "To see how alpha particle scattering reveals the structure of the atom, and to arrange electrons in Bohr shells.",
      materials: ["Alpha particle source in a lead box", "Thin gold foil", "Circular zinc sulphide screen", "Flash counter", "Bohr shell builder"],
      safety: "Radioactive sources are used only in shielded research labs; this is a virtual simulation.",
      vessel: "none",
      start: { color: null, level: 0, solid: null, label: "Gold foil ready, alpha beam off", temp: null },
      steps: [
        { b: "Switch on the alpha beam", fx: { glow: "#7cc4ff", label: "Most go straight through" }, obs: "Almost all the flashes appear on the screen directly behind the foil. Most alpha particles met nothing in their path, so the atom is mostly empty space." },
        { b: "Watch the sides of the screen", fx: { glow: "#f6c945", label: "A few deflected slightly" }, obs: "A small number of flashes appear at small angles. These particles passed close to something small and positive that pushed them aside." },
        { b: "Watch the screen near the source", fx: { glow: "#ff6b6b", label: "About 1 in 12000 bounces back" }, obs: "Very rarely an alpha particle comes almost straight back. It must have hit a tiny, heavy, positive centre head-on: the nucleus." },
        { b: "Build a sodium atom in Bohr shells", fx: { glow: "#a78bfa", label: "Na (Z = 11): 2, 8, 1" }, obs: "Sodium has 11 electrons: 2 in K, 8 in L and 1 in M. With one electron in its outermost shell, its valency is 1." },
        { b: "Switch to chlorine", fx: { glow: "#7dd3a8", label: "Cl (Z = 17): 2, 8, 7" }, obs: "Chlorine has 2, 8, 7. It needs one more electron to complete its octet, so its valency is also 1." }
      ],
      result: "The atom is mostly empty space with a tiny, dense, positively charged nucleus, and its electrons occupy fixed shells whose outermost electrons decide the valency."
    },
    strike: {
      bust: "Myth busted: atoms are not solid balls; they are mostly empty space, with a tiny dense positive nucleus and electrons arranged in shells around it.",
      connect: "The isotope carbon-14 helps scientists find the age of fossils and ancient wood, and cobalt-60 is used to treat cancer."
    },
    write: {
      reasons: [
        { q: "Give reason: Most alpha particles passed straight through the gold foil.", model: "An atom is mostly empty space. The positive charge and nearly all the mass are concentrated in a very small nucleus at the centre. So most alpha particles met no obstacle and passed straight through the foil.", keys: ["empty space", "nucleus", "very small", "positive charge", "straight through"] },
        { q: "Give reason: Isotopes of an element have the same chemical properties but different physical properties.", model: "Isotopes have the same number of protons and electrons, so their electronic configuration and valency are the same; chemical properties depend on these. They have different numbers of neutrons, so their masses differ, which changes physical properties such as density.", keys: ["same number of protons", "electrons", "electronic configuration", "neutrons", "mass"] }
      ],
      short: [
        { q: "An atom has 13 protons and 14 neutrons. Find its atomic number, mass number and electronic configuration, and name the element.", model: "Atomic number Z = 13. Mass number A = 13 + 14 = 27. Electronic configuration: 2, 8, 3. The element is aluminium, with valency 3.", keys: ["13", "27", "2, 8, 3", "aluminium"] },
        { q: "State two drawbacks of Rutherford's model of the atom.", model: "An electron revolving in a circle is accelerating, so it should radiate energy, spiral inward and fall into the nucleus; the atom would then be unstable, but real atoms are stable. The model also did not explain how electrons are arranged around the nucleus.", keys: ["revolving", "radiate energy", "fall into the nucleus", "unstable", "arranged"] }
      ],
      explain: { q: "Explain in your own words the three observations of Rutherford's gold foil experiment and the conclusion drawn from each.", model: "Observation 1: most alpha particles went straight through the foil; conclusion: most of the atom is empty space. Observation 2: some were deflected by small angles; conclusion: the positive charge occupies a very small space. Observation 3: about 1 in 12000 bounced back; conclusion: all the positive charge and nearly all the mass are packed in a tiny, dense nucleus at the centre. This led to the nuclear model, with electrons revolving around the nucleus.", keys: ["straight through", "empty space", "deflected", "bounced back", "nucleus", "dense"] }
    },
    game: {
      type: "sequence",
      title: "Sequence It: atom models",
      intro: "A Glitchling shuffled the Bureau's timeline of atom discoveries; put the models back in the order scientists built them.",
      steps: [
        "Dalton: atoms are indivisible spheres",
        "Thomson discovers the electron",
        "Thomson's watermelon model of the atom",
        "Rutherford's gold foil reveals the nucleus",
        "Bohr places electrons in fixed shells",
        "Chadwick discovers the neutron"
      ],
      why: "Each experiment exposed a gap in the earlier model, so the picture of the atom improved step by step between 1808 and 1932."
    },
    quiz: [
      { q: "Who discovered the electron?", o: ["J.J. Thomson", "Ernest Rutherford", "James Chadwick", "Niels Bohr"], a: 0, e: "J.J. Thomson discovered the electron in 1897." },
      { q: "Which particle has no charge?", o: ["Proton", "Electron", "Alpha particle", "Neutron"], a: 3, e: "The neutron is electrically neutral." },
      { q: "The maximum number of electrons the L shell can hold is", o: ["2", "18", "8", "32"], a: 2, e: "For the L shell n = 2, so 2n² = 8." },
      { q: "Canal rays, which led to the discovery of the proton, were discovered by", o: ["Dalton", "Goldstein", "Bohr", "Chadwick"], a: 1, e: "E. Goldstein discovered canal rays in 1886." },
      { q: "The mass of an atom is concentrated mainly in its", o: ["nucleus", "K shell", "outermost shell", "electrons"], a: 0, e: "Protons and neutrons in the nucleus carry almost all the mass." },
      { q: "The electronic configuration of magnesium (Z = 12) is", o: ["2, 10", "2, 8, 1, 1", "2, 8, 2", "8, 2, 2"], a: 2, e: "K holds 2, L holds 8 and the remaining 2 go to M." },
      { q: "Carbon-12 and carbon-14 are", o: ["isobars", "different elements", "ions", "isotopes"], a: 3, e: "Both have 6 protons but different numbers of neutrons, so they are isotopes." },
      { q: "An element has mass number 40 and 20 neutrons in its nucleus. Its atomic number and valency are", o: ["20 and 4", "20 and 2", "40 and 2", "18 and 0"], a: 1, e: "Z = 40 − 20 = 20 (calcium, 2, 8, 8, 2), so its valency is 2." }
    ],
    home: {
      kit: ["A large flat piece of cardboard or a tray", "Four books", "A hidden shape cut from thick cardboard (triangle, circle or square)", "5 to 10 marbles", "A partner", "Paper and pencil"],
      steps: [
        "Prop the board on four books so a marble can roll underneath, and ask your partner to hide a cardboard shape under it.",
        "Roll marbles under the board from different sides, one at a time.",
        "Mark on paper where each marble goes in and where it comes out or bounces back.",
        "Use the paths to guess the shape and size of the hidden object.",
        "Lift the board and compare your guess with the real shape."
      ],
      safety: "Play on the floor where marbles cannot roll onto stairs or under furniture, and keep marbles away from small children.",
      record: "Aim, what I did, a sketch of the marble paths and my guessed shape, what I saw, and what I learnt about how Rutherford found the nucleus without seeing it."
    },
    teacher: {
      flow: "Case 0–5: share the stadium-and-bead comparison and take the prediction poll. Clue hunt 5–17: draw the gold foil set-up and link each observation to a conclusion, then practise 2n² filling. Lab 17–27: run the scattering bench and the Bohr shell builder. Strike 27–32: Rasayanox's Indicator Eye looks inside the atom to bust the myth. Writing desk 32–45: model the alpha particle give-reason answer, then students write the isotope answer and the configuration question. Game and quiz 45–55: atom models sequence, then the quiz. Notebook 55–60: explain the hidden-shape home game.",
      watch: "Students think the deflection was caused by electrons; it was the positive nucleus. Many confuse mass number with atomic number or forget that A = protons + neutrons. Some write electronic configurations that put more than 8 electrons in the outermost shell.",
      marking: "Give reason: 1 mark for mostly empty space, 1 mark for the tiny nucleus holding the positive charge and mass. Short answers: half a mark each for Z, A, configuration and name; 1 mark per drawback. Explain: three observations with conclusions, 1 mark each, plus 1 mark for the nuclear model."
    }
  },
  {
    day: 9,
    case: "The Case of the Missing Mass",
    topic: "Atomic Foundations of Matter",
    v: "rasayanox",
    cmd: "Rasayanox, use Bond Weave!",
    myth: "Mass is lost when a gas is formed",
    hook: [
      "For a science fair in Jaipur, Ishaan mixed baking soda and vinegar in an open glass on a kitchen scale. The mixture fizzed wildly, and when the fizzing stopped the scale showed a lower reading than before.",
      "Jugnu lights the portal and a Glitchling declares that mass is destroyed whenever a gas is formed. Detectives, is mass really lost in a chemical reaction, and how do chemists count atoms they cannot see?"
    ],
    predict: {
      q: "Baking soda and vinegar react inside a sealed bottle with a balloon fixed on top. After the fizzing, the total mass of the set-up will",
      o: ["decrease, because a gas is formed", "increase, because the balloon fills up", "become zero", "stay the same"],
      a: 3,
      e: [
        "Mass drops only in an open container, where the carbon dioxide escapes into the air.",
        "The balloon fills with gas made from the substances already inside; no new matter enters.",
        "Matter cannot vanish; the products are all still inside.",
        "Correct: in a closed system, mass is neither created nor destroyed."
      ]
    },
    clues: [
      { h: "Clue 1: Laws of chemical combination", t: "Law of conservation of mass (Lavoisier): in a chemical reaction, the total mass of the reactants equals the total mass of the products. Law of constant proportions (Proust): a pure compound always contains the same elements in the same fixed ratio by mass; water always has hydrogen and oxygen in the mass ratio 1 : 8." },
      { h: "Clue 2: Dalton's atomic theory", t: "Dalton explained these laws: matter is made of tiny atoms that are neither created nor destroyed in a reaction; atoms of one element are identical in mass; and atoms combine in small whole-number ratios to form compounds. In a reaction, atoms only rearrange." },
      { h: "Clue 3: Atomic and molecular mass", t: "Atomic masses are compared with 1/12 of the mass of a carbon-12 atom, called 1 atomic mass unit (u). Molecular mass is the sum of the atomic masses in a molecule: H₂O = 2 × 1 + 16 = 18 u and CO₂ = 12 + 2 × 16 = 44 u. Formulae are written by balancing valencies, for example Al₂O₃ from aluminium (3) and oxygen (2)." },
      { h: "Clue 4: The mole", t: "A mole is the amount of substance that contains 6.022 × 10²³ particles (the Avogadro number). The mass of one mole in grams equals the atomic or molecular mass, so 1 mol of water has a mass of 18 g. Number of moles = given mass ÷ molar mass = number of particles ÷ (6.022 × 10²³)." }
    ],
    lab: {
      type: "bench",
      title: "Sealed Fizz Balance",
      aim: "To test whether the total mass changes when a gas is produced in a closed container.",
      materials: ["Conical flask", "50 mL vinegar", "1 teaspoon baking soda", "Balloon", "Digital balance"],
      safety: "Wear goggles, point the flask away from faces and do not overfill the balloon.",
      vessel: "flask",
      start: { color: "#f4f1e8", level: 0.35, solid: null, label: "Vinegar, baking soda in balloon", temp: null },
      steps: [
        { b: "Weigh the sealed set-up", fx: { label: "Mass = 250.0 g" }, obs: "The flask, vinegar, balloon and baking soda together have a mass of 250.0 g." },
        { b: "Tip the baking soda into the vinegar", fx: { bubbles: true, solid: "#f8fafc", label: "Fizzing: CO₂ forms" }, obs: "The mixture fizzes strongly. Sodium hydrogencarbonate reacts with acetic acid to form sodium acetate, water and carbon dioxide gas." },
        { b: "Watch the balloon", fx: { bubbles: true, solid: null, label: "Balloon inflates" }, obs: "The balloon swells as carbon dioxide collects inside it. The gas is trapped inside the closed system." },
        { b: "Weigh the sealed set-up again", fx: { bubbles: false, label: "Mass = 250.0 g" }, obs: "The reading is still 250.0 g. A kitchen scale may dip very slightly here because the air pushes up on the swollen balloon, not because any mass is lost." },
        { b: "Remove the balloon and weigh", fx: { label: "Mass = 249.4 g" }, obs: "Once the carbon dioxide escapes into the room, the reading falls. Mass only seemed to be lost because the gas left the system." }
      ],
      result: "In a closed container the total mass before and after a reaction stays the same, which supports the law of conservation of mass; mass only seems lost when a gas escapes."
    },
    strike: {
      bust: "Myth busted: mass is not lost when a gas is formed; atoms only rearrange, so in a closed system the total mass stays the same.",
      connect: "Cakes rise because carbon dioxide from baking soda gets trapped in the batter; the gas is made from the ingredients, not from nothing, and it is not destroyed."
    },
    write: {
      reasons: [
        { q: "Give reason: The mass stays the same when vinegar and baking soda react in a closed bottle.", model: "In a chemical reaction, atoms are neither created nor destroyed; they only rearrange to form new substances. In a closed bottle, the carbon dioxide formed cannot escape. So the total mass of the products equals the total mass of the reactants, as the law of conservation of mass states.", keys: ["atoms", "rearrange", "closed", "cannot escape", "conservation of mass"] },
        { q: "Give reason: The molar mass of oxygen gas is 32 g, though the atomic mass of oxygen is 16 u.", model: "Oxygen gas exists as diatomic molecules (O₂), each made of two oxygen atoms. Its molecular mass is 2 × 16 = 32 u. So one mole of oxygen molecules has a mass of 32 g.", keys: ["diatomic", "two oxygen atoms", "molecular mass", "32"] }
      ],
      short: [
        { q: "Calculate the number of moles and the number of molecules in 36 g of water (H = 1 u, O = 16 u).", model: "Molar mass of H₂O = 2 × 1 + 16 = 18 g/mol. Number of moles = 36 ÷ 18 = 2 mol. Number of molecules = 2 × 6.022 × 10²³ = 1.2044 × 10²⁴.", keys: ["18", "2 mol", "6.022", "1.2044"] },
        { q: "Write the chemical formulae of (a) aluminium oxide (b) calcium chloride (c) sodium sulphate (d) magnesium hydroxide.", model: "(a) Al₂O₃ (b) CaCl₂ (c) Na₂SO₄ (d) Mg(OH)₂. Each formula is written by criss-crossing the valencies of the ions. Typed without subscripts: Al2O3, CaCl2, Na2SO4, Mg(OH)2.", keys: ["al2o3", "cacl2", "na2so4", "mg(oh)2"] }
      ],
      explain: { q: "Write the observation report for the sealed baking soda and vinegar experiment, and name the law it supports.", model: "Aim: to check whether mass changes when a gas is produced. What I did: poured vinegar into a bottle, put baking soda in a balloon, fixed the balloon over the mouth and weighed the set-up; then tipped the baking soda in and weighed it again. What I saw: fizzing, the balloon inflated, and the mass stayed the same; when the balloon was removed, the mass fell. What I learnt: carbon dioxide was formed but not destroyed, so mass is conserved in a closed system (law of conservation of mass).", keys: ["aim", "balloon", "stayed the same", "carbon dioxide", "closed", "conservation of mass"] }
    },
    game: {
      type: "rapidfire",
      title: "Rapid Fire: moles",
      intro: "A Glitchling scrambled the Bureau's mole-counting machine; feed it the right numbers before it overheats.",
      seconds: 12,
      qs: [
        { q: "Molar mass of H₂O (H = 1, O = 16)?", o: ["17 g/mol", "18 g/mol", "16 g/mol", "34 g/mol"], a: 1 },
        { q: "Moles in 44 g of CO₂ (C = 12, O = 16)?", o: ["2 mol", "0.5 mol", "44 mol", "1 mol"], a: 3 },
        { q: "Particles in 1 mole of any substance?", o: ["6.022 × 10²³", "6.022 × 10²²", "1000", "12"], a: 0 },
        { q: "Molecules in 0.5 mol of O₂?", o: ["6.022 × 10²³", "1.2044 × 10²⁴", "3.011 × 10²³", "16"], a: 2 },
        { q: "Mass of 2 mol NaCl (Na = 23, Cl = 35.5)?", o: ["58.5 g", "117 g", "29.25 g", "234 g"], a: 1 },
        { q: "Moles in 8 g of oxygen atoms (O = 16)?", o: ["2 mol", "8 mol", "128 mol", "0.5 mol"], a: 3 },
        { q: "Molecular mass of NH₃ (N = 14, H = 1)?", o: ["15 u", "18 u", "17 u", "42 u"], a: 2 },
        { q: "Mass of 1 mole of carbon-12 atoms?", o: ["12 g", "12 u", "1 g", "6 g"], a: 0 }
      ]
    },
    quiz: [
      { q: "Who stated the law of conservation of mass?", o: ["Dalton", "Proust", "Lavoisier", "Avogadro"], a: 2, e: "Antoine Lavoisier established that mass is conserved in chemical reactions." },
      { q: "In water, hydrogen and oxygen are always combined in the mass ratio", o: ["2 : 1", "1 : 8", "8 : 1", "1 : 16"], a: 1, e: "2 g of hydrogen combines with 16 g of oxygen, a ratio of 1 : 8 by mass (law of constant proportions)." },
      { q: "One atomic mass unit is defined as", o: ["the mass of one hydrogen atom", "the mass of one proton exactly", "1/16 of the mass of an oxygen atom", "1/12 of the mass of a carbon-12 atom"], a: 3, e: "Atomic masses are compared with one-twelfth of a carbon-12 atom." },
      { q: "The valency of aluminium is 3 and that of the sulphate ion is 2. The formula of aluminium sulphate is", o: ["Al₂(SO₄)₃", "Al₃(SO₄)₂", "AlSO₄", "Al(SO₄)₃"], a: 0, e: "Criss-crossing the valencies gives Al₂(SO₄)₃." },
      { q: "The molecular mass of CaCO₃ (Ca = 40, C = 12, O = 16) is", o: ["68 u", "84 u", "100 u", "116 u"], a: 2, e: "40 + 12 + 3 × 16 = 100 u." },
      { q: "How many atoms are present in 0.5 mol of sodium?", o: ["3.011 × 10²³", "6.022 × 10²³", "11.5", "1.2044 × 10²⁴"], a: 0, e: "0.5 × 6.022 × 10²³ = 3.011 × 10²³ atoms." },
      { q: "5.6 g of iron (Fe = 56) contains", o: ["1 mol of atoms", "0.1 mol of atoms", "10 mol of atoms", "56 atoms"], a: 1, e: "Moles = 5.6 ÷ 56 = 0.1 mol." },
      { q: "When 12 g of carbon burns completely in 32 g of oxygen, the mass of carbon dioxide formed is", o: ["20 g", "32 g", "12 g", "44 g"], a: 3, e: "By the law of conservation of mass, 12 g + 32 g = 44 g of CO₂." }
    ],
    home: {
      kit: ["Empty plastic bottle (500 mL)", "Half a cup of vinegar", "Two teaspoons of baking soda", "Balloon", "Funnel or paper cone", "Kitchen weighing scale"],
      steps: [
        "Pour the vinegar into the bottle.",
        "Use the funnel to put the baking soda inside the balloon.",
        "Stretch the balloon over the bottle's mouth without letting the soda fall in, and weigh the whole set-up.",
        "Lift the balloon so the soda drops into the vinegar, wait until the fizzing stops, and weigh again.",
        "Remove the balloon pointing away from your face, let the gas out and weigh once more."
      ],
      safety: "Do this with an adult; keep the bottle pointed away from faces, wash off any splash with water, and do not taste the mixture.",
      record: "Aim, what I did, the three mass readings in a table, what I saw, and what I learnt about the law of conservation of mass; note that a tiny dip in the second reading can come from air pushing up on the swollen balloon."
    },
    teacher: {
      flow: "Case 0–5: show an open fizzing glass on a scale and take the prediction poll. Clue hunt 5–17: state both laws, then work through molecular mass and mole calculations step by step. Lab 17–27: run the sealed fizz balance and discuss why the open glass lost mass. Strike 27–32: Rasayanox's Bond Weave shows atoms rearranging, not vanishing. Writing desk 32–45: model the mole numerical layout, then students write both give-reason answers and the formulae. Game and quiz 45–55: mole rapid fire, then the quiz. Notebook 55–60: explain the balloon-bottle home experiment.",
      watch: "Students believe gases have no mass. Many forget that O₂, N₂ and H₂ are diatomic when finding molar mass. Some confuse the number of moles with the number of particles.",
      marking: "Give reason: 1 mark for atoms being rearranged and not destroyed, 1 mark for the closed bottle keeping the gas in. Numerical: 1 mark for molar mass, 1 mark for moles, 1 mark for the number of molecules. Formulae: half a mark each. Report: aim, method, observation (including the open-balloon reading) and law named, 1 mark each."
    }
  },
  {
    day: 10,
    review: true,
    case: "Case Review 2: The Atom Heist",
    topic: "Days 6 to 9 mixed",
    v: "jugnu",
    cmd: "Jugnu, use Light Trail!",
    myth: "Glitchlings mix up atoms, mass and energy",
    hook: [
      "On Friday the Bureau's atom vault is found broken open: the mole machine's numbers are scrambled, the lever has lost its balance and the gold foil screen has gone blank.",
      "Jugnu blazes a Light Trail into the vault, where the Glitchlings boast that they have mixed up atoms, mass and energy for good. Detectives, win the battle and put every idea back where it belongs."
    ],
    recap: [
      { h: "Day 6: The Lazy Lever", t: "Work = force × displacement, so no displacement means no work; KE = ½mv², PE = mgh, and a lever balances when load × load arm = effort × effort arm." },
      { h: "Day 7: The Mystery Ink", t: "Black ink is a mixture of dyes that chromatography separates; colloids scatter light (Tyndall effect) but true solutions do not." },
      { h: "Day 8: The Empty Atom", t: "The atom is mostly empty space with a tiny, dense, positive nucleus; electrons fill Bohr shells, at most 2n² per shell and 8 in the outermost." },
      { h: "Day 9: The Missing Mass", t: "Mass is conserved in a reaction because atoms only rearrange; 1 mole = 6.022 × 10²³ particles, and its mass in grams equals the molecular mass." }
    ],
    game: {
      type: "battle",
      title: "Vedyon Battle: The Atom Heist",
      intro: "The Glitchlings have looted the Bureau's atom vault; every correct answer helps your Vedyon recover one stolen idea and lock the vault again."
    },
    write: {
      reasons: [
        { q: "Give reason: The kinetic energy of a car becomes four times when its speed is doubled.", model: "Kinetic energy = ½mv², so it depends on the square of the speed. If the speed becomes 2v, the kinetic energy becomes ½m(2v)² = 4 × ½mv². So the kinetic energy becomes four times.", keys: ["kinetic energy", "square", "speed", "four times"] },
        { q: "Give reason: A sodium atom loses one electron easily, while a chlorine atom gains one.", model: "Sodium (2, 8, 1) has one electron in its outermost shell; losing it leaves a complete octet in the L shell. Chlorine (2, 8, 7) needs just one electron to complete its octet. Atoms lose or gain electrons to reach a stable outer shell, so sodium forms Na⁺ and chlorine forms Cl⁻.", keys: ["2, 8, 1", "2, 8, 7", "octet", "stable", "outermost shell"] }
      ],
      short: [
        { q: "Name the method used to separate (a) iron filings from sulphur powder (b) butter from curd (c) different pigments from a leaf extract (d) pure copper sulphate from an impure sample.", model: "(a) Using a magnet (b) Centrifugation (c) Chromatography (d) Crystallisation.", keys: ["magnet", "centrifugation", "chromatography", "crystallisation"] },
        { q: "A 20 kg box is lifted onto a shelf 1.5 m high in 3 s. Find the work done and the power (g = 10 m/s²).", model: "Work = mgh = 20 × 10 × 1.5 = 300 J. Power = work ÷ time = 300 ÷ 3 = 100 W.", keys: ["mgh", "300", "100 w", "power"] }
      ],
      explain: { q: "Explain in your own words, with numbers, how 44 g of carbon dioxide can be described using atoms, molecular mass and moles.", model: "A molecule of carbon dioxide, CO₂, has one carbon atom and two oxygen atoms. Its molecular mass is 12 + 2 × 16 = 44 u, so 44 g is one mole. One mole contains 6.022 × 10²³ molecules. Each molecule has 3 atoms, so 44 g contains 3 × 6.022 × 10²³ = 1.8066 × 10²⁴ atoms. When CO₂ forms in a reaction, its mass equals the total mass of the carbon and oxygen used, because mass is conserved.", keys: ["44 u", "one mole", "6.022", "1.8066", "conserved"] }
    },
    quiz: [
      { q: "Which of the following is not a unit of energy?", o: ["Joule", "Watt", "Kilowatt-hour", "Calorie"], a: 1, e: "The watt is a unit of power (joule per second), not energy." },
      { q: "A 1 kg object is raised through 1 m (g = 9.8 m/s²). Its gain in potential energy is", o: ["1 J", "10 J", "0.98 J", "9.8 J"], a: 3, e: "PE = mgh = 1 × 9.8 × 1 = 9.8 J." },
      { q: "A pair of scissors is an example of a", o: ["Class I lever", "Class II lever", "Class III lever", "pulley"], a: 0, e: "The fulcrum (the screw) lies between the effort and the load." },
      { q: "Fog is a colloid in which", o: ["solid is dispersed in gas", "gas is dispersed in liquid", "liquid is dispersed in gas", "liquid is dispersed in solid"], a: 2, e: "Fog is tiny water droplets (liquid) spread through air (gas)." },
      { q: "Which pair of liquids can be separated with a separating funnel?", o: ["Salt and water", "Kerosene and water", "Alcohol and water", "Sugar and water"], a: 1, e: "Kerosene and water do not mix, so they form two layers." },
      { q: "The number of electrons in the outermost shell of oxygen (Z = 8) is", o: ["6", "8", "2", "4"], a: 0, e: "Oxygen is 2, 6, so it has 6 outer electrons and valency 2." },
      { q: "Atoms with the same mass number but different atomic numbers are called", o: ["isotopes", "ions", "molecules", "isobars"], a: 3, e: "Isobars, such as calcium-40 and argon-40, share a mass number." },
      { q: "The number of moles in 4 g of helium (He = 4) is", o: ["4 mol", "0.25 mol", "1 mol", "16 mol"], a: 2, e: "Moles = 4 ÷ 4 = 1 mol." },
      { q: "The mass of 3.011 × 10²³ molecules of water is (H = 1, O = 16)", o: ["9 g", "18 g", "36 g", "3 g"], a: 0, e: "3.011 × 10²³ molecules is 0.5 mol; 0.5 × 18 = 9 g." },
      { q: "In a reaction, 2 g of hydrogen combines completely with 16 g of oxygen. The mass of water formed is", o: ["14 g", "32 g", "8 g", "18 g"], a: 3, e: "Mass is conserved: 2 g + 16 g = 18 g of water." }
    ],
    teacher: {
      flow: "Case 0–5: read out the atom heist story and form four teams, one for each case of the week. Recap 5–15: students explain each recap card and give one example of their own. Battle 15–35: run the Vedyon Battle and pause on wrong answers to correct the idea. Writing desk 35–48: students write the two give-reason answers and the work and power numerical, then peer-mark with the keys. Quiz 48–57: the 10-question review quiz. Notebook 57–60: check notebooks for days 6 to 9 and award the second evolution badge.",
      watch: "Students confuse power with energy and watt with joule. Many forget that O₂ and H₂ are diatomic in mole sums. Some mix up isotopes and isobars.",
      marking: "Give reason: 1 mark for the formula or electronic configuration, 1 mark for the conclusion. Short answers: half a mark per method; numerical: 1 mark for work in joules, 1 mark for power in watts. Explain: molecular mass (1), moles (1), molecules and atoms (1), conservation of mass (1)."
    }
  },
  {
    day: 11,
    case: "The Case of the Silent Space",
    topic: "Sound Waves: Characteristics and Applications",
    v: "prakashara",
    cmd: "Prakashara, use Lightspeed Strike!",
    myth: "Sound can travel through empty space",
    hook: [
      "Kabir watched a space film in Bengaluru in which a spaceship exploded with a deafening boom. Kabir's science teacher laughed and said the scene had got one thing badly wrong.",
      "Jugnu lights the portal and a Glitchling claims that sound can travel through empty space. Detectives, how is sound made, what carries it, and what makes it high or low, loud or soft?"
    ],
    predict: {
      q: "An electric bell keeps ringing inside a glass jar while the air is slowly pumped out. What happens to the sound you hear?",
      o: ["It gets fainter and almost stops", "It becomes louder", "It stays the same", "Its pitch becomes very high"],
      a: 0,
      e: [
        "Correct: sound needs a medium, and with almost no air left, very little sound can travel out.",
        "Removing the air removes the medium, so the sound cannot get louder.",
        "The bell keeps vibrating, but less air means less sound reaches you.",
        "Pitch depends on the frequency of the bell, which does not change."
      ]
    },
    clues: [
      { h: "Clue 1: Vibrations need a medium", t: "Sound is produced by vibrating objects, such as a tabla skin or our vocal cords. It is a mechanical wave, so it needs a medium (solid, liquid or gas) and cannot pass through a vacuum. In air, sound travels as a longitudinal wave: the particles vibrate back and forth along the direction in which the sound moves." },
      { h: "Clue 2: Compressions and rarefactions", t: "A vibrating object produces regions of high pressure and density, called compressions, and regions of low pressure and density, called rarefactions. The distance between two consecutive compressions is the wavelength (λ). The number of vibrations per second is the frequency (ν), measured in hertz, and the time period T = 1 ÷ ν." },
      { h: "Clue 3: Pitch, loudness and speed", t: "Pitch depends on frequency: a higher frequency gives a shriller sound. Loudness depends on amplitude: a larger amplitude gives a louder sound. Speed v = ν × λ; sound travels at about 346 m/s in air at 25 °C, about 1500 m/s in water and about 5960 m/s in steel." },
      { h: "Clue 4: Echoes and ultrasound", t: "Humans hear roughly 20 Hz to 20000 Hz. Sound below 20 Hz is infrasound, and sound above 20000 Hz is ultrasound, used by bats and dolphins, in SONAR and in medical scans. A clear echo is heard only if the reflecting surface is at least about 17 m away in air, because the sensation of a sound lasts about 0.1 s." }
    ],
    lab: {
      type: "bench",
      title: "Tone Player and Bell Jar Bench",
      aim: "To study how frequency and amplitude change a sound, and to show that sound needs a medium.",
      materials: ["Tuning forks of 256 Hz and 512 Hz", "Rubber pad", "Tone generator with speaker", "Electric bell inside a bell jar", "Vacuum pump"],
      safety: "Keep the tone volume low to protect ears; only the teacher handles the vacuum pump and bell jar.",
      vessel: "none",
      start: { color: null, level: 0, solid: null, label: "Tuning fork 256 Hz at rest", temp: null },
      steps: [
        { b: "Strike the 256 Hz fork", fx: { glow: "#7cc4ff", label: "Compressions and rarefactions" }, obs: "The prongs vibrate and push the air into compressions and rarefactions. Taking v = 346 m/s, the wavelength λ = 346 ÷ 256 ≈ 1.35 m." },
        { b: "Switch to the 512 Hz fork", fx: { glow: "#a78bfa", label: "Higher pitch, λ ≈ 0.68 m" }, obs: "The sound is shriller. Doubling the frequency halves the wavelength, because the speed of sound in air stays the same." },
        { b: "Strike the fork harder", fx: { glow: "#ffd36b", label: "Same pitch, louder" }, obs: "The prongs swing through a larger amplitude. The sound is louder, but its pitch is unchanged because the frequency is the same." },
        { b: "Ring the bell and pump out the air", fx: { glow: null, label: "Sound fades" }, obs: "As air is removed, the ringing grows fainter even though the hammer can still be seen striking the gong. With less medium, the sound cannot travel out." },
        { b: "Let the air back in", fx: { glow: "#7dd3a8", label: "Ringing heard again" }, obs: "The sound returns, showing that sound needs a material medium to travel." }
      ],
      result: "Pitch depends on frequency and loudness on amplitude, and sound needs a material medium, so it cannot travel through a vacuum."
    },
    strike: {
      bust: "Myth busted: sound is a mechanical wave that needs a medium, so it cannot travel through empty space.",
      connect: "Doctors use ultrasound scans and ships use SONAR because sound waves bounce off surfaces and return as echoes."
    },
    write: {
      reasons: [
        { q: "Give reason: Astronauts cannot hear each other directly in space.", model: "Sound is a mechanical wave and needs a material medium, such as air, to travel. Outer space is almost a vacuum, with no particles to pass on the vibrations. So sound cannot travel between the astronauts, and they talk using radio, which is an electromagnetic wave.", keys: ["mechanical wave", "medium", "vacuum", "no particles", "radio"] },
        { q: "Give reason: We see a flash of lightning before we hear the thunder.", model: "Lightning and thunder are produced at the same time. Light travels much faster, at about 3 × 10⁸ m/s, while sound travels at only about 346 m/s in air. So the light reaches us almost at once and the sound of thunder arrives later.", keys: ["same time", "light", "faster", "346 m/s", "sound"] }
      ],
      short: [
        { q: "Differentiate between pitch and loudness.", model: "Pitch tells how high or low (shrill or flat) a sound is; loudness tells how strong or soft it is. Pitch depends on the frequency of vibration; loudness depends on the amplitude. Frequency is measured in hertz; loudness is measured in decibels.", keys: ["frequency", "amplitude", "shrill", "hertz", "decibels"] },
        { q: "A ship sends an ultrasound pulse and receives the echo from the seabed after 2 s. If sound travels at 1500 m/s in sea water, find the depth of the sea.", model: "Distance travelled by the sound = speed × time = 1500 × 2 = 3000 m. This is the distance down to the seabed and back, so depth = 3000 ÷ 2 = 1500 m.", keys: ["speed × time", "3000 m", "and back", "1500 m"] }
      ],
      explain: { q: "Explain in your own words how sound travels through air from a vibrating tuning fork to your ear, using the terms compression, rarefaction and wavelength.", model: "When a prong moves forward, it pushes air particles together, forming a compression of high pressure. When it moves back, it leaves a region where the particles are spread out, a rarefaction of low pressure. The particles only vibrate about their own positions, but the pattern of compressions and rarefactions moves forward as a longitudinal wave. The distance between two consecutive compressions is one wavelength. When the pattern reaches the ear, it makes the eardrum vibrate and we hear the sound.", keys: ["compression", "rarefaction", "vibrate", "wavelength", "longitudinal", "eardrum"] }
    },
    game: {
      type: "mythfact",
      title: "Myth or Fact",
      intro: "A Glitchling mixed true sound facts with false rumours in the Bureau's audio files; decide which is which.",
      items: [
        { t: "Sound travels faster in steel than in air.", fact: true, why: "Steel carries sound at about 5960 m/s, much faster than the 346 m/s in air, because its particles are tightly bound." },
        { t: "A louder sound always has a higher pitch.", fact: false, why: "Loudness depends on amplitude and pitch on frequency; a drum can be loud and low-pitched." },
        { t: "Bats use ultrasound to find their way in the dark.", fact: true, why: "Bats send out ultrasonic squeaks and use the echoes to locate obstacles and insects." },
        { t: "In air, sound travels as a transverse wave.", fact: false, why: "Air particles vibrate along the direction of travel, so sound in air is a longitudinal wave." },
        { t: "Humans can hear a sound of 50000 Hz.", fact: false, why: "Human hearing ranges from about 20 Hz to 20000 Hz; 50000 Hz is ultrasound." },
        { t: "A clear echo needs a reflecting surface at least about 17 m away in air.", fact: true, why: "The sensation of a sound lasts about 0.1 s, so the sound must travel about 34 m there and back." },
        { t: "Sound travels at the same speed as light.", fact: false, why: "Light travels at about 3 × 10⁸ m/s, nearly a million times faster than sound in air." },
        { t: "Frequency is the number of vibrations per second, measured in hertz.", fact: true, why: "One hertz means one complete vibration every second." }
      ]
    },
    quiz: [
      { q: "Sound cannot travel through", o: ["water", "steel", "air", "a vacuum"], a: 3, e: "Sound needs a material medium; a vacuum has no particles." },
      { q: "The SI unit of frequency is the", o: ["hertz", "metre", "decibel", "second"], a: 0, e: "Frequency is measured in hertz (vibrations per second)." },
      { q: "The pitch of a sound depends on its", o: ["amplitude", "speed", "frequency", "medium"], a: 2, e: "A higher frequency gives a higher pitch." },
      { q: "A region of high pressure in a sound wave in air is called a", o: ["rarefaction", "compression", "crest", "trough"], a: 1, e: "Particles crowd together in a compression, raising the pressure." },
      { q: "Sound with a frequency below 20 Hz is called", o: ["ultrasound", "audible sound", "noise", "infrasound"], a: 3, e: "Infrasound lies below the lower limit of human hearing." },
      { q: "A sound wave has a frequency of 500 Hz and a wavelength of 0.7 m. Its speed is", o: ["714 m/s", "350 m/s", "0.0014 m/s", "500.7 m/s"], a: 1, e: "v = ν × λ = 500 × 0.7 = 350 m/s." },
      { q: "The time period of a wave of frequency 200 Hz is", o: ["0.005 s", "200 s", "0.05 s", "5 s"], a: 0, e: "T = 1 ÷ ν = 1 ÷ 200 = 0.005 s." },
      { q: "A person hears the echo of a clap from a cliff 1.5 s after clapping. If sound travels at 340 m/s, the cliff is", o: ["510 m away", "1020 m away", "255 m away", "340 m away"], a: 2, e: "Distance = (340 × 1.5) ÷ 2 = 255 m, because the sound travels to the cliff and back." }
    ],
    home: {
      kit: ["Two paper cups", "4 to 5 m of thread or thin string", "A pin or toothpick (used by an adult)", "Two matchsticks or paper clips", "A partner"],
      steps: [
        "Ask an adult to make a small hole in the base of each cup.",
        "Pass the thread through each hole and tie it to a matchstick inside the cup so it cannot slip out.",
        "Stand apart until the string is tight, and speak softly into one cup while your partner listens.",
        "Walk closer so the string hangs loose, and speak at the same loudness.",
        "Pinch the middle of the tight string while speaking and note what happens."
      ],
      safety: "Let an adult make the holes with the pin, and never shout into a cup held at someone's ear.",
      record: "Aim, what I did, a sketch of the string telephone, a table comparing the tight, loose and pinched string, what I saw, and what I learnt about sound travelling through solids."
    },
    teacher: {
      flow: "Case 0–5: play a short clip of a silent vacuum demonstration or describe the bell jar, then take the prediction poll. Clue hunt 5–17: draw compressions and rarefactions on a spring diagram and solve one v = ν × λ example. Lab 17–27: run the tone player and bell jar bench. Strike 27–32: Prakashara's Lightspeed Strike compares light, which crosses space, with sound, which cannot. Writing desk 32–45: model the astronaut give-reason answer, then students write the lightning answer and the SONAR numerical. Game and quiz 45–55: Myth or Fact, then the quiz. Notebook 55–60: explain the string telephone.",
      watch: "Students think sound in air is a transverse wave. Many mix up loudness (amplitude) with pitch (frequency). In echo and SONAR sums, students forget to halve the total distance travelled.",
      marking: "Give reason: 1 mark for sound needing a material medium, 1 mark for space being a vacuum with no particles. Short answers: 1 mark per correct pair of differences; numerical: 1 mark for speed × time, 1 mark for halving to get the depth with unit. Explain: compression and rarefaction (2), particles only vibrate (1), wavelength or eardrum (1)."
    }
  },
  {
    day: 12,
    case: "The Case of the Potato Eyes",
    topic: "Reproduction: How Life Continues",
    v: "vanadhira",
    cmd: "Vanadhira, use Mitosis Mirror!",
    myth: "Every plant needs seeds to reproduce",
    hook: [
      "Meher found an old potato at the back of the kitchen basket in Chennai, sprouting pale shoots from its eyes. Meher's grandfather planted a piece of it in the garden, and a week later green leaves pushed through the soil.",
      "Jugnu lights the portal and a Glitchling claims that every plant needs seeds to reproduce, so the sprouting potato must be a fake. Detectives, how do living things produce new individuals, with and without seeds?"
    ],
    predict: {
      q: "Pieces of a potato are planted in moist soil. Which piece is most likely to grow into a new plant?",
      o: ["A piece with no eye", "A piece with at least one eye", "A strip of peel with no eye", "A piece boiled first"],
      a: 1,
      e: [
        "Without an eye there is no bud, so no shoot can grow.",
        "Correct: each eye is a bud on a stem node, and it grows into a shoot using the stored food.",
        "Peel without an eye has no bud and very little stored food.",
        "Boiling kills the cells, so nothing can grow."
      ]
    },
    clues: [
      { h: "Clue 1: Making more of their kind", t: "Reproduction is the process by which organisms produce new individuals of their own kind, so that the species continues. In asexual reproduction a single parent produces offspring without gametes; in sexual reproduction a male gamete and a female gamete fuse." },
      { h: "Clue 2: One parent, many ways", t: "Amoeba splits into two by binary fission and Plasmodium by multiple fission; yeast and Hydra form buds; Spirogyra breaks into fragments; Planaria can regrow from small pieces (regeneration); and bread mould (Rhizopus) spreads by spores. Asexual reproduction depends on mitosis, so the offspring are copies of the parent." },
      { h: "Clue 3: Vegetative propagation", t: "Many plants grow new plants from roots, stems or leaves. Potato tubers sprout from eyes (buds on the stem), ginger from rhizomes, onion from bulbs, Bryophyllum from buds along its leaf margins, and money plant and rose from stem cuttings. Gardeners also use layering and grafting to raise identical plants quickly." },
      { h: "Clue 4: Flowers and seeds", t: "A flower has sepals, petals, stamens (anther on a filament, which makes pollen) and a pistil (stigma, style and ovary with ovules). After pollination, a male gamete fuses with the egg in an ovule (fertilisation) to form a zygote. The zygote grows into an embryo, the ovule becomes the seed and the ovary becomes the fruit; sexual reproduction brings variation." }
    ],
    lab: {
      type: "bench",
      title: "Bud and Leaf Propagation Bench",
      aim: "To show that new plants can grow from vegetative parts without seeds.",
      materials: ["Potato pieces with and without eyes", "Bryophyllum leaf", "Petri dish with moist cotton", "Water spray", "Hand lens"],
      safety: "Only the teacher cuts the potato; wash hands after handling sprouts, and never eat a green or sprouted potato.",
      vessel: "dish",
      start: { color: "#dbeafe", level: 0.12, solid: "#d9b778", label: "Potato pieces on moist cotton", temp: null },
      steps: [
        { b: "Keep the dish in a warm, dim place for a week", fx: { glow: "#7dd3a8", label: "Shoots from the eyes" }, obs: "Pale shoots grow from the eyes of the potato pieces. Each eye is a bud on the swollen underground stem, the tuber." },
        { b: "Check the piece without an eye", fx: { glow: null, label: "No growth" }, obs: "The piece without an eye has not sprouted, even though it holds stored food. A bud is needed to start a new shoot." },
        { b: "Lay a Bryophyllum leaf on the cotton", fx: { solid: "#3f9a4a", label: "Bryophyllum leaf" }, obs: "The thick, fleshy leaf has small notches along its edge, and each notch holds a tiny bud." },
        { b: "Wait for two weeks", fx: { glow: "#7dd3a8", label: "Plantlets at the leaf notches" }, obs: "Tiny plantlets with roots grow from the notches. Each can grow into a complete plant identical to the parent." }
      ],
      result: "Potato eyes and Bryophyllum leaf buds grow into new, identical plants by vegetative propagation, so not every plant needs seeds to reproduce."
    },
    strike: {
      bust: "Myth busted: many plants reproduce without seeds, from buds on stems, roots or leaves (vegetative propagation), while ferns and mosses reproduce by spores.",
      connect: "Banana, sugarcane and rose growers plant suckers, stem pieces or cuttings instead of seeds, so every new plant keeps the parent's good qualities."
    },
    write: {
      reasons: [
        { q: "Give reason: A potato can grow into a new plant without a seed.", model: "A potato is a stem tuber with buds, called eyes, at its nodes. Each eye can grow into a shoot using the stored food in the tuber, while roots form below it. This is vegetative propagation, an asexual method, so no seed is needed.", keys: ["stem tuber", "eyes", "buds", "stored food", "vegetative propagation"] },
        { q: "Give reason: Offspring formed by asexual reproduction are very similar to their parent.", model: "In asexual reproduction only one parent is involved and no gametes fuse. The new cells are formed by mitosis, which copies the parent's DNA exactly. So the offspring carry the same genetic material and look like the parent.", keys: ["one parent", "no gametes", "mitosis", "dna", "same"] }
      ],
      short: [
        { q: "Name the method of asexual reproduction in (a) Amoeba (b) yeast (c) Spirogyra (d) Rhizopus.", model: "(a) Binary fission (b) Budding (c) Fragmentation (d) Spore formation.", keys: ["binary fission", "budding", "fragmentation", "spore"] },
        { q: "State two advantages of vegetative propagation.", model: "Plants grow faster and bear flowers and fruits earlier than plants raised from seeds. All the new plants are identical to the parent, so its good qualities are kept. Plants that do not make viable seeds, such as banana, can still be grown.", keys: ["faster", "earlier", "identical", "good qualities", "banana"] }
      ],
      explain: { q: "Describe the labelled parts of a flower in words, and explain what happens to the ovule and ovary after fertilisation.", model: "Outer whorl: green sepals protect the bud. Next whorl: coloured petals attract insects. Stamens: each has an anther on a filament, which makes pollen grains. Pistil in the centre: a sticky stigma at the top, a style in the middle and an ovary at the base containing ovules. After pollination and fertilisation, the zygote grows into an embryo, the ovule becomes the seed and the ovary ripens into the fruit.", keys: ["sepals", "petals", "stamen", "pistil", "ovule", "fruit"] }
    },
    game: {
      type: "sort",
      title: "Sort It: ways plants reproduce",
      intro: "A Glitchling dumped all the Bureau's plant samples in one heap; sort each one by how it makes new plants.",
      bins: ["Vegetative part", "Seed", "Spore"],
      items: [
        { t: "Potato eye", bin: 0 },
        { t: "Ginger rhizome", bin: 0 },
        { t: "Bryophyllum leaf buds", bin: 0 },
        { t: "Rose stem cutting", bin: 0 },
        { t: "Onion bulb", bin: 0 },
        { t: "Mango stone", bin: 1 },
        { t: "Peas from a pod", bin: 1 },
        { t: "Sunflower seed", bin: 1 },
        { t: "Dots under a fern leaf", bin: 2 },
        { t: "Moss capsule", bin: 2 }
      ]
    },
    quiz: [
      { q: "Amoeba reproduces by", o: ["budding", "binary fission", "spore formation", "fragmentation"], a: 1, e: "Amoeba divides into two daughter cells by binary fission." },
      { q: "Which part of a flower develops into the fruit?", o: ["Sepal", "Anther", "Ovary", "Petal"], a: 2, e: "After fertilisation the ovary ripens into the fruit." },
      { q: "Bryophyllum produces new plants from buds on its", o: ["leaf margins", "roots only", "flowers", "seeds"], a: 0, e: "Buds in the notches of Bryophyllum leaves grow into plantlets." },
      { q: "The male reproductive part of a flower is the", o: ["pistil", "ovary", "sepal", "stamen"], a: 3, e: "The stamen (anther and filament) produces pollen." },
      { q: "The transfer of pollen from an anther to a stigma is called", o: ["fertilisation", "pollination", "germination", "budding"], a: 1, e: "Pollination comes before fertilisation." },
      { q: "Which organism reproduces by budding?", o: ["Spirogyra", "Amoeba", "Planaria", "Hydra"], a: 3, e: "A bud grows on the side of Hydra and later separates as a new individual." },
      { q: "Bananas and seedless grapes are grown by vegetative propagation mainly because they", o: ["grow too fast from seeds", "need insects to grow", "do not produce viable seeds", "grow only in water"], a: 2, e: "Without viable seeds, cuttings or suckers are the practical way to raise these plants." },
      { q: "Sexual reproduction is important for a species mainly because it", o: ["produces variation among offspring", "needs only one parent", "is always faster than asexual reproduction", "makes offspring identical to their parents"], a: 0, e: "Fusion of gametes from two parents mixes genetic material, producing variation." }
    ],
    home: {
      kit: ["An old potato with eyes, or a money-plant stem with 2 or 3 nodes", "A glass jar or bottle", "Water", "Toothpicks", "A bright window sill"],
      steps: [
        "Ask an adult to cut a potato piece with one or two eyes, or a money-plant cutting just below a node.",
        "Push toothpicks into the potato so it rests on the jar rim with its lower half in water, or stand the cutting in water.",
        "Keep the jar near a window and change the water every two days.",
        "Observe daily for 10 to 14 days and measure any shoots or roots.",
        "Draw what you see on day 3, day 7 and day 14."
      ],
      safety: "Let an adult do the cutting, wash your hands after handling, and never eat a sprouted or green potato.",
      record: "Aim, what I did, a dated table of shoot and root lengths, sketches from three days, what I saw, and what I learnt about vegetative propagation."
    },
    teacher: {
      flow: "Case 0–5: show a sprouting potato and take the prediction poll. Clue hunt 5–17: make a quick chart of asexual methods with one organism each, then label a flower on the board for Clue 4. Lab 17–27: run the bud and leaf propagation bench. Strike 27–32: Vanadhira's Mitosis Mirror shows identical copies forming without seeds. Writing desk 32–45: model the potato give-reason answer, then students write the asexual offspring answer and the flower description. Game and quiz 45–55: sort plant samples, then the quiz. Notebook 55–60: set up the potato or money-plant home experiment.",
      watch: "Students think a potato is a root; it is a modified stem with nodes (eyes). Many confuse pollination with fertilisation. Some say asexual offspring show variation like sexual offspring.",
      marking: "Give reason: 1 mark for the potato being a stem tuber with buds (eyes), 1 mark for naming vegetative propagation using stored food. Short answers: half a mark per method; 1 mark per advantage. Explain: four whorls named correctly (2), ovule to seed and ovary to fruit (2)."
    }
  },
  {
    day: 13,
    case: "The Case of the Misfiled Animals",
    topic: "Patterns in Life: Diversity and Classification",
    v: "vanadhira",
    cmd: "Vanadhira, use Leaf Lens!",
    myth: "A whale is a fish and a bat is a bird",
    hook: [
      "On a school trip to a natural history museum in Mumbai, Meher saw a giant whale skeleton labelled as a mammal, and that evening bats flitted over the colony garden. Meher's friend insisted that the whale is just a huge fish and bats are a kind of bird.",
      "Jugnu lights the portal and a Glitchling has misfiled the Bureau's animal records, putting the whale under fish and the bat under birds. Detectives, which features do scientists really use to classify living things?"
    ],
    predict: {
      q: "Which feature best shows that a whale is a mammal and not a fish?",
      o: ["It lives in water", "It has fins", "It is very large", "It breathes air with lungs and feeds its young on milk"],
      a: 3,
      e: [
        "Many animals that are not fish live in water, such as turtles and frogs.",
        "A whale's flippers contain arm and finger bones like other mammals, so fin-like shape is misleading.",
        "Size is not used for classification; some fish are huge too.",
        "Correct: lungs, milk from mammary glands and giving birth to young are mammal features."
      ]
    },
    clues: [
      { h: "Clue 1: Why classify?", t: "There are millions of kinds of organisms, so scientists group them by shared features to study them easily and to show how they are related. The basic unit of classification is the species: organisms similar enough to interbreed and produce fertile offspring." },
      { h: "Clue 2: The hierarchy and names", t: "Groups are arranged as kingdom, phylum, class, order, family, genus and species. Whittaker's five kingdoms are Monera, Protista, Fungi, Plantae and Animalia. In binomial nomenclature, introduced by Linnaeus, each species has a two-part name: the genus with a capital letter and the species in small letters, printed in italics, as in Homo sapiens or Panthera tigris." },
      { h: "Clue 3: Vertebrate classes", t: "Vertebrates have a backbone (vertebral column) that protects the spinal cord. Fish breathe with gills and have scales and fins; amphibians have moist skin and live both on land and in water; reptiles have dry scaly skin; birds have feathers, a beak and hollow bones; mammals have hair and mammary glands, and most have external ears." },
      { h: "Clue 4: Look past the habitat", t: "Classification uses body structure and functions, not where an animal lives or whether it flies. A whale breathes air with lungs, is warm-blooded and suckles its young, so it is a mammal. A bat has fur, gives birth to young and feeds them milk, and its wings are skin stretched over long finger bones, not feathers." }
    ],
    lab: {
      type: "model",
      model: "frog",
      title: "Frog Specimen Study",
      aim: "To identify the features that make the frog a vertebrate and an amphibian, and to use such features in classification.",
      tasks: [
        "Rotate the frog and look at its smooth, moist skin with no scales; note that a frog can also breathe through its skin.",
        "Find the backbone and the four limbs, including the long, webbed hind feet: features of a four-limbed vertebrate that both swims and leaps.",
        "Look at the internal organs and find the heart and lungs; a frog's heart has three chambers, two atria and one ventricle.",
        "Compare the frog with a fish (gills, scales) and a lizard (dry scaly skin) and decide which class each belongs to."
      ],
      result: "The frog's backbone makes it a vertebrate, and its moist scaleless skin, life on land and in water and three-chambered heart place it in class Amphibia."
    },
    strike: {
      bust: "Myth busted: a whale is a mammal because it breathes with lungs, is warm-blooded and feeds its young on milk, and a bat is a mammal because it has fur, gives birth and suckles its young.",
      connect: "Classification helps doctors, farmers and forest officers identify species quickly, for example which snakes are venomous or which insects are crop pests."
    },
    write: {
      reasons: [
        { q: "Give reason: A bat is classified as a mammal, not a bird.", model: "A bat's body is covered with fur, not feathers, and it has external ears. It gives birth to young ones and feeds them milk from mammary glands. Its wings are made of skin stretched between long finger bones. These are mammal features, so the bat is a mammal even though it flies.", keys: ["fur", "feathers", "gives birth", "mammary glands", "milk", "skin"] },
        { q: "Give reason: A frog is placed in class Amphibia.", model: "A frog lives both on land and in water. It has moist skin that is smooth and has no scales, and it can breathe through its skin as well as its lungs. It lays eggs in water, and its young, the tadpoles, breathe with gills before changing into adults. These features place it in Amphibia.", keys: ["land and in water", "moist skin", "scales", "eggs in water", "tadpoles", "gills"] }
      ],
      short: [
        { q: "Write the seven main levels of classification from the largest group to the smallest.", model: "Kingdom, phylum, class, order, family, genus, species.", keys: ["kingdom", "phylum", "order", "family", "genus", "species"] },
        { q: "State two rules for writing scientific names in binomial nomenclature, with an example.", model: "The genus name comes first and begins with a capital letter. The species name comes second and begins with a small letter. When printed the name is in italics, and when handwritten each word is underlined separately. Example: Mangifera indica (mango).", keys: ["genus", "capital letter", "species", "small letter", "italics", "underlined"] }
      ],
      explain: { q: "Explain in your own words how a dichotomous key works, and use one to separate a whale, a shark, a bat and a pigeon.", model: "A dichotomous key asks a series of questions, each with two choices, until every organism is identified. Step 1: Does it have feathers? Yes: pigeon. No: go to step 2. Step 2: Does it breathe with gills? Yes: shark. No: go to step 3. Step 3: Does it have wings made of skin? Yes: bat. No: whale. Each question uses a clear body feature, not the habitat.", keys: ["two choices", "feathers", "gills", "pigeon", "shark", "whale"] }
    },
    game: {
      type: "sort",
      title: "Sort It: classify",
      intro: "The Glitchling misfiled the Bureau's animal cards; drag each animal into its true class.",
      bins: ["Mammal", "Bird", "Fish"],
      items: [
        { t: "Blue whale", bin: 0 },
        { t: "Bat", bin: 0 },
        { t: "Dolphin", bin: 0 },
        { t: "Platypus", bin: 0 },
        { t: "Penguin", bin: 1 },
        { t: "Ostrich", bin: 1 },
        { t: "Peacock", bin: 1 },
        { t: "Shark", bin: 2 },
        { t: "Seahorse", bin: 2 },
        { t: "Rohu", bin: 2 }
      ]
    },
    quiz: [
      { q: "Who proposed the five-kingdom classification?", o: ["Linnaeus", "Darwin", "Whittaker", "Mendel"], a: 2, e: "R.H. Whittaker proposed the five kingdoms in 1969." },
      { q: "The basic unit of classification is the", o: ["species", "genus", "family", "kingdom"], a: 0, e: "A species is a group of organisms that can interbreed and produce fertile offspring." },
      { q: "Which feature is common to all vertebrates?", o: ["Feathers", "Gills", "Scales", "A backbone"], a: 3, e: "All vertebrates have a vertebral column." },
      { q: "Which group of animals has moist skin without scales and a three-chambered heart?", o: ["Fish", "Amphibians", "Birds", "Mammals"], a: 1, e: "Amphibians such as frogs have moist scaleless skin and a heart with two atria and one ventricle." },
      { q: "In the name Homo sapiens, the word Homo is the name of the", o: ["species", "family", "genus", "order"], a: 2, e: "The first word of a binomial name is the genus." },
      { q: "Which of these is a mammal that lays eggs?", o: ["Platypus", "Bat", "Whale", "Kangaroo"], a: 0, e: "The platypus lays eggs but has hair and feeds its young on milk." },
      { q: "A penguin cannot fly but swims well. It is still classified as a bird because it has", o: ["fins and gills", "feathers and a beak, and lays hard-shelled eggs", "fur and mammary glands", "moist skin"], a: 1, e: "Feathers, a beak and hard-shelled eggs are bird features." },
      { q: "Which animal is correctly matched with its class?", o: ["Seahorse: Mammalia", "Turtle: Amphibia", "Bat: Aves", "Shark: Pisces"], a: 3, e: "A shark has gills and fins, so it is a fish; a seahorse is also a fish, a turtle a reptile and a bat a mammal." }
    ],
    home: {
      kit: ["Notebook and pencil", "12 living things you can observe at home or in your colony (for example ant, crow, cat, cockroach, earthworm, lizard, tulsi, grass, money plant, mushroom, spider, goldfish)", "Phone camera or sketches"],
      steps: [
        "List 12 living things you can observe safely at home or nearby.",
        "Write one question with two answers that splits the list into two groups, for example 'Is it a plant?'.",
        "Keep asking new two-choice questions for each group until every living thing stands alone.",
        "Draw the key as a branching tree with a question at each fork.",
        "Test your key on a family member: let them choose a living thing and follow your questions to find it."
      ],
      safety: "Observe animals without touching or catching them, keep away from stray dogs and stinging insects, and wash your hands after working outdoors.",
      record: "Aim, what I did, my dichotomous key drawn as a tree, which features worked best, what I saw, and what I learnt about classification."
    },
    teacher: {
      flow: "Case 0–5: show pictures of a whale and a bat and take the prediction poll. Clue hunt 5–17: write the hierarchy as a ladder and compare the five vertebrate classes in a table. Lab 17–27: open the VEDYA Frog 3D model and work through the four tasks, asking students to name each feature's class. Strike 27–32: Vanadhira's Leaf Lens looks past habitat to body features to refile the animals. Writing desk 32–45: model the bat give-reason answer, then students write the frog answer and the dichotomous key. Game and quiz 45–55: sort the animals, then the quiz. Notebook 55–60: explain the home classification key.",
      watch: "Students classify animals by habitat or by whether they fly. Many write the genus with a small letter or the species with a capital letter. Some think all mammals give birth to live young, though the platypus and echidna lay eggs.",
      marking: "Give reason: 1 mark for at least two mammal features (fur, live birth, milk), 1 mark for explaining that wings of skin and no feathers rule out birds. Short answers: 2 marks for the full hierarchy in order; 1 mark per correct naming rule. Explain: 1 mark for how a key works, 1 mark per correct step leading to each animal (3 marks)."
    }
  },
  {
    day: 14,
    case: "The Case of the Fizzing Tablet",
    topic: "Chemical Reactions: Acids, Bases and Salts",
    v: "rasayanox",
    cmd: "Rasayanox, use Thermite Roar!",
    myth: "A chemical reaction happens only when there is fire or heat",
    hook: [
      "After a heavy wedding dinner in Pune, Ishaan's grandmother dropped an antacid tablet into a glass of water, and it fizzed and bubbled for a whole minute. Ishaan's cousin laughed and said it cannot be a chemical reaction because there was no fire and nothing was heated.",
      "Jugnu lights the portal and a Glitchling is spreading the rumour that a chemical reaction happens only when there is fire or heat. Detectives, how can we tell that a chemical reaction has taken place, and what do acids and bases do when they meet?"
    ],
    predict: {
      q: "An antacid tablet is dropped into water and fizzes strongly. What does the fizzing tell you?",
      o: ["Nothing new forms; the tablet is only dissolving like sugar", "A new gas is forming, so a chemical reaction is taking place", "The water has started to boil", "Only air trapped inside the tablet is escaping"],
      a: 1,
      e: [
        "Sugar dissolves without giving off a gas; steady fizzing shows a new substance is being made.",
        "Correct: the tablet's acid and baking soda react in water and give off carbon dioxide gas, a sign of a chemical reaction.",
        "The water stays at room temperature; the bubbles are a new gas, not steam.",
        "A little trapped air could make a few bubbles, but strong fizzing that lasts a minute is a gas being produced by a reaction."
      ]
    },
    clues: [
      { h: "Clue 1: Signs of a reaction", t: "A chemical reaction forms new substances with new properties. Look for a gas being given off, a change in colour, a precipitate (an insoluble solid) forming, a change in temperature or a change in smell; many reactions happen at room temperature with no fire at all. We write a reaction as a balanced equation, with the same number of atoms of each element on both sides because mass is conserved, for example Zn + 2HCl → ZnCl₂ + H₂." },
      { h: "Clue 2: Four types of reactions", t: "Combination: two or more substances form one, as in CaO + H₂O → Ca(OH)₂, which gives out heat. Decomposition: one substance breaks into simpler ones, as in CaCO₃ → CaO + CO₂ on heating, or 2H₂O → 2H₂ + O₂ using electricity. Displacement: a more reactive metal pushes a less reactive one out of its salt, as in Fe + CuSO₄ → FeSO₄ + Cu; in double displacement two compounds swap ions, as in Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl, where white barium sulphate settles as a precipitate." },
      { h: "Clue 3: Acids, bases and indicators", t: "Acids, such as those in lemon juice and vinegar, give hydrogen ions (H⁺) in water; bases give hydroxide ions (OH⁻) in water, and bases that dissolve in water are called alkalis. Acids turn blue litmus red and bases turn red litmus blue; phenolphthalein is colourless in an acid and pink in a base, methyl orange is red in an acid and yellow in a base, and turmeric turns reddish-brown in a base. The pH scale runs from 0 to 14: below 7 is acidic, 7 is neutral (pure water) and above 7 is basic." },
      { h: "Clue 4: Neutralisation and salts", t: "An acid and a base react to form a salt and water, cancelling each other's properties: this is neutralisation, for example HCl + NaOH → NaCl + H₂O. An antacid is a mild base such as magnesium hydroxide or sodium hydrogencarbonate (baking soda) that neutralises extra stomach acid, and baking soda with an acid gives off carbon dioxide: NaHCO₃ + HCl → NaCl + H₂O + CO₂. Carbon dioxide turns lime water milky because insoluble calcium carbonate forms: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O." }
    ],
    lab: {
      type: "bench",
      title: "Reactions Bench: Five Clues Without Fire",
      aim: "To observe gas formation, a milky precipitate, indicator colour changes, a temperature change and a displacement reaction, all at room temperature.",
      materials: ["Dilute hydrochloric acid (teacher only)", "Baking soda (sodium hydrogencarbonate) antacid tablet", "Delivery tube", "Freshly made lime water", "Phenolphthalein indicator", "Blue litmus paper", "Dilute sodium hydroxide solution (teacher only)", "Copper sulphate solution", "Iron nail cleaned with sandpaper", "Test tubes and a thermometer"],
      safety: "Only the teacher handles the acid and the sodium hydroxide, wearing goggles and gloves; copper sulphate is harmful if swallowed, so never taste anything and wash your hands after the lab.",
      vessel: "tube",
      start: { color: "#f8fafc", level: 0.5, solid: null, label: "Dilute hydrochloric acid", temp: 25 },
      steps: [
        { b: "Drop in the antacid tablet", fx: { bubbles: true, solid: "#f5f5f4", label: "Fizzing: a gas is given off" }, obs: "The tablet fizzes strongly and a colourless gas bubbles out with no heating at all. The acid reacts with sodium hydrogencarbonate: NaHCO₃ + HCl → NaCl + H₂O + CO₂." },
        { b: "Pass the gas into lime water", fx: { bubbles: true, solid: null, color: "#eef0f2", label: "Lime water turns milky" }, obs: "The gas, led through a delivery tube into a second tube of clear lime water, turns it milky. Insoluble white calcium carbonate forms: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O, which proves the gas is carbon dioxide." },
        { b: "Test fresh acid with indicators", fx: { bubbles: false, color: "#f8fafc", glow: "#e0413a", label: "Colourless; blue litmus turns red" }, obs: "In a fresh tube of dilute acid, two drops of phenolphthalein stay colourless, and a strip of blue litmus dipped in it turns red. Both indicators show that the solution is acidic." },
        { b: "Add sodium hydroxide drop by drop", fx: { color: "#ff5fae", glow: null, temp: 31, label: "Pink and warm: base in excess" }, obs: "The tube becomes warm as the acid and base neutralise each other: HCl + NaOH → NaCl + H₂O. When all the acid is used up, the very next drop of base turns phenolphthalein pink." },
        { b: "Drop an iron nail into copper sulphate", fx: { color: "#a7d8b8", temp: 25, solid: "#a0522d", label: "Brown coat on nail; solution green" }, obs: "In a new tube of blue copper sulphate solution, the grey nail gets a brown coating within about 20 minutes and the blue colour fades to light green. Iron displaces copper: Fe + CuSO₄ → FeSO₄ + Cu." }
      ],
      result: "A gas, a milky precipitate, colour changes, warming and a brown metal coating all showed new substances forming at room temperature, so a chemical reaction does not need fire or heat."
    },
    strike: {
      bust: "Myth busted: a chemical reaction is any change that forms new substances, and many reactions, such as an antacid fizzing or an iron nail turning brown in copper sulphate, happen at room temperature without fire or heat.",
      connect: "An antacid easing acidity, fruit salt making dhokla batter rise and whitewash hardening on walls as it takes in carbon dioxide are all chemical reactions that need no flame."
    },
    write: {
      reasons: [
        { q: "Give reason: An iron nail kept in copper sulphate solution gets a brown coating.", model: "Iron is more reactive than copper, so it displaces copper from copper sulphate solution: Fe + CuSO₄ → FeSO₄ + Cu. The copper set free deposits on the nail as a brown coating. The blue solution slowly turns light green as iron sulphate forms. This is a displacement reaction.", keys: ["more reactive", "displaces", "copper", "brown", "green", "displacement"] },
        { q: "Give reason: An antacid tablet gives relief from acidity.", model: "Acidity is caused by too much hydrochloric acid in the stomach. An antacid contains a mild base such as magnesium hydroxide or sodium hydrogencarbonate. The base neutralises the extra acid, forming a salt and water, so the burning feeling is relieved.", keys: ["hydrochloric acid", "mild base", "neutralises", "salt", "water"] }
      ],
      short: [
        { q: "Name the type of each reaction: (a) CaO + H₂O → Ca(OH)₂ (b) CaCO₃ → CaO + CO₂ (c) Zn + CuSO₄ → ZnSO₄ + Cu (d) Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl", model: "(a) Combination reaction. (b) Decomposition reaction, which needs heating. (c) Displacement reaction, as zinc is more reactive than copper. (d) Double displacement reaction, in which a white precipitate of barium sulphate forms.", keys: ["combination", "decomposition", "displacement", "double displacement"] },
        { q: "State the colour of litmus, phenolphthalein and methyl orange in an acid and in a base.", model: "Litmus: red in an acid, blue in a base. Phenolphthalein: colourless in an acid, pink in a base. Methyl orange: red in an acid, yellow in a base.", keys: ["red", "blue", "colourless", "pink", "yellow"] }
      ],
      explain: { q: "Write the observation report: a teaspoon of baking soda is added to lemon juice in a glass, and you think about how to prove which gas is formed.", model: "Aim: to see what happens when a base reacts with an acid. What I did: put a teaspoon of baking soda in a glass and poured lemon juice over it. What I saw: strong fizzing with bubbles of a colourless gas, and the glass felt slightly cooler. What I learnt: a chemical reaction took place without any heating; the acid in lemon juice reacted with sodium hydrogencarbonate to form a salt, water and carbon dioxide. In the lab, passing the gas into lime water would turn it milky, proving the gas is carbon dioxide.", keys: ["aim", "fizzing", "acid", "carbon dioxide", "lime water", "milky"] }
    },
    game: {
      type: "rapidfire",
      title: "Rapid Fire: reactions",
      intro: "The Glitchling has swapped the labels on the Bureau's reagent bottles; answer each reaction question before the timer runs out.",
      seconds: 12,
      qs: [
        { q: "Fe + CuSO₄ → FeSO₄ + Cu is a", o: ["combination", "decomposition", "displacement", "double displacement"], a: 2 },
        { q: "Turmeric in soap water turns", o: ["reddish-brown", "green", "blue", "colourless"], a: 0 },
        { q: "Phenolphthalein in a base?", o: ["Colourless", "Pink", "Red", "Yellow"], a: 1 },
        { q: "Balance: _H₂ + O₂ → 2H₂O", o: ["1", "3", "4", "2"], a: 3 },
        { q: "Gas that turns lime water milky?", o: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen"], a: 2 },
        { q: "pH of pure water?", o: ["7", "0", "14", "1"], a: 0 },
        { q: "Acid + base gives", o: ["salt and hydrogen", "salt and water", "only water", "only oxygen"], a: 1 },
        { q: "Methyl orange in an acid?", o: ["Yellow", "Blue", "Colourless", "Red"], a: 3 }
      ]
    },
    quiz: [
      { q: "Which of these is not a sign of a chemical reaction?", o: ["A gas being given off", "A change in colour", "A change in the shape of a lump of clay", "A precipitate forming"], a: 2, e: "Reshaping clay forms no new substance, so it is a physical change." },
      { q: "When dissolved in water, bases give", o: ["H⁺ ions", "Cl⁻ ions", "Na⁺ ions", "OH⁻ ions"], a: 3, e: "Bases produce hydroxide ions (OH⁻) in water; acids produce hydrogen ions (H⁺)." },
      { q: "A solution turns blue litmus red. Its pH is most likely", o: ["3", "7", "10", "14"], a: 0, e: "Turning blue litmus red shows an acid, and acids have a pH below 7." },
      { q: "The reaction CaCO₃ → CaO + CO₂ on heating is a", o: ["combination reaction", "decomposition reaction", "displacement reaction", "neutralisation reaction"], a: 1, e: "One compound breaks down into two simpler substances, so it is decomposition." },
      { q: "An acid reacts with a base to form", o: ["a salt and hydrogen", "only water", "a salt and water", "a metal and oxygen"], a: 2, e: "Neutralisation always gives a salt and water, for example HCl + NaOH → NaCl + H₂O." },
      { q: "Sodium sulphate solution is mixed with barium chloride solution and a white precipitate forms. The precipitate is", o: ["sodium chloride", "barium sulphate", "barium chloride", "sodium sulphate"], a: 1, e: "In this double displacement Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl, insoluble barium sulphate settles out; sodium chloride stays dissolved." },
      { q: "Which equation is correctly balanced?", o: ["Zn + HCl → ZnCl₂ + H₂", "H₂ + O₂ → H₂O", "Fe + CuSO₄ → FeSO₄ + Cu", "Na + Cl₂ → NaCl"], a: 2, e: "Fe, Cu, S and O atoms are equal on both sides; the others need numbers in front, such as Zn + 2HCl → ZnCl₂ + H₂." },
      { q: "A clean copper strip is placed in iron sulphate solution. What happens?", o: ["Iron is deposited on the copper", "The solution turns blue at once", "Hydrogen gas is given off", "No reaction, because copper is less reactive than iron"], a: 3, e: "A less reactive metal cannot displace a more reactive metal from its salt." }
    ],
    home: {
      kit: ["Baking soda (one teaspoon)", "Lemon juice from half a lemon", "Two glasses and a spoon", "A pinch of turmeric powder and a few drops of water", "Strips of white paper or filter paper", "Soap solution (a little bathing soap mixed in water)"],
      steps: [
        "Put a teaspoon of baking soda in a glass, pour the lemon juice over it and watch closely; touch the outside of the glass.",
        "Mix the turmeric with a few drops of water, paint it on the paper strips and let them dry to make turmeric paper.",
        "Put a drop of soap solution on one strip and a drop of lemon juice on another strip.",
        "Note the colour of each spot, then add a drop of lemon juice on top of the reddish soap spot and watch again.",
        "Decide whether soap water and lemon juice are acidic or basic."
      ],
      safety: "Do this with an adult in the kitchen, keep the fizzing mixture away from your eyes, never taste anything you test, and wash your hands and glasses afterwards; turmeric stains clothes.",
      record: "Aim, what I did, a table of each liquid, its colour on turmeric paper and whether it is an acid or a base, what I saw (fizzing, coolness, colour changes), and what I learnt about reactions that happen without heat."
    },
    teacher: {
      flow: "Case 0–5: drop a fizzing antacid tablet into water on camera and take the prediction poll. Clue hunt 5–17: list the five signs of a reaction, write and balance one equation for each reaction type, then build an indicator colour table and the pH line. Lab 17–27: run the reactions bench and ask students to name the sign and the reaction type at every step. Strike 27–32: Rasayanox's Thermite Roar shows a fiery reaction beside a quiet cold fizz: both make new substances, so fire is not the test. Writing desk 32–45: model the iron nail give-reason answer, then students write the antacid answer, the reaction types and the indicator colours. Game and quiz 45–55: reactions rapid fire, then the quiz. Notebook 55–60: explain the baking soda and turmeric home experiments.",
      watch: "Students think a reaction needs fire or heat, and confuse dissolving or melting with a chemical change. Many balance equations by changing subscripts instead of putting numbers in front of formulae. Some mix up indicator colours, especially phenolphthalein (colourless in acid, pink in base) and methyl orange (red in acid, yellow in base).",
      marking: "Give reason: 1 mark for iron being more reactive and displacing copper, 1 mark for the brown copper deposit and green iron sulphate (the equation earns credit). Antacid: 1 mark for excess hydrochloric acid, 1 mark for a base neutralising it to salt and water. Short answers: half a mark per reaction type; 2 marks for all six indicator colours, 1 mark for four. Report: aim, method, observation and conclusion with the lime water test, 1 mark each."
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
      "On the last day of the course the Science Detectives Bureau goes dark: every case file from Day 1 to Day 14 flickers on the wall, and Lord Bhram's laugh echoes through the corridors.",
      "Jugnu throws a Spotlight across the Bureau as Lord Bhram sends every Glitchling at once. Detectives, only everything you have learnt, used together, can save the Bureau and earn your detective certificate."
    ],
    recap: [
      { h: "Days 1 and 2: Cells and tissues", t: "The cell is the unit of life, and water crosses its selectively permeable membrane by osmosis; only meristems keep dividing, while permanent tissues do special jobs." },
      { h: "Days 3 and 4: Motion and forces", t: "Displacement, velocity and acceleration include direction; Newton's laws link force and motion through inertia, F = ma and action-reaction pairs." },
      { h: "Day 6: Work and energy", t: "Work W = F × s needs displacement; KE = ½mv² and PE = mgh, energy only changes form, and a lever balances when the moments are equal." },
      { h: "Days 7 to 9: Matter", t: "Mixtures are separated by physical methods; the atom is a tiny nucleus with electrons in shells; mass is conserved and 1 mole = 6.022 × 10²³ particles." },
      { h: "Days 11 and 12: Sound and reproduction", t: "Sound is a longitudinal mechanical wave that needs a medium; living things reproduce asexually, including by vegetative propagation, or sexually through flowers and seeds." },
      { h: "Days 13 and 14: Diversity and reactions", t: "Organisms are classified by body features, not habitat; a chemical reaction forms new substances, often with no heat, and an acid and a base neutralise each other to give a salt and water." }
    ],
    game: {
      type: "battle",
      title: "Grand Vedyon Battle: The Bureau Mystery",
      intro: "Every Glitchling is attacking the Bureau at once; all your Vedyons join the final battle, and each correct answer shines Jugnu's Spotlight on one more Glitchling until Lord Bhram retreats."
    },
    write: {
      reasons: [
        { q: "Give reason: It is harder to push a fully loaded shopping trolley than an empty one.", model: "A loaded trolley has more mass, and mass is the measure of inertia, so it resists a change in its motion more strongly. By F = ma, a larger mass needs a larger force for the same acceleration. So the loaded trolley is harder to push.", keys: ["mass", "inertia", "f = ma", "larger force", "acceleration"] },
        { q: "Give reason: Sound travels faster in water than in air.", model: "Sound is passed on by the vibrating particles of a medium. In water the particles are much closer together and more strongly linked than in air, so they pass the vibrations on faster. Sound travels at about 1500 m/s in water but only about 346 m/s in air.", keys: ["particles", "closer", "vibrations", "1500 m/s", "346 m/s"] },
        { q: "Give reason: Neon does not easily take part in chemical reactions.", model: "Neon has the electronic configuration 2, 8, so its outermost shell already holds 8 electrons, a stable octet. It has no tendency to gain, lose or share electrons, so its valency is zero. Hence it does not readily react.", keys: ["2, 8", "octet", "stable", "valency", "zero"] }
      ],
      short: [
        { q: "Differentiate between asexual and sexual reproduction (three points).", model: "Asexual: one parent; no gametes are involved; offspring are identical to the parent because they are formed by mitosis. Sexual: usually two parents; male and female gametes fuse; offspring show variation.", keys: ["one parent", "two parents", "gametes", "identical", "variation"] },
        { q: "A 2 kg ball is dropped from a height of 20 m. Find its potential energy at the top and its speed just before it hits the ground (g = 10 m/s², ignore air resistance).", model: "PE = mgh = 2 × 10 × 20 = 400 J. Just before landing all of it has become kinetic energy: ½ × 2 × v² = 400, so v² = 400 and v = 20 m/s.", keys: ["mgh", "400", "kinetic", "20 m/s"] }
      ],
      explain: { q: "Write a detective case summary: choose any two myths from the course, state why each is wrong, and describe one experiment that proves it.", model: "Myth 1: sound can travel through empty space. Why wrong: sound is a mechanical wave and needs a medium. Experiment: a bell ringing inside a jar becomes faint as the air is pumped out. Myth 2: mass is lost when a gas is formed. Why wrong: atoms only rearrange in a reaction, so mass is conserved. Experiment: baking soda and vinegar in a sealed bottle with a balloon weigh the same before and after the reaction.", keys: ["myth", "why wrong", "experiment", "medium", "conserved", "weigh the same"] }
    },
    quiz: [
      { q: "Which cell organelle packages materials and sends them to where they are needed?", o: ["Golgi apparatus", "Lysosome", "Nucleolus", "Centriole"], a: 0, e: "The Golgi apparatus stores, modifies and packages materials made in the cell." },
      { q: "The tissue that joins one bone to another at a joint is the", o: ["tendon", "cartilage", "ligament", "areolar tissue"], a: 2, e: "Ligaments join bone to bone; tendons join muscle to bone." },
      { q: "Which organelle gives flowers and fruits their colours other than green?", o: ["Leucoplast", "Chromoplast", "Chloroplast", "Mitochondrion"], a: 1, e: "Chromoplasts contain coloured pigments; leucoplasts are colourless and store food." },
      { q: "Which tissue in the wall of the stomach churns and moves food along?", o: ["Striated muscle", "Cardiac muscle", "Nervous tissue", "Smooth muscle"], a: 3, e: "Smooth, involuntary muscle lines the walls of the stomach and intestine." },
      { q: "A body moves with uniform velocity. Its acceleration is", o: ["zero", "constant and positive", "negative", "increasing"], a: 0, e: "If velocity does not change, the acceleration is zero." },
      { q: "A bus speeds up uniformly from 10 m/s to 30 m/s in 10 s. The distance it covers in this time is", o: ["400 m", "100 m", "200 m", "300 m"], a: 2, e: "s = average velocity × time = ((10 + 30) ÷ 2) × 10 = 200 m." },
      { q: "Which quantity is a measure of the inertia of a body?", o: ["Velocity", "Mass", "Weight", "Force"], a: 1, e: "The greater the mass, the greater the inertia." },
      { q: "A 60 kg person stands in a lift that accelerates upward at 2 m/s². The net force on the person is", o: ["600 N", "720 N", "480 N", "120 N"], a: 3, e: "Net force = ma = 60 × 2 = 120 N; the floor pushes up with 720 N if g = 10 m/s², but the net force is 120 N." },
      { q: "The work done in lifting a 10 kg bag through 2 m (g = 9.8 m/s²) is", o: ["196 J", "20 J", "98 J", "19.6 J"], a: 0, e: "W = mgh = 10 × 9.8 × 2 = 196 J." },
      { q: "A machine does 1500 J of work in 30 s. Its power is", o: ["45000 W", "50 W", "500 W", "5 W"], a: 1, e: "P = W ÷ t = 1500 ÷ 30 = 50 W." },
      { q: "In a wheelbarrow the load lies between the fulcrum and the effort. It is a", o: ["Class I lever", "Class III lever", "Class II lever", "fixed pulley"], a: 2, e: "Load in the middle makes it a Class II lever." },
      { q: "Which method is used to obtain the different gases from liquid air?", o: ["Simple distillation", "Filtration", "Sublimation", "Fractional distillation"], a: 3, e: "The gases have boiling points close together, so fractional distillation is used." },
      { q: "Smoke is a colloid in which", o: ["solid particles are dispersed in a gas", "a gas is dispersed in a liquid", "a liquid is dispersed in a solid", "a gas is dispersed in a solid"], a: 0, e: "Smoke is tiny solid particles of soot spread through air." },
      { q: "An element X has the electronic configuration 2, 8, 6. Its atomic number and valency are", o: ["16 and 6", "8 and 2", "16 and 2", "14 and 4"], a: 2, e: "2 + 8 + 6 = 16 (sulphur); it needs 2 electrons to complete its octet, so its valency is 2." },
      { q: "Which particle did James Chadwick discover?", o: ["Electron", "Proton", "Nucleus", "Neutron"], a: 3, e: "Chadwick discovered the neutron in 1932." },
      { q: "How many neutrons are present in a sodium-23 atom (Z = 11)?", o: ["11", "12", "23", "34"], a: 1, e: "Neutrons = mass number − atomic number = 23 − 11 = 12." },
      { q: "The formula unit mass of NaCl (Na = 23, Cl = 35.5) is", o: ["58.5 u", "12.5 u", "46 u", "71 u"], a: 0, e: "23 + 35.5 = 58.5 u." },
      { q: "How many moles are present in 90 g of water (H = 1, O = 16)?", o: ["18 mol", "9 mol", "5 mol", "90 mol"], a: 2, e: "Moles = 90 ÷ 18 = 5 mol." },
      { q: "In which medium does sound travel fastest?", o: ["Vacuum", "Air", "Water", "Steel"], a: 3, e: "Sound is fastest in solids such as steel and cannot travel in a vacuum." },
      { q: "A tuning fork makes 400 vibrations per second and produces a wavelength of 0.85 m in air. The speed of sound is", o: ["340 m/s", "400 m/s", "470 m/s", "0.85 m/s"], a: 0, e: "v = ν × λ = 400 × 0.85 = 340 m/s." },
      { q: "Which of these uses ultrasound?", o: ["Measuring room temperature", "Finding the depth of the sea with SONAR", "Charging a battery", "Making a rainbow"], a: 1, e: "SONAR sends ultrasound pulses and times their echoes." },
      { q: "In a flower, pollen grains are produced in the", o: ["ovary", "stigma", "anther", "style"], a: 2, e: "The anther of the stamen produces pollen grains." },
      { q: "Planaria can grow a complete new body from a small cut piece. This is called", o: ["budding", "fission", "spore formation", "regeneration"], a: 3, e: "Regrowing a whole organism from a body part is regeneration." },
      { q: "Which animal is wrongly matched with its class?", o: ["Frog: Amphibia", "Whale: Pisces", "Pigeon: Aves", "Crocodile: Reptilia"], a: 1, e: "A whale is a mammal (Mammalia), not a fish." },
      { q: "A few drops of phenolphthalein are added to a colourless solution and it turns pink. The solution is", o: ["sodium hydroxide solution", "lemon juice", "dilute hydrochloric acid", "vinegar"], a: 0, e: "Phenolphthalein turns pink only in a base; sodium hydroxide is a base, while the other three are acidic." }
    ],
    teacher: {
      flow: "Case 0–5: replay the Bureau blackout story and show the Glitchling gallery. Recap 5–12: students race to explain each recap card in one sentence. Grand battle 12–27: run the Grand Vedyon Battle with the whole class. Final test 27–47: the 25-question quiz as the 25-mark final test, done individually. Writing desk 47–55: students choose one give-reason answer and the case summary to write in class; the rest can be set as homework. Notebook 55–60: share the progress report, hand out detective certificates and the parent report.",
      watch: "In mixed tests students apply the wrong formula, for example using speed × time for an accelerated body. Many still mix up tendon and ligament, and isotope and isobar. Some forget to state units or the value of g in numericals.",
      marking: "Final test: 1 mark per question (25 marks). Give reason: 1 mark for the core principle, 1 mark for linking it to the observation. Short answers: 1 mark per correct point of difference; numerical: 1 mark for PE with unit, 1 mark for the speed with working. Case summary: for each myth, 1 mark for why it is wrong and 1 mark for a valid experiment (4 marks)."
    }
  }
];
