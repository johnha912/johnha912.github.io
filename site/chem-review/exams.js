/* Fixed 50-question mock finals. FIRST option is correct; the page shuffles. */
window.EXAMS = [
 {
  "id": "m2",
  "title": "Mock Final 2",
  "note": "Easy to medium, close to the practice final: mostly one-step recognition and single calculations.",
  "items": [
   {
    "sec": "s2",
    "q": "Which of the following is a compound?",
    "o": [
     "Carbon dioxide (CO_2)",
     "Copper (Cu)",
     "Salt water",
     "Air"
    ],
    "e": "CO_2 is two different elements chemically combined in a fixed ratio. Copper is an element; salt water and air are mixtures."
   },
   {
    "sec": "s2",
    "q": "Which of the following is a heterogeneous mixture?",
    "o": [
     "Granite",
     "Sugar fully dissolved in water",
     "Pure gold",
     "Distilled water"
    ],
    "e": "Granite has visibly different mineral grains, so its composition is not uniform. Sugar water is homogeneous; gold and distilled water are pure substances."
   },
   {
    "sec": "s2",
    "q": "Which of the following is a chemical change?",
    "o": [
     "An egg frying",
     "Butter melting",
     "Salt dissolving in water",
     "Paper being cut"
    ],
    "e": "Frying cooks the egg into new substances that cannot be turned back. Melting, dissolving and cutting change only form or state."
   },
   {
    "sec": "s2",
    "q": "Which statement describes a physical property?",
    "o": [
     "Copper is a reddish-brown solid.",
     "Methane burns in air.",
     "Sodium reacts violently with water.",
     "Baking soda reacts with vinegar."
    ],
    "e": "Color and state can be observed without changing the substance's identity. Burning and reacting describe chemical properties."
   },
   {
    "sec": "s1",
    "q": "How many significant figures are in 0.008070?",
    "o": [
     "4",
     "3",
     "6",
     "7"
    ],
    "e": "Leading zeros do not count; 8, the zero between 8 and 7, 7, and the trailing zero after the decimal point count: 8070 → 4 sig figs."
   },
   {
    "sec": "s1",
    "q": "Convert 7.25 km to meters.",
    "o": [
     "7250 m",
     "725 m",
     "0.00725 m",
     "72,500 m"
    ],
    "e": "1 km = 10^{3} m, so 7.25 km × 1000 m/km = 7250 m."
   },
   {
    "sec": "s1",
    "q": "A sample has a mass of 45.6 g and a volume of 12.0 mL. What is its density?",
    "o": [
     "3.80 g/mL",
     "0.263 g/mL",
     "547 g/mL",
     "3.8 g/mL"
    ],
    "e": "d = m/V = 45.6 g ÷ 12.0 mL = 3.80 g/mL (3 sig figs, matching both measurements)."
   },
   {
    "sec": "s1",
    "q": "Write 0.000362 in scientific notation.",
    "o": [
     "3.62×10^{−4}",
     "3.62×10^{4}",
     "36.2×10^{−5}",
     "3.62×10^{−3}"
    ],
    "e": "Move the decimal 4 places right to get 3.62, so the exponent is −4."
   },
   {
    "sec": "s1",
    "q": "Calculate 4.82 × 3.1 and report the answer with the correct number of significant figures.",
    "o": [
     "15",
     "14.9",
     "14.942",
     "14.94"
    ],
    "e": "4.82 × 3.1 = 14.942; in multiplication the answer keeps the fewest sig figs (3.1 has 2), so it rounds to 15."
   },
   {
    "sec": "s3",
    "q": "How many neutrons are in an atom of bromine-81 (Br has atomic number 35)?",
    "o": [
     "46",
     "35",
     "81",
     "116"
    ],
    "e": "Neutrons = mass number − atomic number = 81 − 35 = 46."
   },
   {
    "sec": "s3",
    "q": "How many electrons does a Mg^{2+} ion have (Mg has atomic number 12)?",
    "o": [
     "10",
     "12",
     "14",
     "2"
    ],
    "e": "A neutral Mg atom has 12 electrons; losing 2 for the 2+ charge leaves 10."
   },
   {
    "sec": "s3",
    "q": "Which element has atomic number 16?",
    "o": [
     "Sulfur",
     "Oxygen",
     "Phosphorus",
     "Silicon"
    ],
    "e": "The atomic number is the number of protons; the element with 16 protons is sulfur (S)."
   },
   {
    "sec": "s3",
    "q": "Which of the following elements is a metalloid?",
    "o": [
     "Silicon",
     "Sulfur",
     "Sodium",
     "Strontium"
    ],
    "e": "Silicon sits on the stair-step line between metals and nonmetals, so it is a metalloid. Sulfur is a nonmetal; sodium and strontium are metals."
   },
   {
    "sec": "s3",
    "q": "Isotopes of the same element differ in their number of",
    "o": [
     "neutrons",
     "protons",
     "electrons in the neutral atom",
     "atomic number"
    ],
    "e": "Isotopes have the same number of protons (same atomic number) but different numbers of neutrons, so their mass numbers differ."
   },
   {
    "sec": "s4",
    "q": "What is the name of MgBr_2?",
    "o": [
     "Magnesium bromide",
     "Magnesium dibromide",
     "Magnesium(II) bromide",
     "Magnesium bromine"
    ],
    "e": "Mg forms only Mg^{2+}, so no Roman numeral and no prefixes are used for an ionic compound; the anion ends in -ide."
   },
   {
    "sec": "s4",
    "q": "What is the name of Co(NO_3)_2?",
    "o": [
     "Cobalt(II) nitrate",
     "Cobalt(I) nitrate",
     "Cobalt nitride",
     "Cobalt(II) nitrite"
    ],
    "e": "Two NO_3^{−} (nitrate) ions give 2− total, so cobalt must be Co^{2+}: cobalt(II) nitrate."
   },
   {
    "sec": "s4",
    "q": "What is the formula of ammonium phosphate?",
    "o": [
     "(NH_4)_3PO_4",
     "NH_4PO_4",
     "NH_4(PO_4)_3",
     "(NH_4)_2PO_4"
    ],
    "e": "Ammonium is NH_4^{+} and phosphate is PO_4^{3−}; three ammonium ions balance one phosphate: (NH_4)_3PO_4."
   },
   {
    "sec": "s5",
    "q": "What is the name of the molecular compound PCl_5?",
    "o": [
     "Phosphorus pentachloride",
     "Pentaphosphorus chloride",
     "Monophosphorus pentachloride",
     "Phosphorus tetrachloride"
    ],
    "e": "Molecular compounds use prefixes: one P (no \"mono\" on the first element) and five Cl (penta-), so phosphorus pentachloride."
   },
   {
    "sec": "s5",
    "q": "What is the formula mass of Mg(OH)_2? (Mg = 24.31, O = 16.00, H = 1.01)",
    "o": [
     "58.33 amu",
     "41.32 amu",
     "57.32 amu",
     "82.33 amu"
    ],
    "e": "24.31 + 2(16.00 + 1.01) = 24.31 + 34.02 = 58.33 amu. The subscript 2 applies to both O and H."
   },
   {
    "sec": "s10",
    "q": "How many valence electrons does a nitrogen atom have?",
    "o": [
     "5",
     "7",
     "3",
     "2"
    ],
    "e": "Nitrogen is in group 5A (15), so it has 5 valence electrons (2s^{2}2p^{3})."
   },
   {
    "sec": "s10",
    "q": "What is the total number of valence electrons in the Lewis structure of CH_2O?",
    "o": [
     "12",
     "10",
     "14",
     "8"
    ],
    "e": "C 4 + 2 H × 1 + O 6 = 12 valence electrons."
   },
   {
    "sec": "s10",
    "q": "Which compound contains ionic bonds?",
    "o": [
     "KBr",
     "HCl",
     "CO",
     "NF_3"
    ],
    "e": "KBr is a metal (K) bonded to a nonmetal (Br), so electrons are transferred: ionic. The others are nonmetal + nonmetal, which share electrons."
   },
   {
    "sec": "s10",
    "q": "How many lone pairs are on the oxygen atom in a water (H_2O) molecule?",
    "o": [
     "2",
     "0",
     "1",
     "4"
    ],
    "e": "O has 6 valence electrons; 2 are used in the two O–H bonds, leaving 4 electrons = 2 lone pairs."
   },
   {
    "sec": "s10",
    "q": "Which element is the most electronegative?",
    "o": [
     "Fluorine",
     "Oxygen",
     "Chlorine",
     "Cesium"
    ],
    "e": "Electronegativity increases up and to the right on the periodic table; fluorine is the most electronegative element."
   },
   {
    "sec": "s11",
    "q": "What is the molecular geometry of BCl_3?",
    "o": [
     "Trigonal planar",
     "Trigonal pyramidal",
     "Tetrahedral",
     "Bent"
    ],
    "e": "B has 3 bonding domains and no lone pairs, so the electron and molecular geometry are both trigonal planar."
   },
   {
    "sec": "s11",
    "q": "What is the approximate Cl–C–Cl bond angle in CCl_4?",
    "o": [
     "109.5°",
     "120°",
     "180°",
     "90°"
    ],
    "e": "C has 4 bonding domains and no lone pairs: tetrahedral, 109.5°."
   },
   {
    "sec": "s11",
    "q": "What is the molecular geometry of OF_2?",
    "o": [
     "Bent",
     "Linear",
     "Trigonal planar",
     "Tetrahedral"
    ],
    "e": "O has 2 bonding pairs and 2 lone pairs (4 electron domains): electron geometry tetrahedral, molecular geometry bent."
   },
   {
    "sec": "s11",
    "q": "Which molecule is polar?",
    "o": [
     "NH_3",
     "CO_2",
     "CH_4",
     "BF_3"
    ],
    "e": "NH_3 is trigonal pyramidal, so its N–H bond dipoles do not cancel. CO_2, CH_4 and BF_3 are symmetric, so their dipoles cancel."
   },
   {
    "sec": "s11",
    "q": "What is the electron geometry of PH_3?",
    "o": [
     "Tetrahedral",
     "Trigonal pyramidal",
     "Trigonal planar",
     "Bent"
    ],
    "e": "P has 3 bonding pairs and 1 lone pair = 4 electron domains, so the electron geometry is tetrahedral (the molecular geometry is trigonal pyramidal)."
   },
   {
    "sec": "s7",
    "q": "Classify the reaction: Zn + CuSO_4 → ZnSO_4 + Cu",
    "o": [
     "Single replacement",
     "Double replacement",
     "Decomposition",
     "Combustion"
    ],
    "e": "One element (Zn) replaces another (Cu) in a compound: A + BC → AC + B."
   },
   {
    "sec": "s7",
    "q": "Classify the reaction: CaCO_3 → CaO + CO_2",
    "o": [
     "Decomposition",
     "Synthesis (combination)",
     "Single replacement",
     "Combustion"
    ],
    "e": "One reactant breaks down into two simpler products: AB → A + B."
   },
   {
    "sec": "s7",
    "q": "When CH_4 + O_2 → CO_2 + H_2O is balanced with the smallest whole numbers, what is the coefficient of O_2?",
    "o": [
     "2",
     "1",
     "3",
     "4"
    ],
    "e": "CH_4 + 2 O_2 → CO_2 + 2 H_2O: 1 C, 4 H, and 4 O on each side."
   },
   {
    "sec": "s7",
    "q": "When aqueous solutions of AgNO_3 and NaCl are mixed, which substance forms as a precipitate?",
    "o": [
     "AgCl",
     "NaNO_3",
     "NaCl",
     "AgNO_3"
    ],
    "e": "Double replacement gives AgCl and NaNO_3; chlorides of Ag^{+} are insoluble, while all nitrates are soluble."
   },
   {
    "sec": "s6",
    "q": "How many moles are in 54.0 g of H_2O? (H_2O = 18.02 g/mol)",
    "o": [
     "3.00 mol",
     "0.334 mol",
     "973 mol",
     "2.00 mol"
    ],
    "e": "54.0 g ÷ 18.02 g/mol = 3.00 mol."
   },
   {
    "sec": "s6",
    "q": "What is the mass of 0.500 mol of NaOH? (NaOH = 40.00 g/mol)",
    "o": [
     "20.0 g",
     "80.0 g",
     "0.0125 g",
     "40.0 g"
    ],
    "e": "0.500 mol × 40.00 g/mol = 20.0 g."
   },
   {
    "sec": "s6",
    "q": "How many molecules are in 0.250 mol of CO_2? (N_{A} = 6.022×10^{23})",
    "o": [
     "1.51×10^{23} molecules",
     "2.41×10^{24} molecules",
     "4.15×10^{−25} molecules",
     "6.02×10^{23} molecules"
    ],
    "e": "0.250 mol × 6.022×10^{23} molecules/mol = 1.51×10^{23} molecules."
   },
   {
    "sec": "s8",
    "q": "For N_2 + 3 H_2 → 2 NH_3, how many moles of H_2 are needed to react completely with 2.50 mol of N_2?",
    "o": [
     "7.50 mol",
     "0.833 mol",
     "2.50 mol",
     "5.00 mol"
    ],
    "e": "Mole ratio 3 mol H_2 : 1 mol N_2, so 2.50 × 3 = 7.50 mol H_2."
   },
   {
    "sec": "s8",
    "q": "For 2 H_2 + O_2 → 2 H_2O, what mass of H_2O forms from 8.00 g of O_2? (O_2 = 32.00 g/mol, H_2O = 18.02 g/mol)",
    "o": [
     "9.01 g",
     "4.50 g",
     "18.0 g",
     "8.00 g"
    ],
    "e": "8.00 g ÷ 32.00 = 0.250 mol O_2 → × 2 = 0.500 mol H_2O → × 18.02 = 9.01 g."
   },
   {
    "sec": "s8",
    "q": "A reaction has a theoretical yield of 40.0 g, but only 30.0 g of product is collected. What is the percent yield?",
    "o": [
     "75.0%",
     "133%",
     "30.0%",
     "10.0%"
    ],
    "e": "Percent yield = actual ÷ theoretical × 100 = 30.0 ÷ 40.0 × 100 = 75.0%."
   },
   {
    "sec": "s12",
    "q": "A gas occupies 6.0 L at 1.0 atm. At constant temperature, what is its volume at 3.0 atm?",
    "o": [
     "2.0 L",
     "18 L",
     "0.50 L",
     "6.0 L"
    ],
    "e": "Boyle's law: V_2 = P_1V_1/P_2 = (1.0 × 6.0) ÷ 3.0 = 2.0 L. Higher pressure, smaller volume."
   },
   {
    "sec": "s12",
    "q": "A gas occupies 3.00 L at 27 °C. At constant pressure, what is its volume at 127 °C? (K = °C + 273)",
    "o": [
     "4.00 L",
     "14.1 L",
     "2.25 L",
     "3.00 L"
    ],
    "e": "Charles's law in kelvin: 300 K → 400 K, so V_2 = 3.00 × 400/300 = 4.00 L. Using °C directly gives the wrong 14.1 L."
   },
   {
    "sec": "s12",
    "q": "Convert 0.500 atm to mmHg. (1 atm = 760 mmHg)",
    "o": [
     "380 mmHg",
     "1520 mmHg",
     "760 mmHg",
     "0.000658 mmHg"
    ],
    "e": "0.500 atm × 760 mmHg/atm = 380 mmHg."
   },
   {
    "sec": "s12",
    "q": "What volume does 2.50 mol of an ideal gas occupy at STP? (1 mol = 22.4 L at STP)",
    "o": [
     "56.0 L",
     "8.96 L",
     "0.112 L",
     "22.4 L"
    ],
    "e": "2.50 mol × 22.4 L/mol = 56.0 L."
   },
   {
    "sec": "s12",
    "q": "What volume does 2.00 mol of a gas occupy at 300. K and 2.00 atm? (R = 0.0821 L·atm/(mol·K))",
    "o": [
     "24.6 L",
     "49.3 L",
     "0.0406 L",
     "12.3 L"
    ],
    "e": "V = nRT/P = (2.00 × 0.0821 × 300.) ÷ 2.00 = 24.6 L."
   },
   {
    "sec": "s12",
    "q": "A mixture contains helium at 0.40 atm and argon at 0.85 atm. What is the total pressure?",
    "o": [
     "1.25 atm",
     "0.45 atm",
     "0.34 atm",
     "0.85 atm"
    ],
    "e": "Dalton's law: P_{total} = sum of partial pressures = 0.40 + 0.85 = 1.25 atm."
   },
   {
    "sec": "s13",
    "q": "What is the molarity of a solution made by dissolving 0.150 mol of NaCl in enough water to make 250. mL of solution?",
    "o": [
     "0.600 M",
     "0.000600 M",
     "1.67 M",
     "37.5 M"
    ],
    "e": "Convert 250. mL to 0.250 L; M = 0.150 mol ÷ 0.250 L = 0.600 M."
   },
   {
    "sec": "s13",
    "q": "25.0 mL of 4.00 M NaOH is diluted to a final volume of 200. mL. What is the new concentration?",
    "o": [
     "0.500 M",
     "32.0 M",
     "0.0313 M",
     "4.00 M"
    ],
    "e": "M_1V_1 = M_2V_2: M_2 = (4.00 × 25.0) ÷ 200. = 0.500 M."
   },
   {
    "sec": "s14",
    "q": "What is the pH of a solution with [H_3O^{+}] = 1.0×10^{−5} M?",
    "o": [
     "5.00",
     "9.00",
     "−5.00",
     "1.0"
    ],
    "e": "pH = −log(1.0×10^{−5}) = 5.00; [H_3O^{+}] has 2 sig figs, so the pH has 2 decimal places."
   },
   {
    "sec": "s14",
    "q": "According to the Brønsted–Lowry definition, an acid is a",
    "o": [
     "proton (H^{+}) donor",
     "proton (H^{+}) acceptor",
     "substance that produces OH^{−} in water",
     "electron-pair donor"
    ],
    "e": "Brønsted–Lowry acids donate protons; bases accept them. Producing OH^{−} in water describes an Arrhenius base."
   },
   {
    "sec": "s14",
    "q": "Which of the following is a strong acid?",
    "o": [
     "HNO_3",
     "HF",
     "HC_2H_3O_2",
     "H_2CO_3"
    ],
    "e": "Nitric acid ionizes completely in water. HF, acetic acid and carbonic acid are weak acids."
   }
  ]
 },
 {
  "id": "m3",
  "title": "Mock Final 3",
  "note": "Medium difficulty: two-step calculations, Roman-numeral and polyatomic-ion naming, ion configurations.",
  "items": [
   {
    "sec": "s2",
    "q": "Which of these is a homogeneous mixture?",
    "o": [
     "Vinegar (acetic acid dissolved in water)",
     "Granite",
     "Distilled water",
     "Copper wire"
    ],
    "e": "Vinegar has a uniform composition throughout but is still a mixture. Granite is heterogeneous, distilled water is a compound, and copper is an element."
   },
   {
    "sec": "s2",
    "q": "Which of these is a chemical change?",
    "o": [
     "Baking soda fizzing as it reacts with vinegar",
     "Dry ice subliming into a gas",
     "Sugar dissolving in hot tea",
     "A glass bottle shattering"
    ],
    "e": "Fizzing shows a gas (CO_2) is produced, so new substances form. Subliming, dissolving and breaking change only state, mixing or shape, so they are physical changes."
   },
   {
    "sec": "s2",
    "q": "Which statement describes a physical property?",
    "o": [
     "Bromine boils at 59 °C.",
     "Sodium reacts violently with water.",
     "Methane is flammable.",
     "Silver tarnishes in air."
    ],
    "e": "A boiling point can be observed without changing the substance into a new one. Reacting with water, burning and tarnishing describe chemical properties."
   },
   {
    "sec": "s2",
    "q": "Which of these is a compound?",
    "o": [
     "Carbon monoxide, CO",
     "Cobalt, Co",
     "Ozone, O_3",
     "Bronze"
    ],
    "e": "CO contains two different elements chemically combined. Co is a single element, O_3 contains only oxygen atoms (an element), and bronze is a mixture (an alloy)."
   },
   {
    "sec": "s1",
    "q": "How many significant figures are in 3.0560 × 10^{−4}?",
    "o": [
     "5",
     "4",
     "3",
     "6"
    ],
    "e": "In scientific notation, count only the digits in 3.0560: the zero between 3 and 5 counts, and the trailing zero after the decimal point counts, giving 5."
   },
   {
    "sec": "s1",
    "q": "Calculate (14.82 − 3.6) × 2.115 and report the answer with the correct significant figures.",
    "o": [
     "23.7",
     "23.73",
     "24",
     "23.730"
    ],
    "e": "Subtraction first: 14.82 − 3.6 = 11.22, which rounds to one decimal place (11.2, 3 sig figs). Then 11.22 × 2.115 = 23.73, rounded to 3 sig figs = 23.7."
   },
   {
    "sec": "s1",
    "q": "Convert 4.60 mg to kilograms.",
    "o": [
     "4.60 × 10^{−6} kg",
     "4.60 × 10^{−3} kg",
     "4.60 × 10^{3} kg",
     "4.60 × 10^{−9} kg"
    ],
    "e": "4.60 mg × (1 g / 1000 mg) × (1 kg / 1000 g) = 4.60 × 10^{−6} kg."
   },
   {
    "sec": "s1",
    "q": "A metal sample with a mass of 59.3 g is dropped into a graduated cylinder, and the water level rises from 25.0 mL to 32.6 mL. What is the density of the metal?",
    "o": [
     "7.8 g/mL",
     "7.80 g/mL",
     "1.82 g/mL",
     "2.37 g/mL"
    ],
    "e": "Volume = 32.6 − 25.0 = 7.6 mL (only 2 sig figs). Density = 59.3 g ÷ 7.6 mL = 7.80…, which rounds to 7.8 g/mL."
   },
   {
    "sec": "s1",
    "q": "An oven is set to 425 °F. What is this temperature in kelvins? (°C = (°F − 32) ÷ 1.8; K = °C + 273.15)",
    "o": [
     "491 K",
     "218 K",
     "509 K",
     "698 K"
    ],
    "e": "°C = (425 − 32) ÷ 1.8 = 218.33… °C. K = 218.33 + 273.15 = 491.48…, which rounds to 491 K (3 sig figs)."
   },
   {
    "sec": "s3",
    "q": "How many protons, neutrons and electrons are in ^{55}Mn^{2+}? (Mn: Z = 25)",
    "o": [
     "25 p, 30 n, 23 e",
     "25 p, 30 n, 27 e",
     "25 p, 55 n, 23 e",
     "30 p, 25 n, 23 e"
    ],
    "e": "Protons = Z = 25. Neutrons = 55 − 25 = 30. A 2+ charge means 2 electrons were lost: 25 − 2 = 23 electrons."
   },
   {
    "sec": "s3",
    "q": "A particle has 16 protons and 18 electrons. What is it?",
    "o": [
     "The sulfide ion, S^{2−}",
     "An argon atom, Ar",
     "The sulfur ion S^{2+}",
     "The chloride ion, Cl^{−}"
    ],
    "e": "16 protons identifies sulfur. Two more electrons than protons gives a 2− charge, so it is S^{2−}, the sulfide ion."
   },
   {
    "sec": "s3",
    "q": "Antimony has two natural isotopes: Sb-121 (120.904 amu, 57.21%) and Sb-123 (122.904 amu, 42.79%). What is the average atomic mass of antimony?",
    "o": [
     "121.76 amu",
     "121.90 amu",
     "122.00 amu",
     "243.81 amu"
    ],
    "e": "Average = 0.5721 × 120.904 + 0.4279 × 122.904 = 69.17 + 52.59 = 121.76 amu. The answer lies closer to Sb-121, the more abundant isotope."
   },
   {
    "sec": "s3",
    "q": "What is the electron configuration of the aluminum ion, Al^{3+}? (Al: Z = 13)",
    "o": [
     "1s^{2} 2s^{2} 2p^{6}",
     "1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{1}",
     "1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{4}",
     "1s^{2} 2s^{2} 2p^{6} 3s^{2}"
    ],
    "e": "Al has 13 electrons; Al^{3+} loses its 3 valence electrons (3s^{2} 3p^{1}), leaving 10 electrons: 1s^{2} 2s^{2} 2p^{6}, the same as neon."
   },
   {
    "sec": "s3",
    "q": "Which element is in Group 6A (16) and Period 4 of the periodic table?",
    "o": [
     "Selenium, Se",
     "Chromium, Cr",
     "Tellurium, Te",
     "Sulfur, S"
    ],
    "e": "Period 4 is the row starting with K; Group 6A (16) is the oxygen family. Their intersection is Se. S is in Period 3, Te in Period 5, and Cr is in Group 6B."
   },
   {
    "sec": "s4",
    "q": "What is the name of Ni_2(SO_3)_3?",
    "o": [
     "Nickel(III) sulfite",
     "Nickel(II) sulfite",
     "Nickel(III) sulfate",
     "Dinickel trisulfite"
    ],
    "e": "Sulfite is SO_3^{2−}. Three sulfites give 3 × (2−) = 6−, shared by two Ni, so each Ni is 3+: nickel(III) sulfite. Prefixes are not used for ionic compounds."
   },
   {
    "sec": "s4",
    "q": "What is the formula of tin(IV) carbonate?",
    "o": [
     "Sn(CO_3)_2",
     "SnCO_3",
     "Sn(CO_3)_4",
     "Sn_2CO_3"
    ],
    "e": "Sn^{4+} and CO_3^{2−}: two carbonates (2 × 2− = 4−) balance one Sn^{4+}, so the formula is Sn(CO_3)_2."
   },
   {
    "sec": "s4",
    "q": "What is the formula of ammonium dichromate?",
    "o": [
     "(NH_4)_2Cr_2O_7",
     "NH_4Cr_2O_7",
     "(NH_4)_2CrO_4",
     "NH_4(Cr_2O_7)_2"
    ],
    "e": "Ammonium is NH_4^{+} and dichromate is Cr_2O_7^{2−}. Two ammonium ions balance one dichromate: (NH_4)_2Cr_2O_7. CrO_4^{2−} is chromate, a different ion."
   },
   {
    "sec": "s5",
    "q": "What is the name of the acid HClO_2(aq)?",
    "o": [
     "Chlorous acid",
     "Chloric acid",
     "Hydrochloric acid",
     "Hypochlorous acid"
    ],
    "e": "HClO_2 comes from chlorite, ClO_2^{−}. An -ite anion gives an -ous acid: chlorous acid. Chlorate (ClO_3^{−}) gives chloric acid, and HCl is hydrochloric acid."
   },
   {
    "sec": "s5",
    "q": "What is the mass percent of nitrogen in ammonium sulfate, (NH_4)_2SO_4? (Molar mass 132.14 g/mol; N = 14.01 g/mol)",
    "o": [
     "21.20%",
     "10.60%",
     "24.26%",
     "48.43%"
    ],
    "e": "There are 2 N per formula: 2 × 14.01 = 28.02 g. Percent N = 28.02 ÷ 132.14 × 100 = 21.20%. Using only one N gives 10.60%."
   },
   {
    "sec": "s10",
    "q": "How many total valence electrons are in the chlorate ion, ClO_3^{−}?",
    "o": [
     "26",
     "25",
     "24",
     "27"
    ],
    "e": "Cl has 7 and each O has 6: 7 + 3 × 6 = 25. Add 1 electron for the 1− charge: 26 valence electrons."
   },
   {
    "sec": "s10",
    "q": "Using these electronegativity values (H 2.1, C 2.5, N 3.0, O 3.5), which bond is the most polar?",
    "o": [
     "O–H",
     "C–H",
     "N–H",
     "C–O"
    ],
    "e": "The largest electronegativity difference gives the most polar bond: O–H 1.4, C–O 1.0, N–H 0.9, C–H 0.4."
   },
   {
    "sec": "s10",
    "q": "In the Lewis structure of phosgene, COCl_2 (C is central), how many bonding pairs and lone pairs are there in total?",
    "o": [
     "4 bonding pairs and 8 lone pairs",
     "3 bonding pairs and 9 lone pairs",
     "4 bonding pairs and 6 lone pairs",
     "3 bonding pairs and 8 lone pairs"
    ],
    "e": "COCl_2 has 4 + 6 + 2 × 7 = 24 valence electrons. C forms a C=O double bond and two C–Cl single bonds (4 bonding pairs = 8 e^{−}); the remaining 16 e^{−} are 8 lone pairs: 2 on O and 3 on each Cl."
   },
   {
    "sec": "s10",
    "q": "Which pair of elements is most likely to form an ionic compound?",
    "o": [
     "Calcium and bromine",
     "Nitrogen and oxygen",
     "Carbon and chlorine",
     "Sulfur and fluorine"
    ],
    "e": "Ionic bonds form between a metal and a nonmetal. Ca is a metal and Br a nonmetal (CaBr_2); the other pairs are two nonmetals, which share electrons in covalent bonds."
   },
   {
    "sec": "s10",
    "q": "The cyanide ion, CN^{−}, has how many valence electrons, and what bond joins C and N in its Lewis structure?",
    "o": [
     "10 valence electrons; a triple bond",
     "10 valence electrons; a double bond",
     "9 valence electrons; a triple bond",
     "11 valence electrons; a double bond"
    ],
    "e": "C has 4, N has 5, plus 1 for the charge = 10. A C≡N triple bond (6 e^{−}) plus one lone pair on each atom (4 e^{−}) gives both atoms an octet."
   },
   {
    "sec": "s11",
    "q": "What are the electron geometry and molecular geometry of AsCl_3?",
    "o": [
     "Tetrahedral electron geometry; trigonal pyramidal molecular geometry",
     "Trigonal planar electron geometry; trigonal planar molecular geometry",
     "Tetrahedral electron geometry; tetrahedral molecular geometry",
     "Trigonal planar electron geometry; trigonal pyramidal molecular geometry"
    ],
    "e": "As has 3 bonding pairs and 1 lone pair = 4 electron domains (tetrahedral). With one lone pair, the shape of the atoms is trigonal pyramidal, like NH_3."
   },
   {
    "sec": "s11",
    "q": "What are the molecular geometry and approximate bond angle of SCl_2?",
    "o": [
     "Bent, slightly less than 109.5°",
     "Linear, 180°",
     "Bent, about 120°",
     "Trigonal planar, 120°"
    ],
    "e": "S has 2 bonding pairs and 2 lone pairs = 4 domains (tetrahedral electron geometry). The molecule is bent, and the lone pairs squeeze the angle below 109.5°, as in water."
   },
   {
    "sec": "s11",
    "q": "Which molecule is polar?",
    "o": [
     "CH_2Cl_2",
     "CCl_4",
     "BF_3",
     "CO_2"
    ],
    "e": "CH_2Cl_2 is tetrahedral but has two different kinds of atoms around C, so the bond dipoles do not cancel. CCl_4, BF_3 and CO_2 are symmetric, so their dipoles cancel."
   },
   {
    "sec": "s11",
    "q": "Which molecule has a tetrahedral electron geometry but a bent molecular geometry?",
    "o": [
     "H_2Se",
     "SO_2",
     "CO_2",
     "NH_3"
    ],
    "e": "Se in H_2Se has 2 bonding pairs and 2 lone pairs (4 domains): tetrahedral/bent. SO_2 is bent too, but with 3 domains its electron geometry is trigonal planar. CO_2 is linear and NH_3 is trigonal pyramidal."
   },
   {
    "sec": "s11",
    "q": "What are the molecular geometry and polarity of carbon disulfide, CS_2?",
    "o": [
     "Linear and nonpolar",
     "Linear and polar",
     "Bent and polar",
     "Trigonal planar and nonpolar"
    ],
    "e": "C forms two C=S double bonds and has no lone pairs: 2 electron domains, linear (180°). The two identical bond dipoles point in opposite directions and cancel, so CS_2 is nonpolar."
   },
   {
    "sec": "s7",
    "q": "When C_4H_{10} + O_2 → CO_2 + H_2O is balanced with the smallest whole numbers, what is the coefficient of O_2?",
    "o": [
     "13",
     "9",
     "8",
     "26"
    ],
    "e": "2 C_4H_{10} + 13 O_2 → 8 CO_2 + 10 H_2O. Check O: 8 × 2 + 10 = 26 O atoms on the right = 13 O_2. Writing 6.5 O_2 with 1 C_4H_{10} is not whole-number, so double everything."
   },
   {
    "sec": "s7",
    "q": "Balance: K_3PO_4 + MgCl_2 → KCl + Mg_3(PO_4)_2. What is the sum of all coefficients?",
    "o": [
     "12",
     "11",
     "9",
     "7"
    ],
    "e": "2 K_3PO_4 + 3 MgCl_2 → 6 KCl + 1 Mg_3(PO_4)_2. Sum = 2 + 3 + 6 + 1 = 12."
   },
   {
    "sec": "s7",
    "q": "Aqueous lead(II) nitrate and aqueous potassium sulfate are mixed. Which substance forms the precipitate?",
    "o": [
     "PbSO_4",
     "KNO_3",
     "K_2SO_4",
     "No precipitate forms"
    ],
    "e": "Pb(NO_3)_2 + K_2SO_4 → PbSO_4 + 2 KNO_3. Sulfates are generally soluble, but lead(II) sulfate is an exception and is insoluble; all nitrates and potassium salts stay dissolved."
   },
   {
    "sec": "s7",
    "q": "What type of reaction is Mg + 2 AgNO_3 → Mg(NO_3)_2 + 2 Ag?",
    "o": [
     "Single replacement",
     "Double replacement",
     "Combination (synthesis)",
     "Decomposition"
    ],
    "e": "An element (Mg) replaces another element (Ag) in a compound: A + BC → AC + B is single replacement."
   },
   {
    "sec": "s6",
    "q": "How many nitrate ions are in 24.6 g of Ca(NO_3)_2? (Molar mass 164.10 g/mol; N_{A} = 6.022 × 10^{23})",
    "o": [
     "1.81 × 10^{23}",
     "9.03 × 10^{22}",
     "2.96 × 10^{25}",
     "5.42 × 10^{23}"
    ],
    "e": "24.6 g ÷ 164.10 g/mol = 0.1499 mol Ca(NO_3)_2. Each formula unit has 2 NO_3^{−}: 0.1499 × 2 × 6.022 × 10^{23} = 1.81 × 10^{23} ions."
   },
   {
    "sec": "s6",
    "q": "A hydrocarbon is 82.7% C and 17.3% H by mass and has a molar mass of 58.1 g/mol. What is its molecular formula? (C = 12.01, H = 1.008 g/mol)",
    "o": [
     "C_4H_{10}",
     "C_2H_5",
     "CH_2",
     "C_4H_8"
    ],
    "e": "In 100 g: 82.7 ÷ 12.01 = 6.89 mol C and 17.3 ÷ 1.008 = 17.2 mol H, ratio 1 : 2.5 = 2 : 5, so the empirical formula is C_2H_5 (29.06 g/mol). 58.1 ÷ 29.06 = 2, so the molecular formula is C_4H_{10}."
   },
   {
    "sec": "s6",
    "q": "What is the mass of 4.50 × 10^{22} molecules of SO_2? (Molar mass 64.07 g/mol; N_{A} = 6.022 × 10^{23})",
    "o": [
     "4.79 g",
     "0.0747 g",
     "857 g",
     "2.40 g"
    ],
    "e": "Moles = 4.50 × 10^{22} ÷ 6.022 × 10^{23} = 0.0747 mol. Mass = 0.0747 mol × 64.07 g/mol = 4.79 g."
   },
   {
    "sec": "s8",
    "q": "For 2 Al + 3 Cl_2 → 2 AlCl_3, what mass of AlCl_3 forms from 10.0 g of Al with excess Cl_2? (Al = 26.98 g/mol; AlCl_3 = 133.33 g/mol)",
    "o": [
     "49.4 g",
     "74.1 g",
     "24.7 g",
     "10.0 g"
    ],
    "e": "10.0 g ÷ 26.98 g/mol = 0.371 mol Al. The ratio is 2 mol Al : 2 mol AlCl_3, so 0.371 mol AlCl_3 × 133.33 g/mol = 49.4 g."
   },
   {
    "sec": "s8",
    "q": "For N_2 + 3 H_2 → 2 NH_3, 28.0 g of N_2 reacts with 9.00 g of H_2. Which is the limiting reactant, and what mass of NH_3 can form? (N_2 = 28.02, H_2 = 2.016, NH_3 = 17.03 g/mol)",
    "o": [
     "N_2; 34.0 g NH_3",
     "H_2; 50.7 g NH_3",
     "N_2; 17.0 g NH_3",
     "H_2; 34.0 g NH_3"
    ],
    "e": "From N_2: 28.0 ÷ 28.02 = 0.999 mol × 2 = 2.00 mol NH_3. From H_2: 9.00 ÷ 2.016 = 4.46 mol × 2/3 = 2.98 mol NH_3. N_2 gives less, so it limits: 2.00 mol × 17.03 = 34.0 g."
   },
   {
    "sec": "s8",
    "q": "Heating 25.0 g of CaCO_3 (CaCO_3 → CaO + CO_2) produces 12.1 g of CaO. What is the percent yield? (CaCO_3 = 100.09 g/mol; CaO = 56.08 g/mol)",
    "o": [
     "86.4%",
     "48.4%",
     "116%",
     "14.0%"
    ],
    "e": "Theoretical: 25.0 ÷ 100.09 = 0.250 mol CaCO_3 → 0.250 mol CaO × 56.08 = 14.0 g. Percent yield = 12.1 ÷ 14.0 × 100 = 86.4%."
   },
   {
    "sec": "s12",
    "q": "A gas sample has a pressure of 0.620 atm. What is the pressure in mmHg? (1 atm = 760 mmHg)",
    "o": [
     "471 mmHg",
     "1.23 × 10^{3} mmHg",
     "47.1 mmHg",
     "8.16 × 10^{−4} mmHg"
    ],
    "e": "0.620 atm × 760 mmHg/atm = 471 mmHg. Dividing instead of multiplying gives the tiny wrong value."
   },
   {
    "sec": "s12",
    "q": "A gas occupies 2.50 L at 25 °C and 735 torr. What volume does it occupy at 50.0 °C and 1.20 atm? (1 atm = 760 torr; K = °C + 273.15)",
    "o": [
     "2.18 L",
     "4.03 L",
     "2.01 L",
     "1.86 L"
    ],
    "e": "P_2 = 1.20 × 760 = 912 torr. T_1 = 298.15 K, T_2 = 323.15 K. V_2 = 2.50 × (735 ÷ 912) × (323.15 ÷ 298.15) = 2.18 L."
   },
   {
    "sec": "s12",
    "q": "What mass of CO_2 is in a 12.5 L tank at 1.50 atm and 35 °C? (R = 0.0821 L·atm/(mol·K); CO_2 = 44.01 g/mol; K = °C + 273.15)",
    "o": [
     "32.6 g",
     "287 g",
     "0.741 g",
     "21.7 g"
    ],
    "e": "n = PV ÷ RT = (1.50 × 12.5) ÷ (0.0821 × 308.15) = 0.741 mol. Mass = 0.741 × 44.01 = 32.6 g. Using 35 instead of 308.15 K gives 287 g."
   },
   {
    "sec": "s12",
    "q": "For 2 NaN_3 → 2 Na + 3 N_2 (the air-bag reaction), what volume of N_2 at STP forms from 13.0 g of NaN_3? (NaN_3 = 65.02 g/mol; 22.4 L/mol at STP)",
    "o": [
     "6.72 L",
     "4.48 L",
     "2.99 L",
     "13.4 L"
    ],
    "e": "13.0 ÷ 65.02 = 0.200 mol NaN_3 × (3 mol N_2 / 2 mol NaN_3) = 0.300 mol N_2 × 22.4 L/mol = 6.72 L."
   },
   {
    "sec": "s12",
    "q": "Hydrogen gas is collected over water at 26 °C. The total pressure is 748 torr, and the vapor pressure of water at 26 °C is 25.2 torr. What is the pressure of the dry H_2 in atm? (1 atm = 760 torr)",
    "o": [
     "0.951 atm",
     "1.02 atm",
     "0.984 atm",
     "723 atm"
    ],
    "e": "Dalton's law: P_{H2} = 748 − 25.2 = 722.8 torr. 722.8 ÷ 760 = 0.951 atm."
   },
   {
    "sec": "s12",
    "q": "A sealed rigid container of gas is at 1.80 atm and 20.0 °C. What is the pressure after it is heated to 60.0 °C? (K = °C + 273.15)",
    "o": [
     "2.05 atm",
     "5.40 atm",
     "1.58 atm",
     "1.80 atm"
    ],
    "e": "Volume is constant, so P_1/T_1 = P_2/T_2: P_2 = 1.80 × (333.15 ÷ 293.15) = 2.05 atm. Using Celsius gives 5.40 atm, which is wrong."
   },
   {
    "sec": "s13",
    "q": "What is the molarity of a solution made by dissolving 7.45 g of KCl in enough water to make 250. mL of solution? (KCl = 74.55 g/mol)",
    "o": [
     "0.400 M",
     "0.0999 M",
     "4.00 × 10^{−4} M",
     "0.0298 M"
    ],
    "e": "7.45 ÷ 74.55 = 0.0999 mol KCl. Volume = 250. mL = 0.250 L. M = 0.0999 ÷ 0.250 = 0.400 M."
   },
   {
    "sec": "s13",
    "q": "What volume of 12.0 M HCl stock is needed to prepare 500. mL of 0.150 M HCl?",
    "o": [
     "6.25 mL",
     "494 mL",
     "75.0 mL",
     "4.00 × 10^{4} mL"
    ],
    "e": "M_1V_1 = M_2V_2: V_1 = (0.150 × 500.) ÷ 12.0 = 6.25 mL of the stock, diluted to 500. mL with water."
   },
   {
    "sec": "s14",
    "q": "A solution has [OH^{−}] = 2.5 × 10^{−4} M. What is its pH?",
    "o": [
     "10.40",
     "3.60",
     "10.4",
     "4.00"
    ],
    "e": "pOH = −log(2.5 × 10^{−4}) = 3.60. pH = 14.00 − 3.60 = 10.40. [OH^{−}] has 2 sig figs, so the pH gets 2 decimal places."
   },
   {
    "sec": "s14",
    "q": "In the reaction HCO_3^{−} + H_2O ⇌ H_2CO_3 + OH^{−}, which species acts as the Brønsted–Lowry acid in the forward reaction?",
    "o": [
     "H_2O",
     "HCO_3^{−}",
     "H_2CO_3",
     "OH^{−}"
    ],
    "e": "H_2O donates a proton (H^{+}) to HCO_3^{−} and becomes OH^{−}, so water is the acid. HCO_3^{−} accepts the proton (base) and becomes its conjugate acid H_2CO_3."
   },
   {
    "sec": "s14",
    "q": "A 25.0 mL sample of H_2SO_4 is exactly neutralized by 32.4 mL of 0.150 M NaOH (H_2SO_4 + 2 NaOH → Na_2SO_4 + 2 H_2O). What is the molarity of the H_2SO_4?",
    "o": [
     "0.0972 M",
     "0.194 M",
     "0.116 M",
     "0.0486 M"
    ],
    "e": "mol NaOH = 0.0324 L × 0.150 M = 4.86 × 10^{−3} mol. mol H_2SO_4 = 4.86 × 10^{−3} ÷ 2 = 2.43 × 10^{−3} mol. M = 2.43 × 10^{−3} ÷ 0.0250 L = 0.0972 M."
   }
  ]
 },
 {
  "id": "m4",
  "title": "Mock Final 4",
  "note": "Medium, calculation-heavy: conversions, density, isotopes, moles, limiting reactant, gas laws, molarity and pH.",
  "items": [
   {
    "sec": "s2",
    "q": "Sterling silver is an evenly blended alloy of silver and copper with the same composition throughout. How is it classified?",
    "o": [
     "Homogeneous mixture",
     "Heterogeneous mixture",
     "Compound",
     "Element"
    ],
    "e": "Silver and copper are physically blended (not chemically combined) and the composition is uniform, so it is a homogeneous mixture (a solid solution)."
   },
   {
    "sec": "s2",
    "q": "Which of the following is a chemical change?",
    "o": [
     "A marshmallow charring over a campfire",
     "Butter melting in a warm pan",
     "Rubbing alcohol evaporating from skin",
     "Cutting a sheet of paper in half"
    ],
    "e": "Charring forms new substances (carbon, water vapor, gases). Melting, evaporating and cutting change only the form or state."
   },
   {
    "sec": "s2",
    "q": "Which of the following describes a physical property?",
    "o": [
     "Ethanol boils at 78 °C",
     "Propane is flammable",
     "Zinc reacts with hydrochloric acid",
     "Silver tarnishes in air"
    ],
    "e": "A boiling point can be observed without changing the substance's identity. Flammability, reacting with acid and tarnishing describe chemical reactivity."
   },
   {
    "sec": "s2",
    "q": "Which of the following is a pure substance made of two or more elements chemically combined in a fixed ratio?",
    "o": [
     "Sodium chloride, NaCl",
     "Air",
     "Copper wire",
     "Italian salad dressing"
    ],
    "e": "NaCl is a compound (Na and Cl in a fixed 1:1 ratio). Air is a homogeneous mixture, copper is an element, and salad dressing is a heterogeneous mixture."
   },
   {
    "sec": "s1",
    "q": "Calculate (14.82 − 3.6) × 2.115 and report the answer with the correct number of significant figures.",
    "o": [
     "23.7",
     "23.73",
     "23.730",
     "24"
    ],
    "e": "14.82 − 3.6 = 11.22 → one decimal place, so 11.2 (3 sf). 11.22 × 2.115 = 23.73 → 3 sf = 23.7."
   },
   {
    "sec": "s1",
    "q": "A label has an area of 5.20 in^{2}. What is its area in cm^{2}? (1 in = 2.54 cm)",
    "o": [
     "33.5 cm^{2}",
     "13.2 cm^{2}",
     "2.05 cm^{2}",
     "0.806 cm^{2}"
    ],
    "e": "Square the factor: 5.20 in^{2} × (2.54 cm/in)^{2} = 5.20 × 6.4516 = 33.5 cm^{2}. Using 2.54 only once gives 13.2."
   },
   {
    "sec": "s1",
    "q": "A 25.4 g metal sample is dropped into a graduated cylinder, and the water level rises from 18.5 mL to 21.3 mL. What is the density of the metal?",
    "o": [
     "9.1 g/mL",
     "9.07 g/mL",
     "1.19 g/mL",
     "0.11 g/mL"
    ],
    "e": "V = 21.3 − 18.5 = 2.8 mL (2 sf). d = 25.4 g ÷ 2.8 mL = 9.07 → 9.1 g/mL. Dividing by 21.3 mL (the final level) gives 1.19."
   },
   {
    "sec": "s1",
    "q": "What volume does 145 g of gasoline occupy? (density = 0.737 g/mL)",
    "o": [
     "197 mL",
     "107 mL",
     "0.00508 mL",
     "145 mL"
    ],
    "e": "V = m ÷ d = 145 g ÷ 0.737 g/mL = 196.7 → 197 mL. Multiplying instead gives 107."
   },
   {
    "sec": "s1",
    "q": "A car travels at 65.0 mi/h. What is its speed in m/s? (1 mi = 1.609 km)",
    "o": [
     "29.1 m/s",
     "1.05 × 10^{5} m/s",
     "0.0291 m/s",
     "40.4 m/s"
    ],
    "e": "65.0 mi/h × 1.609 km/mi × 1000 m/km × 1 h/3600 s = 29.05 → 29.1 m/s. Stopping before dividing by 3600 s gives 1.05 × 10^{5}."
   },
   {
    "sec": "s3",
    "q": "Antimony has two natural isotopes: Sb-121 (120.904 amu, 57.21%) and Sb-123 (122.904 amu, 42.79%). What is the average atomic mass of antimony?",
    "o": [
     "121.76 amu",
     "121.90 amu",
     "122.05 amu",
     "121.00 amu"
    ],
    "e": "0.5721 × 120.904 + 0.4279 × 122.904 = 69.17 + 52.59 = 121.76 amu. Swapping the percentages gives 122.05; a simple average gives 121.90."
   },
   {
    "sec": "s3",
    "q": "Boron has two isotopes, B-10 (10.013 amu) and B-11 (11.009 amu). Its average atomic mass is 10.81 amu. What is the percent abundance of B-10?",
    "o": [
     "20%",
     "80%",
     "50%",
     "11%"
    ],
    "e": "Let x = fraction of B-10: 10.013x + 11.009(1 − x) = 10.81 → x = (11.009 − 10.81) ÷ (11.009 − 10.013) = 0.20 ÷ 0.996 = 0.20 = 20% (2 sf, since 11.009 − 10.81 = 0.20). 80% is B-11; the average sits closer to 11, so B-11 is more abundant."
   },
   {
    "sec": "s3",
    "q": "How many protons, neutrons, and electrons are in ^{127}I^{−}?",
    "o": [
     "53 p, 74 n, 54 e",
     "53 p, 74 n, 52 e",
     "53 p, 127 n, 54 e",
     "74 p, 53 n, 75 e"
    ],
    "e": "Iodine Z = 53 protons; neutrons = 127 − 53 = 74; a 1− charge means one extra electron: 54 e."
   },
   {
    "sec": "s3",
    "q": "An ion has 38 protons, 50 neutrons, and 36 electrons. Which symbol represents it?",
    "o": [
     "^{88}Sr^{2+}",
     "^{88}Sr^{2−}",
     "^{50}Sn^{2+}",
     "^{88}Kr"
    ],
    "e": "38 protons = Sr; mass number = 38 + 50 = 88; 38 − 36 = 2 more protons than electrons, so the charge is 2+."
   },
   {
    "sec": "s3",
    "q": "Which element is located in Group 13 (3A), Period 4 of the periodic table?",
    "o": [
     "Gallium (Ga)",
     "Aluminum (Al)",
     "Scandium (Sc)",
     "Germanium (Ge)"
    ],
    "e": "Period 4 is the row starting with K; in it, Group 13 is Ga (Z = 31). Al is Group 13 in Period 3; Ge is Group 14."
   },
   {
    "sec": "s4",
    "q": "What is the name of Mn_2(SO_4)_3?",
    "o": [
     "manganese(III) sulfate",
     "manganese(II) sulfate",
     "manganese sulfate",
     "dimanganese trisulfate"
    ],
    "e": "Three SO_4^{2−} give 6−; split over two Mn gives 3+ each, so manganese(III) sulfate. Ionic compounds never use mono-/di-/tri- prefixes."
   },
   {
    "sec": "s4",
    "q": "What is the formula for tin(IV) nitrate?",
    "o": [
     "Sn(NO_3)_4",
     "SnNO_3",
     "Sn_4NO_3",
     "Sn(NO_2)_4"
    ],
    "e": "Sn^{4+} needs four NO_3^{−} to balance: Sn(NO_3)_4. NO_2^{−} is nitrite, not nitrate."
   },
   {
    "sec": "s4",
    "q": "What is the name of Ca(ClO)_2?",
    "o": [
     "calcium hypochlorite",
     "calcium chlorite",
     "calcium chlorate",
     "calcium chloride"
    ],
    "e": "ClO^{−} is hypochlorite (ClO_2^{−} chlorite, ClO_3^{−} chlorate, Cl^{−} chloride). Ca is a fixed 2+ ion, so no Roman numeral."
   },
   {
    "sec": "s5",
    "q": "What is the mass percent of nitrogen in ammonium sulfate, (NH_4)_2SO_4? (N 14.01, H 1.008, S 32.07, O 16.00 g/mol)",
    "o": [
     "21.20%",
     "10.60%",
     "28.02%",
     "6.67%"
    ],
    "e": "Molar mass = 2(14.01) + 8(1.008) + 32.07 + 4(16.00) = 132.15 g/mol. %N = 28.02 ÷ 132.15 × 100% = 21.20%. Counting only one N gives 10.60%."
   },
   {
    "sec": "s5",
    "q": "What is the name of HBrO_2(aq)?",
    "o": [
     "bromous acid",
     "bromic acid",
     "hydrobromic acid",
     "hypobromous acid"
    ],
    "e": "BrO_2^{−} is bromite (like chlorite); an -ite ion gives an -ous acid with no hydro- prefix: bromous acid."
   },
   {
    "sec": "s10",
    "q": "How many valence electrons are in the Lewis structure of the sulfite ion, SO_3^{2−}?",
    "o": [
     "26",
     "24",
     "22",
     "28"
    ],
    "e": "S 6 + 3 × O 6 = 24, plus 2 for the 2− charge = 26. Subtracting the charge gives 22."
   },
   {
    "sec": "s10",
    "q": "Which bond is the most polar? (Electronegativity: H 2.1, C 2.5, N 3.0, Br 2.8, F 4.0)",
    "o": [
     "H–F",
     "N–H",
     "H–Br",
     "C–H"
    ],
    "e": "Polarity grows with electronegativity difference: H–F 1.9, N–H 0.9, H–Br 0.7, C–H 0.4."
   },
   {
    "sec": "s10",
    "q": "In the Lewis structure of hydrogen peroxide, H–O–O–H, how many lone pairs are there in total?",
    "o": [
     "4",
     "2",
     "6",
     "0"
    ],
    "e": "Valence e^{−} = 2(1) + 2(6) = 14; three single bonds use 6, leaving 8 electrons = 4 lone pairs (2 on each O)."
   },
   {
    "sec": "s10",
    "q": "Which compound contains ionic bonds?",
    "o": [
     "KBr",
     "NO_2",
     "CH_3OH",
     "PCl_3"
    ],
    "e": "KBr forms from a metal (K) and a nonmetal (Br), so electrons transfer. The others contain only nonmetals and share electrons (covalent)."
   },
   {
    "sec": "s10",
    "q": "How many lone pairs are on all atoms combined in the Lewis structure of NF_3?",
    "o": [
     "10",
     "9",
     "1",
     "13"
    ],
    "e": "Valence e^{−} = 5 + 3(7) = 26; three N–F bonds use 6, leaving 20 = 10 lone pairs (3 on each F, 1 on N). Forgetting the N lone pair gives 9."
   },
   {
    "sec": "s11",
    "q": "What is the molecular geometry of PH_3?",
    "o": [
     "Trigonal pyramidal",
     "Trigonal planar",
     "Tetrahedral",
     "Bent"
    ],
    "e": "P has 3 bonding pairs and 1 lone pair: 4 electron domains (tetrahedral electron geometry), and with one lone pair the shape is trigonal pyramidal."
   },
   {
    "sec": "s11",
    "q": "What are the electron geometry and the molecular geometry of OF_2?",
    "o": [
     "Tetrahedral; bent",
     "Linear; linear",
     "Trigonal planar; bent",
     "Tetrahedral; trigonal pyramidal"
    ],
    "e": "O has 2 bonding pairs and 2 lone pairs = 4 domains: tetrahedral electron geometry, bent molecular geometry (angle below 109.5°)."
   },
   {
    "sec": "s11",
    "q": "Which molecule is polar?",
    "o": [
     "PCl_3",
     "CO_2",
     "SiF_4",
     "BCl_3"
    ],
    "e": "PCl_3 is trigonal pyramidal (one lone pair on P), so its bond dipoles do not cancel. CO_2 (linear), SiF_4 (tetrahedral) and BCl_3 (trigonal planar) are symmetric and nonpolar."
   },
   {
    "sec": "s11",
    "q": "In phosgene, COCl_2, carbon is the central atom with a C=O double bond and two C–Cl single bonds. What is its electron geometry and approximate bond angle?",
    "o": [
     "Trigonal planar, 120°",
     "Tetrahedral, 109.5°",
     "Linear, 180°",
     "Trigonal pyramidal, 107°"
    ],
    "e": "C has 3 electron domains (a double bond counts as one) and no lone pairs: trigonal planar, about 120°."
   },
   {
    "sec": "s11",
    "q": "What is the molecular geometry of the nitrite ion, NO_2^{−}?",
    "o": [
     "Bent",
     "Linear",
     "Trigonal planar",
     "Trigonal pyramidal"
    ],
    "e": "N has 2 bonding domains and 1 lone pair (18 valence e^{−}): trigonal planar electron geometry, bent molecular geometry (below 120°), like SO_2."
   },
   {
    "sec": "s7",
    "q": "When C_4H_{10} + O_2 → CO_2 + H_2O is balanced with the smallest whole-number coefficients, what is the sum of all coefficients?",
    "o": [
     "33",
     "17",
     "29",
     "16.5"
    ],
    "e": "2 C_4H_{10} + 13 O_2 → 8 CO_2 + 10 H_2O: 2 + 13 + 8 + 10 = 33. Keeping the fraction 13/2 gives 16.5, which is not whole-number."
   },
   {
    "sec": "s7",
    "q": "What type of reaction is Mg + 2 AgNO_3 → Mg(NO_3)_2 + 2 Ag?",
    "o": [
     "Single replacement",
     "Double replacement",
     "Synthesis",
     "Decomposition"
    ],
    "e": "An element (Mg) replaces another element (Ag) in a compound: A + BC → AC + B."
   },
   {
    "sec": "s7",
    "q": "Mixing aqueous solutions of which pair forms a precipitate?",
    "o": [
     "AgNO_3 and NaBr",
     "KNO_3 and NaCl",
     "Na_2SO_4 and KCl",
     "LiNO_3 and CaCl_2"
    ],
    "e": "Swapping partners gives AgBr, an insoluble silver halide, plus NaNO_3. The other pairs give only soluble nitrates, alkali-metal salts or chlorides."
   },
   {
    "sec": "s7",
    "q": "Balance: Fe_3O_4 + H_2 → Fe + H_2O. What are the coefficients, in order?",
    "o": [
     "1, 4, 3, 4",
     "1, 2, 3, 2",
     "1, 4, 3, 2",
     "2, 4, 6, 4"
    ],
    "e": "3 Fe needs 1 Fe_3O_4 → 3 Fe; 4 O needs 4 H_2O; 8 H needs 4 H_2: Fe_3O_4 + 4 H_2 → 3 Fe + 4 H_2O. 2, 4, 6, 4 leaves O unbalanced (8 on the left, 4 on the right)."
   },
   {
    "sec": "s6",
    "q": "How many hydrogen atoms are in 15.0 g of NH_3? (NH_3 = 17.03 g/mol)",
    "o": [
     "1.59 × 10^{24}",
     "5.30 × 10^{23}",
     "1.77 × 10^{23}",
     "5.42 × 10^{25}"
    ],
    "e": "15.0 ÷ 17.03 = 0.881 mol NH_3 × 3 mol H × 6.022 × 10^{23} = 1.59 × 10^{24} H atoms. Forgetting the ×3 gives 5.30 × 10^{23} molecules."
   },
   {
    "sec": "s6",
    "q": "What is the mass of 4.50 × 10^{22} molecules of glucose, C_6H_{12}O_6? (180.16 g/mol)",
    "o": [
     "13.5 g",
     "0.0747 g",
     "8.11 × 10^{24} g",
     "2.41 g"
    ],
    "e": "4.50 × 10^{22} ÷ 6.022 × 10^{23} = 0.0747 mol × 180.16 g/mol = 13.5 g. 0.0747 is the moles, not the mass."
   },
   {
    "sec": "s6",
    "q": "A hydrocarbon is 92.3% C and 7.7% H by mass, and its molar mass is 78.1 g/mol. What is its molecular formula? (C 12.01, H 1.008)",
    "o": [
     "C_6H_6",
     "CH",
     "C_2H_2",
     "C_6H_{12}"
    ],
    "e": "C: 92.3 ÷ 12.01 = 7.69 mol; H: 7.7 ÷ 1.008 = 7.6 mol → 1:1, empirical CH (13.02 g/mol). 78.1 ÷ 13.02 = 6 → C_6H_6."
   },
   {
    "sec": "s8",
    "q": "2 Fe + 3 Cl_2 → 2 FeCl_3. If 10.0 g Fe reacts with 15.0 g Cl_2, what is the theoretical yield of FeCl_3? (Fe 55.85, Cl_2 70.90, FeCl_3 162.20 g/mol)",
    "o": [
     "22.9 g",
     "29.0 g",
     "34.3 g",
     "25.0 g"
    ],
    "e": "Fe: 0.1791 mol × (2/2) = 0.1791 mol FeCl_3. Cl_2: 0.2116 mol × (2/3) = 0.1410 mol FeCl_3 → Cl_2 is limiting. 0.1410 × 162.20 = 22.9 g. 29.0 g assumes Fe is limiting."
   },
   {
    "sec": "s8",
    "q": "N_2 + 3 H_2 → 2 NH_3. A reaction of 6.00 g H_2 with excess N_2 produces 28.5 g NH_3. What is the percent yield? (H_2 2.016, NH_3 17.03 g/mol)",
    "o": [
     "84.3%",
     "56.2%",
     "100.%",
     "119%"
    ],
    "e": "6.00 ÷ 2.016 = 2.976 mol H_2 × (2/3) = 1.984 mol NH_3 × 17.03 = 33.8 g theoretical. 28.5 ÷ 33.8 × 100% = 84.3%. Using a 1:1 ratio gives 56.2%."
   },
   {
    "sec": "s8",
    "q": "An air bag inflates by 2 NaN_3 → 2 Na + 3 N_2. What mass of N_2 forms from 12.5 g NaN_3? (NaN_3 65.01, N_2 28.02 g/mol)",
    "o": [
     "8.08 g",
     "5.39 g",
     "12.5 g",
     "3.59 g"
    ],
    "e": "12.5 ÷ 65.01 = 0.1923 mol NaN_3 × (3/2) = 0.2884 mol N_2 × 28.02 = 8.08 g. Skipping the 3:2 ratio gives 5.39 g."
   },
   {
    "sec": "s12",
    "q": "A gas occupies 3.60 L at 1.50 atm and 22 °C. What volume does it occupy at 0.950 atm and 85 °C? (K = °C + 273.15)",
    "o": [
     "6.90 L",
     "5.68 L",
     "22.0 L",
     "4.68 L"
    ],
    "e": "V_2 = 3.60 × (1.50/0.950) × (358.15/295.15) = 6.90 L. Using °C gives 22.0 L; ignoring the temperature gives 5.68 L."
   },
   {
    "sec": "s12",
    "q": "What mass of N_2 is in a 5.00 L tank at 2.00 atm and 37 °C? (R = 0.0821 L·atm/(mol·K), N_2 28.02 g/mol, K = °C + 273.15)",
    "o": [
     "11.0 g",
     "0.393 g",
     "92.2 g",
     "5.50 g"
    ],
    "e": "n = PV/RT = (2.00 × 5.00) ÷ (0.0821 × 310.15) = 0.393 mol × 28.02 = 11.0 g. Using 37 instead of 310.15 K gives 92.2 g."
   },
   {
    "sec": "s12",
    "q": "A barometer reads 645 torr. What is this pressure in atmospheres? (1 atm = 760 torr)",
    "o": [
     "0.849 atm",
     "1.18 atm",
     "4.90 × 10^{5} atm",
     "0.645 atm"
    ],
    "e": "645 torr × (1 atm / 760 torr) = 0.849 atm. Inverting the factor gives 1.18."
   },
   {
    "sec": "s12",
    "q": "Hydrogen gas is collected over water at a total pressure of 738 torr. The vapor pressure of water is 21.1 torr. What is the partial pressure of H_2?",
    "o": [
     "717 torr",
     "759 torr",
     "738 torr",
     "21.1 torr"
    ],
    "e": "Dalton: P(H_2) = P_{total} − P_{water} = 738 − 21.1 = 716.9 → 717 torr (whole-torr precision of 738). Adding gives 759."
   },
   {
    "sec": "s12",
    "q": "CaCO_3(s) → CaO(s) + CO_2(g). What volume of CO_2 at STP forms from 15.0 g CaCO_3? (CaCO_3 100.09 g/mol; 22.4 L/mol at STP)",
    "o": [
     "3.36 L",
     "336 L",
     "0.150 L",
     "1.49 L"
    ],
    "e": "15.0 ÷ 100.09 = 0.150 mol CaCO_3 → 0.150 mol CO_2 (1:1) × 22.4 L/mol = 3.36 L."
   },
   {
    "sec": "s12",
    "q": "A sealed can holds gas at 2.25 atm and 15 °C. If it is heated to 55 °C at constant volume, what is the new pressure? (K = °C + 273.15)",
    "o": [
     "2.56 atm",
     "8.25 atm",
     "1.98 atm",
     "0.614 atm"
    ],
    "e": "P_2 = P_1 × T_2/T_1 = 2.25 × 328.15/288.15 = 2.56 atm. Using °C (55/15) gives 8.25; inverting the ratio gives 1.98."
   },
   {
    "sec": "s13",
    "q": "A 15.0 mL sample of 8.00 M HCl is diluted with water to a final volume of 200. mL. What is the new concentration?",
    "o": [
     "0.600 M",
     "107 M",
     "0.0600 M",
     "1.07 M"
    ],
    "e": "M_2 = M_1V_1/V_2 = (8.00 × 15.0) ÷ 200. = 0.600 M. Inverting the volumes gives 107 M."
   },
   {
    "sec": "s13",
    "q": "What is the molarity of a solution made by dissolving 12.6 g NaOH in enough water to make 450. mL of solution? (NaOH 40.00 g/mol)",
    "o": [
     "0.700 M",
     "0.315 M",
     "28.0 M",
     "0.000700 M"
    ],
    "e": "12.6 ÷ 40.00 = 0.315 mol; 450. mL = 0.450 L; 0.315 ÷ 0.450 = 0.700 M. Dividing by 450 mL instead of liters gives 0.000700."
   },
   {
    "sec": "s14",
    "q": "A solution has [OH^{−}] = 3.2 × 10^{−4} M. What is its pH?",
    "o": [
     "10.51",
     "3.49",
     "10.5",
     "4.00"
    ],
    "e": "pOH = −log(3.2 × 10^{−4}) = 3.49; pH = 14.00 − 3.49 = 10.51 (2 sf in the concentration → 2 decimal places). 3.49 is the pOH."
   },
   {
    "sec": "s14",
    "q": "What is [H_3O^{+}] in a solution with pH 4.65?",
    "o": [
     "2.2 × 10^{−5} M",
     "4.5 × 10^{−10} M",
     "4.65 × 10^{−14} M",
     "2.2 × 10^{5} M"
    ],
    "e": "[H_3O^{+}] = 10^{−4.65} = 2.2 × 10^{−5} M (2 decimal places in pH → 2 sf). 4.5 × 10^{−10} M is [OH^{−}]."
   },
   {
    "sec": "s14",
    "q": "In a titration, 32.4 mL of 0.150 M NaOH neutralizes 25.0 mL of H_2SO_4 (H_2SO_4 + 2 NaOH → Na_2SO_4 + 2 H_2O). What is the molarity of the H_2SO_4?",
    "o": [
     "0.0972 M",
     "0.194 M",
     "0.116 M",
     "0.0579 M"
    ],
    "e": "mol NaOH = 0.0324 L × 0.150 = 0.00486 mol; ÷ 2 = 0.00243 mol H_2SO_4; ÷ 0.0250 L = 0.0972 M. Ignoring the 1:2 ratio gives 0.194 M."
   }
  ]
 },
 {
  "id": "m5",
  "title": "Mock Final 5",
  "note": "Challenge set: medium to hard, multi-step and trap-heavy (sig figs in mixed operations, cubed units, backward yield, gas over water, precipitate limiting reactant).",
  "items": [
   {
    "sec": "s2",
    "q": "Which of these is a chemical change?",
    "o": [
     "A copper roof slowly turns green outdoors",
     "Dry ice turns directly into CO_2 gas",
     "Sugar dissolves in hot tea",
     "A glass bottle shatters"
    ],
    "e": "The green coating is a new substance (copper reacting with air and water). Sublimation, dissolving and breaking only change form or state."
   },
   {
    "sec": "s2",
    "q": "Brass is a uniform blend of copper and zinc whose composition can vary. How is brass classified?",
    "o": [
     "Homogeneous mixture",
     "Compound",
     "Heterogeneous mixture",
     "Element"
    ],
    "e": "Variable composition makes it a mixture, not a compound; it looks the same throughout, so it is homogeneous (an alloy is a solid solution)."
   },
   {
    "sec": "s2",
    "q": "Ozone, O_3, is best classified as",
    "o": [
     "an element",
     "a compound",
     "a homogeneous mixture",
     "a heterogeneous mixture"
    ],
    "e": "A compound needs two or more DIFFERENT elements. O_3 contains only oxygen atoms, so it is an element even though each molecule has three atoms."
   },
   {
    "sec": "s2",
    "q": "Which describes a physical property?",
    "o": [
     "Ethanol boils at 78 °C",
     "Gasoline is flammable",
     "Iron rusts in moist air",
     "Sodium reacts violently with water"
    ],
    "e": "A boiling point is measured without changing ethanol into a new substance. Flammability, rusting and reactivity describe how a substance changes into others (chemical properties)."
   },
   {
    "sec": "s1",
    "q": "Calculate with correct significant figures: (12.674 − 12.62) × 3.115",
    "o": [
     "0.2",
     "0.168",
     "0.17",
     "0.1682"
    ],
    "e": "Subtraction first: 12.674 − 12.62 = 0.054, limited to the hundredths place → 0.05 (1 sig fig). Then 0.054 × 3.115 = 0.168, reported to 1 sig fig → 0.2."
   },
   {
    "sec": "s1",
    "q": "Convert 875 cm^{3} to m^{3}. (1 m = 100 cm)",
    "o": [
     "8.75 × 10^{−4} m^{3}",
     "8.75 m^{3}",
     "8.75 × 10^{−2} m^{3}",
     "8.75 × 10^{−6} m^{3}"
    ],
    "e": "Cube the conversion: 1 m^{3} = (100 cm)^{3} = 10^{6} cm^{3}. 875 ÷ 10^{6} = 8.75 × 10^{−4} m^{3}. Dividing by only 100 gives 8.75."
   },
   {
    "sec": "s1",
    "q": "A metal cube is 2.20 cm on each edge and has a mass of 95.6 g. What is its density?",
    "o": [
     "8.98 g/cm^{3}",
     "43.5 g/cm^{3}",
     "19.8 g/cm^{3}",
     "0.111 g/cm^{3}"
    ],
    "e": "V = (2.20 cm)^{3} = 10.65 cm^{3}; d = 95.6 ÷ 10.65 = 8.98 g/cm^{3}. Using the edge (43.5) or edge squared (19.8) forgets to cube; 0.111 is V ÷ m."
   },
   {
    "sec": "s1",
    "q": "A 52.7 g stone is dropped into a graduated cylinder; the water level rises from 25.0 mL to 31.8 mL. What is the stone's density, with correct sig figs?",
    "o": [
     "7.8 g/mL",
     "7.75 g/mL",
     "1.66 g/mL",
     "0.129 g/mL"
    ],
    "e": "V = 31.8 − 25.0 = 6.8 mL (tenths place → 2 sig figs). d = 52.7 ÷ 6.8 = 7.75 → 7.8 g/mL (2 sig figs). 1.66 uses the final water level instead of the change."
   },
   {
    "sec": "s1",
    "q": "A car travels at 65 mi/h. What is this speed in m/s? (1 mi = 1.609 km)",
    "o": [
     "29 m/s",
     "1.0 × 10^{5} m/s",
     "0.029 m/s",
     "40. m/s"
    ],
    "e": "65 mi/h × 1.609 km/mi × 1000 m/km ÷ 3600 s/h = 29.05 → 29 m/s (2 sig figs). Skipping the hours-to-seconds step leaves 1.0 × 10^{5}; 40. comes from dividing by 1.609."
   },
   {
    "sec": "s3",
    "q": "Boron has two isotopes: B-10 (10.01 amu) and B-11 (11.01 amu). Its average atomic mass is 10.811 amu. What is the percent abundance of B-10?",
    "o": [
     "19.9%",
     "80.1%",
     "50.0%",
     "10.8%"
    ],
    "e": "Let x = fraction B-10: 10.01x + 11.01(1 − x) = 10.811 → 1.00x = 0.199 → x = 0.199 = 19.9%. The average is closer to 11.01, so B-11 (80.1%) is the major isotope."
   },
   {
    "sec": "s3",
    "q": "A species has 35 protons, 45 neutrons and 36 electrons. Which symbol fits it?",
    "o": [
     "^{80}Br^{−}",
     "^{80}Br^{+}",
     "^{45}Br^{−}",
     "^{80}Kr"
    ],
    "e": "35 protons = Br; mass number = 35 + 45 = 80; one more electron than protons → 1− charge. Kr would need 36 protons."
   },
   {
    "sec": "s3",
    "q": "Which pair of ions is isoelectronic (same number of electrons)?",
    "o": [
     "S^{2−} and Ca^{2+}",
     "Na^{+} and K^{+}",
     "O^{2−} and S^{2−}",
     "Mg^{2+} and Ar"
    ],
    "e": "S^{2−}: 16 + 2 = 18 e^{−}; Ca^{2+}: 20 − 2 = 18 e^{−}. Na^{+} has 10 vs K^{+} 18; O^{2−} 10 vs S^{2−} 18; Mg^{2+} 10 vs Ar 18."
   },
   {
    "sec": "s3",
    "q": "A 2− ion has the electron configuration 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6}. Which element formed this ion?",
    "o": [
     "Sulfur",
     "Argon",
     "Calcium",
     "Chlorine"
    ],
    "e": "The ion has 18 electrons. A 2− ion gained 2 electrons, so the neutral atom had 16 electrons → Z = 16, sulfur. Argon is the neutral atom with this configuration."
   },
   {
    "sec": "s3",
    "q": "An element has 5 valence electrons, and its valence electrons are in the n = 3 energy level. Which element is it?",
    "o": [
     "Phosphorus",
     "Nitrogen",
     "Arsenic",
     "Vanadium"
    ],
    "e": "Valence shell n = 3 means period 3; 5 valence electrons means group 5A (15). That is P (3s^{2} 3p^{3}). N is period 2, As period 4, and V is a transition metal."
   },
   {
    "sec": "s4",
    "q": "What is the name of Cr_2(SO_3)_3?",
    "o": [
     "Chromium(III) sulfite",
     "Chromium(II) sulfite",
     "Chromium(III) sulfate",
     "Dichromium trisulfite"
    ],
    "e": "SO_3^{2−} is sulfite. Three sulfites = 6−, spread over 2 Cr → each Cr is 3+. Ionic compounds take no prefixes; sulfate would be SO_4^{2−}."
   },
   {
    "sec": "s4",
    "q": "What is the formula of tin(IV) hydrogen carbonate?",
    "o": [
     "Sn(HCO_3)_4",
     "SnHCO_3",
     "Sn(CO_3)_2",
     "Sn_4HCO_3"
    ],
    "e": "Sn^{4+} needs four HCO_3^{−} (1− each), with parentheses around the polyatomic ion. Sn(CO_3)_2 is tin(IV) carbonate."
   },
   {
    "sec": "s4",
    "q": "What is the name of (NH_4)_2Cr_2O_7?",
    "o": [
     "Ammonium dichromate",
     "Ammonium chromate",
     "Diammonium dichromate",
     "Ammonium(II) dichromate"
    ],
    "e": "NH_4^{+} is ammonium and Cr_2O_7^{2−} is dichromate (CrO_4^{2−} is chromate). Ionic names use no counting prefixes and ammonium takes no Roman numeral."
   },
   {
    "sec": "s5",
    "q": "What is the name of HClO_2(aq)?",
    "o": [
     "Chlorous acid",
     "Chloric acid",
     "Hypochlorous acid",
     "Hydrochlorous acid"
    ],
    "e": "ClO_2^{−} is chlorite; -ite → -ous acid with no hydro- prefix (hydro- is only for binary acids like HCl). ClO_3^{−} gives chloric, ClO^{−} gives hypochlorous."
   },
   {
    "sec": "s5",
    "q": "What is the mass percent of nitrogen in (NH_4)_2SO_4? (N 14.01, H 1.008, S 32.07, O 16.00)",
    "o": [
     "21.20%",
     "10.60%",
     "48.43%",
     "28.02%"
    ],
    "e": "Molar mass = 2(14.01) + 8(1.008) + 32.07 + 4(16.00) = 132.15 g/mol. %N = 28.02 ÷ 132.15 × 100 = 21.20%. Using one N gives 10.60%; 48.43% is oxygen."
   },
   {
    "sec": "s10",
    "q": "How many total valence electrons are in the Lewis structure of the thiocyanate ion, SCN^{−}?",
    "o": [
     "16",
     "15",
     "14",
     "17"
    ],
    "e": "S 6 + C 4 + N 5 = 15, plus 1 for the 1− charge = 16. 15 ignores the charge; 14 subtracts the electron instead of adding it."
   },
   {
    "sec": "s10",
    "q": "Which describes the Lewis structure of formaldehyde, CH_2O (C is central)?",
    "o": [
     "One C=O double bond and two lone pairs on O",
     "One C–O single bond and three lone pairs on O",
     "One C≡O triple bond and one lone pair on O",
     "Two C=O double bonds and no lone pairs on O"
    ],
    "e": "12 valence e^{−}. Two C–H bonds and C–O use 6; giving O three lone pairs leaves C with only 6. Moving one O lone pair into a C=O double bond gives every atom an octet (H a duet), leaving O with two lone pairs."
   },
   {
    "sec": "s10",
    "q": "Which bond is the most polar?",
    "o": [
     "C–O",
     "C–N",
     "C–H",
     "C–C"
    ],
    "e": "Polarity grows with electronegativity difference. O is the most electronegative of O, N, H and C, so C–O has the largest difference; C–C is nonpolar."
   },
   {
    "sec": "s10",
    "q": "Which compound contains both ionic and covalent bonds?",
    "o": [
     "NaNO_3",
     "NaCl",
     "CO_2",
     "CH_3OH"
    ],
    "e": "Na^{+} is ionically bonded to NO_3^{−}, and the N–O bonds inside the nitrate ion are covalent. NaCl is only ionic; CO_2 and CH_3OH are only covalent."
   },
   {
    "sec": "s10",
    "q": "In the Lewis structure of the sulfite ion, SO_3^{2−} (26 valence electrons, S central, all octets), what surrounds the sulfur atom?",
    "o": [
     "Three S–O single bonds and one lone pair",
     "Three S–O bonds and no lone pairs",
     "Two S–O bonds and two lone pairs",
     "Four S–O bonds and no lone pairs"
    ],
    "e": "Three S–O bonds use 6 e^{−}; three lone pairs on each O use 18; the remaining 2 e^{−} go on S as a lone pair, giving S an octet. SO_3 (no charge, 24 e^{−}) is the one with no lone pair on S."
   },
   {
    "sec": "s11",
    "q": "Which molecule is polar?",
    "o": [
     "NF_3",
     "BF_3",
     "CF_4",
     "CO_2"
    ],
    "e": "NF_3 has a lone pair on N → trigonal pyramidal, so the N–F dipoles do not cancel. BF_3 (trigonal planar), CF_4 (tetrahedral) and CO_2 (linear) are symmetric and nonpolar."
   },
   {
    "sec": "s11",
    "q": "What are the molecular geometry and polarity of CHF_3?",
    "o": [
     "Tetrahedral, polar",
     "Tetrahedral, nonpolar",
     "Trigonal pyramidal, polar",
     "Trigonal planar, nonpolar"
    ],
    "e": "C has 4 bonding domains and no lone pairs → tetrahedral. The outer atoms are not all the same (one H, three F), so the bond dipoles do not cancel → polar."
   },
   {
    "sec": "s11",
    "q": "What is the approximate H–S–H bond angle in H_2S?",
    "o": [
     "Less than 109.5°",
     "180°",
     "120°",
     "Exactly 109.5°"
    ],
    "e": "S has 4 electron domains (2 bonds, 2 lone pairs): electron geometry tetrahedral, molecular geometry bent. Lone pairs push the bonds closer, so the angle is below 109.5°."
   },
   {
    "sec": "s11",
    "q": "What are the electron geometry and molecular geometry of SCl_2?",
    "o": [
     "Tetrahedral / bent",
     "Linear / linear",
     "Trigonal planar / bent",
     "Tetrahedral / tetrahedral"
    ],
    "e": "S has 6 valence e^{−}: 2 bonds to Cl plus 2 lone pairs = 4 domains → tetrahedral electron geometry; with 2 lone pairs the shape is bent. Ignoring the lone pairs gives 'linear'."
   },
   {
    "sec": "s11",
    "q": "Which species has a trigonal planar molecular geometry?",
    "o": [
     "SO_3",
     "NH_3",
     "PF_3",
     "ClO_3^{−}"
    ],
    "e": "SO_3 has 3 bonding domains and no lone pair on S → trigonal planar. NH_3, PF_3 and ClO_3^{−} each have a lone pair on the central atom → trigonal pyramidal."
   },
   {
    "sec": "s7",
    "q": "Balance with the smallest whole numbers: C_3H_7OH + O_2 → CO_2 + H_2O. What is the coefficient of O_2?",
    "o": [
     "9",
     "4.5",
     "5",
     "10"
    ],
    "e": "2 C_3H_7OH + 9 O_2 → 6 CO_2 + 8 H_2O. Check O: 2 + 18 = 20 on the left; 12 + 8 = 20 on the right. 4.5 works only before clearing the fraction; 10 forgets the O already in the alcohol."
   },
   {
    "sec": "s7",
    "q": "Aqueous Na_2CO_3 and aqueous BaCl_2 are mixed. What precipitate forms?",
    "o": [
     "BaCO_3",
     "NaCl",
     "Na_2Cl_2",
     "No precipitate forms"
    ],
    "e": "Swap partners: BaCO_3 and NaCl. Carbonates are insoluble except with Na^{+}, K^{+}, NH_4^{+}, so BaCO_3(s) forms; Na^{+} salts are always soluble."
   },
   {
    "sec": "s7",
    "q": "K_2SO_3(aq) + 2 HCl(aq) → 2 KCl(aq) + H_2O(l) + SO_2(g) is best classified as",
    "o": [
     "Double replacement (gas evolution)",
     "Single replacement",
     "Decomposition",
     "Combustion"
    ],
    "e": "The ions swap partners (K with Cl, H with SO_3); the H_2SO_3 formed breaks down into H_2O and SO_2 gas, the gas-evolution type of double replacement."
   },
   {
    "sec": "s7",
    "q": "Balance with the smallest whole numbers: Al + CuCl_2 → AlCl_3 + Cu. What is the sum of the coefficients?",
    "o": [
     "10",
     "4",
     "7",
     "9"
    ],
    "e": "2 Al + 3 CuCl_2 → 2 AlCl_3 + 3 Cu: Cl is 6 on each side. Sum = 2 + 3 + 2 + 3 = 10."
   },
   {
    "sec": "s6",
    "q": "A compound is 82.66% C and 17.34% H by mass, and its molar mass is 58.12 g/mol. What is its molecular formula? (C 12.01, H 1.008)",
    "o": [
     "C_4H_10",
     "C_2H_5",
     "C_3H_8",
     "C_4H_8"
    ],
    "e": "C: 82.66 ÷ 12.01 = 6.883 mol; H: 17.34 ÷ 1.008 = 17.20 mol; ratio 1 : 2.5 → empirical C_2H_5 (29.06 g/mol). 58.12 ÷ 29.06 = 2 → C_4H_10. C_2H_5 is only the empirical formula."
   },
   {
    "sec": "s6",
    "q": "How many hydrogen atoms are in 5.00 g of NH_3? (NH_3 17.03 g/mol; 6.022 × 10^{23} /mol)",
    "o": [
     "5.30 × 10^{23}",
     "1.77 × 10^{23}",
     "5.89 × 10^{22}",
     "8.85 × 10^{23}"
    ],
    "e": "5.00 ÷ 17.03 = 0.2936 mol NH_3 × 6.022 × 10^{23} = 1.768 × 10^{23} molecules × 3 H = 5.30 × 10^{23} H atoms. 1.77 × 10^{23} is molecules, not atoms."
   },
   {
    "sec": "s6",
    "q": "How many grams of oxygen are in 15.0 g of Al_2(SO_4)_3? (Al_2(SO_4)_3 342.17 g/mol, O 16.00)",
    "o": [
     "8.42 g",
     "0.701 g",
     "2.81 g",
     "6.58 g"
    ],
    "e": "Each formula unit has 3 × 4 = 12 O = 192.00 g per 342.17 g. 15.0 × 192.00 ÷ 342.17 = 8.42 g. Counting 4 O (ignoring the subscript 3 outside the parentheses) gives 2.81 g."
   },
   {
    "sec": "s8",
    "q": "N_2 + 3 H_2 → 2 NH_3 runs at 75.0% yield. What mass of H_2 is needed to actually collect 25.0 g NH_3? (NH_3 17.03, H_2 2.016 g/mol)",
    "o": [
     "5.92 g",
     "4.44 g",
     "3.33 g",
     "3.95 g"
    ],
    "e": "Theoretical NH_3 = 25.0 ÷ 0.750 = 33.3 g = 1.957 mol; × (3 ÷ 2) = 2.936 mol H_2; × 2.016 = 5.92 g. 4.44 g ignores the yield; 3.33 g multiplies by 0.750 instead of dividing."
   },
   {
    "sec": "s8",
    "q": "4 Al + 3 O_2 → 2 Al_2O_3. What mass of Al_2O_3 forms from 10.0 g Al and 10.0 g O_2? (Al 26.98, O_2 32.00, Al_2O_3 101.96 g/mol)",
    "o": [
     "18.9 g",
     "21.2 g",
     "37.8 g",
     "20.0 g"
    ],
    "e": "From Al: 10.0 ÷ 26.98 = 0.3706 mol × (2 ÷ 4) × 101.96 = 18.9 g. From O_2: 0.3125 mol × (2 ÷ 3) × 101.96 = 21.2 g. Al gives less, so Al is limiting: 18.9 g."
   },
   {
    "sec": "s8",
    "q": "2 H_2 + O_2 → 2 H_2O. 4.00 g H_2 reacts with 16.0 g O_2. What mass of the excess reactant remains? (H_2 2.016, O_2 32.00 g/mol)",
    "o": [
     "1.98 g H_2",
     "2.02 g H_2",
     "0 g",
     "8.00 g O_2"
    ],
    "e": "O_2: 16.0 ÷ 32.00 = 0.500 mol needs 1.000 mol H_2, but 4.00 ÷ 2.016 = 1.984 mol H_2 is present, so O_2 is limiting. H_2 used = 1.000 × 2.016 = 2.016 g; left = 4.00 − 2.016 = 1.98 g."
   },
   {
    "sec": "s12",
    "q": "H_2 is collected over water at 25 °C: 245 mL at a total pressure of 755 torr. Water's vapor pressure at 25 °C is 23.8 torr. How many moles of H_2 were collected? (R = 0.0821 L·atm/(mol·K), K = °C + 273.15)",
    "o": [
     "9.63 × 10^{−3} mol",
     "9.94 × 10^{−3} mol",
     "0.115 mol",
     "9.63 mol"
    ],
    "e": "H_2 pressure = 755 − 23.8 = 731.2 torr = 0.9621 atm. n = PV/RT = 0.9621 × 0.245 ÷ (0.0821 × 298.15) = 9.63 × 10^{−3} mol. 9.94 × 10^{−3} forgets to subtract water vapor; 9.63 leaves V in mL; 0.115 uses 25 K."
   },
   {
    "sec": "s12",
    "q": "A gas occupies 2.50 L at 25 °C and 1.20 atm. What is its volume at 75 °C and 0.950 atm? (K = °C + 273.15)",
    "o": [
     "3.69 L",
     "9.47 L",
     "2.31 L",
     "1.69 L"
    ],
    "e": "V_2 = 2.50 × (1.20 ÷ 0.950) × (348.15 ÷ 298.15) = 3.69 L. Using °C (75 ÷ 25) gives 9.47 L; flipping the pressure ratio gives 2.31 L."
   },
   {
    "sec": "s12",
    "q": "A 1.25 g sample of gas occupies 0.750 L at 27 °C and 745 torr. What is its molar mass? (R = 0.0821 L·atm/(mol·K), K = °C + 273.15)",
    "o": [
     "41.9 g/mol",
     "3.77 g/mol",
     "0.0551 g/mol",
     "0.0298 g/mol"
    ],
    "e": "P = 745 ÷ 760 = 0.9803 atm; n = 0.9803 × 0.750 ÷ (0.0821 × 300.15) = 0.02983 mol. M = 1.25 ÷ 0.02983 = 41.9 g/mol. 3.77 uses 27 K; 0.0551 leaves P in torr; 0.0298 is n, not M."
   },
   {
    "sec": "s12",
    "q": "Air bags inflate by 2 NaN_3(s) → 2 Na(s) + 3 N_2(g). What volume of N_2 at STP comes from 5.00 g NaN_3? (NaN_3 65.02 g/mol; 22.4 L/mol at STP)",
    "o": [
     "2.58 L",
     "1.72 L",
     "1.15 L",
     "3.87 L"
    ],
    "e": "5.00 ÷ 65.02 = 0.07690 mol NaN_3 × (3 ÷ 2) = 0.1153 mol N_2 × 22.4 = 2.58 L. Ignoring the mole ratio gives 1.72 L; flipping it gives 1.15 L."
   },
   {
    "sec": "s12",
    "q": "A tire is at 32.0 psi at 15 °C. Its volume stays constant as it warms to 45 °C. What is the new pressure? (K = °C + 273.15)",
    "o": [
     "35.3 psi",
     "96.0 psi",
     "29.0 psi",
     "32.0 psi"
    ],
    "e": "Gay-Lussac: P_2 = 32.0 × (318.15 ÷ 288.15) = 35.3 psi. Using Celsius (45 ÷ 15) gives an impossible tripling to 96.0 psi."
   },
   {
    "sec": "s12",
    "q": "A gas sample occupies 3.60 L at 640. mmHg. What volume does it occupy at 1.50 atm, at constant temperature? (1 atm = 760 mmHg)",
    "o": [
     "2.02 L",
     "1.54 × 10^{3} L",
     "6.41 L",
     "1.78 L"
    ],
    "e": "Convert first: 1.50 atm = 1140 mmHg. V_2 = 3.60 × 640. ÷ 1140 = 2.02 L. Mixing units (640 ÷ 1.50) gives 1.54 × 10^{3} L; inverting the ratio gives 6.41 L."
   },
   {
    "sec": "s13",
    "q": "30.0 mL of 0.150 M AgNO_3 is mixed with 20.0 mL of 0.100 M Na_2CrO_4. 2 AgNO_3 + Na_2CrO_4 → Ag_2CrO_4(s) + 2 NaNO_3. What mass of Ag_2CrO_4 (331.73 g/mol) precipitates?",
    "o": [
     "0.663 g",
     "0.746 g",
     "1.49 g",
     "0.332 g"
    ],
    "e": "AgNO_3: 0.0300 × 0.150 = 0.00450 mol → ÷ 2 = 0.00225 mol product. Na_2CrO_4: 0.0200 × 0.100 = 0.00200 mol → 0.00200 mol product. Na_2CrO_4 makes less product, so it is limiting; 0.746 g wrongly uses AgNO_3 and 1.49 g ignores the 2 : 1 ratio: 0.00200 × 331.73 = 0.663 g."
   },
   {
    "sec": "s13",
    "q": "How much water must be added to 75.0 mL of 4.00 M HNO_3 to dilute it to 1.20 M?",
    "o": [
     "175 mL",
     "250. mL",
     "22.5 mL",
     "52.5 mL"
    ],
    "e": "M_1V_1 = M_2V_2: V_2 = 4.00 × 75.0 ÷ 1.20 = 250. mL total. Water added = 250. − 75.0 = 175 mL. 250. mL is the final volume, not the water added."
   },
   {
    "sec": "s14",
    "q": "In H_2PO_4^{−} + NH_3 ⇌ HPO_4^{2−} + NH_4^{+}, which is a conjugate acid–base pair?",
    "o": [
     "H_2PO_4^{−} and HPO_4^{2−}",
     "H_2PO_4^{−} and NH_4^{+}",
     "NH_3 and HPO_4^{2−}",
     "H_2PO_4^{−} and NH_3"
    ],
    "e": "A conjugate pair differs by exactly one H^{+}. H_2PO_4^{−} loses H^{+} to become HPO_4^{2−} (the other pair is NH_3/NH_4^{+}). Two acids or two bases are never a conjugate pair."
   },
   {
    "sec": "s14",
    "q": "A solution has [OH^{−}] = 3.6 × 10^{−4} M. What is its pH, with correct sig figs?",
    "o": [
     "10.56",
     "3.44",
     "10.6",
     "10.556"
    ],
    "e": "pOH = −log(3.6 × 10^{−4}) = 3.44; pH = 14.00 − 3.44 = 10.56. Two sig figs in the concentration → two decimal places in pH. 3.44 is pOH, not pH."
   },
   {
    "sec": "s14",
    "q": "22.4 mL of 0.150 M NaOH exactly neutralizes 15.0 mL of H_2SO_4. H_2SO_4 + 2 NaOH → Na_2SO_4 + 2 H_2O. What is the molarity of the H_2SO_4?",
    "o": [
     "0.112 M",
     "0.224 M",
     "0.100 M",
     "0.0560 M"
    ],
    "e": "mol NaOH = 0.0224 × 0.150 = 0.00336 mol; mol H_2SO_4 = 0.00336 ÷ 2 = 0.00168 mol; M = 0.00168 ÷ 0.0150 L = 0.112 M. Skipping the 1 : 2 ratio gives 0.224 M."
   }
  ]
 }
];
