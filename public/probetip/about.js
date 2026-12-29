// The end of the page About, the same in all labs: books, how the lab can be cited, who made it, and where to report a mistake.
const LAB = document.querySelector('meta[name="lab"]')?.content, B = {
  bigoak: ['BigOak', 'Cormen, Leiserson, Rivest, Stein: Introduction to Algorithms', 'Horowitz, Sahni, Anderson-Freed: Fundamentals of Data Structures in C', 'Kernighan, Ritchie: The C Programming Language'],
  busstop: ['BusStop', 'M. Morris Mano: Computer System Architecture', 'Douglas V. Hall: Microprocessors and Interfacing (8086)', 'Ramesh Gaonkar: Microprocessor Architecture, Programming, and Applications with the 8085', 'Mazidi, Mazidi, McKinlay: The 8051 Microcontroller and Embedded Systems'],
  casetrail: ['CaseTrail', 'Wil van der Aalst: Process Mining: Data Science in Action', 'Dumas, La Rosa, Mendling, Reijers: Fundamentals of Business Process Management'],
  chainstitch: ['ChainStitch', 'Narayanan, Bonneau, Felten, Miller, Goldfeder: Bitcoin and Cryptocurrency Technologies', 'Antonopoulos, Wood: Mastering Ethereum', 'Satoshi Nakamoto: Bitcoin: A Peer-to-Peer Electronic Cash System (2008)'],
  lastdrop: ['LastDrop', "Vogel's Textbook of Quantitative Chemical Analysis", 'NCERT: Laboratory Manual Chemistry, Classes XI and XII', 'NCERT: Laboratory Manual Science, Class X'],
  leastcount: ['LeastCount', 'NCERT: Laboratory Manual Physics, Classes XI and XII', 'Ajoy Ghatak: Optics', 'Arthur Beiser: Concepts of Modern Physics'],
  lockstep: ['LockStep', 'Silberschatz, Galvin, Gagne: Operating System Concepts', 'Andrew S. Tanenbaum: Modern Operating Systems', 'Stevens, Rago: Advanced Programming in the UNIX Environment'],
  losscurve: ['LossCurve', 'James, Witten, Hastie, Tibshirani: An Introduction to Statistical Learning', 'Christopher M. Bishop: Pattern Recognition and Machine Learning', 'Goodfellow, Bengio, Courville: Deep Learning', 'Aurélien Géron: Hands-On Machine Learning with Scikit-Learn, Keras and TensorFlow'],
  parsetree: ['ParseTree', 'Aho, Lam, Sethi, Ullman: Compilers: Principles, Techniques, and Tools', 'John Levine: flex & bison', 'Cooper, Torczon: Engineering a Compiler'],
  patchcord: ['PatchCord', 'Tanenbaum, Wetherall: Computer Networks', 'Kurose, Ross: Computer Networking: A Top-Down Approach', 'Behrouz A. Forouzan: Data Communications and Networking', 'William Stallings: Cryptography and Network Security'],
  probetip: ['ProbeTip', 'Boylestad, Nashelsky: Electronic Devices and Circuit Theory', 'Sedra, Smith: Microelectronic Circuits', 'Oppenheim, Willsky: Signals and Systems', 'Proakis, Manolakis: Digital Signal Processing', 'Katsuhiko Ogata: Modern Control Engineering'],
  pullthread: ['PullThread', 'Roger S. Pressman: Software Engineering: A Practitioner’s Approach', 'Ian Sommerville: Software Engineering', 'Rajib Mall: Fundamentals of Software Engineering'],
  regwire: ['RegWire', 'Samir Palnitkar: Verilog HDL: A Guide to Digital Design and Synthesis', 'Mano, Ciletti: Digital Design', 'Peter J. Ashenden: The Designer’s Guide to VHDL'],
  rowcall: ['RowCall', 'Silberschatz, Korth, Sudarshan: Database System Concepts', 'Elmasri, Navathe: Fundamentals of Database Systems', 'C. J. Date: An Introduction to Database Systems'],
  sidelobe: ['SideLobe', 'Constantine A. Balanis: Antenna Theory: Analysis and Design', 'David M. Pozar: Microwave Engineering', 'Samuel Y. Liao: Microwave Devices and Circuits'],
  tapehead: ['TapeHead', 'Hopcroft, Motwani, Ullman: Introduction to Automata Theory, Languages, and Computation', 'Michael Sipser: Introduction to the Theory of Computation', 'Peter Linz: An Introduction to Formal Languages and Automata'],
}[LAB], P = document.querySelector('#about');
const el = (t, x, ...k) => { const e = document.createElement(t); if (typeof x === 'string') e.textContent = x; else Object.assign(e, x || {}); e.append(...k); return e; };
function add() {
  const w = P.querySelector('.wide') || P.firstElementChild; if (!w || w.querySelector('.whomade')) return; const [name, ...books] = B, url = `https://zeroapi.in/${LAB}/`;
  w.append(el('section', { className: 'whomade' }, el('h2', 'Books'), el('p', 'The theory in this lab is the usual one of the textbooks. These go further:'), el('ul', null, ...books.map((b) => el('li', b))), el('h2', 'Who made it'), el('p', `Prof. Abhishek Singh, Department of CSE, Baderia Global Institute of Engineering and Management, Jabalpur, India.`), el('p', `To cite: Abhishek Singh, ${name}, virtual lab, 2026, ${url}`), el('p', null, 'Found a mistake, or is an experiment missing? ', el('a', { href: 'https://zeroapi.in/contact', textContent: 'Write to me' }), '.')));
}
if (B && P) { new MutationObserver(add).observe(P, { childList: true, subtree: true }); if (P.firstElementChild) add(); }
