<div align="center">

<img src="public/logo-mark.svg" alt="ZeroAPI logo" width="72" height="72" />

# ZeroAPI

**Free virtual labs, tutorials and placement tests for engineering students and their teachers.**
No signup. No API key. No paywall.

[zeroapi.in](https://zeroapi.in) · [Tools](https://zeroapi.in/#tools) · [Virtual labs](https://zeroapi.in/virtual-labs) · [Articles](https://zeroapi.in/learn) · [Tutorials](https://zeroapi.in/tutorials) · [BreakIt](https://zeroapi.in/breakit) · [Roadmaps](https://zeroapi.in/roadmaps) · [Drive Day](https://zeroapi.in/drive-day) · [Error Doctor](https://zeroapi.in/errors) · [About](https://zeroapi.in/about)

</div>

---

## What ZeroAPI is

ZeroAPI is a free learning platform built and run by **Prof. Abhishek Singh**, Assistant Professor of
Computer Science in Jabalpur, India. It brings together the things a computer science student or a
junior developer needs in one place:

- **Sixteen virtual labs** for Verilog and VHDL, 8086, 8085 and 8051 assembly, computer networks, cyber security, electronics, antennas, physics, chemistry, machine learning, compiler design, blockchain, process mining, SQL databases, data structures and algorithms, operating systems, theory of computation and software engineering, which run entirely in the browser.
- **PyCompass**: a story game that teaches Python from Class 7 to college, with 60 places and 360 programs to repair.
- **Lab programs** with code and real output for C, C++, Java and Python.
- **Long-form articles** on interview preparation, AI engineering, systems and career topics.
- **Structured tutorials**: multi-part courses with full text, code and exercises.
- **BreakIt**: short "find the bug" challenges based on realistic production code.
- **Career roadmaps**: step-by-step learning paths with topics and resources.
- **Error Doctor**: paste an error message and see its meaning, its usual causes and a repaired example. It works with rules, not with AI.
- **Drive Day**: a mock campus drive with aptitude, technical and coding rounds. It shows why each mark was lost.
- **AI helpers** for summaries, citations, code, question papers and resumes, with no account.
- **A Code Playground** that runs Python, C, C++, Java, JavaScript and TypeScript in the browser.

The name says the idea: *zero* setup. Students should not need an API key, a credit card or a login
to learn. Every tool is free to use within fair-use limits.

---

## What the website offers

### 1. AI tools (9)

Each tool has its own page at `zeroapi.in/tools/<name>` with how-to steps and FAQs.

| Tool | What it does | Page |
|---|---|---|
| Research Paper Summarizer | Structured summary of a paper or article. Modes: summary, explain simply, key terms, viva/discussion questions, literature-review paragraph | [/tools/research-summarizer](https://zeroapi.in/tools/research-summarizer) |
| Code & SQL Explainer | Explains code in plain English. Modes: explain, find bugs (with fixed code), time & space complexity, dry run (trace table), viva questions. Opens the code in the Playground | [/tools/code-explainer](https://zeroapi.in/tools/code-explainer) |
| MCQ Generator | Multiple-choice questions with answers and explanations from any topic or notes; answers are re-checked; exports a printable question paper, answer key, Moodle (GIFT), CSV and JSON | [/tools/mcq-generator](https://zeroapi.in/tools/mcq-generator) |
| Document Summarizer | Upload PDF, Word (.docx) or text and get a structured summary | [/tools/document-summarizer](https://zeroapi.in/tools/document-summarizer) |
| Resume Analyzer & ATS Checker | Feedback, an ATS score estimate and improvements; never invents achievements (missing numbers become placeholders) | [/tools/resume-analyzer](https://zeroapi.in/tools/resume-analyzer) |
| ATS-Friendly Resume Builder | Build a single-column resume step by step and download it, with no watermark | [/tools/resume-builder](https://zeroapi.in/tools/resume-builder) |
| LabLens | Explains a lab or blood-test report in plain English. Educational only, not a diagnosis | [/tools/lablens](https://zeroapi.in/tools/lablens) |
| AI Regex Generator & Tester | Plain English → regular expression, with an explanation and a live tester protected against catastrophic backtracking | [/tools/regex-generator](https://zeroapi.in/tools/regex-generator) |
| Citation Generator | APA, MLA, IEEE and Chicago from a DOI, arXiv ID, URL or messy reference, using real metadata | [/tools/citation-generator](https://zeroapi.in/tools/citation-generator) |

Plus the **[Code Playground](https://zeroapi.in/playground)**: run Python, C, C++, Java, JavaScript and
TypeScript with custom input, compare against expected output, and share code by link. After a failed run it shows the cause and a repaired
example from Error Doctor. The Playground uses no AI.
Python also has a step-by-step visualizer and a **Viva** tab, which asks questions about the code you have just written.

### 2. Virtual labs (16)

Each lab explains *why* something happened, can hide a fault for you to find, and opens without internet after the first visit. The foot of every lab shows whether this browser has kept it (**Saved for offline**). The labs work in Chrome, Edge and Firefox. Four labs have big parts that are loaded only when they are used: PostgreSQL in RowCall, the Solidity compiler in ChainStitch, the BPMN editor and the real log in CaseTrail, and Python in LossCurve. The button **Save for offline** at the foot of these labs, and on their About page, saves them in advance.

| Lab | What it does | Inside |
|---|---|---|
| [RegWire](https://zeroapi.in/regwire/) | Editor and simulator for Verilog, SystemVerilog and VHDL, also mixed. Click any signal to see why it has its value. Generates testbenches, watches assertions | 141 programs in three languages, down to single transistors, 8 bug hunts, 20 chapters |
| [BusStop](https://zeroapi.in/busstop/) | 8086, 8085 and 8051 assembly and computer organization. Watch every value travel on the bus, or run an 8051 live with an LCD, keypad, ADC and motors | 127 experiments (31 for the 8085, 43 for the 8051), 27 calculators with steps such as Tomasulo and MESI, 29 chapters |
| [PatchCord](https://zeroapi.in/patchcord/) | Computer networks and network security with Cisco IOS-style commands. Follow each packet and see why a ping failed | 86 experiments (22 on security, all inside the simulation), 35 calculators with steps, 28 chapters. Any lab can be saved as an NS-2 script |
| [ProbeTip](https://zeroapi.in/probetip/) | Circuit simulator with multimeter, oscilloscope (trackers, trigger, slow motion), Bode plotter, curve tracer and logic analyser. Touch a wire to see why its voltage is what it is. Every experiment has a finished single-sided PCB: switch it on, print it 1:1, download only the black tracks to copy them by hand, or draw the copper yourself and have it simulated as drawn. Boards with dangerous voltage carry a red caution and keep 3 mm between the tracks. Parts burn out when they get far too much current, such as an LED without its resistor | 264 experiments, 84 calculators with steps (signals, DSP, control, machines, digital communication, the DSP ones also as MATLAB and Python programs), 38 chapters. Real parts by number with their datasheet limits, and sensors |
| [CaseTrail](https://zeroapi.in/casetrail/) | Process mining. Open a CSV, XES or OCEL file and see the process as a map, find delays and skipped steps, ask questions in plain words, check cases against a BPMN diagram, build a dashboard | 37 exercises with checked answers, 6 hunts, 12 algorithms by hand, 22 chapters, one real log. Checked against PM4Py |
| [RowCall](https://zeroapi.in/rowcall/) | SQL and database systems. Run SQL, PL/SQL or real PostgreSQL and see why a row is missing, get the smallest table on which a wrong query fails, find the dependencies in your own table, climb with it from 1NF to 6NF, and practise interview questions | 153 exercises with checked answers (30 of them interview questions), 10 queries to repair, 24 calculators with steps, 39 chapters. Runs SQLite and PostgreSQL (PGlite, with pgvector) in the browser, and keeps the user's own databases there |
| [TapeHead](https://zeroapi.in/tapehead/) | Theory of computation. Draw DFA, NFA, Moore, Mealy, pushdown and Turing machines, or write regular expressions and grammars. A wrong answer is explained with the shortest string that proves it and the state that causes it. Opens and saves JFLAP files | 88 experiments, 43 calculators with steps, 33 chapters, a pumping lemma game, 8 pages of solved examples |
| [ChainStitch](https://zeroapi.in/chainstitch/) | Blockchain. Build a chain with real signatures and hashes, cheat, and see which check catches you. Networks with proof of work, proof of stake, finality and PBFT with liars. Solidity contracts with ten attacks, shown call by call, with storage and gas of each line. EVM code by hand. No wallet and no coins | 72 examples, 29 exercises, 44 calculators with steps, 38 chapters, 6 pages of complete code |
| [SideLobe](https://zeroapi.in/sidelobe/) | Antennas and microwave engineering. A method-of-moments solver runs in the browser: change a rod and the pattern follows. Press any direction, and the lab shows how much each part sends there and with which phase. Matching with VSWR and Smith chart, own antennas as text, export for NEC2. A microwave bench with slotted line, klystron, Gunn diode, couplers, microstrip and a turntable | 23 antennas, 27 measurements, 45 exercises, 47 calculators with steps, 32 chapters, 6 pages with examples and sample readings |
| [LastDrop](https://zeroapi.in/lastdrop/) | The CBSE chemistry practicals of Classes 10, 11 and 12, and water analysis for the first year of engineering. In a titration the student opens the tap, and no drop can be taken back. Afterwards the lab names what spoiled the result: a drop too many, an air bubble, a wrongly rinsed flask, the wrong indicator, the eye above the level. In salt analysis the student chooses the tests, and an answer counts only when it is proved. Animated test tubes show colours, gases and solids | 29 experiments, 6 kinds of unknown substances with 102 different ones, 12 series to observe and decide (5 of them preparations), 34 calculators with steps, 26 chapters, 5 pages with sample readings |
| [LeastCount](https://zeroapi.in/leastcount/) | Engineering physics (RGPV BT201) and the CBSE physics practicals of Classes 10, 11 and 12. Students read verniers, screw gauges, spectrometers and pointers themselves. The instruments have zero errors, backlash and parallax, different for each roll number. "Why is it off?" repeats the calculation with each reading corrected and names the mistake that spoiled the result | 62 experiments, 36 exercises, 46 calculators with steps, 33 chapters, 7 pages with sample readings |
| [ParseTree](https://zeroapi.in/parsetree/) | Compiler design. Press one line of a C program and see its tokens, tree, three-address code, optimized code and machine code. LL(1), LR(0), SLR, LALR and LR(1) parsers from your own grammar, with two trees for each ambiguity. LEX and YACC files run in the browser. For careless optimizations the lab finds an input that breaks the program | 131 programs and grammars, 45 exercises, 53 calculators with steps, 46 chapters, 9 pages of complete code |
| [LossCurve](https://zeroapi.in/losscurve/) | Machine learning, deep learning, NLP and Python. Write normal Python with scikit-learn, PyTorch or Keras style code. The lab watches every split, fit and score, says whether the score is honest and in which line the mistake is, explains each wrong guess, and finds silent mistakes in networks. The tab "What it means" explains the output of every program piece by piece, and takes regular expressions apart | 181 programs, 41 exercises (21 with a mistake to find), 48 calculators with steps, 59 chapters, 20 pages of complete code |
| [BigOak](https://zeroapi.in/bigoak/) | Data structures and algorithms. Write C, and the lab draws the lists, trees, stacks, tables and graphs that are really in the memory of the program. Step back in time, press a value to see which lines changed it, see the moment when a node is lost, and measure how the work grows | 79 programs, 38 exercises (11 with a mistake to find), 48 calculators with steps, 37 chapters, 12 pages of complete code |
| [LockStep](https://zeroapi.in/lockstep/) | Operating systems. Real C with fork, exec, pipes, signals, threads, mutexes and semaphores on a small kernel in the browser. Step back in time, look into memory, files and locks, and let it try every order of the scheduler to find deadlocks and lost updates. A terminal with a shell and gcc | 72 experiments that are checked in every order, 46 calculators with steps, 31 chapters, 10 pages of programs with output |
| [PullThread](https://zeroapi.in/pullthread/) | Software engineering. Requirements, use cases, UML, DFD, Java code and tests in one linked project. Pull one requirement and see what it moves, find contradictions between the parts, compare sequence diagrams with what really ran | 51 exercises that are checked, 11 of them design patterns, 25 calculators with steps, a flow graph and mutation lab, a sprint game, 4 case studies, 34 chapters |

BusStop, PatchCord, ProbeTip, RowCall, PullThread, LockStep, TapeHead, BigOak, LossCurve, ParseTree, LeastCount, LastDrop, SideLobe and ChainStitch also print a lab record. BusStop's 8086 was compared with Unicorn in a million random instructions (`scripts/check-8086.mjs` and `.py`): 14 differ, at the end of a segment or beside their own code. The antenna solver of SideLobe was compared with NEC2 for twelve antennas. Each experiment of LeastCount was done automatically with 40 roll numbers, and its result met the true value within what the scales allow. ChainStitch's Ethereum machine was compared with ethereumjs in 4,000 random programs, and its simulations with the known formulas. ParseTree's parsing tables were compared with bison, its LEX and YACC with flex, bison and gcc, and its compiler with gcc in more than 100,000 runs of random programs. TapeHead's conversions were tested against each other with random machines. LossCurve's small PyTorch was compared with the real PyTorch in 644 cases, and all its programs run in the same Python as in the browser. BigOak's programs and answers and LockStep's C were compared with gcc on Linux, its shell with sh. PatchCord's simulator was compared with
real Linux network stacks, and ProbeTip's with ngspice. Its DSP programs were run in Octave and Python and gave the numbers of the page. RegWire's VHDL programs print the same as GHDL.

CaseTrail is independent and not connected with Celonis or any other maker of process mining software.
RowCall is independent and not connected with SQLite, PostgreSQL, Oracle, MySQL or Microsoft.
PatchCord is not made or supported by Cisco Systems. Cisco and IOS are trademarks of Cisco.

### 3. Lab programs ([/lab-programs](https://zeroapi.in/lab-programs))

48 programs with aim, code, sample input and real output: C (13), C++ (12), Java (11) and Python (12).
44 more pages list the complete code of the Verilog, VHDL, 8086, 8085 and 8051 programs, the network configurations and the SQL queries with their results, topic by topic. Four more show finished software projects from SRS to test report.

**606 calculators with steps**, each on its own page: [computer networks](https://zeroapi.in/patchcord/solve/) (35),
[computer organization](https://zeroapi.in/busstop/solve/) (17), [signals, DSP, control, communication and machines](https://zeroapi.in/probetip/solve/) (84), [process mining](https://zeroapi.in/casetrail/solve/) (12), [databases](https://zeroapi.in/rowcall/solve/) (24), [operating systems](https://zeroapi.in/lockstep/solve/) (46), [blockchain and cryptography](https://zeroapi.in/chainstitch/solve/) (44), [physics](https://zeroapi.in/leastcount/solve/) (46), [chemistry](https://zeroapi.in/lastdrop/solve/) (34), [antennas and microwaves](https://zeroapi.in/sidelobe/solve/) (47), [compiler design](https://zeroapi.in/parsetree/solve/) (53), [machine learning, deep learning and NLP](https://zeroapi.in/losscurve/solve/) (48), [data structures and algorithms](https://zeroapi.in/bigoak/solve/) (48), [theory of computation](https://zeroapi.in/tapehead/solve/) (43), and [software engineering](https://zeroapi.in/pullthread/solve/) (25).

### 4. Articles ([/learn](https://zeroapi.in/learn))

26 in-depth articles, including data science projects, interview question guides (Python, SQL, data science, system design),
AI engineering (LLM cost optimisation, agentic AI, GPU architecture), systems and cloud guides (network
timeouts, concurrency bugs, C++ memory safety, cloud security, Docker and Kubernetes, resilience at scale),
and career and resume advice. Code in the systems guides was run and measured before publishing.

### 5. Tutorials ([/tutorials](https://zeroapi.in/tutorials))

| Series | Parts |
|---|---|
| [Python Unlocked: The Zero-to-Craft Series](https://zeroapi.in/tutorials/python-unlocked) | 30 |
| [Object-Oriented Programming in C++: The Exam Mastery Series](https://zeroapi.in/tutorials/oop-cpp-mastery) | 6 |
| [Machine Learning: The Complete Unit-Wise Exam Mastery Series](https://zeroapi.in/tutorials/ml-exam-mastery) | 5 |
| [ML Foundations: The Zero-Restart Series](https://zeroapi.in/tutorials/ml-foundations) | 4 |

### 6. BreakIt ([/breakit](https://zeroapi.in/breakit))

62 debugging challenges across 10 tracks: Python, Machine Learning, SQL, APIs & Backend, DevOps & MLOps,
System Design, Networking & Systems (Cisco Ideathon prep), TCS NQT-style coding practice, Cloud &
Architecture, and Java. Each challenge shows buggy code, asks you to find the problem, then explains the
fix and links to a guide on the underlying concept.

Languages covered: Python, JavaScript, Java, C++, SQL, YAML, Dockerfile and JSON.

### 7. Career roadmaps ([/roadmaps](https://zeroapi.in/roadmaps))

Data Scientist · ML Engineer · Data Analyst · DevOps Engineer · Python Developer · Generative AI Engineer ·
Agentic AI Developer · Software Development Engineer (SDE). Each roadmap is split into phases with
topics, curated resources and time estimates.

### 8. Error Doctor ([/errors](https://zeroapi.in/errors))

Paste an error message, and see what it means, the line, the usual causes, and a broken example with its repaired
version. It covers 176 errors: Python (39), C (24), C++ (14), Java (34), JavaScript (14), TypeScript (4), SQL (18),
PL/SQL (7), Verilog (8), 8086 assembly (6) and Cisco IOS (8). Each one has its own page.

- **No AI.** Rules recognise the message, and everything is read in the browser. If a message is unknown, the page says so.
- **Many sources**: it also knows the wording of Turbo C++, Dev-C++, Code::Blocks, Visual Studio, Eclipse, MySQL Workbench, phpMyAdmin and SQL Server.
- **With several errors** it names the one to repair first.
- **Your own Python program** can be run in the browser, and you see the values of the variables at the line where it stopped.
- **Repair it yourself**: the broken examples can be edited and run. SQL, Verilog and 8086 examples open in the labs.
- **Checked by running.** Every broken and repaired program was run with GCC 15, Java 25, Python 3.14, Node.js, Deno,
  Icarus Verilog, MySQL, PostgreSQL and SQLite. Messages of Oracle and MASM are quoted, as they could not be run,
  and the pages say so.

### 9. Drive Day ([/drive-day](https://zeroapi.in/drive-day))

A mock test for campus placement: aptitude, technical and coding rounds, with a clock on every question.
It gives no rank. It shows why each mark was lost, and what to repair first.

- **Why the mark was lost.** Sure but wrong, guessed, too quick, out of time, or left out. The student can mark an answer as a guess,
  so a lucky mark is not taken for knowledge.
- **The wrong options are real mistakes.** So the result says which mistake it was.
- **287 computer science questions**: data structures, algorithms, DBMS, SQL, operating systems, networks, object-oriented programming,
  software engineering, the output of C, Java and Python programs, pseudocode, and 30 programs with one wrong line to find.
  Each has the question that an interviewer may ask next, and many open the matching lab with a calculator for the same thing.
- **100 electronics questions** for EC students: digital and analog electronics, signals and communication, microprocessors and
  embedded systems, VLSI and Verilog.
- **Defend your answer.** After the test an interviewer asks about the student's own answers: why, and then the next question.
  The student speaks or writes, compares with a good answer and judges himself. The comparison is of words only, without AI.
- **Missed questions come back** after 1, 3 and 7 days, with new numbers where they have numbers.
- **120 kinds of aptitude questions** in 15 topics. Most questions with numbers, here and in the technical round, get new ones every time.
- **Checked twice.** `scripts/check-drive.mjs` and `scripts/check-core.mjs` solve the calculated questions a second time in another way,
  and every program is run with gcc, Java, Python, SQLite or Icarus Verilog.
- **75 coding problems**, 20 easy, 50 medium and 5 hard, in Python, Java, C++ and C. The student writes one function. Part marks count, and the result shows
  the first input that fails, or that the program is right but too slow.
- **One link, one paper:** a teacher can give a whole class the same test.
- **No AI and no login.** Answers and results stay in the browser. It is for practice: the answers are part of the page.

### 10. Around the site

- **Ask the Author**: questions answered from the author's own knowledge base.
- **Feedback wall** and article reactions.
- **Email updates** for new articles.

---

### 11. PyCompass ([/pycompass](https://zeroapi.in/pycompass/))

A game that teaches Python on a journey around the world. Two sisters, Anika and Avnika, travel to 60 places with their
grandfather's compass. In every place a little creature, the Glitch, has spoiled one line of code.

- **Four parts:** Class 7 and 8, Class 9 and 10, Class 11 and 12, and college. All stops are open from the start.
- **Three ways to solve a mission:** put the lines in order, repair the wrong line, or write the program yourself.
- **The program moves the scene.** It runs line by line: Anika walks, the pen draws, towers are sorted, and a shelf shows what Python remembers.
- **A small Python of its own** (`public/pycompass/py.js`), so nothing has to be downloaded and it works offline. It was compared with CPython on
  more than 1,200 programs, including the error messages.
- **Spell book:** all 60 ideas with a program and its output, readable without JavaScript, at [/pycompass/lessons](https://zeroapi.in/pycompass/lessons/).
- Word cards, stamps, a passport and a certificate for each part. Progress stays in the browser.

## Privacy in one paragraph

ZeroAPI does not store the text you paste into a tool or the files you upload. That input is sent to the AI
provider (currently Groq) only to produce your answer. The sixteen virtual labs, Error Doctor and Drive Day run in your browser, and what you
build or paste there stays in your browser. Anonymous, aggregated counters (visits, tool runs,
article views) are kept in Redis with hashed identifiers. Google Analytics and Google AdSense use cookies as
described in the [Privacy Policy](https://zeroapi.in/privacy). Consent for visitors from the EEA, UK and
Switzerland is collected through Google's certified consent message, configured in AdSense.

---

## How it is built

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router 6, Vite 8 (Rolldown/Oxc) |
| Hosting | Vercel (static files and serverless functions in `api/`) |
| AI | Groq API: `openai/gpt-oss-120b` for heavy tasks (resumes, long documents, lab reports), `openai/gpt-oss-20b` for fast tasks |
| Counters and rate limits | Upstash Redis |
| Database | Supabase (feedback wall, email subscribers) |
| Code execution | Python runs in the browser; other languages through onlinecompiler.io |
| Virtual labs | Plain JavaScript modules with their own simulators, no framework |
| Fonts | IBM Plex Sans and IBM Plex Mono |

### Static prerendering (why Google can read every page)

The site is a single-page React app, but every content page is also written as real HTML at build time:

1. `vite build` builds the app.
2. `vite build --ssr src/prerender-data.js` bundles the content (articles, tutorials, challenges, roadmaps, tool pages).
3. `node scripts/prerender.js` writes about 720 HTML pages with full text, titles, descriptions,
   canonical links, Open Graph tags and JSON-LD (Article, Course, WebApplication, FAQPage, LearningResource),
   plus `sitemap.xml` and `404.html`. `scripts/tools.js` prepares the pages of the sixteen virtual labs.

When the page loads, React replaces the static HTML with the interactive app. Unknown `/learn/…`,
`/breakit/…`, `/tools/…`, `/tutorials/…`, `/roadmaps/…` and `/errors/…` addresses return a real 404.

### Performance

- Every page and heavy tool is code-split (`src/lazyPages.jsx`). The homepage loads roughly 115 KB of
  compressed JavaScript; each article and tutorial chapter is its own small file.
- `main.jsx` loads the current page's code *before* the first render, so the prerendered text is replaced
  without a blank flash.
- Images are WebP; `/assets` files are cached forever (hashed names), images for a week.

### Security

- API keys exist only on the server and are never part of this repository or of the code sent to the browser.
- Requests to the server functions are checked and rate-limited.
- Security headers and a Content-Security-Policy are set for every page.

Found a security problem? Please report it privately through the [contact page](https://zeroapi.in/contact), not in a public issue.

---

## Project structure

```
neuralkit/
├── api/                      Vercel serverless functions
│   ├── ai.js                 AI proxy to Groq
│   ├── run-code.js           Code Playground runner (onlinecompiler.io)
│   ├── cite-meta.js          DOI / arXiv / web-page metadata for citations
│   ├── visitors.js           Visitor counter (Redis)
│   ├── track-event.js        Anonymous view/run counters
│   ├── analytics-stats.js    Usage statistics
│   ├── blog-reactions.js     Article reactions
│   ├── feedback.js           Feedback wall (Supabase)
│   └── subscribe.js          Email subscriptions (Supabase)
├── public/                   Static files: favicon, logo, og-image, ads.txt, robots.txt, images/
│   ├── regwire/              Verilog, SystemVerilog and VHDL lab
│   ├── busstop/              8086, 8085, 8051 and computer organization lab
│   ├── patchcord/            Computer networks lab
│   ├── probetip/             Circuits, signals and control lab
│   ├── casetrail/            Process mining lab
│   ├── rowcall/              SQL and database lab
│   ├── lockstep/             Operating systems lab
│   ├── tapehead/             Theory of computation lab
│   ├── pycompass/           PyCompass, the Python game
│   ├── chainstitch/          Blockchain lab: chain, consensus, Solidity, cryptography
│   ├── sidelobe/             Antenna and microwave lab with its own field solver
│   ├── lastdrop/             Chemistry lab: titrations, unknown substances, rates, heats
│   ├── leastcount/           Physics lab: 62 experiments with instruments that have faults
│   ├── parsetree/            Compiler design lab: parsing, LEX, YACC, code, optimization
│   ├── losscurve/            Machine learning, deep learning, NLP and Python lab
│   ├── bigoak/               Data structures and algorithms lab
│   ├── pullthread/           Software engineering lab
│   └── js-worker.js          Runs the JavaScript examples of Error Doctor
├── scripts/
│   ├── gen-post-index.mjs    Builds src/data/postIndex.js from src/posts (runs before dev/build)
│   ├── gen-catalog.mjs      Sorts all pages into subjects for the homepage (runs before dev/build)
│   ├── prerender.js          Writes static HTML for every page + sitemap.xml
│   ├── tools.js              Titles, share images and code pages for the sixteen virtual labs
│   ├── solvers.js            One page for each calculator in the virtual labs
│   ├── check-lab-programs.mjs  Checks the lab programs
│   ├── check-errors.mjs      Runs every example of Error Doctor and compares the messages
│   ├── test-error-doctor.mjs Checks that messages from many programs are recognised
│   ├── check-drive.mjs       Solves the aptitude questions of Drive Day a second time in another way
│   ├── check-core.mjs        Checks the technical questions of Drive Day and runs their programs (with check-core.py)
│   ├── check-coding.mjs      Runs the coding problems of Drive Day with real compilers
│   └── retheme.mjs           One-off palette/font migration helper
├── src/
│   ├── main.jsx              Entry: preloads the current page, then renders
│   ├── App.jsx               Routes, homepage, footer
│   ├── lazyPages.jsx         Code-split pages and tools
│   ├── Blog.jsx              /learn list and article renderer
│   ├── constants.js          Tool definitions, prompts, models
│   ├── appStyles.js          Site-wide CSS variables (light and dark theme)
│   ├── site.css              Menu, homepage and footer
│   ├── components/           Tools, navbar, footer, chat, playground, …
│   ├── pages/                About, Contact, Privacy, BreakIt, Roadmaps, Tutorials, Tool pages
│   ├── posts/                Articles and tutorial chapters (one JS file each)
│   ├── data/                 Tool pages, BreakIt challenges, roadmaps, indexes, privacy/about text
│   └── lib/                  Shared logic (markdown parser, citation resolvers, …)
├── index.html                App shell (meta tags, fonts, AdSense script)
└── vercel.json               Redirects, rewrites, headers, caching
```

---

## Adding content

**A new article:** add a file to `src/posts/` that exports a post object
(`slug`, `title`, `date`, `readTime`, `category`, `excerpt`, `tags`, `content`). That is all: the list page,
the article page, the static HTML and the sitemap pick it up on the next build. Content blocks include
`intro`, `h2`, `p`, `code-block`, `code-compare`, `table`, `do-dont`, `checklist`, `steps`, `callout` and `cta`.
Set `hidden: true` to keep a post out of the list.

**Retiring or merging an article:** add a permanent redirect for `/learn/<old-slug>` in `vercel.json`.
The build then skips that article automatically.

**A new tutorial chapter:** add `src/posts/<series>-part-N.js`, list it in the series file, register it in
`src/data/tutorialIndex.js` and in the chapter map in `src/pages/TutorialPost.jsx`. Use the same `slug` in all
three places.

**A question for Drive Day:** add a question maker to `src/data/drive/numerical.js` or `reasoning.js` (numbers, answer, and wrong values
with the mistake behind each), and a second way to solve it in `scripts/check-drive.mjs`. Then run `node scripts/check-drive.mjs`.
A technical question goes into `src/data/drive/core/`. Then run `node scripts/check-core.mjs`, which needs GCC, Java, Python and Icarus Verilog.
A coding problem goes into `src/data/drive/coding-more.js`, at the end, so that old papers stay the same. Then run `node scripts/check-coding.mjs --write`, which needs Python, Java and GCC.

**The homepage** has one box for each thing a visitor may have come for: labs, an error message, a campus drive, the editor, tutorials, teachers, tools. It fills itself. `scripts/gen-catalog.mjs` makes a tile for each lab, tutorial, article, roadmap and tool before every build. An article joins a subject through its category or tags (`src/data/subjects.js`), and carries "New" for two weeks. The search box uses `search.json`, which the build writes from all pages and experiments.

**The editor on the homepage** shares its programs with the Playground (one per language, kept in the browser); both run code through `src/lib/runProgram.js`. The Ask box may recommend every tile of the homepage and what stands in `src/data/authorKnowledge.js`. Extra search words of a lab stand in `src/data/subjects.js` (`x`).

**The look of a page:** start it with `src/components/PageHead.jsx`, show lists as tiles (`src/components/Tile.jsx`), and use the colours and classes of `src/site.css` and `src/appStyles.js`. No fixed greys, no pill badges, and the typewriter font only for code.

**/virtual-labs** lists all labs with their experiments. The labs come from `src/data/labTools.js` and `subjects.js`, the texts from `src/data/virtualLabs.js`, and `scripts/prerender.js` writes the names of the experiments. Each subject has a page of its own, such as `/virtual-labs/dbms`, with the texts in `src/data/subjectLabs.js`. [How the labs are checked](https://zeroapi.in/virtual-labs/how-they-are-checked) says what each lab was compared with, from `src/data/labChecks.js`. A new lab needs an entry in both files.

**The menu and the footer** come from `src/data/siteGroups.js` (Labs, Learn, Placement, For teachers). The build stops if a link in the menu or on the homepage leads nowhere.

**A new tool page:** add an entry to `src/data/toolPages.js` (slug, name, description, steps, FAQs).

**A syllabus:** which lab belongs to which experiment is listed in `scripts/syllabusData.js`. The build writes `/rgpv-labs/`, `/ioe-labs/`, `/cbse-physics-labs/` and `/cbse-chemistry-labs/` from it and stops if a lab doesn't exist. After a change also run `node scripts/syllabus.js`. The texts of the pages for teachers are in `scripts/teacherPages.js`.

**A virtual lab:** `public/regwire`, `public/busstop`, `public/patchcord`, `public/probetip`, `public/casetrail`, `public/rowcall`, `public/pullthread`, `public/lockstep`, `public/tapehead`, `public/bigoak`, `public/losscurve`, `public/parsetree`, `public/leastcount`, `public/lastdrop`, `public/sidelobe` and `public/chainstitch` are generated copies.
Change the lab's own source, then export it again.

**An error for Error Doctor:** add it to the file of its language in `src/data/errors/` (pattern, meaning, causes, a broken and a repaired program).
Then run `node scripts/check-errors.mjs --write`, which runs both programs and stores their output, and `node scripts/test-error-doctor.mjs`.

**A BreakIt challenge:** add it to `src/data/breakitChallenges.js`; set `theorySlug` to link a guide.

---

## About the author

**Prof. Abhishek Singh** teaches computer science at Baderia Global Institute of Engineering and
Management, Jabalpur. He holds M.Tech degrees in Data Science and VLSI Design and is an NVIDIA Deep Learning
Institute Teaching Kit educator. He also writes technical books under the CodeWorksPress imprint and runs the
YouTube channel [pyofpython](https://www.youtube.com/@pyofpython9668).

ZeroAPI is operated by CodeWorksPress (UDYAM-MP-24-0112722).

- Website: [zeroapi.in](https://zeroapi.in)
- Contact: [zeroapi.in/contact](https://zeroapi.in/contact)
- Feedback and bug reports: [open an issue](https://github.com/abhi1628/neuralkit/issues)

---

## Licence

No open-source licence has been chosen yet, so all rights are reserved by default: you may read the code,
but copying or reusing the code or the written content needs the author's permission. Articles, tutorials
and challenges are © Abhishek Singh.
