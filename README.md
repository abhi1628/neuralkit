<div align="center">

<img src="public/logo-mark.svg" alt="ZeroAPI logo" width="72" height="72" />

# ZeroAPI

**Free AI tools, tutorials and debugging practice for engineering students and developers.**
No signup. No API key. No paywall.

[zeroapi.in](https://zeroapi.in) · [Tools](https://zeroapi.in/#tools) · [Articles](https://zeroapi.in/learn) · [Tutorials](https://zeroapi.in/tutorials) · [BreakIt](https://zeroapi.in/breakit) · [Roadmaps](https://zeroapi.in/roadmaps) · [About](https://zeroapi.in/about)

</div>

---

## What ZeroAPI is

ZeroAPI is a free learning platform built and run by **Prof. Abhishek Singh**, Assistant Professor of
Computer Science in Jabalpur, India. It brings together the things a computer science student or a
junior developer needs in one place:

- **AI tools** for studying, research, coding and job applications, which work in the browser with no account.
- **Long-form articles** on interview preparation, AI engineering, systems and career topics.
- **Structured tutorials**: multi-part courses with full text, code and exercises.
- **BreakIt**: short "find the bug" challenges based on realistic production code.
- **Career roadmaps**: step-by-step learning paths with topics and resources.
- **A Code Playground** that runs Python, C, C++, Java, JavaScript and TypeScript in the browser.

The name says the idea: *zero* setup. Students should not need an API key, a credit card or a login
to use AI for learning. The AI keys stay on the server, and every tool is free to use within fair-use limits.

---

## What the website offers

### 1. AI tools (12)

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
| SQL Schema Visualizer | `CREATE TABLE` statements → ER diagram, drawn in the browser | [/tools/sql-schema-visualizer](https://zeroapi.in/tools/sql-schema-visualizer) |
| CSV Chart Maker | Bar, line, area, pie, donut, scatter and stacked charts from a CSV file | [/tools/csv-visualizer](https://zeroapi.in/tools/csv-visualizer) |
| AI Mock Interview | Role-based interview questions with a scored report card | [/tools/mock-interview](https://zeroapi.in/tools/mock-interview) |

Plus the **[Code Playground](https://zeroapi.in/playground)**: run Python, C, C++, Java, JavaScript and
TypeScript with custom input, compare against expected output, get AI explanations of errors, and share code by link.

### 2. Articles ([/learn](https://zeroapi.in/learn))

25 in-depth articles, including interview question guides (Python, SQL, data science, system design),
AI engineering (LLM cost optimisation, agentic AI, GPU architecture), systems and cloud guides (network
timeouts, concurrency bugs, C++ memory safety, cloud security, Docker and Kubernetes, resilience at scale),
and career and resume advice. Code in the systems guides was run and measured before publishing.

### 3. Tutorials ([/tutorials](https://zeroapi.in/tutorials))

| Series | Parts |
|---|---|
| [Python Unlocked: The Zero-to-Craft Series](https://zeroapi.in/tutorials/python-unlocked) | 30 |
| [Object-Oriented Programming in C++: The Exam Mastery Series](https://zeroapi.in/tutorials/oop-cpp-mastery) | 6 |
| [Machine Learning: The Complete Unit-Wise Exam Mastery Series](https://zeroapi.in/tutorials/ml-exam-mastery) | 5 |
| [ML Foundations: The Zero-Restart Series](https://zeroapi.in/tutorials/ml-foundations) | 4 |

### 4. BreakIt ([/breakit](https://zeroapi.in/breakit))

62 debugging challenges across 10 tracks: Python, Machine Learning, SQL, APIs & Backend, DevOps & MLOps,
System Design, Networking & Systems (Cisco Ideathon prep), TCS NQT-style coding practice, Cloud &
Architecture, and Java. Each challenge shows buggy code, asks you to find the problem, then explains the
fix and links to a guide on the underlying concept.

Languages covered: Python, JavaScript, Java, C++, SQL, YAML, Dockerfile and JSON.

### 5. Career roadmaps ([/roadmaps](https://zeroapi.in/roadmaps))

Data Scientist · ML Engineer · Data Analyst · DevOps Engineer · Python Developer · Generative AI Engineer ·
Agentic AI Developer · Software Development Engineer (SDE). Each roadmap is split into phases with
topics, curated resources and time estimates.

### 6. Around the site

- **Tech trivia**: quick AI-generated quiz questions on the homepage.
- **Ask the Author**: questions answered from the author's own knowledge base.
- **Feedback wall** and article reactions.
- **Email updates** for new articles.

---

## Privacy in one paragraph

ZeroAPI does not store the text you paste into a tool or the files you upload. That input is sent to the AI
provider (currently Groq) only to produce your answer. Anonymous, aggregated counters (visits, tool runs,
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
| Code execution | onlinecompiler.io (through `api/run-code.js`) |
| Fonts | IBM Plex Sans and IBM Plex Mono |

### Static prerendering (why Google can read every page)

The site is a single-page React app, but every content page is also written as real HTML at build time:

1. `vite build` builds the app.
2. `vite build --ssr src/prerender-data.js` bundles the content (articles, tutorials, challenges, roadmaps, tool pages).
3. `node scripts/prerender.js` writes about 165 HTML pages with full text, titles, descriptions,
   canonical links, Open Graph tags and JSON-LD (Article, Course, WebApplication, FAQPage, LearningResource),
   plus `sitemap.xml` and `404.html`.

When the page loads, React replaces the static HTML with the interactive app. Unknown `/learn/…`,
`/breakit/…`, `/tools/…`, `/tutorials/…` and `/roadmaps/…` addresses return a real 404.

### Performance

- Every page and heavy tool is code-split (`src/lazyPages.jsx`). The homepage loads roughly 115 KB of
  compressed JavaScript; each article and tutorial chapter is its own small file.
- `main.jsx` loads the current page's code *before* the first render, so the prerendered text is replaced
  without a blank flash.
- Images are WebP; `/assets` files are cached forever (hashed names), images for a week.

### Security

- AI and compiler keys exist only on the server. `api/ai.js` and `api/run-code.js` accept requests only
  from zeroapi.in, apply per-device and per-network rate limits, and `api/ai.js` has a whole-site daily ceiling.
- `api/cite-meta.js` fetches citation metadata with SSRF protection (private and metadata IPs blocked at connect time).
- Security headers and a Content-Security-Policy are set in `vercel.json`.

---

## Project structure

```
neuralkit/
├── api/                      Vercel serverless functions
│   ├── ai.js                 AI proxy to Groq (origin check, rate limits, daily budget)
│   ├── run-code.js           Code Playground runner (onlinecompiler.io)
│   ├── cite-meta.js          DOI / arXiv / web-page metadata for citations
│   ├── visitors.js           Visitor counter (Redis)
│   ├── track-event.js        Anonymous view/run counters
│   ├── analytics-stats.js    Admin stats (needs ZEROAPI_ADMIN_SECRET)
│   ├── blog-reactions.js     Article reactions
│   ├── feedback.js           Feedback wall (Supabase)
│   └── subscribe.js          Email subscriptions (Supabase)
├── public/                   Static files: favicon, logo, og-image, ads.txt, robots.txt, images/
├── scripts/
│   ├── gen-post-index.mjs    Builds src/data/postIndex.js from src/posts (runs before dev/build)
│   ├── prerender.js          Writes static HTML for every page + sitemap.xml
│   └── retheme.mjs           One-off palette/font migration helper
├── src/
│   ├── main.jsx              Entry: preloads the current page, then renders
│   ├── App.jsx               Routes, homepage, tool panels, footer
│   ├── lazyPages.jsx         Code-split pages and tools
│   ├── Blog.jsx              /learn list and article renderer
│   ├── constants.js          Tool definitions, prompts, models
│   ├── appStyles.js          Site-wide CSS variables (light and dark theme)
│   ├── components/           Tools, navbar, footer, chat, playground, …
│   ├── pages/                About, Contact, Privacy, BreakIt, Roadmaps, Tutorials, Tool pages
│   ├── posts/                Articles and tutorial chapters (one JS file each)
│   ├── data/                 Tool pages, BreakIt challenges, roadmaps, indexes, privacy/about text
│   └── lib/                  Shared logic (markdown parser, citation resolvers, CSV, schema, …)
├── index.html                App shell (meta tags, fonts, AdSense script)
└── vercel.json               Redirects, rewrites, headers, caching
```

---

## Running it locally

Requirements: **Node.js 20.19+ or 22.12+** (needed by Vite 8).

```bash
git clone https://github.com/abhi1628/neuralkit.git
cd neuralkit
npm install
npm run dev          # http://localhost:5173
```

The pages and content work without any keys. The AI tools, code runner, counters and feedback wall need
the environment variables below; in local development the serverless functions in `api/` are not served
by `vite`, so use `vercel dev` (Vercel CLI) to test them.

| Command | What it does |
|---|---|
| `npm run dev` | Generates the article index, starts the dev server |
| `npm run build` | Generates the index, builds the app, prerenders every page and the sitemap into `dist/` |
| `npm run preview` | Serves `dist/` locally |
| `npm run lint` | ESLint |

### Environment variables (set in Vercel → Settings → Environment Variables)

| Variable | Used by | Required |
|---|---|---|
| `GROQ_API_KEY` | `api/ai.js` | Yes, for all AI tools |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Rate limits, counters, visitor count, daily AI budget | Strongly recommended |
| `SUPABASE_URL`, `SUPABASE_SECRET_KEY` | Feedback wall, email subscribers | For those features |
| `COMPILER_KEY` | `api/run-code.js` (Code Playground) | For running code |
| `ZEROAPI_ADMIN_SECRET` | `/dashboard` stats | Optional |
| `AI_DAILY_LIMIT` | Whole-site daily AI request ceiling (default 30000) | Optional |
| `CITE_META_ALLOW_PRIVATE` | Lets `cite-meta` reach private hosts in local testing only | Never in production |
| `VITE_ADS_ENABLED`, `VITE_AD_SLOT_IN_ARTICLE`, `VITE_AD_SLOT_END_OF_ARTICLE` | AdSense ad units in articles and challenges | After AdSense approval |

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

**A new tool page:** add an entry to `src/data/toolPages.js` (slug, name, description, steps, FAQs).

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
