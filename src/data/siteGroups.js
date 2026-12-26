// src/data/siteGroups.js: the four groups of the site. The menu, the footer, the homepage and the static HTML
// (scripts/prerender.js) all read this file, so a new page is added here once.
// href = a plain folder in public/, to = a page of the app.
export const GROUPS = [
  { id: 'labs', name: 'Labs', say: 'Virtual labs that run in the browser', cols: [
    { name: 'Virtual labs', links: [
      { href: '/probetip/', label: 'Circuits and electronics', note: 'ProbeTip' },
      { href: '/regwire/', label: 'Verilog', note: 'RegWire' },
      { href: '/busstop/', label: '8085 and 8086', note: 'BusStop' },
      { href: '/patchcord/', label: 'Networks and security', note: 'PatchCord' },
      { href: '/rowcall/', label: 'SQL and DBMS', note: 'RowCall' },
      { href: '/pullthread/', label: 'Software engineering', note: 'PullThread' },
      { href: '/casetrail/', label: 'Process mining', note: 'CaseTrail' },
    ] },
    { name: 'Programs', links: [
      { to: '/playground', label: 'Code Playground' },
      { to: '/lab-programs/c', label: 'C programs' },
      { to: '/lab-programs/cpp', label: 'C++ programs' },
      { to: '/lab-programs/java', label: 'Java programs' },
      { to: '/lab-programs/python', label: 'Python programs' },
      { to: '/lab-programs', label: 'All labs and calculators' },
    ] },
  ] },
  { id: 'learn', name: 'Learn', say: 'Tutorials, articles and help with errors', cols: [
    { name: 'Read and practise', links: [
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
      { to: '/roadmaps/sde', label: 'Software engineer roadmap' },
    ] },
  ] },
  { id: 'teachers', name: 'For teachers', say: 'Labs matched to a syllabus', cols: [
    { name: 'Your subject', links: [
      { href: '/rgpv-labs/', label: 'RGPV, Bhopal' },
      { href: '/ioe-labs/', label: 'IOE, Nepal' },
      { to: '/tools/mcq-generator', label: 'MCQ generator' },
      { to: '/contact', label: 'Ask for a lab' },
    ] },
    { name: 'A lab for your class', links: [
      { href: '/probetip/for-teachers/', label: 'Circuits' },
      { href: '/regwire/for-teachers/', label: 'Verilog' },
      { href: '/busstop/for-teachers/', label: '8085 and 8086' },
      { href: '/patchcord/for-teachers/', label: 'Networks' },
      { href: '/rowcall/for-teachers/', label: 'SQL and DBMS' },
      { href: '/pullthread/for-teachers/', label: 'Software engineering' },
      { href: '/casetrail/for-teachers/', label: 'Process mining' },
    ] },
  ] },
];
export const SITE_LINKS = [{ to: '/about', label: 'About' }, { to: '/contact', label: 'Contact' }, { to: '/privacy', label: 'Privacy Policy' }];
export const allLinks = () => [...GROUPS.flatMap((g) => g.cols.flatMap((c) => c.links)), ...SITE_LINKS];

// The files on the shelf of the homepage: colour of the lab, colour of the text on it, and the word on the spine.
export const SHELF = [
  { id: 'probetip', word: 'Circuits', bg: '#ffc800', ink: '#1b1a12', h: 100 },
  { id: 'regwire', word: 'Verilog', bg: '#1b559e', ink: '#ffffff', h: 93 },
  { id: 'busstop', word: '8085 and 8086', bg: '#c4161c', ink: '#ffffff', h: 97 },
  { id: 'patchcord', word: 'Networks', bg: '#f26a1b', ink: '#1b1208', h: 90 },
  { id: 'rowcall', word: 'SQL and DBMS', bg: '#14503c', ink: '#ffffff', h: 100 },
  { id: 'pullthread', word: 'Software engineering', bg: '#00798c', ink: '#ffffff', h: 95 },
  { id: 'casetrail', word: 'Process mining', bg: '#a3005a', ink: '#ffffff', h: 91 },
];

// The timetable: subject code, short name, lab. The codes are also anchors on the syllabus pages. The build checks them.
export const TIMETABLE = [
  { id: 'rgpv', name: 'RGPV, Bhopal', page: '/rgpv-labs/', cells: [['BT104', 'Basic electrical', 'probetip'], ['CS304', 'Digital systems', 'regwire'], ['CS403', 'Software engineering', 'pullthread'], ['CS502', 'DBMS', 'rowcall'], ['EC303', 'Digital system design', 'regwire'], ['EC304', 'Electronic devices', 'probetip'], ['EC305', 'Network analysis', 'probetip'], ['EC302', 'Measurements', 'probetip'], ['EC402', 'Signals and systems', 'probetip'], ['EC403', 'Analog communication', 'probetip'], ['EC404', 'Control system', 'probetip'], ['EC405', 'Analog circuits', 'probetip']] },
  { id: 'ioe', name: 'IOE, Nepal', page: '/ioe-labs/', cells: [['ENCT 301', 'DBMS', 'rowcall'], ['ENCT 303', 'Computer organization', 'busstop'], ['ENCT 304', 'Computer networks', 'patchcord'], ['ENCT 352', 'Software engineering', 'pullthread'], ['ENEX 152', 'Digital logic', 'regwire'], ['ENEX 201', 'Microprocessors', 'busstop'], ['ENEX 352', 'Telecom and networks', 'patchcord'], ['ENEX 101', 'Basic electrical', 'probetip'], ['ENEX 151', 'Devices and circuits', 'probetip'], ['ENEE 154', 'Circuits and machines', 'probetip'], ['ENEX 202', 'Advanced electronics', 'probetip'], ['ENEE 204', 'Control system', 'probetip'], ['ENEX 252', 'Instrumentation', 'probetip'], ['ENEX 255', 'Signals and systems', 'probetip'], ['ENEX 301', 'Filter design', 'probetip'], ['ENEX 351', 'Communication', 'probetip']] },
];
export const anchor = (code) => code.toLowerCase().replace(' ', '');
