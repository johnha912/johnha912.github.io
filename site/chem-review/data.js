/* Intro Chemistry review content (Alviar-Agnew & Agnew, Ch. 1-11, 13, 15).
   Markup: _2 -> subscript digits, _{x} -> subscript, ^{x} -> superscript.
   In each quiz item the FIRST option is the correct one; the page shuffles them. */
window.CHEM = [
{
  id: "ch1", n: "1", title: "The Chemical World", tag: "Scientific method · law vs. theory · conservation of mass",
  concepts: [
    "<b>Chemistry</b> explains what matter does by studying what atoms and molecules do. Macroscopic properties (color, boiling point, reactivity) come from submicroscopic structure.",
    "<b>Structure determines properties:</b> CO is a toxic gas that binds hemoglobin, CO_2 is ordinary exhaled waste; H_2O is essential for life, H_2O_2 is a reactive bleach. One atom changes everything.",
    "<b>Observation:</b> qualitative (color, odor, phase change) or quantitative (a number with a unit, e.g. mass = 14.25 g).",
    "<b>Hypothesis:</b> a tentative, <i>falsifiable</i> explanation that makes testable predictions. Non-falsifiable claims are outside science.",
    "<b>Experiment:</b> vary one independent variable, hold every other condition constant, measure the dependent variable.",
    "<b>Law</b> = a concise statement or equation summarizing <i>what</i> always happens (Lavoisier's conservation of mass, Proust's constant composition). <b>Theory</b> = a well-tested model explaining <i>why</i> (Dalton's atomic theory, kinetic molecular theory). Theories never 'graduate' into laws.",
    "<b>Open vs. closed systems:</b> in an open crucible gases (O_2, CO_2, H_2O) enter or escape, so the balance reading changes. In a sealed vessel total mass is strictly constant."
  ],
  formulas: ["Mass of reactants = mass of products (closed system)", "Mass reacted = mass given − mass left over"],
  traps: [
    "A statement with a 'because …' mechanism is a theory or hypothesis, not a law.",
    "If mass seems to disappear, look for a gas leaving an open container.",
    "Only the mass that actually <i>reacted</i> forms product; subtract the leftover reactant first."
  ],
  examples: [
    { q: "12.40 g Mg reacts completely with 8.16 g O_2 in a closed vessel. Mass of MgO? Then 15.00 g Mg + 8.16 g O_2 leaves 2.60 g Mg unreacted — verify conservation.",
      a: "12.40 + 8.16 = 20.56 g MgO. Second trial: 15.00 − 2.60 = 12.40 g Mg reacted → 20.56 g MgO. Before: 15.00 + 8.16 = 23.16 g. After: 20.56 + 2.60 = 23.16 g. ✔" },
    { q: "Classify: (1) 'All pure water is 88.8% O and 11.2% H by mass.' (2) 'Water boils at 100 °C because kinetic energy overcomes hydrogen bonds.' (3) 'Salt lowers ice's freezing point because ions disrupt the crystal lattice.'",
      a: "(1) Law (constant composition, no 'why'). (2) Theory (molecular-level explanation). (3) Hypothesis (specific, testable proposed explanation)." },
    { q: "10.00 g CaCO_3 is heated in an open crucible: CaCO_3(s) → CaO(s) + CO_2(g). 5.60 g of solid remains. Why did mass drop, how much CO_2 escaped, and what would a sealed steel bomb weigh afterward?",
      a: "CO_2 gas escaped. m(CO_2) = 10.00 − 5.60 = 4.40 g. In a sealed vessel the total stays 10.00 g (5.60 g CaO + 4.40 g CO_2)." }
  ],
  focus: [
    "Read the four pillars (observation, hypothesis, law, theory) and write one original example of each.",
    "Cover the solutions and redo the three worked examples; explain open vs. closed systems out loud.",
    "Make up 10 statements and classify each; redo the Mg and CaCO_3 problems with new numbers.",
    "Take the quiz, then write every miss in an error log with the rule you broke."
  ],
  quiz: [
    { q: "“All samples of pure water contain 88.8% oxygen and 11.2% hydrogen by mass.” This statement is a:", o: ["Scientific law", "Scientific theory", "Hypothesis", "Qualitative observation"], e: "It summarizes what always happens (Law of Constant Composition) without explaining why." },
    { q: "Which statement about laws and theories is correct?", o: ["A law summarizes what happens; a theory explains why it happens", "A theory becomes a law once it is proven", "Laws can be falsified but theories cannot", "A theory is an untested guess"], e: "Laws describe; theories explain. Theories are refined by new evidence but never 'graduate' into laws." },
    { q: "In a closed vessel, 12.40 g of Mg reacts completely with 8.16 g of O_2 to form MgO only. What mass of MgO forms?", o: ["20.56 g", "4.24 g", "12.40 g", "8.16 g"], e: "Conservation of mass: 12.40 + 8.16 = 20.56 g." },
    { q: "15.00 g Mg is heated with 8.16 g O_2 (all O_2 reacts) and 2.60 g Mg remains. What mass of MgO formed?", o: ["20.56 g", "23.16 g", "17.76 g", "12.40 g"], e: "Only 15.00 − 2.60 = 12.40 g Mg reacted: 12.40 + 8.16 = 20.56 g. The total 23.16 g includes the leftover Mg." },
    { q: "Which is a qualitative observation?", o: ["The solution turned deep blue", "The sample has a mass of 14.25 g", "The gas occupies 2.36 L", "The liquid boils at 78.4 °C"], e: "Qualitative = no number. The others are numbers with units (quantitative)." },
    { q: "What must be true of a valid scientific hypothesis?", o: ["It makes testable predictions that could prove it false", "It has already been proven true", "It summarizes many observations in an equation", "It cannot be changed by new data"], e: "Falsifiability is the key requirement." },
    { q: "10.00 g CaCO_3 is heated in an OPEN crucible until it fully decomposes to CaO(s) + CO_2(g); 5.60 g of solid remains. What mass of CO_2 escaped?", o: ["4.40 g", "5.60 g", "10.00 g", "15.60 g"], e: "10.00 − 5.60 = 4.40 g of CO_2 left the open system." },
    { q: "The same CaCO_3 decomposition (10.00 g) is run in a rigid, sealed steel bomb. Total mass of the contents afterward?", o: ["10.00 g", "5.60 g", "4.40 g", "It cannot be predicted"], e: "Closed system: no matter enters or leaves, so mass stays 10.00 g." },
    { q: "A student tests whether temperature affects how fast sugar dissolves. What must be held constant?", o: ["Mass of sugar, particle size and stirring rate", "Temperature only", "Nothing; all variables may change", "Only the time measured"], e: "Temperature is the independent variable; everything else must stay constant so the effect can be attributed to temperature." },
    { q: "CO is toxic while CO_2 is a normal metabolic waste. This best illustrates that:", o: ["Molecular structure determines properties", "Mass is conserved in reactions", "Theories become laws", "All gases behave ideally"], e: "One extra O atom changes the molecule and its behavior completely." }
  ]
},
{
  id: "ch2", n: "2", title: "Measurement & Problem Solving", tag: "Sig figs · units · dimensional analysis · density",
  concepts: [
    "Every measurement = <b>number + unit</b>. Scientific notation N × 10^{n} with 1 ≤ |N| < 10: 5983 = 5.983 × 10^{3}; 0.00034 = 3.4 × 10^{-4}.",
    "<b>Reading scales:</b> record all certain digits plus <i>one</i> estimated digit. Burette marked every 0.1 mL → read to 0.01 mL (24.35 mL).",
    "<b>Sig-fig rules:</b> nonzero digits always count; captive zeros count (40,008 → 5); leading zeros never count (0.000320 → 3); trailing zeros count only with a decimal point (45.00 → 4; 1200 → 2; 1200. → 4).",
    "<b>Exact numbers</b> (counted objects, integers in formulas like r = d/2, defined conversions like 1 in = 2.54 cm, 1 km = 1000 m) never limit sig figs.",
    "<b>× and ÷</b> → fewest sig figs. <b>+ and −</b> → fewest decimal places. Mixed operations: follow order of operations, track sig figs per step, don't round until the end.",
    "<b>SI base units:</b> m, kg, s, K, mol. 1 mL = 1 cm^{3}; 1 L = 1000 mL = 1 dm^{3}.",
    "<b>Prefixes:</b> G 10^{9}, M 10^{6}, k 10^{3}, d 10^{-1}, c 10^{-2}, m 10^{-3}, μ 10^{-6}, n 10^{-9}, p 10^{-12}.",
    "<b>Density</b> d = m/V is intensive. Use it as a conversion factor between mass and volume. Less dense than the liquid → floats."
  ],
  formulas: ["Given unit × (desired unit / given unit) = desired unit", "d = m / V", "Cylinder V = πr^{2}h · Box V = l × w × h · thickness = V / area", "(1 m / 100 cm)^{3} = 1 m^{3} / 10^{6} cm^{3}"],
  traps: [
    "Squared/cubed units: raise the WHOLE factor (number and unit) to the power.",
    "Subtraction can wipe out sig figs: 30.2 − 25.4 = 4.8 (only 2 sig figs).",
    "(14.62 − 14.59) × 8.451 = 0.03 × 8.451 → 1 sig fig → 0.3.",
    "Put 1 with the prefixed unit: 1 μg = 10^{-6} g (not 1 g = 10^{-6} μg)."
  ],
  examples: [
    { q: "Ti rod: diameter 1.40 cm, length 8.50 cm, d = 4.51 g/cm^{3}. Mass in mg?", a: "r = 0.700 cm. V = π(0.700)^{2}(8.50) = 13.08 cm^{3}. m = 13.08 × 4.51 × 1000 = 5.90 × 10^{4} mg." },
    { q: "Gold d = 19.3 g/cm^{3}. Convert to kg/m^{3}; find the volume (mm^{3}) of a 0.450 lb ingot (1 lb = 453.59 g).", a: "19.3 × (1/1000) × (100)^{3} = 1.93 × 10^{4} kg/m^{3}. 0.450 × 453.59 / 19.3 = 10.58 cm^{3} × 1000 = 1.06 × 10^{4} mm^{3}." },
    { q: "Cylinder reads 25.4 mL, then 30.2 mL after adding 38.62 g of metal. Density?", a: "V = 4.8 mL (2 sig figs). d = 38.62 / 4.8 = 8.0 g/mL." },
    { q: "Al foil (2.70 g/cm^{3}), 3.64 g, 12.0 cm × 15.0 cm. Thickness in μm?", a: "V = 1.348 cm^{3}; A = 180. cm^{2}; h = 0.007490 cm = 74.9 μm." },
    { q: "Ag (10.5 g/cm^{3}) + Cu (8.96 g/cm^{3}) alloy: 64.2 g, 6.50 cm^{3}. Mass of Ag?", a: "m/10.5 + (64.2 − m)/8.96 = 6.50 → m = 40.6 g Ag." },
    { q: "Infusion at 1.25 mL/min: rate in μL/h and total cm^{3} in 2.50 days?", a: "1.25 × 1000 × 60 = 7.50 × 10^{4} μL/h. 2.50 × 24 × 60 × 1.25 = 4.50 × 10^{3} cm^{3}." }
  ],
  focus: [
    "Drill sig-fig counting on 20 numbers you write yourself; memorize the prefix table.",
    "Redo all six worked examples with the solutions covered; set up every conversion chain before touching the calculator.",
    "Practice cubed/squared conversions (cm^{3}→m^{3}, in^{2}→cm^{2}) and mixed-operation rounding.",
    "Quiz, then log each miss: wrong rule, wrong setup, or arithmetic slip?"
  ],
  quiz: [
    { q: "How many significant figures are in 0.000320?", o: ["3", "2", "4", "6"], e: "Leading zeros never count; the trailing zero after the decimal does: 3, 2, 0." },
    { q: "How many significant figures are in 1200 (no decimal point written)?", o: ["2", "4", "3", "Unlimited"], e: "Trailing zeros without a decimal point are treated as not significant. Write 1200. for 4." },
    { q: "Report (5.489 − 5.01) × 3.22 with correct significant figures.", o: ["1.5", "1.54", "1.542", "2"], e: "5.489 − 5.01 = 0.479 → 2 decimal places → 2 sig figs; × 3.22 = 1.542 → 1.5." },
    { q: "A burette is marked every 0.1 mL. Which reading is reported correctly?", o: ["24.35 mL", "24.3 mL", "24 mL", "24.350 mL"], e: "Record certain digits plus one estimated digit: hundredths place." },
    { q: "How many cm^{3} are in 1 m^{3}?", o: ["10^{6}", "10^{2}", "10^{3}", "10^{9}"], e: "(100 cm)^{3} = 10^{6} cm^{3}. Cube the number too." },
    { q: "Gold has a density of 19.3 g/cm^{3}. What is it in kg/m^{3}?", o: ["1.93 × 10^{4} kg/m^{3}", "1.93 × 10^{-2} kg/m^{3}", "1.93 × 10^{1} kg/m^{3}", "1.93 × 10^{7} kg/m^{3}"], e: "19.3 × (1 kg/1000 g) × 10^{6} cm^{3}/m^{3} = 1.93 × 10^{4}." },
    { q: "Water level rises from 25.4 mL to 30.2 mL when 38.62 g of metal is added. Density?", o: ["8.0 g/mL", "8.05 g/mL", "8.046 g/mL", "1.28 g/mL"], e: "V = 4.8 mL (2 sig figs), so 38.62/4.8 = 8.0 g/mL." },
    { q: "Al foil (d = 2.70 g/cm^{3}) weighs 3.64 g and measures 12.0 cm × 15.0 cm. Thickness?", o: ["74.9 μm", "7.49 μm", "749 μm", "0.749 μm"], e: "V = 1.348 cm^{3}; h = 1.348/180. = 0.007490 cm = 74.9 μm." },
    { q: "Convert 1.25 mL/min to μL/h.", o: ["7.50 × 10^{4} μL/h", "1.25 × 10^{3} μL/h", "2.08 × 10^{1} μL/h", "7.50 × 10^{1} μL/h"], e: "1.25 mL = 1250 μL per min; × 60 = 75,000 μL/h." },
    { q: "An Ag (10.5 g/cm^{3}) + Cu (8.96 g/cm^{3}) alloy has mass 64.2 g and volume 6.50 cm^{3}. Mass of silver?", o: ["40.6 g", "23.6 g", "32.1 g", "58.2 g"], e: "m/10.5 + (64.2 − m)/8.96 = 6.50 → m = 40.6 g." }
  ]
},
{
  id: "ch3", n: "3", title: "Matter & Energy", tag: "Classification · changes · temperature · calorimetry",
  concepts: [
    "<b>States:</b> solid (fixed shape and volume; crystalline or amorphous), liquid (fixed volume, takes container shape), gas (no fixed shape or volume, compressible).",
    "<b>Pure substance</b> = element (Fe, O_2, S_8) or compound (fixed whole-number ratio: H_2O, NaCl). <b>Mixture</b> = variable proportions: homogeneous (saltwater, air, brass) or heterogeneous (wet sand, granite).",
    "Graphite and diamond are <b>allotropes</b> of carbon. Brass and bronze are alloys = homogeneous mixtures.",
    "<b>Separation:</b> decanting, filtration (insoluble solid from liquid), distillation (boiling points), chromatography (stationary vs. mobile phase).",
    "<b>Physical change</b> keeps the formula (melting, boiling, sublimation, dissolving). <b>Chemical change</b> makes new substances (burning, rusting, electrolysis 2 H_2O → 2 H_2 + O_2, digestion).",
    "<b>Energy</b> is conserved; kinetic ↔ potential. <b>Exothermic</b>: releases heat, ΔH < 0, surroundings warm. <b>Endothermic</b>: absorbs heat, ΔH > 0, surroundings cool.",
    "<b>Specific heat</b> C = heat to raise 1 g by 1 °C. Water 4.184 J/(g·°C) (high); copper 0.385 (low → heats fast).",
    "During a <b>phase change</b> temperature stays constant (ΔT = 0); heat goes into ΔH_{fus} or ΔH_{vap}, not into q = mCΔT."
  ],
  formulas: ["K = °C + 273.15", "°F = 1.8(°C) + 32 · °C = (°F − 32)/1.8", "1 cal = 4.184 J · 1 Cal = 1 kcal = 4184 J · 1 kWh = 3.60 × 10^{6} J", "q = m × C × ΔT, ΔT = T_{final} − T_{initial}", "Calorimetry: q_{metal} + q_{water} = 0"],
  traps: [
    "A 1 °C change = 1 K change = 1.8 °F change. Kelvin is never negative.",
    "°F = °C only at −40.",
    "In calorimetry, keep signs: the hot object's ΔT is negative.",
    "Convert kJ to J before using C in J/(g·°C)."
  ],
  examples: [
    { q: "Liquid N_2 boils at 77.36 K. Convert to °C and °F.", a: "°C = 77.36 − 273.15 = −195.79 °C. °F = 1.8(−195.79) + 32 = −320.42 °F." },
    { q: "250.0 g Cu (C = 0.385) at 22.0 °C absorbs 1.45 kJ. Final T?", a: "ΔT = 1450 / (250.0 × 0.385) = 15.06 °C → T_{f} = 37.1 °C." },
    { q: "55.0 g metal at 99.5 °C into 120.0 g water at 21.0 °C; final 24.8 °C. C_{metal}?", a: "q_{water} = 120.0 × 4.184 × 3.8 = 1908 J. C = 1908 / (55.0 × 74.7) = 0.46 J/(g·°C)." },
    { q: "40.0 g iron (C = 0.449) at 150.0 °C into 100.0 g water at 20.0 °C. T_{f}?", a: "−(40.0)(0.449)(T_{f} − 150.0) = (100.0)(4.184)(T_{f} − 20.0) → 436.36 T_{f} = 11,062 → T_{f} = 25.4 °C." },
    { q: "90.0 g gold (C = 0.129) at unknown T dropped into 150.0 g water, 22.0 → 25.5 °C. Initial T of gold?", a: "q_{water} = 150.0 × 4.184 × 3.5 = 2196.6 J. 2196.6 = 90.0 × 0.129 × (T_{i} − 25.5) → T_{i} = 215 °C." }
  ],
  focus: [
    "Build a classification tree (element / compound / homogeneous / heterogeneous) and sort 20 everyday materials into it.",
    "Redo the five worked examples; write the calorimetry setup with signs before plugging numbers.",
    "Practice temperature conversions both ways and three new calorimetry problems (solve for C, for T_{f}, for T_{i}).",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "Brass (copper + zinc) is best classified as a:", o: ["Homogeneous mixture", "Compound", "Element", "Heterogeneous mixture"], e: "An alloy with variable composition that is uniform throughout." },
    { q: "Graphite and diamond are:", o: ["Allotropes of the same element", "Two different compounds of carbon", "A homogeneous mixture", "Isotopes of carbon"], e: "Both are pure carbon in different structures." },
    { q: "Which is a chemical change?", o: ["Iron rusting", "Dry ice subliming", "Water boiling", "Salt dissolving in water"], e: "Rusting forms a new substance; the others keep the same formula." },
    { q: "Which technique separates a homogeneous mixture of two liquids by boiling point?", o: ["Distillation", "Filtration", "Decanting", "Chromatography"], e: "Distillation uses differences in boiling point." },
    { q: "Liquid nitrogen boils at 77.36 K. What is this in °F?", o: ["−320.42 °F", "−195.79 °F", "−383.42 °F", "171.25 °F"], e: "−195.79 °C × 1.8 + 32 = −320.42 °F." },
    { q: "At what temperature do the Celsius and Fahrenheit scales read the same number?", o: ["−40", "0", "32", "−273.15"], e: "x = 1.8x + 32 → x = −40." },
    { q: "250.0 g of copper (C = 0.385 J/g·°C) at 22.0 °C absorbs 1.45 kJ. Final temperature?", o: ["37.1 °C", "15.1 °C", "22.0 °C", "6.9 °C"], e: "ΔT = 1450 / (250.0 × 0.385) = 15.06; 22.0 + 15.06 = 37.1 °C." },
    { q: "55.0 g metal at 99.5 °C is added to 120.0 g water at 21.0 °C; final T = 24.8 °C. C_{metal}?", o: ["0.46 J/(g·°C)", "4.18 J/(g·°C)", "0.10 J/(g·°C)", "2.15 J/(g·°C)"], e: "1908 J gained by water = 55.0 × C × 74.7 → C = 0.46." },
    { q: "90.0 g gold (C = 0.129) is dropped into 150.0 g water; water goes 22.0 → 25.5 °C. Initial temperature of the gold?", o: ["215 °C", "189 °C", "25.5 °C", "164 °C"], e: "2196.6 J = 11.61 × (T_{i} − 25.5) → T_{i} = 214.7 ≈ 215 °C." },
    { q: "A cold pack feels cold when activated. The process is:", o: ["Endothermic, ΔH > 0", "Exothermic, ΔH < 0", "Endothermic, ΔH < 0", "Exothermic, ΔH > 0"], e: "It absorbs heat from the surroundings (your hand), so ΔH is positive." }
  ]
},
{
  id: "ch4", n: "4", title: "Atoms & Elements", tag: "Atomic models · isotopes · ions · periodic table",
  concepts: [
    "<b>Dalton (1808):</b> elements are made of indestructible atoms; atoms of one element are identical; atoms combine in whole-number ratios; atoms rearrange but don't change identity in reactions.",
    "<b>Thomson (cathode rays, 1897):</b> discovered the electron (~2000× lighter than H); 'plum pudding' model.",
    "<b>Rutherford (gold foil, 1909):</b> most α particles passed through (atom is mostly empty space); a few bounced back (tiny, dense, positive nucleus).",
    "<b>Particles:</b> proton +1, 1.0073 amu, nucleus · neutron 0, 1.0087 amu, nucleus · electron −1, 0.00055 amu, outside.",
    "<b>Z</b> (atomic number) = protons = identity. <b>A</b> (mass number) = protons + neutrons. Nuclide symbol ^{A}_{Z}X or X-A.",
    "<b>Isotopes</b> = same Z, different neutrons; same chemistry. <b>Ions</b> form by gaining/losing electrons only: charge = Z − electrons.",
    "<b>Periodic law</b> (Mendeleev, Moseley): properties recur when ordered by Z. Periods = rows; groups = columns.",
    "<b>Metals</b> (left/center; lose e^{−}), <b>nonmetals</b> (upper right; gain/share e^{−}), <b>metalloids</b> on the staircase: B, Si, Ge, As, Sb, Te.",
    "<b>Families & ions:</b> 1A alkali (+1), 2A alkaline earth (+2), 6A chalcogens (−2), 7A halogens (−1), 8A noble gases (unreactive)."
  ],
  formulas: ["N (neutrons) = A − Z", "Ion charge = Z − (number of electrons)", "Average atomic mass = Σ (fractional abundance × isotope mass)", "Two isotopes: M_{avg} = m_1x + m_2(1 − x)"],
  traps: [
    "The periodic table shows the average atomic mass, not the mass number.",
    "Changing protons changes the element; ions change electrons only.",
    "The average mass must lie between the isotope masses, closer to the more abundant one."
  ],
  examples: [
    { q: "Particle counts for ^{56}Fe^{3+} and ^{79}Se^{2−}.", a: "Fe: 26 p, 30 n, 23 e. Se: 34 p, 45 n, 36 e." },
    { q: "Cu (63.546 amu): ^{63}Cu 62.9296 amu, ^{65}Cu 64.9278 amu. Abundances?", a: "63.546 = 62.9296x + 64.9278(1 − x) → x = 0.6915 → 69.15% ^{63}Cu, 30.85% ^{65}Cu." },
    { q: "Mg: ^{24}Mg 23.9850 (78.99%), ^{25}Mg 24.9858 (10.00%), ^{26}Mg 25.9826 (11.01%). Average mass?", a: "18.9458 + 2.4986 + 2.8607 = 24.31 amu." },
    { q: "An ion has charge −1, 36 electrons, 44 neutrons. Identify it.", a: "Z = 36 − 1 = 35 → Br; A = 35 + 44 = 79 → ^{79}_{35}Br^{−}." }
  ],
  focus: [
    "Learn the three experiments and what each proved; memorize the particle table and the family charges.",
    "Redo the four worked examples; build a 10-row particle-count table for ions you choose.",
    "Practice two-isotope algebra and three-isotope averages with new numbers.",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "In the gold foil experiment, most α particles passed straight through. This showed that:", o: ["Atoms are mostly empty space", "Electrons are negatively charged", "The nucleus is negatively charged", "Atoms are indivisible"], e: "Only a tiny fraction hit the small, dense nucleus." },
    { q: "How many protons, neutrons and electrons are in ^{56}Fe^{3+} (Z = 26)?", o: ["26 p, 30 n, 23 e", "26 p, 30 n, 29 e", "26 p, 56 n, 23 e", "23 p, 30 n, 26 e"], e: "N = 56 − 26 = 30; +3 means 3 fewer electrons: 23." },
    { q: "How many electrons are in ^{79}Se^{2−} (Z = 34)?", o: ["36", "32", "34", "45"], e: "−2 charge = 2 extra electrons: 34 + 2 = 36." },
    { q: "Copper (63.546 amu) has ^{63}Cu (62.9296 amu) and ^{65}Cu (64.9278 amu). Percent abundance of ^{63}Cu?", o: ["69.15%", "30.85%", "50.00%", "63.55%"], e: "x = (64.9278 − 63.546)/1.9982 = 0.6915." },
    { q: "Mg isotopes: 23.9850 (78.99%), 24.9858 (10.00%), 25.9826 (11.01%). Average atomic mass?", o: ["24.31 amu", "24.98 amu", "23.99 amu", "25.00 amu"], e: "Weighted sum = 24.305 → 24.31 amu." },
    { q: "An ion has a −1 charge, 36 electrons and 44 neutrons. Which nuclide is it?", o: ["^{79}Br^{−}", "^{80}Kr^{−}", "^{79}Se^{−}", "^{81}Br^{−}"], e: "Z = 36 − 1 = 35 (Br); A = 35 + 44 = 79." },
    { q: "Isotopes of the same element differ in their number of:", o: ["Neutrons", "Protons", "Electrons in the neutral atom", "Atomic number"], e: "Same Z, different N (and therefore different A)." },
    { q: "Which element is a metalloid?", o: ["Ge", "Ca", "Br", "Sn"], e: "Metalloids on the staircase: B, Si, Ge, As, Sb, Te." },
    { q: "How many neutrons are in uranium-235 (Z = 92)?", o: ["143", "235", "92", "327"], e: "235 − 92 = 143." },
    { q: "Which element typically forms a 2− ion?", o: ["S", "Mg", "Cl", "Na"], e: "Group 6A chalcogens form 2− ions; Mg forms 2+, Cl forms 1−, Na forms 1+." }
  ]
},
{
  id: "ch5", n: "5", title: "Molecules & Compounds", tag: "Formulas · ionic & molecular naming · acids · hydrates",
  concepts: [
    "<b>Law of Constant Composition</b> (Proust): a pure compound always has the same mass proportions.",
    "<b>Empirical</b> formula = simplest ratio (H_2O_2 → HO; C_6H_6 → CH). <b>Molecular</b> = actual atoms. <b>Structural</b> shows bonds (H−O−O−H). Ionic compounds are always written as formula units.",
    "<b>Diatomic elements:</b> H_2, N_2, O_2, F_2, Cl_2, Br_2, I_2 ('Have No Fear Of Ice Cold Beer'). Polyatomic: P_4, S_8, Se_8.",
    "<b>Ionic formulas:</b> balance charges, reduce subscripts, parentheses around polyatomic ions when subscript > 1: Ca(NO_3)_2, Fe_2(SO_4)_3, MgO.",
    "<b>Type I ionic</b> (Group 1A, 2A, Al^{3+}, Zn^{2+}, Ag^{+}): no Roman numerals — K_2S potassium sulfide.",
    "<b>Type II ionic</b> (Fe, Cu, Cr, Mn, Co, Ni, Sn, Pb …): Roman numeral = cation charge, found from the anion — Cr_2(CO_3)_3 chromium(III) carbonate.",
    "<b>Binary molecular</b> (two nonmetals): Greek prefixes, no mono- on the first element, drop a/o before 'oxide' — P_4O_{10} tetraphosphorus decoxide, SF_6 sulfur hexafluoride.",
    "<b>Binary acids</b> (aq): hydro-…-ic acid (HBr(aq) hydrobromic acid). Without (aq) name as molecular (HCl(g) hydrogen chloride).",
    "<b>Oxyacids:</b> -ate → -ic acid, -ite → -ous acid, never 'hydro' (H_2SO_4 sulfuric, H_2SO_3 sulfurous, HClO_4 perchloric, HClO hypochlorous).",
    "<b>Hydrates:</b> CuSO_4·5H_2O copper(II) sulfate pentahydrate.",
    "<b>Key polyatomic ions:</b> NH_4^{+}, OH^{−}, NO_3^{−}, NO_2^{−}, C_2H_3O_2^{−}, CN^{−}, MnO_4^{−}, SO_4^{2−}, SO_3^{2−}, HSO_4^{−}, CO_3^{2−}, HCO_3^{−}, PO_4^{3−}, HPO_4^{2−}, H_2PO_4^{−}, ClO_4^{−}, ClO_3^{−}, ClO_2^{−}, ClO^{−}, CrO_4^{2−}, Cr_2O_7^{2−}, O_2^{2−}."
  ],
  formulas: ["Halogen oxyanions: per…ate (4 O), …ate (3 O), …ite (2 O), hypo…ite (1 O); charge stays −1", "Prefixes: mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10", "Hydrate molar mass = salt + n × 18.015 (the dot means ADD)"],
  traps: [
    "Classify first: acid (H… in aq) → ionic (metal or NH_4^{+}) → molecular (only nonmetals).",
    "Never use Roman numerals for Na, K, Ca, Mg, Ba, Al, Zn, Ag.",
    "Never use Greek prefixes for ionic compounds.",
    "H_3PO_3 comes from phosphite → phosphorous acid (not hydrophosphoric)."
  ],
  examples: [
    { q: "Name: Sn(SO_3)_2, N_2O_5, H_3PO_3(aq), HI(g) vs HI(aq), Fe(HCO_3)_3.", a: "tin(IV) sulfite; dinitrogen pentoxide; phosphorous acid; hydrogen iodide vs hydroiodic acid; iron(III) hydrogen carbonate." },
    { q: "Formulas: ammonium dichromate, lead(II) nitride, perbromic acid, cobalt(II) chloride hexahydrate.", a: "(NH_4)_2Cr_2O_7; Pb_3N_2; HBrO_4(aq); CoCl_2·6H_2O." },
    { q: "Mixed: Mn(ClO_4)_2, Na_2Cr_2O_7, H_2S(aq), dinitrogen tetroxide, iron(III) oxide heptahydrate.", a: "manganese(II) perchlorate; sodium dichromate; hydrosulfuric acid; N_2O_4; Fe_2O_3·7H_2O." },
    { q: "Molar mass of MgSO_4·7H_2O?", a: "120.37 + 7(18.015) = 246.48 g/mol." }
  ],
  focus: [
    "Make flashcards for all polyatomic ions (formula + charge) and the prefix list; learn the decision tree.",
    "Redo the four drills with answers covered; say the compound type before naming.",
    "Write 30 random name ↔ formula conversions mixing all five types.",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "Name Cr_2(CO_3)_3.", o: ["Chromium(III) carbonate", "Chromium(II) carbonate", "Dichromium tricarbonate", "Chromium carbonite"], e: "3 CO_3^{2−} = −6, so 2 Cr = +6 → Cr^{3+}." },
    { q: "Name Sn(SO_3)_2.", o: ["Tin(IV) sulfite", "Tin(II) sulfite", "Tin(IV) sulfate", "Tin disulfite"], e: "Two sulfites (SO_3^{2−}) = −4, so Sn is +4." },
    { q: "Name N_2O_5.", o: ["Dinitrogen pentoxide", "Dinitrogen tetroxide", "Dinitrogen pentaoxide", "Nitrogen pentoxide"], e: "Binary molecular: prefixes; drop the 'a' of penta- before oxide." },
    { q: "Name H_3PO_3(aq).", o: ["Phosphorous acid", "Phosphoric acid", "Hydrophosphoric acid", "Hypophosphorous acid"], e: "From phosphite (PO_3^{3−}): -ite → -ous acid, no hydro-." },
    { q: "HI as a pure gas, HI(g), is named:", o: ["Hydrogen iodide", "Hydroiodic acid", "Iodic acid", "Hydrogen iodate"], e: "Without (aq) it is named as a molecular compound; HI(aq) is hydroiodic acid." },
    { q: "Formula of ammonium dichromate?", o: ["(NH_4)_2Cr_2O_7", "NH_4Cr_2O_7", "(NH_4)_2CrO_4", "NH_4(Cr_2O_7)_2"], e: "NH_4^{+} and Cr_2O_7^{2−} → two ammoniums." },
    { q: "Formula of lead(II) nitride?", o: ["Pb_3N_2", "PbN", "Pb_2N_3", "PbN_2"], e: "3(+2) + 2(−3) = 0." },
    { q: "Formula of perbromic acid?", o: ["HBrO_4", "HBrO_3", "HBr", "HBrO"], e: "Perbromate is BrO_4^{−} → per…ic acid HBrO_4." },
    { q: "Which name is correct?", o: ["ZnCl_2: zinc chloride", "FeCl_3: iron chloride", "NaCl: sodium(I) chloride", "CuSO_4: copper sulfate"], e: "Zn is invariant (no numeral). Fe and Cu need numerals; Na never takes one." },
    { q: "Molar mass of MgSO_4·7H_2O (MgSO_4 = 120.37 g/mol)?", o: ["246.48 g/mol", "138.39 g/mol", "968.7 g/mol", "842.6 g/mol"], e: "The dot means add: 120.37 + 7 × 18.015 = 246.48." }
  ]
},
{
  id: "ch6", n: "6", title: "Chemical Composition", tag: "Mole · molar mass · percent composition · formulas",
  concepts: [
    "<b>Mole</b> = 6.022 × 10^{23} entities (Avogadro's number). Molar mass (g/mol) = atomic mass (amu) numerically; add up all atoms (include waters in hydrates).",
    "<b>Conversion map:</b> grams ÷ M → moles × N_{A} → particles; moles × subscript → moles of an element.",
    "<b>Subscripts are mole ratios:</b> 1 mol Al_2(CO_3)_3 contains 2 mol Al, 3 mol C, 9 mol O. Never apply subscripts to grams.",
    "<b>Mass percent</b> of X = (subscript × M_{X} / M_{compound}) × 100%.",
    "<b>Empirical formula steps:</b> (1) grams of each element (assume 100 g if given %), (2) ÷ atomic mass → moles, (3) ÷ smallest, (4) clear fractions: .50 ×2, .33/.67 ×3, .25/.75 ×4, .20/.40/.60/.80 ×5.",
    "<b>Molecular formula:</b> n = molar mass / empirical mass; multiply subscripts by n.",
    "<b>Combustion analysis:</b> all C → CO_2, all H → H_2O; find O by difference."
  ],
  formulas: ["mol = g / M · g = mol × M", "particles = mol × 6.022 × 10^{23}", "%X = (n_{X} × M_{X} / M) × 100%", "n = M_{molecular} / M_{empirical}"],
  traps: [
    "If percentages don't include oxygen, %O = 100% − the rest.",
    "Round a ratio only if it is within ±0.05 of a whole number.",
    "Hydrate: mass of water lost = hydrated − anhydrous."
  ],
  examples: [
    { q: "O atoms in 14.8 g Al_2(SO_4)_3 (342.15 g/mol)?", a: "14.8/342.15 × 12 × 6.022 × 10^{23} = 3.13 × 10^{23} O atoms." },
    { q: "4.250 g BaCl_2·xH_2O → 3.623 g BaCl_2 (208.23). Find x.", a: "H_2O = 0.627 g = 0.03480 mol; BaCl_2 = 0.017399 mol; x = 2.00 → BaCl_2·2H_2O." },
    { q: "0.8233 g of a C/H/O compound gives 2.445 g CO_2 and 0.6003 g H_2O; M = 148.16. Molecular formula?", a: "C 0.05556 mol (0.6673 g), H 0.06664 mol (0.06718 g), O 0.0888 g = 0.00555 mol → C_{10}H_{12}O (148.20) → n = 1." },
    { q: "40.00% C, 6.71% H, 53.29% O; M = 180.16. Formulas?", a: "3.330 : 6.657 : 3.331 → CH_2O (30.026); n = 6 → C_6H_{12}O_6." }
  ],
  focus: [
    "Draw the mass ↔ mole ↔ particle map from memory; practice 10 quick molar masses.",
    "Redo the four worked examples; label every conversion factor with units.",
    "Do 3 empirical-formula problems with awkward ratios (×2, ×3, ×4) and 2 hydrate problems.",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "How many O atoms are in 14.8 g of Al_2(SO_4)_3 (342.15 g/mol)?", o: ["3.13 × 10^{23}", "2.60 × 10^{22}", "1.04 × 10^{23}", "6.02 × 10^{23}"], e: "0.04326 mol × 12 O × 6.022 × 10^{23} = 3.13 × 10^{23}." },
    { q: "How many moles of O atoms are in 1 mol of Al_2(CO_3)_3?", o: ["9", "3", "6", "12"], e: "3 carbonates × 3 O = 9 mol O." },
    { q: "4.250 g of BaCl_2·xH_2O leaves 3.623 g of anhydrous BaCl_2 (208.23 g/mol) after heating. x = ?", o: ["2", "1", "4", "6"], e: "0.627 g H_2O = 0.0348 mol; BaCl_2 = 0.0174 mol; ratio 2.00." },
    { q: "A compound is 40.00% C, 6.71% H, 53.29% O with molar mass 180.16 g/mol. Molecular formula?", o: ["C_6H_{12}O_6", "CH_2O", "C_3H_6O_3", "C_6H_6O_6"], e: "Empirical CH_2O (30.026); 180.16/30.026 = 6." },
    { q: "Combustion of a C/H/O compound gives mole ratio C : H : O = 10.0 : 12.0 : 1.0 and M = 148.16 g/mol. Molecular formula?", o: ["C_{10}H_{12}O", "C_5H_6O", "C_{10}H_{12}O_2", "C_{20}H_{24}O_2"], e: "Empirical mass 148.20 ≈ M, so n = 1." },
    { q: "Mass percent of N in NH_4NO_3 (80.04 g/mol)?", o: ["35.00%", "17.50%", "46.67%", "60.0%"], e: "2 × 14.007 / 80.04 × 100 = 35.00% (two N atoms!)." },
    { q: "Mole ratios come out C 1.00 : H 2.67. What should you multiply by?", o: ["3", "2", "4", "5"], e: ".67 → multiply by 3 → C_3H_8." },
    { q: "Molar mass of Ca(NO_3)_2?", o: ["164.09 g/mol", "102.08 g/mol", "116.09 g/mol", "180.10 g/mol"], e: "40.078 + 2(14.007 + 3 × 15.999) = 164.09." },
    { q: "How many molecules are in 9.00 g of H_2O (18.015 g/mol)?", o: ["3.01 × 10^{23}", "6.02 × 10^{23}", "5.42 × 10^{24}", "1.08 × 10^{25}"], e: "0.4996 mol × 6.022 × 10^{23} = 3.01 × 10^{23}." },
    { q: "Empirical formula CH_2O (30.03 g/mol), molar mass 90.08 g/mol. Molecular formula?", o: ["C_3H_6O_3", "C_2H_4O_2", "C_6H_{12}O_6", "CH_2O"], e: "90.08/30.03 = 3." }
  ]
},
{
  id: "ch7", n: "7", title: "Chemical Reactions", tag: "Balancing · solubility · net ionic · redox",
  concepts: [
    "<b>Evidence of a reaction:</b> color change, precipitate, gas bubbles, light, heat released or absorbed.",
    "<b>Balancing:</b> same atoms and charge on both sides; keep intact polyatomic ions as units; balance free elements last; smallest whole numbers.",
    "<b>Strong electrolytes:</b> soluble ionic compounds; 6 strong acids (HCl, HBr, HI, HNO_3, H_2SO_4, HClO_4); strong bases (LiOH, NaOH, KOH, RbOH, CsOH, Ca(OH)_2, Sr(OH)_2, Ba(OH)_2).",
    "<b>Weak electrolytes:</b> weak acids (HC_2H_3O_2, HF, H_2CO_3), NH_3. <b>Nonelectrolytes:</b> sucrose, ethanol, acetone.",
    "<b>Always soluble:</b> Li^{+}, Na^{+}, K^{+}, NH_4^{+}, NO_3^{−}, C_2H_3O_2^{−}. <b>Cl^{−}, Br^{−}, I^{−}</b> soluble except with Ag^{+}, Hg_2^{2+}, Pb^{2+}. <b>SO_4^{2−}</b> soluble except Sr^{2+}, Ba^{2+}, Pb^{2+}, Ag^{+}, Ca^{2+}.",
    "<b>Mostly insoluble:</b> OH^{−}, S^{2−} (except Li^{+}, Na^{+}, K^{+}, NH_4^{+}; Ca, Sr, Ba slightly), CO_3^{2−}, PO_4^{3−} (except Li^{+}, Na^{+}, K^{+}, NH_4^{+}).",
    "<b>Net ionic method:</b> swap partners → phases from solubility rules (all aq = no reaction) → split only aq strong electrolytes → cancel spectators.",
    "<b>Types:</b> synthesis, decomposition, single displacement, double displacement. Gas evolution: H_2CO_3 → H_2O + CO_2; H_2SO_3 → H_2O + SO_2; NH_4OH → H_2O + NH_3; H_2S.",
    "<b>Redox — OIL RIG:</b> oxidation = loss of e^{−} (ox. number ↑, the reducing agent); reduction = gain (ox. number ↓, the oxidizing agent).",
    "<b>Oxidation-number rules:</b> element = 0; monatomic ion = charge; sum = 0 or ion charge; 1A +1, 2A +2; F −1; H +1 (−1 in metal hydrides); O −2 (−1 in peroxides)."
  ],
  formulas: ["Molecular → complete ionic → net ionic", "Oxidized species = reducing agent · reduced species = oxidizing agent"],
  traps: [
    "Weak acids stay molecular: HC_2H_3O_2(aq) + OH^{−} → C_2H_3O_2^{−} + H_2O.",
    "Never split solids, liquids, gases or weak electrolytes.",
    "Write diatomic elements as Cl_2(g), O_2(g), etc."
  ],
  examples: [
    { q: "Fe(NO_3)_3(aq) + Na_2CO_3(aq): molecular, complete ionic, net ionic.", a: "2 Fe(NO_3)_3 + 3 Na_2CO_3 → Fe_2(CO_3)_3(s) + 6 NaNO_3. Net: 2 Fe^{3+} + 3 CO_3^{2−} → Fe_2(CO_3)_3(s). Spectators Na^{+}, NO_3^{−}." },
    { q: "2 MnO_4^{−} + 5 H_2O_2 + 6 H^{+} → 2 Mn^{2+} + 5 O_2 + 8 H_2O: oxidation states and agents.", a: "Mn +7 → +2 (reduced; MnO_4^{−} is the oxidizing agent). O −1 → 0 (H_2O_2 oxidized; reducing agent)." },
    { q: "NaHCO_3(aq) + HCl(aq).", a: "NaHCO_3 + HCl → NaCl + H_2O + CO_2(g). Net: HCO_3^{−} + H^{+} → H_2O + CO_2." }
  ],
  focus: [
    "Memorize the solubility table, the 6 strong acids and the strong bases; learn OIL RIG and the oxidation-number rules.",
    "Redo the three worked examples; then write net ionic equations for 5 new pairs.",
    "Assign oxidation numbers in 10 species (include peroxides, hydrides, polyatomic ions).",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "Net ionic equation for Fe(NO_3)_3(aq) + Na_2CO_3(aq)?", o: ["2 Fe^{3+}(aq) + 3 CO_3^{2−}(aq) → Fe_2(CO_3)_3(s)", "Na^{+}(aq) + NO_3^{−}(aq) → NaNO_3(s)", "Fe^{3+}(aq) + CO_3^{2−}(aq) → FeCO_3(s)", "No reaction"], e: "Iron(III) carbonate is insoluble; Na^{+} and NO_3^{−} are spectators." },
    { dep: 1, q: "n that reaction, the spectator ions are:", o: ["Na^{+} and NO_3^{−}", "Fe^{3+} and CO_3^{2−}", "Na^{+} and CO_3^{2−}", "Fe^{3+} and NO_3^{−}"], e: "They appear unchanged on both sides." },
    { q: "Net ionic equation for acetic acid + sodium hydroxide?", o: ["HC_2H_3O_2(aq) + OH^{−}(aq) → C_2H_3O_2^{−}(aq) + H_2O(l)", "H^{+}(aq) + OH^{−}(aq) → H_2O(l)", "Na^{+}(aq) + C_2H_3O_2^{−}(aq) → NaC_2H_3O_2(s)", "No reaction"], e: "Acetic acid is weak, so it stays un-split." },
    { q: "Which compound is insoluble in water?", o: ["AgCl", "KNO_3", "Na_2SO_4", "NH_4Cl"], e: "Chlorides are soluble except with Ag^{+}, Hg_2^{2+}, Pb^{2+}." },
    { q: "Which is a strong electrolyte?", o: ["HNO_3", "HF", "NH_3", "C_2H_5OH"], e: "HNO_3 is one of the 6 strong acids. HF and NH_3 are weak; ethanol is a nonelectrolyte." },
    { q: "Oxidation state of Mn in MnO_4^{−}?", o: ["+7", "+6", "+8", "−1"], e: "Mn + 4(−2) = −1 → Mn = +7." },
    { q: "In 2 MnO_4^{−} + 5 H_2O_2 + 6 H^{+} → 2 Mn^{2+} + 5 O_2 + 8 H_2O, the reducing agent is:", o: ["H_2O_2", "MnO_4^{−}", "H^{+}", "Mn^{2+}"], e: "O in H_2O_2 goes −1 → 0 (oxidized), so H_2O_2 is the reducing agent." },
    { q: "Net ionic equation for NaHCO_3(aq) + HCl(aq)?", o: ["HCO_3^{−}(aq) + H^{+}(aq) → H_2O(l) + CO_2(g)", "Na^{+}(aq) + Cl^{−}(aq) → NaCl(s)", "HCO_3^{−}(aq) + H^{+}(aq) → H_2CO_3(s)", "No reaction"], e: "H_2CO_3 decomposes to water and CO_2 gas; Na^{+} and Cl^{−} are spectators." },
    { q: "What happens when KNO_3(aq) and NaCl(aq) are mixed?", o: ["No reaction", "KCl precipitates", "NaNO_3 precipitates", "A gas forms"], e: "All possible products are soluble." },
    { q: "Balance: ☐ Al(s) + ☐ Cl_2(g) → ☐ AlCl_3(s). Sum of the smallest whole-number coefficients?", o: ["7", "3", "5", "9"], e: "2 Al + 3 Cl_2 → 2 AlCl_3: 2 + 3 + 2 = 7." }
  ]
},
{
  id: "ch8", n: "8", title: "Quantities in Chemical Reactions", tag: "Stoichiometry · limiting reactant · yield · ΔH",
  concepts: [
    "Coefficients are <b>mole</b> ratios, never gram ratios. Bridge: g A → mol A → mol B → g B.",
    "<b>Limiting reactant:</b> compute product from each reactant separately; the one giving LESS product is limiting, and that amount is the theoretical yield.",
    "<b>Excess left over:</b> start from the limiting reactant, find how much excess was consumed, subtract from the starting amount.",
    "<b>Percent yield</b> = actual/theoretical × 100%. Working backward: theoretical = actual / (% yield / 100).",
    "<b>Thermochemical stoichiometry:</b> ΔH_{rxn} scales with moles as written; use it as a conversion factor (e.g. −2044 kJ per 1 mol C_3H_8 or per 5 mol O_2)."
  ],
  formulas: ["g → mol (÷M) → mol (× coefficient ratio) → g (×M)", "% yield = actual / theoretical × 100%", "q = mol × (ΔH / mol in equation)"],
  traps: [
    "The limiting reactant is not necessarily the one with fewer grams or fewer moles — compare product amounts.",
    "Always start the excess calculation from the limiting reactant.",
    "Heat released should be based on the limiting reactant."
  ],
  examples: [
    { q: "28.0 g N_2 + 8.00 g H_2 → NH_3 (N_2 + 3 H_2 → 2 NH_3); 27.5 g NH_3 isolated. LR, theoretical yield, H_2 left, % yield?", a: "N_2 → 34.04 g NH_3; H_2 → 45.05 g. LR = N_2; theoretical 34.0 g. H_2 used 6.04 g → 1.96 g left. Yield 80.8%." },
    { q: "2 Al + 3 Cl_2 → 2 AlCl_3 at 84.0% yield. Grams Cl_2 to isolate 65.0 g AlCl_3?", a: "Theoretical = 65.0/0.840 = 77.38 g → × (1/133.34) × (3/2) × 70.90 = 61.7 g Cl_2." },
    { q: "2 C_4H_{10} + 13 O_2 → … ΔH = −5314 kJ. Heat from 14.5 g butane?", a: "14.5/58.12 × (−5314/2) = −663 kJ (663 kJ released)." },
    { q: "2 C_2H_6 + 7 O_2 → 4 CO_2 + 6 H_2O, ΔH = −2857 kJ; 15.0 g C_2H_6 + 45.0 g O_2.", a: "C_2H_6 → 43.91 g CO_2; O_2 → 35.36 g. LR O_2; 35.4 g CO_2. C_2H_6 used 12.08 g → 2.9 g left. Heat 574 kJ released." }
  ],
  focus: [
    "Write the stoichiometry bridge and the LR method on a card; review % yield both directions.",
    "Redo the four worked problems without looking.",
    "Invent two LR problems and one backward % yield problem; check by computing reactant left over.",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "28.0 g N_2 reacts with 8.00 g H_2: N_2 + 3 H_2 → 2 NH_3. The limiting reactant is:", o: ["N_2", "H_2", "NH_3", "Neither"], e: "N_2 gives 34.04 g NH_3; H_2 would give 45.05 g. Smaller product → N_2." },
    { dep: 1, q: "heoretical yield of NH_3 in that reaction?", o: ["34.0 g", "45.1 g", "36.0 g", "27.5 g"], e: "28.0/28.02 × 2 × 17.03 = 34.0 g." },
    { dep: 1, q: "f 27.5 g NH_3 is actually isolated, the percent yield is:", o: ["80.8%", "61.0%", "76.4%", "124%"], e: "27.5/34.04 × 100 = 80.8%." },
    { dep: 1, q: "ow many grams of H_2 remain unreacted?", o: ["1.96 g", "6.04 g", "0.00 g", "2.98 g"], e: "H_2 used = 28.0/28.02 × 3 × 2.016 = 6.04 g; 8.00 − 6.04 = 1.96 g." },
    { q: "2 Al + 3 Cl_2 → 2 AlCl_3 runs at 84.0% yield. Grams of Cl_2 needed to isolate 65.0 g AlCl_3 (133.34 g/mol)?", o: ["61.7 g", "51.8 g", "34.6 g", "41.1 g"], e: "Theoretical 77.38 g → 0.5803 mol AlCl_3 × 3/2 × 70.90 = 61.7 g." },
    { q: "2 C_4H_{10} + 13 O_2 → 8 CO_2 + 10 H_2O, ΔH = −5314 kJ. Heat released by 14.5 g butane (58.12 g/mol)?", o: ["663 kJ", "1326 kJ", "5314 kJ", "332 kJ"], e: "0.2495 mol × 5314/2 = 663 kJ." },
    { q: "15.0 g C_2H_6 is mixed with 45.0 g O_2: 2 C_2H_6 + 7 O_2 → 4 CO_2 + 6 H_2O. Limiting reactant?", o: ["O_2", "C_2H_6", "CO_2", "Both run out together"], e: "O_2 gives 35.36 g CO_2 vs 43.91 g from C_2H_6." },
    { dep: 1, q: "heoretical mass of CO_2 from that mixture?", o: ["35.4 g", "43.9 g", "60.0 g", "22.0 g"], e: "45.0/32.00 × 4/7 × 44.01 = 35.4 g." },
    { q: "Balanced-equation coefficients directly represent ratios of:", o: ["Moles", "Grams", "Densities", "Volumes of solids"], e: "Always convert grams to moles before using coefficients." },
    { dep: 1, q: "ith ΔH = −2857 kJ (as written above), how much heat is released when the 45.0 g O_2 is consumed?", o: ["574 kJ", "2857 kJ", "4018 kJ", "1425 kJ"], e: "1.406 mol O_2 × 2857/7 = 574 kJ." }
  ]
},
{
  id: "ch9", n: "9", title: "Electrons in Atoms & the Periodic Table", tag: "Light · Bohr · configurations · trends",
  concepts: [
    "<b>Light:</b> c = λν, c = 3.00 × 10^{8} m/s. Photon energy E = hν = hc/λ, h = 6.626 × 10^{-34} J·s. Energy ∝ frequency, ∝ 1/wavelength.",
    "<b>Spectrum, high → low energy:</b> gamma > X-ray > UV > visible (violet 400 nm … red 750 nm) > IR > microwave > radio.",
    "<b>Bohr:</b> quantized levels n = 1, 2, 3 …; absorbing a photon raises n, emitting lowers it → line spectra.",
    "<b>Orbitals:</b> s (1 orbital, 2 e^{−}), p (3, 6 e^{−}, from n = 2), d (5, 10 e^{−}, from n = 3), f (7, 14 e^{−}, from n = 4).",
    "<b>Aufbau order:</b> 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p. <b>Pauli:</b> ≤ 2 e^{−} per orbital, opposite spins. <b>Hund:</b> fill degenerate orbitals singly first.",
    "<b>Exceptions:</b> Cr = [Ar] 4s^{1} 3d^{5}, Cu = [Ar] 4s^{1} 3d^{10} (also Mo, Ag, Au).",
    "<b>Transition-metal cations</b> lose 4s before 3d: Co^{2+} = [Ar] 3d^{7}, Fe^{3+} = [Ar] 3d^{5}.",
    "<b>Paramagnetic</b> = ≥ 1 unpaired electron; <b>diamagnetic</b> = all paired.",
    "<b>Valence electrons</b> = outermost shell = group A number for main-group elements.",
    "<b>Trends:</b> atomic radius ↑ down a group, ↓ across a period. Ionization energy does the opposite. Metallic character ↑ down, ↓ across. Cations smaller than their atoms, anions larger. Isoelectronic series: more protons → smaller."
  ],
  formulas: ["c = λν", "E = hν = hc / λ", "E per mole = E_{photon} × 6.022 × 10^{23}", "1 nm = 10^{-9} m"],
  traps: [
    "Convert nm to m before using c = λν.",
    "Remove electrons from the highest n (4s) first when forming transition-metal cations.",
    "Valence electrons of As are 4s^{2}4p^{3} = 5 (the filled 3d^{10} is core)."
  ],
  examples: [
    { q: "532 nm laser: ν, E per photon, E per mole.", a: "ν = 3.00 × 10^{8} / 5.32 × 10^{-7} = 5.64 × 10^{14} s^{-1}. E = 3.74 × 10^{-19} J. Per mole 225 kJ/mol." },
    { q: "As (Z = 33) and Fe^{3+}: configuration, valence and unpaired electrons.", a: "As = [Ar] 4s^{2} 3d^{10} 4p^{3}: 5 valence, 3 unpaired. Fe = [Ar] 4s^{2} 3d^{6} → Fe^{3+} = [Ar] 3d^{5}: 5 unpaired (paramagnetic)." },
    { q: "Rank K, Ca, S, F by atomic radius; rank P^{3−}, S^{2−}, Cl^{−}, K^{+}, Ca^{2+} by ionic radius.", a: "F < S < Ca < K. Isoelectronic (18 e^{−}): Ca^{2+} < K^{+} < Cl^{−} < S^{2−} < P^{3−}." }
  ],
  focus: [
    "Memorize the spectrum order, the Aufbau order and the four trends with their reasons (shells vs. Z_{eff}).",
    "Redo the three worked examples; write configurations for Z = 1–36 plus Cr and Cu exceptions.",
    "Do 5 photon calculations and 5 ranking questions (radius, IE, isoelectronic).",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "Frequency of 532 nm light?", o: ["5.64 × 10^{14} Hz", "1.77 × 10^{-15} Hz", "5.64 × 10^{5} Hz", "1.60 × 10^{17} Hz"], e: "ν = (3.00 × 10^{8}) / (5.32 × 10^{-7} m)." },
    { q: "Energy of one 532 nm photon?", o: ["3.74 × 10^{-19} J", "3.74 × 10^{-28} J", "1.06 × 10^{-30} J", "2.25 × 10^{5} J"], e: "E = hc/λ = (6.626 × 10^{-34})(3.00 × 10^{8}) / 5.32 × 10^{-7}." },
    { q: "Energy of 1.00 mol of 532 nm photons?", o: ["225 kJ/mol", "3.74 × 10^{-19} kJ/mol", "22.5 kJ/mol", "2250 kJ/mol"], e: "3.74 × 10^{-19} J × 6.022 × 10^{23} = 2.25 × 10^{5} J = 225 kJ." },
    { q: "Which radiation has the highest energy per photon?", o: ["X-rays", "Ultraviolet", "Visible", "Infrared"], e: "Shorter wavelength → higher energy; X-rays are shortest of these." },
    { q: "Ground-state configuration of Cr (Z = 24)?", o: ["[Ar] 4s^{1} 3d^{5}", "[Ar] 4s^{2} 3d^{4}", "[Ar] 3d^{6}", "[Ar] 4s^{2} 4p^{4}"], e: "Half-filled d^{5} is extra stable." },
    { q: "Configuration of Co^{2+} (Co = [Ar] 4s^{2} 3d^{7})?", o: ["[Ar] 3d^{7}", "[Ar] 4s^{2} 3d^{5}", "[Ar] 4s^{1} 3d^{6}", "[Ar] 3d^{9}"], e: "Remove the two 4s electrons first." },
    { q: "How many unpaired electrons does Fe^{3+} have?", o: ["5", "4", "3", "0"], e: "Fe^{3+} = [Ar] 3d^{5}: one electron in each of five d orbitals." },
    { q: "How many unpaired electrons does As (Z = 33) have?", o: ["3", "5", "1", "0"], e: "4p^{3}: three p orbitals, one electron each (Hund's rule)." },
    { q: "Order of increasing atomic radius:", o: ["F < S < Ca < K", "K < Ca < S < F", "S < F < K < Ca", "F < Ca < S < K"], e: "Radius grows down a group and shrinks across a period." },
    { q: "Order of increasing ionic radius for the isoelectronic set:", o: ["Ca^{2+} < K^{+} < Cl^{−} < S^{2−} < P^{3−}", "P^{3−} < S^{2−} < Cl^{−} < K^{+} < Ca^{2+}", "K^{+} < Ca^{2+} < Cl^{−} < P^{3−} < S^{2−}", "All are the same size"], e: "Same 18 electrons; more protons pull them closer." }
  ]
},
{
  id: "ch10", n: "10", title: "Chemical Bonding", tag: "Lewis structures · VSEPR · polarity",
  concepts: [
    "Bonds form to lower energy: <b>octet</b> (8) or <b>duet</b> (H, He). Ionic = electron transfer (metal + nonmetal); covalent = sharing (nonmetals).",
    "<b>Lewis algorithm:</b> (1) total valence e^{−} (+1 per − charge, −1 per + charge); (2) least electronegative atom central, H terminal; (3) single bonds; (4) lone pairs on terminal atoms; (5) leftovers on the center; (6) make double/triple bonds if the center lacks an octet.",
    "<b>Octet exceptions:</b> incomplete (Be 4, B/Al 6: BeCl_2, BF_3); odd-electron (NO, NO_2); expanded (period 3+: PCl_5, SF_6, XeF_4).",
    "<b>Resonance:</b> same atoms, different multiple-bond placement; real molecule is a hybrid (NO_3^{−} bond order 4/3).",
    "<b>VSEPR:</b> single, double, triple bond and lone pair each count as ONE electron group. LP–LP > LP–BP > BP–BP.",
    "<b>Shapes:</b> 2 groups linear 180° (CO_2) · 3 trigonal planar 120° (BF_3) · 3 with 1 LP bent ~117° (SO_2) · 4 tetrahedral 109.5° (CH_4) · 4 with 1 LP trigonal pyramidal ~107° (NH_3) · 4 with 2 LP bent ~104.5° (H_2O).",
    "<b>Electronegativity:</b> F (4.0) highest. ΔEN 0–0.4 nonpolar, 0.4–2.0 polar covalent, > 2.0 ionic.",
    "<b>Polar molecule</b> = polar bonds AND an asymmetric shape. CO_2, BF_3, CF_4 are nonpolar; CHCl_3, NH_3, H_2O, SO_2 are polar."
  ],
  formulas: ["Electron groups = bonded atoms + lone pairs on the center", "Bond order (resonance) = total bonds / number of positions"],
  traps: [
    "Draw the full Lewis structure (with lone pairs) before counting groups.",
    "Electron geometry ≠ molecular shape when there are lone pairs.",
    "Polar bonds can cancel; symmetry decides."
  ],
  examples: [
    { q: "CO_2 vs SO_2.", a: "CO_2 (16 e^{−}): 2 groups, linear, 180°, nonpolar. SO_2 (18 e^{−}): 3 groups incl. 1 LP, bent < 120°, polar." },
    { q: "BH_3 vs NH_3.", a: "BH_3 (6 e^{−}, incomplete octet): trigonal planar 120°, nonpolar. NH_3: 4 groups (1 LP), trigonal pyramidal ~107°, polar." },
    { q: "O_3 and CH_2Cl_2.", a: "O_3: 3 groups (1 LP) → bent < 120°, polar. CH_2Cl_2: tetrahedral ~109.5°, but C–Cl ≠ C–H dipoles → polar." }
  ],
  focus: [
    "Memorize the Lewis algorithm, the VSEPR table and the polarity rule.",
    "Redo the three comparisons; draw Lewis structures for 10 molecules/ions.",
    "For each of those 10, state electron geometry, shape, angle and polarity.",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "Molecular shape of NH_3?", o: ["Trigonal pyramidal", "Trigonal planar", "Tetrahedral", "Bent"], e: "4 electron groups (1 lone pair) → pyramidal, ~107°." },
    { q: "The molecular shape and polarity of SO_2 are:", o: ["Bent and polar", "Linear and nonpolar", "Bent and nonpolar", "Trigonal planar and polar"], e: "3 groups including a lone pair on S → bent, asymmetric → polar." },
    { q: "CO_2 is:", o: ["Linear and nonpolar", "Bent and polar", "Linear and polar", "Trigonal planar and nonpolar"], e: "The two C=O dipoles point opposite ways and cancel." },
    { q: "Which molecule is polar?", o: ["CH_2Cl_2", "CCl_4", "BF_3", "CO_2"], e: "Unequal C–H and C–Cl dipoles don't cancel." },
    { q: "Electron geometry around C in formaldehyde, CH_2O?", o: ["Trigonal planar", "Tetrahedral", "Linear", "Bent"], e: "Two single bonds + one double bond = 3 groups." },
    { q: "Total valence electrons in SO_4^{2−}?", o: ["32", "30", "34", "24"], e: "6 + 4(6) + 2 = 32." },
    { q: "Average N–O bond order in NO_3^{−}?", o: ["4/3", "1", "2", "3/2"], e: "4 bonds spread over 3 positions (resonance)." },
    { q: "Which species has an expanded octet?", o: ["SF_6", "NH_3", "BF_3", "CH_4"], e: "S (period 3) holds 12 electrons in SF_6. BF_3 is an incomplete octet." },
    { q: "A bond with ΔEN = 1.4 is:", o: ["Polar covalent", "Nonpolar covalent", "Ionic", "Metallic"], e: "0.4–2.0 = polar covalent." },
    { q: "Approximate H–O–H bond angle in water?", o: ["104.5°", "109.5°", "120°", "180°"], e: "Two lone pairs compress the tetrahedral angle." }
  ]
},
{
  id: "ch11", n: "11", title: "Gases", tag: "KMT · gas laws · Dalton · gas stoichiometry",
  concepts: [
    "<b>KMT:</b> particles have negligible volume, move randomly in straight lines, have no attractions, collide elastically; average KE ∝ T (K).",
    "At the same T all gases have the same average KE; lighter gases move faster (He faster than N_2).",
    "Real gases deviate at <b>high pressure</b> (particle volume matters) and <b>low temperature</b> (attractions matter).",
    "<b>Pressure:</b> 1 atm = 760 mmHg = 760 torr = 101.325 kPa = 14.7 psi = 29.92 inHg.",
    "Boyle P_1V_1 = P_2V_2 · Charles V_1/T_1 = V_2/T_2 · Gay-Lussac P_1/T_1 = P_2/T_2 · Avogadro V_1/n_1 = V_2/n_2.",
    "<b>Ideal gas law</b> PV = nRT, R = 0.08206 L·atm/(mol·K). STP (273.15 K, 1 atm): 1 mol = 22.4 L.",
    "<b>Dalton:</b> P_{total} = ΣP_{i}; P_{i} = X_{i}P_{total}. Gas over water: P_{gas} = P_{total} − P_{H2O}.",
    "<b>Gas stoichiometry:</b> at the same T and P, mole ratios = volume ratios. Otherwise enter/exit the mole bridge with n = PV/RT."
  ],
  formulas: ["P_1V_1/(n_1T_1) = P_2V_2/(n_2T_2)", "PV = nRT", "d = PM/(RT) · M = mRT/(PV)", "P_{i} = X_{i}P_{total}, X_{i} = n_{i}/n_{total}"],
  traps: [
    "Always use Kelvin in gas laws.",
    "mL → L, mmHg → atm when using R = 0.08206.",
    "Subtract water vapor pressure for gas collected over water."
  ],
  examples: [
    { q: "Balloon: 42.0 L at 22.0 °C, 755 mmHg → −38.0 °C, 190. mmHg. New V?", a: "V_2 = 755 × 42.0 × 235.15 / (190. × 295.15) = 133 L." },
    { q: "2.50 L flask, 4.82 g gas, 35.0 °C, 1.12 atm: density and M.", a: "d = 1.93 g/L. M = 4.82 × 0.08206 × 308.15 / (1.12 × 2.50) = 43.5 g/mol." },
    { q: "10.0 L, 27.0 °C, 0.400 mol O_2 + 1.20 mol N_2: P_{total}, P_{O2}.", a: "P = 1.60 × 0.08206 × 300.15 / 10.0 = 3.94 atm. X_{O2} = 0.250 → 0.985 atm." },
    { q: "156 mL H_2 over water at 25.0 °C, 752.0 mmHg (P_{H2O} = 23.8). Mass of Zn?", a: "P_{H2} = 728.2 mmHg = 0.9582 atm; n = 0.006109 mol → 0.399 g Zn." },
    { q: "12.0 g CaCO_3 + excess HCl → CO_2 at 27.0 °C, 1.25 atm. Volume?", a: "n = 0.1199 mol; V = 0.1199 × 0.08206 × 300.15 / 1.25 = 2.36 L." }
  ],
  focus: [
    "Memorize KMT postulates, pressure equivalences and every gas law; know which variable is held constant.",
    "Redo the five worked examples with the 4-point checklist (K, L, atm, subtract P_{H2O}).",
    "Do 2 combined-gas-law, 2 molar-mass/density and 2 gas-stoichiometry problems of your own.",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "A balloon holds 42.0 L at 22.0 °C and 755 mmHg. At −38.0 °C and 190. mmHg its volume is:", o: ["133 L", "167 L", "10.6 L", "−72.6 L"], e: "Use Kelvin: V_2 = 755 × 42.0 × 235.15 / (190. × 295.15)." },
    { q: "4.82 g of a gas fills 2.50 L at 35.0 °C and 1.12 atm. Molar mass?", o: ["43.5 g/mol", "4.94 g/mol", "1.93 g/mol", "24.6 g/mol"], e: "M = mRT/(PV) with T = 308.15 K." },
    { q: "0.400 mol O_2 and 1.20 mol N_2 are in 10.0 L at 27.0 °C. Total pressure?", o: ["3.94 atm", "0.354 atm", "2.95 atm", "1.31 atm"], e: "P = 1.60 × 0.08206 × 300.15 / 10.0." },
    { dep: 1, q: "artial pressure of O_2 in that tank?", o: ["0.985 atm", "2.95 atm", "0.400 atm", "3.94 atm"], e: "X = 0.400/1.60 = 0.250; 0.250 × 3.94." },
    { q: "156 mL of H_2 is collected over water at 25.0 °C, 752.0 mmHg (P_{H2O} = 23.8 mmHg) from Zn + 2 HCl. Mass of Zn consumed?", o: ["0.399 g", "0.412 g", "0.00611 g", "26.1 g"], e: "Dry P = 728.2 mmHg → n = 0.006109 mol × 65.38 g/mol." },
    { q: "12.0 g CaCO_3 (100.09) reacts with excess HCl. Volume of CO_2 at 27.0 °C and 1.25 atm?", o: ["2.36 L", "2.69 L", "0.215 L", "29.5 L"], e: "n = 0.1199 mol; V = nRT/P." },
    { q: "1.25 atm equals:", o: ["950. mmHg", "608 mmHg", "101 mmHg", "1.25 mmHg"], e: "1.25 × 760 = 950." },
    { q: "He and N_2 at the same temperature have:", o: ["Equal average KE; He moves faster", "Equal speeds; N_2 has more KE", "He has more KE", "N_2 moves faster"], e: "Average KE depends only on T; lighter particles move faster." },
    { q: "Real gases deviate most from ideal behavior at:", o: ["High pressure and low temperature", "Low pressure and high temperature", "STP only", "High temperature only"], e: "Particle volume and attractions become significant." },
    { q: "Volume of 0.500 mol of an ideal gas at STP?", o: ["11.2 L", "22.4 L", "44.8 L", "5.60 L"], e: "0.500 × 22.4 L." }
  ]
},
{
  id: "ch13", n: "13", title: "Solutions", tag: "Solubility · M, m, % · dilution · colligative",
  concepts: [
    "<b>Solution</b> = solute in solvent. 'Like dissolves like': polar/ionic in polar (water), nonpolar in nonpolar (hexane).",
    "<b>Unsaturated</b> < max; <b>saturated</b> = max, in equilibrium with solid; <b>supersaturated</b> > max (crystallizes with a seed).",
    "Solids usually more soluble when hot. <b>Gases</b> are less soluble when hot, more soluble at higher pressure (Henry's law).",
    "<b>Mass percent</b> = solute/solution × 100% (12.5% NaCl = 12.5 g per 100 g solution).",
    "<b>Molarity</b> M = mol solute / L solution. <b>Molality</b> m = mol solute / kg solvent (temperature-independent).",
    "<b>Ion molarity:</b> 0.20 M CaCl_2 → 0.20 M Ca^{2+} and 0.40 M Cl^{−}.",
    "<b>Dilution</b> M_1V_1 = M_2V_2 (V_2 = total final volume). Mixing same solute: M = (M_1V_1 + M_2V_2)/(V_1 + V_2).",
    "<b>Colligative</b> properties depend on particle count. van 't Hoff i: sucrose 1, NaCl 2, CaCl_2 3, AlCl_3 / Na_3PO_4 4.",
    "ΔT_{f} = i·m·K_{f} (water K_{f} = 1.86 °C/m); ΔT_{b} = i·m·K_{b} (water K_{b} = 0.512 °C/m). Vapor pressure lowering.",
    "<b>Osmosis:</b> solvent flows toward higher solute concentration. Hypertonic → cell shrivels (crenation); hypotonic → swells/bursts (hemolysis); isotonic 0.9% NaCl."
  ],
  formulas: ["M = mol / L · mol = M × V", "m = mol / kg solvent", "M_1V_1 = M_2V_2", "ΔT_{f} = i m K_{f} · ΔT_{b} = i m K_{b}"],
  traps: [
    "Molarity divides by liters of SOLUTION; molality by kg of SOLVENT.",
    "In dilution, V_2 is the final volume, not the water added.",
    "Don't forget i for electrolytes."
  ],
  examples: [
    { q: "48.0% HBr (80.91), d = 1.49 g/mL. Molarity?", a: "100 g → 0.5933 mol; V = 100/1.49 = 67.11 mL → 8.84 M." },
    { q: "mL of 0.125 M NaOH to neutralize 25.0 mL of 0.180 M H_2SO_4?", a: "0.00450 mol H_2SO_4 × 2 = 0.00900 mol NaOH → 72.0 mL." },
    { q: "Freezing point of 33.3 g CaCl_2 in 250.0 g water.", a: "0.3000 mol / 0.2500 kg = 1.200 m; ΔT = 3 × 1.200 × 1.86 = 6.70 → −6.70 °C." },
    { q: "100.0 mL 0.250 M NaCl + 150.0 mL 0.400 M NaCl; then boiling point of 18.0 g glucose in 200.0 g water.", a: "0.0850 mol / 0.2500 L = 0.340 M (Cl^{−} 0.340 M). Glucose: 0.4996 m × 0.512 = 0.256 → 100.26 °C." }
  ],
  focus: [
    "Learn the concentration units and colligative formulas; memorize i values and the tonicity words.",
    "Redo the four worked examples.",
    "Practice 3 dilutions (including 'how much water to add'), 2 titrations and 2 freezing/boiling point problems.",
    "Take the quiz; for every miss, write the rule you broke, then retake until 9/10."
  ],
  quiz: [
    { q: "Concentrated HBr is 48.0% HBr by mass (80.91 g/mol), density 1.49 g/mL. Molarity?", o: ["8.84 M", "5.93 M", "0.593 M", "13.2 M"], e: "0.5933 mol per 0.06711 L of solution." },
    { q: "mL of 0.125 M NaOH needed to neutralize 25.0 mL of 0.180 M H_2SO_4?", o: ["72.0 mL", "36.0 mL", "17.4 mL", "144 mL"], e: "H_2SO_4 has 2 H^{+}: 0.00450 × 2 = 0.00900 mol NaOH / 0.125 M." },
    { q: "Freezing point of 33.3 g CaCl_2 (110.98 g/mol, i = 3) in 250.0 g water?", o: ["−6.70 °C", "−2.23 °C", "−4.46 °C", "6.70 °C"], e: "m = 1.200; ΔT = 3 × 1.200 × 1.86 = 6.70." },
    { q: "100.0 mL of 0.250 M NaCl is mixed with 150.0 mL of 0.400 M NaCl. Final [NaCl]?", o: ["0.340 M", "0.325 M", "0.650 M", "0.085 M"], e: "0.0850 mol / 0.2500 L." },
    { q: "Boiling point of 18.0 g glucose (180.16 g/mol) in 200.0 g water?", o: ["100.26 °C", "100.05 °C", "100.51 °C", "99.74 °C"], e: "m = 0.4996; ΔT_{b} = 0.256 °C." },
    { q: "[Cl^{−}] in 0.20 M CaCl_2?", o: ["0.40 M", "0.20 M", "0.60 M", "0.10 M"], e: "2 Cl^{−} per formula unit." },
    { q: "150.0 mL of water is added to 50.0 mL of 6.0 M HCl. Final concentration?", o: ["1.5 M", "2.0 M", "18 M", "3.0 M"], e: "V_2 = 200.0 mL: 6.0 × 50.0 / 200.0." },
    { q: "As the temperature of water rises, the solubility of a gas such as O_2:", o: ["Decreases", "Increases", "Stays the same", "Doubles every 10 °C"], e: "Warm soda goes flat faster." },
    { q: "A red blood cell placed in a hypertonic solution will:", o: ["Shrivel (crenation)", "Swell and burst", "Stay the same", "Absorb solute and grow"], e: "Water flows out toward the higher solute concentration." },
    { q: "Which 0.10 m aqueous solution has the lowest freezing point?", o: ["AlCl_3", "CaCl_2", "NaCl", "Glucose"], e: "AlCl_3 gives i = 4, the most particles." }
  ]
},
{
  id: "ch15", n: "15", title: "Chemical Equilibrium", tag: "Rates · K_{eq} · Le Châtelier · K_{sp}",
  concepts: [
    "<b>Collision theory:</b> reaction needs enough energy (≥ E_{a}) and correct orientation. Rate ↑ with concentration, temperature, catalyst.",
    "<b>Catalyst:</b> lower-E_{a} path; speeds forward and reverse equally; never changes ΔH or K_{eq}.",
    "<b>Dynamic equilibrium:</b> forward rate = reverse rate; concentrations constant (not equal).",
    "<b>K_{eq}</b> = [C]^{c}[D]^{d} / [A]^{a}[B]^{b}. Leave out pure solids and liquids.",
    "K ≫ 1 products favored; K ≪ 1 reactants favored; K ≈ 1 both present.",
    "Reverse a reaction → 1/K. Multiply by n → K^{n}. K depends only on temperature.",
    "<b>Le Châtelier:</b> add reactant/remove product → right; add product → left; solids/liquids → no shift; smaller volume (higher P) → side with fewer gas moles; catalyst or inert gas at constant V → no shift.",
    "<b>Temperature</b> is the only stress that changes K: heating shifts toward the endothermic side (K ↑ if endothermic, ↓ if exothermic).",
    "<b>K_{sp}:</b> product of ion concentrations; for A_2B: K_{sp} = (2s)^{2}(s) = 4s^{3}."
  ],
  formulas: ["K_{eq} = products^{coeff} / reactants^{coeff}", "K_{rev} = 1/K · K_{new} = K^{n}", "MX_2 or M_2X: K_{sp} = 4s^{3} · MX: K_{sp} = s^{2}"],
  traps: [
    "Only temperature changes K; concentration, pressure, catalysts and inert gases don't.",
    "Check states before writing K: CaCO_3(s) ⇌ CaO(s) + CO_2(g) → K = [CO_2].",
    "Square the 2s term in K_{sp} for 2 ions of one kind."
  ],
  examples: [
    { q: "N_2 + 3 H_2 ⇌ 2 NH_3 (ΔH = −92.4 kJ), [N_2] = 0.50, [H_2] = 0.40, [NH_3] = 0.20 M. K? Effect of heating?", a: "K = 0.040 / (0.50 × 0.064) = 1.25 ≈ 1.3. Exothermic → heating shifts left, K decreases." },
    { q: "Molar solubility of Ag_2CrO_4, K_{sp} = 1.1 × 10^{-12}.", a: "4s^{3} = 1.1 × 10^{-12} → s = 6.5 × 10^{-5} M." },
    { q: "2 NO + O_2 ⇌ 2 NO_2, K = 6.4 × 10^{5}. K for NO_2 ⇌ NO + ½ O_2? [NO_2] if [NO] = 0.010, [O_2] = 0.020?", a: "(1/6.4 × 10^{5})^{1/2} = 1.3 × 10^{-3}. [NO_2]^{2} = 6.4 × 10^{5} × 2.0 × 10^{-6} = 1.28 → 1.1 M." },
    { q: "CaF_2, K_{sp} = 3.9 × 10^{-11}: s and [F^{−}].", a: "4s^{3} → s = 2.1 × 10^{-4} M; [F^{−}] = 4.3 × 10^{-4} M." }
  ],
  focus: [
    "Learn the K expression rules and the full Le Châtelier table.",
    "Redo the four worked examples.",
    "Write K for 5 heterogeneous reactions; predict shifts for 10 stresses; do 2 K_{sp} problems.",
    "Take the quiz and log every miss, then take the 30-question mock exam."
  ],
  quiz: [
    { q: "N_2 + 3 H_2 ⇌ 2 NH_3; at equilibrium [N_2] = 0.50 M, [H_2] = 0.40 M, [NH_3] = 0.20 M. K_{eq}?", o: ["1.3", "0.80", "0.031", "6.3"], e: "0.20^{2} / (0.50 × 0.40^{3}) = 1.25." },
    { dep: 1, q: "or that exothermic reaction (ΔH = −92.4 kJ), raising the temperature:", o: ["Shifts left and decreases K", "Shifts right and increases K", "Shifts left; K unchanged", "Has no effect"], e: "Heat is a product; adding heat pushes left and lowers K." },
    { q: "Molar solubility of Ag_2CrO_4 (K_{sp} = 1.1 × 10^{-12})?", o: ["6.5 × 10^{-5} M", "1.0 × 10^{-6} M", "1.0 × 10^{-4} M", "2.8 × 10^{-13} M"], e: "K_{sp} = 4s^{3}." },
    { q: "CaF_2 has K_{sp} = 3.9 × 10^{-11}. Equilibrium [F^{−}]?", o: ["4.3 × 10^{-4} M", "2.1 × 10^{-4} M", "6.2 × 10^{-6} M", "8.8 × 10^{-6} M"], e: "s = 2.1 × 10^{-4} M; [F^{−}] = 2s." },
    { q: "K_{eq} expression for CaCO_3(s) ⇌ CaO(s) + CO_2(g)?", o: ["[CO_2]", "[CaO][CO_2]/[CaCO_3]", "1/[CO_2]", "[CaO]/[CaCO_3]"], e: "Pure solids are omitted." },
    { q: "2 NO + O_2 ⇌ 2 NO_2 has K = 6.4 × 10^{5}. K for NO_2 ⇌ NO + ½ O_2?", o: ["1.3 × 10^{-3}", "1.6 × 10^{-6}", "8.0 × 10^{2}", "3.2 × 10^{5}"], e: "Reverse (1/K), then halve (square root)." },
    { q: "For 2 NO + O_2 ⇌ 2 NO_2 (K = 6.4 × 10^{5}) with [NO] = 0.010 M and [O_2] = 0.020 M, [NO_2] = ?", o: ["1.1 M", "1.28 M", "0.036 M", "11 M"], e: "[NO_2]^{2} = 6.4 × 10^{5} × (0.010)^{2}(0.020) = 1.28." },
    { q: "Adding a catalyst to a system at equilibrium:", o: ["Causes no shift and leaves K unchanged", "Shifts it toward products", "Increases K", "Lowers ΔH"], e: "It only helps reach equilibrium faster." },
    { q: "For N_2(g) + 3 H_2(g) ⇌ 2 NH_3(g), decreasing the container volume:", o: ["Shifts right, toward fewer gas moles", "Shifts left", "Causes no shift", "Changes K"], e: "4 mol gas on the left vs 2 on the right." },
    { q: "Which is true at dynamic equilibrium?", o: ["Forward and reverse rates are equal", "Reactant and product concentrations are equal", "The reaction has stopped", "K equals 1"], e: "Concentrations are constant, not equal." }
  ]
}
];
