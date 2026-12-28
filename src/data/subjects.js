// src/data/subjects.js: the subjects on the homepage, and the pages that are not articles, tutorials or labs.
// scripts/gen-catalog.mjs reads this before every build and writes src/data/catalog.js.
// An article joins a subject when its category or one of its tags is in `tags`. Nothing has to be added here for a new article.
export const SUBJECTS = [
  { id: 'circuits', name: 'Circuits', color: '#ffc800', tags: ['circuits', 'electronics', 'electrical', 'analog', 'arduino'] },
  { id: 'physics', name: 'Physics', color: '#ff7f5c', tags: ['physics', 'optics', 'engineering physics'] },
  { id: 'digital', name: 'Digital and Verilog', color: '#1b559e', tags: ['verilog', 'vlsi', 'fpga', 'digital electronics', 'hdl'] },
  { id: 'processors', name: 'Processors', color: '#c4161c', tags: ['8086', '8085', '8051', 'assembly', 'computer organization', 'microprocessor', 'microcontroller', 'gpu architecture', 'cuda', 'gpu programming'] },
  { id: 'networks', name: 'Networks and security', color: '#f26a1b', tags: ['networking', 'sockets', 'cisco', 'cloud security', 'security', 'cyber security'] },
  { id: 'dsa', name: 'Data structures and algorithms', color: '#5a3212', tags: ['data structures', 'algorithms', 'dsa', 'recursion', 'dynamic programming'] },
  { id: 'databases', name: 'Databases', color: '#14503c', tags: ['sql', 'database', 'postgresql', 'dbms', 'mongodb'] },
  { id: 'systems', name: 'Operating systems', color: '#bfe300', tags: ['operating systems', 'operating system', 'linux', 'shell', 'bash', 'unix', 'kernel'] },
  { id: 'software', name: 'Software engineering', color: '#00798c', tags: ['system design', 'testing', 'uml', 'git', 'devops', 'docker', 'kubernetes', 'full stack', 'infrastructure', 'software engineering'] },
  { id: 'theory', name: 'Theory of computation', color: '#ff9ecb', tags: ['automata', 'theory of computation', 'compiler', 'compilers', 'formal languages', 'turing machine'] },
  { id: 'programming', name: 'C, C++, Java, Python', color: '#6c9400', tags: ['python', 'c++', 'c', 'java', 'javascript', 'node.js', 'oop', 'concurrency'] },
  { id: 'data', name: 'AI and data', color: '#a3005a', tags: ['ai', 'ai engineering', 'machine learning', 'data science', 'data analysis', 'llm', 'agentic ai', 'process mining', 'pandas'] },
  { id: 'placement', name: 'Placement', color: '#8a5200', tags: ['interview prep', 'interview', 'career', 'resume', 'job search', 'hackathon'] },
];

