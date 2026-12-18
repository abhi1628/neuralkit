// src/data/roadmaps/python-developer.js
// Field guide: see the comment at the top of agenticai-developer.js. Resource links were checked on 18 Dec 2026.

export const pythonDeveloperRoadmap = {
  slug: 'python-developer',
  title: 'Python Developer Roadmap 2026',
  seoTitle: 'Python Developer Roadmap 2026: From Basics to Your First Job',
  description: 'A step-by-step Python developer roadmap: core Python, OOP, testing, databases, web APIs with Django or FastAPI, and deployment, with time estimates, free resources and a project for every phase.',
  seoDescription: 'Python developer roadmap for 2026: 8 phases from Python basics to web APIs, testing and deployment, with timelines, free resources and projects.',
  shortDesc: 'From first script to deployed app',
  icon: '🐍',
  category: 'Career',
  updated: '2026-12-18',
  image: '/images/roadmaps/python-developer-roadmap.webp',
  imageAlt: 'Python developer roadmap overview, from basics to professional deployment',
  estimatedHours: 280,
  difficulty: 'Beginner',
  intro: [
    'Python developers build the back ends of websites and apps, automation scripts, data pipelines and internal tools. This roadmap takes you from your first script to a tested web API running on the internet, which is what most junior Python roles ask for.',
    'The plan assumes about 10 hours a week, which is roughly six to seven months from zero. Write code every week, even small amounts; reading tutorials without typing the code yourself is the most common reason people stall.',
  ],
  audience: 'Beginners, first- and second-year students, and developers from other languages who want to work in Python.',
  prerequisites: 'None beyond basic computer use. Install Python, or start in the ZeroAPI Code Playground without installing anything.',
  leftOut: 'Building front ends in depth, desktop GUI frameworks and a survey of every web framework. Pick one web framework and finish a real project with it; you can learn the others in days later.',
  phases: [
    {
      title: 'Phase 1: Python basics',
      icon: '📚',
      phaseId: 'foundations',
      duration: '4 weeks',
      why: 'Everything later builds on variables, conditions, loops and functions. Practise until you can solve small problems without copying code.',
      topics: [
        { id: 'python-basics', name: 'Variables, data types, operators, input and output' },
        { id: 'control-flow', name: 'Conditions, loops and functions' },
        { id: 'data-structures', name: 'Strings, lists, tuples, sets and dictionaries' }
      ],
      project: 'A command-line quiz game that reads questions from a file, keeps score, and saves high scores between runs.',
      resources: [
        { name: 'Official Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
        { name: "Harvard CS50's Python course (free)", url: 'https://cs50.harvard.edu/python/' },
        { name: 'ZeroAPI: Python Unlocked tutorial series', url: '/tutorials/python-unlocked' },
        { name: 'ZeroAPI: Code Playground', url: '/playground' }
      ]
    },
    {
      title: 'Phase 2: Writing real programs',
      icon: '🎯',
      phaseId: 'core-python',
      duration: '3 weeks',
      why: 'Real programs read files, handle errors and reuse code from libraries. This is the step from exercises to scripts that are actually useful.',
      topics: [
        { id: 'comprehensions', name: 'Comprehensions, enumerate, zip and lambda functions' },
        { id: 'modules-stdlib', name: 'Modules, packages, pip and virtual environments; the standard library' },
        { id: 'exception-handling', name: 'Files, exceptions, JSON and calling web APIs with requests' }
      ],
      project: 'A script that downloads exchange rates or weather data from a public API every day, saves them to a CSV file and handles network errors without crashing.',
      resources: [
        { name: 'Automate the Boring Stuff with Python (free)', url: 'https://automatetheboringstuff.com/' }
      ]
    },
    {
      title: 'Phase 3: Object-oriented Python',
      icon: '🏗️',
      phaseId: 'oop',
      duration: '3 weeks',
      why: 'Frameworks like Django are built from classes, and interviewers ask about OOP constantly. You need to design small classes and read other people\'s.',
      topics: [
        { id: 'classes-objects', name: 'Classes, objects, __init__, inheritance and composition' },
        { id: 'magic-methods', name: 'Dunder methods, properties and dataclasses' },
        { id: 'polymorphism', name: 'Encapsulation, polymorphism and when not to use classes' }
      ],
      project: 'A library or inventory system with classes for items, members and loans, saved to JSON, with clear error messages for invalid actions.',
      resources: [
        { name: 'Python tutorial: classes', url: 'https://docs.python.org/3/tutorial/classes.html' },
        { name: 'ZeroAPI: 50 Python interview questions', url: '/learn/50-python-interview-questions-2026' }
      ]
    },
    {
      title: 'Phase 4: Intermediate Python and testing',
      icon: '⚡',
      phaseId: 'advanced-python',
      duration: '3 weeks',
      why: 'Decorators, generators and type hints show up in every professional codebase, and tests are what let you change code without fear.',
      topics: [
        { id: 'decorators-generators', name: 'Decorators, generators, iterators and context managers' },
        { id: 'typing', name: 'Type hints and checking them with a type checker' },
        { id: 'testing', name: 'Testing with pytest: fixtures, parametrised tests and coverage' }
      ],
      project: 'Add type hints and at least 20 pytest tests to your Phase 3 project, including tests for the error cases.',
      resources: [
        { name: 'pytest: get started', url: 'https://docs.pytest.org/en/stable/getting-started.html' },
        { name: 'ZeroAPI: Python 3.12, 3.13 and 3.14 differences', url: '/learn/python-312-313-314-differences' },
        { name: 'ZeroAPI: BreakIt bug-hunting challenges', url: '/breakit' }
      ]
    },
    {
      title: 'Phase 5: Data structures and algorithms',
      icon: '🧮',
      phaseId: 'dsa',
      duration: '4 weeks',
      why: 'Most fresher interviews include a coding round. You need the common data structures, Big O, and enough practice to solve easy and medium problems in Python.',
      topics: [
        { id: 'ds-arrays', name: 'Arrays, hash maps, stacks, queues, linked lists, trees and graphs' },
        { id: 'algorithms', name: 'Sorting, searching, recursion and time and space complexity' },
        { id: 'practice', name: 'Regular practice on easy and medium problems, grouped by pattern' }
      ],
      project: 'Solve 60 problems grouped by pattern (two pointers, sliding window, hashing, BFS/DFS) and keep a notes file with the key idea of each.',
      resources: [
        { name: 'Tech Interview Handbook (free)', url: 'https://www.techinterviewhandbook.org/' },
        { name: 'NeetCode: problems grouped by pattern', url: 'https://neetcode.io/' }
      ]
    },
    {
      title: 'Phase 6: Databases and SQL',
      icon: '🗄️',
      phaseId: 'databases',
      duration: '3 weeks',
      why: 'Almost every application stores data. You need SQL itself and an understanding of how your Python code talks to a database.',
      topics: [
        { id: 'sql-basics', name: 'SQL: SELECT, JOIN, GROUP BY, INSERT, UPDATE; PostgreSQL or SQLite' },
        { id: 'crud-joins', name: 'Designing tables, keys and relationships; indexes' },
        { id: 'orm', name: 'Using a database from Python with an ORM, and migrations' }
      ],
      project: 'Move your library system from JSON files to PostgreSQL or SQLite with proper tables, relationships and a migration.',
      resources: [
        { name: 'SQLBolt: interactive SQL lessons', url: 'https://sqlbolt.com/' },
        { name: 'PostgreSQL tutorial (official)', url: 'https://www.postgresql.org/docs/current/tutorial.html' },
        { name: 'ZeroAPI: SQL Schema Visualizer', url: '/tools/sql-schema-visualizer' }
      ]
    },
    {
      title: 'Phase 7: Web development with Django or FastAPI',
      icon: '🌐',
      phaseId: 'web-dev',
      duration: '5 weeks',
      why: 'Building web back ends and APIs is the most common Python developer job. Pick one framework: Django for full websites with an admin panel, FastAPI for APIs.',
      topics: [
        { id: 'web-fundamentals', name: 'How the web works: HTTP methods, status codes, JSON and REST' },
        { id: 'django', name: 'Django (models, views, templates, admin) or FastAPI (routes, validation)' },
        { id: 'api-dev', name: 'Building a REST API with authentication, and testing it' }
      ],
      project: 'A REST API for your library system with sign-up and login, pagination and tests, documented so another developer could use it.',
      resources: [
        { name: 'Django tutorial (official)', url: 'https://docs.djangoproject.com/en/stable/intro/tutorial01/' },
        { name: 'FastAPI tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' },
        { name: 'MDN Learn web development', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' }
      ]
    },
    {
      title: 'Phase 8: Deployment and working like a professional',
      icon: '⭐',
      phaseId: 'professional',
      duration: '3 weeks',
      why: 'A project on the internet with clean code and a pipeline that runs tests is far more convincing to employers than one that only runs on your laptop.',
      topics: [
        { id: 'version-control', name: 'Git and GitHub: branches, pull requests and code review' },
        { id: 'code-quality', name: 'Linting and formatting, and continuous integration with GitHub Actions' },
        { id: 'deployment', name: 'Deploying with Docker to a free or low-cost host; environment variables and secrets' }
      ],
      project: 'Deploy your API in Docker with a GitHub Actions pipeline that runs tests on every push, and write a README a recruiter can follow in two minutes.',
      resources: [
        { name: 'Docker: get started', url: 'https://docs.docker.com/get-started/' },
        { name: 'GitHub Actions documentation', url: 'https://docs.github.com/en/actions' },
        { name: 'ZeroAPI: Git and GitHub for your first job', url: '/learn/git-github-first-job' }
      ]
    }
  ],
  dependencies: [
    { from: 'python-basics', to: 'control-flow', label: 'required for' },
    { from: 'control-flow', to: 'data-structures', label: 'required for' },
    { from: 'data-structures', to: 'comprehensions', label: 'required for' },
    { from: 'control-flow', to: 'exception-handling', label: 'required for' },
    { from: 'comprehensions', to: 'modules-stdlib', label: 'helps with' },
    { from: 'data-structures', to: 'classes-objects', label: 'required for' },
    { from: 'classes-objects', to: 'magic-methods', label: 'required for' },
    { from: 'classes-objects', to: 'polymorphism', label: 'required for' },
    { from: 'magic-methods', to: 'decorators-generators', label: 'helps with' },
    { from: 'modules-stdlib', to: 'testing', label: 'required for' },
    { from: 'decorators-generators', to: 'typing', label: 'helps with' },
    { from: 'data-structures', to: 'ds-arrays', label: 'required for' },
    { from: 'ds-arrays', to: 'algorithms', label: 'required for' },
    { from: 'algorithms', to: 'practice', label: 'required for' },
    { from: 'sql-basics', to: 'crud-joins', label: 'required for' },
    { from: 'classes-objects', to: 'orm', label: 'required for' },
    { from: 'crud-joins', to: 'orm', label: 'required for' },
    { from: 'web-fundamentals', to: 'django', label: 'required for' },
    { from: 'orm', to: 'django', label: 'required for' },
    { from: 'django', to: 'api-dev', label: 'required for' },
    { from: 'testing', to: 'api-dev', label: 'helps with' },
    { from: 'version-control', to: 'code-quality', label: 'required for' },
    { from: 'api-dev', to: 'deployment', label: 'required for' }
  ],
  assessment: [
    {
      id: 'knows-basics',
      question: 'Can you write Python scripts with functions, loops, lists and dictionaries?',
      topicId: 'python-basics',
      phaseId: 'foundations',
      skipIfYes: ['python-basics', 'control-flow', 'data-structures'],
      estimatedHoursSaved: 35
    },
    {
      id: 'knows-oop',
      question: 'Have you written classes with inheritance and used decorators?',
      topicId: 'classes-objects',
      phaseId: 'oop',
      skipIfYes: ['classes-objects', 'magic-methods', 'polymorphism'],
      estimatedHoursSaved: 25
    },
    {
      id: 'knows-sql',
      question: 'Can you design database tables and write SQL joins?',
      topicId: 'sql-basics',
      phaseId: 'databases',
      skipIfYes: ['sql-basics', 'crud-joins'],
      estimatedHoursSaved: 20
    },
    {
      id: 'knows-web',
      question: 'Have you built a web app or API with Django, Flask or FastAPI?',
      topicId: 'django',
      phaseId: 'web-dev',
      skipIfYes: ['web-fundamentals', 'django'],
      estimatedHoursSaved: 30
    }
  ],
  faq: [
    {
      q: 'How long does it take to become a Python developer?',
      a: 'About six to seven months at 10 hours a week from zero. Basic Python takes a few weeks; most of the time goes into building projects, learning a web framework, and practising for interviews.'
    },
    {
      q: 'Django or FastAPI?',
      a: 'Django if you want to build complete websites with user accounts and an admin panel; FastAPI if you mainly want to build APIs, for example for mobile apps or AI services. Both are widely used, and the web concepts carry over.'
    },
    {
      q: 'Is Python enough to get a job?',
      a: 'Python plus SQL, Git, one web framework and decent problem-solving is enough for many junior back-end roles. For data or AI roles, continue with the Data Scientist or Agentic AI roadmap after this one.'
    },
    {
      q: 'Do I need to learn data structures and algorithms?',
      a: 'For most fresher interviews in India, yes: online assessments and coding rounds test them. You do not need competitive-programming depth, but you should solve common easy and medium problems comfortably.'
    },
    {
      q: 'Which Python version should I learn?',
      a: 'The latest stable version. The core language is the same across recent versions; new releases mostly add features and speed. Avoid tutorials written for Python 2.'
    },
    {
      q: 'How do I practise without installing anything?',
      a: 'Use the ZeroAPI Code Playground in your browser for exercises, and Google Colab for notebooks. Install Python locally once you start building projects with several files.'
    }
  ],
  related: [
    { name: '50 Python interview questions', url: '/learn/50-python-interview-questions-2026' },
    { name: 'Python 3.15 lazy imports', url: '/learn/python-315-lazy-imports' },
    { name: 'Agentic AI Developer roadmap', url: '/roadmaps/agenticai-developer' },
    { name: 'Data Scientist roadmap', url: '/roadmaps/data-scientist' }
  ],
  relatedTools: ['codePlayground', 'codeExplainer', 'mcqGenerator'],
  meta: {
    keywords: 'python developer roadmap 2026, python roadmap, learn python, django fastapi',
    ogImage: '/images/roadmaps/python-developer-roadmap.webp'
  }
};
