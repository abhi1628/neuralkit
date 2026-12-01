// src/data/authorKnowledge.js
// EDIT THIS FILE. It is what AskAuthor is allowed to recommend. Nothing outside this list is ever
// presented as "from your books". Add one entry per book / tutorial / series.
//   id      unique short id
//   title   exact title
//   kind    'book' | 'tutorial' | 'video'
//   url     public link (Amazon / your tutorial page / YouTube). Leave '' if none yet.
//   topics  keywords learners might ask about (used for matching)
//   summary 1–2 sentences describing what it ACTUALLY covers. The AI may repeat only this.
export const AUTHOR_KNOWLEDGE = [
  {
    id: 'agentic-ai-systems',
    title: 'Agentic AI Systems: Design & Engineering',
    kind: 'book',
    url: '',
    topics: ['agent', 'agents', 'agentic', 'tool use', 'tool calling', 'planning', 'langgraph', 'multi-agent', 'autonomous'],
    summary: 'A book on designing and engineering agentic AI systems: how agents use tools, plan, and are built in practice.',
  },
  {
    id: 'llm-cost-optimization',
    title: 'LLM Cost Optimization: Why Your AI Bill Is So High (And How to Fix It)',
    kind: 'book',
    url: '',
    topics: ['cost', 'costs', 'expensive', 'tokens', 'pricing', 'bill', 'caching', 'optimization', 'optimize', 'reduce'],
    summary: 'A practical guide to understanding and reducing the cost of running LLM applications in production.',
  },
  {
    id: 'oop-cpp-mastery',
    title: 'OOP in C++: The Exam Mastery Series',
    kind: 'tutorial',
    url: 'https://zeroapi.in/tutorials/oop-cpp-mastery', // check this path matches your tutorial URL
    topics: ['c++', 'cpp', 'oop', 'classes', 'inheritance', 'polymorphism', 'exam'],
    summary: 'A tutorial series on object-oriented programming in C++ aimed at exam preparation.',
  },
];
