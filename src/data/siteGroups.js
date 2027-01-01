// src/data/siteGroups.js: the four groups of the site. The menu, the footer and the static HTML
// (scripts/prerender.js) all read this file, so a new page is added here once.
// href = a plain folder in public/, to = a page of the app.
export const GROUPS = [
  { id: 'labs', name: 'Labs', say: 'Virtual labs that run in the browser', cols: [
    { name: 'Virtual labs', links: [
      { href: '/sidelobe/', label: 'Antennas, microwaves', note: 'SideLobe' },
      { href: '/lastdrop/', label: 'Chemistry', note: 'LastDrop' },
      { href: '/leastcount/', label: 'Physics', note: 'LeastCount' },
      { href: '/chainstitch/', label: 'Blockchain, Solidity', note: 'ChainStitch' },
      { href: '/parsetree/', label: 'Compiler design, Lex, Yacc', note: 'ParseTree' },
      { href: '/losscurve/', label: 'ML, deep learning, NLP, Python', note: 'LossCurve' },
      { href: '/probetip/', label: 'Circuits and electronics', note: 'ProbeTip' },
      { href: '/regwire/', label: 'Verilog and VHDL', note: 'RegWire' },
      { href: '/busstop/', label: '8086, 8085 and 8051', note: 'BusStop' },
      { href: '/patchcord/', label: 'Networks and security', note: 'PatchCord' },
      { href: '/rowcall/', label: 'SQL and DBMS', note: 'RowCall' },
      { href: '/bigoak/', label: 'Data structures and algorithms', note: 'BigOak' },
      { href: '/lockstep/', label: 'Operating systems', note: 'LockStep' },
      { href: '/tapehead/', label: 'Theory of computation', note: 'TapeHead' },
      { href: '/pullthread/', label: 'Software engineering', note: 'PullThread' },
      { href: '/casetrail/', label: 'Process mining', note: 'CaseTrail' },
    ] },
    { name: 'Programs', links: [
      { to: '/playground', label: 'Code Playground' },
      { to: '/lab-programs/c', label: 'C programs' },
      { to: '/lab-programs/cpp', label: 'C++ programs' },
      { to: '/lab-programs/java', label: 'Java programs' },
      { to: '/lab-programs/python', label: 'Python programs' },
      { to: '/lab-programs', label: 'All lab programs' },
      { to: '/virtual-labs', label: 'All virtual labs' },
      { to: '/virtual-labs/how-they-are-checked', label: 'How the labs are checked' },
    ] },
  ] },
  { id: 'learn', name: 'Learn', say: 'Tutorials, articles and help with errors', cols: [
    { name: 'Read and practise', links: [
      { href: '/pycompass/', label: 'PyCompass, the Python game' },
      { to: '/tutorials', label: 'Tutorials' },
      { to: '/learn', label: 'Articles' },
      { to: '/roadmaps', label: 'Roadmaps' },
      { to: '/errors', label: 'Error Doctor' },
      { to: '/breakit', label: 'BreakIt' },
    ] },
    { name: 'Study helpers', links: [
      { to: '/tools/research-summarizer', label: 'Research summarizer' },
      { to: '/tools/document-summarizer', label: 'Document summarizer' },
      { to: '/tools/code-explainer', label: 'Code explainer' },
      { to: '/tools/citation-generator', label: 'Citation generator' },
      { to: '/tools/regex-generator', label: 'Regex generator' },
      { to: '/tools/lablens', label: 'LabLens' },
    ] },
  ] },
  { id: 'placement', name: 'Placement', say: 'Mock test, resume and interview', cols: [
    { name: 'Before the drive', links: [
      { to: '/drive-day', label: 'Drive Day mock test' },
      { to: '/tools/resume-analyzer', label: 'Resume analyzer' },
      { to: '/tools/resume-builder', label: 'Resume builder' },
      { href: '/rowcall/#interview', label: 'SQL interview questions' },
    ] },
  ] },
  { id: 'teachers', name: 'For teachers', say: 'Labs for your class, at any university', cols: [
    { name: 'A lab for your class', links: [
      { href: '/sidelobe/for-teachers/', label: 'Antennas, microwaves' },
      { href: '/lastdrop/for-teachers/', label: 'Chemistry' },
      { href: '/leastcount/for-teachers/', label: 'Physics' },
      { href: '/chainstitch/for-teachers/', label: 'Blockchain' },
      { href: '/parsetree/for-teachers/', label: 'Compiler design' },
      { href: '/losscurve/for-teachers/', label: 'Machine learning' },
      { href: '/probetip/for-teachers/', label: 'Circuits' },
      { href: '/regwire/for-teachers/', label: 'Verilog and VHDL' },
      { href: '/busstop/for-teachers/', label: '8086, 8085 and 8051' },
      { href: '/patchcord/for-teachers/', label: 'Networks' },
      { href: '/rowcall/for-teachers/', label: 'SQL and DBMS' },
      { href: '/bigoak/for-teachers/', label: 'Data structures' },
      { href: '/lockstep/for-teachers/', label: 'Operating systems' },
      { href: '/tapehead/for-teachers/', label: 'Theory of computation' },
      { href: '/pullthread/for-teachers/', label: 'Software engineering' },
      { href: '/casetrail/for-teachers/', label: 'Process mining' },
    ] },
    { name: 'For the course', links: [
      { to: '/tools/mcq-generator', label: 'MCQ generator' },
      { to: '/contact', label: 'Ask for a lab' },
      { to: '/academic-collaboration', label: 'Academic collaboration' },
      { to: '/dossier', label: 'ZeroAPI dossier', note: 'Platform overview' },
      { href: '/ioe-labs/', label: 'Syllabus: IOE, Nepal' },
      { href: '/rgpv-labs/', label: 'Syllabus: RGPV, Bhopal' },
      { href: '/cbse-physics-labs/', label: 'Syllabus: CBSE physics, 10 to 12' },
      { href: '/cbse-chemistry-labs/', label: 'Syllabus: CBSE chemistry, 10 to 12' },
    ] },
  ] },
];
export const SITE_LINKS = [{ to: '/about', label: 'About' }, { to: '/dossier', label: 'Dossier' }, { to: '/contact', label: 'Contact' }, { to: '/privacy', label: 'Privacy Policy' }];
export const allLinks = () => [...GROUPS.flatMap((g) => g.cols.flatMap((c) => c.links)), ...SITE_LINKS];
