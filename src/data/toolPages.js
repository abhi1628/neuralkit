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
// output / modes / example / tips describe what the tool really returns (checked against its prompt and code).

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
    output: ["Core idea: the main contribution in one or two sentences.", "Key findings: three to five points, with the numbers and results the text reports.", "Methodology: the approach, algorithms, datasets or experimental setup.", "Practical implications, limitations or gaps, and notable details such as names, dates and figures."],
    modes: "Besides the structured summary, you can ask for a simple explanation, a list of key terms with definitions, viva or discussion questions, or a literature-review paragraph you can adapt for your own report.",
    example: {"input": "The abstract of \"Attention Is All You Need\" (Vaswani et al., 2017).", "note": "The summary names the core idea (a sequence model built only on attention, with no recurrence), lists the reported translation results, describes multi-head self-attention and positional encoding under Methodology, and points out limitations you could discuss in a seminar."},
    tips: ["Paste the abstract plus the conclusion if the full paper is too long; those two sections carry most of the findings.", "Remove reference lists and page headers before pasting. They add length without adding meaning.", "Run \"Key terms\" on a paper from outside your field before reading it in full."],
    faq: [
      { q: 'Is it free?', a: 'Yes. There is no login and no payment. To keep it free for everyone, each device can run a limited number of requests every few minutes.' },
      { q: 'Can I upload a PDF instead of pasting?', a: 'Yes, use the Document Summarizer, which accepts PDF, Word (.docx) and text files.' },
      { q: 'Is my text stored?', a: 'ZeroAPI does not store your input or the result. The text is sent to the AI model provider (currently Groq) to generate the summary.' },
      { q: 'Can I trust the summary completely?', a: 'No AI summary is perfect. Numbers, names and claims should be checked against the original paper before you quote them.' },
      { q: "How long can the text be?", a: "Up to roughly 8,000 words gives the best results. For a whole thesis, summarize chapter by chapter." },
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
    output: ["The language or query type it detected.", "A one-line summary of what the code does.", "A step-by-step walkthrough of each block or SQL clause.", "Key concepts used (patterns, algorithms, library functions), and likely bugs or improvements."],
    modes: "Other modes: find bugs, time and space complexity with reasoning, a dry run that traces variable values line by line, and viva questions about the code.",
    example: {"input": "SELECT dept, AVG(salary) FROM employees GROUP BY dept HAVING AVG(salary) > 50000;", "note": "The walkthrough explains that GROUP BY makes one row per department, AVG works within each group, and HAVING filters groups after they are formed, which is why the condition cannot go in WHERE."},
    tips: ["Paste one function or one query at a time; long files produce shallow explanations.", "Use \"Dry run\" with small input values to see exactly how a loop or recursion changes the variables.", "Before a viva, run \"Viva questions\" on your own lab program and answer them out loud."],
    faq: [
      { q: 'Which languages does it support?', a: 'Python, C, C++, Java, JavaScript, SQL and pseudocode work well. Other common languages usually work too.' },
      { q: 'Can it run my code?', a: 'This tool explains code. To run it, use the free Code Playground on ZeroAPI, which supports Python, C, C++, Java, JavaScript and TypeScript.' },
      { q: 'Is my code stored?', a: 'ZeroAPI does not store your code or the explanation. The code is sent to the AI model provider (currently Groq) to produce the answer. Do not paste secrets such as passwords or API keys.' },
      { q: "Can it find bugs in my code?", a: "Yes, choose the \"Find bugs\" mode. It points out likely bugs and why they happen. Confirm each one by running the code in the Code Playground." },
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
    output: ["Five questions per run, getting harder from the first to the last.", "Four options (A to D) for each question.", "The correct answer and a one-line explanation of why it is right.", "A mix of question types: conceptual, application, analytical and comparison."],
    example: {"input": "A paragraph from your notes on normalization in DBMS (1NF, 2NF, 3NF).", "note": "You get five questions such as identifying which normal form a table violates, or which dependency 3NF removes, each with the answer and a short reason."},
    tips: ["A paragraph of your own notes gives better questions than a one-word topic.", "Run it again on the same text for a fresh set of questions.", "For a class test, mix questions from several runs and check every answer against the textbook."],
    faq: [
      { q: 'Who built this?', a: 'ZeroAPI is built by Prof. Abhishek Singh, a computer science faculty member in Jabalpur, India, who uses it with his own students.' },
      { q: 'Are the answers always correct?', a: 'Usually, but not always. AI-generated questions can contain mistakes, so check them against your textbook, especially before using them in an assessment.' },
      { q: 'Is it free?', a: 'Yes, with no login. Each device can run a limited number of requests every few minutes so the service stays free for everyone.' },
      { q: "How many questions does it make?", a: "Five per run. Run it again on the same or a different passage to build a larger set." },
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
    output: ["The same structured summary as the Research Summarizer: core idea, key findings, methodology, implications, limitations and notable details.", "A copy button and a download of the result."],
    example: {"input": "A 20-page project report saved as PDF.", "note": "The text is extracted in your browser and summarized into the sections above, so you can check the findings and method before reading the whole report."},
    tips: ["If your PDF is a scan (pages saved as images), there is no text inside it to read. Use a PDF with selectable text.", "For very long documents, split the file and summarize each part.", "Check the figures in the summary against the original document before you quote them."],
    faq: [
      { q: 'Which file types work?', a: 'PDF, Word (.docx) and plain text (.txt). Scanned PDFs that are only images do not contain text, so they cannot be summarized.' },
      { q: 'Is my file stored?', a: 'No. ZeroAPI does not store your file or the summary. The extracted text is sent to the AI model provider (currently Groq) to produce the result.' },
      { q: "Is the file uploaded to ZeroAPI?", a: "The file is read in your browser to extract its text. Only that text is sent to the AI model provider (currently Groq) to write the summary." },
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
    description: 'Upload your resume (PDF or Word) and get honest feedback, an ATS score estimate and improvement suggestions you can check against your own resume. Free.',
    intro: 'Upload your resume and get specific feedback: strengths, weaknesses, an ATS score estimate and concrete improvements. Where a number is missing, it leaves a placeholder for you to fill in with your real figure.',
    steps: [
      'Upload your resume as PDF, Word (.docx) or text.',
      'Run the analysis.',
      'Fix the weaknesses it lists, then fill in the [placeholders] with your real numbers.',
      'Build a fresh version with the Resume Builder if the layout itself is the problem.',
    ],
    good: ['Campus placements and internship applications', 'Checking a resume before applying through an ATS', 'Getting a second opinion on bullet points'],
    output: ["Strengths and weaknesses of your resume.", "An ATS score estimate with the reasons behind it.", "Specific improvements, including rewritten bullet points that keep your real facts.", "Placeholders such as [X users] wherever a number would help but is missing."],
    example: {"input": "A fresher resume with a \"Projects\" section that lists technologies but no results.", "note": "The feedback points out that the projects say what was used but not what was achieved, and suggests bullets like \"Built a library system in Java used by [X] students\", leaving the number for you to fill in."},
    tips: ["Upload the same file you send to recruiters, so the check matches what their software reads.", "Fill every [placeholder] with a real number or remove it. Never submit a resume with placeholders.", "Single-column layouts are read more reliably by ATS software than two-column templates."],
    faq: [
      { q: 'Is the ATS score official?', a: 'No. There is no single official ATS score; each company uses different software. The score is an estimate of how parseable and relevant your resume is.' },
      { q: 'Will it make up achievements?', a: 'It is told not to, and numbers that are not in your resume are replaced with placeholders like [add number]. AI can still choose words that overstate your work, so read every suggestion before you use it.' },
      { q: 'Is my resume stored?', a: 'No. ZeroAPI does not store your resume or the analysis. The text is sent to the AI model provider (currently Groq) to produce the feedback.' },
      { q: "Can I check my resume against a job description?", a: "Yes. Choose “Add a job description” before you run the analysis to get a match score and the keywords you are missing." },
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
    output: ["A single-column resume that applicant tracking systems can read.", "An inline editor to change any line before downloading.", "Downloads as PDF or Word, with no watermark.", "An optional cover letter and a check that the AI did not add facts you did not give."],
    example: {"input": "Your education, two projects, skills and an internship, entered step by step (or imported from an existing PDF, Word file or LinkedIn text).", "note": "The builder tightens the wording of each bullet, keeps your facts as they are, shows what changed, and produces a resume you can download in either format."},
    tips: ["Use the Import option if you already have a resume; every step is filled for you to review.", "Keep it to one page if you are a student or fresher.", "Read the \"what changed\" list before downloading, so nothing goes out that you did not write."],
    faq: [
      { q: 'Is there a watermark or paywall at download?', a: 'No. Building and downloading are free.' },
      { q: 'Is my data saved on your server?', a: 'No. ZeroAPI does not store your resume on its server. Only the text you ask the AI to improve is sent to the AI model provider (currently Groq).' },
      { q: "Can I import my existing resume?", a: "Yes. Upload a PDF or Word file, or paste your resume or LinkedIn text, and the builder fills every step for you to review and edit." },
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
    output: ["Each test value read from the report, with its unit and reference range.", "A plain-English note on what the test measures.", "A marker showing whether the value is within range, a little outside it or far outside it.", "Questions you may want to ask your doctor, and a clear warning if any value usually needs prompt medical attention."],
    example: {"input": "A complete blood count report with haemoglobin, white cell count and platelets, including the lab's reference ranges.", "note": "LabLens lists each value, flags any that are outside the printed range and by how much, and explains in general terms what each test is about. It does not diagnose anything."},
    tips: ["Include the reference ranges if your report shows them. Ranges differ between labs.", "Remove your name, patient ID and phone number before pasting.", "Bring the questions it suggests to your doctor rather than acting on the result yourself."],
    faq: [
      { q: 'Is this medical advice?', a: 'No. LabLens explains what values mean in general terms. Only a qualified doctor who knows your history can interpret your results. Always consult your doctor before making any health decision.' },
      { q: 'Is my report stored?', a: 'No. ZeroAPI does not store your report or the result. The text is sent to the AI model provider (currently Groq) to produce the explanation. Remove your name and ID numbers before pasting if you prefer.' },
      { q: "How does it decide whether a value is \"slightly\" or \"far\" out of range?", a: "It measures how far the value sits from the reference range, using a graded (fuzzy) scale instead of a hard yes/no cut-off. This is a reading aid, not a clinical judgement." },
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
    output: ["A regular expression for the pattern you described.", "An explanation of each part of the pattern.", "A live tester that highlights matches in your own text.", "Ready-made patterns for common needs such as email, Indian phone numbers, URLs, IP addresses, ISO dates and strong passwords."],
    example: {"input": "\"Indian mobile numbers, with an optional +91 or 0 in front, starting with 6, 7, 8 or 9.\"", "note": "You get a pattern similar to ^(\\+91[\\s-]?)?[0]?[6789]\\d{9}$, with each part explained, and you can paste a list of numbers into the tester to see which ones match."},
    tips: ["Give one example that should match and one that should not; the result is more precise.", "Test with real data, including edge cases such as spaces, empty lines and very long input.", "Anchors (^ and $) decide whether the whole input must match or just a part of it. Check them for form validation."],
    faq: [
      { q: 'Which regex flavour does it produce?', a: 'JavaScript-style regular expressions, which also work in most other languages with little or no change. Always test with your own data.' },
      { q: 'Is the tester safe with huge inputs?', a: 'The tester guards against patterns that would freeze the page (catastrophic backtracking) and stops long-running matches.' },
      { q: "Can I use the regex in Python or Java?", a: "Usually yes. Most patterns work unchanged; some features (such as lookbehind or named groups) are written slightly differently in each language, so test in your target language too." },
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
    output: ["The citation in APA, MLA, IEEE and Chicago styles.", "The fields it found (authors, year, title, journal or site) so you can check them.", "Exports for reference managers: BibTeX, and RIS (which EndNote, Zotero and Mendeley import)."],
    example: {"input": "The DOI 10.48550/arXiv.1706.03762.", "note": "The tool reads the official metadata for that DOI and formats the reference for the paper in each style, with author names, year and venue filled from the record rather than guessed."},
    tips: ["A DOI or arXiv ID gives the most reliable result; prefer it over a web address when the paper has one.", "Check author names and capitalisation against your department's style guide.", "Export to BibTeX if you write your report in LaTeX."],
    faq: [
      { q: 'Where does the citation data come from?', a: 'For DOIs and arXiv IDs it reads the official metadata. For web pages it reads the citation tags the page publishes. When data is missing, the tool tells you instead of inventing it.' },
      { q: 'Is it free?', a: 'Yes, with no login.' },
      { q: "Which export formats are there?", a: "BibTeX (for LaTeX) and RIS, which EndNote, Zotero, Mendeley and most reference managers can import." },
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
    output: ["Each table as a box with its columns.", "Primary keys and foreign keys marked PK and FK.", "Relationship lines with crow's-foot ends showing one, zero-or-one and many.", "Junction tables (many-to-many links) shown in a different colour."],
    example: {"input": "CREATE TABLE statements for students, courses and an enrollments table with foreign keys to both.", "note": "The diagram shows students and courses each linked to enrollments with a one-to-many line, and marks enrollments as the junction table that creates the many-to-many relationship."},
    tips: ["Include the FOREIGN KEY or REFERENCES clauses; relationships are drawn from them.", "Click a table to see its column count and primary key.", "Use it to check a normalization exercise: a table with too many unrelated columns stands out quickly.", "To run queries on the same tables, press Open them in RowCall. The SQL lab opens with your schema."],
    faq: [
      { q: 'Is my schema sent anywhere?', a: 'The diagram is drawn in your browser from the SQL you provide.' },
      { q: 'Which SQL dialects work?', a: 'Standard CREATE TABLE syntax as used by PostgreSQL, MySQL and SQLite works best.' },
      { q: "Does it need an internet connection or an AI model?", a: "No AI is used. The SQL is parsed and the diagram is drawn by code running in your browser." },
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
    output: ["Nine views: bar, line, area, pie, donut, scatter, horizontal bar, stacked bar and a table.", "Column pickers for the axes and the values.", "A chart you can download for a report or presentation."],
    example: {"input": "A CSV with columns Month, Attendance and Assignments submitted.", "note": "Pick Month for the x-axis and both numeric columns as values to get a grouped bar or line chart comparing the two across the semester."},
    tips: ["Keep the first row as column names and one record per row.", "Use line or area charts for values over time, bar charts for comparing categories, and pie or donut charts only for parts of a whole.", "Remove totals rows before plotting, or they will dwarf the other bars."],
    faq: [
      { q: 'Which files work?', a: 'CSV and TSV files work best. Keep the first row as column names.' },
      { q: "Is my data uploaded anywhere?", a: "The chart is drawn in your browser from the file you choose." },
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
    output: ["Seven questions for the role and experience level you choose, mixing technical, problem-solving and situational questions.", "Two minutes per question, with a countdown timer.", "A mark out of 10 for each answer. The report lists the points a good answer needs, and quotes your own words for each point you covered.", "A final report card with your average score."],
    example: {"input": "Role: Data Analyst. Level: Junior (0 to 2 years).", "note": "You might be asked to explain the difference between INNER and LEFT JOIN, how you would handle missing values, or how you would present a finding to a non-technical manager. Each answer is scored, and the report shows which ones to practise."},
    tips: ["Answer in full sentences, as you would speak in the interview.", "Practise the lowest-scoring answers again a day later.", "Roles available include frontend, backend, full stack, data scientist, ML engineer, DevOps, product manager, Android, React Native and data analyst."],
    faq: [
      { q: 'Is the score what a real interviewer would give?', a: 'No. The AI compares your answer with a list of expected points, and a point counts only if your own words show it. That is for spotting weak answers, but it is not a prediction of a real interview result.' },
      { q: "Can I skip a question?", a: "Yes. A skipped question scores 0 and appears in the report so you know to prepare it." },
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
