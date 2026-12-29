import { titrations, standards } from './titr.js'; import { phs } from './ph.js'; import { rates, heats, separations, points } from './rate.js';
const all = [...titrations, ...standards, ...phs, ...rates, ...heats, ...separations, ...points], ORDER = ['Titration', 'Standard solutions', 'pH and equilibrium', 'Reaction rates', 'Energy and electricity', 'Separation and purity'];
export const GROUPS = ORDER, EXPS = ORDER.flatMap(g => all.filter(x => x.group === g));
if (EXPS.length !== all.length) throw new Error('an experiment without a group');
/* the chapter that belongs to each experiment */
const CH = { 'acid-base-titration': 'naoh-oxalic hcl-carbonate vinegar', permanganate: 'kmno4-oxalic kmno4-mohr', 'water-analysis': 'hardness-edta chloride-mohr alkalinity', 'standard-solutions': 'standard-oxalic standard-carbonate standard-mohr', ph: 'strong-weak-acid common-ion-acid common-ion-base ph-curve', equilibrium: 'iron-thiocyanate', cell: 'daniell-cell', rates: 'thiosulphate-concentration thiosulphate-temperature iodide-peroxide iodate-clock', heats: 'enthalpy-neutralization enthalpy-cuso4 enthalpy-kno3 acetone-chloroform', chromatography: 'leaf-pigments cation-chromatography', purity: 'melting-point boiling-point' };
for (const c in CH) for (const id of CH[c].split(' ')) all.find(x => x.id === id).learn = c;
if (all.some(x => !x.learn)) throw new Error('no chapter: ' + all.filter(x => !x.learn).map(x => x.id));
/* the colour of the bench: one for each area */
const A = { Titration: 'titr', 'Standard solutions': 'std', 'pH and equilibrium': 'ph', 'Reaction rates': 'rate', 'Energy and electricity': 'heat', 'Separation and purity': 'sep' };
export const areaOf = X => A[X.group];
