/* CHEM 30A final review content. Generated from /home/claude/course/out/*.json.
   Markup: _2 -> subscript digits, _{x} -> subscript, ^{x} -> superscript.
   In each question the FIRST option is the correct one; the page shuffles them. */
window.CHEM = [
 {
  "id": "s1",
  "n": "1",
  "ch": "Ch. 2",
  "title": "Measurement & Significant Figures",
  "tag": "SI units & prefixes · scientific notation · sig figs · dimensional analysis · density · temperature · precision vs accuracy",
  "weight": "Final: ~5 of 50",
  "concepts": [
   "<b>SI base units</b>: meter (m) for length, kilogram (kg) for mass, second (s) for time, kelvin (K, never \"k\" or \"°K\") for temperature. Volume is derived: 1 mL = 1 cm^{3}, 1 L = 1000 mL. Miles, inches and pounds are <i>not</i> SI.",
   "<b>Prefixes</b> multiply the unit: mega (M) 10^{6}, kilo (k) 10^{3}, deci (d) 10^{−1}, centi (c) 10^{−2}, milli (m) 10^{−3}, micro (μ) 10^{−6}, nano (n) 10^{−9}. Example: 1 km = 10^{3} m, 1 m = 10^{6} μm.",
   "<b>Scientific notation</b>: a number from 1 up to (not including) 10 times a power of 10. Moving the decimal left makes the exponent bigger (45,000 = 4.5×10^{4}); moving it right makes it negative (0.00752 = 7.52×10^{−3}).",
   "<b>Counting sig figs</b>: nonzero digits always count; zeros between nonzeros count (1005 → 4); leading zeros never count (0.0045 → 2); trailing zeros count only if there is a decimal point (120.00 → 5, 8.00×10^{2} → 3). Exact numbers (counted items, defined conversions like 1 in = 2.54 cm) have unlimited sig figs.",
   "<b>× and ÷ rule</b>: the answer keeps the <i>fewest sig figs</i> of any factor (5.8003 × 20.0 = 116, 3 sf). <b>+ and − rule</b>: the answer keeps the <i>fewest decimal places</i> (486 − 421.23 = 65). In mixed problems, apply the + / − rule first, then × / ÷.",
   "<b>Rounding</b>: look at the first digit you drop; 5 or more rounds up, less than 5 leaves the last kept digit alone. Round only at the end of a calculation.",
   "<b>Dimensional analysis</b>: multiply by conversion factors written so the unwanted unit cancels (given unit on the bottom). For squared or cubed units, square or cube the whole factor: 1 m^{2} = (100 cm)^{2} = 10^{4} cm^{2}; 1 in^{3} = (2.54 cm)^{3} = 16.4 cm^{3}.",
   "<b>Density</b> d = m/V (g/mL for liquids, g/cm^{3} for solids). Rearrange: m = d × V, V = m/d. A denser object sinks in a less dense liquid.",
   "<b>Temperature</b>: K = °C + 273.15 (some keys use 273); °F = 1.8 × °C + 32; °C = (°F − 32)/1.8. Adding 273.15 is a + / − step, so the answer keeps the decimal places of the °C value.",
   "<b>Precision vs accuracy</b>: precision = how close repeated measurements are to each other; accuracy = how close they are to the true value. Results can be precise but not accurate (a mis-calibrated scale)."
  ],
  "formulas": [
   "d = m / V   →   m = d × V,   V = m / d",
   "K = °C + 273.15;   °F = 1.8(°C) + 32;   °C = (°F − 32) / 1.8",
   "M 10^{6} · k 10^{3} · c 10^{−2} · m 10^{−3} · μ 10^{−6} · n 10^{−9}",
   "1 in = 2.54 cm (exact);   1 mL = 1 cm^{3};   1 L = 1000 mL",
   "× / ÷ → fewest sig figs;   + / − → fewest decimal places"
  ],
  "traps": [
   "Using the decimal-place rule for multiplication (or the sig-fig rule for addition). Ask first: am I adding or multiplying?",
   "Forgetting to square or cube a conversion factor: 1 m^{2} is 10^{4} cm^{2}, not 100 cm^{2}.",
   "Counting leading zeros (0.0045060 has 5 sf, not 8) or ignoring trailing zeros after a decimal point (120.00 has 5).",
   "Flipping a conversion factor so units do not cancel, e.g. dividing by density when you need mass (m = d × V).",
   "Writing the kelvin symbol as k or °K, or subtracting 273 when going from °C to K."
  ],
  "examples": [
   {
    "q": "Calculate 3.4521 × 2.10 and report the correct number of significant figures.",
    "a": "Calculator: 7.24941. Factors have 5 sf and 3 sf, so keep 3 sf: <b>7.25</b>."
   },
   {
    "q": "Add 12.50 g + 3.1 g + 0.258 g.",
    "a": "Sum = 15.858 g. Fewest decimal places is 3.1 (one decimal), so round to one decimal: <b>15.9 g</b>."
   },
   {
    "q": "Convert 2.45 Mm to centimeters.",
    "a": "2.45 Mm × (10^{6} m / 1 Mm) × (100 cm / 1 m) = 2.45×10^{8} cm. Three sf kept: <b>2.45×10^{8} cm</b>."
   },
   {
    "q": "A 25.0 mL sample of a liquid has a mass of 19.7 g. What is its density?",
    "a": "d = m/V = 19.7 g ÷ 25.0 mL = 0.788 g/mL (3 sf)."
   },
   {
    "q": "A 1.50 kg sample of ethanol (d = 0.789 g/mL) occupies what volume?",
    "a": "1.50 kg = 1500 g. V = m/d = 1500 g ÷ 0.789 g/mL = 1901 mL → 3 sf: <b>1.90×10^{3} mL</b>."
   },
   {
    "q": "Convert 25.0 °C to kelvin and 98.6 °F to °C.",
    "a": "K = 25.0 + 273.15 = 298.15 → one decimal place: <b>298.2 K</b>. °C = (98.6 − 32)/1.8 = 66.6/1.8 = <b>37.0 °C</b>."
   }
  ],
  "focus": [
   "0:00-0:50 — Memorize the prefix ladder (M, k, c, m, μ, n) and the four sig-fig counting rules; write 10 numbers like 0.004050 and 8.00×10^{2} and count their sig figs.",
   "0:50-2:00 — Rework the six examples by hand, saying the rule out loud each time (× ÷ fewest sf, + − fewest decimals); add two squared/cubed unit conversions (m^{2} → cm^{2}, cm^{3} → in^{3}).",
   "2:00-3:10 — From scratch: five density problems (solve for d, m and V), three temperature conversions in each direction, and five mixed sig-fig calculations including one with subtraction then division.",
   "3:10-4:00 — Take the 10-question quiz cold, then log every miss by type (wrong rule, unit not cancelled, forgot to cube, °C/K slip) and redo those items."
  ],
  "quiz": [
   {
    "q": "How many significant figures are in 0.004050?",
    "o": [
     "4",
     "3",
     "6",
     "7"
    ],
    "e": "Leading zeros never count; 4, 0, 5 and the trailing zero after the decimal point count: 4 sf."
   },
   {
    "q": "Calculate 6.022 × 3.1 and report the correct number of significant figures.",
    "o": [
     "19",
     "18.67",
     "18.7",
     "18.668"
    ],
    "e": "6.022 × 3.1 = 18.6682; 3.1 has only 2 sf, so the answer is 19."
   },
   {
    "q": "Calculate 25.312 − 4.1 and report the correct number of significant figures.",
    "o": [
     "21.2",
     "21.21",
     "21",
     "21.212"
    ],
    "e": "25.312 − 4.1 = 21.212; for subtraction keep the fewest decimal places (one, from 4.1): 21.2."
   },
   {
    "q": "Which is 0.000752 written in correct scientific notation?",
    "o": [
     "7.52×10^{−4}",
     "7.52×10^{4}",
     "7.52×10^{−3}",
     "7.52×10^{−5}"
    ],
    "e": "Move the decimal 4 places right to get 7.52, so the exponent is −4."
   },
   {
    "q": "Convert 3.25 km to centimeters.",
    "o": [
     "3.25×10^{5} cm",
     "3.25×10^{3} cm",
     "3.25×10^{2} cm",
     "3.25×10^{−5} cm"
    ],
    "e": "3.25 km × 1000 m/km × 100 cm/m = 3.25×10^{5} cm."
   },
   {
    "q": "A metal block has a mass of 54.0 g and a volume of 20.0 cm^{3}. What is its density?",
    "o": [
     "2.70 g/cm^{3}",
     "0.370 g/cm^{3}",
     "1.08×10^{3} g/cm^{3}",
     "2.7 g/cm^{3}"
    ],
    "e": "d = m/V = 54.0 ÷ 20.0 = 2.70 g/cm^{3}; both values have 3 sf, so keep the trailing zero."
   },
   {
    "q": "Convert 35.0 °C to kelvin (K = °C + 273.15).",
    "o": [
     "308.2 K",
     "238.2 K",
     "95.0 K",
     "308 k"
    ],
    "e": "35.0 + 273.15 = 308.15; addition keeps one decimal place (from 35.0): 308.2 K."
   },
   {
    "q": "Convert 68.0 °F to degrees Celsius.",
    "o": [
     "20.0 °C",
     "64.8 °C",
     "154 °C",
     "37.8 °C"
    ],
    "e": "°C = (68.0 − 32)/1.8 = 36.0/1.8 = 20.0 °C."
   },
   {
    "q": "A student weighs a 10.00 g standard three times and gets 10.52 g, 10.51 g and 10.53 g. The results are:",
    "o": [
     "precise but not accurate",
     "accurate but not precise",
     "both precise and accurate",
     "neither precise nor accurate"
    ],
    "e": "The readings agree closely with each other (precise) but are all about 0.5 g away from the true 10.00 g (not accurate)."
   },
   {
    "q": "Which metric prefix means 10^{−6}?",
    "o": [
     "micro (μ)",
     "milli (m)",
     "nano (n)",
     "mega (M)"
    ],
    "e": "micro = 10^{−6}; milli = 10^{−3}, nano = 10^{−9}, mega = 10^{6}."
   }
  ],
  "exam": [
   {
    "q": "Convert 2.50 m^{2} to cm^{2}.",
    "o": [
     "2.50×10^{4} cm^{2}",
     "2.50×10^{2} cm^{2}",
     "2.50×10^{6} cm^{2}",
     "2.50×10^{−4} cm^{2}"
    ],
    "e": "1 m^{2} = (100 cm)^{2} = 10^{4} cm^{2}, so 2.50 m^{2} = 2.50×10^{4} cm^{2}."
   },
   {
    "q": "Round 0.0352849 to three significant figures.",
    "o": [
     "0.0353",
     "0.035",
     "0.03528",
     "0.0352"
    ],
    "e": "The first three sf are 3, 5, 2; the next digit is 8 (≥ 5), so round up to 0.0353."
   },
   {
    "q": "Calculate (12.68 − 11.4) ÷ 2.115 and report the correct number of significant figures.",
    "o": [
     "0.61",
     "0.605",
     "0.6052",
     "0.6"
    ],
    "e": "12.68 − 11.4 = 1.28 → one decimal place gives 1.3 (2 sf); 1.28 ÷ 2.115 = 0.605, reported to 2 sf: 0.61."
   },
   {
    "q": "Which unit is NOT a metric (SI) unit?",
    "o": [
     "inch",
     "kelvin",
     "meter",
     "kilogram"
    ],
    "e": "The inch is an English unit; kelvin, meter and kilogram are SI base units."
   },
   {
    "q": "What volume does 1.50 kg of ethanol occupy? (density = 0.789 g/mL)",
    "o": [
     "1.90×10^{3} mL",
     "1.18×10^{3} mL",
     "1.90 mL",
     "0.526 mL"
    ],
    "e": "V = m/d = 1500 g ÷ 0.789 g/mL = 1901 mL = 1.90×10^{3} mL (multiplying instead gives 1.18×10^{3})."
   },
   {
    "q": "A cube has a volume of 15.0 cm^{3}. What is its volume in cubic inches? (1 in = 2.54 cm)",
    "o": [
     "0.915 in^{3}",
     "5.91 in^{3}",
     "38.1 in^{3}",
     "246 in^{3}"
    ],
    "e": "1 in^{3} = (2.54)^{3} cm^{3} = 16.39 cm^{3}; 15.0 ÷ 16.39 = 0.915 in^{3}. Dividing by 2.54 only once gives 5.91."
   }
  ]
 },
 {
  "id": "s2",
  "n": "2",
  "ch": "Ch. 1 & 3",
  "title": "Matter: Classification & Changes",
  "tag": "states & phase changes · element / compound / mixture · homogeneous vs heterogeneous · physical vs chemical · separation methods",
  "weight": "Final: ~4 of 50",
  "concepts": [
   "<b>Matter</b> is anything that has mass and takes up space. Light, heat, sound and energy are <i>not</i> matter.",
   "<b>States</b>: solid (definite shape and volume), liquid (definite volume, takes the shape of its container), gas (no definite shape or volume, compressible).",
   "<b>Phase changes</b>: melting (s → l), freezing (l → s), vaporization/boiling (l → g), condensation (g → l), sublimation (s → g, dry ice), deposition (g → s, frost). Phase changes are physical changes.",
   "<b>Pure substances</b> have fixed composition. An <b>element</b> has one kind of atom (Cu, O_2, Hg). A <b>compound</b> has two or more elements chemically combined in a fixed ratio (H_2O, NaCl, CO_2); it can be broken down only by a chemical change. Note Co (cobalt) is an element but CO is a compound.",
   "<b>Mixtures</b> are physical combinations with variable composition. <b>Homogeneous</b> (a solution) is uniform throughout: salt water, air, brass, vinegar. <b>Heterogeneous</b> has visibly different parts: sand in water, granite, chocolate chip cookie, oil and water.",
   "<b>Physical property</b>: observed without changing identity (color, density, melting point, boiling point, solubility). <b>Chemical property</b>: how a substance reacts (flammability, reacts with acid, tarnishes, rusts).",
   "<b>Physical change</b>: form changes, identity does not (melting, dissolving, cutting, boiling). <b>Chemical change</b>: new substance forms; clues are gas bubbles, color change, heat or light given off, a precipitate (burning, rusting, cooking, digesting).",
   "<b>Separating mixtures</b> uses physical differences: filtration (solid from liquid, sand from water), distillation or evaporation (dissolved solid or liquids with different boiling points, salt from salt water), decanting (pour off a liquid), a magnet (iron filings).",
   "<b>Law vs theory</b> (light): a law summarizes <i>what</i> happens (conservation of mass); a theory explains <i>why</i> it happens (atomic theory)."
  ],
  "formulas": [
   "Matter → pure substance (element, compound) or mixture (homogeneous, heterogeneous)",
   "s → l melting · l → s freezing · l → g vaporization · g → l condensation",
   "s → g sublimation · g → s deposition",
   "Chemical change clues: gas, color change, heat/light, precipitate"
  ],
  "traps": [
   "Calling a homogeneous mixture (salt water, air, brass) a compound because it looks uniform. If its composition can vary, it is a mixture.",
   "Treating dissolving or boiling as chemical changes. The substance keeps its identity, so they are physical.",
   "Mixing up sublimation (solid → gas) and deposition (gas → solid).",
   "Using filtration for a dissolved solid. Salt passes through filter paper; use evaporation or distillation.",
   "Calling diatomic O_2 or N_2 a compound. It is one kind of atom, so it is an element."
  ],
  "examples": [
   {
    "q": "Classify each: (a) brass, (b) carbon dioxide, (c) mercury, (d) Italian salad dressing.",
    "a": "(a) Homogeneous mixture (an alloy of Cu and Zn, uniform). (b) Compound (C and O chemically combined, CO_2). (c) Element (Hg). (d) Heterogeneous mixture (oil, vinegar and herbs separate)."
   },
   {
    "q": "Physical or chemical change: (a) ice melting, (b) wood burning, (c) sugar dissolving in tea, (d) milk souring?",
    "a": "(a) Physical (phase change). (b) Chemical (new substances, heat and light). (c) Physical (sugar is still sugar). (d) Chemical (new substances, sour smell)."
   },
   {
    "q": "Physical or chemical property: (a) copper conducts electricity, (b) gasoline is flammable, (c) water boils at 100 °C, (d) iron rusts in moist air?",
    "a": "(a) Physical. (b) Chemical (describes how it reacts). (c) Physical. (d) Chemical."
   },
   {
    "q": "Name each phase change: dry ice disappearing into a fog; frost forming on a window; dew forming on grass.",
    "a": "Dry ice: solid → gas = <b>sublimation</b>. Frost: gas → solid = <b>deposition</b>. Dew: gas → liquid = <b>condensation</b>."
   },
   {
    "q": "How would you separate (a) sand from water and (b) salt from salt water?",
    "a": "(a) Filtration: the sand stays on the filter paper. (b) Evaporation or distillation: water boils off and the dissolved salt remains."
   }
  ],
  "focus": [
   "0:00-0:50 — Draw the classification tree (matter → pure substance / mixture → element, compound / homogeneous, heterogeneous) and the six phase-change arrows from memory.",
   "0:50-2:00 — Work the five examples, then sort 20 everyday items (air, steel, Hg, NaCl, granite, O_2, soda, sand in water...) into element, compound, homogeneous or heterogeneous.",
   "2:00-3:10 — From scratch: label 15 changes and 10 properties as physical or chemical, giving the clue each time; name the separation method for five mixtures.",
   "3:10-4:00 — Take the quiz cold and log each miss as a classification, phase-name or physical/chemical mix-up; reread that concept bullet and redo the item."
  ],
  "quiz": [
   {
    "q": "Which of the following is a compound?",
    "o": [
     "water, H_2O",
     "oxygen gas, O_2",
     "salt water",
     "brass"
    ],
    "e": "H_2O has two elements chemically combined in a fixed ratio. O_2 is an element; salt water and brass are homogeneous mixtures."
   },
   {
    "q": "Which of the following is a heterogeneous mixture?",
    "o": [
     "sand in water",
     "sugar dissolved in water",
     "air",
     "copper wire"
    ],
    "e": "Sand and water have visibly different parts. Sugar water and air are uniform (homogeneous); copper is an element."
   },
   {
    "q": "Which of the following is a chemical change?",
    "o": [
     "an iron nail rusting",
     "ice melting",
     "sugar dissolving in water",
     "chopping wood"
    ],
    "e": "Rusting forms a new substance (iron oxide); the others change only form or state."
   },
   {
    "q": "Which of the following is a physical property?",
    "o": [
     "water boils at 100 °C",
     "gasoline is flammable",
     "iron reacts with acid",
     "silver tarnishes in air"
    ],
    "e": "A boiling point can be measured without changing the substance; the others describe how a substance reacts."
   },
   {
    "q": "Frost forming directly from water vapor on a cold window is called:",
    "o": [
     "deposition",
     "sublimation",
     "condensation",
     "freezing"
    ],
    "e": "Gas → solid is deposition. Sublimation is the reverse (solid → gas)."
   },
   {
    "q": "Dry ice (solid CO_2) turning directly into a gas is called:",
    "o": [
     "sublimation",
     "deposition",
     "vaporization",
     "melting"
    ],
    "e": "Solid → gas without passing through a liquid is sublimation."
   },
   {
    "q": "Which method separates dissolved salt from salt water?",
    "o": [
     "distillation",
     "filtration",
     "decanting",
     "using a magnet"
    ],
    "e": "Dissolved salt passes through filter paper; boiling off the water (distillation) leaves the salt behind."
   },
   {
    "q": "Which state of matter has a definite volume but takes the shape of its container?",
    "o": [
     "liquid",
     "solid",
     "gas",
     "all three states"
    ],
    "e": "Liquids keep a fixed volume but flow to fill the container's shape; gases have neither a fixed shape nor a fixed volume."
   },
   {
    "q": "How is CO (not Co) best classified?",
    "o": [
     "a compound of carbon and oxygen",
     "the element cobalt",
     "a homogeneous mixture",
     "a heterogeneous mixture"
    ],
    "e": "Two capital letters mean two elements: carbon monoxide is a compound. Co with a lowercase o is the element cobalt."
   },
   {
    "q": "A sample has the same composition throughout, but its composition can vary from sample to sample, and it can be separated by physical means. It is:",
    "o": [
     "a homogeneous mixture",
     "an element",
     "a compound",
     "a heterogeneous mixture"
    ],
    "e": "Uniform but variable in composition and physically separable describes a solution, a homogeneous mixture."
   }
  ],
  "exam": [
   {
    "q": "Water vapor turning into liquid droplets on a cold glass is called:",
    "o": [
     "condensation",
     "vaporization",
     "deposition",
     "sublimation"
    ],
    "e": "Gas → liquid is condensation."
   },
   {
    "q": "Which method is best for separating sand from water?",
    "o": [
     "filtration",
     "distillation",
     "evaporation only",
     "using a magnet"
    ],
    "e": "Sand is an undissolved solid, so it stays on filter paper while the water passes through."
   },
   {
    "q": "Which of the following is a chemical property?",
    "o": [
     "flammability of gasoline",
     "density of aluminum",
     "color of copper",
     "melting point of ice"
    ],
    "e": "Flammability describes how a substance reacts (burns); the others are measured without changing the substance."
   },
   {
    "q": "Which of the following is NOT matter?",
    "o": [
     "light",
     "air",
     "water vapor",
     "dust"
    ],
    "e": "Matter has mass and takes up space; light is energy."
   },
   {
    "q": "Which of the following is a physical change?",
    "o": [
     "dry ice subliming",
     "burning a match",
     "baking a cake",
     "digesting food"
    ],
    "e": "Sublimation only changes state (CO_2 stays CO_2); the others form new substances."
   },
   {
    "q": "Which statement best describes the difference between a scientific law and a theory?",
    "o": [
     "A law summarizes observed behavior; a theory explains why it happens.",
     "A law is a theory that has been proven true.",
     "A theory summarizes data; a law explains the data.",
     "Laws can change, but theories never change."
    ],
    "e": "A law (like conservation of mass) describes what happens; a theory (like atomic theory) proposes an explanation, and theories can be revised."
   }
  ]
 },
 {
  "id": "s3",
  "n": "3",
  "ch": "Ch. 4",
  "title": "Atoms, Isotopes, Ions & the Periodic Table",
  "tag": "Dalton · Thomson · Rutherford · p/n/e · Z and A · isotopes · average atomic mass · ions · groups & periods · metals/nonmetals/metalloids",
  "weight": "Final: ~5 of 50",
  "concepts": [
   "<b>Dalton's atomic theory</b>: elements are made of tiny atoms; atoms of one element are identical in mass and properties; atoms combine in simple whole-number ratios; atoms are rearranged, not created or destroyed, in reactions. It did <i>not</i> include subatomic particles or isotopes.",
   "<b>Thomson</b> discovered the electron (cathode-ray tube) and proposed the plum-pudding model. <b>Rutherford</b>'s gold-foil experiment showed most of the atom is empty space with a tiny, dense, positive <b>nucleus</b>.",
   "<b>Subatomic particles</b>: proton (+1, about 1 amu, in nucleus), neutron (0, about 1 amu, in nucleus), electron (−1, about 0 amu, outside nucleus).",
   "<b>Atomic number Z</b> = number of protons; it identifies the element (Z = 20 is always calcium). <b>Mass number A</b> = protons + neutrons, so neutrons = A − Z.",
   "<b>Isotopes</b> are atoms of the same element (same Z) with different numbers of neutrons (different A). Nuclear symbol: ^{A}_{Z}X, e.g. ^{37}_{17}Cl, also written Cl-37.",
   "<b>Average atomic mass</b> (on the periodic table) = Σ(fraction × isotope mass). Use fractions (69.15% → 0.6915). The answer lies closer to the most abundant isotope.",
   "<b>Ions</b>: protons never change; electrons do. Cation = lost electrons, positive (Mg → Mg^{2+}: 12 p, 10 e). Anion = gained electrons, negative (S → S^{2−}: 16 p, 18 e). Electrons = Z − charge.",
   "<b>Periodic table</b>: columns are <b>groups</b> (similar properties), rows are <b>periods</b>. Families: group 1 alkali metals, group 2 alkaline earth metals, group 17 halogens, group 18 noble gases. Groups 1, 2, 13-18 are main-group elements; groups 3-12 are transition metals.",
   "<b>Metals</b> (left of the staircase) are shiny, conduct and tend to lose electrons; <b>nonmetals</b> (upper right, plus H) tend to gain electrons; <b>metalloids</b> sit along the staircase: B, Si, Ge, As, Sb, Te."
  ],
  "formulas": [
   "Z = protons;   A = protons + neutrons;   neutrons = A − Z",
   "electrons in an ion = Z − charge   (Fe^{2+}: 26 − 2 = 24;  F^{−}: 9 + 1 = 10)",
   "Average atomic mass = Σ (fractional abundance × isotope mass)",
   "Nuclear symbol ^{A}_{Z}X^{charge}"
  ],
  "traps": [
   "Using the mass number (or the periodic-table mass) as the number of protons. Protons = Z only.",
   "Changing the proton number when forming an ion. Only electrons change.",
   "Getting the electron count backwards: a 2+ ion has 2 <i>fewer</i> electrons, a 2− ion has 2 <i>more</i>.",
   "Averaging isotope masses without weighting by abundance, or using 69.15 instead of 0.6915.",
   "Mixing groups (columns) and periods (rows)."
  ],
  "examples": [
   {
    "q": "How many protons, neutrons and electrons are in ^{56}Fe^{2+} (Z = 26)?",
    "a": "Protons = 26. Neutrons = 56 − 26 = 30. Electrons = 26 − 2 = 24."
   },
   {
    "q": "How many protons, neutrons and electrons are in ^{32}S^{2−} (Z = 16)?",
    "a": "Protons = 16, neutrons = 32 − 16 = 16, electrons = 16 + 2 = 18."
   },
   {
    "q": "Copper has two isotopes: Cu-63 (62.93 amu, 69.15%) and Cu-65 (64.93 amu, 30.85%). Calculate the average atomic mass.",
    "a": "0.6915 × 62.93 + 0.3085 × 64.93 = 43.52 + 20.03 = <b>63.55 amu</b> (closer to Cu-63, the more abundant isotope)."
   },
   {
    "q": "Write the nuclear symbol for an atom with 35 protons and 45 neutrons.",
    "a": "Z = 35 is bromine; A = 35 + 45 = 80: ^{80}_{35}Br."
   },
   {
    "q": "An ion has 13 protons and 10 electrons. Identify it.",
    "a": "Z = 13 is aluminum; charge = 13 − 10 = +3: <b>Al^{3+}</b>."
   },
   {
    "q": "Classify Si, Fe, Ba and Br as metal, nonmetal or metalloid and give the family where one exists.",
    "a": "Si: metalloid. Fe: metal, transition metal. Ba: metal, alkaline earth metal (group 2). Br: nonmetal, halogen (group 17)."
   }
  ],
  "focus": [
   "0:00-0:50 — Learn the three atomic models with one key fact each, the p/n/e table, and Z/A/neutrons/electron rules; memorize the six metalloids and the four family names.",
   "0:50-2:00 — Rework the six examples, then fill a p/n/e table for 10 atoms and ions (^{41}K, ^{19}F^{−}, ^{27}Al^{3+}, ^{79}Se^{2−}...).",
   "2:00-3:10 — From scratch: three average-atomic-mass problems (Ne, Ga, Mg), five 'identify the ion from p and e' items, and locate 10 elements by group, period and type.",
   "3:10-4:00 — Take the quiz cold; log each miss (protons vs mass number, electron sign, abundance weighting, table location) and redo it."
  ],
  "quiz": [
   {
    "q": "How many neutrons are in an atom of chlorine-37? (Z = 17)",
    "o": [
     "20",
     "17",
     "37",
     "54"
    ],
    "e": "neutrons = A − Z = 37 − 17 = 20."
   },
   {
    "q": "How many electrons are in ^{52}Cr^{3+}? (Z = 24)",
    "o": [
     "21",
     "24",
     "27",
     "28"
    ],
    "e": "A 3+ ion has lost 3 electrons: 24 − 3 = 21. (28 is the neutron count.)"
   },
   {
    "q": "How many protons, neutrons and electrons are in ^{32}S^{2−}? (Z = 16)",
    "o": [
     "16 p, 16 n, 18 e",
     "16 p, 16 n, 14 e",
     "16 p, 18 n, 16 e",
     "18 p, 16 n, 16 e"
    ],
    "e": "p = 16, n = 32 − 16 = 16, e = 16 + 2 = 18 (an anion gains electrons)."
   },
   {
    "q": "Copper has two isotopes: Cu-63 (62.93 amu, 69.15%) and Cu-65 (64.93 amu, 30.85%). What is the average atomic mass of copper?",
    "o": [
     "63.55 amu",
     "63.93 amu",
     "64.93 amu",
     "62.93 amu"
    ],
    "e": "0.6915 × 62.93 + 0.3085 × 64.93 = 63.55 amu; 63.93 is the unweighted average."
   },
   {
    "q": "Which element has atomic number 20?",
    "o": [
     "calcium",
     "neon",
     "argon",
     "zirconium"
    ],
    "e": "Z = number of protons = 20 identifies calcium. Neon has a mass near 20, but its Z is 10."
   },
   {
    "q": "Rutherford's gold-foil experiment showed that an atom:",
    "o": [
     "has a tiny, dense, positively charged nucleus",
     "is a sphere of positive charge with electrons embedded in it",
     "is an indivisible solid particle",
     "has electrons in fixed circular orbits"
    ],
    "e": "Most alpha particles passed through, but a few bounced back, so the positive mass is packed into a tiny nucleus."
   },
   {
    "q": "An ion has 12 protons and 10 electrons. Which ion is it?",
    "o": [
     "Mg^{2+}",
     "Mg^{2−}",
     "Ne^{2+}",
     "Ca^{2+}"
    ],
    "e": "Z = 12 is magnesium; 12 − 10 = +2 charge."
   },
   {
    "q": "Which element is a halogen?",
    "o": [
     "bromine",
     "barium",
     "sulfur",
     "neon"
    ],
    "e": "Halogens are group 17 (F, Cl, Br, I). Ba is an alkaline earth metal, S is group 16, Ne is a noble gas."
   },
   {
    "q": "Which element is a metalloid?",
    "o": [
     "silicon",
     "aluminum",
     "phosphorus",
     "carbon"
    ],
    "e": "Si lies on the metal–nonmetal staircase. Al is a metal; P and C are nonmetals."
   },
   {
    "q": "Isotopes of the same element differ in their number of:",
    "o": [
     "neutrons",
     "protons",
     "electrons in the neutral atom",
     "atomic number"
    ],
    "e": "Isotopes share Z (protons) but have different mass numbers because of different neutron counts."
   }
  ],
  "exam": [
   {
    "q": "Gallium has two isotopes: Ga-69 (68.926 amu, 60.11%) and Ga-71 (70.925 amu, 39.89%). What is the average atomic mass of gallium?",
    "o": [
     "69.72 amu",
     "69.93 amu",
     "70.13 amu",
     "70.00 amu"
    ],
    "e": "0.6011 × 68.926 + 0.3989 × 70.925 = 69.72 amu. Swapping the abundances gives 70.13; the plain average is 69.93."
   },
   {
    "q": "Which nuclear symbol represents an atom with 35 protons and 45 neutrons?",
    "o": [
     "^{80}_{35}Br",
     "^{45}_{35}Br",
     "^{80}_{45}Rh",
     "^{35}_{80}Br"
    ],
    "e": "Z = 35 (bromine) goes at the bottom; A = 35 + 45 = 80 goes at the top."
   },
   {
    "q": "Which element is a transition metal?",
    "o": [
     "iron",
     "calcium",
     "aluminum",
     "potassium"
    ],
    "e": "Fe is in groups 3-12 (the d block); Ca, Al and K are main-group metals."
   },
   {
    "q": "Which statement was NOT part of Dalton's atomic theory?",
    "o": [
     "Atoms of the same element can have different masses (isotopes).",
     "Elements are composed of tiny particles called atoms.",
     "Atoms combine in simple whole-number ratios to form compounds.",
     "Atoms are not created or destroyed in chemical reactions."
    ],
    "e": "Dalton said all atoms of an element are identical; isotopes were discovered much later."
   },
   {
    "q": "Which pair of elements is in the same period?",
    "o": [
     "Na and Cl",
     "Na and K",
     "F and Cl",
     "Mg and Ca"
    ],
    "e": "Na and Cl are both in period 3 (same row). The other pairs are in the same group (column)."
   },
   {
    "q": "An ion has 35 protons and 36 electrons. Which ion is it?",
    "o": [
     "Br^{−}",
     "Br^{+}",
     "Kr^{−}",
     "Se^{−}"
    ],
    "e": "Z = 35 is bromine; one extra electron gives a 1− charge: Br^{−}."
   }
  ]
 },
 {
  "id": "s4",
  "n": "4",
  "ch": "Ch. 5 (part 1)",
  "title": "Naming Ionic Compounds",
  "tag": "cations & anions · fixed vs variable charge metals · Roman numerals · polyatomic ions · formula from charges · hydrates",
  "weight": "Final: ~3 of 50",
  "concepts": [
   "An <b>ionic compound</b> is a metal cation (or NH_4^{+}) with an anion. Name = cation name + anion name; no Greek prefixes ever.",
   "<b>Monatomic anions</b> end in <i>-ide</i>: Cl^{−} chloride, O^{2−} oxide, S^{2−} sulfide, N^{3−} nitride, P^{3−} phosphide, C^{4−} carbide. Charge for main-group nonmetals = group number − 18 (group 16 → 2−).",
   "<b>Fixed-charge metals</b> take no Roman numeral: group 1 (1+), group 2 (2+), Al^{3+}, Zn^{2+}, Ag^{+}. K_2S is potassium sulfide, not potassium(I) sulfide.",
   "<b>Variable-charge metals</b> (most transition metals plus Sn and Pb) need a Roman numeral equal to the metal's charge: FeCl_3 iron(III) chloride, CuO copper(II) oxide, PbO_2 lead(IV) oxide.",
   "<b>Finding the Roman numeral</b>: total negative charge ÷ number of metal atoms. Fe_2(SO_4)_3: 3 × (2−) = 6−, so each Fe is 6+/2 = 3+ → iron(III) sulfate.",
   "<b>Polyatomic ions</b> keep their names (table provided): NH_4^{+} ammonium, OH^{−} hydroxide, NO_3^{−} nitrate, NO_2^{−} nitrite, SO_4^{2−} sulfate, SO_3^{2−} sulfite, PO_4^{3−} phosphate, CO_3^{2−} carbonate, HCO_3^{−} bicarbonate (hydrogen carbonate), C_2H_3O_2^{−} acetate, ClO_3^{−} chlorate. <i>-ate</i> has one more O than <i>-ite</i>; per- adds one more O, hypo- removes one.",
   "<b>Formula from charges</b>: choose subscripts so the charges total zero (criss-cross, then reduce). Al^{3+} + SO_4^{2−} → Al_2(SO_4)_3. Put parentheses around a polyatomic ion only when you need more than one.",
   "<b>Hydrates</b> (optional): waters attached to a salt, named with a prefix + hydrate: CuSO_4·5H_2O copper(II) sulfate pentahydrate."
  ],
  "formulas": [
   "Name = cation (+ Roman numeral if variable) + anion (-ide or polyatomic name)",
   "Metal charge = total anion charge ÷ number of metal atoms",
   "Σ positive charges = Σ negative charges (formula is neutral)",
   "-ate vs -ite: SO_4^{2−} sulfate / SO_3^{2−} sulfite; NO_3^{−} nitrate / NO_2^{−} nitrite",
   "Hydrate prefixes: mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6"
  ],
  "traps": [
   "Using the subscript as the Roman numeral: FeCl_2 is iron(II) because Cl is 1− and there are two, but Fe_2O_3 is iron(III), not iron(II).",
   "Adding a Roman numeral to a fixed-charge metal (sodium(I), calcium(II), aluminum(III), zinc(II)).",
   "Confusing -ide, -ite and -ate: Ca_3P_2 phosphide vs Ca_3(PO_4)_2 phosphate; NaNO_2 nitrite vs NaNO_3 nitrate; Mg_3N_2 nitride vs Mg(NO_3)_2 nitrate.",
   "Dropping parentheses around polyatomic ions: Ca(OH)_2, not CaOH_2.",
   "Using Greek prefixes in ionic names (\"dialuminum trioxide\")."
  ],
  "examples": [
   {
    "q": "Name Fe_2(SO_4)_3.",
    "a": "Sulfate is 2−, three of them = 6−. Two Fe share 6+, so each is Fe^{3+}: <b>iron(III) sulfate</b>."
   },
   {
    "q": "Write the formula for aluminum sulfate.",
    "a": "Al^{3+} and SO_4^{2−}. LCM of 3 and 2 is 6: two Al (6+) and three SO_4 (6−): <b>Al_2(SO_4)_3</b>."
   },
   {
    "q": "Write the formula for calcium phosphate.",
    "a": "Ca^{2+} and PO_4^{3−}: three Ca (6+) and two PO_4 (6−): <b>Ca_3(PO_4)_2</b>."
   },
   {
    "q": "Name PbO_2 and Cu(ClO_3)_2.",
    "a": "PbO_2: two O^{2−} = 4−, so Pb^{4+}: <b>lead(IV) oxide</b>. Cu(ClO_3)_2: two ClO_3^{−} = 2−, so Cu^{2+}: <b>copper(II) chlorate</b>."
   },
   {
    "q": "Write the formula for magnesium nitride and name Mg(NO_3)_2.",
    "a": "Mg^{2+} and N^{3−} → <b>Mg_3N_2</b> (6+ and 6−). Mg(NO_3)_2 contains the polyatomic nitrate ion: <b>magnesium nitrate</b> (Mg is fixed 2+, no numeral)."
   },
   {
    "q": "Name CuSO_4·5H_2O.",
    "a": "SO_4^{2−} means Cu^{2+}; five waters = pentahydrate: <b>copper(II) sulfate pentahydrate</b>."
   }
  ],
  "focus": [
   "0:00-0:50 — Memorize which metals are fixed charge (groups 1, 2, Al, Zn, Ag) and drill the polyatomic ion table until you can read nitrate/nitrite, sulfate/sulfite, phosphate, carbonate, hydroxide, ammonium and acetate off a formula instantly.",
   "0:50-2:00 — Rework the six examples, writing the charge of every ion above the formula before naming; then do 10 more formula → name items with transition metals.",
   "2:00-3:10 — From scratch: 15 name → formula items (iron(II) hydrogen phosphate, copper(I) phosphate, zinc nitrate, ammonium sulfate...) checking that charges sum to zero.",
   "3:10-4:00 — Take the quiz cold; log each miss as Roman-numeral, -ide/-ite/-ate, parentheses or fixed-charge error, and redo it."
  ],
  "quiz": [
   {
    "q": "What is the name of FeCl_2?",
    "o": [
     "iron(II) chloride",
     "iron(III) chloride",
     "iron dichloride",
     "iron(I) chloride"
    ],
    "e": "Two Cl^{−} = 2−, so iron is 2+: iron(II) chloride. Ionic names never use Greek prefixes."
   },
   {
    "q": "What is the formula for aluminum sulfate?",
    "o": [
     "Al_2(SO_4)_3",
     "AlSO_4",
     "Al_3(SO_4)_2",
     "Al(SO_4)_3"
    ],
    "e": "Al^{3+} and SO_4^{2−}: 2 × (3+) = 6+ balances 3 × (2−) = 6−."
   },
   {
    "q": "What is the name of CuSO_4?",
    "o": [
     "copper(II) sulfate",
     "copper(I) sulfate",
     "copper(II) sulfite",
     "copper(II) sulfide"
    ],
    "e": "SO_4^{2−} is sulfate (2−), so copper is 2+: copper(II) sulfate."
   },
   {
    "q": "What is the formula for calcium phosphate?",
    "o": [
     "Ca_3(PO_4)_2",
     "CaPO_4",
     "Ca_2(PO_4)_3",
     "Ca_3P_2"
    ],
    "e": "Ca^{2+} and PO_4^{3−}: 3 × (2+) = 6+ and 2 × (3−) = 6−. Ca_3P_2 is calcium phosphide."
   },
   {
    "q": "What is the name of Na_2O?",
    "o": [
     "sodium oxide",
     "disodium oxide",
     "sodium(I) oxide",
     "sodium oxygen"
    ],
    "e": "Sodium always forms Na^{+}, so no Roman numeral; ionic names use no prefixes; O^{2−} is oxide."
   },
   {
    "q": "What is the name of PbO_2?",
    "o": [
     "lead(IV) oxide",
     "lead(II) oxide",
     "lead(I) oxide",
     "lead(IV) dioxide"
    ],
    "e": "Two O^{2−} = 4−, so Pb is 4+: lead(IV) oxide (no prefix on oxide)."
   },
   {
    "q": "What is the formula for ammonium nitrate?",
    "o": [
     "NH_4NO_3",
     "NH_4NO_2",
     "NH_3NO_3",
     "(NH_4)_2NO_3"
    ],
    "e": "NH_4^{+} and NO_3^{−} combine 1:1. NO_2^{−} would be nitrite; NH_3 is ammonia, not the ion."
   },
   {
    "q": "Which metal requires a Roman numeral in the name of its compounds?",
    "o": [
     "cobalt",
     "sodium",
     "calcium",
     "aluminum"
    ],
    "e": "Cobalt is a transition metal with more than one common charge (Co^{2+}, Co^{3+}); Na, Ca and Al have fixed charges."
   },
   {
    "q": "What is the formula for magnesium nitride?",
    "o": [
     "Mg_3N_2",
     "Mg_2N_3",
     "MgN",
     "Mg(NO_3)_2"
    ],
    "e": "Mg^{2+} and N^{3−}: 3 × (2+) = 6+ and 2 × (3−) = 6−. Mg(NO_3)_2 is magnesium nitrate."
   },
   {
    "q": "What is the name of KClO_3?",
    "o": [
     "potassium chlorate",
     "potassium chlorite",
     "potassium perchlorate",
     "potassium chloride"
    ],
    "e": "ClO_3^{−} is chlorate; ClO_2^{−} is chlorite, ClO_4^{−} perchlorate, Cl^{−} chloride."
   }
  ],
  "exam": [
   {
    "q": "What is the name of Fe_2(SO_4)_3?",
    "o": [
     "iron(III) sulfate",
     "iron(II) sulfate",
     "iron(III) sulfite",
     "iron(VI) sulfate"
    ],
    "e": "3 × (2−) = 6− shared by 2 Fe, so each Fe is 3+: iron(III) sulfate."
   },
   {
    "q": "What is the formula for chromium(III) hydroxide?",
    "o": [
     "Cr(OH)_3",
     "CrOH_3",
     "Cr_3OH",
     "Cr(OH)_2"
    ],
    "e": "Cr^{3+} needs three OH^{−}; parentheses are required around the polyatomic ion."
   },
   {
    "q": "What is the name of Ba(NO_2)_2?",
    "o": [
     "barium nitrite",
     "barium nitrate",
     "barium(II) nitrite",
     "barium nitride"
    ],
    "e": "NO_2^{−} is nitrite; Ba is a fixed 2+ group 2 metal, so no Roman numeral."
   },
   {
    "q": "What is the name of CuCl?",
    "o": [
     "copper(I) chloride",
     "copper(II) chloride",
     "copper chloride",
     "copper monochloride"
    ],
    "e": "One Cl^{−} means Cu is 1+; copper has variable charge, so the numeral (I) is required."
   },
   {
    "q": "What is the formula for sodium carbonate?",
    "o": [
     "Na_2CO_3",
     "NaCO_3",
     "Na(CO_3)_2",
     "NaHCO_3"
    ],
    "e": "Na^{+} and CO_3^{2−}: two Na^{+} balance one 2− ion. NaHCO_3 is sodium bicarbonate."
   },
   {
    "q": "What is the name of CuSO_4·5H_2O?",
    "o": [
     "copper(II) sulfate pentahydrate",
     "copper(I) sulfate pentahydrate",
     "copper(II) sulfate hexahydrate",
     "copper(II) sulfite pentahydrate"
    ],
    "e": "SO_4^{2−} makes Cu 2+; five waters = penta-: copper(II) sulfate pentahydrate."
   }
  ]
 },
 {
  "id": "s5",
  "n": "5",
  "ch": "Ch. 5 (part 2)",
  "title": "Naming Molecular Compounds & Acids; Formula Mass",
  "tag": "Greek prefixes · ionic vs covalent · binary acids & oxyacids · diatomic elements · formula/molar mass · mass percent",
  "weight": "Final: ~2 of 50",
  "concepts": [
   "<b>Ionic vs molecular</b>: metal (or NH_4^{+}) + nonmetal → ionic, named with charges and no prefixes. Two or more nonmetals → molecular (covalent), named with <b>Greek prefixes</b> and never Roman numerals. P_2O_3, CO_2 and NBr_3 are molecular.",
   "<b>Prefixes</b>: mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. Drop <i>mono</i> on the first element (CO = carbon monoxide, not monocarbon monoxide). Drop the final a/o before \"oxide\": pentoxide, monoxide.",
   "<b>Molecular name pattern</b>: prefix + first element, prefix + second element ending in -ide. N_2O_5 dinitrogen pentoxide, CCl_4 carbon tetrachloride, SF_6 sulfur hexafluoride.",
   "<b>Diatomic elements</b> exist as X_2: H_2, N_2, O_2, F_2, Cl_2, Br_2, I_2 (\"HOFBrINCl\"). Write them this way whenever the element stands alone.",
   "<b>Binary acids</b> (H + one nonmetal, in water): hydro- + root + -ic acid. HCl(aq) hydrochloric acid, HBr(aq) hydrobromic acid, H_2S(aq) hydrosulfuric acid.",
   "<b>Oxyacids</b> (H + polyatomic ion with O): -ate ion → -ic acid, -ite ion → -ous acid, no hydro- prefix. H_2SO_4 sulfuric acid (sulfate), H_2SO_3 sulfurous acid (sulfite), HNO_3 nitric acid, HNO_2 nitrous acid, H_3PO_4 phosphoric acid. Number of H = size of the ion's negative charge.",
   "<b>Formula mass / molar mass</b>: add atomic masses times subscripts, multiplying through parentheses. Ca(NO_3)_2 = 40.08 + 2(14.01) + 6(16.00) = 164.10 g/mol.",
   "<b>Mass percent of an element</b> = (number of atoms × atomic mass ÷ molar mass) × 100%. The percents of all elements add to 100%."
  ],
  "formulas": [
   "mono 1 · di 2 · tri 3 · tetra 4 · penta 5 · hexa 6 · hepta 7 · octa 8 · nona 9 · deca 10",
   "Binary acid: hydro + root + ic acid;  -ate → -ic acid;  -ite → -ous acid",
   "Molar mass = Σ (subscript × atomic mass)   (g/mol)",
   "Mass % of X = (n_{X} × atomic mass of X ÷ molar mass) × 100%",
   "Diatomic: H_2, N_2, O_2, F_2, Cl_2, Br_2, I_2"
  ],
  "traps": [
   "Putting Roman numerals in molecular names (\"nitrogen(IV) oxide\") or prefixes in ionic names (\"dipotassium sulfide\").",
   "Writing mono- on the first element (monocarbon dioxide) or mixing up tetra (4) and penta (5).",
   "Adding hydro- to an oxyacid (H_2SO_4 is sulfuric acid, not hydrosulfuric acid) or swapping -ic and -ous.",
   "Forgetting to multiply the subscript inside parentheses: (NO_3)_2 has 2 N and 6 O.",
   "Using one atom instead of all atoms of that element in mass percent (NH_4NO_3 has 2 N)."
  ],
  "examples": [
   {
    "q": "Name N_2O_4 and P_2O_5.",
    "a": "Both are two nonmetals → prefixes. N_2O_4: <b>dinitrogen tetroxide</b>. P_2O_5: <b>diphosphorus pentoxide</b> (the a of penta is dropped before oxide)."
   },
   {
    "q": "Write formulas for sulfur hexafluoride and nitrogen tribromide.",
    "a": "hexa = 6 → <b>SF_6</b>; tri = 3 → <b>NBr_3</b> (no mono on nitrogen)."
   },
   {
    "q": "Name HBr(aq), H_2SO_3 and HNO_3.",
    "a": "HBr(aq) is binary → <b>hydrobromic acid</b>. H_2SO_3 contains sulfite (-ite → -ous) → <b>sulfurous acid</b>. HNO_3 contains nitrate (-ate → -ic) → <b>nitric acid</b>."
   },
   {
    "q": "Calculate the molar mass of Ca(NO_3)_2 (Ca 40.08, N 14.01, O 16.00).",
    "a": "1 Ca + 2 N + 6 O = 40.08 + 28.02 + 96.00 = <b>164.10 g/mol</b>."
   },
   {
    "q": "Calculate the mass percent of N in NH_4NO_3 (N 14.01, H 1.008, O 16.00).",
    "a": "Molar mass = 2(14.01) + 4(1.008) + 3(16.00) = 80.05 g/mol. %N = 28.02 ÷ 80.05 × 100 = <b>35.00%</b>."
   },
   {
    "q": "Calculate the mass percent of S in H_2SO_4 (H 1.008, S 32.07, O 16.00).",
    "a": "Molar mass = 2.016 + 32.07 + 64.00 = 98.09 g/mol. %S = 32.07 ÷ 98.09 × 100 = <b>32.70%</b>."
   }
  ],
  "focus": [
   "0:00-0:50 — Memorize the ten prefixes, the seven diatomic elements, and the acid rules (hydro-ic, -ate → -ic, -ite → -ous); practice the first step of every naming item: metal present → ionic, all nonmetals → molecular.",
   "0:50-2:00 — Rework the six examples, then compute molar masses for five formulas with parentheses (Al_2(SO_4)_3, Ca_3(PO_4)_2, (NH_4)_2SO_4...) showing each atom count.",
   "2:00-3:10 — From scratch: name 10 mixed ionic/molecular compounds, name 6 acids and write 4 acid formulas from names, then do 3 mass-percent problems.",
   "3:10-4:00 — Take the quiz cold; log each miss as prefix, ionic/molecular, acid-suffix or atom-count error and redo it."
  ],
  "quiz": [
   {
    "q": "What is the name of N_2O_4?",
    "o": [
     "dinitrogen tetroxide",
     "nitrogen oxide",
     "tetranitrogen dioxide",
     "dinitrogen pentoxide"
    ],
    "e": "Two nonmetals → Greek prefixes: di (2) nitrogen, tetra (4) oxide. Roman numerals are not used for molecular compounds."
   },
   {
    "q": "What is the formula for sulfur hexafluoride?",
    "o": [
     "SF_6",
     "S_6F",
     "SF_5",
     "S_2F_6"
    ],
    "e": "No prefix on sulfur means 1; hexa = 6 fluorines."
   },
   {
    "q": "Which compound is ionic?",
    "o": [
     "MgCl_2",
     "CO_2",
     "PCl_3",
     "SO_3"
    ],
    "e": "MgCl_2 combines a metal with a nonmetal; the others are all nonmetals (molecular)."
   },
   {
    "q": "What is the name of HCl(aq)?",
    "o": [
     "hydrochloric acid",
     "chloric acid",
     "chlorous acid",
     "perchloric acid"
    ],
    "e": "A binary acid (H + Cl only) uses hydro- + root + -ic acid."
   },
   {
    "q": "What is the name of H_2SO_3?",
    "o": [
     "sulfurous acid",
     "sulfuric acid",
     "hydrosulfuric acid",
     "hydrosulfurous acid"
    ],
    "e": "SO_3^{2−} is sulfite; -ite → -ous acid, and oxyacids take no hydro- prefix."
   },
   {
    "q": "What is the molar mass of Ca(NO_3)_2? (Ca 40.08, N 14.01, O 16.00)",
    "o": [
     "164.10 g/mol",
     "102.09 g/mol",
     "116.10 g/mol",
     "148.10 g/mol"
    ],
    "e": "40.08 + 2(14.01) + 6(16.00) = 164.10 g/mol. Forgetting to double the NO_3 group gives 102.09."
   },
   {
    "q": "What is the mass percent of nitrogen in NH_4NO_3? (N 14.01, H 1.008, O 16.00)",
    "o": [
     "35.00%",
     "17.50%",
     "28.02%",
     "11.11%"
    ],
    "e": "Molar mass = 80.05 g/mol; %N = 2(14.01) ÷ 80.05 × 100 = 35.00%. Counting only one N gives 17.50%."
   },
   {
    "q": "Which element exists as a diatomic molecule in its natural state?",
    "o": [
     "chlorine",
     "sodium",
     "argon",
     "carbon"
    ],
    "e": "Cl is one of the seven diatomic elements (H, N, O, F, Cl, Br, I); it occurs as Cl_2."
   },
   {
    "q": "What is the name of CCl_4?",
    "o": [
     "carbon tetrachloride",
     "carbon chloride",
     "monocarbon tetrachloride",
     "tetracarbon chloride"
    ],
    "e": "Molecular: mono is dropped on the first element, tetra = 4 chlorines; no Roman numerals."
   },
   {
    "q": "What is the name of HNO_3?",
    "o": [
     "nitric acid",
     "nitrous acid",
     "hydronitric acid",
     "hydrogen nitrite"
    ],
    "e": "NO_3^{−} is nitrate; -ate → -ic acid, so HNO_3 is nitric acid."
   }
  ],
  "exam": [
   {
    "q": "What is the name of P_2O_5?",
    "o": [
     "diphosphorus pentoxide",
     "phosphorus oxide",
     "diphosphorus tetroxide",
     "pentaphosphorus dioxide"
    ],
    "e": "Two nonmetals → prefixes: di (2) phosphorus, penta (5) oxide, with the a dropped before oxide."
   },
   {
    "q": "What is the formula for dinitrogen monoxide?",
    "o": [
     "N_2O",
     "NO_2",
     "N_2O_2",
     "NO"
    ],
    "e": "di = 2 N, mono = 1 O: N_2O."
   },
   {
    "q": "What is the mass percent of oxygen in water, H_2O? (H 1.008, O 16.00)",
    "o": [
     "88.81%",
     "11.19%",
     "33.33%",
     "50.00%"
    ],
    "e": "Molar mass = 18.016 g/mol; %O = 16.00 ÷ 18.016 × 100 = 88.81%. 33.33% counts atoms, not mass."
   },
   {
    "q": "What is the molar mass of Al_2(SO_4)_3? (Al 26.98, S 32.07, O 16.00)",
    "o": [
     "342.17 g/mol",
     "150.03 g/mol",
     "315.19 g/mol",
     "214.07 g/mol"
    ],
    "e": "2(26.98) + 3(32.07) + 12(16.00) = 53.96 + 96.21 + 192.00 = 342.17 g/mol."
   },
   {
    "q": "What is the formula for phosphoric acid?",
    "o": [
     "H_3PO_4",
     "H_3PO_3",
     "HPO_4",
     "H_2PO_4"
    ],
    "e": "Phosphate is PO_4^{3−} (-ate → -ic acid), so three H^{+} are needed: H_3PO_4. H_3PO_3 is phosphorous acid."
   },
   {
    "q": "Which compound should be named using Greek prefixes?",
    "o": [
     "SO_2",
     "Na_2S",
     "CaCl_2",
     "K_2O"
    ],
    "e": "SO_2 contains only nonmetals (molecular): sulfur dioxide. The others are ionic (metal + nonmetal)."
   }
  ]
 },
 {
  "id": "s6",
  "n": "6",
  "ch": "Ch. 6",
  "title": "The Mole & Chemical Formulas",
  "tag": "Avogadro's number · molar mass · g ↔ mol ↔ particles · mole ratios in formulas · mass percent · empirical & molecular formulas",
  "weight": "Final: ~3 of 50",
  "concepts": [
   "A <b>mole</b> is a counting unit: 1 mol of anything = <b>6.022 × 10^{23}</b> particles (Avogadro's number). The particles are atoms for elements, molecules for covalent compounds, and formula units for ionic compounds.",
   "<b>Molar mass</b> (g/mol) is the mass of 1 mol. For an element it equals the atomic mass on the periodic table; for a compound, add up every atom: Ca(OH)_2 = 40.08 + 2(16.00) + 2(1.008) = 74.10 g/mol. A subscript outside parentheses multiplies everything inside.",
   "The mole is the hub: <b>grams ÷ molar mass → moles</b>, <b>moles × 6.022 × 10^{23} → particles</b>. You never go grams → particles directly; always pass through moles.",
   "Subscripts in a formula are <b>mole ratios</b>: 1 mol Al_2(SO_4)_3 contains 2 mol Al, 3 mol S and 12 mol O. They are never mass ratios.",
   "To count atoms of one element in a sample: grams → mol compound → (× subscript) mol of that element → (× 6.022 × 10^{23}) atoms.",
   "<b>Mass percent</b> of an element = (subscript × atomic mass) ÷ molar mass of compound × 100%. The percents of all elements in a compound add to 100%.",
   "An <b>empirical formula</b> is the simplest whole-number ratio of atoms (CH_2O); a <b>molecular formula</b> is the actual count (C_6H_12O_6). The molecular formula is always a whole-number multiple n of the empirical formula.",
   "Empirical formula steps: (1) percent → grams (assume 100 g), (2) grams → moles, (3) divide every mole value by the smallest, (4) if a ratio ends in .5 multiply all by 2; .33 or .67 multiply by 3; .25 or .75 multiply by 4.",
   "Molecular formula: n = molar mass of compound ÷ empirical formula mass, then multiply every subscript by n."
  ],
  "formulas": [
   "moles = grams ÷ molar mass;  grams = moles × molar mass",
   "particles = moles × 6.022 × 10^{23};  moles = particles ÷ 6.022 × 10^{23}",
   "mol of element = mol of compound × subscript",
   "mass % X = (subscript × M of X ÷ M of compound) × 100%",
   "n = M(molecular) ÷ M(empirical); molecular formula = (empirical)_{n}"
  ],
  "traps": [
   "Forgetting to multiply by the subscript when the question asks for atoms or moles of ONE element (O atoms in Ca(NO_3)_2 = 6 per formula unit, not 3).",
   "Multiplying by molar mass when you should divide (grams → moles is ÷ molar mass), which gives a huge or tiny number with wrong units.",
   "Ignoring parentheses when computing molar mass: Ca(OH)_2 is not CaOH_2.",
   "Rounding a ratio like 1.50 to 2 in an empirical formula instead of multiplying everything by 2 (Fe : O = 1 : 1.5 → Fe_2O_3).",
   "Using percents as if they were moles: always divide the grams by atomic mass before comparing."
  ],
  "examples": [
   {
    "q": "How many moles and how many molecules are in 25.0 g of H_2O? (H_2O = 18.02 g/mol)",
    "a": "Moles = 25.0 g ÷ 18.02 g/mol = 1.387 mol (1.39 mol to 3 sig figs). Molecules = 1.387 mol × 6.022 × 10^{23} = 8.35 × 10^{23} molecules (3 sig figs from 25.0)."
   },
   {
    "q": "How many oxygen atoms are in 0.500 mol of Ca(NO_3)_2?",
    "a": "Each Ca(NO_3)_2 has 2 × 3 = 6 O. Mol O = 0.500 × 6 = 3.00 mol O. Atoms = 3.00 × 6.022 × 10^{23} = 1.81 × 10^{24} O atoms."
   },
   {
    "q": "What is the mass percent of nitrogen in NH_4NO_3? (N 14.01, H 1.008, O 16.00)",
    "a": "Molar mass = 2(14.01) + 4(1.008) + 3(16.00) = 80.05 g/mol. Mass of N = 2 × 14.01 = 28.02 g. %N = 28.02 ÷ 80.05 × 100% = 35.0%."
   },
   {
    "q": "A compound is 40.0% C, 6.7% H and 53.3% O and has a molar mass of 180.2 g/mol. Find its empirical and molecular formulas. (C 12.01, H 1.008, O 16.00)",
    "a": "Assume 100 g: C 40.0 ÷ 12.01 = 3.33 mol; H 6.7 ÷ 1.008 = 6.6 mol; O 53.3 ÷ 16.00 = 3.33 mol. Divide by 3.33 → 1 : 2 : 1, so empirical CH_2O (30.03 g/mol). n = 180.2 ÷ 30.03 = 6 → C_6H_12O_6."
   },
   {
    "q": "An iron oxide is 69.9% Fe and 30.1% O by mass. Find its empirical formula. (Fe 55.85, O 16.00)",
    "a": "Fe 69.9 ÷ 55.85 = 1.252 mol; O 30.1 ÷ 16.00 = 1.881 mol. Divide by 1.252 → Fe 1, O 1.50. A .5 ratio means multiply by 2 → Fe_2O_3."
   },
   {
    "q": "What is the mass of 3.01 × 10^{23} molecules of CO_2? (CO_2 = 44.01 g/mol)",
    "a": "Moles = 3.01 × 10^{23} ÷ 6.022 × 10^{23} = 0.500 mol. Mass = 0.500 × 44.01 = 22.0 g."
   }
  ],
  "focus": [
   "Learn the mole map (grams ↔ moles ↔ particles ↔ atoms of one element) and practice molar masses with parentheses until each takes under a minute.",
   "Work the six examples with the solution covered, writing every conversion factor with units so the units cancel; pay special attention to the subscript step and the ×2 step in Fe_2O_3.",
   "From scratch: 3 molar masses, 3 grams ↔ moles, 2 atom counts in a compound, 2 mass percents, and 2 empirical/molecular formula problems (one needing a ×2 or ×3 fix).",
   "Take the 10-question quiz timed (about 1.5 min each); for every miss, log which arrow on the mole map you got wrong (÷ vs ×, missing subscript, rounding a .5)."
  ],
  "quiz": [
   {
    "q": "How many atoms are in 1.00 mol of iron?",
    "o": [
     "6.02 × 10^{23} atoms",
     "55.85 atoms",
     "1.00 atom",
     "3.36 × 10^{25} atoms"
    ],
    "e": "One mole of any element contains Avogadro's number of atoms: 1.00 × 6.022 × 10^{23} = 6.02 × 10^{23}. 55.85 is the molar mass in grams, not a count."
   },
   {
    "q": "What is the molar mass of Ca(OH)_2? (Ca 40.08, O 16.00, H 1.008)",
    "o": [
     "74.10 g/mol",
     "57.09 g/mol",
     "58.10 g/mol",
     "114.2 g/mol"
    ],
    "e": "40.08 + 2(16.00) + 2(1.008) = 74.10 g/mol. The subscript 2 multiplies both O and H; 58.10 treats it as CaOH_2."
   },
   {
    "q": "What is the mass of 0.250 mol of NaCl? (NaCl = 58.44 g/mol)",
    "o": [
     "14.6 g",
     "234 g",
     "0.00428 g",
     "1.51 × 10^{23} g"
    ],
    "e": "grams = moles × molar mass = 0.250 × 58.44 = 14.6 g. Dividing (0.250 ÷ 58.44) gives 0.00428, which is backwards."
   },
   {
    "q": "How many moles are in 10.0 g of CO_2? (CO_2 = 44.01 g/mol)",
    "o": [
     "0.227 mol",
     "440. mol",
     "4.40 mol",
     "1.37 × 10^{23} mol"
    ],
    "e": "moles = 10.0 g ÷ 44.01 g/mol = 0.227 mol. Multiplying instead gives 440."
   },
   {
    "q": "How many water molecules are in 0.150 mol of H_2O?",
    "o": [
     "9.03 × 10^{22} molecules",
     "2.49 × 10^{−25} molecules",
     "4.01 × 10^{24} molecules",
     "2.70 molecules"
    ],
    "e": "0.150 mol × 6.022 × 10^{23} molecules/mol = 9.03 × 10^{22} molecules."
   },
   {
    "q": "How many hydrogen atoms are in 2.00 mol of CH_4?",
    "o": [
     "4.82 × 10^{24} H atoms",
     "1.20 × 10^{24} H atoms",
     "8.00 H atoms",
     "3.01 × 10^{23} H atoms"
    ],
    "e": "mol H = 2.00 × 4 = 8.00 mol; atoms = 8.00 × 6.022 × 10^{23} = 4.82 × 10^{24}. Forgetting the ×4 gives 1.20 × 10^{24}."
   },
   {
    "q": "How many moles of chlorine atoms are in 1.50 mol of AlCl_3?",
    "o": [
     "4.50 mol",
     "0.500 mol",
     "1.50 mol",
     "3.00 mol"
    ],
    "e": "Each AlCl_3 contains 3 Cl, so mol Cl = 1.50 × 3 = 4.50 mol. Dividing by 3 (0.500) inverts the ratio."
   },
   {
    "q": "What is the mass percent of oxygen in water, H_2O? (H 1.008, O 16.00)",
    "o": [
     "88.8%",
     "11.2%",
     "33.3%",
     "50.0%"
    ],
    "e": "M = 2(1.008) + 16.00 = 18.02 g/mol; %O = 16.00 ÷ 18.02 × 100% = 88.8%. 11.2% is hydrogen; 33.3% counts atoms instead of mass."
   },
   {
    "q": "What is the empirical formula of glucose, C_6H_12O_6?",
    "o": [
     "CH_2O",
     "C_6H_12O_6",
     "C_2H_4O_2",
     "CHO"
    ],
    "e": "Divide every subscript by the greatest common factor, 6: C_6H_12O_6 → CH_2O. C_2H_4O_2 can still be reduced."
   },
   {
    "q": "A hydrocarbon is 85.6% C and 14.4% H by mass, and its molar mass is 56.1 g/mol. What is its molecular formula? (C 12.01, H 1.008)",
    "o": [
     "C_4H_8",
     "CH_2",
     "C_2H_4",
     "C_4H_10"
    ],
    "e": "C 85.6 ÷ 12.01 = 7.13 mol, H 14.4 ÷ 1.008 = 14.3 mol → ratio 1 : 2, empirical CH_2 (14.03 g/mol). n = 56.1 ÷ 14.03 = 4 → C_4H_8."
   }
  ],
  "exam": [
   {
    "q": "A sample of an aluminum oxide contains 2.16 g Al and 1.92 g O. What is its empirical formula? (Al 26.98, O 16.00)",
    "o": [
     "Al_2O_3",
     "AlO",
     "Al_3O_2",
     "AlO_2"
    ],
    "e": "Al 2.16 ÷ 26.98 = 0.0801 mol; O 1.92 ÷ 16.00 = 0.120 mol. Ratio 1 : 1.50, multiply by 2 → Al_2O_3."
   },
   {
    "q": "How many water molecules are in 9.00 g of H_2O? (H_2O = 18.02 g/mol)",
    "o": [
     "3.01 × 10^{23} molecules",
     "5.42 × 10^{24} molecules",
     "6.02 × 10^{23} molecules",
     "0.499 molecules"
    ],
    "e": "9.00 ÷ 18.02 = 0.499 mol; 0.499 × 6.022 × 10^{23} = 3.01 × 10^{23} molecules."
   },
   {
    "q": "What is the mass percent of iron in Fe_2O_3? (Fe 55.85, O 16.00)",
    "o": [
     "69.9%",
     "35.0%",
     "53.8%",
     "30.1%"
    ],
    "e": "M = 2(55.85) + 3(16.00) = 159.70 g/mol; %Fe = 111.70 ÷ 159.70 × 100% = 69.9%. Using only one Fe gives 35.0%; 30.1% is oxygen."
   },
   {
    "q": "Which formula is already an empirical formula (cannot be reduced)?",
    "o": [
     "C_3H_8",
     "N_2O_4",
     "C_2H_6",
     "H_2O_2"
    ],
    "e": "3 and 8 share no common factor, so C_3H_8 is its own empirical formula. N_2O_4 → NO_2, C_2H_6 → CH_3, H_2O_2 → HO."
   },
   {
    "q": "A compound has the empirical formula NO_2 (46.01 g/mol) and a molar mass of 92.02 g/mol. What is its molecular formula?",
    "o": [
     "N_2O_4",
     "NO_2",
     "N_2O",
     "N_4O_2"
    ],
    "e": "n = 92.02 ÷ 46.01 = 2; multiply every subscript by 2 → N_2O_4."
   },
   {
    "q": "What is the mass of 1.20 × 10^{24} atoms of magnesium? (Mg = 24.31 g/mol)",
    "o": [
     "48.4 g",
     "1.99 g",
     "12.2 g",
     "2.92 × 10^{25} g"
    ],
    "e": "1.20 × 10^{24} ÷ 6.022 × 10^{23} = 1.99 mol; 1.99 × 24.31 = 48.4 g. 1.99 is moles, not grams."
   }
  ]
 },
 {
  "id": "s7",
  "n": "7",
  "ch": "Ch. 7",
  "title": "Chemical Reactions & Balancing",
  "tag": "evidence of reaction · balancing equations · combustion · synthesis / decomposition / single & double replacement · precipitation & solubility rules · neutralization · gas evolution · electrolytes",
  "weight": "Final: ~4 of 50",
  "concepts": [
   "<b>Evidence</b> that a chemical reaction happened: a color change, a solid (precipitate) forming from two solutions, gas bubbles, light, or heat given off/absorbed. Melting, boiling and dissolving are physical changes, not reactions.",
   "<b>Conservation of mass</b>: atoms are rearranged, never created or destroyed, so every element must have the same number of atoms on both sides. Balance by changing <b>coefficients only</b>, never subscripts.",
   "Balancing order: balance metals and nonmetals first, then H, then O (and free elements like O_2, Fe, H_2 last). If a polyatomic ion (SO_4^{2−}, PO_4^{3−}, NO_3^{−}) appears unchanged on both sides, balance it as <b>one unit</b>. Reduce to the smallest whole numbers.",
   "<b>Combustion</b>: a hydrocarbon (or C, H, O compound) + O_2 → CO_2 + H_2O. Balance C, then H, then O last; if O_2 needs a half, double everything (2 C_2H_6 + 7 O_2 → 4 CO_2 + 6 H_2O).",
   "<b>Synthesis (combination)</b> A + B → AB. <b>Decomposition</b> AB → A + B (one reactant). <b>Single replacement</b> A + BC → AC + B: an element swaps with an ion in a compound. <b>Double replacement</b> AB + CD → AD + CB: the cations trade partners.",
   "<b>Activity idea</b>: in single replacement, a <b>more active metal replaces a less active one</b>. Zn + CuSO_4 → ZnSO_4 + Cu works, but Cu + ZnSO_4 → no reaction. Metals above H (Mg, Al, Zn, Fe) replace H_2 from acids; Cu, Ag, Au do not.",
   "Double replacement happens only if it makes a <b>precipitate</b>, <b>water</b> (acid–base neutralization: acid + base → salt + H_2O), or a <b>gas</b> (gas evolution: carbonates + acid → CO_2 + H_2O). If every product stays dissolved, write no reaction.",
   "<b>Solubility rules</b> (to spot a precipitate): always soluble: Li^{+}, Na^{+}, K^{+}, NH_4^{+}, NO_3^{−}, C_2H_3O_2^{−}. Cl^{−}, Br^{−}, I^{−} soluble except with Ag^{+}, Pb^{2+}, Hg_2^{2+}. SO_4^{2−} soluble except with Ba^{2+}, Pb^{2+}, Ca^{2+}, Sr^{2+}, Ag^{+}. CO_3^{2−}, PO_4^{3−}, OH^{−}, S^{2−} mostly insoluble unless with Group 1A or NH_4^{+}.",
   "<b>Electrolytes</b> conduct electricity in water because they make ions. Strong: soluble ionic compounds, strong acids (HCl, HNO_3, H_2SO_4), strong bases (NaOH, KOH). Weak: weak acids (HC_2H_3O_2, HF) and NH_3. Nonelectrolytes: molecular compounds like sugar C_12H_22O_11 and ethanol."
  ],
  "formulas": [
   "Synthesis: A + B → AB   |   Decomposition: AB → A + B",
   "Single replacement: A + BC → AC + B (A must be more active)",
   "Double replacement: AB + CD → AD + CB (needs precipitate, water or gas)",
   "Combustion: C_{x}H_{y} + O_2 → CO_2 + H_2O",
   "Neutralization: acid + base → salt + H_2O;  Gas evolution: carbonate + acid → salt + H_2O + CO_2"
  ],
  "traps": [
   "Changing a subscript to balance (turning H_2O into H_2O_2) changes the substance; only coefficients may change.",
   "Calling combustion a synthesis because O_2 is a reactant: if the products are CO_2 and H_2O, it is combustion.",
   "Assuming every single replacement works: check activity (Cu + AlBr_3 and Ag + HCl give no reaction).",
   "Picking the wrong precipitate: in AgNO_3 + NaCl, the solid is AgCl; NaNO_3 stays dissolved because Na^{+} and NO_3^{−} compounds are always soluble.",
   "Forgetting to count the polyatomic ion as a unit, or forgetting to reduce coefficients (4, 6, 2 should be 2, 3, 1)."
  ],
  "examples": [
   {
    "q": "Balance: Al + O_2 → Al_2O_3",
    "a": "O: 2 on left, 3 on right → least common multiple 6: 3 O_2 and 2 Al_2O_3. Now 4 Al on the right → 4 Al. Answer: 4 Al + 3 O_2 → 2 Al_2O_3 (synthesis; sum of coefficients 9)."
   },
   {
    "q": "Balance the combustion of propane: C_3H_8 + O_2 → CO_2 + H_2O",
    "a": "C: 3 CO_2. H: 8 H → 4 H_2O. O on right = 3(2) + 4(1) = 10 → 5 O_2. Answer: C_3H_8 + 5 O_2 → 3 CO_2 + 4 H_2O."
   },
   {
    "q": "Predict and balance: Na_3PO_4(aq) + MgCl_2(aq) → ? Which product is the precipitate?",
    "a": "Swap partners: Mg^{2+} with PO_4^{3−} → Mg_3(PO_4)_2; Na^{+} with Cl^{−} → NaCl. Treat PO_4 as one unit: 2 Na_3PO_4 + 3 MgCl_2 → Mg_3(PO_4)_2 + 6 NaCl. Phosphates are insoluble unless with Group 1A/NH_4^{+}, so Mg_3(PO_4)_2(s) is the precipitate; NaCl stays aqueous."
   },
   {
    "q": "Activity order: Mg > Zn > Fe > H > Cu > Ag. Which reacts: (a) Zn + CuCl_2, (b) Ag + ZnCl_2?",
    "a": "(a) Zn is more active than Cu, so Zn + CuCl_2 → ZnCl_2 + Cu (single replacement). (b) Ag is less active than Zn, so no reaction."
   },
   {
    "q": "Complete and classify: HCl(aq) + NaHCO_3(aq) → ?",
    "a": "Double replacement gives NaCl + H_2CO_3, and H_2CO_3 breaks down to H_2O + CO_2. Balanced: HCl + NaHCO_3 → NaCl + H_2O + CO_2(g). This is a gas-evolution reaction (you see bubbles)."
   },
   {
    "q": "Will a precipitate form when Na_2SO_4(aq) and KNO_3(aq) are mixed?",
    "a": "Possible products: NaNO_3 and K_2SO_4. Na^{+}, K^{+} and NO_3^{−} compounds are always soluble, so both stay aqueous: no precipitate, no reaction."
   }
  ],
  "focus": [
   "Learn the five reaction patterns, the three driving forces of double replacement (precipitate, water, gas), the short solubility list, and the activity idea; say each one out loud with an example.",
   "Work the six examples with the answer covered, counting atoms in a tally table for every balance and checking the polyatomic ion as one unit.",
   "From scratch: balance 8 equations (2 combustion including one needing a ×2, 2 with polyatomic ions), classify 6 reactions, and predict the precipitate for 4 mixtures using the solubility rules.",
   "Take the 10-question quiz; in the error log, tag each miss as balancing, classification, solubility, activity or electrolyte, and redo that type once more."
  ],
  "quiz": [
   {
    "q": "Which observation is evidence of a chemical reaction?",
    "o": [
     "Gas bubbles form when vinegar is poured on baking soda",
     "Ice melts on a warm counter",
     "Sugar dissolves in hot tea",
     "Water boils at 100 °C"
    ],
    "e": "Gas forming from two mixed substances signals a new substance (CO_2). Melting, dissolving and boiling are physical changes."
   },
   {
    "q": "When Fe + Cl_2 → FeCl_3 is balanced with the smallest whole numbers, what is the coefficient of Cl_2?",
    "o": [
     "3",
     "2",
     "1",
     "6"
    ],
    "e": "2 Fe + 3 Cl_2 → 2 FeCl_3: 6 Cl on each side. 6 is the total Cl count, not the coefficient."
   },
   {
    "q": "When C_3H_8 + O_2 → CO_2 + H_2O is balanced, what is the coefficient of O_2?",
    "o": [
     "5",
     "10",
     "7",
     "4"
    ],
    "e": "C_3H_8 + 5 O_2 → 3 CO_2 + 4 H_2O: O on the right = 6 + 4 = 10 atoms = 5 O_2. 10 is atoms, not molecules."
   },
   {
    "q": "What type of reaction is 2 KClO_3 → 2 KCl + 3 O_2?",
    "o": [
     "Decomposition",
     "Synthesis (combination)",
     "Single replacement",
     "Combustion"
    ],
    "e": "One reactant breaks into two simpler products: AB → A + B is decomposition."
   },
   {
    "q": "What type of reaction is Mg + 2 HCl → MgCl_2 + H_2?",
    "o": [
     "Single replacement",
     "Double replacement",
     "Decomposition",
     "Synthesis (combination)"
    ],
    "e": "The element Mg replaces H in HCl, releasing H_2: A + BC → AC + B."
   },
   {
    "q": "AgNO_3(aq) and NaCl(aq) are mixed. Which substance precipitates?",
    "o": [
     "AgCl",
     "NaNO_3",
     "AgNa",
     "NaCl"
    ],
    "e": "Chlorides are insoluble with Ag^{+}, so AgCl(s) forms. NaNO_3 is soluble (Na^{+} and NO_3^{−} are always soluble)."
   },
   {
    "q": "Which compound is soluble in water?",
    "o": [
     "KNO_3",
     "BaSO_4",
     "CaCO_3",
     "AgCl"
    ],
    "e": "Compounds with K^{+} or NO_3^{−} are always soluble. BaSO_4, CaCO_3 and AgCl are classic precipitates."
   },
   {
    "q": "When H_2SO_4 + NaOH → Na_2SO_4 + H_2O is balanced, what is the coefficient of H_2O?",
    "o": [
     "2",
     "1",
     "3",
     "4"
    ],
    "e": "H_2SO_4 + 2 NaOH → Na_2SO_4 + 2 H_2O: 2 Na each side, H = 2 + 2 = 4 on left, 2 H_2O = 4 H on right. This is a neutralization."
   },
   {
    "q": "Which substance is a strong electrolyte when dissolved in water?",
    "o": [
     "NaCl",
     "C_12H_22O_11 (sugar)",
     "C_2H_5OH (ethanol)",
     "HC_2H_3O_2 (acetic acid)"
    ],
    "e": "Soluble ionic NaCl breaks completely into Na^{+} and Cl^{−}. Sugar and ethanol are nonelectrolytes; acetic acid is a weak electrolyte."
   },
   {
    "q": "Activity order: Mg > Zn > Fe > H > Cu > Ag. Which mixture produces a reaction?",
    "o": [
     "Zn + CuCl_2",
     "Cu + ZnCl_2",
     "Ag + HCl",
     "Cu + MgSO_4"
    ],
    "e": "A more active metal replaces a less active one: Zn is above Cu, giving ZnCl_2 + Cu. In the other three the free metal is less active, so no reaction."
   }
  ],
  "exam": [
   {
    "q": "Balance Ca(OH)_2 + H_3PO_4 → Ca_3(PO_4)_2 + H_2O with the smallest whole numbers. What is the sum of the coefficients?",
    "o": [
     "12",
     "7",
     "9",
     "10"
    ],
    "e": "3 Ca(OH)_2 + 2 H_3PO_4 → Ca_3(PO_4)_2 + 6 H_2O (PO_4 balanced as a unit; H: 6 + 6 = 12 = 6 H_2O). Sum 3 + 2 + 1 + 6 = 12."
   },
   {
    "q": "Na_2CO_3(aq) + 2 HCl(aq) → 2 NaCl(aq) + H_2O(l) + CO_2(g) is best described as which kind of reaction?",
    "o": [
     "Gas evolution",
     "Precipitation",
     "Single replacement",
     "Decomposition"
    ],
    "e": "A carbonate plus an acid swaps partners and releases CO_2 gas, so it is a gas-evolution (double replacement) reaction. No solid forms."
   },
   {
    "q": "What type of reaction is N_2 + 3 H_2 → 2 NH_3?",
    "o": [
     "Synthesis (combination)",
     "Decomposition",
     "Double replacement",
     "Combustion"
    ],
    "e": "Two reactants combine into one product: A + B → AB."
   },
   {
    "q": "Pb(NO_3)_2(aq) + 2 KI(aq) → ? Which product is the precipitate?",
    "o": [
     "PbI_2",
     "KNO_3",
     "PbK_2",
     "Pb(I)_2(NO_3)_2"
    ],
    "e": "Partners swap to PbI_2 and 2 KNO_3. Iodides are insoluble with Pb^{2+}, so PbI_2(s) forms; KNO_3 is always soluble."
   },
   {
    "q": "When the combustion C_2H_5OH + O_2 → CO_2 + H_2O is balanced, what is the coefficient of O_2?",
    "o": [
     "3",
     "7",
     "6",
     "2"
    ],
    "e": "C_2H_5OH + 3 O_2 → 2 CO_2 + 3 H_2O. O on the right = 4 + 3 = 7; the ethanol already supplies 1, so 6 O atoms = 3 O_2."
   },
   {
    "q": "When Al + CuSO_4 → Al_2(SO_4)_3 + Cu is balanced with the smallest whole numbers, what is the coefficient of CuSO_4?",
    "o": [
     "3",
     "2",
     "1",
     "4"
    ],
    "e": "2 Al + 3 CuSO_4 → Al_2(SO_4)_3 + 3 Cu: treat SO_4 as a unit, 3 on each side. Al is more active than Cu, so the reaction occurs."
   }
  ]
 },
 {
  "id": "s8",
  "n": "8",
  "ch": "Ch. 8",
  "title": "Stoichiometry: Limiting Reactant & Yield",
  "tag": "mole-to-mole · mole-to-mass · mass-to-mass · limiting & excess reactant · theoretical, actual & percent yield",
  "weight": "Final: ~3 of 50",
  "concepts": [
   "The coefficients of a <b>balanced</b> equation are <b>mole ratios</b>: N_2 + 3 H_2 → 2 NH_3 means 1 mol N_2 reacts with 3 mol H_2 to make 2 mol NH_3. They are never gram ratios.",
   "Every stoichiometry problem follows one road: <b>grams A → mol A → mol B → grams B</b>. The middle step always uses the coefficients (mol B ÷ mol A from the equation).",
   "<b>Mole-to-mole</b>: multiply by the coefficient ratio, wanted over given. <b>Mole-to-mass</b>: add × molar mass of the product at the end. <b>Mass-to-mass</b>: add ÷ molar mass of the given at the start.",
   "The <b>limiting reactant</b> runs out first and decides how much product forms. The other reactant is in <b>excess</b>; some of it is left over.",
   "To find the limiting reactant, turn each reactant into moles of the <b>same product</b>. The reactant that gives the <b>smaller</b> amount of product is limiting, and that smaller amount is the theoretical yield. Comparing grams of reactants directly does not work.",
   "Leftover excess = starting amount − amount used, where amount used is found from the limiting reactant through the mole ratio.",
   "<b>Theoretical yield</b> is the maximum product calculated from the limiting reactant. <b>Actual yield</b> is what you really collect in the lab; it is usually less because of side reactions, incomplete reactions and losses in transfer.",
   "<b>Percent yield</b> = actual ÷ theoretical × 100%. Both yields must be in the same unit (usually grams). A value over 100% signals an error, such as a wet product."
  ],
  "formulas": [
   "mol B = mol A × (coefficient B ÷ coefficient A)",
   "g A ÷ M_{A} → mol A → × ratio → mol B → × M_{B} → g B",
   "Limiting reactant = the one that makes the LEAST product",
   "Excess left = starting − used (used from limiting reactant via the ratio)",
   "Percent yield = (actual yield ÷ theoretical yield) × 100%"
  ],
  "traps": [
   "Using grams in the mole ratio: always convert to moles before using coefficients.",
   "Flipping the ratio: write it as (wanted ÷ given) so the given unit cancels.",
   "Calling the reactant with fewer grams (or fewer moles) the limiting reactant without using the coefficients.",
   "Dividing theoretical by actual in percent yield, which gives a value over 100%.",
   "Using an unbalanced equation; balance first, every time."
  ],
  "examples": [
   {
    "q": "N_2 + 3 H_2 → 2 NH_3. How many moles of NH_3 form from 4.50 mol H_2 (N_2 in excess)?",
    "a": "mol NH_3 = 4.50 mol H_2 × (2 mol NH_3 ÷ 3 mol H_2) = 3.00 mol NH_3."
   },
   {
    "q": "2 H_2 + O_2 → 2 H_2O. What mass of water forms from 0.750 mol O_2 (H_2 in excess)? (H_2O = 18.02 g/mol)",
    "a": "mol H_2O = 0.750 × (2 ÷ 1) = 1.50 mol. Mass = 1.50 × 18.02 = 27.0 g H_2O."
   },
   {
    "q": "4 Al + 3 O_2 → 2 Al_2O_3. What mass of Al_2O_3 forms from 10.0 g Al? (Al 26.98, Al_2O_3 101.96 g/mol)",
    "a": "10.0 ÷ 26.98 = 0.3706 mol Al; × (2 ÷ 4) = 0.1853 mol Al_2O_3; × 101.96 = 18.9 g Al_2O_3."
   },
   {
    "q": "2 Na + Cl_2 → 2 NaCl. 5.00 g Na reacts with 5.00 g Cl_2. Find the limiting reactant, the theoretical yield of NaCl, and the excess left. (Na 22.99, Cl_2 70.90, NaCl 58.44)",
    "a": "From Na: 5.00 ÷ 22.99 = 0.2175 mol Na → 0.2175 mol NaCl. From Cl_2: 5.00 ÷ 70.90 = 0.07052 mol → × 2 = 0.1410 mol NaCl. Cl_2 gives less, so Cl_2 is limiting. Theoretical yield = 0.1410 × 58.44 = 8.24 g NaCl. Na used = 0.1410 mol × 22.99 = 3.24 g, so 5.00 − 3.24 = 1.76 g Na is left."
   },
   {
    "q": "2 Na + Cl_2 → 2 NaCl. The theoretical yield of NaCl is 8.24 g, and 7.50 g NaCl is actually collected. What is the percent yield?",
    "a": "Percent yield = 7.50 ÷ 8.24 × 100% = 91.0%."
   },
   {
    "q": "2 H_2 + O_2 → 2 H_2O. 3.0 mol H_2 is mixed with 2.0 mol O_2. Which is limiting, how much H_2O forms, and how much excess remains?",
    "a": "From H_2: 3.0 × (2 ÷ 2) = 3.0 mol H_2O. From O_2: 2.0 × (2 ÷ 1) = 4.0 mol H_2O. H_2 is limiting; 3.0 mol H_2O forms. O_2 used = 3.0 × (1 ÷ 2) = 1.5 mol, so 2.0 − 1.5 = 0.5 mol O_2 remains."
   }
  ],
  "focus": [
   "Learn the road map g A → mol A → mol B → g B and the limiting-reactant rule (convert each reactant to the same product, smaller wins); write the percent yield formula from memory.",
   "Work the six examples with the solutions covered, writing each conversion factor with units and labels (mol H_2, mol NH_3) so the ratio is never upside down.",
   "From scratch: 3 mole-to-mole, 3 mass-to-mass, 3 limiting-reactant problems (one with grams, one asking for leftover excess), and 2 percent yield problems.",
   "Take the 10-question quiz; log every miss as ratio flipped, grams used in ratio, wrong limiting reactant, or yield formula inverted, then redo that problem."
  ],
  "quiz": [
   {
    "q": "2 H_2 + O_2 → 2 H_2O. How many moles of H_2O form from 3.00 mol O_2 with excess H_2?",
    "o": [
     "6.00 mol",
     "3.00 mol",
     "1.50 mol",
     "9.00 mol"
    ],
    "e": "3.00 mol O_2 × (2 mol H_2O ÷ 1 mol O_2) = 6.00 mol H_2O. 1.50 mol flips the ratio."
   },
   {
    "q": "N_2 + 3 H_2 → 2 NH_3. How many moles of H_2 are needed to make 0.600 mol NH_3?",
    "o": [
     "0.900 mol",
     "0.400 mol",
     "1.80 mol",
     "0.300 mol"
    ],
    "e": "0.600 mol NH_3 × (3 mol H_2 ÷ 2 mol NH_3) = 0.900 mol H_2. 0.400 mol uses the inverted ratio 2/3."
   },
   {
    "q": "CH_4 + 2 O_2 → CO_2 + 2 H_2O. What mass of CO_2 forms when 2.00 mol CH_4 burns completely? (CO_2 = 44.01 g/mol)",
    "o": [
     "88.0 g",
     "44.0 g",
     "176 g",
     "22.0 g"
    ],
    "e": "2.00 mol CH_4 × (1 mol CO_2 ÷ 1 mol CH_4) = 2.00 mol CO_2; × 44.01 = 88.0 g."
   },
   {
    "q": "2 Mg + O_2 → 2 MgO. What mass of MgO forms from 4.86 g Mg with excess O_2? (Mg 24.31, MgO 40.31 g/mol)",
    "o": [
     "8.06 g",
     "4.03 g",
     "16.1 g",
     "4.86 g"
    ],
    "e": "4.86 ÷ 24.31 = 0.200 mol Mg → 0.200 mol MgO (ratio 2 : 2); × 40.31 = 8.06 g. 4.86 g assumes mass is conserved one-to-one."
   },
   {
    "q": "What is the limiting reactant in a chemical reaction?",
    "o": [
     "The reactant that is used up first and determines the amount of product",
     "The reactant with the smallest mass at the start",
     "The reactant with the smallest coefficient",
     "The reactant left over when the reaction stops"
    ],
    "e": "The limiting reactant runs out first, so it caps the product. The reactant left over is the excess reactant; mass alone does not decide it."
   },
   {
    "q": "2 Al + 3 Cl_2 → 2 AlCl_3. If 2.0 mol Al reacts with 2.0 mol Cl_2, which is the limiting reactant?",
    "o": [
     "Cl_2",
     "Al",
     "AlCl_3",
     "Neither; they are present in the exact ratio"
    ],
    "e": "From Al: 2.0 × (2 ÷ 2) = 2.0 mol AlCl_3. From Cl_2: 2.0 × (2 ÷ 3) = 1.3 mol AlCl_3. Cl_2 makes less, so it is limiting."
   },
   {
    "q": "A reaction has a theoretical yield of 25.0 g, and 21.3 g of product is collected. What is the percent yield?",
    "o": [
     "85.2%",
     "117%",
     "3.70%",
     "46.3%"
    ],
    "e": "Percent yield = 21.3 ÷ 25.0 × 100% = 85.2%. Dividing 25.0 by 21.3 gives 117%, which is impossible."
   },
   {
    "q": "What is the theoretical yield of a reaction?",
    "o": [
     "The maximum amount of product calculated from the limiting reactant",
     "The amount of product actually collected in the lab",
     "The mass of all reactants added together",
     "The amount of excess reactant remaining"
    ],
    "e": "Theoretical yield is the calculated maximum from the limiting reactant; the actual yield is what is collected."
   },
   {
    "q": "Fe_2O_3 + 3 CO → 2 Fe + 3 CO_2. What mass of Fe can be made from 50.0 g Fe_2O_3 with excess CO? (Fe_2O_3 159.70, Fe 55.85 g/mol)",
    "o": [
     "35.0 g",
     "17.5 g",
     "50.0 g",
     "143 g"
    ],
    "e": "50.0 ÷ 159.70 = 0.3131 mol Fe_2O_3; × 2 = 0.6262 mol Fe; × 55.85 = 35.0 g. Forgetting the ×2 gives 17.5 g."
   },
   {
    "q": "2 H_2 + O_2 → 2 H_2O. A mixture contains 4.00 g H_2 and 16.0 g O_2. What is the theoretical yield of H_2O? (H_2 2.016, O_2 32.00, H_2O 18.02 g/mol)",
    "o": [
     "18.0 g",
     "35.8 g",
     "20.0 g",
     "9.01 g"
    ],
    "e": "H_2: 4.00 ÷ 2.016 = 1.98 mol → 1.98 mol H_2O. O_2: 16.0 ÷ 32.00 = 0.500 mol → 1.00 mol H_2O. O_2 is limiting: 1.00 × 18.02 = 18.0 g. 35.8 g wrongly uses H_2; 20.0 g just adds the masses."
   }
  ],
  "exam": [
   {
    "q": "C_3H_8 + 5 O_2 → 3 CO_2 + 4 H_2O. How many moles of O_2 are needed to burn 0.400 mol C_3H_8?",
    "o": [
     "2.00 mol",
     "0.0800 mol",
     "0.400 mol",
     "1.20 mol"
    ],
    "e": "0.400 mol C_3H_8 × (5 mol O_2 ÷ 1 mol C_3H_8) = 2.00 mol O_2. 1.20 mol uses the CO_2 coefficient by mistake."
   },
   {
    "q": "C_3H_8 + 5 O_2 → 3 CO_2 + 4 H_2O. What mass of O_2 is needed to burn 22.0 g C_3H_8? (C_3H_8 44.09, O_2 32.00 g/mol)",
    "o": [
     "79.8 g",
     "16.0 g",
     "110. g",
     "15.2 g"
    ],
    "e": "22.0 ÷ 44.09 = 0.499 mol C_3H_8; × 5 = 2.49 mol O_2; × 32.00 = 79.8 g. 110. g wrongly multiplies the grams (22.0 × 5)."
   },
   {
    "q": "N_2 + 3 H_2 → 2 NH_3. 2.00 mol N_2 is mixed with 3.00 mol H_2. How many moles of the excess reactant remain after the reaction?",
    "o": [
     "1.00 mol N_2",
     "1.00 mol H_2",
     "1.50 mol N_2",
     "0 mol; both are used up"
    ],
    "e": "From N_2: 2.00 × 2 = 4.00 mol NH_3; from H_2: 3.00 × (2 ÷ 3) = 2.00 mol NH_3, so H_2 is limiting. N_2 used = 3.00 × (1 ÷ 3) = 1.00 mol; 2.00 − 1.00 = 1.00 mol N_2 remains."
   },
   {
    "q": "2 KClO_3 → 2 KCl + 3 O_2. Heating 12.25 g KClO_3 produces 4.32 g O_2. What is the percent yield? (KClO_3 122.55, O_2 32.00 g/mol)",
    "o": [
     "90.0%",
     "35.3%",
     "111%",
     "60.0%"
    ],
    "e": "12.25 ÷ 122.55 = 0.1000 mol KClO_3; × (3 ÷ 2) = 0.1500 mol O_2; × 32.00 = 4.80 g theoretical. 4.32 ÷ 4.80 × 100% = 90.0%. 35.3% divides by the reactant mass instead of the theoretical yield."
   },
   {
    "q": "Why is the actual yield of a reaction usually less than the theoretical yield?",
    "o": [
     "Some product is lost in transfer or side reactions, and reactions may not go to completion",
     "The limiting reactant is always left over at the end",
     "Mass is destroyed during a chemical reaction",
     "The coefficients in the equation are only estimates"
    ],
    "e": "Mass is conserved; real lab losses, side reactions and incomplete reactions lower the amount actually collected."
   },
   {
    "q": "Zn + 2 HCl → ZnCl_2 + H_2. 6.54 g Zn reacts with 0.150 mol HCl. What mass of H_2 forms? (Zn 65.38, H_2 2.016 g/mol)",
    "o": [
     "0.151 g",
     "0.202 g",
     "0.302 g",
     "0.0750 g"
    ],
    "e": "Zn: 6.54 ÷ 65.38 = 0.100 mol → 0.100 mol H_2. HCl: 0.150 × (1 ÷ 2) = 0.0750 mol H_2. HCl is limiting: 0.0750 × 2.016 = 0.151 g H_2. 0.202 g uses Zn; 0.0750 g is moles, not grams."
   }
  ]
 },
 {
  "id": "s9",
  "n": "9",
  "ch": "Ch. 9",
  "title": "Electrons, Light & Electron Configurations",
  "tag": "c = λν · EM spectrum · Bohr ground/excited states · s p d f orbitals · 2n² · Aufbau, Pauli, Hund · configurations & ions · valence electrons · blocks",
  "weight": "Final: 0–2 of 50 (was on Midterm 2; review lightly)",
  "concepts": [
   "Light is a wave: <b>c = λν</b>, with c = 3.00 × 10^{8} m/s. Wavelength λ and frequency ν are <b>inversely</b> related: shorter wavelength means higher frequency and <b>higher energy</b>. Convert nm to m first (1 nm = 10^{−9} m).",
   "<b>EM spectrum</b>, from shortest wavelength (highest energy) to longest: gamma rays < X-rays < ultraviolet < visible < infrared < microwaves < radio waves. In visible light, violet (~400 nm) has more energy than red (~700 nm).",
   "<b>Bohr model</b>: electrons sit in fixed energy levels n = 1, 2, 3… The lowest arrangement is the <b>ground state</b>. Absorbing energy lifts an electron to a higher level (<b>excited state</b>); when it falls back, it emits light of a specific wavelength (line spectra).",
   "Each level n has n sublevels (s, p, d, f) and holds at most <b>2n^{2}</b> electrons: n = 1 → 2, n = 2 → 8, n = 3 → 18, n = 4 → 32. Sublevels: <b>s has 1 orbital (2 e−), p 3 orbitals (6), d 5 orbitals (10), f 7 orbitals (14)</b>.",
   "Filling rules: <b>Aufbau</b> fills lowest energy first (1s 2s 2p 3s 3p 4s 3d 4p 5s…); <b>Pauli</b> allows at most 2 electrons per orbital, with opposite spins; <b>Hund</b> puts one electron in each orbital of a sublevel before pairing.",
   "<b>Noble-gas shorthand</b> writes the previous noble gas in brackets: S = 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{4} = [Ne] 3s^{2} 3p^{4}. Note 4s fills before 3d: Fe = [Ar] 4s^{2} 3d^{6}.",
   "Simple ions: add electrons for anions (Cl^{−} = [Ne] 3s^{2} 3p^{6}), remove them for main-group cations (Na^{+} = 1s^{2} 2s^{2} 2p^{6}). These ions often match a noble gas (O^{2−}, Na^{+} and Ne all have 10 e−).",
   "<b>Valence electrons</b> are those in the highest n level (s + p for main-group elements) and equal the A-group number: Al 3, S 6, Cl 7. <b>Same group = same valence electrons</b>, which is why group members behave alike.",
   "<b>Blocks</b>: Groups 1A–2A (plus He) are the s block, 3A–8A the p block, transition metals the d block, lanthanides/actinides the f block. The <b>period number</b> equals the highest occupied principal energy level."
  ],
  "formulas": [
   "c = λν, with c = 3.00 × 10^{8} m/s;  λ = c ÷ ν;  ν = c ÷ λ",
   "1 nm = 1 × 10^{−9} m",
   "Max electrons in level n = 2n^{2}",
   "s 2 · p 6 · d 10 · f 14 electrons (1, 3, 5, 7 orbitals)",
   "Order: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p"
  ],
  "traps": [
   "Plugging nm straight into c = λν without converting to meters (answer off by 10^{9}).",
   "Thinking longer wavelength means more energy; it is the reverse.",
   "Confusing orbitals with electrons: a p sublevel has 3 orbitals but holds 6 electrons.",
   "Filling 3d before 4s, or counting d electrons as valence electrons for main-group elements.",
   "Removing electrons for an anion (or adding for a cation): negative charge means extra electrons."
  ],
  "examples": [
   {
    "q": "What is the wavelength, in nm, of light with frequency 5.00 × 10^{14} s^{−1}? (c = 3.00 × 10^{8} m/s)",
    "a": "λ = c ÷ ν = 3.00 × 10^{8} ÷ 5.00 × 10^{14} = 6.00 × 10^{−7} m. In nm: 6.00 × 10^{−7} m ÷ 10^{−9} m/nm = 600. nm (orange-red visible light)."
   },
   {
    "q": "What is the frequency of light with wavelength 500. nm? (c = 3.00 × 10^{8} m/s)",
    "a": "500. nm = 5.00 × 10^{−7} m. ν = 3.00 × 10^{8} ÷ 5.00 × 10^{−7} = 6.00 × 10^{14} s^{−1}."
   },
   {
    "q": "Write the full and noble-gas configurations for sulfur (Z = 16) and give its valence electrons.",
    "a": "16 e−: 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{4} = [Ne] 3s^{2} 3p^{4}. Valence electrons (n = 3) = 2 + 4 = 6, matching Group 6A. Period 3, p block."
   },
   {
    "q": "Write the configurations of Ca^{2+} (Z = 20) and O^{2−} (Z = 8).",
    "a": "Ca^{2+} has 20 − 2 = 18 e−: 1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{6} (same as Ar). O^{2−} has 8 + 2 = 10 e−: 1s^{2} 2s^{2} 2p^{6} (same as Ne)."
   },
   {
    "q": "For n = 4, how many sublevels, orbitals and electrons are possible?",
    "a": "Sublevels 4s, 4p, 4d, 4f (4). Orbitals 1 + 3 + 5 + 7 = 16. Electrons 2n^{2} = 2(4)^{2} = 32 (= 16 orbitals × 2)."
   },
   {
    "q": "Using Hund's rule, how many unpaired electrons does a ground-state nitrogen atom (1s^{2} 2s^{2} 2p^{3}) have?",
    "a": "The three 2p electrons go one into each of the three 2p orbitals before any pairing, so N has 3 unpaired electrons."
   }
  ],
  "focus": [
   "This skill is light on the final: spend the first 30 minutes reviewing c = λν with unit conversion, the EM order, and the s p d f capacities, then stop early if you feel solid.",
   "Work the six examples with answers covered, writing two configurations from the periodic table (read the blocks left to right) rather than from a memorized list.",
   "From scratch: 2 wavelength/frequency problems, 4 full and noble-gas configurations (one transition metal, two ions), and 4 valence-electron or block identifications.",
   "Take the 10-question quiz and log any miss; if you score 8 or more, move your remaining time to a heavier skill (stoichiometry or gases)."
  ],
  "quiz": [
   {
    "q": "Which list puts these types of radiation in order of increasing wavelength?",
    "o": [
     "X-rays < ultraviolet < infrared < radio waves",
     "Radio waves < infrared < ultraviolet < X-rays",
     "Ultraviolet < X-rays < radio waves < infrared",
     "Infrared < X-rays < ultraviolet < radio waves"
    ],
    "e": "From shortest to longest: gamma, X-ray, UV, visible, IR, microwave, radio. Radio < infrared < ultraviolet < X-rays is the order of increasing energy, not wavelength."
   },
   {
    "q": "What is the wavelength of a radio wave with frequency 2.50 × 10^{9} s^{−1}? (c = 3.00 × 10^{8} m/s)",
    "o": [
     "0.120 m",
     "8.33 m",
     "7.50 × 10^{17} m",
     "1.20 × 10^{−8} m"
    ],
    "e": "λ = c ÷ ν = 3.00 × 10^{8} ÷ 2.50 × 10^{9} = 0.120 m. 8.33 m divides ν by c; 7.50 × 10^{17} multiplies."
   },
   {
    "q": "As the wavelength of light decreases, what happens to its frequency and energy?",
    "o": [
     "Both increase",
     "Both decrease",
     "Frequency increases, energy decreases",
     "Both stay the same"
    ],
    "e": "c = λν is constant, so a smaller λ means a larger ν, and higher frequency carries more energy."
   },
   {
    "q": "How many electrons can a 3d sublevel hold?",
    "o": [
     "10",
     "5",
     "18",
     "6"
    ],
    "e": "A d sublevel has 5 orbitals × 2 electrons = 10. 5 is the number of orbitals; 18 is the whole n = 3 level."
   },
   {
    "q": "What is the maximum number of electrons in the n = 3 energy level?",
    "o": [
     "18",
     "8",
     "9",
     "32"
    ],
    "e": "2n^{2} = 2(3)^{2} = 18 (3s 2 + 3p 6 + 3d 10). 9 is n^{2}, the number of orbitals."
   },
   {
    "q": "What is the ground-state electron configuration of silicon (Z = 14)?",
    "o": [
     "1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{2}",
     "1s^{2} 2s^{2} 2p^{6} 3s^{2} 3p^{4}",
     "1s^{2} 2s^{2} 2p^{8} 3s^{2}",
     "1s^{2} 2s^{2} 2p^{6} 3p^{4}"
    ],
    "e": "Fill in order: 2 + 2 + 6 + 2 + 2 = 14. A p sublevel holds at most 6, so 2p^{8} is impossible, and 3s fills before 3p."
   },
   {
    "q": "How many valence electrons does selenium (Group 6A) have?",
    "o": [
     "6",
     "34",
     "4",
     "16"
    ],
    "e": "Se = [Ar] 4s^{2} 3d^{10} 4p^{4}; valence electrons are in n = 4: 2 + 4 = 6, the A-group number. The 3d electrons are not valence."
   },
   {
    "q": "What is the noble-gas configuration of potassium (Z = 19)?",
    "o": [
     "[Ar] 4s^{1}",
     "[Ar] 3d^{1}",
     "[Ne] 3s^{1}",
     "[Kr] 4s^{1}"
    ],
    "e": "Ar has 18 e−; the 19th goes into 4s, which fills before 3d. [Ne] 3s^{1} is sodium."
   },
   {
    "q": "In the Bohr model, what happens when an electron in an excited state drops to a lower energy level?",
    "o": [
     "It emits energy as light of a specific wavelength",
     "It absorbs energy as light",
     "It leaves the atom",
     "It gains a proton"
    ],
    "e": "Falling to a lower level releases the energy difference as a photon, which produces the lines in an emission spectrum. Absorbing energy moves it up."
   },
   {
    "q": "Which element has the configuration [Ne] 3s^{2} 3p^{5}?",
    "o": [
     "Chlorine",
     "Fluorine",
     "Argon",
     "Sulfur"
    ],
    "e": "10 + 2 + 5 = 17 electrons, so Z = 17: chlorine. Fluorine is [He] 2s^{2} 2p^{5} (same group, period 2)."
   }
  ],
  "exam": [
   {
    "q": "What is the electron configuration of the Na^{+} ion? (Na: Z = 11)",
    "o": [
     "1s^{2} 2s^{2} 2p^{6}",
     "1s^{2} 2s^{2} 2p^{6} 3s^{1}",
     "1s^{2} 2s^{2} 2p^{6} 3s^{2}",
     "1s^{2} 2s^{2} 2p^{5}"
    ],
    "e": "Na^{+} has 11 − 1 = 10 electrons: the 3s electron is removed, leaving the neon configuration. 3s^{2} wrongly adds an electron."
   },
   {
    "q": "The configuration [Ar] 4s^{2} 3d^{5} belongs to which element, and in which block is it?",
    "o": [
     "Manganese, d block",
     "Manganese, p block",
     "Chromium, d block",
     "Bromine, p block"
    ],
    "e": "18 + 2 + 5 = 25 electrons, so Z = 25: manganese. Its last electron enters a d sublevel, so it is in the d block."
   },
   {
    "q": "Which element has the same number of valence electrons as oxygen?",
    "o": [
     "Sulfur",
     "Nitrogen",
     "Fluorine",
     "Neon"
    ],
    "e": "Elements in the same group have the same valence electrons: O and S are both Group 6A with 6. N, F and Ne are in the same period as O, not the same group."
   },
   {
    "q": "Which statement is the Pauli exclusion principle?",
    "o": [
     "An orbital holds at most two electrons, and they must have opposite spins",
     "Electrons fill the lowest-energy orbitals first",
     "Electrons occupy orbitals of equal energy singly before pairing",
     "The maximum number of electrons in level n is 2n^{2}"
    ],
    "e": "Pauli limits each orbital to 2 electrons of opposite spin. Lowest-first is Aufbau; singly-before-pairing is Hund's rule."
   },
   {
    "q": "What is the frequency of blue light with a wavelength of 450. nm? (c = 3.00 × 10^{8} m/s)",
    "o": [
     "6.67 × 10^{14} s^{−1}",
     "6.67 × 10^{5} s^{−1}",
     "1.50 × 10^{−15} s^{−1}",
     "1.35 × 10^{2} s^{−1}"
    ],
    "e": "450. nm = 4.50 × 10^{−7} m; ν = 3.00 × 10^{8} ÷ 4.50 × 10^{−7} = 6.67 × 10^{14} s^{−1}. Forgetting the nm → m conversion gives 6.67 × 10^{5}."
   },
   {
    "q": "How many unpaired electrons does a ground-state oxygen atom (1s^{2} 2s^{2} 2p^{4}) have?",
    "o": [
     "2",
     "4",
     "0",
     "6"
    ],
    "e": "By Hund's rule, the four 2p electrons fill the three 2p orbitals as ↑↓, ↑, ↑: two orbitals each hold one unpaired electron, so 2."
   }
  ]
 },
 {
  "id": "s10",
  "n": "10",
  "ch": "Ch. 10",
  "title": "Bonding & Lewis Structures",
  "tag": "Ionic vs covalent · Electronegativity · Valence electrons · Octet & duet · Lewis structures · Multiple bonds · Lone pairs · Resonance",
  "weight": "Final: ~5 of 50",
  "concepts": [
   "<b>Ionic bond</b>: electrons are <i>transferred</i> from a metal to a nonmetal, making cations and anions held together by attraction (NaCl, MgO). <b>Covalent bond</b>: electrons are <i>shared</i> between nonmetals (H_2O, CO_2).",
   "<b>Electronegativity</b> is an atom's pull on shared electrons. It increases up a group and left to right across a period; F is the most electronegative element (then O, Cl, N).",
   "Bond type from the electronegativity difference (ΔEN): about 0–0.4 nonpolar covalent (Cl–Cl, C–H), about 0.4–2.0 polar covalent (H–Cl, O–H), above about 2.0 ionic (Na–Cl). Identical atoms always share equally.",
   "<b>Valence electrons</b> for main-group elements = the group's last digit: H 1, C 4, N 5, O 6, halogens 7. Lewis dot symbols show only these electrons.",
   "<b>Octet rule</b>: atoms bond until they are surrounded by 8 electrons. <b>Duet rule</b>: H only needs 2, so H always makes exactly one bond and is never central.",
   "Total valence electrons for a molecule = sum over all atoms. For a polyatomic ion, <b>add</b> one electron per negative charge and <b>subtract</b> one per positive charge (SO_4^{2−}: 6 + 4×6 + 2 = 32; NH_4^{+}: 5 + 4 − 1 = 8).",
   "Lewis steps: (1) count total valence e−; (2) put the least electronegative atom in the center (never H), connect with single bonds; (3) complete outer octets with lone pairs; (4) put leftovers on the central atom; (5) if the center lacks an octet, turn outer lone pairs into double or triple bonds. Ions go in brackets with the charge.",
   "A single bond = 1 shared pair (2 e−), double = 2 pairs (4 e−), triple = 3 pairs (6 e−). Examples: F_2 single, O_2 double, N_2 triple, HCN has one single and one triple bond.",
   "<b>Bonding pairs</b> are shared between atoms; <b>lone pairs</b> belong to one atom. CO_2 has 2 double bonds and 0 lone pairs on C; NH_3 has 3 bonding pairs and 1 lone pair on N.",
   "<b>Resonance</b>: when a double bond can sit in more than one equivalent place, draw all versions with ↔ (O_3 and SO_2 have 2, NO_3^{−} and CO_3^{2−} have 3). Common exceptions: B in BF_3 has only 6 e−; odd-electron molecules like NO cannot all have octets."
  ],
  "formulas": [
   "Valence e− (main group) = group number's last digit (H 1, C 4, N 5, O 6, F/Cl 7)",
   "Total e− for an ion = Σ valence e− + (negative charge) or − (positive charge)",
   "Shared e− needed ≈ (atoms × 8, H × 2) − available e−; bonds = shared e− ÷ 2",
   "ΔEN ≈ 0–0.4 nonpolar · 0.4–2.0 polar covalent · > 2.0 ionic"
  ],
  "traps": [
   "Forgetting the charge when counting electrons for a polyatomic ion (CO_3^{2−} is 24, not 22), or adding electrons for a positive ion (NH_4^{+} is 8, not 10).",
   "Putting H in the center or giving it more than one bond; H follows the duet rule.",
   "Counting the lone pairs on the central atom only when the question asks for the total (CCl_4 has 12 lone pairs total, 0 on C).",
   "Calling any bond between two nonmetals \"nonpolar\": only equal or nearly equal electronegativities share evenly (H–F is very polar).",
   "Leaving a central atom short of an octet instead of making a double or triple bond (CO_2 needs two C=O, N_2 needs N≡N)."
  ],
  "examples": [
   {
    "q": "How many valence electrons are in the carbonate ion, CO_3^{2−}?",
    "a": "C 4 + O 3 × 6 = 18 → 22; add 2 for the 2− charge → <b>24 valence electrons</b>."
   },
   {
    "q": "Draw the Lewis structure of CO_2 and count its lone pairs.",
    "a": "Total e− = 4 + 2 × 6 = 16. O–C–O with single bonds uses 4, octets on O use 12 → C has only 4 e−. Move one lone pair from each O into a bond: O=C=O. Result: 2 double bonds, <b>0 lone pairs on C</b>, 2 lone pairs on each O (4 total)."
   },
   {
    "q": "Draw the Lewis structure of the nitrate ion, NO_3^{−}. How many resonance structures does it have?",
    "a": "Total e− = 5 + 3 × 6 + 1 = 24. N in the center with three single bonds (6 e−), octets on the three O (18 e−) → 24 used, but N has only 6. Make one N=O double bond. The double bond can be on any of the three O atoms → <b>3 resonance structures</b>, drawn in brackets with a − charge."
   },
   {
    "q": "Draw HCN and identify its bonds.",
    "a": "Total e− = 1 + 4 + 5 = 10. C is central (H can't be): H–C–N uses 4 e−, 6 left go on N as lone pairs → C has only 4 e−. Move two N lone pairs into bonds: H–C≡N. <b>1 single bond + 1 triple bond</b>, 1 lone pair on N."
   },
   {
    "q": "Classify each bond as nonpolar covalent, polar covalent or ionic: Cl–Cl, H–Cl, Na–Cl.",
    "a": "Cl–Cl: identical atoms, ΔEN = 0 → <b>nonpolar covalent</b>. H–Cl: two nonmetals with different electronegativity → <b>polar covalent</b> (Cl is the partial negative end). Na–Cl: metal + nonmetal, large ΔEN → <b>ionic</b>."
   },
   {
    "q": "Why is BF_3 an exception to the octet rule?",
    "a": "Total e− = 3 + 3 × 7 = 24. Three B–F single bonds (6 e−) plus 3 lone pairs on each F (18 e−) = 24. B ends with only <b>6 electrons</b> (0 lone pairs on B); boron is stable with an incomplete octet."
   }
  ],
  "focus": [
   "Learn ionic vs covalent, the electronegativity trend and ΔEN cutoffs, and the 5-step Lewis method; memorize valence electrons by group and the ion-charge adjustment.",
   "Work the six examples by hand, especially CO_3^{2−}, NO_3^{−}, CO_2 and HCN; for each, write the total e− count before drawing anything.",
   "From scratch, draw Lewis structures for H_2O, NH_3, CH_4, CCl_4, O_2, N_2, C_2H_4, CH_2O, SO_2, O_3, NH_4^{+}, PO_4^{3−}; count bonding pairs, lone pairs and resonance forms for each.",
   "Take the 10-question quiz; in your error log note whether each miss was a counting error, an octet/duet error or a bond-polarity error, and redraw that structure."
  ],
  "quiz": [
   {
    "q": "How many valence electrons are in the sulfate ion, SO_4^{2−}?",
    "o": [
     "32",
     "30",
     "34",
     "24"
    ],
    "e": "S 6 + 4 × O 6 = 30, plus 2 for the 2− charge = 32."
   },
   {
    "q": "Which pair of elements is most likely to form an ionic bond?",
    "o": [
     "Na and Cl",
     "C and O",
     "H and Cl",
     "N and N"
    ],
    "e": "Ionic bonds form between a metal and a nonmetal (electron transfer); the other pairs are nonmetals that share electrons."
   },
   {
    "q": "Which bond is the most polar?",
    "o": [
     "H–F",
     "H–Cl",
     "H–Br",
     "C–H"
    ],
    "e": "F is the most electronegative element, so H–F has the largest electronegativity difference."
   },
   {
    "q": "In the Lewis structure of NH_3, how many lone pairs are on the nitrogen atom?",
    "o": [
     "1",
     "0",
     "2",
     "3"
    ],
    "e": "8 valence e−: three N–H bonds use 6, the remaining 2 e− form one lone pair on N."
   },
   {
    "q": "What type of bond holds the two atoms together in N_2?",
    "o": [
     "A triple bond",
     "A single bond",
     "A double bond",
     "An ionic bond"
    ],
    "e": "10 valence e−: N≡N with one lone pair on each N gives both atoms an octet."
   },
   {
    "q": "How many total valence electrons are in HCN?",
    "o": [
     "10",
     "8",
     "12",
     "14"
    ],
    "e": "H 1 + C 4 + N 5 = 10."
   },
   {
    "q": "How many equivalent resonance structures can be drawn for the nitrate ion, NO_3^{−}?",
    "o": [
     "3",
     "1",
     "2",
     "4"
    ],
    "e": "The one N=O double bond can be placed on any of the three O atoms, giving 3 resonance structures."
   },
   {
    "q": "Which molecule has a central atom with fewer than eight electrons in its Lewis structure?",
    "o": [
     "BF_3",
     "CH_4",
     "NH_3",
     "H_2O"
    ],
    "e": "B in BF_3 has three single bonds and no lone pairs, so only 6 electrons."
   },
   {
    "q": "In the Lewis structure of formaldehyde, CH_2O, how many bonding pairs and lone pairs are there in total?",
    "o": [
     "4 bonding pairs, 2 lone pairs",
     "3 bonding pairs, 3 lone pairs",
     "4 bonding pairs, 4 lone pairs",
     "3 bonding pairs, 2 lone pairs"
    ],
    "e": "12 valence e−: two C–H and one C=O = 4 bonding pairs (8 e−); the other 4 e− are 2 lone pairs on O."
   },
   {
    "q": "Which statement about a covalent bond is correct?",
    "o": [
     "Electrons are shared between two nonmetal atoms.",
     "Electrons are transferred from a metal to a nonmetal.",
     "It forms only between atoms of the same element.",
     "It holds positive and negative ions together in a crystal."
    ],
    "e": "Covalent bonds share electrons between nonmetals; transfer and ion attraction describe ionic bonds."
   }
  ],
  "exam": [
   {
    "q": "How many valence electrons are in the phosphate ion, PO_4^{3−}?",
    "o": [
     "32",
     "29",
     "35",
     "26"
    ],
    "e": "P 5 + 4 × O 6 = 29, plus 3 for the 3− charge = 32."
   },
   {
    "q": "How many valence electrons are in the ammonium ion, NH_4^{+}?",
    "o": [
     "8",
     "9",
     "10",
     "6"
    ],
    "e": "N 5 + 4 × H 1 = 9, minus 1 for the + charge = 8."
   },
   {
    "q": "What is the bond between the two carbon atoms in acetylene, C_2H_2?",
    "o": [
     "A triple bond",
     "A single bond",
     "A double bond",
     "An ionic bond"
    ],
    "e": "10 valence e−: H–C≡C–H uses 2 + 6 + 2 = 10, giving each C an octet."
   },
   {
    "q": "How many lone pairs are in the Lewis structure of CCl_4 in total?",
    "o": [
     "12",
     "0",
     "4",
     "8"
    ],
    "e": "32 valence e−: four C–Cl bonds use 8, the other 24 e− are 3 lone pairs on each of the 4 Cl = 12."
   },
   {
    "q": "Which element has the highest electronegativity?",
    "o": [
     "F",
     "O",
     "Cl",
     "Cs"
    ],
    "e": "Electronegativity increases up and to the right; fluorine is the most electronegative element."
   },
   {
    "q": "Which bond is nonpolar covalent?",
    "o": [
     "Cl–Cl",
     "H–Cl",
     "O–H",
     "Na–Cl"
    ],
    "e": "Two identical atoms have ΔEN = 0 and share the electrons equally."
   }
  ]
 },
 {
  "id": "s11",
  "n": "11",
  "ch": "Ch. 10",
  "title": "VSEPR: Molecular Shape & Polarity",
  "tag": "Electron domains · Electron vs molecular geometry · Bond angles · Polar vs nonpolar",
  "weight": "Final: ~5 of 50",
  "concepts": [
   "<b>VSEPR</b>: electron groups around the central atom repel and spread as far apart as possible. Draw the Lewis structure first, then count groups on the <i>central</i> atom.",
   "An <b>electron domain</b> is any lone pair or any bond. A double or triple bond counts as <b>one</b> domain, the same as a single bond.",
   "<b>Electron geometry</b> uses all domains (bonds + lone pairs); <b>molecular geometry</b> describes only where the atoms are. With no lone pairs on the center, the two names are the same.",
   "2 domains → linear, 180° (CO_2, HCN). 3 domains, 0 lone pairs → trigonal planar, 120° (BF_3, CH_2O). 3 domains with 1 lone pair → electron geometry trigonal planar, molecular <b>bent</b>, a bit under 120° (SO_2, O_3).",
   "4 domains, 0 lone pairs → tetrahedral, 109.5° (CH_4, CCl_4, NH_4^{+}). 4 domains with 1 lone pair → <b>trigonal pyramidal</b>, about 107° in NH_3 (PCl_3 has the same shape). 4 domains with 2 lone pairs → <b>bent</b>, about 104.5° in H_2O (H_2S has the same shape).",
   "Lone pairs repel more strongly than bonding pairs, so they squeeze bond angles: 109.5° (CH_4) > ~107° (NH_3) > ~104.5° (H_2O).",
   "A molecule is <b>polar</b> if it has polar bonds <i>and</i> its shape lets the bond dipoles add up instead of canceling. Symmetrical shapes with identical outer atoms (linear CO_2, trigonal planar BF_3, tetrahedral CCl_4) are <b>nonpolar</b> even though their bonds are polar.",
   "Bent and trigonal pyramidal molecules (H_2O, NH_3, SO_2) are polar. A symmetric shape with <i>different</i> outer atoms (CH_2Cl_2, CH_3Cl, HCN, CH_2O) is also polar."
  ],
  "formulas": [
   "Domains = bonded atoms + lone pairs on the central atom (double/triple bond = 1)",
   "2 → linear 180° · 3 → trigonal planar 120° · 4 → tetrahedral 109.5°",
   "4 domains: 0 LP tetrahedral 109.5° · 1 LP trigonal pyramidal ~107° · 2 LP bent ~104.5°",
   "3 domains: 1 LP → bent, < 120°",
   "Polar molecule = polar bonds + asymmetric shape (or different outer atoms)"
  ],
  "traps": [
   "Counting a double or triple bond as 2 or 3 domains (CO_2 has 2 domains, not 4).",
   "Naming the molecular geometry by the electron geometry: NH_3 is electron-tetrahedral but molecular trigonal pyramidal, not tetrahedral.",
   "Assuming every bent molecule is 104.5°: SO_2 is bent from 3 domains (just under 120°), H_2O is bent from 4 domains (~104.5°).",
   "Calling CO_2 or CCl_4 polar because they contain polar bonds; symmetry cancels the dipoles.",
   "Forgetting lone pairs on the central atom when you skipped the Lewis structure (NH_3 and BF_3 look alike as formulas but differ by one lone pair)."
  ],
  "examples": [
   {
    "q": "Give the electron geometry, molecular geometry, bond angle and polarity of CH_4.",
    "a": "8 e−: four C–H bonds, 0 lone pairs → 4 domains. Electron and molecular geometry both <b>tetrahedral</b>, <b>109.5°</b>. Identical outer atoms in a symmetric shape → <b>nonpolar</b>."
   },
   {
    "q": "Give the electron geometry, molecular geometry and bond angle of NH_3. Is it polar?",
    "a": "8 e−: three N–H bonds + 1 lone pair = 4 domains → electron geometry <b>tetrahedral</b>. With one position a lone pair, molecular geometry is <b>trigonal pyramidal</b>, about <b>107°</b>. The lone pair makes it asymmetric → <b>polar</b>."
   },
   {
    "q": "Describe the shape of H_2O.",
    "a": "8 e−: two O–H bonds + 2 lone pairs = 4 domains → electron geometry tetrahedral, molecular geometry <b>bent</b>, about <b>104.5°</b> (two lone pairs squeeze the angle more than one does in NH_3). Bent → <b>polar</b>."
   },
   {
    "q": "SO_2 has one S=O double bond, one S–O single bond and one lone pair on S. Give its electron and molecular geometry.",
    "a": "Domains on S: 2 bonds + 1 lone pair = 3 → electron geometry <b>trigonal planar</b>. One domain is a lone pair → molecular geometry <b>bent</b>, angle slightly <b>less than 120°</b>. Polar. (It has 2 resonance structures.)"
   },
   {
    "q": "Why is CO_2 nonpolar although each C=O bond is polar?",
    "a": "C has 2 domains (two double bonds, 0 lone pairs) → <b>linear, 180°</b>. The two equal C=O dipoles point in opposite directions and <b>cancel</b>, so the molecule is nonpolar."
   },
   {
    "q": "Compare BF_3 and NH_3.",
    "a": "BF_3: 3 bonds, 0 lone pairs on B → <b>trigonal planar, 120°, nonpolar</b>. NH_3: 3 bonds + 1 lone pair on N → electron-tetrahedral, molecular <b>trigonal pyramidal, ~107°, polar</b>. Same number of bonded atoms, different shapes because of the lone pair."
   }
  ],
  "focus": [
   "Learn the domain-count table (2, 3, 4 domains with 0, 1, 2 lone pairs), the angle ladder 180 / 120 / <120 / 109.5 / ~107 / ~104.5, and the rule for polarity.",
   "Work the six examples, always writing three things: domains on the center, electron geometry, molecular geometry; then decide polarity by symmetry.",
   "From scratch, build a table for CO_2, HCN, BF_3, CH_2O, SO_2, O_3, CH_4, CCl_4, CH_2Cl_2, NH_4^{+}, NH_3, PCl_3, H_2O, H_2S: domains, lone pairs, both geometries, angle, polar or not.",
   "Take the quiz; log each miss as a domain-count, geometry-name, angle or polarity error and redo that molecule's table row."
  ],
  "quiz": [
   {
    "q": "What is the molecular geometry of CH_4?",
    "o": [
     "Tetrahedral",
     "Trigonal planar",
     "Trigonal pyramidal",
     "Square planar"
    ],
    "e": "C has 4 bonding domains and no lone pairs, so the shape is tetrahedral."
   },
   {
    "q": "What is the approximate H–N–H bond angle in NH_3?",
    "o": [
     "107°",
     "109.5°",
     "120°",
     "104.5°"
    ],
    "e": "4 domains with 1 lone pair: the lone pair compresses the tetrahedral 109.5° to about 107°."
   },
   {
    "q": "What is the molecular geometry of H_2O?",
    "o": [
     "Bent",
     "Linear",
     "Tetrahedral",
     "Trigonal pyramidal"
    ],
    "e": "O has 2 bonds and 2 lone pairs (4 domains); with only two atoms attached the shape is bent."
   },
   {
    "q": "CO_2 is best described as",
    "o": [
     "linear and nonpolar",
     "linear and polar",
     "bent and polar",
     "bent and nonpolar"
    ],
    "e": "2 domains on C give a linear 180° shape; the two equal C=O dipoles cancel."
   },
   {
    "q": "What is the molecular geometry of BF_3?",
    "o": [
     "Trigonal planar",
     "Trigonal pyramidal",
     "Tetrahedral",
     "Bent"
    ],
    "e": "B has 3 bonding domains and no lone pairs, so the shape is trigonal planar (120°)."
   },
   {
    "q": "SO_2 has 3 electron domains on S, one of which is a lone pair. What are its electron geometry and molecular geometry?",
    "o": [
     "Trigonal planar; bent",
     "Tetrahedral; bent",
     "Trigonal planar; trigonal planar",
     "Linear; linear"
    ],
    "e": "3 domains give trigonal planar electron geometry; one is a lone pair, so the atoms form a bent shape."
   },
   {
    "q": "What is the molecular geometry of PCl_3?",
    "o": [
     "Trigonal pyramidal",
     "Trigonal planar",
     "Tetrahedral",
     "Bent"
    ],
    "e": "P has 3 bonds and 1 lone pair (4 domains), like NH_3, so the shape is trigonal pyramidal."
   },
   {
    "q": "Which molecule is polar?",
    "o": [
     "NH_3",
     "CO_2",
     "CCl_4",
     "BF_3"
    ],
    "e": "NH_3 is trigonal pyramidal, so its bond dipoles don't cancel; the other three are symmetric."
   },
   {
    "q": "How many electron domains are on the carbon atom in HCN?",
    "o": [
     "2",
     "3",
     "4",
     "5"
    ],
    "e": "C has one single bond and one triple bond and no lone pairs; each bond counts as one domain = 2."
   },
   {
    "q": "Which molecule has a bond angle of 109.5°?",
    "o": [
     "CCl_4",
     "H_2O",
     "BF_3",
     "CO_2"
    ],
    "e": "CCl_4 has 4 bonding domains and no lone pairs, giving the ideal tetrahedral angle."
   }
  ],
  "exam": [
   {
    "q": "What are the electron geometry and molecular geometry of H_2S?",
    "o": [
     "Tetrahedral; bent",
     "Tetrahedral; tetrahedral",
     "Trigonal planar; bent",
     "Linear; linear"
    ],
    "e": "S has 2 bonds and 2 lone pairs (4 domains): tetrahedral electron geometry, bent molecular geometry, like H_2O."
   },
   {
    "q": "Which molecule is nonpolar?",
    "o": [
     "CCl_4",
     "H_2O",
     "NH_3",
     "CH_2Cl_2"
    ],
    "e": "CCl_4 is tetrahedral with four identical C–Cl bonds, so the dipoles cancel; CH_2Cl_2 has mixed outer atoms and is polar."
   },
   {
    "q": "What is the molecular geometry of the ammonium ion, NH_4^{+}?",
    "o": [
     "Tetrahedral",
     "Trigonal pyramidal",
     "Square planar",
     "Bent"
    ],
    "e": "N has 4 bonds and no lone pairs in NH_4^{+}, so the shape is tetrahedral."
   },
   {
    "q": "Formaldehyde, CH_2O, has a C=O double bond and two C–H bonds with no lone pairs on C. What are its shape and polarity?",
    "o": [
     "Trigonal planar and polar",
     "Trigonal planar and nonpolar",
     "Tetrahedral and polar",
     "Bent and polar"
    ],
    "e": "3 domains on C give trigonal planar; the outer atoms differ (O vs H), so the dipoles don't cancel."
   },
   {
    "q": "Which molecule has the smallest bond angle?",
    "o": [
     "H_2O",
     "NH_3",
     "CH_4",
     "BF_3"
    ],
    "e": "Two lone pairs squeeze H_2O to about 104.5°, versus about 107° (NH_3), 109.5° (CH_4) and 120° (BF_3)."
   },
   {
    "q": "In VSEPR theory, how many electron domains does a double bond count as?",
    "o": [
     "1",
     "2",
     "3",
     "4"
    ],
    "e": "Any bond, whether single, double or triple, counts as one electron domain."
   }
  ]
 },
 {
  "id": "s12",
  "n": "12",
  "ch": "Ch. 11",
  "title": "Gases & the Gas Laws",
  "tag": "Pressure units · Boyle · Charles · Gay-Lussac · Avogadro · Combined · PV = nRT · STP · Dalton · Gas stoichiometry · KMT",
  "weight": "Final: ~6 of 50",
  "concepts": [
   "<b>Pressure</b> is force per area from gas particles hitting walls. 1 atm = 760 mmHg = 760 torr = 101.325 kPa = 14.7 psi. Convert with these as conversion factors.",
   "<b>Temperature must be in kelvin</b> in every gas law: K = °C + 273.15 (some keys use 273). Using °C is the most common mistake.",
   "<b>Boyle's law</b> (constant T, n): P and V are inversely related, P_1V_1 = P_2V_2. Squeeze the gas → pressure rises.",
   "<b>Charles's law</b> (constant P, n): V_1/T_1 = V_2/T_2, volume rises with kelvin temperature. <b>Gay-Lussac's law</b> (constant V, n): P_1/T_1 = P_2/T_2.",
   "<b>Avogadro's law</b> (constant P, T): V_1/n_1 = V_2/n_2, more moles → more volume. The <b>combined gas law</b> P_1V_1/T_1 = P_2V_2/T_2 handles any change in P, V and T together.",
   "<b>Ideal gas law</b> PV = nRT with R = 0.0821 L·atm/(mol·K): P in atm, V in L, T in K. Use it when one set of conditions is given and you need P, V, n or T. Molar mass M = mass ÷ n; at STP, M = density × 22.4.",
   "<b>STP</b> = 0 °C (273 K) and 1 atm; 1 mol of any ideal gas occupies <b>22.4 L</b> at STP. Gas stoichiometry: L at STP ↔ mol (÷ or × 22.4) ↔ mole ratio ↔ mol of other substance.",
   "<b>Dalton's law</b>: P_{total} = P_1 + P_2 + …. A gas collected over water is mixed with water vapor, so P_{gas} = P_{total} − P_{water}.",
   "<b>Kinetic molecular theory</b>: gas particles are tiny compared with the space between them, move randomly in straight lines, have elastic collisions and no attractions, and their average kinetic energy is proportional to kelvin temperature."
  ],
  "formulas": [
   "1 atm = 760 mmHg = 760 torr = 101.325 kPa · K = °C + 273.15",
   "P_1V_1 = P_2V_2 · V_1/T_1 = V_2/T_2 · P_1/T_1 = P_2/T_2 · V_1/n_1 = V_2/n_2",
   "P_1V_1/T_1 = P_2V_2/T_2",
   "PV = nRT, R = 0.0821 L·atm/(mol·K)",
   "STP: 1 mol = 22.4 L · M = d × 22.4 (at STP)",
   "P_{total} = P_1 + P_2 + … · P_{gas} = P_{total} − P_{water}"
  ],
  "traps": [
   "Plugging in °C instead of K (a change from 25 °C to 75 °C does not triple the volume).",
   "Inverting the ratio: for Boyle, higher pressure must give a smaller volume; check the direction before you calculate.",
   "Using R = 0.0821 with P in torr or V in mL; convert to atm and L first.",
   "Forgetting to subtract water vapor pressure for a gas collected over water.",
   "Using grams in the mole ratio of gas stoichiometry instead of moles."
  ],
  "examples": [
   {
    "q": "A gas occupies 5.00 L at 1.20 atm and 27 °C. What is its volume at STP?",
    "a": "T_1 = 27 + 273.15 = 300.15 K, T_2 = 273.15 K. V_2 = V_1 × (P_1/P_2) × (T_2/T_1) = 5.00 × (1.20/1.00) × (273.15/300.15) = <b>5.46 L</b>."
   },
   {
    "q": "A 2.50 L balloon at 25.0 °C is warmed to 75.0 °C at constant pressure. Find the new volume.",
    "a": "Charles: T_1 = 298.15 K, T_2 = 348.15 K. V_2 = 2.50 × 348.15/298.15 = <b>2.92 L</b>. (Using °C would wrongly give 7.50 L.)"
   },
   {
    "q": "How many moles of gas are in 5.00 L at 2.00 atm and 300. K?",
    "a": "n = PV/RT = (2.00 × 5.00)/(0.0821 × 300.) = 10.0/24.63 = <b>0.406 mol</b>."
   },
   {
    "q": "A 1.25 g gas sample fills 0.500 L at 1.00 atm and 273 K. Find its molar mass.",
    "a": "n = PV/RT = (1.00 × 0.500)/(0.0821 × 273) = 0.02231 mol. M = 1.25 g ÷ 0.02231 mol = <b>56.0 g/mol</b>."
   },
   {
    "q": "H_2 is collected over water at a total pressure of 745 torr. The vapor pressure of water is 21.1 torr. What is the pressure of the H_2?",
    "a": "Dalton: P_{H2} = 745 − 21.1 = 723.9 → <b>724 torr</b> (round to the ones place, like 745)."
   },
   {
    "q": "Zn + 2 HCl → ZnCl_2 + H_2. What volume of H_2 at STP forms from 6.54 g Zn (65.38 g/mol)?",
    "a": "6.54 g ÷ 65.38 g/mol = 0.1000 mol Zn → 1 : 1 → 0.1000 mol H_2 × 22.4 L/mol = <b>2.24 L</b>."
   }
  ],
  "focus": [
   "Learn which variable is held constant in each named law, the pressure conversions, K = °C + 273.15, PV = nRT units, 22.4 L at STP, and Dalton's subtraction for gas over water.",
   "Work the six examples, writing a P/V/T/n table with initial and final columns before solving; predict whether the answer should go up or down.",
   "From scratch, solve one problem of each type: unit conversion, Boyle, Charles, Gay-Lussac, Avogadro, combined, PV = nRT for n and for T, molar mass from gas data, gas over water, and a gas-stoichiometry problem at STP.",
   "Take the quiz; for each miss log whether it was units (°C, torr, mL), an inverted ratio, a wrong law, or a mole-ratio error, and rework it."
  ],
  "quiz": [
   {
    "q": "Convert 0.875 atm to mmHg (1 atm = 760 mmHg).",
    "o": [
     "665 mmHg",
     "869 mmHg",
     "0.00115 mmHg",
     "760 mmHg"
    ],
    "e": "0.875 atm × 760 mmHg/atm = 665 mmHg."
   },
   {
    "q": "A gas occupies 6.00 L at 1.20 atm. At constant temperature, what is its volume at 3.60 atm?",
    "o": [
     "2.00 L",
     "18.0 L",
     "0.720 L",
     "4.80 L"
    ],
    "e": "Boyle: V_2 = (1.20 × 6.00)/3.60 = 2.00 L; higher pressure, smaller volume."
   },
   {
    "q": "A 2.50 L gas sample at 25.0 °C is heated to 75.0 °C at constant pressure. What is the new volume? (K = °C + 273.15)",
    "o": [
     "2.92 L",
     "7.50 L",
     "2.14 L",
     "0.833 L"
    ],
    "e": "Charles: 2.50 × 348.15/298.15 = 2.92 L. Using °C gives 7.50 L; inverting gives 2.14 L."
   },
   {
    "q": "A sealed rigid container of gas is at 1.50 atm and 20.0 °C. What is the pressure at 80.0 °C? (K = °C + 273.15)",
    "o": [
     "1.81 atm",
     "6.00 atm",
     "1.25 atm",
     "0.375 atm"
    ],
    "e": "Gay-Lussac: 1.50 × 353.15/293.15 = 1.81 atm."
   },
   {
    "q": "How many moles of gas are in 5.00 L at 2.00 atm and 300. K? (R = 0.0821 L·atm/(mol·K))",
    "o": [
     "0.406 mol",
     "2.46 mol",
     "0.203 mol",
     "24.6 mol"
    ],
    "e": "n = PV/RT = (2.00 × 5.00)/(0.0821 × 300.) = 0.406 mol."
   },
   {
    "q": "What volume does 0.250 mol of N_2 occupy at STP? (1 mol = 22.4 L at STP)",
    "o": [
     "5.60 L",
     "89.6 L",
     "0.0112 L",
     "22.4 L"
    ],
    "e": "0.250 mol × 22.4 L/mol = 5.60 L."
   },
   {
    "q": "O_2 is collected over water at a total pressure of 755 torr. The vapor pressure of water is 23.8 torr. What is the pressure of the O_2?",
    "o": [
     "731 torr",
     "779 torr",
     "755 torr",
     "23.8 torr"
    ],
    "e": "Dalton: 755 − 23.8 = 731.2 → 731 torr."
   },
   {
    "q": "A balloon holds 0.200 mol of gas in 3.00 L. At constant T and P, what is its volume when it holds 0.500 mol?",
    "o": [
     "7.50 L",
     "1.20 L",
     "0.300 L",
     "3.30 L"
    ],
    "e": "Avogadro: V_2 = 3.00 L × 0.500/0.200 = 7.50 L."
   },
   {
    "q": "According to the kinetic molecular theory, the average kinetic energy of gas particles is proportional to the",
    "o": [
     "kelvin temperature",
     "Celsius temperature",
     "volume of the container",
     "molar mass of the gas"
    ],
    "e": "KMT: average kinetic energy is directly proportional to absolute (kelvin) temperature."
   },
   {
    "q": "A gas has a density of 1.96 g/L at STP. What is its molar mass? (1 mol = 22.4 L at STP)",
    "o": [
     "43.9 g/mol",
     "11.4 g/mol",
     "0.0875 g/mol",
     "22.4 g/mol"
    ],
    "e": "M = d × 22.4 L/mol = 1.96 × 22.4 = 43.9 g/mol."
   }
  ],
  "exam": [
   {
    "q": "A gas occupies 4.00 L at 1.00 atm and 27 °C. What is its volume at 2.00 atm and 127 °C? (K = °C + 273.15)",
    "o": [
     "2.67 L",
     "9.41 L",
     "1.50 L",
     "6.00 L"
    ],
    "e": "Combined: 4.00 × (1.00/2.00) × (400.15/300.15) = 2.67 L. Using °C would give 9.41 L."
   },
   {
    "q": "2 H_2 + O_2 → 2 H_2O. What volume of O_2 at STP reacts completely with 8.00 g H_2 (2.02 g/mol)?",
    "o": [
     "44.4 L",
     "88.7 L",
     "89.6 L",
     "22.2 L"
    ],
    "e": "8.00/2.02 = 3.96 mol H_2 → ÷ 2 = 1.98 mol O_2 × 22.4 = 44.4 L."
   },
   {
    "q": "What volume does 16.0 g of O_2 (32.00 g/mol) occupy at 1.00 atm and 25 °C? (R = 0.0821 L·atm/(mol·K), K = °C + 273.15)",
    "o": [
     "12.2 L",
     "1.03 L",
     "24.5 L",
     "11.2 L"
    ],
    "e": "n = 0.500 mol; V = nRT/P = 0.500 × 0.0821 × 298.15/1.00 = 12.2 L. Using 25 instead of 298.15 K gives 1.03 L."
   },
   {
    "q": "Which pressure is equal to 1 atm?",
    "o": [
     "760 torr",
     "1 mmHg",
     "76 torr",
     "101.325 Pa"
    ],
    "e": "1 atm = 760 torr = 760 mmHg = 101.325 kPa (not Pa)."
   },
   {
    "q": "0.500 mol of gas is held in a 10.0 L container at 1.50 atm. What is its temperature in kelvin? (R = 0.0821 L·atm/(mol·K))",
    "o": [
     "365 K",
     "0.274 K",
     "92 K",
     "183 K"
    ],
    "e": "T = PV/nR = (1.50 × 10.0)/(0.500 × 0.0821) = 365 K."
   },
   {
    "q": "At constant temperature and amount of gas, how are pressure and volume related?",
    "o": [
     "Inversely: as P increases, V decreases",
     "Directly: as P increases, V increases",
     "They are unrelated",
     "V depends only on temperature"
    ],
    "e": "Boyle's law, P_1V_1 = P_2V_2: pressure and volume are inversely proportional."
   }
  ]
 },
 {
  "id": "s13",
  "n": "13",
  "ch": "Ch. 13",
  "title": "Solutions: Molarity & Dilution",
  "tag": "Solute & solvent · Solubility · Saturation · Like dissolves like · Mass percent · Molarity · Dilution · Solution stoichiometry",
  "weight": "Final: ~2 of 50",
  "concepts": [
   "A <b>solution</b> is a homogeneous mixture. The <b>solvent</b> is the component present in the largest amount; the <b>solute</b> is what is dissolved. Solvents can be solid, liquid or gas (air, brass, salt water).",
   "<b>Aqueous</b> (aq) means water is the solvent.",
   "<b>Like dissolves like</b>: polar and ionic solutes dissolve in polar solvents (NaCl, sugar, ethanol in water); nonpolar solutes dissolve in nonpolar solvents (oil or I_2 in hexane). Oil and water don't mix.",
   "<b>Solubility and temperature</b>: most solids become <i>more</i> soluble as T rises; gases become <i>less</i> soluble as T rises (warm soda goes flat). Crushing a solid (more surface area), stirring and heating make it dissolve <i>faster</i>.",
   "<b>Unsaturated</b>: holds less than the maximum, more will dissolve. <b>Saturated</b>: holds the maximum at that temperature, extra solid stays undissolved. <b>Supersaturated</b>: holds more than the maximum, unstable, crystallizes if disturbed or seeded.",
   "<b>Mass percent</b> = mass solute ÷ mass of <i>solution</i> × 100, where solution = solute + solvent.",
   "<b>Molarity</b> M = mol solute ÷ liters of solution. Convert mL to L. Rearranged: mol = M × V(L), and V = mol ÷ M.",
   "<b>Dilution</b>: adding solvent keeps the moles of solute the same, so M_1V_1 = M_2V_2 (V can stay in mL if both sides use mL).",
   "<b>Solution stoichiometry</b>: M × V gives moles of each reactant → mole ratio from the balanced equation → moles of product → grams. With two reactants, find the limiting reactant first (the one that makes less product)."
  ],
  "formulas": [
   "Mass % = (g solute ÷ g solution) × 100; g solution = g solute + g solvent",
   "M = mol solute ÷ L solution",
   "mol = M × V(L)",
   "M_1V_1 = M_2V_2",
   "M × V → mol A → (mole ratio) → mol B → × molar mass → g B"
  ],
  "traps": [
   "Dividing by the mass of the solvent instead of the whole solution in mass percent (12.0 g in 88.0 g water is 12.0%, not 13.6%).",
   "Leaving volume in mL in M = mol/L (gives answers 1000× too small).",
   "Thinking gases dissolve better in warm water; gas solubility drops as temperature rises.",
   "In a precipitate problem, skipping the limiting-reactant check or ignoring a 2 : 1 mole ratio.",
   "Using the final volume of a dilution as the volume of water added (water added = V_2 − V_1)."
  ],
  "examples": [
   {
    "q": "What is the molarity of a solution made by dissolving 20.0 g NaCl (58.44 g/mol) in enough water to make 500. mL?",
    "a": "20.0/58.44 = 0.3422 mol; 500. mL = 0.500 L. M = 0.3422/0.500 = <b>0.684 M</b>."
   },
   {
    "q": "How many moles of solute are in 400. mL of 0.200 M KNO_3?",
    "a": "mol = M × V = 0.200 mol/L × 0.400 L = <b>0.0800 mol</b>."
   },
   {
    "q": "300. mL of 0.400 M HCl is diluted to 800. mL. What is the new concentration?",
    "a": "M_2 = M_1V_1/V_2 = (0.400 × 300.)/800. = <b>0.150 M</b>."
   },
   {
    "q": "What is the mass percent of a solution made from 10.0 g sugar and 90.0 g water?",
    "a": "Solution mass = 10.0 + 90.0 = 100.0 g. Mass % = 10.0/100.0 × 100 = <b>10.0%</b>."
   },
   {
    "q": "20.0 mL of 0.150 M BaCl_2 is mixed with 15.0 mL of 0.100 M Na_2SO_4. BaCl_2 + Na_2SO_4 → BaSO_4(s) + 2 NaCl. What mass of BaSO_4 (233.39 g/mol) precipitates?",
    "a": "mol BaCl_2 = 0.0200 × 0.150 = 0.00300; mol Na_2SO_4 = 0.0150 × 0.100 = 0.00150. Ratio 1 : 1 → Na_2SO_4 is <b>limiting</b> → 0.00150 mol BaSO_4 × 233.39 = <b>0.350 g</b>."
   },
   {
    "q": "A can of soda is left in a warm car. Why does it go flat faster than a cold one?",
    "a": "CO_2 is a gas, and <b>gas solubility decreases as temperature increases</b>, so more CO_2 escapes from the warm liquid."
   }
  ],
  "focus": [
   "Learn the vocabulary (solute, solvent, aqueous, unsaturated/saturated/supersaturated), the temperature and surface-area rules, like dissolves like, and the formulas for mass percent, molarity and dilution.",
   "Work the six examples, writing units on every number; for the precipitate problem, compute moles of both reactants and the product each could make.",
   "From scratch, do two molarity problems (one finding M, one finding grams), two dilutions (one finding M_2, one finding V_1), one mass percent, and one precipitate limiting-reactant problem.",
   "Take the quiz; log each miss as a unit (mL vs L), formula, or ratio error and rework it with full units."
  ],
  "quiz": [
   {
    "q": "What is the molarity of 11.7 g NaCl (58.44 g/mol) dissolved in enough water to make 250. mL of solution?",
    "o": [
     "0.801 M",
     "0.000801 M",
     "0.200 M",
     "46.8 M"
    ],
    "e": "11.7/58.44 = 0.200 mol; 0.200 mol ÷ 0.250 L = 0.801 M. Dividing by 250 mL gives 0.000801."
   },
   {
    "q": "How many moles of solute are in 150. mL of 0.500 M HCl?",
    "o": [
     "0.0750 mol",
     "75.0 mol",
     "0.300 mol",
     "3.33 mol"
    ],
    "e": "mol = M × V = 0.500 × 0.150 L = 0.0750 mol."
   },
   {
    "q": "50.0 mL of 6.00 M HCl is diluted to 300. mL. What is the new concentration?",
    "o": [
     "1.00 M",
     "36.0 M",
     "0.0278 M",
     "6.00 M"
    ],
    "e": "M_2 = (6.00 × 50.0)/300. = 1.00 M."
   },
   {
    "q": "What volume of 2.00 M NaOH is needed to make 500. mL of 0.250 M NaOH?",
    "o": [
     "62.5 mL",
     "4000 mL",
     "250. mL",
     "0.0625 mL"
    ],
    "e": "V_1 = M_2V_2/M_1 = (0.250 × 500.)/2.00 = 62.5 mL."
   },
   {
    "q": "What is the mass percent of sugar in a solution made from 12.0 g sugar and 88.0 g water?",
    "o": [
     "12.0%",
     "13.6%",
     "88.0%",
     "7.33%"
    ],
    "e": "12.0 ÷ (12.0 + 88.0) × 100 = 12.0%. Dividing by the water alone gives 13.6%."
   },
   {
    "q": "How does the solubility of a gas in water change as the water gets warmer?",
    "o": [
     "It decreases",
     "It increases",
     "It stays the same",
     "It increases, then stays constant"
    ],
    "e": "Gases are less soluble at higher temperature, which is why warm soda goes flat."
   },
   {
    "q": "Which substance would dissolve best in hexane, a nonpolar solvent?",
    "o": [
     "Octane, C_8H_18",
     "NaCl",
     "KNO_3",
     "Sucrose"
    ],
    "e": "Like dissolves like: nonpolar octane dissolves in nonpolar hexane; ionic and polar solutes do not."
   },
   {
    "q": "A solution holds more dissolved solute than it normally can at that temperature and crystallizes when a seed crystal is added. The solution was",
    "o": [
     "supersaturated",
     "saturated",
     "unsaturated",
     "dilute"
    ],
    "e": "Holding more than the maximum is supersaturated, which is unstable and crystallizes when disturbed."
   },
   {
    "q": "AgNO_3 + NaCl → AgCl(s) + NaNO_3. What mass of AgCl (143.32 g/mol) forms from 25.0 mL of 0.200 M AgNO_3 with excess NaCl?",
    "o": [
     "0.717 g",
     "717 g",
     "28.7 g",
     "0.00500 g"
    ],
    "e": "0.0250 L × 0.200 M = 0.00500 mol AgNO_3 → 0.00500 mol AgCl × 143.32 = 0.717 g."
   },
   {
    "q": "How many grams of KCl (74.55 g/mol) are needed to make 250. mL of 0.100 M KCl?",
    "o": [
     "1.86 g",
     "1860 g",
     "7.46 g",
     "0.0250 g"
    ],
    "e": "0.250 L × 0.100 M = 0.0250 mol × 74.55 g/mol = 1.86 g."
   }
  ],
  "exam": [
   {
    "q": "25.0 mL of 0.200 M Pb(NO_3)_2 is mixed with 30.0 mL of 0.300 M KI. Pb(NO_3)_2 + 2 KI → PbI_2(s) + 2 KNO_3. What mass of PbI_2 (461.0 g/mol) forms?",
    "o": [
     "2.07 g",
     "2.31 g",
     "4.15 g",
     "1.04 g"
    ],
    "e": "Pb(NO_3)_2: 0.00500 mol; KI: 0.00900 mol → 0.00450 mol PbI_2 (KI limiting, 2 : 1). 0.00450 × 461.0 = 2.07 g."
   },
   {
    "q": "In salt water, which component is the solvent?",
    "o": [
     "Water",
     "Sodium chloride",
     "Sodium ions",
     "Chloride ions"
    ],
    "e": "The solvent is the component present in the larger amount, here water."
   },
   {
    "q": "What does the label (aq) on NaCl(aq) mean?",
    "o": [
     "NaCl is dissolved in water",
     "NaCl is a pure liquid",
     "NaCl is a solid precipitate",
     "NaCl is dissolved in alcohol"
    ],
    "e": "Aqueous means water is the solvent."
   },
   {
    "q": "To what final volume must 25.0 mL of 12.0 M HCl be diluted to make 1.50 M HCl?",
    "o": [
     "200. mL",
     "3.13 mL",
     "450. mL",
     "175 mL"
    ],
    "e": "V_2 = M_1V_1/M_2 = (12.0 × 25.0)/1.50 = 200. mL (175 mL is the water added, not the final volume)."
   },
   {
    "q": "How many grams of solute are in 250. g of a 5.00% (by mass) solution?",
    "o": [
     "12.5 g",
     "50.0 g",
     "5.00 g",
     "1250 g"
    ],
    "e": "5.00/100 × 250. g = 12.5 g."
   },
   {
    "q": "Grinding a sugar cube into fine powder before stirring it into water",
    "o": [
     "increases the rate at which it dissolves",
     "increases the amount that can dissolve",
     "decreases the rate at which it dissolves",
     "makes the solution supersaturated"
    ],
    "e": "More surface area speeds dissolving; it doesn't change the maximum solubility."
   }
  ]
 },
 {
  "id": "s14",
  "n": "14",
  "ch": "Ch. 15 (course)",
  "title": "Acids & Bases: pH & Neutralization",
  "tag": "Properties · Arrhenius & Brønsted–Lowry · Conjugate pairs · Strong vs weak · Electrolytes · Kw · pH & pOH · Neutralization · Titration",
  "weight": "Final: ~3 of 50",
  "concepts": [
   "<b>Properties</b>: acids taste sour, turn blue litmus red, react with metals to give H_2 gas. Bases taste bitter, feel slippery, turn red litmus blue. Both conduct electricity in water.",
   "<b>Arrhenius</b>: an acid produces H^{+} (as H_3O^{+}) in water; a base produces OH^{−} in water. <b>Brønsted–Lowry</b>: an acid is a proton (H^{+}) <i>donor</i>; a base is a proton <i>acceptor</i> (so NH_3 is a base without containing OH).",
   "<b>Conjugate pairs</b> differ by one H^{+}. Remove an H^{+} from an acid → its conjugate base (HCl → Cl^{−}, H_2O → OH^{−}); add an H^{+} to a base → its conjugate acid (NH_3 → NH_4^{+}, H_2O → H_3O^{+}). Water can act as either.",
   "<b>Strong acids</b> ionize 100%: HCl, HBr, HI, HNO_3, H_2SO_4, HClO_4. <b>Strong bases</b>: group 1 hydroxides (NaOH, KOH) and Ca(OH)_2, Sr(OH)_2, Ba(OH)_2. Weak acids (HF, HC_2H_3O_2, H_2CO_3) and weak bases (NH_3) only partly ionize.",
   "<b>Electrolytes</b>: strong acids, strong bases and soluble salts are <b>strong electrolytes</b>; weak acids and weak bases are <b>weak electrolytes</b>; molecular compounds like sugar and ethanol are <b>nonelectrolytes</b> (do not dissociate).",
   "In water [H_3O^{+}][OH^{−}] = K_{w} = 1.0 × 10^{−14} at 25 °C. Neutral: [H_3O^{+}] = [OH^{−}] = 1.0 × 10^{−7} M. Acidic: [H_3O^{+}] > [OH^{−}], pH < 7. Basic: [OH^{−}] > [H_3O^{+}], pH > 7.",
   "pH = −log[H_3O^{+}], pOH = −log[OH^{−}], pH + pOH = 14.00; reverse with [H_3O^{+}] = 10^{−pH}. <b>Sig-fig rule</b>: the number of decimal places in pH equals the number of sig figs in the concentration (1.2 × 10^{−3} → pH 2.92). For a strong acid, [H_3O^{+}] = acid molarity.",
   "<b>Neutralization</b>: acid + base → salt + water (HCl + NaOH → NaCl + H_2O). <b>Titration</b>: at the equivalence point, moles of H^{+} from the acid = moles of OH^{−} from the base; use the balanced equation's mole ratio (H_2SO_4 needs 2 NaOH)."
  ],
  "formulas": [
   "[H_3O^{+}][OH^{−}] = 1.0 × 10^{−14}",
   "pH = −log[H_3O^{+}] · pOH = −log[OH^{−}] · pH + pOH = 14.00",
   "[H_3O^{+}] = 10^{−pH}",
   "Acid + base → salt + H_2O",
   "Titration: mol = M × V(L) for the known solution → mole ratio → mol of the other → M or V"
  ],
  "traps": [
   "Getting sig figs wrong in pH: 2 sig figs in the concentration → 2 decimal places in pH (3.5 × 10^{−4} → 3.46).",
   "Reporting pOH when the question asks for pH (find pOH from [OH^{−}], then pH = 14.00 − pOH).",
   "Ignoring the mole ratio in a titration with H_2SO_4 or Ca(OH)_2 (1 mol H_2SO_4 reacts with 2 mol NaOH).",
   "Mixing up conjugates: the conjugate base has one <i>fewer</i> H^{+} (HSO_4^{−} → SO_4^{2−}), the conjugate acid one <i>more</i>.",
   "Calling a concentrated weak acid \"strong\"; strong vs weak is about how completely it ionizes, not concentration."
  ],
  "examples": [
   {
    "q": "Find the pH of a solution with [H_3O^{+}] = 2.5 × 10^{−5} M.",
    "a": "pH = −log(2.5 × 10^{−5}) = 4.602 → <b>4.60</b> (2 sig figs in the concentration → 2 decimal places)."
   },
   {
    "q": "A solution has [OH^{−}] = 4.0 × 10^{−4} M. Find pOH and pH. Is it acidic or basic?",
    "a": "pOH = −log(4.0 × 10^{−4}) = <b>3.40</b>; pH = 14.00 − 3.40 = <b>10.60</b> → <b>basic</b>."
   },
   {
    "q": "What is [H_3O^{+}] when [OH^{−}] = 4.0 × 10^{−4} M?",
    "a": "[H_3O^{+}] = (1.0 × 10^{−14}) ÷ (4.0 × 10^{−4}) = <b>2.5 × 10^{−11} M</b>; much smaller than 10^{−7}, so basic."
   },
   {
    "q": "Identify the acid, base, conjugate acid and conjugate base: HSO_3^{−} + OH^{−} ⇌ SO_3^{2−} + H_2O.",
    "a": "HSO_3^{−} gives up H^{+} → <b>acid</b>; its conjugate base is <b>SO_3^{2−}</b>. OH^{−} accepts H^{+} → <b>base</b>; its conjugate acid is <b>H_2O</b>."
   },
   {
    "q": "Write the products of H_2SO_4 + 2 KOH.",
    "a": "Acid + base → salt + water: H_2SO_4 + 2 KOH → <b>K_2SO_4 + 2 H_2O</b>."
   },
   {
    "q": "How many mL of 0.250 M NaOH neutralize 25.0 mL of 0.100 M H_2SO_4? (H_2SO_4 + 2 NaOH → Na_2SO_4 + 2 H_2O)",
    "a": "mol H_2SO_4 = 0.0250 L × 0.100 = 0.00250 mol → × 2 = 0.00500 mol NaOH. V = 0.00500/0.250 = 0.0200 L = <b>20.0 mL</b>."
   }
  ],
  "focus": [
   "Learn acid/base properties, the Arrhenius and Brønsted–Lowry definitions, the list of strong acids and bases, the three electrolyte classes, K_{w}, and the pH/pOH formulas with the decimal-place sig-fig rule.",
   "Work the six examples, practicing the calculator keystrokes for −log and 10^{−pH}, and labeling every conjugate pair by drawing an arrow for the moving H^{+}.",
   "From scratch, compute pH and pOH for four concentrations (two [H_3O^{+}], two [OH^{−}]), find conjugates of HNO_3, HCO_3^{−}, NH_3 and H_2O, and solve two titrations (one 1 : 1, one 1 : 2).",
   "Take the quiz; log each miss as a sig-fig, pH-vs-pOH, conjugate, strong/weak or mole-ratio error and redo it."
  ],
  "quiz": [
   {
    "q": "What is the pH of a solution with [H_3O^{+}] = 3.5 × 10^{−4} M?",
    "o": [
     "3.46",
     "3.5",
     "10.54",
     "4.35"
    ],
    "e": "pH = −log(3.5 × 10^{−4}) = 3.456 → 3.46 (2 sig figs → 2 decimal places)."
   },
   {
    "q": "A solution has [OH^{−}] = 2.0 × 10^{−3} M. What is its pH?",
    "o": [
     "11.30",
     "2.70",
     "3.00",
     "11.0"
    ],
    "e": "pOH = −log(2.0 × 10^{−3}) = 2.70; pH = 14.00 − 2.70 = 11.30."
   },
   {
    "q": "What is [H_3O^{+}] in a solution with [OH^{−}] = 1.0 × 10^{−5} M?",
    "o": [
     "1.0 × 10^{−9} M",
     "1.0 × 10^{−5} M",
     "1.0 × 10^{9} M",
     "1.0 × 10^{−19} M"
    ],
    "e": "[H_3O^{+}] = (1.0 × 10^{−14}) ÷ (1.0 × 10^{−5}) = 1.0 × 10^{−9} M."
   },
   {
    "q": "What is the conjugate base of H_2SO_4?",
    "o": [
     "HSO_4^{−}",
     "SO_4^{2−}",
     "H_3SO_4^{+}",
     "H_2O"
    ],
    "e": "Remove one H^{+} from H_2SO_4 → HSO_4^{−}."
   },
   {
    "q": "In the reaction NH_3 + H_2O ⇌ NH_4^{+} + OH^{−}, which species acts as the Brønsted–Lowry acid?",
    "o": [
     "H_2O",
     "NH_3",
     "NH_4^{+}",
     "OH^{−}"
    ],
    "e": "H_2O donates an H^{+} to NH_3, becoming OH^{−}, so H_2O is the acid."
   },
   {
    "q": "Which of these is a strong acid?",
    "o": [
     "HNO_3",
     "HF",
     "HC_2H_3O_2",
     "H_2CO_3"
    ],
    "e": "HNO_3 ionizes completely; HF, acetic acid and carbonic acid are weak."
   },
   {
    "q": "Acetic acid, HC_2H_3O_2, in water is classified as a",
    "o": [
     "weak electrolyte",
     "strong electrolyte",
     "nonelectrolyte",
     "strong base"
    ],
    "e": "A weak acid ionizes only partly, so it is a weak electrolyte."
   },
   {
    "q": "A solution has a pH of 8.5. It is",
    "o": [
     "basic",
     "acidic",
     "neutral",
     "strongly acidic"
    ],
    "e": "pH above 7 means [OH^{−}] > [H_3O^{+}], so the solution is basic."
   },
   {
    "q": "What are the products of the neutralization H_2SO_4 + 2 KOH →",
    "o": [
     "K_2SO_4 + 2 H_2O",
     "K_2SO_4 + H_2",
     "KSO_4 + H_2O",
     "K_2S + 2 H_2O + O_2"
    ],
    "e": "Acid + base → salt + water: K^{+} pairs with SO_4^{2−} as K_2SO_4, and 2 H^{+} + 2 OH^{−} make 2 H_2O."
   },
   {
    "q": "What volume of 0.150 M NaOH is needed to neutralize 25.0 mL of 0.120 M HCl?",
    "o": [
     "20.0 mL",
     "31.3 mL",
     "0.0200 mL",
     "45.0 mL"
    ],
    "e": "mol HCl = 0.0250 × 0.120 = 0.00300 mol = mol NaOH; V = 0.00300/0.150 = 0.0200 L = 20.0 mL."
   }
  ],
  "exam": [
   {
    "q": "How many mL of 0.200 M NaOH are needed to neutralize 20.0 mL of 0.100 M H_2SO_4? (H_2SO_4 + 2 NaOH → Na_2SO_4 + 2 H_2O)",
    "o": [
     "20.0 mL",
     "10.0 mL",
     "40.0 mL",
     "5.00 mL"
    ],
    "e": "0.0200 × 0.100 = 0.00200 mol H_2SO_4 × 2 = 0.00400 mol NaOH ÷ 0.200 M = 0.0200 L = 20.0 mL. Ignoring the 2 : 1 ratio gives 10.0 mL."
   },
   {
    "q": "What is the pH of 0.0050 M HCl?",
    "o": [
     "2.30",
     "2.3",
     "11.70",
     "5.30"
    ],
    "e": "Strong acid: [H_3O^{+}] = 5.0 × 10^{−3}; pH = −log(5.0 × 10^{−3}) = 2.30 (2 sig figs → 2 decimal places)."
   },
   {
    "q": "According to Arrhenius, a base is a substance that",
    "o": [
     "produces OH^{−} ions in water",
     "donates a proton",
     "produces H^{+} ions in water",
     "accepts an electron pair from OH^{−}"
    ],
    "e": "Arrhenius base: produces OH^{−} in water; Brønsted–Lowry is the proton-acceptor definition."
   },
   {
    "q": "A solution has pH = 4.0. What is its pOH?",
    "o": [
     "10.0",
     "4.0",
     "−4.0",
     "18.0"
    ],
    "e": "pOH = 14.0 − 4.0 = 10.0."
   },
   {
    "q": "A substance tastes bitter, feels slippery and turns red litmus blue. It is most likely",
    "o": [
     "a base",
     "an acid",
     "a salt",
     "a nonelectrolyte"
    ],
    "e": "Bitter taste, slippery feel and red-to-blue litmus are properties of bases."
   },
   {
    "q": "15.0 mL of 0.200 M NaOH exactly neutralizes 25.0 mL of HCl. What is the molarity of the HCl?",
    "o": [
     "0.120 M",
     "0.333 M",
     "0.200 M",
     "0.00300 M"
    ],
    "e": "mol NaOH = 0.0150 × 0.200 = 0.00300 = mol HCl; M = 0.00300/0.0250 L = 0.120 M."
   }
  ]
 }
];
