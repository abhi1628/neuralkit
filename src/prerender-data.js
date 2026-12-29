// src/prerender-data.js
// Build-time only. Vite compiles this (npm run build → "vite build --ssr") so that
// scripts/prerender.js can read the site's REAL content — the same BLOG_POSTS array the
// site uses — instead of a hand-typed copy that drifts out of date.
import { POST_ORDER } from './data/postOrder.js';

// Every article with its full text, in list order (newest first). Built-time only, so loading
// them all at once is fine here.
const POST_MODULES = import.meta.glob('./posts/*.js', { eager: true });
const BY_SLUG = new Map(Object.values(POST_MODULES).map((m) => [m.default?.slug, m.default]));
export const BLOG_POSTS = POST_ORDER.map((slug) => BY_SLUG.get(slug)).filter(Boolean);
export * as PRIVACY from './data/privacyContent.js';
export * as ABOUT from './data/aboutContent.js';
export { CHALLENGE_CATEGORIES as BREAKIT } from './data/breakitChallenges.js';
export { TOOL_PAGES } from './data/toolPages.js';
export { TUTORIAL_SERIES } from './data/tutorialIndex.js';
export { ROADMAPS } from './data/roadmaps/index.js';
export { ERRORS, LANGS as ERROR_LANGS, SETUP as ERROR_TABLES } from './data/errors/index.js';
export { default as ERROR_RUNS } from './data/errors/runs.json';
export { checkedWith, TITLE as errorTitle } from './data/errors/facts.js';
export { meaning as errorMeaning, reasons as errorReasons } from './lib/errorDoctor.js';
export { TOPICS as DRIVE_TOPICS, CORE as DRIVE_CORE, ELEC as DRIVE_ELEC, makeQuestion, MAKERS as DRIVE_MAKERS } from './lib/drive/make.js';
export { TOPIC_TEXT, CODING_TEXT } from './data/drive/topics.js';
export { PROBLEMS as DRIVE_PROBLEMS, solution as driveSolution } from './data/drive/coding.js';
export { default as DRIVE_ANSWERS } from './data/drive/answers.json';
export { show as driveShow, showResult as driveResult } from './lib/drive/run.js';
export { LAB_LANGUAGES } from './data/labPrograms.js';
export { CHECKS, CHECK_PAGE } from './data/labChecks.js';
export { TEXT as VLAB_TEXT, VLABS, SUBJECT_PAGES } from './data/virtualLabs.js';
