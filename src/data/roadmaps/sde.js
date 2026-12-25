// src/data/roadmaps/sde.js
// Field guide: see the comment at the top of agenticai-developer.js. Resource links were checked on 18 Dec 2026.

export const sdeRoadmap = {
  slug: 'sde',
  title: 'Software Development Engineer (SDE) Roadmap 2026',
  seoTitle: 'SDE Roadmap 2026: DSA, Development & System Design',
  description: 'A step-by-step roadmap to your first software engineering job: programming, data structures and algorithms, OOP, databases, web development, system design and interview preparation, with time estimates, free resources and projects.',
  seoDescription: 'SDE roadmap for 2026: 10 phases from programming and DSA to development, system design and interviews, with timelines, free resources and projects.',
  shortDesc: 'From first program to SDE offer',
  icon: '💻',
  category: 'Career',
  updated: '2026-12-18',
  image: '/images/roadmaps/sde.webp',
  imageAlt: 'Software development engineer roadmap overview, from foundations to career growth',
  estimatedHours: 480,
  difficulty: 'Intermediate',
  intro: [
    'A software development engineer designs, builds and maintains software, and most SDE hiring in India tests three things: problem-solving with data structures and algorithms, core CS subjects, and the ability to build a real project. This roadmap covers all three, in an order that works alongside a college timetable.',
    'The plan assumes about 10 hours a week, which is roughly eleven to twelve months. Practise DSA from Phase 2 onward rather than cramming it at the end; a few problems every week for a year beats a month of panic before placements.',
  ],
  audience: 'Engineering and CS students preparing for placements, and self-taught developers aiming for their first SDE role.',
  prerequisites: 'None beyond basic computer use. If you have done one programming course in college, you can move through Phase 1 quickly.',
  leftOut: 'Learning several programming languages and front-end frameworks at once, and advanced DevOps and cloud. Depth in one language and one stack gets you hired; the DevOps roadmap covers deployment in depth.',
  phases: [
    {
      title: 'Phase 1: One programming language, properly',
      icon: '💻',
      phaseId: 'programming-fundamentals',
      duration: '5 weeks',
      why: 'You will solve interview problems and build projects in this language, so choose one (C++, Java or Python) and get fluent. Switching languages halfway costs months.',
      topics: [
        { id: 'choose-language', name: 'Choose C++, Java or Python and set up your editor and compiler' },
        { id: 'syntax-basics', name: 'Variables, data types, conditions, loops and functions' },
        { id: 'arrays-strings', name: 'Arrays, strings and the language\'s built-in collections' },
        { id: 'debugging-basics', name: 'Reading error messages and debugging step by step' }
      ],
      project: 'A command-line bank or library system with a menu, input validation and data saved to a file.',
      resources: [
        { name: 'CS50x: Introduction to Computer Science (free)', url: 'https://cs50.harvard.edu/x/' },
        { name: 'ZeroAPI: Code Playground', url: '/playground' },
        { name: 'ZeroAPI: Python Unlocked tutorial series', url: '/tutorials/python-unlocked' }
      ]
    },
    {
      title: 'Phase 2: Core data structures and complexity',
      icon: '📊',
      phaseId: 'dsa',
      duration: '8 weeks',
      why: 'Online assessments and coding rounds for most SDE roles test data structures and algorithms. Understanding them also makes you write faster, simpler code in real projects.',
      topics: [
        { id: 'time-space-complexity', name: 'Time and space complexity (Big O)' },
        { id: 'arrays-linked-lists', name: 'Arrays, linked lists, stacks and queues' },
        { id: 'hashing', name: 'Hash maps and sets' },
        { id: 'trees-binary-trees', name: 'Trees, binary search trees and heaps' },
        { id: 'sorting-searching', name: 'Sorting, binary search and recursion' }
      ],
      project: 'Implement a linked list, stack, queue, binary search tree and heap from scratch, with tests, and solve 40 easy problems that use them.',
      resources: [
        { name: 'Abdul Bari: algorithms (videos)', url: 'https://www.youtube.com/@abdul_bari' },
        { name: "Striver's A2Z DSA sheet", url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/' }
      ]
    },
    {
      title: 'Phase 3: Algorithm patterns and regular practice',
      icon: '🧩',
      phaseId: 'advanced-dsa',
      duration: '8 weeks',
      why: 'Most interview problems are variations of a few dozen patterns. Learning the pattern, not memorising answers, is what lets you solve a problem you have never seen.',
      topics: [
        { id: 'patterns', name: 'Patterns: two pointers, sliding window, prefix sums, binary search on answers' },
        { id: 'graphs', name: 'Graphs: BFS, DFS, topological sort, shortest paths' },
        { id: 'dynamic-programming', name: 'Recursion to dynamic programming; greedy algorithms' },
        { id: 'practice', name: 'Regular practice: 4–6 problems a week, then timed contests' }
      ],
      project: 'Solve 150 problems grouped by pattern, write a one-line key idea for each, and take part in at least four timed contests.',
      resources: [
        { name: 'NeetCode: problems grouped by pattern', url: 'https://neetcode.io/' },
        { name: 'LeetCode', url: 'https://leetcode.com/' },
        { name: 'Aditya Verma: dynamic programming (videos)', url: 'https://www.youtube.com/playlist?list=PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go' }
      ]
    },
    {
      title: 'Phase 4: Object-oriented programming and design',
      icon: '🏗️',
      phaseId: 'oop',
      duration: '3 weeks',
      why: 'OOP questions are common in interviews, and well-designed classes make projects easier to extend. Low-level design rounds build directly on this.',
      topics: [
        { id: 'oop-pillars', name: 'Classes, objects, encapsulation, inheritance, polymorphism, abstraction' },
        { id: 'solid', name: 'SOLID principles and composition over inheritance' },
        { id: 'design-patterns', name: 'Common design patterns: factory, strategy, observer, singleton' }
      ],
      project: 'Design a parking-lot or library system with class diagrams first, then implement it, and note which design principle each decision follows.',
      resources: [
        { name: 'Refactoring Guru: design patterns', url: 'https://refactoring.guru/design-patterns' },
        { name: 'ZeroAPI: OOP in C++ tutorial series', url: '/tutorials/oop-cpp-mastery' }
      ]
    },
    {
      title: 'Phase 5: Core CS subjects',
      icon: '🔌',
      phaseId: 'cs-fundamentals',
      duration: '4 weeks',
      why: 'Interviews for freshers regularly include operating systems, DBMS and networking questions. They also explain why real systems behave the way they do.',
      topics: [
        { id: 'operating-systems', name: 'Operating systems: processes, threads, scheduling, memory, deadlocks' },
        { id: 'database-basics', name: 'DBMS: normalisation, transactions, ACID, indexing' },
        { id: 'computer-networks', name: 'Networks: TCP/IP, HTTP, DNS, what happens when you open a URL' }
      ],
      project: 'Write a two-page cheat sheet for each subject in your own words, then test yourself with 50 interview questions per subject.',
      resources: [
        { name: 'Operating Systems: Three Easy Pieces (free book)', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/' },
        { name: 'Neso Academy: DBMS (videos)', url: 'https://www.youtube.com/playlist?list=PLBlnK6fEyqRiyryWrwzpQNdqmJqMN1sUU' },
        { name: 'ZeroAPI: concurrency bugs (race conditions, deadlocks)', url: '/learn/concurrency-bugs-race-deadlock-leaks' },
        { name: 'ZeroAPI: MCQ Generator for practice', url: '/tools/mcq-generator' }
      ]
    },
    {
      title: 'Phase 6: Developer tools and SQL',
      icon: '🛠️',
      phaseId: 'basic-dev-skills',
      duration: '3 weeks',
      why: 'Every software team uses Git, the command line and SQL every day. Knowing them well makes you useful from your first week.',
      topics: [
        { id: 'git', name: 'Git and GitHub: branches, pull requests, resolving conflicts' },
        { id: 'command-line', name: 'Command line basics and debugging tools' },
        { id: 'sql', name: 'SQL: joins, GROUP BY, subqueries, indexes' }
      ],
      project: 'Contribute a small fix to a classmate\'s project through a pull request, and design the database schema for your Phase 7 project.',
      resources: [
        { name: 'The Missing Semester of Your CS Education (MIT, free)', url: 'https://missing.csail.mit.edu/' },
        { name: 'SQLBolt: interactive SQL lessons', url: 'https://sqlbolt.com/' },
        { name: 'ZeroAPI: Git and GitHub for your first job', url: '/learn/git-github-first-job' }
      ]
    },
    {
      title: 'Phase 7: Build with one stack',
      icon: '🌐',
      phaseId: 'core-development',
      duration: '8 weeks',
      why: 'A real, deployed project is what makes a resume stand out and gives you something to talk about in interviews. Choose one stack and go deep.',
      topics: [
        { id: 'web-basics', name: 'How the web works: HTML, CSS, JavaScript basics, HTTP and REST APIs' },
        { id: 'backend', name: 'A back end in your language: Spring Boot (Java), FastAPI or Django (Python), or Node.js' },
        { id: 'frontend', name: 'A front end with React, or a simple server-rendered UI' },
        { id: 'auth-deploy', name: 'Authentication, environment variables, and deploying to a free host' }
      ],
      project: 'Build and deploy a full application that solves a real problem for people you know (for example, a hostel complaint tracker or a club event app), with login and a database.',
      resources: [
        { name: 'MDN Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' },
        { name: 'React: official tutorial', url: 'https://react.dev/learn' },
        { name: 'Spring Boot', url: 'https://spring.io/projects/spring-boot' },
        { name: 'FastAPI tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' },
        { name: 'ZeroAPI: Full-stack roadmap article', url: '/learn/fullstack-roadmap-2026' }
      ]
    },
    {
      title: 'Phase 8: Testing and code quality',
      icon: '✅',
      phaseId: 'testing',
      duration: '2 weeks',
      why: 'Teams judge new engineers by whether their code works and is easy to review. Tests and clean code are how you earn trust quickly.',
      topics: [
        { id: 'unit-testing', name: 'Unit and integration tests in your language' },
        { id: 'clean-code', name: 'Readable code: naming, small functions, code review etiquette' },
        { id: 'ci', name: 'Running tests automatically on every pull request with GitHub Actions' }
      ],
      project: 'Add tests and a CI pipeline to your Phase 7 project so every pull request shows a green or red check.',
      resources: [
        { name: 'GitHub Actions documentation', url: 'https://docs.github.com/en/actions' },
        { name: 'ZeroAPI: BreakIt bug-hunting challenges', url: '/breakit' }
      ]
    },
    {
      title: 'Phase 9: System design basics',
      icon: '🏛️',
      phaseId: 'system-design-fundamentals',
      duration: '3 weeks',
      why: 'Fresher interviews increasingly include low-level design, and some ask basic high-level design. Knowing how caching, load balancing and databases fit together also makes you a better developer.',
      topics: [
        { id: 'scalability', name: 'Scalability, load balancing, caching and CDNs' },
        { id: 'databases-at-scale', name: 'SQL vs NoSQL, replication, sharding and indexing' },
        { id: 'design-practice', name: 'Practising designs: URL shortener, chat app, rate limiter' }
      ],
      project: 'Write a one-page design for a URL shortener: requirements, API, database schema, caching and what breaks first at 100 times the traffic.',
      resources: [
        { name: 'System Design Primer (GitHub)', url: 'https://github.com/donnemartin/system-design-primer' },
        { name: 'ZeroAPI: system design interview patterns', url: '/learn/system-design-interview-patterns' },
        { name: 'ZeroAPI: caching, retries and rate limits', url: '/learn/resilience-caching-retries-rate-limits' }
      ]
    },
    {
      title: 'Phase 10: Resume, interviews and offers',
      icon: '🎯',
      phaseId: 'interview-prep',
      duration: '4 weeks',
      why: 'Good engineers still fail interviews by not practising the format. A resume that passes automated filters and a few mock interviews make a big difference.',
      topics: [
        { id: 'resume', name: 'A one-page resume with measurable project results' },
        { id: 'mock-interviews', name: 'Mock coding interviews: thinking aloud, testing your code, handling hints' },
        { id: 'behavioural', name: 'Behavioural questions and talking about your projects' },
        { id: 'open-source', name: 'Open-source contributions and hackathons (optional)' }
      ],
      project: 'Do five mock interviews (with friends or online), keep a log of mistakes, and fix your resume until it passes an ATS check.',
      resources: [
        { name: 'Tech Interview Handbook (free)', url: 'https://www.techinterviewhandbook.org/' },
        { name: 'ZeroAPI: SQL interview questions', url: '/rowcall/queries/sql-interview-questions' },
        { name: 'ZeroAPI: ATS-friendly resume guide', url: '/learn/ats-resume-2026' },
        { name: 'ZeroAPI: Resume Analyzer', url: '/tools/resume-analyzer' }
      ]
    }
  ],
  dependencies: [
    { from: 'choose-language', to: 'syntax-basics', label: 'required for' },
    { from: 'syntax-basics', to: 'arrays-strings', label: 'required for' },
    { from: 'syntax-basics', to: 'debugging-basics', label: 'helps with' },
    { from: 'arrays-strings', to: 'time-space-complexity', label: 'required for' },
    { from: 'time-space-complexity', to: 'arrays-linked-lists', label: 'required for' },
    { from: 'arrays-linked-lists', to: 'hashing', label: 'required for' },
    { from: 'arrays-linked-lists', to: 'trees-binary-trees', label: 'required for' },
    { from: 'arrays-strings', to: 'sorting-searching', label: 'required for' },
    { from: 'sorting-searching', to: 'patterns', label: 'required for' },
    { from: 'hashing', to: 'patterns', label: 'required for' },
    { from: 'trees-binary-trees', to: 'graphs', label: 'required for' },
    { from: 'sorting-searching', to: 'dynamic-programming', label: 'required for' },
    { from: 'patterns', to: 'practice', label: 'required for' },
    { from: 'syntax-basics', to: 'oop-pillars', label: 'required for' },
    { from: 'oop-pillars', to: 'solid', label: 'required for' },
    { from: 'solid', to: 'design-patterns', label: 'helps with' },
    { from: 'debugging-basics', to: 'operating-systems', label: 'helps with' },
    { from: 'sql', to: 'database-basics', label: 'helps with' },
    { from: 'computer-networks', to: 'web-basics', label: 'helps with' },
    { from: 'git', to: 'backend', label: 'required for' },
    { from: 'sql', to: 'backend', label: 'required for' },
    { from: 'web-basics', to: 'backend', label: 'required for' },
    { from: 'web-basics', to: 'frontend', label: 'required for' },
    { from: 'backend', to: 'auth-deploy', label: 'required for' },
    { from: 'oop-pillars', to: 'clean-code', label: 'helps with' },
    { from: 'backend', to: 'unit-testing', label: 'required for' },
    { from: 'unit-testing', to: 'ci', label: 'required for' },
    { from: 'database-basics', to: 'databases-at-scale', label: 'required for' },
    { from: 'backend', to: 'scalability', label: 'required for' },
    { from: 'scalability', to: 'design-practice', label: 'required for' },
    { from: 'auth-deploy', to: 'resume', label: 'helps with' },
    { from: 'practice', to: 'mock-interviews', label: 'required for' },
    { from: 'resume', to: 'behavioural', label: 'helps with' },
    { from: 'git', to: 'open-source', label: 'helps with' }
  ],
  assessment: [
    {
      id: 'knows-programming',
      question: 'Can you write programs with functions, arrays and strings in C++, Java or Python?',
      topicId: 'syntax-basics',
      phaseId: 'programming-fundamentals',
      skipIfYes: ['choose-language', 'syntax-basics', 'arrays-strings', 'debugging-basics'],
      estimatedHoursSaved: 45
    },
    {
      id: 'knows-dsa',
      question: 'Can you implement and use linked lists, hash maps, trees and heaps, and explain their complexity?',
      topicId: 'hashing',
      phaseId: 'dsa',
      skipIfYes: ['time-space-complexity', 'arrays-linked-lists', 'hashing', 'trees-binary-trees', 'sorting-searching'],
      estimatedHoursSaved: 70
    },
    {
      id: 'knows-oop',
      question: 'Can you design classes for a small system and explain SOLID principles?',
      topicId: 'oop-pillars',
      phaseId: 'oop',
      skipIfYes: ['oop-pillars', 'solid', 'design-patterns'],
      estimatedHoursSaved: 25
    },
    {
      id: 'knows-development',
      question: 'Have you built and deployed a full application with a back end and a database?',
      topicId: 'backend',
      phaseId: 'core-development',
      skipIfYes: ['web-basics', 'backend', 'frontend', 'auth-deploy'],
      estimatedHoursSaved: 70
    }
  ],
  faq: [
    {
      q: 'Which language is best for DSA and placements: C++, Java or Python?',
      a: 'Any of the three is accepted in most coding rounds. C++ is popular for competitive programming, Java is common in enterprise back ends, and Python is the quickest to write. Choose the one you already know best and stay with it.'
    },
    {
      q: 'How many DSA problems should I solve?',
      a: 'Quality matters more than count. Around 150–250 problems, covering every common pattern, with notes on each, is enough for most SDE interviews. Re-solving problems you got wrong teaches more than racing to new ones.'
    },
    {
      q: 'How long does it take to become job-ready as an SDE?',
      a: 'About eleven to twelve months at 10 hours a week from basic programming. Students who start in the second year and practise steadily are usually ready well before placements.'
    },
    {
      q: 'Do freshers get system design questions?',
      a: 'Mostly low-level design (classes and their relationships) and occasionally a simple high-level design. Phase 9 covers the basics; deeper system design matters more after a year or two of experience.'
    },
    {
      q: 'Should I learn web development or focus only on DSA?',
      a: 'Both. DSA gets you through online tests and coding rounds; a real project gets your resume shortlisted and gives you something to discuss in interviews. Keep practising DSA every week while you build.'
    },
    {
      q: 'Are core CS subjects really asked?',
      a: 'Yes, especially in campus placements: operating systems, DBMS, networks and OOP appear often in technical rounds. Short, regular revision in the months before placements works best.'
    }
  ],
  related: [
    { name: 'System design interview patterns', url: '/learn/system-design-interview-patterns' },
    { name: 'Git and GitHub for your first job', url: '/learn/git-github-first-job' },
    { name: 'ATS-friendly resume guide', url: '/learn/ats-resume-2026' },
    { name: 'DevOps Engineer roadmap', url: '/roadmaps/devops-engineer' }
  ],
  relatedTools: ['codePlayground', 'errorDoctor', 'resumeAnalyzer'],
  meta: {
    keywords: 'sde roadmap 2026, software engineer roadmap, dsa roadmap, placement preparation, software developer roadmap',
    ogImage: '/images/roadmaps/sde.webp'
  }
};
