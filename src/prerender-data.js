// src/prerender-data.js
// Build-time only. Vite compiles this (npm run build → "vite build --ssr") so that
// scripts/prerender.js can read the site's REAL content — the same BLOG_POSTS array the
// site uses — instead of a hand-typed copy that drifts out of date.
export { BLOG_POSTS } from './Blog.jsx';
export * as PRIVACY from './data/privacyContent.js';
export * as ABOUT from './data/aboutContent.js';
export { CHALLENGE_CATEGORIES as BREAKIT } from './data/breakitChallenges.js';
export { TOOL_PAGES } from './data/toolPages.js';
export { TUTORIAL_SERIES } from './data/tutorialIndex.js';
export { ROADMAPS } from './data/roadmaps/index.js';