// The labs in the order of the subjects. `ask` is the question the lab answers, `since` shows "New" for two weeks.
// `x`: words that people search for. The search box and the Ask box use them.
export const LABS = {
  sidelobe: { x: "antenna and wave propagation AWP microwave engineering EC804 radiation pattern gain directivity beamwidth front to back ratio dipole folded dipole monopole whip collinear loop quad helix Yagi Uda log periodic LPDA array factor broadside end fire phased array microstrip patch horn parabolic dish turnstile corner reflector VSWR Smith chart slotted line guide wavelength reflex klystron Gunn diode directional coupler magic tee isolator circulator power divider Wilkinson ring resonator Friis link budget waveguide S-parameters stub matching radar NEC 4nec2 method of moments", s: ['circuits'], bg: '#c8b8ff', ink: '#1b1036', ask: 'Why does nothing arrive there?', since: '2026-12-28' },
  leastcount: { x: "physics practical engineering physics BT201 class 11 class 12 CBSE NCERT experiment Newton's rings diffraction grating spectrometer prism laser single slit double slit Young Michelson optical fibre numerical aperture Hall effect Planck constant photocell PN junction Zener band gap solar cell metre bridge meter bridge potentiometer galvanometer half deflection resistivity Ohm sonometer AC mains vernier calipers callipers screw gauge spherometer travelling microscope lens mirror focal length refractive index pendulum g Young's modulus Searle spring Boyle surface tension viscosity Stokes cooling specific heat resonance tube speed of sound friction beam balance zero error least count viva", s: ['physics'], bg: '#ff7f5c', ink: '#24120d', ask: 'Why is my result off?', since: '2026-12-28' },
  chainstitch: { x: 'blockchain bitcoin ethereum solidity smart contract programs web3 cryptocurrency mining proof of work PoW proof of stake PoS PBFT byzantine fault tolerance consensus merkle tree hash SHA-256 keccak digital signature ECDSA elliptic curve RSA diffie hellman zero knowledge proof VRF EVM opcodes gas reentrancy attack tx.origin double spending 51 percent attack selfish mining fork UTXO wallet address hyperledger fabric endorsement ERC-20 token voting certificate cryptography IS501', s: ['theory', 'programming'], bg: '#3b1d4f', ink: '#ffffff', ask: 'Can you break the chain?', since: '2026-12-27' },
  parsetree: { x: 'compiler design CD compiler construction lexical analyzer scanner tokens LEX flex YACC bison regular expression NFA DFA Thompson FIRST FOLLOW left recursion left factoring LL(1) predictive parsing recursive descent operator precedence leading trailing shift reduce LR SLR LALR CLR parsing table parse tree syntax tree ambiguity syntax directed translation SDD attribute grammar type checking symbol table activation record backpatching three address code quadruples triples basic block flow graph DAG register allocation graph coloring peephole code optimization loop invariant strength reduction dead code data flow liveness reaching definitions bootstrapping', s: ['theory', 'programming'], bg: '#93e6c4', ink: '#07291f', ask: 'What did the compiler do to my line?', since: '2026-12-27' },
  losscurve: { x: 'machine learning ML deep learning DL artificial intelligence AI NLP natural language processing Python data science data mining numpy pandas matplotlib scikit-learn sklearn PyTorch TensorFlow Keras regression classification kNN naive Bayes decision tree ID3 random forest SVM k-means clustering PCA Apriori neural network perceptron backpropagation CNN RNN LSTM GRU transformer attention GAN autoencoder reinforcement learning Q-learning time series ARIMA overfitting data leakage cross-validation confusion matrix precision recall ROC AUC gradient descent spam sentiment TF-IDF word2vec tokenization POS tagging Viterbi BLEU', s: ['data', 'programming'], bg: '#a4dcff', ink: '#0b2239', ask: 'Why is my model wrong?', since: '2026-12-27' },
  probetip: { x: 'DSP digital signal processing MATLAB FFT butterfly circular convolution overlap add FIR IIR filter design window Hamming Butterworth Chebyshev bilinear decimation interpolation LMS DTMF Goertzel digital communication line coding Manchester HDB3 DPSK QPSK FSK bit error rate eye diagram matched filter Huffman Shannon capacity Viterbi convolutional spread spectrum OFDM ohm resistor capacitor inductor diode transistor amplifier CSE common-emitter op-amp opamp filter theorem voltage current oscilloscope rectifier PCB printed circuit board layout etching', s: ['circuits'], bg: '#ffc800', ink: '#1b1a12', ask: 'Why is this wire at 3 volts?' },
  regwire: { x: 'flip-flop counter adder multiplexer mux fsm gate testbench VHDL SystemVerilog HDL assertion interface', s: ['digital'], bg: '#1b559e', ink: '#ffffff', ask: 'Which line of my code lit this lamp?' },
  busstop: { x: '8086 8085 8051 microcontroller embedded timer serial uart lcd keypad assembly register opcode addressing interrupt cache pipeline booth', s: ['processors'], bg: '#c4161c', ink: '#ffffff', ask: 'What travels on the bus when I add?' },
  patchcord: { x: 'TCP UDP IP subnet subnetting router switch VLAN DNS DHCP OSPF NAT firewall ping', s: ['networks'], bg: '#f26a1b', ink: '#1b1208', ask: 'Why did my ping fail?' },
  rowcall: { x: 'join SQL normalization normalisation 1NF 2NF 3NF BCNF transaction index PL/SQL subquery', s: ['databases', 'placement'], bg: '#14503c', ink: '#ffffff', ask: 'Why is this row missing?', since: '2026-12-24' },
  bigoak: { x: 'DSA data structure algorithm ADA linked list stack queue circular doubly polynomial infix postfix recursion hanoi tree BST AVL red-black B-tree B+ heap graph BFS DFS Dijkstra Prim Kruskal Floyd Warshall sorting bubble quick merge insertion radix searching binary search hashing collision greedy knapsack Huffman dynamic programming LCS matrix chain backtracking N queens branch and bound TSP Big O time complexity master theorem pointer malloc', s: ['dsa', 'programming', 'placement'], bg: '#5a3212', ink: '#ffffff', ask: 'Where did my list go?', since: '2026-12-27' },
  lockstep: { x: 'process thread fork exec wait pipe signal semaphore mutex deadlock race condition scheduling FCFS SJF round robin priority paging page replacement LRU FIFO banker disk SCAN shell script linux unix commands system call memory allocation dining philosophers producer consumer readers writers', s: ['systems', 'programming'], bg: '#bfe300', ink: '#15180b', ask: 'What if the scheduler had chosen differently?', since: '2026-12-26' },
  tapehead: { x: 'theory of computation TOC automata DFA NFA NDFA finite automaton epsilon regular expression regex subset construction minimization Myhill Nerode Arden Moore Mealy pumping lemma grammar CFG CNF GNF Chomsky Greibach CYK ambiguous derivation parse tree pushdown PDA turing machine halting undecidable PCP Petri net P NP complete SAT JFLAP compiler', s: ['theory', 'programming'], bg: '#ff9ecb', ink: '#1d1022', ask: 'Why was my string refused?', since: '2026-12-27' },
  pullthread: { x: 'SRS UML DFD COCOMO testing use case class diagram agile scrum requirement', s: ['software'], bg: '#00798c', ink: '#ffffff', ask: 'What breaks when a rule changes?', since: '2026-12-26' },
  casetrail: { x: 'event log BPMN petri net bottleneck', s: ['data'], bg: '#a3005a', ink: '#ffffff', ask: 'Where do orders get stuck?' },
};

