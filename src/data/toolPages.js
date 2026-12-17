// src/data/toolPages.js — one entry per tool page at /tools/<slug>.
//
// Used by:
//  • src/pages/ToolDetailView.jsx  → renders the tool + the "how it works" text below it
//  • scripts/prerender.js          → writes /tools/<slug>/index.html (readable without JavaScript) + sitemap
//  • src/App.jsx                   → "Open full page" links on the homepage tool cards
//
// `kind` decides which component the page shows. `toolId` / `uploadKey` point at the existing tool specs.
// `aliases` are old addresses; vercel.json 308-redirects them and ToolDetailView also accepts them.
// Keep every claim here true: no "unlimited", no invented numbers.

export const TOOL_PAGES = [
  {
    slug: 'research-summarizer',
    aliases: ['summarizer'],
    cardId: 'summarizer',
    kind: 'text',
    toolId: 'summarizer',
    name: 'Research Paper Summarizer',
    seoTitle: 'Free AI Research Paper Summarizer (No Signup)',
    description: 'Paste a research paper, article or abstract and get a structured summary: key points, method, results and limitations. Free, no login.',
    intro: 'Paste the text of a paper, article or abstract. The summarizer returns a structured breakdown instead of a wall of text, so you can decide in a minute whether the paper is worth a full read.',
    steps: [
      'Copy the abstract or the full text of the paper (or the sections you care about).',
      'Paste it into the box and run the tool.',
      'Read the structured summary: purpose, key points, methodology, conclusions and limitations.',
      'Open the original paper for anything you plan to cite. A summary is a reading aid, not a source.',
    ],
    good: ['Literature reviews: triage many papers quickly', 'Understanding the method section of a paper outside your field', 'Revising before a seminar or viva'],
    faq: [
      { q: 'Is it free?', a: 'Yes. There is no login and no payment. To keep it free for everyone, each device can run a limited number of requests every few minutes.' },
      { q: 'Can I upload a PDF instead of pasting?', a: 'Yes, use the Document Summarizer, which accepts PDF, Word (.docx) and text files.' },
      { q: 'Is my text stored?', a: 'ZeroAPI does not store your input or the result. The text is sent to the AI model provider (currently Groq) to generate the summary.' },
      { q: 'Can I trust the summary completely?', a: 'No AI summary is perfect. Numbers, names and claims should be checked against the original paper before you quote them.' },
    ],
  },
  {
    slug: 'code-explainer',
    aliases: ['codeExplainer'],
    cardId: 'codeExplainer',
    kind: 'text',
    toolId: 'codeExplainer',
    name: 'Code & SQL Explainer',
    seoTitle: 'Free AI Code Explainer for Python, C, C++, Java & SQL',
    description: 'Paste Python, C, C++, Java, SQL or pseudocode and get a line-by-line explanation in plain English, with complexity and common mistakes. Free.',
    intro: 'Paste code you are trying to understand: a lab program, an interview solution, a SQL query from work. The explainer walks through what it does, step by step, in plain English.',
    steps: [
      'Paste the code or query (one program or function at a time works best).',
      'Run the tool.',
      'Read the explanation, then try changing the code in the Code Playground to check your understanding.',
    ],
    good: ['Understanding lab programs before a viva', 'Reading an unfamiliar codebase', 'Learning what a complex SQL query actually does'],
    faq: [
      { q: 'Which languages does it support?', a: 'Python, C, C++, Java, JavaScript, SQL and pseudocode work well. Other common languages usually work too.' },
      { q: 'Can it run my code?', a: 'This tool explains code. To run it, use the free Code Playground on ZeroAPI, which supports Python, C, C++, Java, JavaScript and TypeScript.' },
      { q: 'Is my code stored?', a: 'ZeroAPI does not store your code or the explanation. The code is sent to the AI model provider (currently Groq) to produce the answer. Do not paste secrets such as passwords or API keys.' },
    ],
  },
  {
    slug: 'mcq-generator',
    aliases: ['mcqGenerator'],
    cardId: 'mcqGenerator',
    kind: 'mcq',
    toolId: 'mcqGenerator',
    name: 'MCQ Generator',
    seoTitle: 'Free AI MCQ Generator: Make Quiz Questions from Any Text',
    description: 'Paste a topic, paragraph or chapter and get multiple-choice questions with answers and explanations. Built for teachers and students. Free.',
    intro: 'Paste a topic or a passage from your notes. The generator writes multiple-choice questions with four options, the correct answer and a short explanation, ready for revision or a class quiz.',
    steps: [
      'Paste a topic name or, better, a paragraph or section of notes.',
      'Run the tool to generate questions.',
      'Attempt them yourself first, then check the answers and explanations.',
      'Teachers: review every question before using it in a test.',
    ],
    good: ['Self-testing before exams', 'Quick classroom quizzes', 'Turning lecture notes into revision questions'],
    faq: [
      { q: 'Who built this?', a: 'ZeroAPI is built by Prof. Abhishek Singh, a computer science faculty member in Jabalpur, India, who uses it with his own students.' },
      { q: 'Are the answers always correct?', a: 'Usually, but not always. AI-generated questions can contain mistakes, so check them against your textbook, especially before using them in an assessment.' },
      { q: 'Is it free?', a: 'Yes, with no login. Each device can run a limited number of requests every few minutes so the service stays free for everyone.' },
    ],
  },
  {
    slug: 'document-summarizer',
    aliases: ['summarizer-upload'],
    cardId: 'summarizer-upload',
    kind: 'upload',
    uploadKey: 'summarizer',
    name: 'Document Summarizer (PDF & Word)',
    seoTitle: 'Free AI PDF & Word Document Summarizer (No Signup)',
    description: 'Upload a PDF, Word (.docx) or text file and get a structured AI summary with key points, method and conclusions. Free, no login.',
    intro: 'Upload a PDF, Word or text file instead of copying text by hand. The document is read in your browser and the text is summarized into a structured overview.',
    steps: [
      'Choose a .pdf, .docx or .txt file.',
      'Wait for the text to be extracted, then run the summary.',
      'Download or copy the result.',
    ],
    good: ['Long reports and theses', 'Course PDFs and lecture notes', 'Policy documents and whitepapers'],
    faq: [
      { q: 'Which file types work?', a: 'PDF, Word (.docx) and plain text (.txt). Scanned PDFs that are only images do not contain text, so they cannot be summarized.' },
      { q: 'Is my file stored?', a: 'No. ZeroAPI does not store your file or the summary. The extracted text is sent to the AI model provider (currently Groq) to produce the result.' },
    ],
  },
  {
    slug: 'resume-analyzer',
    aliases: ['resume-upload'],
    cardId: 'resume-upload',
    kind: 'upload',
    uploadKey: 'resume',
    name: 'Resume Analyzer & ATS Checker',
    seoTitle: 'Free Resume Analyzer & ATS Score Checker (No Signup)',
    description: 'Upload your resume (PDF or Word) and get honest feedback, an ATS score estimate and improvement suggestions that never invent achievements. Free.',
    intro: 'Upload your resume and get specific feedback: strengths, weaknesses, an ATS score estimate and concrete improvements. The analyzer is instructed never to invent numbers or achievements; where a metric is missing it leaves a placeholder for you to fill in.',
    steps: [
      'Upload your resume as PDF, Word (.docx) or text.',
      'Run the analysis.',
      'Fix the weaknesses it lists, then fill in the [placeholders] with your real numbers.',
      'Build a fresh version with the Resume Builder if the layout itself is the problem.',
    ],
    good: ['Campus placements and internship applications', 'Checking a resume before applying through an ATS', 'Getting a second opinion on bullet points'],
    faq: [
      { q: 'Is the ATS score official?', a: 'No. There is no single official ATS score; each company uses different software. The score is an estimate of how parseable and relevant your resume is.' },
      { q: 'Will it make up achievements?', a: 'It is explicitly instructed not to. Example bullets only use figures from your resume, and missing numbers appear as placeholders like [X users].' },
      { q: 'Is my resume stored?', a: 'No. ZeroAPI does not store your resume or the analysis. The text is sent to the AI model provider (currently Groq) to produce the feedback.' },
    ],
  },
  {
    slug: 'resume-builder',
    aliases: [],
    cardId: 'resume-builder',
    kind: 'builder',
    name: 'ATS-Friendly Resume Builder',
    seoTitle: 'Free ATS-Friendly Resume Builder for Students (No Signup)',
    description: 'Build a clean, ATS-friendly resume step by step and download it. Made for students and freshers. Free, no login, no watermark.',
    intro: 'Fill in your details section by section and get a clean, single-column resume that applicant tracking systems can read. Built for students and freshers applying for placements and internships.',
    steps: [
      'Fill in your details section by section: education, projects, skills, experience.',
      'Use the AI suggestions to tighten your bullet points.',
      'Preview the resume and download it.',
      'Run the result through the Resume Analyzer for a final check.',
    ],
    good: ['First resume for placements', 'Switching from a two-column template that ATS software cannot read', 'Tailoring a resume for a specific role'],
    faq: [
      { q: 'Is there a watermark or paywall at download?', a: 'No. Building and downloading are free.' },
      { q: 'Is my data saved on your server?', a: 'No. ZeroAPI does not store your resume on its server. Only the text you ask the AI to improve is sent to the AI model provider (currently Groq).' },
    ],
  },
  {
    slug: 'lablens',
    aliases: [],
    cardId: 'lablens',
    kind: 'lablens',
    name: 'LabLens: Lab Report Explainer',
    seoTitle: 'LabLens: Understand Your Blood Test Report in Plain English',
    description: 'Paste a lab or blood test report and get each value explained in plain English, with what is high, low or normal. Educational only, not a diagnosis.',
    intro: 'Paste the text of a lab report. LabLens reads each value, compares it with the reference range on the report and explains in plain English what the test measures. It is an educational aid to help you prepare questions for your doctor, not a diagnosis.',
    steps: [
      'Copy the text of your lab report, including the reference ranges.',
      'Paste it into LabLens and run it.',
      'Read the plain-English explanation of each value.',
      'Take your questions to your doctor. Do not change any treatment based on this tool.',
    ],
    good: ['Understanding test names and units', 'Preparing questions before a doctor visit', 'Helping family members read their reports'],
    faq: [
      { q: 'Is this medical advice?', a: 'No. LabLens explains what values mean in general terms. Only a qualified doctor who knows your history can interpret your results. Always consult your doctor before making any health decision.' },
      { q: 'Is my report stored?', a: 'No. ZeroAPI does not store your report or the result. The text is sent to the AI model provider (currently Groq) to produce the explanation. Remove your name and ID numbers before pasting if you prefer.' },
    ],
  },
  {
    slug: 'regex-generator',
    aliases: ['regex-tool'],
    cardId: 'regex-tool',
    kind: 'regex',
    name: 'AI Regex Generator & Tester',
    seoTitle: 'Free AI Regex Generator: Plain English to Regex, With a Live Tester',
    description: 'Describe a pattern in plain English and get a regular expression, an explanation and a live tester that highlights matches. Free, no signup.',
    intro: 'Describe what you want to match, for example "Indian mobile numbers starting with 6-9" or "dates like 2026-12-17". You get a regular expression, an explanation of each part and a live tester to try it on your own text.',
    steps: [
      'Describe the pattern in plain English, with an example if you can.',
      'Generate the regex.',
      'Paste test text into the tester and check which parts match.',
      'Adjust and retest until both the matches and the non-matches are right.',
    ],
    good: ['Form validation (emails, phone numbers, PIN codes)', 'Log parsing and data cleaning', 'Learning how regex syntax works'],
    faq: [
      { q: 'Which regex flavour does it produce?', a: 'JavaScript-style regular expressions, which also work in most other languages with little or no change. Always test with your own data.' },
      { q: 'Is the tester safe with huge inputs?', a: 'The tester guards against patterns that would freeze the page (catastrophic backtracking) and stops long-running matches.' },
    ],
  },
  {
    slug: 'citation-generator',
    aliases: ['citation-formatter'],
    cardId: 'citation-formatter',
    kind: 'citation',
    name: 'Citation Generator (APA, MLA, IEEE, Chicago)',
    seoTitle: 'Free Citation Generator: APA, MLA, IEEE & Chicago from DOI or URL',
    description: 'Paste a DOI, arXiv ID, URL or reference text and get correctly formatted APA, MLA, IEEE and Chicago citations. Exports included. Free, no login.',
    intro: 'Paste a DOI, an arXiv link, a web address or a messy reference. The generator looks up real metadata where it can (instead of guessing) and formats the citation in APA, MLA, IEEE and Chicago.',
    steps: [
      'Paste a DOI, arXiv ID or link, or the reference text you already have.',
      'Pick a citation style.',
      'Check the fields it found (authors, year, title, journal) and correct anything missing.',
      'Copy the citation or export it for your reference manager.',
    ],
    good: ['Theses, project reports and research papers', 'IEEE-style references for engineering reports', 'Fixing inconsistent reference lists'],
    faq: [
      { q: 'Where does the citation data come from?', a: 'For DOIs and arXiv IDs it reads the official metadata. For web pages it reads the citation tags the page publishes. When data is missing, the tool tells you instead of inventing it.' },
      { q: 'Is it free?', a: 'Yes, with no login.' },
    ],
  },
  {
    slug: 'sql-schema-visualizer',
    aliases: ['schema'],
    cardId: null,
    kind: 'schema',
    name: 'SQL Schema Visualizer (ER Diagram)',
    seoTitle: 'Free SQL to ER Diagram Generator: Visualize Your Schema',
    description: 'Paste SQL CREATE TABLE statements or upload a .sql file and get an ER diagram with tables, keys and relationships. Free, runs in your browser.',
    intro: 'Paste your CREATE TABLE statements or upload a .sql file. The visualizer draws the tables, primary keys, foreign keys and relationships as an ER diagram, so you can see the shape of a database at a glance.',
    steps: [
      'Paste SQL DDL (CREATE TABLE statements) or upload a .sql file.',
      'View the generated ER diagram.',
      'Use it to review relationships before an exam, a project review or a migration.',
    ],
    good: ['DBMS coursework and normalization exercises', 'Understanding an unfamiliar database', 'Project documentation'],
    faq: [
      { q: 'Is my schema sent anywhere?', a: 'The diagram is drawn in your browser from the SQL you provide.' },
      { q: 'Which SQL dialects work?', a: 'Standard CREATE TABLE syntax as used by PostgreSQL, MySQL and SQLite works best.' },
    ],
  },
  {
    slug: 'csv-visualizer',
    aliases: ['csv'],
    cardId: null,
    kind: 'csv',
    name: 'CSV Chart Maker',
    seoTitle: 'Free CSV to Chart Maker: Bar, Line, Pie, Scatter & More',
    description: 'Upload or paste a CSV and turn it into bar, line, area, pie, donut, scatter or stacked charts in seconds. Free, no signup.',
    intro: 'Upload or paste a CSV file and pick the columns to plot. The chart maker supports bar, line, area, pie, donut, scatter, horizontal bar and stacked charts, plus a table view.',
    steps: [
      'Upload a CSV (or paste the data).',
      'Choose the columns for each axis and a chart type.',
      'Download or screenshot the chart for your report.',
    ],
    good: ['Lab and project reports', 'Quick looks at survey or attendance data', 'Practising data visualization'],
    faq: [
      { q: 'Which files work?', a: 'CSV and TSV files work best. Keep the first row as column names.' },
    ],
  },
  {
    slug: 'mock-interview',
    aliases: ['interview'],
    cardId: null,
    kind: 'interview',
    name: 'AI Mock Interview',
    seoTitle: 'Free AI Mock Interview Practice with a Scored Report',
    description: 'Pick a role, answer AI interview questions and get a scored report with feedback on each answer. Free practice for placements and job interviews.',
    intro: 'Pick a role and answer interview questions one at a time. At the end you get a report card with a score and feedback on each answer, so you know what to practise before the real interview.',
    steps: [
      'Choose the role you are preparing for.',
      'Answer each question as you would in a real interview.',
      'Read the report card and practise the weakest answers again.',
    ],
    good: ['Campus placement preparation', 'Practising technical explanations out loud', 'Building confidence before HR rounds'],
    faq: [
      { q: 'Is the score what a real interviewer would give?', a: 'No. It is practice feedback from an AI model, useful for spotting weak answers, not a prediction of a real interview result.' },
    ],
  },
];

const BY_SLUG = new Map();
for (const t of TOOL_PAGES) {
  BY_SLUG.set(t.slug, t);
  for (const a of t.aliases) BY_SLUG.set(a, t);
}

/** Find a tool page by its slug or any old alias. */
export function getToolPage(slug) {
  return BY_SLUG.get(slug) || null;
}

/** Homepage card id → tool page slug (for "Open full page" links). */
export function slugForCard(cardId) {
  const t = TOOL_PAGES.find((p) => p.cardId === cardId);
  return t ? t.slug : null;
}
