import { Link, useNavigate, useParams } from "react-router-dom";
import { TILES } from "../data/catalog";
import { SUBJECTS } from "../data/subjects";
import { colorOf } from "../lib/siteUi";
import PageHead from "../components/PageHead";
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
  const seriesColor = 'var(--accent)';

  if (!series) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px" }}>
        <div style={{ fontFamily: 'inherit', fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)" }}>Series not found</div>
        <button onClick={() => navigate("/tutorials")} style={{ background: "var(--shelf)", border: "none", borderRadius: "4px", padding: "10px 24px", color: "var(--bg-primary)", fontWeight: 700, cursor: "pointer", fontFamily: 'inherit' }}>All Tutorials</button>
      </div>
    );
  }

  // renderContent is now INSIDE the component - no more scope issues
  function renderContent(block, i) {
    const text = "var(--text-secondary)";
    const muted = "var(--text-secondary)";
    const border = "var(--border-medium)";

    switch (block.type) {
      case "intro":
        return <p key={i} style={{ fontSize: "1.05rem", color: text, lineHeight: 1.85, fontWeight: 400, marginBottom: "28px", borderLeft: `3px solid ${seriesColor}`, paddingLeft: "18px", textAlign: "left" }}>{block.text}</p>;

      case "h2":
        return <h2 key={i} style={{ fontFamily: 'inherit', fontSize: "clamp(1.2rem,2.5vw,1.5rem)", fontWeight: 800, color: "var(--text-primary)", marginTop: "44px", marginBottom: "14px", letterSpacing: "-0.02em", textAlign: "left" }}>{block.text}</h2>;

      case "p":
        return <p key={i} style={{ fontSize: "0.95rem", color: text, lineHeight: 1.85, marginBottom: "18px", textAlign: "left" }}>{block.text}</p>;

      case "code-block":
        return (
          <div key={i} style={{ margin: "24px 0" }}>
            {block.label && <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.82rem", color: seriesColor, letterSpacing: 0, marginBottom: "8px", textTransform: 'none', textAlign: "left" }}>{block.label}</div>}
            <pre tabIndex={0} style={{ background: "#0f1f1a", border: `1px solid var(--border-medium)`, borderRadius: "4px", padding: "20px", margin: 0, overflowX: "auto", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.86rem", lineHeight: 1.8, color: "#e6edf3", whiteSpace: "pre", textAlign: "left" }}>
              <code>{block.code}</code>
            </pre>
          </div>
        );

      case "callout":
        return (
          <div key={i} style={{ background: isDark ? "rgba(16,185,129,0.06)" : "rgba(16,185,129,0.06)", borderLeft: `3px solid ${calloutColor(block.icon, seriesColor)}`, borderRadius: "0 4px 4px 0", padding: "16px 20px", margin: "28px 0" }}>
            <p style={{ fontSize: "0.92rem", color: text, lineHeight: 1.75, margin: 0 }}>{block.text}</p>
          </div>
        );

      case "do-dont":
        return (
          <div key={i} style={{ margin: "24px 0", display: "flex", flexDirection: "column", gap: "10px" }}>
            {block.items.map((item, j) => (
              <div key={j} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div style={{ background: "var(--accent-light)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "4px", padding: "10px 14px", fontSize: "0.9rem", color: text, lineHeight: 1.6 }}>
                  <span style={{ color: "var(--accent)", fontWeight: 700 }}>✓ </span>{item.do}
                </div>
                <div style={{ background: isDark ? "rgba(248,113,113,0.06)" : "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)", borderRadius: "4px", padding: "10px 14px", fontSize: "0.9rem", color: text, lineHeight: 1.6 }}>
                  <span style={{ color: "var(--error)", fontWeight: 700 }}>✗ </span>{item.dont}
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
                <div style={{ background: "var(--shelf)", color: "var(--bg-primary)", fontFamily: 'inherit', fontSize: "0.86rem", fontWeight: 700, width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>{step.num}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.92rem", color: "var(--text-primary)", marginBottom: "4px" }}>{step.title}</div>
                  <div style={{ fontSize: "0.9rem", color: text, lineHeight: 1.7 }}>{step.text}</div>
                </div>
              </div>
            ))}
          </div>
        );

      case "checklist":
        return (
          <div key={i} style={{ margin: "24px 0", background: isDark ? "rgba(16,185,129,0.03)" : "rgba(16,185,129,0.04)", border: `1px solid color-mix(in srgb, var(--accent) 13%, transparent)`, borderRadius: "4px", padding: "20px 22px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {block.items.map((item, j) => (
                <div key={j} style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "0.9rem", color: text, lineHeight: 1.6 }}>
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
              <div key={j} style={{ background: "var(--bg-secondary)", border: `1px solid ${border}`, borderRadius: "4px", padding: "14px 18px" }}>
                <div style={{ fontWeight: 700, fontSize: "0.88rem", color: seriesColor, marginBottom: "5px", fontFamily: 'inherit' }}>{item.title}</div>
                <div style={{ fontSize: "0.9rem", color: text, lineHeight: 1.7 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        );

      case "cta":
        return (
          <div key={i} style={{ margin: "32px 0", textAlign: "center" }}>
            <button onClick={() => navigate(block.href)} style={{ display: "inline-block", background: "var(--shelf)", color: "var(--bg-primary)", fontWeight: 700, fontSize: "0.95rem", padding: "14px 32px", borderRadius: "4px", textDecoration: "none", fontFamily: 'inherit', border: "none", cursor: "pointer" }}>{block.text}</button>
            {block.note && <div style={{ marginTop: "10px", fontSize: "0.86rem", color: muted, fontFamily: 'inherit' }}>{block.note}</div>}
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
          borderRadius: "4px", 
          border: `1px solid ${border}`,
          boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 20px rgba(0,0,0,0.08)"
        }} 
      />
      {block.caption && (
        <div style={{ 
          fontSize: "0.86rem", 
          color: muted, 
          marginTop: "12px", 
          fontStyle: "italic",
          fontFamily: 'inherit'
        }}>
          {block.caption}
        </div>
      )}
    </div>
  );

      case "table":
        return (
          <div key={i} tabIndex={0} style={{ margin: "24px 0", overflowX: "auto", borderRadius: "4px", border: `1px solid ${border}` }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
              <thead>
                <tr>
                  {block.headers.map((h, hi) => (
                    <th key={hi} style={{ textAlign: "left", padding: "12px 16px", background: `color-mix(in srgb, var(--accent) 9%, transparent)`, color: "var(--text-primary)", fontFamily: 'inherit', fontSize: "0.86rem", letterSpacing: 0, borderBottom: `1px solid color-mix(in srgb, var(--accent) 20%, transparent)`, whiteSpace: "nowrap" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={ri} style={{ background: ri % 2 === 0 ? "transparent" : "var(--bg-secondary)" }}>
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
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", width: "100%" }}>
      <PageHead back={[{ to: '/tutorials', label: 'Tutorials' }]} title={series.title} color={colorOf(TILES.find((t) => t.u === `/tutorials/${series.slug}`)?.s, SUBJECTS)} facts={[`${series.totalParts} parts`, series.estimatedTime, series.difficulty]}>{series.description}</PageHead>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "36px 24px 80px", textAlign: "left" }}>
        <ol className="chapters">{series.parts.map((part) => <li key={part.slug}><Link to={`/tutorials/${series.slug}/${part.slug}`}><strong>{part.title}</strong><span>{part.excerpt}</span><small>{part.readTime}</small></Link></li>)}</ol>

        {/* Landing Page Content - NOW WORKS because landingPost is statically imported */}
        {landingPost.content.map((block, i) => renderContent(block, i))}

        {/* Start CTA */}
        <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: `1px solid var(--border-medium)` }}>
          <div style={{ textAlign: "center" }}>
            <button onClick={() => navigate(`/tutorials/${series.slug}/${series.parts[0].slug}`)} style={{ display: "inline-block", background: "var(--shelf)", color: "var(--bg-primary)", fontWeight: 700, fontSize: "1rem", padding: "14px 36px", borderRadius: "4px", textDecoration: "none", fontFamily: 'inherit', border: "none", cursor: "pointer" }}>
              Start Part 1: {series.parts[0].title.split(":")[0]}
            </button>
            <div style={{ marginTop: "10px", fontSize: "0.86rem", color: "var(--text-muted)", fontFamily: 'inherit' }}>{series.parts[0].readTime} · Quiz included</div>
          </div>
        </div>
      </div>
    </div>
  );
}