// k: practise, read or tools. w: the word on the tile. q: one line. {errors} and {bugs} are counted by the script.
export const PAGES = [
  { k: 'practise', u: '/sidelobe/#run-f-yagi3-0', t: 'Find the faulty rod', w: 'Antenna', x: 'antenna fault puzzle Yagi', q: 'A Yagi sends backwards. Which part is wrong?', s: ['circuits'] },
  { k: 'practise', u: '/sidelobe/#run-g-cardioid', t: 'Silence behind', w: 'Two masts', x: 'array phase cardioid', q: 'Two masts, nothing to the back', s: ['circuits'] },
  { k: 'practise', u: '/leastcount/#run-c-newton-rings', t: 'Find the wrong reading', w: '23.10', x: 'physics practical table mistake', q: 'A finished table. One number is wrong', s: ['physics'] },
  { k: 'practise', u: '/leastcount/#run-d-vernier', t: 'Read the scale', w: '0.01 mm', x: 'vernier screw gauge spectrometer reading practice', q: 'Vernier, screw gauge, spectrometer', s: ['physics'] },
  { k: 'practise', u: '/breakit', t: 'BreakIt', w: '{bugs} bugs', q: 'Broken programs. You find out why.', s: ['programming', 'data', 'databases', 'software', 'networks', 'placement'] },
  { k: 'practise', u: '/lab-programs/c', t: 'C lab programs', w: 'C', q: 'Code, input and the real output', s: ['programming'] },
  { k: 'practise', u: '/lab-programs/cpp', t: 'C++ lab programs', w: 'C++', q: 'Classes, files, templates, with output', s: ['programming'] },
  { k: 'practise', u: '/lab-programs/java', t: 'Java lab programs', w: 'Java', q: 'Threads, files, collections, with output', s: ['programming'] },
  { k: 'practise', u: '/lab-programs/python', t: 'Python lab programs', w: 'Python', q: 'Run each one and change it', s: ['programming', 'data'] },
  { k: 'practise', u: '/drive-day', t: 'Drive Day', w: '60 seconds', x: 'campus placement preparation prepare aptitude mock drive technical interview core cs questions mcq pseudocode find the bug dsa dbms sql os networks oop software engineering', q: 'A campus test: aptitude, technical and coding', s: ['placement', 'programming'] },
  { k: 'practise', u: '/rowcall/#interview', t: 'SQL interview questions', w: 'JOIN', q: 'With the usual mistake, and what they ask next', s: ['databases', 'placement'] },
  { k: 'practise', u: '/chainstitch/#run-f-reenter', t: 'Save the bank', w: 'call{value: x}', x: 'solidity reentrancy smart contract attack', q: 'The thief is paid again and again. Move one line', s: ['theory', 'programming'] },
  { k: 'practise', u: '/parsetree/#run-b-shift', t: 'Break the optimizer', w: '−7 / 2', x: 'compiler optimization puzzle undefined behaviour', q: 'Find the input that proves it wrong', s: ['theory', 'programming'] },
  { k: 'practise', u: '/losscurve/#practice', t: 'Great score, wrong model', w: '83 %', x: 'machine learning interview data leakage overfitting', q: 'Python programs that look fine. Find the mistake', s: ['data', 'placement'] },
  { k: 'tools', u: '/errors', t: 'Error Doctor', w: '{errors} errors', q: 'Paste a message and see the cause', s: ['programming', 'databases', 'digital', 'processors', 'networks'] },
  { k: 'tools', u: '/playground', t: 'Code Playground', w: 'Run', x: 'compiler editor online ide', q: 'Python, C, C++, Java, JavaScript', s: ['programming', 'data'] },
];
// The tool pages come from toolPages.js. Here: a short name, the word on the tile, one line and the subjects.
export const TOOLS = {
  'code-explainer': ['Code explainer', 'for (;;)', 'Step by step, with a dry run', ['programming', 'databases']],
  'regex-generator': ['Regex generator', '^\\d{4}$', 'Describe it, then test it', ['programming']],
  'mcq-generator': ['MCQ generator', 'A B C D', 'A question paper from your notes', []],
  'research-summarizer': ['Research summarizer', 'Abstract', 'A paper in five points', ['data']],
  'document-summarizer': ['Document summarizer', 'PDF', 'PDF and Word files', []],
  'citation-generator': ['Citation generator', '[1] IEEE', 'APA, MLA, IEEE, Chicago', []],
  'resume-analyzer': ['Resume analyzer', 'ATS', 'What a recruiter sees, and what to repair', ['placement']],
  'resume-builder': ['Resume builder', 'CV', 'One column, no watermark', ['placement']],
  lablens: ['LabLens', 'Hb 13.5', 'A blood report in plain words', []],
};
