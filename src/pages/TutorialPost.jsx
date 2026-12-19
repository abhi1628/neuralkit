import React, { Fragment, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CodeBlock from "../components/CodeBlock";
import mlSeriesData from "../posts/ml-foundations-series";
import pythonSeriesData from "../posts/python-unlocked-series";
import oopCppSeriesData from "../posts/oop-cpp-mastery-series";
import mlExamSeriesData from "../posts/ml-exam-mastery-series";
import { calloutColor, checklistText } from "../lib/contentUi";
import AdSlot from "../components/AdSlot";
import PageFeedback from "../components/PageFeedback";

// Each chapter is its own file, downloaded only when opened (was: all ~45 chapters in one 1.7 MB file).
const CONTENT_MAP = {
  "ml-foundations": {
    "part-1-linear-algebra": () => import("../posts/ml-foundations-part-1"),
    "part-2-calculus-optimization": () => import("../posts/ml-foundations-part-2"),
    "part-3-probability-information": () => import("../posts/ml-foundations-part-3"),
    "part-4-ml-pipeline": () => import("../posts/ml-foundations-part-4")
  },
  "python-unlocked": {
    "part-1-philosophy-origin": () => import("../posts/python-unlocked-part-1"),
    "part-2-environment-craft": () => import("../posts/python-unlocked-part-2"),
    "part-3-hello-world-anatomy": () => import("../posts/python-unlocked-part-3"),
    "part-4-variables-memory": () => import("../posts/python-unlocked-part-4"),
    "part-5-numbers-math": () => import("../posts/python-unlocked-part-5"),
    "part-6-strings-unicode": () => import("../posts/python-unlocked-part-6"),
    "part-7-string-formatting": () => import("../posts/python-unlocked-part-7"),
    "part-8-boolean-operators": () => import("../posts/python-unlocked-part-8"),
    "part-9-conditionals-match": () => import("../posts/python-unlocked-part-9"),
    "part-10-lists-workhorse": () => import("../posts/python-unlocked-part-10"),
    "part-11-tuples-immutability": () => import("../posts/python-unlocked-part-11"),
    "part-12-dictionaries-hash-tables": () => import("../posts/python-unlocked-part-12"),
    "part-13-sets-set-theory": () => import("../posts/python-unlocked-part-13"),
    "part-14-range-enumerate-zip": () => import("../posts/python-unlocked-part-14"),
    "part-15-for-while-loops": () => import("../posts/python-unlocked-part-15"),
    "part-16-functions-building-blocks": () => import("../posts/python-unlocked-part-16"),
    "part-17-recursion-advanced-functions": () => import("../posts/python-unlocked-part-17"),
    "part-18-lambda-functional": () => import("../posts/python-unlocked-part-18"),
    "part-19-closures-lexical": () => import("../posts/python-unlocked-part-19"),
    "part-20-decorators-superpower": () => import("../posts/python-unlocked-part-20"),
    "part-21-generators-iterators": () => import("../posts/python-unlocked-part-21"),
    "part-22-file-handling": () => import("../posts/python-unlocked-part-22"),
    "part-23-exception-handling": () => import("../posts/python-unlocked-part-23"),
    "part-24-modules-packages": () => import("../posts/python-unlocked-part-24"),
    "part-25-oop-foundations": () => import("../posts/python-unlocked-part-25"),
    "part-26-oop-inheritance": () => import("../posts/python-unlocked-part-26"),
    "part-27-magic-methods": () => import("../posts/python-unlocked-part-27"),
    "part-28-metaclasses-descriptors": () => import("../posts/python-unlocked-part-28"),
    "part-29-standard-library": () => import("../posts/python-unlocked-part-29"),
    "part-30-final-project": () => import("../posts/python-unlocked-part-30")
  },
  "oop-cpp-mastery": {
    "part-1-oop-fundamentals": () => import("../posts/oop-cpp-mastery-part-1"),
    "part-2-encapsulation-abstraction": () => import("../posts/oop-cpp-mastery-part-2"),
    "part-3-inheritance-relationships": () => import("../posts/oop-cpp-mastery-part-3"),
    "part-4-polymorphism": () => import("../posts/oop-cpp-mastery-part-4"),
    "part-5-strings-exceptions-threads-collections": () => import("../posts/oop-cpp-mastery-part-5"),
    "part-6-cpp-java-python-interview-prep": () => import("../posts/oop-cpp-mastery-part-6"),
    "part-6-previous-year-solved-papers": () => import("../posts/oop-cpp-mastery-part-6"), // old address
  },
  "ml-exam-mastery": {
    "part-1-ml-foundations": () => import("../posts/ml-exam-mastery-part-1"),
    "part-2-clustering": () => import("../posts/ml-exam-mastery-part-2"),
    "part-3-classification": () => import("../posts/ml-exam-mastery-part-3"),
    "part-4-ensemble-learning": () => import("../posts/ml-exam-mastery-part-4"),
    "part-5-dimensionality-reduction": () => import("../posts/ml-exam-mastery-part-5")
  }
};

// Chapters already downloaded (filled by preloadPart before the first render, see lazyPages.jsx).
const loadedParts = new Map();

// eslint-disable-next-line react-refresh/only-export-components
export function preloadPart(seriesSlug, partSlug) {
  const loader = CONTENT_MAP[seriesSlug]?.[partSlug];
  if (!loader) return Promise.resolve(null);
  return loader().then((m) => { loadedParts.set(`${seriesSlug}/${partSlug}`, m.default); return m.default; });
}

const SERIES_DATA_MAP = {
  "ml-foundations": mlSeriesData,
  "python-unlocked": pythonSeriesData,
  "oop-cpp-mastery": oopCppSeriesData,
  "ml-exam-mastery": mlExamSeriesData
};

function renderContent(block, i, theme, seriesColor = "#10b981") {
  const isDark = theme === "dark";
  const text = isDark ? "rgba(255,255,255,0.82)" : "rgba(0,0,0,0.8)";
  const muted = isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)";
  const border = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";

  switch (block.type) {
    case "intro":
      return <p key={i} style={{ fontSize: "1.05rem", color: text, lineHeight: 1.85, fontWeight: 400, marginBottom: "28px", borderLeft: `3px solid ${seriesColor}`, paddingLeft: "18px", textAlign: "left" }}>{block.text}</p>;

    case "h2":
      return <h2 key={i} style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "clamp(1.2rem,2.5vw,1.5rem)", fontWeight: 800, color: isDark ? "#fff" : "#1a1a1a", marginTop: "44px", marginBottom: "14px", letterSpacing: "-0.02em", textAlign: "left" }}>{block.text}</h2>;

    case "p":
      return <p key={i} style={{ fontSize: "0.95rem", color: text, lineHeight: 1.85, marginBottom: "18px", textAlign: "left" }}>{block.text}</p>;

    case "code-block":
      return <CodeBlock key={i} code={block.code} label={block.label} accent={seriesColor} isDark={isDark} />;

    case "callout":
      return (
        <div key={i} style={{ background: isDark ? "rgba(16,185,129,0.06)" : "rgba(16,185,129,0.06)", borderLeft: `3px solid ${calloutColor(block.icon, seriesColor)}`, borderRadius: "0 12px 12px 0", padding: "16px 20px", margin: "28px 0" }}>
          <p style={{ fontSize: "0.92rem", color: text, lineHeight: 1.75, margin: 0 }}>{block.text}</p>
        </div>
      );

    case "do-dont":
      return (
        <div key={i} style={{ margin: "24px 0", display: "flex", flexDirection: "column", gap: "10px" }}>
          {block.items.map((item, j) => (
            <div key={j} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div style={{ background: isDark ? "rgba(52,211,153,0.06)" : "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "8px", padding: "10px 14px", fontSize: "0.82rem", color: text, lineHeight: 1.6 }}>
                <span style={{ color: "#34d399", fontWeight: 700 }}>✓ </span>{item.do}
              </div>
              <div style={{ background: isDark ? "rgba(248,113,113,0.06)" : "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: "8px", padding: "10px 14px", fontSize: "0.82rem", color: text, lineHeight: 1.6 }}>
                <span style={{ color: "#f87171", fontWeight: 700 }}>✗ </span>{item.dont}
              </div>
            </div>
          ))}
        </div>
      );

    case "steps":
      return (
        <div key={i} style={{ margin: "24px 0", display: "flex", flexDirection: "column", gap: "14px" }}>
          {block.items.map((step, j) => (
            <div key={j} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div style={{ background: seriesColor, color: "#000", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.75rem", fontWeight: 700, width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>{step.num}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.92rem", color: isDark ? "#fff" : "#1a1a1a", marginBottom: "4px" }}>{step.title}</div>
                <div style={{ fontSize: "0.85rem", color: text, lineHeight: 1.7 }}>{step.text}</div>
              </div>
            </div>
          ))}
        </div>
      );

    case "checklist":
      return (
        <div key={i} style={{ margin: "24px 0", background: isDark ? "rgba(16,185,129,0.03)" : "rgba(16,185,129,0.04)", border: `1px solid ${seriesColor}22`, borderRadius: "14px", padding: "20px 22px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {block.items.map((item, j) => (
              <div key={j} style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "0.85rem", color: text, lineHeight: 1.6 }}>
                <span aria-hidden="true" style={{ width: 14, height: 14, marginTop: 4, border: `1.5px solid ${seriesColor}`, borderRadius: 3, flexShrink: 0 }} />{checklistText(item)}
              </div>
            ))}
          </div>
        </div>
      );

    case "sections-list":
      return (
        <div key={i} style={{ margin: "24px 0", display: "flex", flexDirection: "column", gap: "12px" }}>
          {block.items.map((item, j) => (
            <div key={j} style={{ background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)", border: `1px solid ${border}`, borderRadius: "10px", padding: "14px 18px" }}>
              <div style={{ fontWeight: 700, fontSize: "0.88rem", color: seriesColor, marginBottom: "5px", fontFamily: "'IBM Plex Mono',monospace" }}>{item.title}</div>
              <div style={{ fontSize: "0.84rem", color: text, lineHeight: 1.7 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      );

    case "cta":
      return (
        <div key={i} style={{ margin: "32px 0", textAlign: "center" }}>
          <a href={block.href} style={{ display: "inline-block", background: "var(--accent)", color: "#fff", fontWeight: 700, fontSize: "0.95rem", padding: "14px 32px", borderRadius: "12px", textDecoration: "none", fontFamily: "'IBM Plex Mono',monospace" }}>{block.text}</a>
          {block.note && <div style={{ marginTop: "10px", fontSize: "0.75rem", color: muted, fontFamily: "'IBM Plex Mono',monospace" }}>{block.note}</div>}
        </div>
      );

      case "image":
        return (       // ← 8 spaces (2 more than "case")
          <div key={i} style={{ margin: "32px 0", textAlign: "center" }}>
            <img 
              src={block.src} 
              alt={block.alt} 
              style={{ 
                maxWidth: "100%", 
                borderRadius: "12px", 
                border: `1px solid ${border}`,
                boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.08)"
              }} 
            />
            {block.caption && (
              <div style={{ 
                fontSize: "0.78rem", 
                color: muted, 
                marginTop: "12px", 
                fontStyle: "italic",
                fontFamily: "'IBM Plex Mono',monospace"
              }}>
                {block.caption}
              </div>
            )}
          </div>
        );

    case "table":
      return (
        <div key={i} style={{ margin: "24px 0", overflowX: "auto", borderRadius: "12px", border: `1px solid ${border}` }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
            <thead>
              <tr>
                {block.headers.map((h, hi) => (
                  <th key={hi} style={{ textAlign: "left", padding: "12px 16px", background: `${seriesColor}18`, color: isDark ? "#fff" : "#1a1a1a", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.72rem", letterSpacing: "0.03em", borderBottom: `1px solid ${seriesColor}33`, whiteSpace: "nowrap" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} style={{ background: ri % 2 === 0 ? "transparent" : (isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.015)") }}>
                  {row.map((cell, ci) => (
                    <td key={ci} style={{ padding: "12px 16px", color: text, lineHeight: 1.6, borderBottom: `1px solid ${border}`, verticalAlign: "top", fontWeight: ci === 0 ? 700 : 400 }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    default:
      return null;
  }
}

export default function TutorialPost({ theme }) {
  const { seriesSlug, partSlug } = useParams();
  const navigate = useNavigate();
  const isDark = theme === "dark";

  // Series lookup - computed early so it's available for loading/error states too
  const series = SERIES_DATA_MAP[seriesSlug] || null;
  const seriesColor = series?.categoryColor || "#10b981";

  const cached = loadedParts.get(`${seriesSlug}/${partSlug}`) || null;
  const [post, setPost] = useState(cached);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    const key = `${seriesSlug}/${partSlug}`;

    if (!CONTENT_MAP[seriesSlug]) { setError("Series not found"); setLoading(false); return; }
    if (!CONTENT_MAP[seriesSlug][partSlug]) { setError("Part not found"); setLoading(false); return; }

    if (loadedParts.has(key)) {
      setPost(loadedParts.get(key));
      setLoading(false);
    } else {
      setLoading(true);
      preloadPart(seriesSlug, partSlug)
        .then((content) => { if (!cancelled) { setPost(content); setLoading(false); } })
        .catch((err) => {
          console.error("TutorialPost error:", err);
          if (!cancelled) { setError("Failed to load content"); setLoading(false); }
        });
    }

    window.scrollTo(0, 0);
    return () => { cancelled = true; };
  }, [seriesSlug, partSlug]);

  // Loading state
  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: isDark ? "#0b1412" : "#f7f9f8", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", color: seriesColor, fontSize: "0.85rem" }}>Loading tutorial...</div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={{ minHeight: "100vh", background: isDark ? "#0b1412" : "#f7f9f8", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px" }}>
        <div style={{ fontSize: "3rem" }}>📭</div>
        <div style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "1.5rem", fontWeight: 700, color: isDark ? "#fff" : "#1a1a1a" }}>{error}</div>
        <button onClick={() => navigate("/tutorials")} style={{ background: "var(--accent)", border: "none", borderRadius: "10px", padding: "10px 24px", color: "#fff", fontWeight: 700, cursor: "pointer", fontFamily: "'IBM Plex Mono',monospace" }}>
          ← All Tutorials
        </button>
      </div>
    );
  }

  // Get series data for navigation
  const currentPartIndex = series ? series.parts.findIndex(p => p.slug === partSlug) : -1;
  const currentPart = currentPartIndex >= 0 ? series.parts[currentPartIndex] : null;
  const prevPart = currentPartIndex > 0 ? series.parts[currentPartIndex - 1] : null;
  const nextPart = currentPartIndex < series.parts.length - 1 ? series.parts[currentPartIndex + 1] : null;

  return (
    <div style={{ minHeight: "100vh", background: isDark ? "#0b1412" : "#f7f9f8", width: "100%" }}>
      {/* Series Header Banner */}
      <div style={{ background: isDark ? "rgba(16,185,129,0.04)" : "rgba(16,185,129,0.03)", borderBottom: `1px solid ${isDark ? "rgba(16,185,129,0.1)" : "rgba(16,185,129,0.15)"}` }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "72px 24px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <button onClick={() => navigate(`/tutorials/${seriesSlug}`)} style={{ background: "transparent", border: `1px solid ${isDark ? "rgba(16,185,129,0.3)" : "rgba(16,185,129,0.3)"}`, borderRadius: "8px", color: seriesColor, fontSize: "0.78rem", cursor: "pointer", fontFamily: "'IBM Plex Mono',monospace", padding: "6px 14px", fontWeight: 600 }}>
              ← Series Overview
            </button>
            <button onClick={() => navigate("/tutorials")} style={{ background: "transparent", border: `1px solid ${isDark ? "rgba(52,211,153,0.2)" : "rgba(4,120,87,0.2)"}`, borderRadius: "8px", color: isDark ? "#34d399" : "#047857", fontSize: "0.78rem", cursor: "pointer", fontFamily: "'IBM Plex Mono',monospace", padding: "6px 14px", fontWeight: 600 }}>
              All Tutorials
            </button>
          </div>

          {/* Part indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            {series && series.parts.map((p, i) => (
              <div key={i} style={{
                width: i === currentPartIndex ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: i === currentPartIndex ? seriesColor : i < currentPartIndex ? `${seriesColor}66` : isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)",
                transition: "all 0.3s"
              }} />
            ))}
            <span style={{ fontSize: "0.65rem", color: seriesColor, fontFamily: "'IBM Plex Mono',monospace", marginLeft: "4px" }}>
              Part {currentPartIndex + 1} of {series ? series.parts.length : 0}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
            <span style={{ background: `${seriesColor}18`, border: `1px solid ${seriesColor}33`, borderRadius: "100px", padding: "4px 14px", fontSize: "0.68rem", fontFamily: "'IBM Plex Mono',monospace", color: seriesColor }}>
              {post.category}
            </span>
            <span style={{ fontSize: "0.7rem", color: isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.4)", fontFamily: "'IBM Plex Mono',monospace" }}>
              {post.date} · {post.readTime}
            </span>
          </div>

          <h1 style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "clamp(1.6rem,4vw,2.5rem)", fontWeight: 800, color: isDark ? "#fff" : "#1a1a1a", letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: "16px", textAlign: "left" }}>
            {post.title}
          </h1>
          <p style={{ fontSize: "1.05rem", color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.6)", lineHeight: 1.7, textAlign: "left", maxWidth: "680px" }}>
            {post.excerpt}
          </p>
          <div style={{ display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" }}>
            {post.tags && post.tags.map(tag => (
              <span key={tag} style={{ fontSize: "0.65rem", color: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.35)", fontFamily: "'IBM Plex Mono',monospace" }}>
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Article Body */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 24px 80px", textAlign: "left" }}>
        {post.content && post.content.map((block, i) => (
          <Fragment key={i}>
            {renderContent(block, i, theme, seriesColor)}
            {/* one ad inside long tutorial parts, after the 4th block — never inside a code block or list */}
            {i === 3 && post.content.length >= 8 && <AdSlot placement="inArticle" />}
          </Fragment>
        ))}

        {/* one ad after the part, before the series navigation */}
        <AdSlot placement="endOfArticle" />

        {/* Part Navigation */}
        <div style={{ marginTop: "64px", paddingTop: "32px", borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}` }}>
          <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.65rem", color: seriesColor, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "18px" }}>
            Series Navigation
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
            {prevPart ? (
              <button onClick={() => navigate(`/tutorials/${seriesSlug}/${prevPart.slug}`)} style={{ flex: 1, minWidth: "200px", background: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)", border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`, borderRadius: "12px", padding: "16px 20px", cursor: "pointer", textAlign: "left", transition: "all 0.2s" }}>
                <div style={{ fontSize: "0.65rem", color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)", fontFamily: "'IBM Plex Mono',monospace", marginBottom: "6px" }}>← Previous</div>
                <div style={{ fontWeight: 700, fontSize: "0.9rem", color: isDark ? "#fff" : "#1a1a1a" }}>{prevPart.title}</div>
              </button>
            ) : <div style={{ flex: 1, minWidth: "200px" }} />}

            {nextPart ? (
              <button onClick={() => navigate(`/tutorials/${seriesSlug}/${nextPart.slug}`)} style={{ flex: 1, minWidth: "200px", background: isDark ? "rgba(16,185,129,0.06)" : "rgba(16,185,129,0.05)", border: `1px solid ${seriesColor}33`, borderRadius: "12px", padding: "16px 20px", cursor: "pointer", textAlign: "right", transition: "all 0.2s" }}>
                <div style={{ fontSize: "0.65rem", color: seriesColor, fontFamily: "'IBM Plex Mono',monospace", marginBottom: "6px" }}>Next →</div>
                <div style={{ fontWeight: 700, fontSize: "0.9rem", color: isDark ? "#fff" : "#1a1a1a" }}>{nextPart.title}</div>
              </button>
            ) : (
              <button onClick={() => navigate(`/tutorials/${seriesSlug}`)} style={{ flex: 1, minWidth: "200px", background: isDark ? "rgba(16,185,129,0.06)" : "rgba(16,185,129,0.05)", border: `1px solid ${seriesColor}33`, borderRadius: "12px", padding: "16px 20px", cursor: "pointer", textAlign: "right" }}>
                <div style={{ fontSize: "0.65rem", color: seriesColor, fontFamily: "'IBM Plex Mono',monospace", marginBottom: "6px" }}>Series Complete ✓</div>
                <div style={{ fontWeight: 700, fontSize: "0.9rem", color: isDark ? "#fff" : "#1a1a1a" }}>Back to Overview</div>
              </button>
            )}
          </div>
        </div>

        <PageFeedback what="part" />
      </div>
    </div>
  );
}
