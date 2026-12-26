// src/appStyles.js
// One palette for the whole site. To change the accent colour, edit --accent / --accent-hover
// (and the matching rgba() values in --accent-light / --border-*) in BOTH theme blocks below.
// Fonts are loaded from index.html (IBM Plex Sans + IBM Plex Mono).
const appStyles = `
  :root {
    color-scheme: light;
    --bg-primary: #f5f7fc; --bg-secondary: #ffffff; --bg-tertiary: #e9eef8;
    --bg-elevated: #ffffff; --bg-code: #0f1833;
    --text-primary: #0d1430; --text-secondary: #36405c; --text-muted: #57607c; --text-inverse: #ffffff;
    --accent: #1746a2; --accent-hover: #0f337c; --on-accent: #ffffff;
    --accent-light: #e8eefb; --accent-glow: rgba(27,79,160,0.15);
    --highlight: #7a5200; --highlight-bg: #fff0c2; /* gold, for badges, ratings and "new" tags — use sparingly */
    --border-subtle: #e6e9f2; --border-medium: #d8ddeb; --border-strong: #bac3d8;
    --nav-bg: rgba(245,247,252,0.94);
    --error: #b42318; --error-bg: rgba(180,35,24,0.07); --warning: #8a5a00; --success: #067647;
    --gradient: var(--accent);
    --gradient-text: var(--accent);
    --glow: none;
    --font-sans: 'IBM Plex Sans', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    --font-mono: 'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace;
  }
  [data-theme="dark"] {
    color-scheme: dark;
    --bg-primary: #0a1024; --bg-secondary: #111937; --bg-tertiary: #1a2449;
    --bg-elevated: #1a2449; --bg-code: #0f1833;
    --text-primary: #e8ecf7; --text-secondary: #c2cae0; --text-muted: #98a3c2; --text-inverse: #0a1024;
    --accent: #ffc933; --accent-hover: #ffdc7a; --on-accent: #1d1500;
    --accent-light: rgba(130,170,255,0.12); --accent-glow: rgba(130,170,255,0.2);
    --highlight: #ffc933; --highlight-bg: rgba(255,201,51,0.14);
    --border-subtle: #182145; --border-medium: #243060; --border-strong: #3a4980;
    --nav-bg: rgba(10,16,36,0.94);
    --error: #f97066; --error-bg: rgba(249,112,102,0.1); --warning: #fb923c; --success: #47cd89;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    transition: background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  }
  html, body {
    width: 100%;
    min-height: 100vh;
    background: var(--bg-primary);
    color: var(--text-primary);
    font-family: var(--font-sans);
    overflow-x: hidden;
    transition: background-color 0.3s ease;
  }
  button, input, textarea, select { font-family: inherit; }
  #root { width: 100%; }

  @keyframes spin   { to { transform: rotate(360deg); } }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse  { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg-primary); }
  ::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 3px; }

  :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  /* ── Buttons ───────────────────────────────────────────── */
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border-radius: 4px; padding: 12px 20px; font-size: 0.95rem; font-weight: 600; cursor: pointer; white-space: nowrap; border: 1px solid transparent; text-decoration: none; }
  .btn-sm { padding: 8px 14px; font-size: 0.82rem; }
  .btn-primary { background: var(--cta); color: #fff; }
  .btn-primary:hover { background: var(--cta-hover); }
  .btn-secondary { background: transparent; color: var(--text-primary); border-color: var(--border-strong); }
  .btn-secondary:hover { border-color: var(--accent); color: var(--accent); }

  /* The menu, the homepage and the footer are in src/site.css */
  .icon-btn { background: transparent; border: 1px solid var(--border-medium); border-radius: 4px; width: 36px; height: 36px; cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--text-secondary); flex-shrink: 0; }
  .icon-btn:hover { border-color: var(--accent); color: var(--accent); }

  /* ── Section headings (shared) ─────────────────────────── */
  .section-head { margin-bottom: 28px; text-align: left; }
  .section-kicker { font-size: 0.8rem; font-weight: 600; color: var(--accent); margin-bottom: 8px; }
  .section-title { font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 700; letter-spacing: -0.015em; line-height: 1.2; color: var(--text-primary); }
  .section-sub { margin-top: 8px; font-size: 0.95rem; line-height: 1.6; color: var(--text-muted); max-width: 62ch; }
  .panel { background: var(--bg-secondary); border: 1px solid var(--border-medium); border-radius: 4px; }

  .spinner { display: inline-block; width: 14px; height: 14px; border: 2px solid var(--border-strong); border-top: 2px solid var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite; vertical-align: middle; }

  .try-example-btn { display: inline-flex; align-items: center; gap: 6px; background: transparent; border: 1px solid var(--border-strong); border-radius: 4px; padding: 6px 12px; color: var(--text-secondary); font-size: 0.78rem; font-weight: 500; cursor: pointer; margin-bottom: 12px; transition: all 0.2s; }
  .try-example-btn:hover { border-color: var(--accent); color: var(--accent); }

  .scroll-to-top { position: fixed; bottom: 60px; right: 24px; z-index: 99; width: 44px; height: 44px; border-radius: 50%; background: var(--bg-secondary); border: 1px solid var(--border-strong); color: var(--text-primary); font-size: 1.1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s; animation: fadeUp 0.3s ease; }
  .scroll-to-top:hover { border-color: var(--accent); color: var(--accent); }

  .input-label { display: block; font-size: 0.82rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px; }

  .tool-textarea { width: 100%; background: var(--bg-secondary); border: 1px solid var(--border-medium); border-radius: 4px; padding: 14px 16px; color: var(--text-primary); font-family: var(--font-mono); font-size: 0.82rem; line-height: 1.7; resize: vertical; outline: none; box-sizing: border-box; transition: border 0.2s; }
  .tool-textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow); }
  .tool-textarea-error { border-color: var(--error) !important; }

  .run-btn { background: var(--cta); border: none; border-radius: 4px; padding: 13px 24px; color: #fff; font-size: 0.92rem; font-weight: 600; cursor: pointer; transition: background-color 0.2s; display: flex; align-items: center; gap: 10px; justify-content: center; }
  .run-btn:hover { background: var(--cta-hover); }
  .run-btn-disabled { background: var(--bg-tertiary) !important; color: var(--text-muted) !important; cursor: not-allowed !important; box-shadow: none !important; transform: none !important; }

  .error-box { background: var(--error-bg); border: 1px solid var(--error); border-radius: 4px; padding: 14px; color: var(--error); font-size: 0.85rem; }

  .output-panel { background: var(--bg-secondary); border: 1px solid var(--border-medium); border-radius: 4px; padding: 24px 28px; }

  .output-header { font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border-subtle); }
  .output-header-mcq { font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 16px; }

  .action-btn { display: flex; align-items: center; gap: 6px; background: var(--bg-elevated); border: 1px solid var(--border-medium); border-radius: 4px; padding: 8px 14px; color: var(--text-secondary); font-size: 0.78rem; font-weight: 500; cursor: pointer; transition: all 0.2s; }
  .action-btn-success { background: var(--accent-light); border-color: var(--accent); color: var(--accent); }
  .action-btn:hover { border-color: var(--accent); color: var(--accent); }

  .mcq-block { background: var(--bg-secondary); border: 1px solid var(--border-medium); border-radius: 4px; padding: 20px; margin-bottom: 16px; }
  .mcq-label { font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent); margin-bottom: 10px; }
  .mcq-question { font-weight: 600; color: var(--text-primary); font-size: 0.95rem; line-height: 1.6; margin-bottom: 14px; text-align: left; }
  .mcq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 14px; }
  .mcq-option { background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: 4px; padding: 10px 12px; font-size: 0.85rem; color: var(--text-secondary); text-align: left; }
  .mcq-answer { background: var(--accent-light); border: 1px solid var(--accent); border-radius: 4px; padding: 10px 14px; font-size: 0.85rem; color: var(--accent); margin-bottom: 8px; }
  .mcq-explanation { font-size: 0.85rem; color: var(--text-muted); line-height: 1.6; }

  .upload-zone { border: 2px dashed var(--border-strong); border-radius: 4px; padding: 36px 20px; text-align: center; cursor: pointer; transition: all 0.2s; }
  .upload-zone:hover { border-color: var(--accent); background: var(--accent-light); }

  .upload-hint { margin-top: -10px; font-size: 0.75rem; color: var(--warning); text-align: center; }

  .share-score-btn { font-size: 0.75rem; background: transparent; border: 1px solid var(--border-strong); border-radius: 4px; padding: 3px 12px; color: var(--text-secondary); cursor: pointer; transition: all 0.2s; }
  .share-score-btn:hover { border-color: var(--accent); color: var(--accent); }

  .new-question-btn { background: transparent; border: 1px solid var(--border-strong); border-radius: 4px; padding: 9px 18px; color: var(--text-primary); font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: all 0.2s; }
  .new-question-btn:hover { border-color: var(--accent); color: var(--accent); }

  .text-link { background: none; border: none; color: var(--accent); cursor: pointer; text-decoration: underline; }
  .code-editor { background: #0f1833; color: #e8ecf7; }

  /* Kept for any component still using the old class name */
  .tool-card-inactive { background: var(--bg-secondary) !important; border-color: var(--border-medium) !important; }
  .tool-card-inactive:hover { border-color: var(--accent) !important; }

  @media (max-width: 768px) {
    .tool-panel { padding: 20px !important; }
    .mcq-grid { grid-template-columns: 1fr !important; }
    .mcq-question { font-size: 0.9rem !important; }
    #playground { padding: 56px 16px !important; }
    .about-section { padding: 56px 16px !important; }
    .footer-inner { flex-direction: column !important; align-items: center !important; text-align: center !important; gap: 16px !important; }
    footer { padding: 28px 16px !important; }
  }

  /* ── Zer0 Chatbot Styles ─────────────────────────────────────── */
  @keyframes zer0Pulse {
    0%, 100% { opacity: 0.4; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.2); }
  }
  @keyframes zer0SlideUp {
    from { opacity: 0; transform: translateY(20px) scale(0.95); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes zer0FadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes zer0Typing {
    0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
    40% { opacity: 1; transform: scale(1); }
  }
  @keyframes zer0Shimmer {
    0% { left: -100%; }
    100% { left: 100%; }
  }
  .zer0-chat-window {
    animation: zer0SlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .zer0-chat-window .zer0-typing-dot {
    animation: zer0Typing 1.4s infinite;
  }
  .zer0-chat-window .zer0-typing-dot:nth-child(2) {
    animation-delay: 0.2s;
  }
  .zer0-chat-window .zer0-typing-dot:nth-child(3) {
    animation-delay: 0.4s;
  }
  .zer0-follow-up-chip {
    animation: zer0FadeIn 0.4s ease forwards;
  }
  .zer0-follow-up-chip:nth-child(1) { animation-delay: 0.05s; }
  .zer0-follow-up-chip:nth-child(2) { animation-delay: 0.1s; }
  .zer0-follow-up-chip:nth-child(3) { animation-delay: 0.15s; }
  .zer0-quick-reply::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(27,79,160,0.05), transparent);
    transition: left 0.5s;
  }
  .zer0-quick-reply:hover::before {
    left: 100%;
  }
  [data-theme="dark"] .zer0-quick-reply::before {
    background: linear-gradient(90deg, transparent, rgba(130,170,255,0.08), transparent);
  }
  @media (max-width: 768px) {
    .zer0-chat-window {
      border-radius: 0 !important;
      width: 100% !important;
      max-height: 100vh !important;
      bottom: 0 !important;
      right: 0 !important;
    }
    .scroll-to-top {
      bottom: 90px !important;
    }
    .zer0-chat-open ~ .scroll-to-top,
    .zer0-chat-window ~ .scroll-to-top {
      display: none !important;
    }
  }
  @media (min-width: 769px) {
    .scroll-to-top {
      bottom: 90px !important;
    }
  }
  .zer0-chat-window ::-webkit-scrollbar {
    width: 4px;
  }
  .zer0-chat-window ::-webkit-scrollbar-track {
    background: transparent;
  }
  .zer0-chat-window ::-webkit-scrollbar-thumb {
    background: var(--border-medium);
    border-radius: 2px;
  }
  .zer0-chat-window ::-webkit-scrollbar-thumb:hover {
    background: var(--accent);
  }
  .zer0-chat-window pre {
    color: #e8ecf7;
  }
  .zer0-chat-window code {
    font-family: var(--font-mono);
  }
  .zer0-chat-window,
  .zer0-trigger-btn {
    z-index: 9999 !important;
  }
  .zer0-trigger-btn.has-notification {
    animation: zer0Pulse 2s infinite;
  }
  .zer0-follow-ups {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-left: 36px;
    margin-top: 4px;
  }
  .zer0-limit-card {
    padding: 14px 16px;
    border-radius: 4px;
    text-align: center;
    animation: zer0FadeIn 0.3s ease;
  }
  [data-theme="dark"] .zer0-limit-card {
    background: rgba(239,68,68,0.08);
    border: 1px solid rgba(239,68,68,0.2);
  }
  [data-theme="light"] .zer0-limit-card {
    background: rgba(239,68,68,0.04);
    border: 1px solid rgba(239,68,68,0.12);
  }
`;

export default appStyles;
