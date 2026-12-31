// src/lazyPages.jsx — code splitting for pages and heavy tools.
//
// Before: the whole site (91 posts, 62 challenges, every tool) shipped as ONE 3.4 MB JavaScript file,
// downloaded on every page. Now each page and heavy tool is its own file, loaded when needed.
//
// lazyPage() returns a component that renders the real page directly once its file is loaded, and
// React.lazy (with Suspense) the first time. main.jsx calls preloadForPath() BEFORE the first render,
// so the page you land on is already loaded: the prerendered HTML is swapped for the live page
// without a blank flash in between.

import { lazy } from 'react';

function lazyPage(loader, pick = (m) => m.default) {
  let Loaded = null;
  let pending = null;
  const load = () => {
    if (!pending) pending = loader().then((m) => { Loaded = pick(m); return Loaded; });
    return pending;
  };
  const Lazy = lazy(() => load().then((C) => ({ default: C })));
  function Page(props) {
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />;
  }
  Page.preload = load;
  return Page;
}

// ── Pages ─────────────────────────────────────────────────────
const blog = () => import('./Blog');
export const BlogList        = lazyPage(blog, (m) => m.BlogList);
export const BlogPost        = lazyPage(blog, (m) => m.BlogPost);
export const Privacy         = lazyPage(() => import('./pages/Privacy'));
export const Contact         = lazyPage(() => import('./pages/Contact'));
export const About           = lazyPage(() => import('./pages/About'));
export const AcademicCollaboration = lazyPage(() => import('./pages/AcademicCollaboration'));
export const BreakIt         = lazyPage(() => import('./pages/BreakIt'));
export const BreakItChallenge = lazyPage(() => import('./pages/BreakItChallenge'));
export const RoadmapList     = lazyPage(() => import('./pages/RoadmapList'));
export const RoadmapDetail   = lazyPage(() => import('./pages/RoadmapDetail'));
export const TutorialList    = lazyPage(() => import('./pages/TutorialList.jsx'));
export const TutorialSeries  = lazyPage(() => import('./pages/TutorialSeries.jsx'));
export const TutorialPost    = lazyPage(() => import('./pages/TutorialPost.jsx'));
export const ToolDetailView  = lazyPage(() => import('./pages/ToolDetailView'));
export const DriveDay        = lazyPage(() => import('./pages/DriveDay'));
export const DriveTopic      = lazyPage(() => import('./pages/DriveTopic'));
const errors = () => import('./pages/ErrorDoctor');
export const ErrorHub        = lazyPage(errors, (m) => m.ErrorHub);
export const ErrorPage       = lazyPage(errors, (m) => m.ErrorPage);
export const VirtualLabs     = lazyPage(() => import('./pages/VirtualLabs'));
export const SubjectLab      = lazyPage(() => import('./pages/SubjectLab'));
export const LabChecks       = lazyPage(() => import('./pages/LabChecks'));
export const LabPrograms     = lazyPage(() => import('./pages/LabPrograms'));

// ── Heavy tools (homepage panels + tool pages) ────────────────
export const CodePlayground    = lazyPage(() => import('./components/CodePlayground'));
export const MCQPanel          = lazyPage(() => import('./components/MCQPanel'));
export const UploadTool        = lazyPage(() => import('./components/UploadTool'));
export const ResumeBuilderTool = lazyPage(() => import('./components/ResumeBuilderTool'));
export const LabLens           = lazyPage(() => import('./components/LabLens'));
export const RegexTool         = lazyPage(() => import('./components/RegexTool'));
export const CitationFormatter = lazyPage(() => import('./components/CitationFormatter'));

/** Load the page for this address before the first render (called from main.jsx). */
export function preloadForPath(pathname) {
  const p = pathname.replace(/\/+$/, '') || '/';
  const jobs = [];
  if (p === '/learn') jobs.push(BlogList.preload());
  else if (p.startsWith('/learn/')) {
    jobs.push(BlogPost.preload());
    jobs.push(blog().then((m) => m.preloadPost(decodeURIComponent(p.slice('/learn/'.length)))));
  }
  else if (p === '/privacy') jobs.push(Privacy.preload());
  else if (p === '/contact') jobs.push(Contact.preload());
  else if (p === '/about') jobs.push(About.preload());
  else if (p === '/academic-collaboration') jobs.push(AcademicCollaboration.preload());
  else if (p === '/breakit') jobs.push(BreakIt.preload());
  else if (p.startsWith('/breakit/')) jobs.push(BreakItChallenge.preload());
  else if (p === '/roadmaps') jobs.push(RoadmapList.preload());
  else if (p.startsWith('/roadmaps/')) jobs.push(RoadmapDetail.preload());
  else if (p === '/tutorials') jobs.push(TutorialList.preload());
  else if (/^\/tutorials\/[^/]+$/.test(p)) jobs.push(TutorialSeries.preload());
  else if (p.startsWith('/tutorials/')) {
    const [, , seriesSlug, partSlug] = p.split('/');
    jobs.push(TutorialPost.preload());
    jobs.push(import('./pages/TutorialPost.jsx').then((m) => m.preloadPart(seriesSlug, partSlug)));
  }
  else if (p.startsWith('/tools/')) jobs.push(ToolDetailView.preload());
  else if (p === '/playground') jobs.push(CodePlayground.preload());
  else if (p === '/virtual-labs') jobs.push(VirtualLabs.preload());
  else if (p === '/virtual-labs/how-they-are-checked') jobs.push(LabChecks.preload());
  else if (p.startsWith('/virtual-labs/')) jobs.push(SubjectLab.preload());
  else if (p === '/lab-programs' || p.startsWith('/lab-programs/')) jobs.push(LabPrograms.preload());
  else if (p === '/drive-day') jobs.push(DriveDay.preload());
  else if (p.startsWith('/drive-day/')) jobs.push(DriveTopic.preload());
  else if (p === '/errors') jobs.push(ErrorHub.preload());
  else if (p.startsWith('/errors/')) jobs.push(ErrorPage.preload());
  // Never block the first render for more than 4 s, even on a very slow connection.
  return Promise.race([Promise.allSettled(jobs), new Promise((r) => setTimeout(r, 4000))]);
}

export const HomeCode = lazyPage(() => import('./components/HomeCode'));
export const AnalyticsDashboard = lazyPage(() => import('./components/SiteStats'));
