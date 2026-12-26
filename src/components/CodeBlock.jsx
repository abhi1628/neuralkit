import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { runnableLang, playgroundLink } from "../lib/runnable";
import { highlight } from "../lib/highlight";
import { trackEvent } from "../utils";

const LANG_NAME = { python: "Python", c: "C", cpp: "C++", java: "Java", javascript: "JavaScript", typescript: "TypeScript" };

/* Article / tutorial code block: label, Copy, and "Open in Playground" when the code is a program we can run. */
export default function CodeBlock({ code, label, accent, isDark, lang: forcedLang, stdin = "" }) {
  const navigate = useNavigate();
  const lang = useMemo(() => forcedLang || runnableLang(code, label), [forcedLang, code, label]);
  const html = useMemo(() => (lang ? highlight(code, lang) : null), [lang, code]);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard blocked */ }
  };
  const open = async () => {
    trackEvent("code_block_open_playground", { language: lang, label: (label || "").slice(0, 80) });
    navigate(await playgroundLink({ lang, code, stdin }));
  };

  const btn = {
    fontFamily: 'inherit', fontSize: "0.82rem", fontWeight: 600, lineHeight: 1,
    padding: "7px 10px", minHeight: 30, borderRadius: 4, cursor: "pointer", whiteSpace: "nowrap",
    background: "transparent", color: "var(--text-secondary)",
    border: `1px solid var(--border-medium)`,
  };

  return (
    <div style={{ margin: "24px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        {label && <div style={{ flex: "1 1 180px", fontFamily: 'inherit', fontSize: "0.82rem", color: 'var(--text-primary)', fontWeight: 600, letterSpacing: 0, textTransform: 'none', textAlign: "left" }}>{label}</div>}
        <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
          <button type="button" onClick={copy} style={btn} aria-label="Copy code">{copied ? "✓ Copied" : "Copy"}</button>
          {lang && (
            <button type="button" onClick={open} title={`Open this ${LANG_NAME[lang]} code in the ZeroAPI Playground, edit it and run it`}
              style={{ ...btn, color: 'var(--bg-primary)', background: 'var(--shelf)', borderColor: 'var(--shelf)' }}>
              ▶ Run in Playground
            </button>
          )}
        </div>
      </div>
      <pre tabIndex={0} style={{ background: "#0f1f1a", border: `1px solid var(--border-medium)`, borderRadius: "4px", padding: "20px", margin: 0, overflowX: "auto", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.86rem", lineHeight: 1.8, color: "#e6edf3", whiteSpace: "pre", textAlign: "left" }}>
        {html ? <code className="zc" dangerouslySetInnerHTML={{ __html: html }} /> : <code>{code}</code>}
      </pre>
    </div>
  );
}
