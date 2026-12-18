// src/data/roadmaps/agenticai-developer.js
// Rendered by src/pages/RoadmapDetail.jsx (app) and scripts/prerender.js (static HTML for search engines).
// Optional fields used by both: seoTitle, seoDescription, updated, intro[], audience, prerequisites, leftOut,
// phase.duration / phase.why / phase.project, faq[], related[]. Resource links were checked on 18 Dec 2026.

export const agenticaiDeveloperRoadmap = {
  slug: 'agenticai-developer',
  title: 'Agentic AI Developer Roadmap 2026',
  seoTitle: 'Agentic AI Roadmap 2026: Free Resources & Projects',
  description: 'A practical agentic AI roadmap: what to learn in each phase, how long it takes, free resources and one project per phase, from Python basics to agents running in production.',
  seoDescription: 'Agentic AI roadmap for 2026: 10 phases from Python to production agents, with time estimates, free resources and a project in each phase.',
  shortDesc: 'Build AI agents that use tools',
  icon: '🤖',
  category: 'Career',
  updated: '2026-12-18',
  image: '/images/roadmaps/agenticai-developer.webp',
  imageAlt: 'Agentic AI developer roadmap overview, from foundations to deploying and scaling agents',
  estimatedHours: 220,
  difficulty: 'Intermediate',
  intro: [
    'An AI agent is a program in which a language model decides the next step: it calls a tool, reads the result and repeats until the task is done. A demo agent takes an afternoon. An agent that works reliably, with the right tools, limits, memory and tests, is the real job, and that is what this roadmap prepares you for.',
    'The plan assumes about 10 hours a week, which is roughly five to six months from basic Python. If you already write Python comfortably, skip Phase 1. Every phase ends with a project, and together they make a portfolio that shows you can build agents rather than only describe them.',
  ],
  audience: 'CS students in their final years, Python developers and backend engineers who want to build applications on top of large language models.',
  prerequisites: 'Basic Python (functions, lists, dictionaries, classes), using the terminal, and Git.',
  leftOut: 'Heavy maths, training models from scratch and a long list of frameworks. You call models through an API, so you do not need to train them to build agents. If you later want to fine-tune or train models, the Generative AI and ML Engineer roadmaps cover that.',
  phases: [
    {
      title: 'Phase 1: Python for AI engineering',
      icon: '🐍',
      phaseId: 'python-foundations',
      duration: '3–4 weeks',
      why: 'Every agent is a Python program that calls APIs, waits on slow responses and parses JSON that is sometimes broken. Async code and validated data models are the two skills you will use every day.',
      topics: [
        { id: 'programming', name: 'Python you will actually use: functions, classes, type hints, virtual environments' },
        { id: 'python-ai', name: 'Async Python (asyncio), calling HTTP APIs, reading and writing JSON' },
        { id: 'typing-git', name: 'Pydantic models for validated data, plus Git and GitHub' }
      ],
      project: 'A command-line script that fetches data for 10 cities (or GitHub repos) at the same time with asyncio and validates every response with Pydantic, reporting the ones that fail.',
      resources: [
        { name: 'Official Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
        { name: "Harvard CS50's Python course (free)", url: 'https://cs50.harvard.edu/python/' },
        { name: 'Pydantic documentation', url: 'https://docs.pydantic.dev/latest/' },
        { name: 'ZeroAPI: Python Unlocked tutorial series', url: '/tutorials/python-unlocked' }
      ]
    },
    {
      title: 'Phase 2: How LLMs work and how to call them',
      icon: '💬',
      phaseId: 'llm-basics',
      duration: '2 weeks',
      why: 'You do not need the maths behind transformers, but you do need to know why a model forgets what falls outside its context window, why the same prompt gives different answers, and why tokens decide your bill.',
      topics: [
        { id: 'how-llms-work', name: 'Tokens, context windows, temperature and embeddings, and what each means for your code' },
        { id: 'openai-apis', name: 'Calling a model API: messages, system prompts, streaming, errors and rate limits' },
        { id: 'finetuning-vs-prompting', name: 'Choosing a model: cost, speed and quality; when a small model is enough' }
      ],
      project: 'A chat program for the terminal that streams replies, keeps the conversation history, counts tokens and prints the cost of every turn.',
      resources: [
        { name: '3Blue1Brown: neural networks and transformers (visual)', url: 'https://www.3blue1brown.com/topics/neural-networks' },
        { name: 'Groq API quickstart (free tier)', url: 'https://console.groq.com/docs/quickstart' },
        { name: 'ZeroAPI: why your LLM bill is high', url: '/learn/llm-bill-too-high-7-fixes' },
        { name: 'ZeroAPI: model swapping in AI engineering', url: '/learn/model-swapping-ai-engineering-2026' }
      ]
    },
    {
      title: 'Phase 3: Prompting and structured output',
      icon: '🎯',
      phaseId: 'prompting',
      duration: '1–2 weeks',
      why: "An agent's decisions are only as good as its instructions, and its tool calls only work if the model returns valid JSON. This phase is short, but every later phase depends on it.",
      topics: [
        { id: 'prompt-design', name: 'Clear instructions, examples (few-shot), roles and step-by-step reasoning' },
        { id: 'structured-output', name: 'Reliable JSON: schemas, structured outputs, validating and retrying' },
        { id: 'prompt-eval', name: 'Testing a prompt on a fixed set of examples before and after every change' }
      ],
      project: 'Extract name, email, company and intent from 30 messy emails into validated JSON. Count how many pass validation, then improve the prompt until at least 29 do.',
      resources: [
        { name: 'Prompt engineering overview (Claude docs)', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview' },
        { name: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai/' },
        { name: 'ZeroAPI: prompt architecture in 2026', url: '/learn/prompt-architecture-2026' }
      ]
    },
    {
      title: 'Phase 4: Tool calling, the core of every agent',
      icon: '🔧',
      phaseId: 'tool-calling',
      duration: '2 weeks',
      why: 'Tool calling is what turns a chatbot into an agent. Most agent bugs are really tool bugs: vague descriptions, too many parameters, or error messages the model cannot act on.',
      topics: [
        { id: 'function-calling', name: 'Function calling: JSON schemas and the request → tool → result loop' },
        { id: 'api-integrations', name: 'Designing good tools: clear names, few inputs, helpful error messages' },
        { id: 'sandboxes', name: 'Safety: confirm risky actions, set timeouts, never run model-written code outside a sandbox' }
      ],
      project: 'A study-assistant agent with three tools (search your notes folder, a calculator, and a to-do list saved in a JSON file), written with the plain API and no framework.',
      resources: [
        { name: 'Function calling guide (OpenAI)', url: 'https://developers.openai.com/api/docs/guides/function-calling' },
        { name: 'Writing effective tools for agents (Anthropic)', url: 'https://www.anthropic.com/engineering/writing-tools-for-agents' },
        { name: 'ZeroAPI: how agentic AI works, in simple Python', url: '/learn/how-agentic-ai-actually-works-simple-python' }
      ]
    },
    {
      title: 'Phase 5: Retrieval (RAG) and memory',
      icon: '🔍',
      phaseId: 'rag-memory',
      duration: '3 weeks',
      why: 'Models do not know your documents and do not remember yesterday. Retrieval gives the agent the right facts at the right moment; memory lets it carry context between sessions without stuffing everything into the prompt.',
      topics: [
        { id: 'rag-architecture', name: 'Embeddings, chunking, vector search, and adding retrieved text to the prompt' },
        { id: 'vector-dbs', name: 'Vector stores (start with Chroma or pgvector), hybrid search and re-ranking' },
        { id: 'memory-types', name: 'Agent memory: conversation history, running summaries and long-term facts' }
      ],
      project: 'Question answering over your own lecture notes or syllabus PDFs, with page citations. Then let the agent remember each user\'s weak topics between sessions.',
      resources: [
        { name: 'Sentence Transformers (embedding models)', url: 'https://sbert.net/' },
        { name: 'Chroma documentation', url: 'https://docs.trychroma.com/' },
        { name: 'pgvector: vector search in PostgreSQL', url: 'https://github.com/pgvector/pgvector' }
      ]
    },
    {
      title: 'Phase 6: Agent patterns, planning and control',
      icon: '📋',
      phaseId: 'agent-patterns',
      duration: '2 weeks',
      why: 'Most "agents" in production are mostly fixed workflows with a few decision points. Knowing the standard patterns, and when not to give the model full control, saves weeks of debugging.',
      topics: [
        { id: 'what-is-agent', name: 'Workflows vs agents: when a fixed pipeline beats an open-ended loop' },
        { id: 'task-decomposition', name: 'Patterns: ReAct, plan-then-execute, routing, evaluator–optimizer (self-check)' },
        { id: 'agent-components', name: 'Control: step limits, stopping rules, human approval, recovering from failures' }
      ],
      project: 'Rebuild the study assistant as plan-then-execute: it writes a plan, you approve it, then it runs each step with a hard limit of 10 tool calls.',
      resources: [
        { name: 'Building effective agents (Anthropic)', url: 'https://www.anthropic.com/engineering/building-effective-agents' },
        { name: 'ReAct paper: reasoning and acting in language models', url: 'https://arxiv.org/abs/2210.03629' },
        { name: 'Hugging Face AI Agents Course (free)', url: 'https://huggingface.co/learn/agents-course' }
      ]
    },
    {
      title: 'Phase 7: One framework, and MCP',
      icon: '🏗️',
      phaseId: 'frameworks',
      duration: '2–3 weeks',
      why: 'Frameworks handle state, retries and tracing for you, but only help once you understand the loop they hide. Learn one properly instead of skimming five. MCP is becoming the standard way to plug tools and data into any agent.',
      topics: [
        { id: 'langchain', name: 'Pick one framework and learn it well: LangGraph, OpenAI Agents SDK or CrewAI' },
        { id: 'mcp', name: 'Model Context Protocol (MCP): connect agents to tools and data through one standard' }
      ],
      project: 'Port your agent to one framework, and expose your notes-search tool as an MCP server that another app can use.',
      resources: [
        { name: 'LangGraph documentation', url: 'https://docs.langchain.com/oss/python/langgraph/overview' },
        { name: 'OpenAI Agents SDK (Python)', url: 'https://openai.github.io/openai-agents-python/' },
        { name: 'CrewAI documentation', url: 'https://docs.crewai.com/' },
        { name: 'What is the Model Context Protocol?', url: 'https://modelcontextprotocol.io/docs/getting-started/intro' }
      ]
    },
    {
      title: 'Phase 8: Multi-agent systems, used sparingly',
      icon: '👥',
      phaseId: 'multi-agent',
      duration: '1–2 weeks',
      why: 'Splitting work across several agents can help with broad tasks that run in parallel, but every extra agent adds cost, delay and new ways to fail. Learn the patterns, then use them only when one agent clearly is not enough.',
      topics: [
        { id: 'agent-communication', name: 'Supervisor–worker and hand-off patterns' },
        { id: 'debate-collaboration', name: 'When several agents help (parallel research) and when they only multiply cost and errors' }
      ],
      project: 'A research assistant: a supervisor splits a question into three parts, three workers search in parallel, and the supervisor writes a cited summary. Compare its cost and quality with a single agent doing the same task.',
      resources: [
        { name: 'How Anthropic built its multi-agent research system', url: 'https://www.anthropic.com/engineering/multi-agent-research-system' },
        { name: 'Hand-offs in the OpenAI Agents SDK', url: 'https://openai.github.io/openai-agents-python/handoffs/' }
      ]
    },
    {
      title: 'Phase 9: Evaluation, security and observability',
      icon: '🛡️',
      phaseId: 'evaluation',
      duration: '2 weeks',
      why: 'Without evaluations you cannot tell whether a change made the agent better or worse. Without tracing you cannot see why it took 40 steps. This separates demos from products, and interviewers ask about it.',
      topics: [
        { id: 'agent-eval', name: 'Evals: a test set of real tasks, pass/fail checks, and LLM-as-judge used with care' },
        { id: 'safety-alignment', name: 'Security: prompt injection, data leaks and over-broad permissions (OWASP LLM Top 10)' },
        { id: 'monitoring-observability', name: 'Tracing every model and tool call; tracking cost and latency per task' }
      ],
      project: 'Write 25 test tasks with expected outcomes, run them after every change, and add tracing so you can see the cost and number of steps for each task.',
      resources: [
        { name: 'Your AI product needs evals (Hamel Husain)', url: 'https://hamel.dev/blog/posts/evals/' },
        { name: 'OWASP Top 10 for LLM applications', url: 'https://genai.owasp.org/llm-top-10/' },
        { name: 'Langfuse: open-source tracing and evals', url: 'https://langfuse.com/docs' },
        { name: 'Ragas: evaluation library', url: 'https://docs.ragas.io/' }
      ]
    },
    {
      title: 'Phase 10: Deploy and run it for real users',
      icon: '🚀',
      phaseId: 'deploy-operate',
      duration: '2 weeks',
      why: 'An agent nobody can use is not a portfolio piece. Deploying it forces you to handle slow responses, provider outages and a bill that grows with every user.',
      topics: [
        { id: 'deployment-api', name: 'Serve the agent as an API with FastAPI and stream its responses' },
        { id: 'building-agents', name: 'Package it with Docker; handle secrets, timeouts, retries and rate limits' },
        { id: 'cost-control', name: 'Control cost: caching, smaller models for easy steps, token budgets per user' }
      ],
      project: 'Deploy your best agent as a FastAPI service in Docker on a free hosting tier, with a daily limit per user, and a README that shows its eval results and cost per task.',
      resources: [
        { name: 'FastAPI tutorial', url: 'https://fastapi.tiangolo.com/tutorial/' },
        { name: 'Docker: get started', url: 'https://docs.docker.com/get-started/' },
        { name: 'ZeroAPI: caching, retries and rate limits', url: '/learn/resilience-caching-retries-rate-limits' },
        { name: 'ZeroAPI: Docker and Kubernetes mistakes in production', url: '/learn/docker-kubernetes-production-mistakes' }
      ]
    }
  ],
  dependencies: [
    { from: 'programming', to: 'python-ai', label: 'required for' },
    { from: 'python-ai', to: 'openai-apis', label: 'required for' },
    { from: 'typing-git', to: 'structured-output', label: 'required for' },
    { from: 'how-llms-work', to: 'openai-apis', label: 'required for' },
    { from: 'how-llms-work', to: 'finetuning-vs-prompting', label: 'required for' },
    { from: 'openai-apis', to: 'prompt-design', label: 'required for' },
    { from: 'prompt-design', to: 'structured-output', label: 'required for' },
    { from: 'structured-output', to: 'prompt-eval', label: 'helps with' },
    { from: 'structured-output', to: 'function-calling', label: 'required for' },
    { from: 'function-calling', to: 'api-integrations', label: 'required for' },
    { from: 'api-integrations', to: 'sandboxes', label: 'required for' },
    { from: 'how-llms-work', to: 'rag-architecture', label: 'required for' },
    { from: 'rag-architecture', to: 'vector-dbs', label: 'required for' },
    { from: 'vector-dbs', to: 'memory-types', label: 'helps with' },
    { from: 'function-calling', to: 'what-is-agent', label: 'required for' },
    { from: 'what-is-agent', to: 'task-decomposition', label: 'required for' },
    { from: 'task-decomposition', to: 'agent-components', label: 'required for' },
    { from: 'agent-components', to: 'langchain', label: 'required for' },
    { from: 'function-calling', to: 'mcp', label: 'required for' },
    { from: 'langchain', to: 'agent-communication', label: 'required for' },
    { from: 'agent-communication', to: 'debate-collaboration', label: 'required for' },
    { from: 'prompt-eval', to: 'agent-eval', label: 'required for' },
    { from: 'sandboxes', to: 'safety-alignment', label: 'required for' },
    { from: 'agent-eval', to: 'monitoring-observability', label: 'helps with' },
    { from: 'langchain', to: 'deployment-api', label: 'required for' },
    { from: 'deployment-api', to: 'building-agents', label: 'required for' },
    { from: 'building-agents', to: 'cost-control', label: 'required for' },
    { from: 'monitoring-observability', to: 'cost-control', label: 'helps with' }
  ],
  assessment: [
    {
      id: 'knows-python-advanced',
      question: 'Have you written async Python that calls APIs and validates the JSON it gets back?',
      topicId: 'python-ai',
      phaseId: 'python-foundations',
      skipIfYes: ['programming', 'python-ai', 'typing-git'],
      estimatedHoursSaved: 35
    },
    {
      id: 'knows-llms',
      question: 'Have you built an app that calls an LLM API and returns structured (JSON) output?',
      topicId: 'openai-apis',
      phaseId: 'llm-basics',
      skipIfYes: ['how-llms-work', 'finetuning-vs-prompting', 'openai-apis', 'prompt-design', 'structured-output'],
      estimatedHoursSaved: 30
    },
    {
      id: 'knows-rag',
      question: 'Have you built a RAG system with embeddings and a vector database?',
      topicId: 'rag-architecture',
      phaseId: 'rag-memory',
      skipIfYes: ['rag-architecture', 'vector-dbs'],
      estimatedHoursSaved: 20
    },
    {
      id: 'knows-agents',
      question: 'Have you built an agent that calls tools in a loop (with or without a framework)?',
      topicId: 'function-calling',
      phaseId: 'tool-calling',
      skipIfYes: ['function-calling', 'api-integrations', 'what-is-agent', 'task-decomposition'],
      estimatedHoursSaved: 30
    }
  ],
  faq: [
    {
      q: 'How long does it take to become an agentic AI developer?',
      a: 'About five to six months at 10 hours a week if you start from basic Python, or three to four months if you already build backend applications in Python. The projects take longer than the reading, so plan time for them.'
    },
    {
      q: 'Do I need machine learning or advanced maths to build AI agents?',
      a: 'No. You call models through an API, so you do not train them. Basic statistics helps when you evaluate results. If you later want to fine-tune or train models, follow the Generative AI or ML Engineer roadmap.'
    },
    {
      q: 'Which agent framework should I learn first?',
      a: 'None at first. Build one agent with the plain API so you understand the loop of model, tool call and result. Then pick one framework: LangGraph if you want explicit control over every step, the OpenAI Agents SDK for a lighter setup, or CrewAI for role-based teams of agents. Frameworks change quickly; the concepts do not.'
    },
    {
      q: 'Do I need a paid API key to learn?',
      a: 'No. Some providers, Groq among them, offer free tiers, and Ollama runs open models on your own laptop. Larger paid models are better at complex tool use, so test your agent on one before an important demo.'
    },
    {
      q: 'What is the difference between agentic AI and generative AI?',
      a: 'Generative AI produces content such as text, images or code. Agentic AI uses a generative model to decide and act: it calls tools, reads the results and chooses the next step. Every agent uses generative AI, but not every generative AI app is an agent.'
    },
    {
      q: 'What jobs use these skills?',
      a: 'Titles vary: AI engineer, LLM engineer, applied AI engineer, or backend engineer on an AI team. Employers look for evidence, so a deployed project with evaluation results and cost numbers counts for more than a certificate.'
    }
  ],
  related: [
    { name: 'The no-nonsense roadmap to learning agentic AI (article)', url: '/learn/agentic-ai-roadmap-from-zero-to-production' },
    { name: 'How agentic AI actually works, in simple Python', url: '/learn/how-agentic-ai-actually-works-simple-python' },
    { name: 'Generative AI Engineer roadmap', url: '/roadmaps/genai-developer' },
    { name: 'ML Engineer roadmap', url: '/roadmaps/ml-engineer' }
  ],
  relatedTools: ['codePlayground', 'codeExplainer', 'mockInterview'],
  meta: {
    keywords: 'agentic ai roadmap, agentic ai developer roadmap 2026, ai agent roadmap, ai engineer roadmap, tool calling, mcp, langgraph',
    ogImage: '/images/roadmaps/agenticai-developer.webp'
  }
};
