// Made by build.mjs: the list of experiments and exercises for the website
export const labs = [
 {
  "id": "naoh-oxalic",
  "group": "Titration",
  "for": [
   "11",
   "12"
  ],
  "name": "Strength of sodium hydroxide with standard oxalic acid",
  "note": "Find the strength of a solution of sodium hydroxide by titration against a standard solution of oxalic acid.",
  "formula": "H₂C₂O₄ + 2 NaOH → Na₂C₂O₄ + 2 H₂O, so M(NaOH) = 2 M(acid) V(acid) / V(NaOH)",
  "given": [
   [
    "Oxalic acid, standard",
    "0.048 mol/L"
   ],
   [
    "Pipette",
    "20.0 mL in each flask"
   ]
  ],
  "ins": [
   "Burette, least count 0.05 mL"
  ],
  "steps": [
   "Rinse the burette with water, then with the NaOH solution. Fill it and let a little run out, so that no air stays under the tap.",
   "Bring 20.0 mL of oxalic acid into the flask with a pipette. Add two drops of phenolphthalein.",
   "Read the start. Let NaOH run in while you swirl the flask, near the end drop by drop.",
   "Stop at the first pale pink that stays for half a minute. Read the end.",
   "Repeat with new flasks until two or three volumes agree within 0.1 mL."
  ],
  "once": [],
  "cols": [
   "No.",
   "Start (mL)",
   "End (mL)",
   "Used (mL)"
  ],
  "rows": [
   [
    "1",
    "0.50",
    "16.45",
    "15.95"
   ],
   [
    "2",
    "16.45",
    "32.40",
    "15.95"
   ],
   [
    "3",
    "0.30",
    "16.25",
    "15.95"
   ]
  ],
  "calc": [
   "Volume used: 15.95 mL (mean of 3 that agree)",
   "M(NaOH) = 2 × 0.048 × 20.0 / 15.95 = 0.1204 mol/L",
   "Strength = 0.1204 × 40.0 = 4.82 g/L"
  ],
  "result": "Molarity of NaOH = 0.12038 ± 0.00015 mol/L",
  "viva": [
   [
    "Why is oxalic acid a primary standard and NaOH not?",
    "Oxalic acid is pure, stable and can be weighed exactly. NaOH takes water and carbon dioxide from the air."
   ],
   [
    "Why not methyl orange here?",
    "At the end the solution is basic, about pH 8, because oxalate is the salt of a weak acid. Phenolphthalein changes there."
   ],
   [
    "Why does the pink fade after some minutes?",
    "Carbon dioxide from the air makes the solution slightly acidic again."
   ],
   [
    "May the flask be wet?",
    "Yes. Water doesn't change the amount of acid that came from the pipette."
   ]
  ]
 },
 {
  "id": "hcl-carbonate",
  "group": "Titration",
  "for": [
   "11"
  ],
  "name": "Strength of hydrochloric acid with standard sodium carbonate",
  "note": "Find the strength of dilute hydrochloric acid by titration against a standard solution of sodium carbonate.",
  "formula": "Na₂CO₃ + 2 HCl → 2 NaCl + H₂O + CO₂, so M(HCl) = 2 M(Na₂CO₃) V / V(HCl)",
  "given": [
   [
    "Sodium carbonate, standard",
    "0.047 mol/L"
   ],
   [
    "Pipette",
    "20.0 mL in each flask"
   ]
  ],
  "ins": [
   "Burette, least count 0.05 mL"
  ],
  "steps": [
   "Rinse and fill the burette with HCl. Drive out the air under the tap.",
   "Bring 20.0 mL of sodium carbonate into the flask and add two drops of methyl orange. It is yellow.",
   "Add HCl while swirling. Bubbles of carbon dioxide come out.",
   "Stop when the yellow just turns orange. Read the burette.",
   "Repeat until the volumes agree."
  ],
  "once": [],
  "cols": [
   "No.",
   "Start (mL)",
   "End (mL)",
   "Used (mL)"
  ],
  "rows": [
   [
    "1",
    "1.25",
    "19.70",
    "18.45"
   ],
   [
    "2",
    "19.70",
    "38.10",
    "18.40"
   ],
   [
    "3",
    "0.30",
    "18.70",
    "18.40"
   ]
  ],
  "calc": [
   "Volume used: 18.42 mL (mean of 3 that agree)",
   "M(HCl) = 2 × 0.047 × 20.0 / 18.42 = 0.1021 mol/L",
   "Strength = 0.1021 × 36.5 = 3.73 g/L"
  ],
  "result": "Molarity of HCl = 0.10208 ± 0.00011 mol/L",
  "viva": [
   [
    "Why methyl orange?",
    "At the end the solution holds dissolved carbon dioxide and is acidic, about pH 4. Methyl orange changes there."
   ],
   [
    "What would phenolphthalein show?",
    "Only the first half: carbonate to hydrogen carbonate."
   ],
   [
    "Why is sodium carbonate a primary standard?",
    "It is pure, dry and stable, and has a known composition when it is anhydrous."
   ],
   [
    "What gas escapes?",
    "Carbon dioxide. It turns lime water milky."
   ]
  ]
 },
 {
  "id": "vinegar",
  "group": "Titration",
  "for": [
   "12"
  ],
  "name": "Acetic acid in vinegar",
  "note": "Find how much acetic acid a vinegar holds. The vinegar was diluted ten times.",
  "formula": "CH₃COOH + NaOH → CH₃COONa + H₂O, M(acid) = M(NaOH) V(NaOH) / V(acid)",
  "given": [
   [
    "NaOH, standard",
    "0.100 mol/L"
   ],
   [
    "Dilution of the vinegar",
    "1 : 10"
   ],
   [
    "Pipette",
    "20.0 mL in each flask"
   ]
  ],
  "ins": [
   "Burette, least count 0.05 mL"
  ],
  "steps": [
   "Dilute 10.0 mL of vinegar to 100 mL.",
   "Take 20.0 mL of it, add phenolphthalein.",
   "Titrate with NaOH to the first pale pink that stays.",
   "Repeat until the volumes agree."
  ],
  "once": [],
  "cols": [
   "No.",
   "Start (mL)",
   "End (mL)",
   "Used (mL)"
  ],
  "rows": [
   [
    "1",
    "0.60",
    "15.70",
    "15.10"
   ],
   [
    "2",
    "15.70",
    "30.80",
    "15.10"
   ],
   [
    "3",
    "0.30",
    "15.40",
    "15.10"
   ]
  ],
  "calc": [
   "Volume used: 15.10 mL (mean of 3 that agree)",
   "M(diluted) = 0.100 × 15.10 / 20.0 = 0.0755 mol/L",
   "Vinegar itself: 10 × 0.0755 = 0.755 mol/L",
   "That is 45.3 g/L, about 4.5 % acetic acid"
  ],
  "result": "Molarity of the diluted vinegar = 0.07550 ± 0.00010 mol/L",
  "viva": [
   [
    "Why is the vinegar diluted?",
    "It is about 0.8 mol/L. Undiluted it would need several burettes, and its colour would hide the end point."
   ],
   [
    "Is the pH 7 at the end?",
    "No, about 8 to 9, because acetate is a weak base."
   ],
   [
    "How much acid must vinegar have?",
    "Table vinegar usually has about 4 to 6 %."
   ]
  ]
 },
 {
  "id": "kmno4-oxalic",
  "group": "Titration",
  "for": [
   "12"
  ],
  "name": "Molarity of potassium permanganate with oxalic acid",
  "note": "Find the molarity of a solution of KMnO₄ by titration against a standard solution of oxalic acid.",
  "formula": "2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O, so M(KMnO₄) = 2 M(acid) V(acid) / (5 V)",
  "given": [
   [
    "Oxalic acid, standard",
    "0.049 mol/L"
   ],
   [
    "Pipette",
    "20.0 mL in each flask"
   ]
  ],
  "ins": [
   "Burette, least count 0.05 mL"
  ],
  "steps": [
   "Rinse and fill the burette with KMnO₄. The solution is dark: read the upper edge.",
   "Bring 20.0 mL of oxalic acid and about 20 mL of dilute sulphuric acid into the flask. Warm it to 60–70 °C.",
   "Add KMnO₄ slowly. The first drops lose their colour slowly, the later ones at once.",
   "Stop at the first pink that stays. Read the upper edge again.",
   "Repeat until the volumes agree."
  ],
  "once": [],
  "cols": [
   "No.",
   "Start (mL)",
   "End (mL)",
   "Used (mL)"
  ],
  "rows": [
   [
    "1",
    "0.60",
    "16.25",
    "15.65"
   ],
   [
    "2",
    "16.25",
    "31.90",
    "15.65"
   ],
   [
    "3",
    "0.30",
    "15.95",
    "15.65"
   ]
  ],
  "calc": [
   "Volume used: 15.65 mL (mean of 3 that agree)",
   "M(KMnO₄) = 2 × 0.049 × 20.0 / (5 × 15.65) = 0.02505 mol/L",
   "Strength = 0.02505 × 158.0 = 3.958 g/L"
  ],
  "result": "Molarity of KMnO₄ = 0.025048 ± 0.000033 mol/L",
  "viva": [
   [
    "Why is the flask warmed?",
    "At room temperature the reaction is slow. Mn²⁺, which forms in it, then acts as a catalyst."
   ],
   [
    "Why sulphuric acid and not hydrochloric or nitric acid?",
    "KMnO₄ oxidises HCl to chlorine, and nitric acid is an oxidising agent itself."
   ],
   [
    "Why is no indicator needed?",
    "KMnO₄ shows its own end: one drop too much makes the solution pink."
   ],
   [
    "What is n for KMnO₄ in acid?",
    "Five electrons: Mn goes from +7 to +2."
   ],
   [
    "Why is the upper edge read?",
    "The solution is too dark to see the lowest point of the curve."
   ]
  ]
 },
 {
  "id": "kmno4-mohr",
  "group": "Titration",
  "for": [
   "12"
  ],
  "name": "Molarity of potassium permanganate with Mohr's salt",
  "note": "Find the molarity of KMnO₄ by titration against a standard solution of ferrous ammonium sulphate (Mohr's salt).",
  "formula": "MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O, so M(KMnO₄) = M(salt) V(salt) / (5 V)",
  "given": [
   [
    "Mohr's salt, standard",
    "0.046 mol/L"
   ],
   [
    "Pipette",
    "20.0 mL in each flask"
   ]
  ],
  "ins": [
   "Burette, least count 0.05 mL"
  ],
  "steps": [
   "Bring 20.0 mL of Mohr's salt and about 20 mL of dilute sulphuric acid into the flask. Don't warm it.",
   "Read the upper edge of the KMnO₄ in the burette.",
   "Add KMnO₄ while swirling until the first pink stays.",
   "Read again and repeat until the volumes agree."
  ],
  "once": [],
  "cols": [
   "No.",
   "Start (mL)",
   "End (mL)",
   "Used (mL)"
  ],
  "rows": [
   [
    "1",
    "0.75",
    "17.25",
    "16.50"
   ],
   [
    "2",
    "17.25",
    "33.75",
    "16.50"
   ],
   [
    "3",
    "0.30",
    "16.80",
    "16.50"
   ]
  ],
  "calc": [
   "Volume used: 16.50 mL (mean of 3 that agree)",
   "M(KMnO₄) = 0.046 × 20.0 / (5 × 16.50) = 0.01115 mol/L",
   "Strength = 0.01115 × 158.0 = 1.762 g/L"
  ],
  "result": "Molarity of KMnO₄ = 0.011152 ± 0.000014 mol/L",
  "viva": [
   [
    "Why isn't the flask warmed here?",
    "Iron(II) reacts at once at room temperature. When warm, air would oxidise it."
   ],
   [
    "Why is Mohr's salt used and not ferrous sulphate?",
    "It is more stable in air and can be weighed exactly."
   ],
   [
    "Why is acid added when the solution of Mohr's salt is made?",
    "It stops the hydrolysis of the iron ions."
   ]
  ]
 },
 {
  "id": "hardness-edta",
  "group": "Titration",
  "for": [
   "BT101"
  ],
  "name": "Hardness of water with EDTA",
  "note": "Find the total hardness of a sample of water by titration with EDTA.",
  "formula": "Ca²⁺ + EDTA → complex 1 : 1, hardness = V × M × 100.1 × 1000 / 50",
  "given": [
   [
    "EDTA, standard",
    "0.0100 mol/L"
   ],
   [
    "Sample of water",
    "50.0 mL in each flask"
   ],
   [
    "Molar mass of CaCO₃",
    "100.1 g/mol"
   ]
  ],
  "ins": [
   "Burette, least count 0.05 mL"
  ],
  "steps": [
   "Fill the burette with EDTA and drive out the air.",
   "Bring 50.0 mL of the water into the flask. Add about 2 mL of buffer (pH 10) and a little Eriochrome black T.",
   "Titrate slowly from wine red to clear blue.",
   "Read and repeat.",
   "For the permanent hardness, boil the water first, filter it and titrate again. The difference is the temporary hardness."
  ],
  "once": [],
  "cols": [
   "No.",
   "Start (mL)",
   "End (mL)",
   "Used (mL)"
  ],
  "rows": [
   [
    "1",
    "1.20",
    "9.60",
    "8.40"
   ],
   [
    "2",
    "9.65",
    "18.00",
    "8.35"
   ],
   [
    "3",
    "0.30",
    "8.70",
    "8.40"
   ]
  ],
  "calc": [
   "Volume used: 8.38 mL (mean of 3 that agree)",
   "Hardness = 8.38 × 0.0100 × 100.1 × 1000 / 50 = 168 mg/L as CaCO₃",
   "This is hard water."
  ],
  "result": "Total hardness = 167.83 ± 0.41 mg/L CaCO₃",
  "viva": [
   [
    "Why is the pH kept at 10?",
    "EDTA holds calcium and magnesium firmly only in basic solution, and the indicator shows its blue form there. Above pH 11 magnesium hydroxide would fall out."
   ],
   [
    "Why does the red turn blue?",
    "The indicator forms a red complex with the metal. EDTA takes the metal away and the free indicator is blue."
   ],
   [
    "Which ions make water hard?",
    "Mainly Ca²⁺ and Mg²⁺."
   ],
   [
    "What is temporary hardness?",
    "The part from hydrogen carbonates. It goes away by boiling."
   ]
  ]
 },
 {
  "id": "chloride-mohr",
  "group": "Titration",
  "for": [
   "BT101"
  ],
  "name": "Chloride in water (Mohr method)",
  "note": "Find the chloride in a sample of water by titration with silver nitrate.",
  "formula": "Ag⁺ + Cl⁻ → AgCl, chloride = (V − blank) × M × 35.45 × 1000 / 50",
  "given": [
   [
    "AgNO₃, standard",
    "0.0200 mol/L"
   ],
   [
    "Sample",
    "50.0 mL in each flask"
   ],
   [
    "Molar mass of Cl",
    "35.45 g/mol"
   ]
  ],
  "ins": [
   "Burette, least count 0.05 mL",
   "Volume used, least count 0.05 mL"
  ],
  "steps": [
   "Do the blank first: distilled water with chromate. Note the volume that gives the first reddish tint, start to end.",
   "Bring 50.0 mL of the water into the flask and add 1 mL of potassium chromate. It is yellow.",
   "Titrate with silver nitrate until the first reddish tint stays.",
   "Repeat. Subtract the blank."
  ],
  "once": [
   [
    "Blank, volume used",
    "0.25 mL"
   ]
  ],
  "cols": [
   "No.",
   "Start (mL)",
   "End (mL)",
   "Used (mL)"
  ],
  "rows": [
   [
    "1",
    "1.55",
    "19.65",
    "18.10"
   ],
   [
    "2",
    "19.65",
    "37.75",
    "18.10"
   ],
   [
    "3",
    "0.30",
    "18.40",
    "18.10"
   ]
  ],
  "calc": [
   "Volume used: 18.10 mL (mean of 3 that agree)",
   "Less the blank: 18.10 − 0.25 = 17.85 mL",
   "Chloride = 17.85 × 0.0200 × 35.45 × 1000 / 50 = 253 mg/L",
   "This is above 250 mg/L, the usual acceptable limit for drinking water."
  ],
  "result": "Chloride = 253.11 ± 0.46 mg/L",
  "viva": [
   [
    "Why does silver chloride fall out first?",
    "It is less soluble than silver chromate in this mixture. Only when the chloride is used up, red silver chromate forms."
   ],
   [
    "Which pH is needed?",
    "About 7 to 9. In acid the chromate turns into dichromate, in strong base silver oxide falls out."
   ],
   [
    "What does the blank correct?",
    "The little silver nitrate that is needed only to make the colour visible."
   ]
  ]
 },
 {
  "id": "alkalinity",
  "group": "Titration",
  "for": [
   "BT101"
  ],
  "name": "Alkalinity of water",
  "note": "Find the total alkalinity of water with two indicators, and which ions cause it.",
  "formula": "P = V₁ × M × 50.05 × 1000 / 50, total M = V₂ × M × 50.05 × 1000 / 50",
  "given": [
   [
    "HCl, standard",
    "0.0200 mol/L"
   ],
   [
    "Sample",
    "50.0 mL in each flask"
   ],
   [
    "Equivalent mass of CaCO₃",
    "50.05 g"
   ]
  ],
  "ins": [
   "Burette, least count 0.05 mL"
  ],
  "steps": [
   "Bring 50.0 mL of water into the flask. Add phenolphthalein. If it turns pink, titrate until the pink has just gone: first end.",
   "Add methyl orange to the same flask and go on until yellow turns orange: second end.",
   "V₁ counts from the start to the first end, V₂ from the start to the second.",
   "Compare P with half of M to find the ions."
  ],
  "once": [],
  "cols": [
   "No.",
   "Start (mL)",
   "First end (mL)",
   "Second end (mL)",
   "V₁ (mL)",
   "V₂ (mL)"
  ],
  "rows": [
   [
    "1",
    "0.85",
    "11.15",
    "17.40",
    "10.30",
    "16.55"
   ],
   [
    "2",
    "0.40",
    "10.70",
    "16.95",
    "10.30",
    "16.55"
   ]
  ],
  "calc": [
   "P = 10.30 × 0.0200 × 50.05 × 1000 / 50 = 206 mg/L",
   "M = 16.55 × 0.0200 × 50.05 × 1000 / 50 = 331 mg/L",
   "P is larger than M/2 = 166. Hydroxide 81 and carbonate 250 mg/L as CaCO₃."
  ],
  "result": "Total alkalinity = 331.33 ± 0.50 mg/L CaCO₃",
  "viva": [
   [
    "What does P tell?",
    "All hydroxide and half of the carbonate."
   ],
   [
    "When is there hydroxide in the water?",
    "When P is larger than half of M."
   ],
   [
    "Why is alkalinity important for boilers?",
    "Too much of it makes the metal brittle and lets the water foam."
   ]
  ]
 },
 {
  "id": "standard-oxalic",
  "group": "Standard solutions",
  "for": [
   "11",
   "12"
  ],
  "name": "Standard solution of oxalic acid",
  "note": "Prepare 250 mL of a standard solution of oxalic acid, about 0.05 mol/L, by weighing by difference.",
  "formula": "M = (w₁ − w₂) / (molar mass × V in litres)",
  "given": [
   [
    "Substance",
    "H₂C₂O₄ · 2 H₂O"
   ],
   [
    "Molar mass",
    "126.07 g/mol"
   ],
   [
    "Measuring flask",
    "250.0 mL at the mark"
   ],
   [
    "One millimetre in the neck",
    "0.13 mL"
   ]
  ],
  "ins": [
   "Balance, least count 0.001 g",
   "Neck: lowest point of the liquid over (+) or under (−) the mark, least count 0.5 mm"
  ],
  "steps": [
   "For 250 mL of 0.05 mol/L you need 126.07 × 0.05 × 0.250 = 1.576 g.",
   "Weigh the weighing bottle with the crystals. Empty it into a beaker and weigh the bottle again.",
   "Dissolve the crystals in a little water, pour it into the measuring flask and rinse beaker and funnel several times.",
   "Fill with water up to the mark, the last drops with a dropper. The lowest point of the curve must touch the mark.",
   "Close the flask and turn it over several times."
  ],
  "once": [
   [
    "Empty balance",
    "−0.008 g"
   ],
   [
    "Bottle with substance w₁",
    "17.070 g"
   ],
   [
    "Bottle afterwards w₂",
    "15.368 g"
   ]
  ],
  "cols": [
   "What",
   "Level in the neck (mm)"
  ],
  "rows": [
   [
    "Flask",
    "0.0"
   ]
  ],
  "calc": [
   "Mass in the flask: 17.070 − 15.368 = 1.702 g. The zero error of the balance cancels in the difference.",
   "Volume: 250.0 + 0.00 = 250.00 mL",
   "M = 1.702 / (126.07 × 0.25000) = 0.05400 mol/L"
  ],
  "result": "Molarity of the solution = 0.054002 ± 0.000024 mol/L",
  "viva": [
   [
    "What is a primary standard?",
    "A pure and stable substance that can be weighed exactly and doesn't change in air."
   ],
   [
    "Why is it weighed by difference?",
    "What stays in the bottle doesn't matter then, and a zero error of the balance cancels."
   ],
   [
    "Why 126 and not 90 g/mol?",
    "The crystals hold two molecules of water."
   ],
   [
    "What if you fill above the mark?",
    "Throw it away and start again. Taking water out would also take acid out."
   ]
  ]
 },
 {
  "id": "standard-carbonate",
  "group": "Standard solutions",
  "for": [
   "11"
  ],
  "name": "Standard solution of sodium carbonate",
  "note": "Prepare 250 mL of a standard solution of sodium carbonate, about 0.05 mol/L.",
  "formula": "M = (w₁ − w₂) / (molar mass × V in litres)",
  "given": [
   [
    "Substance",
    "Na₂CO₃, anhydrous"
   ],
   [
    "Molar mass",
    "105.99 g/mol"
   ],
   [
    "Measuring flask",
    "250.0 mL at the mark"
   ],
   [
    "One millimetre in the neck",
    "0.13 mL"
   ]
  ],
  "ins": [
   "Balance, least count 0.001 g",
   "Neck: lowest point of the liquid over (+) or under (−) the mark, least count 0.5 mm"
  ],
  "steps": [
   "For 250 mL of 0.05 mol/L you need 105.99 × 0.05 × 0.250 = 1.325 g.",
   "Heat the sodium carbonate and let it cool in a desiccator, so that it is free of water.",
   "Weigh by difference and dissolve it in a little warm water. Let it cool.",
   "Fill up to the mark and mix."
  ],
  "once": [
   [
    "Empty balance",
    "−0.008 g"
   ],
   [
    "Bottle with substance w₁",
    "21.338 g"
   ],
   [
    "Bottle afterwards w₂",
    "20.091 g"
   ]
  ],
  "cols": [
   "What",
   "Level in the neck (mm)"
  ],
  "rows": [
   [
    "Flask",
    "0.0"
   ]
  ],
  "calc": [
   "Mass in the flask: 21.338 − 20.091 = 1.247 g. The zero error of the balance cancels in the difference.",
   "Volume: 250.0 + 0.00 = 250.00 mL",
   "M = 1.247 / (105.99 × 0.25000) = 0.04706 mol/L"
  ],
  "result": "Molarity of the solution = 0.047061 ± 0.000027 mol/L",
  "viva": [
   [
    "Why is it heated first?",
    "To remove water and to turn hydrogen carbonate into carbonate."
   ],
   [
    "Why must the solution cool before filling to the mark?",
    "Warm water takes more space. After cooling the level would be below the mark."
   ],
   [
    "Could you use washing soda, Na₂CO₃ · 10 H₂O?",
    "It loses water in air, so its composition is uncertain."
   ]
  ]
 },
 {
  "id": "standard-mohr",
  "group": "Standard solutions",
  "for": [
   "12"
  ],
  "name": "Standard solution of Mohr's salt",
  "note": "Prepare 250 mL of a standard solution of ferrous ammonium sulphate, about 0.05 mol/L.",
  "formula": "M = (w₁ − w₂) / (molar mass × V in litres)",
  "given": [
   [
    "Substance",
    "FeSO₄ · (NH₄)₂SO₄ · 6 H₂O"
   ],
   [
    "Molar mass",
    "392.14 g/mol"
   ],
   [
    "Measuring flask",
    "250.0 mL at the mark"
   ],
   [
    "One millimetre in the neck",
    "0.13 mL"
   ]
  ],
  "ins": [
   "Balance, least count 0.001 g",
   "Neck: lowest point of the liquid over (+) or under (−) the mark, least count 0.5 mm"
  ],
  "steps": [
   "For 250 mL of 0.05 mol/L you need 392.14 × 0.05 × 0.250 = 4.902 g.",
   "Weigh by difference.",
   "Dissolve the salt in water with about 5 mL of dilute sulphuric acid. Don't heat.",
   "Fill up to the mark and mix. Use the solution on the same day."
  ],
  "once": [
   [
    "Empty balance",
    "−0.015 g"
   ],
   [
    "Bottle with substance w₁",
    "26.311 g"
   ],
   [
    "Bottle afterwards w₂",
    "21.372 g"
   ]
  ],
  "cols": [
   "What",
   "Level in the neck (mm)"
  ],
  "rows": [
   [
    "Flask",
    "0.0"
   ]
  ],
  "calc": [
   "Mass in the flask: 26.311 − 21.372 = 4.939 g. The zero error of the balance cancels in the difference.",
   "Volume: 250.0 + 0.00 = 250.00 mL",
   "M = 4.939 / (392.14 × 0.25000) = 0.05038 mol/L"
  ],
  "result": "Molarity of the solution = 0.050380 ± 0.000010 mol/L",
  "viva": [
   [
    "Why is sulphuric acid added?",
    "It stops the hydrolysis of Fe²⁺. Without it the solution becomes cloudy and brown."
   ],
   [
    "Why is Mohr's salt called a double salt?",
    "In water it splits completely into Fe²⁺, NH₄⁺ and SO₄²⁻. A complex would stay together."
   ],
   [
    "What is its equivalent mass?",
    "The same as the molar mass, because one Fe²⁺ gives one electron."
   ]
  ]
 },
 {
  "id": "strong-weak-acid",
  "group": "pH and equilibrium",
  "for": [
   "11"
  ],
  "name": "pH of a strong and a weak acid",
  "note": "Compare the pH of hydrochloric acid and a weak acid at the same concentrations, and find out which acid it is.",
  "formula": "[H⁺] = 10^(−pH), Kₐ = [H⁺]² / (c − [H⁺])",
  "given": [
   [
    "Weak acids in the cupboard, Kₐ",
    "formic 18, lactic 14, benzoic 6.3, acetic 1.8 (× 10⁻⁵)"
   ]
  ],
  "ins": [
   "pH meter, least count 0.01 pH"
  ],
  "steps": [
   "Rinse the electrode and check the meter in the buffer of pH 7.00.",
   "Measure hydrochloric acid and the weak acid at the same concentration.",
   "Rinse before each new solution.",
   "Repeat with diluted solutions. Calculate [H⁺] and Kₐ."
  ],
  "once": [
   [
    "Shows in buffer pH 7.00",
    "6.90 "
   ]
  ],
  "cols": [
   "No.",
   "c (mol/L)",
   "pH of HCl (pH)",
   "pH of the weak acid (pH)",
   "[H⁺] (mol/L)",
   "Kₐ · 10⁵"
  ],
  "rows": [
   [
    "1",
    "0.100",
    "0.91",
    "2.79",
    "0.00129",
    "1.68"
   ],
   [
    "2",
    "0.050",
    "1.21",
    "2.94",
    "0.00091",
    "1.69"
   ],
   [
    "3",
    "0.020",
    "1.61",
    "3.13",
    "0.00059",
    "1.79"
   ],
   [
    "4",
    "0.010",
    "1.91",
    "3.30",
    "0.00040",
    "1.65"
   ]
  ],
  "calc": [
   "Correction of the meter: 7.00 − 6.90 = 0.10",
   "HCl at 0.1 mol/L: pH 1.01, so practically all of it is ionised",
   "Weak acid at 0.1 mol/L: only 1.3 % is ionised",
   "Mean Kₐ = 1.70 × 10⁻⁵",
   "The nearest one in the cupboard is acetic acid."
  ],
  "result": "Kₐ of the weak acid = (1.703 ± 0.045) × 10⁻⁵",
  "viva": [
   [
    "Why do both acids have a different pH at the same concentration?",
    "HCl is completely ionised, the weak acid only by a few percent."
   ],
   [
    "What happens to the pH of HCl when it is diluted ten times?",
    "It rises by 1. The pH of a weak acid rises only by about 0.5."
   ],
   [
    "What is a buffer for in this experiment?",
    "Its pH is known exactly. It shows how far the meter is off."
   ]
  ]
 },
 {
  "id": "common-ion-acid",
  "group": "pH and equilibrium",
  "for": [
   "11"
  ],
  "name": "Common ion effect: weak acid",
  "note": "See how the pH of acetic acid changes when sodium acetate is dissolved in it.",
  "formula": "pH = pKₐ + log([salt] / [acid])",
  "given": [
   [
    "Concentration of acetic acid",
    "0.095 mol/L"
   ],
   [
    "Volume",
    "100 mL"
   ],
   [
    "Molar mass of sodium acetate",
    "82.0 g/mol (anhydrous)"
   ]
  ],
  "ins": [
   "pH meter, least count 0.01 pH"
  ],
  "steps": [
   "Check the meter in the buffer of pH 7.00.",
   "Measure acetic acid without salt.",
   "Dissolve sodium acetate step by step and measure again.",
   "Draw the pH against log([salt]/[acid])."
  ],
  "once": [
   [
    "Shows in buffer pH 7.00",
    "6.86 "
   ]
  ],
  "cols": [
   "No.",
   "Salt (g)",
   "pH shown (pH)",
   "pH corrected",
   "log([salt]/[acid])"
  ],
  "rows": [
   [
    "1",
    "0.4",
    "4.33",
    "4.47",
    "−0.289"
   ],
   [
    "2",
    "0.8",
    "4.63",
    "4.77",
    "0.012"
   ],
   [
    "3",
    "1.6",
    "4.92",
    "5.06",
    "0.313"
   ],
   [
    "4",
    "2.6",
    "5.13",
    "5.27",
    "0.523"
   ],
   [
    "5",
    "4.0",
    "5.32",
    "5.46",
    "0.711"
   ]
  ],
  "calc": [
   "Measure once without salt too, to see the change.",
   "With 4 g of salt: pH 5.46. The common ion CH₃COO⁻ pushes the ionisation back.",
   "Mean pKₐ = 4.75"
  ],
  "result": "pKₐ of acetic acid = 4.7523 ± 0.0055",
  "viva": [
   [
    "What is the common ion effect?",
    "The ionisation of a weak electrolyte falls when a salt with the same ion is added."
   ],
   [
    "Which way does the pH of acetic acid move?",
    "It rises, because less H⁺ is formed."
   ],
   [
    "What is this mixture good for?",
    "It is a buffer: small amounts of acid or base hardly change its pH."
   ],
   [
    "Where is it used in salt analysis?",
    "NH₄Cl is added before NH₄OH in group III, so that only Fe³⁺ and Al³⁺ fall out as hydroxides."
   ]
  ]
 },
 {
  "id": "common-ion-base",
  "group": "pH and equilibrium",
  "for": [
   "11"
  ],
  "name": "Common ion effect: weak base",
  "note": "See how the pH of ammonia changes when ammonium chloride is dissolved in it.",
  "formula": "14 − pH = pK_b + log([salt] / [base])",
  "given": [
   [
    "Concentration of ammonia",
    "0.120 mol/L"
   ],
   [
    "Volume",
    "100 mL"
   ],
   [
    "Molar mass of ammonium chloride",
    "53.5 g/mol"
   ]
  ],
  "ins": [
   "pH meter, least count 0.01 pH"
  ],
  "steps": [
   "Check the meter in the buffer of pH 7.00.",
   "Measure ammonia without salt.",
   "Dissolve ammonium chloride step by step and measure again.",
   "Draw the pH against log([salt]/[base])."
  ],
  "once": [
   [
    "Shows in buffer pH 7.00",
    "7.12 "
   ]
  ],
  "cols": [
   "No.",
   "Salt (g)",
   "pH shown (pH)",
   "pH corrected",
   "log([salt]/[base])"
  ],
  "rows": [
   [
    "1",
    "0.4",
    "9.57",
    "9.45",
    "−0.205"
   ],
   [
    "2",
    "0.8",
    "9.27",
    "9.15",
    "0.096"
   ],
   [
    "3",
    "1.6",
    "8.96",
    "8.84",
    "0.397"
   ],
   [
    "4",
    "2.6",
    "8.75",
    "8.63",
    "0.607"
   ],
   [
    "5",
    "4.0",
    "8.57",
    "8.45",
    "0.795"
   ]
  ],
  "calc": [
   "Measure once without salt too, to see the change.",
   "With 4 g of salt: pH 8.45. The common ion NH₄⁺ pushes the ionisation back.",
   "Mean pK_b = 4.76"
  ],
  "result": "pK_b of ammonia = 4.7583 ± 0.0055",
  "viva": [
   [
    "What is the common ion effect?",
    "The ionisation of a weak electrolyte falls when a salt with the same ion is added."
   ],
   [
    "Which way does the pH of ammonia move?",
    "It falls, because less OH⁻ is formed."
   ],
   [
    "What is this mixture good for?",
    "It is a buffer: small amounts of acid or base hardly change its pH."
   ],
   [
    "Where is it used in salt analysis?",
    "NH₄Cl is added before NH₄OH in group III, so that only Fe³⁺ and Al³⁺ fall out as hydroxides."
   ]
  ]
 },
 {
  "id": "ph-curve",
  "group": "pH and equilibrium",
  "for": [
   "11"
  ],
  "name": "pH curve of a titration",
  "note": "Follow the pH while NaOH runs into hydrochloric acid, with universal indicator and a pH meter, and find the end point from the curve.",
  "formula": "at the steepest point: M(HCl) = M(NaOH) V / 20.0",
  "given": [
   [
    "NaOH, standard",
    "0.100 mol/L"
   ],
   [
    "HCl in the beaker",
    "20.0 mL + 30 mL water"
   ]
  ],
  "ins": [
   "pH meter, least count 0.01 pH"
  ],
  "steps": [
   "Put 20.0 mL of HCl, 30 mL of water and a few drops of universal indicator into the beaker.",
   "Add NaOH in steps of 2 to 4 mL and note the pH.",
   "When the pH begins to rise faster, go in steps of 0.1 to 0.2 mL.",
   "Go on to about 5 mL after the jump. Draw the curve."
  ],
  "once": [],
  "cols": [
   "No.",
   "NaOH (mL)",
   "pH (pH)"
  ],
  "rows": [
   [
    "1",
    "0.0",
    "1.32"
   ],
   [
    "2",
    "7.1",
    "1.54"
   ],
   [
    "3",
    "14.3",
    "1.82"
   ],
   [
    "4",
    "19.0",
    "2.15"
   ],
   [
    "5",
    "21.9",
    "2.58"
   ],
   [
    "6",
    "23.4",
    "3.26"
   ],
   [
    "7",
    "23.7",
    "3.86"
   ],
   [
    "8",
    "23.9",
    "10.14"
   ],
   [
    "9",
    "24.2",
    "10.74"
   ],
   [
    "10",
    "25.7",
    "11.40"
   ],
   [
    "11",
    "29.7",
    "11.86"
   ],
   [
    "12",
    "35.7",
    "12.14"
   ]
  ],
  "calc": [
   "Steepest part: between 23.7 mL (pH 3.86) and 23.9 mL (pH 10.14)",
   "The curve passes pH 7 at 23.80 mL",
   "M(HCl) = 0.100 × 23.80 / 20.0 = 0.1190 mol/L"
  ],
  "result": "Molarity of HCl = 0.119000 ± 0.000001 mol/L",
  "viva": [
   [
    "Why is the curve so steep at the end?",
    "Hardly any acid is left there, so one drop of base changes the pH by several units."
   ],
   [
    "Which indicators can be used here?",
    "Every one that changes between about pH 4 and 10, so methyl orange and phenolphthalein."
   ],
   [
    "How does the curve of a weak acid differ?",
    "It starts higher, has a flat buffer region, and its jump is smaller and lies above pH 7."
   ]
  ]
 },
 {
  "id": "iron-thiocyanate",
  "group": "pH and equilibrium",
  "for": [
   "11"
  ],
  "name": "Equilibrium constant of iron thiocyanate by matching colours",
  "note": "See how the equilibrium of Fe³⁺ and SCN⁻ shifts with the concentration of Fe³⁺, and find the constant.",
  "formula": "Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺, [complex] = h/50 × [complex] in the standard, K = [complex] / ([Fe³⁺][SCN⁻])",
  "given": [
   [
    "SCN⁻ in every tube",
    "0.00100 mol/L"
   ],
   [
    "Fe³⁺ in the standard",
    "0.100 mol/L"
   ],
   [
    "Height in the other tube",
    "50.0 mm"
   ]
  ],
  "ins": [
   "Height of the standard solution, least count 0.5 mm"
  ],
  "steps": [
   "Mix the same amount of KSCN with iron(III) nitrate of different concentrations. The one with much Fe³⁺ is the standard.",
   "Look down through both tubes against white paper.",
   "Take solution out of the standard until both look equally dark. Read its height.",
   "Repeat with the other tubes."
  ],
  "once": [],
  "cols": [
   "No.",
   "Fe³⁺ (mol/L)",
   "Height that matches (mm)",
   "[complex] / standard"
  ],
  "rows": [
   [
    "1",
    "0.04000",
    "46.0",
    "0.920"
   ],
   [
    "2",
    "0.01600",
    "38.0",
    "0.760"
   ],
   [
    "3",
    "0.00640",
    "26.0",
    "0.520"
   ],
   [
    "4",
    "0.00256",
    "14.5",
    "0.290"
   ]
  ],
  "calc": [
   "In the standard nearly all SCN⁻ is bound: 0.943 × 10⁻³ mol/L (94 %)",
   "Fe³⁺ 0.04: [complex] = 0.867 × 10⁻³, K = 167",
   "Fe³⁺ 0.016: [complex] = 0.717 × 10⁻³, K = 165",
   "Fe³⁺ 0.0064: [complex] = 0.490 × 10⁻³, K = 163",
   "Fe³⁺ 0.00256: [complex] = 0.273 × 10⁻³, K = 165",
   "Mean K = 165 L/mol. The concentrations change by a factor of 16, K stays nearly the same."
  ],
  "result": "Equilibrium constant K = 165.0 ± 3.1 L/mol",
  "viva": [
   [
    "Why does the colour become deeper with more Fe³⁺?",
    "The equilibrium moves to the right, so more red complex forms (Le Chatelier)."
   ],
   [
    "Why is K the same in all tubes?",
    "K depends only on the temperature, not on the concentrations."
   ],
   [
    "What happens when potassium chloride is added?",
    "The colour gets paler, because chloride binds a part of the Fe³⁺."
   ],
   [
    "Why may the heights be compared?",
    "The same colour means the same number of coloured particles in the line of sight: concentration × height."
   ]
  ]
 },
 {
  "id": "thiosulphate-concentration",
  "group": "Reaction rates",
  "for": [
   "12"
  ],
  "name": "Rate and concentration: sodium thiosulphate and acid",
  "note": "Find how the rate of the reaction of sodium thiosulphate with hydrochloric acid depends on the concentration.",
  "formula": "Na₂S₂O₃ + 2 HCl → 2 NaCl + S + SO₂ + H₂O, rate ∝ 1/t",
  "given": [
   [
    "Na₂S₂O₃, stock",
    "0.100 mol/L"
   ],
   [
    "Volume in the flask",
    "50 mL"
   ],
   [
    "HCl added each time",
    "10 mL of 1 mol/L"
   ]
  ],
  "ins": [
   "Stopwatch, least count 0.1 s"
  ],
  "steps": [
   "Draw a cross on paper and put the flask on it.",
   "Measure thiosulphate and water, together always 50 mL.",
   "Add 10 mL of HCl and start the watch at once.",
   "Look from above and stop when the cross has vanished.",
   "Repeat with other concentrations. Draw 1/t against c."
  ],
  "once": [],
  "cols": [
   "No.",
   "Thiosulphate (mL)",
   "Time t (s)",
   "c (mol/L)",
   "1000 / t (1/s)"
  ],
  "rows": [
   [
    "1",
    "50",
    "25.9",
    "0.1000",
    "38.61"
   ],
   [
    "2",
    "40",
    "32.4",
    "0.0800",
    "30.86"
   ],
   [
    "3",
    "30",
    "43.2",
    "0.0600",
    "23.15"
   ],
   [
    "4",
    "20",
    "64.8",
    "0.0400",
    "15.43"
   ],
   [
    "5",
    "10",
    "129.5",
    "0.0200",
    "7.72"
   ]
  ],
  "calc": [
   "1000/t divided by c: 386, 386, 386, 386, 386",
   "Slope of the line through zero = 386 L/(mol s)",
   "log(1/t) against log c has the slope 1.00, so the order in this substance is 1."
  ],
  "result": "Slope of 1000/t against c = 385.94 ± 0.39 L/(mol s)",
  "viva": [
   [
    "Why does the cross vanish?",
    "Sulphur forms as a fine white-yellow cloud. When a certain amount is there, the cross can't be seen."
   ],
   [
    "Why is 1/t a measure of the rate?",
    "The same amount of sulphur is formed each time. Half the time means twice the rate."
   ],
   [
    "Why must the total volume stay the same?",
    "Otherwise the depth of the liquid and the concentration of the acid would change too."
   ],
   [
    "Is the reaction dangerous?",
    "It gives off sulphur dioxide. Work near an open window and rinse the flask soon."
   ]
  ]
 },
 {
  "id": "thiosulphate-temperature",
  "group": "Reaction rates",
  "for": [
   "12"
  ],
  "name": "Rate and temperature: activation energy",
  "note": "Find how the rate of the same reaction depends on the temperature, and calculate the activation energy.",
  "formula": "ln(1/t) = constant − Eₐ / (R T), slope against 1/T is −Eₐ / R",
  "given": [
   [
    "Thiosulphate",
    "50 mL, 0.05 mol/L"
   ],
   [
    "HCl",
    "10 mL of 1 mol/L"
   ],
   [
    "Gas constant R",
    "8.314 J/(mol K)"
   ]
  ],
  "ins": [
   "Stopwatch, least count 0.1 s",
   "Thermometer in the flask, least count 0.5 °C"
  ],
  "steps": [
   "Warm the thiosulphate in a water bath. Read the thermometer in the flask.",
   "Put the flask on the cross, add the acid and start the watch.",
   "Stop when the cross has vanished.",
   "Repeat at five temperatures from 20 to 60 °C."
  ],
  "once": [],
  "cols": [
   "No.",
   "Temperature (°C)",
   "Time t (s)",
   "1000 / T (1/K)",
   "ln(1/t)"
  ],
  "rows": [
   [
    "1",
    "20.0",
    "116.6",
    "3.411",
    "−4.759"
   ],
   [
    "2",
    "30.0",
    "63.0",
    "3.299",
    "−4.143"
   ],
   [
    "3",
    "40.0",
    "35.4",
    "3.193",
    "−3.567"
   ],
   [
    "4",
    "50.0",
    "20.6",
    "3.095",
    "−3.025"
   ],
   [
    "5",
    "60.0",
    "12.4",
    "3.002",
    "−2.518"
   ]
  ],
  "calc": [
   "Slope = -5.472 × 1000 K",
   "Eₐ = 5.472 × 8.314 = 45.5 kJ/mol",
   "From 20 to 60 °C the reaction became 9.4 times faster. That is a factor of 1.8 for each 10 °C."
  ],
  "result": "Activation energy = 45.50 ± 0.37 kJ/mol",
  "viva": [
   [
    "How much faster does a reaction become with 10 °C more?",
    "As a rule two to three times."
   ],
   [
    "Why does temperature matter so much?",
    "Many more particles then have the activation energy. The number of collisions grows only a little."
   ],
   [
    "What does a catalyst change?",
    "It gives a path with a lower activation energy. The equilibrium stays the same."
   ]
  ]
 },
 {
  "id": "iodide-peroxide",
  "group": "Reaction rates",
  "for": [
   "12"
  ],
  "name": "Rate of the reaction of iodide with hydrogen peroxide",
  "note": "Find how the rate depends on the concentration of iodide ions at room temperature.",
  "formula": "2 I⁻ + H₂O₂ + 2 H⁺ → I₂ + 2 H₂O, rate ∝ 1/t",
  "given": [
   [
    "KI, stock",
    "0.100 mol/L"
   ],
   [
    "Each flask",
    "dilute H₂SO₄, starch and 10 mL of 0.005 mol/L Na₂S₂O₃"
   ],
   [
    "H₂O₂",
    "5 mL, 3 %"
   ]
  ],
  "ins": [
   "Stopwatch, least count 0.1 s"
  ],
  "steps": [
   "Measure KI and water, together always 50 mL. Add acid, starch and the fixed amount of thiosulphate.",
   "Add hydrogen peroxide and start the watch.",
   "Stop at the moment when the solution turns blue.",
   "Repeat with other amounts of KI."
  ],
  "once": [],
  "cols": [
   "No.",
   "KI (mL)",
   "Time t (s)",
   "c (mol/L)",
   "1000 / t (1/s)"
  ],
  "rows": [
   [
    "1",
    "50",
    "31.1",
    "0.1000",
    "32.15"
   ],
   [
    "2",
    "40",
    "38.8",
    "0.0800",
    "25.77"
   ],
   [
    "3",
    "30",
    "51.8",
    "0.0600",
    "19.31"
   ],
   [
    "4",
    "20",
    "77.6",
    "0.0400",
    "12.89"
   ],
   [
    "5",
    "10",
    "155.3",
    "0.0200",
    "6.44"
   ]
  ],
  "calc": [
   "1000/t divided by c: 322, 322, 322, 322, 322",
   "Slope of the line through zero = 322 L/(mol s)",
   "log(1/t) against log c has the slope 1.00, so the order in this substance is 1."
  ],
  "result": "Slope of 1000/t against [I⁻] = 321.81 ± 0.27 L/(mol s)",
  "viva": [
   [
    "Why does the blue come suddenly?",
    "Thiosulphate uses up the iodine as it forms. When the thiosulphate is gone, the first free iodine colours the starch."
   ],
   [
    "Why must the amount of thiosulphate be equal each time?",
    "It measures the same amount of iodine in all experiments."
   ],
   [
    "What is the order in iodide?",
    "One. 1/t is proportional to [I⁻]."
   ]
  ]
 },
 {
  "id": "iodate-clock",
  "group": "Reaction rates",
  "for": [
   "12"
  ],
  "name": "Clock reaction: potassium iodate and sodium sulphite",
  "note": "Study the rate of the reaction of iodate with sulphite. Starch shows when the sulphite is used up.",
  "formula": "IO₃⁻ + 3 SO₃²⁻ → I⁻ + 3 SO₄²⁻, then IO₃⁻ + 5 I⁻ + 6 H⁺ → 3 I₂ + 3 H₂O",
  "given": [
   [
    "KIO₃, stock",
    "0.0200 mol/L"
   ],
   [
    "Na₂SO₃ with acid and starch",
    "10 mL each time"
   ]
  ],
  "ins": [
   "Stopwatch, least count 0.1 s"
  ],
  "steps": [
   "Mix iodate and water, together always 50 mL.",
   "Add the acidified sulphite with starch and start the watch.",
   "Nothing seems to happen. Stop when the whole solution turns blue at once.",
   "Repeat with other amounts of iodate."
  ],
  "once": [],
  "cols": [
   "No.",
   "KIO₃ (mL)",
   "Time t (s)",
   "c (mol/L)",
   "1000 / t (1/s)"
  ],
  "rows": [
   [
    "1",
    "50",
    "21.5",
    "0.0200",
    "46.51"
   ],
   [
    "2",
    "40",
    "26.8",
    "0.0160",
    "37.31"
   ],
   [
    "3",
    "30",
    "35.8",
    "0.0120",
    "27.93"
   ],
   [
    "4",
    "20",
    "53.6",
    "0.0080",
    "18.66"
   ],
   [
    "5",
    "10",
    "107.3",
    "0.0040",
    "9.32"
   ]
  ],
  "calc": [
   "1000/t divided by c: 2330, 2330, 2330, 2330, 2330",
   "Slope of the line through zero = 2330 L/(mol s)",
   "log(1/t) against log c has the slope 1.00, so the order in this substance is 1."
  ],
  "result": "Slope of 1000/t against [IO₃⁻] = 2328.4 ± 2.8 L/(mol s)",
  "viva": [
   [
    "Why is it called a clock reaction?",
    "The colour appears suddenly after a time that can be repeated exactly."
   ],
   [
    "Why is there no blue at first?",
    "Iodine reacts with sulphite as fast as it forms. Only when the sulphite is gone does iodine stay."
   ],
   [
    "Why must all glasses be clean?",
    "Traces of the last mixture change the time."
   ]
  ]
 },
 {
  "id": "daniell-cell",
  "group": "Energy and electricity",
  "for": [
   "12"
  ],
  "name": "Cell potential and concentration (Zn | Zn²⁺ ‖ Cu²⁺ | Cu)",
  "note": "Measure how the potential of the cell changes with the concentration of Cu²⁺.",
  "formula": "E = E° − (0.0591 / 2) log([Zn²⁺] / [Cu²⁺]) at 25 °C",
  "given": [
   [
    "ZnSO₄",
    "1.00 mol/L"
   ],
   [
    "Temperature",
    "34 °C"
   ]
  ],
  "ins": [
   "Voltmeter, least count 0.001 V"
  ],
  "steps": [
   "Clean the zinc and copper strips with sandpaper.",
   "Join the beakers with a salt bridge and the strips with the voltmeter.",
   "Read the voltage with 1.00 mol/L CuSO₄.",
   "Go on with more dilute copper sulphate. Draw E against log([Zn²⁺]/[Cu²⁺])."
  ],
  "once": [],
  "cols": [
   "No.",
   "[Cu²⁺] (mol/L)",
   "E (V)",
   "log([Zn²⁺]/[Cu²⁺])"
  ],
  "rows": [
   [
    "1",
    "1.0000",
    "1.099",
    "0.000"
   ],
   [
    "2",
    "0.5000",
    "1.090",
    "0.301"
   ],
   [
    "3",
    "0.2500",
    "1.080",
    "0.602"
   ],
   [
    "4",
    "0.1250",
    "1.072",
    "0.903"
   ],
   [
    "5",
    "0.0625",
    "1.063",
    "1.204"
   ],
   [
    "6",
    "0.0100",
    "1.039",
    "2.000"
   ]
  ],
  "calc": [
   "Straight line: slope = -0.0299 V, at log = 0: E° = 1.099 V",
   "Nernst: −2.303 R T / (2 F) = −0.0305 V at 34 °C",
   "ΔG° = −2 F E° = −2 × 96485 × 1.099 = -212 kJ/mol"
  ],
  "result": "Standard potential of the cell E° = 1.09880 ± 0.00033 V",
  "viva": [
   [
    "What does the salt bridge do?",
    "It lets ions move between the beakers, so that both solutions stay neutral. It doesn't mix them."
   ],
   [
    "Why does the voltage fall when Cu²⁺ is diluted?",
    "Cu²⁺ is used up at the cathode. With less of it the reaction has a smaller tendency to run."
   ],
   [
    "Which strip gets thinner?",
    "Zinc. It is the anode and dissolves."
   ],
   [
    "When is the cell flat?",
    "When [Zn²⁺]/[Cu²⁺] has reached the equilibrium constant, about 10³⁷. Then E = 0."
   ]
  ]
 },
 {
  "id": "enthalpy-neutralization",
  "group": "Energy and electricity",
  "for": [
   "12"
  ],
  "name": "Enthalpy of neutralization of a strong acid",
  "note": "Mix hydrochloric acid with sodium hydroxide in a foam cup and find the heat for one mole of water.",
  "formula": "ΔH = −(m c + W) ΔT / n",
  "given": [
   [
    "HCl",
    "100 mL, 0.80 mol/L"
   ],
   [
    "NaOH",
    "100 mL, 0.80 mol/L"
   ],
   [
    "Mass of the mixture",
    "200 g"
   ],
   [
    "Specific heat",
    "4.18 J/(g K)"
   ],
   [
    "Cup and thermometer W",
    "50 J/K"
   ]
  ],
  "ins": [
   "Thermometer, least count 0.05 °C"
  ],
  "steps": [
   "Both solutions must have the same temperature. Read it.",
   "Pour the base quickly into the acid in the cup, close the lid and stir.",
   "Read the highest temperature.",
   "Repeat three times."
  ],
  "once": [],
  "cols": [
   "What",
   "Before (°C)",
   "Highest (°C)",
   "Change (°C)"
  ],
  "rows": [
   [
    "Trial 1",
    "28.50",
    "33.65",
    "5.15"
   ],
   [
    "Trial 2",
    "28.80",
    "33.95",
    "5.15"
   ],
   [
    "Trial 3",
    "29.10",
    "34.25",
    "5.15"
   ]
  ],
  "calc": [
   "Mean change: 5.15 °C",
   "Heat = (200 × 4.18 + 50) × 5.15 = 4563 J",
   "Water formed: 0.80 × 0.100 = 0.080 mol",
   "ΔH = −4.563 / 0.080 = -57.0 kJ/mol"
  ],
  "result": "Enthalpy of neutralization = −57.04 ± 0.23 kJ/mol",
  "viva": [
   [
    "Why is it the same for all strong acids and bases?",
    "The reaction is always H⁺ + OH⁻ → H₂O."
   ],
   [
    "Why is it smaller for acetic acid?",
    "A part of the heat is used to ionise the weak acid."
   ],
   [
    "Why a foam cup?",
    "It takes up little heat and lets little escape."
   ]
  ]
 },
 {
  "id": "enthalpy-cuso4",
  "group": "Energy and electricity",
  "for": [
   "12"
  ],
  "name": "Enthalpy of dissolution of copper sulphate",
  "note": "Dissolve copper sulphate in water and find the heat that one mole takes up.",
  "formula": "ΔH = −(m c + W) ΔT / n, n = mass / molar mass",
  "given": [
   [
    "Molar mass of CuSO₄ · 5 H₂O",
    "249.7 g/mol"
   ],
   [
    "Water",
    "100 g"
   ],
   [
    "Specific heat",
    "4.18 J/(g K)"
   ],
   [
    "Cup and thermometer W",
    "40 J/K"
   ],
   [
    "Empty paper",
    "1.20 g"
   ]
  ],
  "ins": [
   "Thermometer, least count 0.05 °C",
   "Balance, least count 0.01 g"
  ],
  "steps": [
   "Weigh the salt on paper.",
   "Read the temperature of 100 g of water in the cup.",
   "Add the salt, stir, and read the lowest temperature.",
   "Repeat with other amounts."
  ],
  "once": [],
  "cols": [
   "What",
   "Paper + salt (g)",
   "Before (°C)",
   "Lowest (°C)",
   "Change (°C)"
  ],
  "rows": [
   [
    "Trial 1",
    "10.88",
    "24.60",
    "23.65",
    "−0.95"
   ],
   [
    "Trial 2",
    "9.38",
    "24.90",
    "24.10",
    "−0.80"
   ],
   [
    "Trial 3",
    "12.38",
    "25.20",
    "24.15",
    "−1.05"
   ]
  ],
  "calc": [
   "Trial 1: 9.68 g = 0.0388 mol, ΔT = −0.95 °C, ΔH = 12.2 kJ/mol",
   "Trial 2: 8.18 g = 0.0328 mol, ΔT = −0.80 °C, ΔH = 12.0 kJ/mol",
   "Trial 3: 11.18 g = 0.0448 mol, ΔT = −1.05 °C, ΔH = 11.8 kJ/mol",
   "Mean ΔH = +12.0 kJ/mol. The water gets colder, so the process takes up heat."
  ],
  "result": "Enthalpy of dissolution = 12.02 ± 0.27 kJ/mol",
  "viva": [
   [
    "Why does the water get colder?",
    "Breaking up the crystal needs more energy than the hydration of the ions gives back."
   ],
   [
    "Why does the salt dissolve then at all?",
    "The entropy grows. TΔS is larger than ΔH."
   ],
   [
    "What would anhydrous copper sulphate do?",
    "It would warm the water, because binding the water of crystallization sets heat free (about −66 kJ/mol)."
   ]
  ]
 },
 {
  "id": "enthalpy-kno3",
  "group": "Energy and electricity",
  "for": [
   "12"
  ],
  "name": "Enthalpy of dissolution of potassium nitrate",
  "note": "Dissolve potassium nitrate in water and find the heat that one mole takes up.",
  "formula": "ΔH = −(m c + W) ΔT / n, n = mass / molar mass",
  "given": [
   [
    "Molar mass of KNO₃",
    "101.1 g/mol"
   ],
   [
    "Water",
    "100 g"
   ],
   [
    "Specific heat",
    "4.18 J/(g K)"
   ],
   [
    "Cup and thermometer W",
    "30 J/K"
   ],
   [
    "Empty paper",
    "1.20 g"
   ]
  ],
  "ins": [
   "Thermometer, least count 0.05 °C",
   "Balance, least count 0.01 g"
  ],
  "steps": [
   "Weigh the salt on paper.",
   "Read the temperature of 100 g of water in the cup.",
   "Add the salt, stir, and read the lowest temperature.",
   "Repeat with other amounts."
  ],
  "once": [],
  "cols": [
   "What",
   "Paper + salt (g)",
   "Before (°C)",
   "Lowest (°C)",
   "Change (°C)"
  ],
  "rows": [
   [
    "Trial 1",
    "5.75",
    "28.20",
    "24.85",
    "−3.35"
   ],
   [
    "Trial 2",
    "4.95",
    "28.50",
    "25.70",
    "−2.80"
   ],
   [
    "Trial 3",
    "6.75",
    "28.80",
    "24.75",
    "−4.05"
   ]
  ],
  "calc": [
   "Trial 1: 4.55 g = 0.0450 mol, ΔT = −3.35 °C, ΔH = 34.8 kJ/mol",
   "Trial 2: 3.75 g = 0.0371 mol, ΔT = −2.80 °C, ΔH = 35.0 kJ/mol",
   "Trial 3: 5.55 g = 0.0549 mol, ΔT = −4.05 °C, ΔH = 34.8 kJ/mol",
   "Mean ΔH = +34.8 kJ/mol. The water gets colder, so the process takes up heat."
  ],
  "result": "Enthalpy of dissolution = 34.84 ± 0.22 kJ/mol",
  "viva": [
   [
    "Why does the water get colder?",
    "Breaking up the crystal needs more energy than the hydration of the ions gives back."
   ],
   [
    "Why does the salt dissolve then at all?",
    "The entropy grows. TΔS is larger than ΔH."
   ],
   [
    "Where is this effect used?",
    "In cold packs for sports injuries, mostly with ammonium salts."
   ]
  ]
 },
 {
  "id": "acetone-chloroform",
  "group": "Energy and electricity",
  "for": [
   "12"
  ],
  "name": "Hydrogen bonds between acetone and chloroform",
  "note": "Mix equal amounts of acetone and chloroform and find the heat set free by the new hydrogen bonds.",
  "formula": "ΔH = −(m₁ c₁ + m₂ c₂ + W) ΔT / n",
  "given": [
   [
    "Chloroform",
    "0.50 mol = 59.7 g, 0.96 J/(g K)"
   ],
   [
    "Acetone",
    "0.50 mol = 29.0 g, 2.17 J/(g K)"
   ],
   [
    "Cup and thermometer W",
    "30 J/K"
   ],
   [
    "Total amount n",
    "1.00 mol"
   ]
  ],
  "ins": [
   "Thermometer, least count 0.05 °C"
  ],
  "steps": [
   "Read the temperature of both liquids. It must be the same.",
   "Pour the acetone into the chloroform, close the lid, stir.",
   "Read the highest temperature.",
   "Repeat. Work under a hood: the vapours are harmful and acetone burns easily."
  ],
  "once": [],
  "cols": [
   "What",
   "Before (°C)",
   "Highest (°C)",
   "Change (°C)"
  ],
  "rows": [
   [
    "Trial 1",
    "27.00",
    "39.45",
    "12.45"
   ],
   [
    "Trial 2",
    "27.30",
    "39.75",
    "12.45"
   ],
   [
    "Trial 3",
    "27.60",
    "40.05",
    "12.45"
   ]
  ],
  "calc": [
   "Mean change: 12.45 °C",
   "Heat capacity: 59.7 × 0.96 + 29.0 × 2.17 + 30 = 150 J/K",
   "ΔH = −150 × 12.45 / 1000 = -1.87 kJ for 1.00 mol of mixture"
  ],
  "result": "Enthalpy change for one mole of mixture = −1.8700 ± 0.0031 kJ/mol",
  "viva": [
   [
    "Where does the heat come from?",
    "New hydrogen bonds form between the H of chloroform and the O of acetone."
   ],
   [
    "Which deviation from Raoult's law does this mixture show?",
    "A negative one. The vapour pressure is lower than calculated."
   ],
   [
    "Do the pure liquids have such bonds?",
    "No. Chloroform has no strong acceptor, acetone has no suitable hydrogen."
   ]
  ]
 },
 {
  "id": "leaf-pigments",
  "group": "Separation and purity",
  "for": [
   "12"
  ],
  "name": "Pigments of a leaf by paper chromatography",
  "note": "Separate the pigments of a leaf and find their Rf values.",
  "formula": "Rf = distance of the spot / distance of the front",
  "given": [
   [
    "Solvent",
    "petroleum ether with a little acetone"
   ]
  ],
  "ins": [
   "Ruler from the lower edge of the paper, least count 0.05 cm"
  ],
  "steps": [
   "Draw a pencil line about 2 cm above the lower edge and put a small dark spot of the extract on it.",
   "Hang the paper into the solvent. The spot must stay above the liquid.",
   "Take the paper out before the front reaches the top, and mark the front at once.",
   "Measure from the start line to the middle of each spot."
  ],
  "once": [
   [
    "Start line",
    "2.10 cm"
   ],
   [
    "Front of the solvent",
    "12.60 cm"
   ]
  ],
  "cols": [
   "What",
   "Middle of the spot (cm)",
   "Distance (cm)",
   "Rf"
  ],
  "rows": [
   [
    "Carotene",
    "12.20",
    "10.10",
    "0.96"
   ],
   [
    "Xanthophyll",
    "9.75",
    "7.65",
    "0.73"
   ],
   [
    "Chlorophyll a",
    "8.60",
    "6.50",
    "0.62"
   ],
   [
    "Chlorophyll b",
    "6.60",
    "4.50",
    "0.43"
   ]
  ],
  "calc": [
   "Carotene: Rf = 0.96",
   "Xanthophyll: Rf = 0.73",
   "Chlorophyll a: Rf = 0.62",
   "Chlorophyll b: Rf = 0.43"
  ],
  "result": "Rf of chlorophyll a = 0.6190 ± 0.0029",
  "viva": [
   [
    "Why pencil and not ink?",
    "The dyes of the ink would run too."
   ],
   [
    "Why must the spot not touch the liquid?",
    "It would dissolve in the solvent in the glass."
   ],
   [
    "Can Rf be larger than 1?",
    "No. No substance runs faster than the solvent."
   ],
   [
    "What decides how far a pigment runs?",
    "How well it dissolves in the moving solvent and how strongly the water in the paper holds it."
   ]
  ]
 },
 {
  "id": "cation-chromatography",
  "group": "Separation and purity",
  "for": [
   "12"
  ],
  "name": "Two cations by paper chromatography",
  "note": "Separate a mixture of two metal ions and recognise them by their Rf values.",
  "formula": "Rf = distance of the spot / distance of the front",
  "given": [
   [
    "Solvent",
    "acetone, conc. HCl and water"
   ],
   [
    "Reference values",
    "Ni²⁺ 0.10, Co²⁺ 0.45, Cu²⁺ 0.70, Fe³⁺ 0.95"
   ]
  ],
  "ins": [
   "Ruler from the lower edge of the paper, least count 0.05 cm"
  ],
  "steps": [
   "Put a small spot of the mixture on the pencil line and dry it.",
   "Let the solvent rise. Take the paper out in time and mark the front.",
   "Hold the dry paper over ammonia and spray it with a reagent that colours the ions.",
   "Measure and compare with the reference values. These hold only for the same paper and solvent."
  ],
  "once": [
   [
    "Start line",
    "2.10 cm"
   ],
   [
    "Front of the solvent",
    "12.80 cm"
   ]
  ],
  "cols": [
   "What",
   "Middle of the spot (cm)",
   "Distance (cm)",
   "Rf"
  ],
  "rows": [
   [
    "Slower spot",
    "7.00",
    "4.90",
    "0.46"
   ],
   [
    "Faster spot",
    "12.15",
    "10.05",
    "0.94"
   ]
  ],
  "calc": [
   "Slower spot: Rf = 0.46, nearest to Co²⁺",
   "Faster spot: Rf = 0.94, nearest to Fe³⁺"
  ],
  "result": "Rf of the faster ion = 0.9393 ± 0.0032",
  "viva": [
   [
    "Why must a reagent be sprayed?",
    "The spots of many ions are too pale to be seen."
   ],
   [
    "Which phase is stationary here?",
    "The water that the fibres of the paper hold."
   ],
   [
    "Why do reference values differ from book to book?",
    "Rf depends on paper, solvent and temperature."
   ]
  ]
 },
 {
  "id": "melting-point",
  "group": "Separation and purity",
  "for": [
   "11"
  ],
  "name": "Melting point of an organic compound",
  "note": "Find the melting point of an unknown compound in a capillary and recognise it.",
  "formula": "corrected value = reading + correction",
  "given": [
   [
    "Thermometer in melting ice",
    "see the correction"
   ],
   [
    "Melting points",
    "benzoic acid 122, urea 133, acetanilide 114, naphthalene 80, salicylic acid 159"
   ]
  ],
  "ins": [
   "Thermometer, least count 0.5 °C",
   "Card of the thermometer, least count 0.1 °C"
  ],
  "steps": [
   "Fill a little dry powder into a capillary that is closed at one end.",
   "Tie it to the thermometer and hang both into the oil bath.",
   "Heat quickly at first, but only 1 to 2 °C a minute near the melting point.",
   "Read when the powder turns into a clear liquid. Repeat with a new capillary."
  ],
  "once": [
   [
    "Correction of the thermometer",
    "−1.0 °C"
   ]
  ],
  "cols": [
   "What",
   "Melts at (°C)",
   "Corrected (°C)"
  ],
  "rows": [
   [
    "Trial 1",
    "123.5",
    "122.5"
   ],
   [
    "Trial 2",
    "123.5",
    "122.5"
   ],
   [
    "Trial 3",
    "123.5",
    "122.5"
   ]
  ],
  "calc": [
   "Mean of 3 corrected values = 122.5 °C",
   "Nearest in the table: benzoic acid, 122.4 °C"
  ],
  "result": "Melting point = 122.50 ± 0.15 °C",
  "viva": [
   [
    "What does a sharp melting point tell?",
    "The substance is pure. Impurities lower the melting point and spread it over a range."
   ],
   [
    "Why must the heating be slow at the end?",
    "So that powder, bath and thermometer have the same temperature."
   ],
   [
    "What is a mixed melting point?",
    "A test with a known sample. If the melting point of the mixture doesn't fall, both are the same substance."
   ]
  ]
 },
 {
  "id": "boiling-point",
  "group": "Separation and purity",
  "for": [
   "11"
  ],
  "name": "Boiling point of an organic liquid",
  "note": "Find the boiling point of an unknown liquid from the stream of bubbles out of a capillary.",
  "formula": "corrected value = reading + correction",
  "given": [
   [
    "Thermometer in melting ice",
    "see the correction"
   ],
   [
    "Boiling points",
    "acetone 56, methanol 65, ethanol 78, cyclohexane 81, toluene 111"
   ]
  ],
  "ins": [
   "Thermometer, least count 0.5 °C",
   "Card of the thermometer, least count 0.1 °C"
  ],
  "steps": [
   "Put a few drops of the liquid into a small tube. Put a capillary into it, closed end up.",
   "Tie the tube to the thermometer and heat the bath slowly.",
   "Read when a steady, rapid stream of bubbles leaves the capillary.",
   "Let it cool and repeat. Don't use an open flame near liquids that burn: use a water bath on a hot plate."
  ],
  "once": [
   [
    "Correction of the thermometer",
    "−0.6 °C"
   ]
  ],
  "cols": [
   "What",
   "Boils at (°C)",
   "Corrected (°C)"
  ],
  "rows": [
   [
    "Trial 1",
    "79.0",
    "78.4"
   ],
   [
    "Trial 2",
    "79.0",
    "78.4"
   ],
   [
    "Trial 3",
    "79.0",
    "78.4"
   ]
  ],
  "calc": [
   "Mean of 3 corrected values = 78.4 °C",
   "Nearest in the table: ethanol, 78.4 °C"
  ],
  "result": "Boiling point = 78.40 ± 0.15 °C",
  "viva": [
   [
    "When does a liquid boil?",
    "When its vapour pressure equals the pressure of the air."
   ],
   [
    "Why does water boil below 100 °C in the mountains?",
    "The pressure of the air is lower there."
   ],
   [
    "Why is the capillary closed at the top?",
    "The air in it is driven out by the vapour. The steady stream shows that the vapour pressure has reached the outer pressure."
   ]
  ]
 },
 {
  "id": "u-salt",
  "group": "Unknown substances",
  "name": "Salt analysis: one cation and one anion",
  "note": "Look at the salt first. Then take the anion with dilute and concentrated sulphuric acid, then the cation in the order of the groups. Every test that you press costs one line in your notebook.",
  "for": [
   "11",
   "12"
  ]
 },
 {
  "id": "u-elements",
  "group": "Unknown substances",
  "name": "N, S and halogens: lassaigne's test",
  "note": "The compound was melted with sodium and put into water. Nitrogen is there as cyanide, sulphur as sulphide, halogens as halides. The filtrate is your extract.",
  "for": [
   "11"
  ]
 },
 {
  "id": "u-groups",
  "group": "Unknown substances",
  "name": "Functional groups: which group is in the organic compound?",
  "note": "Start with litmus and sodium hydrogen carbonate, then unsaturation, then the special tests.",
  "for": [
   "12"
  ]
 },
 {
  "id": "u-food",
  "group": "Unknown substances",
  "name": "Food tests: carbohydrate, fat or protein?",
  "note": "Test for starch, sugar, fat and protein. The Molisch test alone can't tell the three carbohydrates apart.",
  "for": [
   "12"
  ]
 },
 {
  "id": "u-acids-bases",
  "group": "Unknown substances",
  "name": "Acids, bases and pH: which solution is in the bottle?",
  "note": "All six solutions look the same. Use litmus, pH paper, zinc and sodium carbonate, and smell carefully. Never taste anything in a lab.",
  "for": [
   "10"
  ]
 },
 {
  "id": "u-metals",
  "group": "Unknown substances",
  "name": "Reactivity of metals: which strip is which metal?",
  "note": "Four strips, all painted grey on one side: aluminium, zinc, iron and copper. Dip them into the solutions. A metal pushes out every metal that is less reactive.",
  "for": [
   "10"
  ]
 },
 {
  "id": "w-reaction-types",
  "group": "Observe and decide",
  "name": "Four types of chemical reactions",
  "note": "Do each reaction, look what happens, and say which type it is.",
  "for": [
   "10"
  ]
 },
 {
  "id": "w-ph-samples",
  "group": "Observe and decide",
  "name": "pH of eight samples",
  "note": "Put a drop of each sample on pH paper, compare the colour with the chart and choose the pH.",
  "for": [
   "10",
   "11"
  ]
 },
 {
  "id": "w-soap",
  "group": "Observe and decide",
  "name": "Soap in soft and hard water",
  "note": "Shake the same amount of soap with different water and compare the foam.",
  "for": [
   "10"
  ]
 },
 {
  "id": "w-iron-scn",
  "group": "Observe and decide",
  "name": "Shift of an equilibrium: Fe³⁺ and SCN⁻",
  "note": "The tube holds Fe³⁺ (pale yellow) + SCN⁻ (colourless) ⇌ [Fe(SCN)]²⁺ (blood red). Change one thing at a time and say where the equilibrium moves.",
  "for": [
   "11"
  ]
 },
 {
  "id": "w-cobalt-cl",
  "group": "Observe and decide",
  "name": "Shift of an equilibrium: cobalt and chloride",
  "note": "[Co(H₂O)₆]²⁺ (pink) + 4 Cl⁻ ⇌ [CoCl₄]²⁻ (blue) + 6 H₂O. The way to the right takes up heat.",
  "for": [
   "11"
  ]
 },
 {
  "id": "w-sols",
  "group": "Observe and decide",
  "name": "Colloidal solutions",
  "note": "Make two sols and see how they differ.",
  "for": [
   "12"
  ]
 },
 {
  "id": "w-emulsions",
  "group": "Observe and decide",
  "name": "Emulsions and emulsifiers",
  "note": "Shake oil with water and find what keeps the drops apart.",
  "for": [
   "12"
  ]
 },
 {
  "id": "w-crystallization",
  "group": "Preparations: what comes next?",
  "name": "Crystallization of impure alum",
  "note": "You have impure potash alum and want pure crystals. Decide what comes next.",
  "for": [
   "11"
  ]
 },
 {
  "id": "w-potash-alum",
  "group": "Preparations: what comes next?",
  "name": "Preparation of potash alum",
  "note": "K₂SO₄ + Al₂(SO₄)₃ + 24 H₂O → 2 KAl(SO₄)₂ · 12 H₂O",
  "for": [
   "12"
  ]
 },
 {
  "id": "w-mohr-salt",
  "group": "Preparations: what comes next?",
  "name": "Preparation of Mohr's salt",
  "note": "FeSO₄ + (NH₄)₂SO₄ + 6 H₂O → FeSO₄ · (NH₄)₂SO₄ · 6 H₂O",
  "for": [
   "12"
  ]
 },
 {
  "id": "w-ferric-oxalate",
  "group": "Preparations: what comes next?",
  "name": "Preparation of potassium ferric oxalate",
  "note": "Fe(OH)₃ + 3 KHC₂O₄ → K₃[Fe(C₂O₄)₃] + 3 H₂O",
  "for": [
   "12"
  ]
 },
 {
  "id": "w-acetanilide",
  "group": "Preparations: what comes next?",
  "name": "Preparation of acetanilide",
  "note": "C₆H₅NH₂ + (CH₃CO)₂O → C₆H₅NHCOCH₃ + CH₃COOH",
  "for": [
   "12"
  ]
 },
 {
  "id": "d-burette",
  "group": "Read the scale",
  "name": "Read a burette",
  "note": "Read the burette. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-burette-dark",
  "group": "Read the scale",
  "name": "Read a burette with KMnO₄",
  "note": "Read the burette with KMnO₄. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-thermo",
  "group": "Read the scale",
  "name": "Read a thermometer, 0.1 °C",
  "note": "Read the thermometer. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-thermo-1",
  "group": "Read the scale",
  "name": "Read a thermometer, 1 °C",
  "note": "Read the thermometer. Five right answers in a row finish the exercise."
 },
 {
  "id": "d-ruler",
  "group": "Read the scale",
  "name": "Read a ruler, half a millimetre",
  "note": "Read the ruler. Five right answers in a row finish the exercise."
 },
 {
  "id": "c-naoh-oxalic",
  "group": "Find the wrong number",
  "name": "Strength of sodium hydroxide with standard oxalic acid",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-kmno4-oxalic",
  "group": "Find the wrong number",
  "name": "Molarity of potassium permanganate with oxalic acid",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-hcl-carbonate",
  "group": "Find the wrong number",
  "name": "Strength of hydrochloric acid with standard sodium carbonate",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-hardness-edta",
  "group": "Find the wrong number",
  "name": "Hardness of water with EDTA",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-ph-curve",
  "group": "Find the wrong number",
  "name": "pH curve of a titration",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-common-ion-acid",
  "group": "Find the wrong number",
  "name": "Common ion effect: weak acid",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-strong-weak-acid",
  "group": "Find the wrong number",
  "name": "pH of a strong and a weak acid",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-iron-thiocyanate",
  "group": "Find the wrong number",
  "name": "Equilibrium constant of iron thiocyanate by matching colours",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-thiosulphate-concentration",
  "group": "Find the wrong number",
  "name": "Rate and concentration: sodium thiosulphate and acid",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-thiosulphate-temperature",
  "group": "Find the wrong number",
  "name": "Rate and temperature: activation energy",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-iodide-peroxide",
  "group": "Find the wrong number",
  "name": "Rate of the reaction of iodide with hydrogen peroxide",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-iodate-clock",
  "group": "Find the wrong number",
  "name": "Clock reaction: potassium iodate and sodium sulphite",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-daniell-cell",
  "group": "Find the wrong number",
  "name": "Cell potential and concentration (Zn | Zn²⁺ ‖ Cu²⁺ | Cu)",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "c-enthalpy-kno3",
  "group": "Find the wrong number",
  "name": "Enthalpy of dissolution of potassium nitrate",
  "note": "Another student did this experiment. All readings are right except one. Find it."
 },
 {
  "id": "l-naoh-oxalic",
  "group": "Where does the error come from?",
  "name": "Strength of sodium hydroxide with standard oxalic acid",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-standard-oxalic",
  "group": "Where does the error come from?",
  "name": "Standard solution of oxalic acid",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-enthalpy-cuso4",
  "group": "Where does the error come from?",
  "name": "Enthalpy of dissolution of copper sulphate",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-enthalpy-kno3",
  "group": "Where does the error come from?",
  "name": "Enthalpy of dissolution of potassium nitrate",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 },
 {
  "id": "l-thiosulphate-temperature",
  "group": "Where does the error come from?",
  "name": "Rate and temperature: activation energy",
  "note": "Every reading has the error of its least count. Which reading spoils this result most, so that a finer instrument would help there?"
 }
];
