import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { runnableLang, playgroundLink } from "../lib/runnable";
import { highlight } from "../lib/highlight";
import { trackEvent } from "../utils";

// White or near-black text, whichever reads better on the accent colour.
function textOn(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!m) return "#fff";
  const [r, g, b] = [0, 2, 4].map((k) => { const c = parseInt(m[1].slice(k, k + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return (L + 0.05) / 0.05 > 1.05 / (L + 0.05) ? "#0a1412" : "#fff";
}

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
    fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.68rem", fontWeight: 600, lineHeight: 1,
    padding: "7px 10px", minHeight: 30, borderRadius: 7, cursor: "pointer", whiteSpace: "nowrap",
    background: "transparent", color: isDark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.65)",
    border: `1px solid ${isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)"}`,
  };

  return (
    <div style={{ margin: "24px 0" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
        {label && <div style={{ flex: "1 1 180px", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.62rem", color: accent, letterSpacing: "0.08em", textTransform: "uppercase", textAlign: "left" }}>{label}</div>}
        <div style={{ display: "flex", gap: 6, marginLeft: "auto" }}>
          <button type="button" onClick={copy} style={btn} aria-label="Copy code">{copied ? "✓ Copied" : "Copy"}</button>
          {lang && (
            <button type="button" onClick={open} title={`Open this ${LANG_NAME[lang]} code in the ZeroAPI Playground, edit it and run it`}
              style={{ ...btn, color: textOn(accent), background: accent, borderColor: accent }}>
              ▶ Run in Playground
            </button>
          )}
        </div>
      </div>
      <pre style={{ background: isDark ? "#0f1f1a" : "#0f1f1a", border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.15)"}`, borderRadius: "10px", padding: "20px", margin: 0, overflowX: "auto", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.78rem", lineHeight: 1.8, color: "#e6edf3", whiteSpace: "pre", textAlign: "left" }}>
        {html ? <code className="zc" dangerouslySetInnerHTML={{ __html: html }} /> : <code>{code}</code>}
      </pre>
    </div>
  );
}
