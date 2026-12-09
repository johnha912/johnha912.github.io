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
 }
];
