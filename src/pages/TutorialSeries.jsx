import { useNavigate, useParams } from "react-router-dom";
import seriesData from "../posts/ml-foundations-series";
import mlLandingPost from "../posts/ml-foundations-landing"; // ← STATIC IMPORT, not require()
import pythonSeriesData from "../posts/python-unlocked-series";
import pythonLandingPost from "../posts/python-unlocked-landing";
import oopCppSeriesData from "../posts/oop-cpp-mastery-series";
import oopCppLandingPost from "../posts/oop-cpp-mastery-landing";
import mlExamSeriesData from "../posts/ml-exam-mastery-series";
import mlExamLandingPost from "../posts/ml-exam-mastery-landing";
import { calloutColor, checklistText } from "../lib/contentUi";

export default function TutorialSeries({ theme }) {
  const navigate = useNavigate();
  const { seriesSlug } = useParams();
  const isDark = theme === "dark";
  const ac = isDark ? "#34d399" : "#047857";

  const series = seriesSlug === "ml-foundations" ? seriesData
                : seriesSlug === "python-unlocked" ? pythonSeriesData
                : seriesSlug === "oop-cpp-mastery" ? oopCppSeriesData
                : seriesSlug === "ml-exam-mastery" ? mlExamSeriesData
                : null;
  const landingPost = seriesSlug === "ml-foundations" ? mlLandingPost 
                  : seriesSlug === "python-unlocked" ? pythonLandingPost 
                  : seriesSlug === "oop-cpp-mastery" ? oopCppLandingPost
                  : seriesSlug === "ml-exam-mastery" ? mlExamLandingPost
                  : null;
  const seriesColor = series?.categoryColor || "#10b981";

  if (!series) {
    return (
      <div style={{ minHeight: "100vh", background: isDark ? "#0b1412" : "#f7f9f8", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px" }}>
        <div style={{ fontSize: "3rem" }}>📭</div>
        <div style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "1.5rem", fontWeight: 700, color: isDark ? "#fff" : "#1a1a1a" }}>Series not found</div>
        <button onClick={() => navigate("/tutorials")} style={{ background: "var(--accent)", border: "none", borderRadius: "10px", padding: "10px 24px", color: "#fff", fontWeight: 700, cursor: "pointer", fontFamily: "'IBM Plex Mono',monospace" }}>← All Tutorials</button>
      </div>
    );
  }

  // renderContent is now INSIDE the component - no more scope issues
  function renderContent(block, i) {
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
        return (
          <div key={i} style={{ margin: "24px 0" }}>
            {block.label && <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.62rem", color: seriesColor, letterSpacing: "0.08em", marginBottom: "8px", textTransform: "uppercase", textAlign: "left" }}>{block.label}</div>}
            <pre style={{ background: isDark ? "#0f1f1a" : "#0f1f1a", border: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.15)"}`, borderRadius: "10px", padding: "20px", margin: 0, overflowX: "auto", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.78rem", lineHeight: 1.8, color: "#e6edf3", whiteSpace: "pre", textAlign: "left" }}>
              <code>{block.code}</code>
            </pre>
          </div>
        );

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
            <button onClick={() => navigate(block.href)} style={{ display: "inline-block", background: "var(--accent)", color: "#fff", fontWeight: 700, fontSize: "0.95rem", padding: "14px 32px", borderRadius: "12px", textDecoration: "none", fontFamily: "'IBM Plex Mono',monospace", border: "none", cursor: "pointer" }}>{block.text}</button>
            {block.note && <div style={{ marginTop: "10px", fontSize: "0.75rem", color: muted, fontFamily: "'IBM Plex Mono',monospace" }}>{block.note}</div>}
          </div>
        );

        case "image":
  return (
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

  return (
    <div style={{ minHeight: "100vh", background: isDark ? "#0b1412" : "#f7f9f8", width: "100%" }}>
      {/* Series Header */}
      <div style={{ background: isDark ? "rgba(16,185,129,0.04)" : "rgba(16,185,129,0.03)", borderBottom: `1px solid ${isDark ? "rgba(16,185,129,0.1)" : "rgba(16,185,129,0.15)"}` }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "72px 24px 40px" }}>
          <button onClick={() => navigate("/tutorials")} style={{ background: isDark ? "rgba(52,211,153,0.08)" : "rgba(4,120,87,0.07)", border: `1px solid ${isDark ? "rgba(52,211,153,0.2)" : "rgba(4,120,87,0.2)"}`, borderRadius: "8px", color: isDark ? "#34d399" : "#047857", fontSize: "0.82rem", cursor: "pointer", fontFamily: "'IBM Plex Mono',monospace", marginBottom: "32px", display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", fontWeight: 600 }}>
            ← All Tutorials
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
            <span style={{ background: `${seriesColor}18`, border: `1px solid ${seriesColor}33`, borderRadius: "100px", padding: "4px 14px", fontSize: "0.68rem", fontFamily: "'IBM Plex Mono',monospace", color: seriesColor }}>{series.category}</span>
            <span style={{ fontSize: "0.7rem", color: isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.4)", fontFamily: "'IBM Plex Mono',monospace" }}>{series.totalParts} parts · {series.estimatedTime} · {series.difficulty}</span>
          </div>

          <h1 style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "clamp(1.6rem,4vw,2.5rem)", fontWeight: 800, color: isDark ? "#fff" : "#1a1a1a", letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: "16px", textAlign: "left" }}>{series.title}</h1>
          <p style={{ fontSize: "1.05rem", color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.6)", lineHeight: 1.7, textAlign: "left", maxWidth: "680px" }}>{series.description}</p>
          <div style={{ display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" }}>
            {series.tags.map(tag => <span key={tag} style={{ fontSize: "0.65rem", color: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.35)", fontFamily: "'IBM Plex Mono',monospace" }}>#{tag}</span>)}
          </div>
        </div>
      </div>

      {/* Parts Overview + Content */}
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 24px 80px", textAlign: "left" }}>
        {/* Parts Navigation Cards */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.65rem", color: seriesColor, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "18px" }}>Series Parts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {series.parts.map((part, i) => (
              <div key={i} onClick={() => navigate(`/tutorials/${series.slug}/${part.slug}`)}
                style={{ background: isDark ? "rgba(255,255,255,0.025)" : "#fff", border: `1px solid ${isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.1)"}`, borderRadius: "12px", padding: "18px 20px", cursor: "pointer", transition: "all 0.2s", display: "flex", gap: "16px", alignItems: "flex-start" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${seriesColor}44`; e.currentTarget.style.transform = "translateX(4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.1)"; e.currentTarget.style.transform = "translateX(0)"; }}>
                <div style={{ background: seriesColor, color: "#000", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.75rem", fontWeight: 700, width: "32px", height: "32px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{part.partNumber}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: "0.92rem", color: isDark ? "#fff" : "#1a1a1a", marginBottom: "4px" }}>{part.title}</div>
                  <div style={{ fontSize: "0.78rem", color: isDark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.5)", lineHeight: 1.6, marginBottom: "8px" }}>{part.excerpt}</div>
                  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.65rem", color: seriesColor, fontFamily: "'IBM Plex Mono',monospace" }}>{part.readTime}</span>
                    <span style={{ fontSize: "0.65rem", color: isDark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.35)", fontFamily: "'IBM Plex Mono',monospace" }}>{part.date}</span>
                  </div>
                </div>
                <span style={{ color: seriesColor, fontSize: "1rem", flexShrink: 0, alignSelf: "center", opacity: 0.7 }}>→</span>
              </div>
            ))}
          </div>
        </div>

        {/* Landing Page Content - NOW WORKS because landingPost is statically imported */}
        {landingPost.content.map((block, i) => renderContent(block, i))}

        {/* Start CTA */}
        <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: `1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}` }}>
          <div style={{ textAlign: "center" }}>
            <button onClick={() => navigate(`/tutorials/${series.slug}/${series.parts[0].slug}`)} style={{ display: "inline-block", background: "var(--accent)", color: "#fff", fontWeight: 700, fontSize: "1rem", padding: "14px 36px", borderRadius: "12px", textDecoration: "none", fontFamily: "'IBM Plex Mono',monospace", border: "none", cursor: "pointer" }}>
              Start Part 1: {series.parts[0].title.split(":")[0]} →
            </button>
            <div style={{ marginTop: "10px", fontSize: "0.75rem", color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.45)", fontFamily: "'IBM Plex Mono',monospace" }}>{series.parts[0].readTime} · Quiz included</div>
          </div>
        </div>
      </div>
    </div>
  );
}
