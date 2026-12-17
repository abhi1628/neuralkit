// src/pages/BreakIt.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CHALLENGE_CATEGORIES } from "../data/breakitChallenges";

// Challenge list comes from the same data as the challenge pages (src/data/breakitChallenges.js),
// so the two can never drift apart.

const LEVEL_COLORS = {
  beginner: { bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.3)", text: "#34d399" },
  intermediate: { bg: "rgba(251,191,36,0.12)", border: "rgba(251,191,36,0.3)", text: "#b45309" },
  advanced: { bg: "rgba(248,113,113,0.12)", border: "rgba(248,113,113,0.3)", text: "#f87171" }
};

export default function BreakIt({ theme }) {
  const navigate = useNavigate();
  const isDark = theme === "dark";
  const ac = isDark ? "#3cc5ad" : "#0d6e63";
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [streak] = useState(() => {
    try { return parseInt(localStorage.getItem("breakit_streak") || "0"); } catch { return 0; }
  });

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const totalChallenges = CHALLENGE_CATEGORIES.reduce((acc, cat) => acc + cat.challenges.length, 0);

  return (
    <div style={{ minHeight: "100vh", background: isDark ? "#141413" : "#fbfaf7", width: "100%" }}>
      {/* ── Hero ── */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "100px 24px 48px" }}>
        <button onClick={() => navigate("/")} style={{ background: isDark ? "rgba(60,197,173,0.08)" : "rgba(13,110,99,0.07)", border: `1px solid ${isDark ? "rgba(60,197,173,0.2)" : "rgba(13,110,99,0.2)"}`, borderRadius: "8px", color: isDark ? "#3cc5ad" : "#0d6e63", fontSize: "0.82rem", cursor: "pointer", fontFamily: "'IBM Plex Mono',monospace", marginBottom: "36px", display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", fontWeight: 600 }}>
          ← Back to ZeroAPI
        </button>

        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: isDark ? "rgba(248,113,113,0.1)" : "rgba(239,68,68,0.08)", border: `1px solid ${isDark ? "rgba(248,113,113,0.2)" : "rgba(239,68,68,0.18)"}`, borderRadius: "100px", padding: "5px 16px", marginBottom: "20px", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.65rem", color: isDark ? "#f87171" : "#ef4444", letterSpacing: "0.15em" }}>
          🔥 BREAKIT
        </div>

        <h1 style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "clamp(2.2rem,5vw,3.5rem)", fontWeight: 800, color: isDark ? "#f1f5f9" : "#1c1b19", letterSpacing: "-0.03em", marginBottom: "14px", lineHeight: 1.1, textAlign: "left" }}>
          Break It. Fix It. <span style={{ color: ac }}>Master It.</span>
        </h1>
        <p style={{ color: isDark ? "rgba(241,245,249,0.55)" : "#4a4843", fontSize: "1.05rem", fontWeight: 300, textAlign: "left", maxWidth: "600px", lineHeight: 1.7 }}>
          Real bugs from real production code. No signup. No IDE setup. Just you, broken code, and the fix.
        </p>

        {/* Stats */}
        <div style={{ display: "flex", gap: "32px", marginTop: "32px", flexWrap: "wrap" }}>
          <div>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "1.6rem", fontWeight: 700, color: ac }}>{totalChallenges}</div>
            <div style={{ fontSize: "0.72rem", color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)", fontFamily: "'IBM Plex Mono',monospace", marginTop: "4px" }}>CHALLENGES</div>
          </div>
          <div>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "1.6rem", fontWeight: 700, color: ac }}>{streak}</div>
            <div style={{ fontSize: "0.72rem", color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)", fontFamily: "'IBM Plex Mono',monospace", marginTop: "4px" }}>DAY STREAK</div>
          </div>
        </div>
      </div>

      {/* ── Category Grid ── */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
          {CHALLENGE_CATEGORIES.map(cat => (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
              style={{
                background: isDark ? "rgba(255,255,255,0.025)" : "#fff",
                border: `1px solid ${selectedCategory === cat.id ? `${ac}66` : isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.1)"}`,
                borderRadius: "16px",
                padding: "24px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${ac}44`; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = isDark ? "0 8px 32px rgba(0,0,0,0.3)" : "0 8px 32px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = selectedCategory === cat.id ? `${ac}66` : isDark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.1)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                <span style={{ fontSize: "1.8rem" }}>{cat.icon}</span>
                <div>
                  <div style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 700, fontSize: "1rem", color: isDark ? "#fff" : "#1a1a1a" }}>{cat.name}</div>
                  <div style={{ fontSize: "0.72rem", color: isDark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)", fontFamily: "'IBM Plex Mono',monospace" }}>{cat.challenges.length} challenges</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {cat.challenges.map(c => {
                  const lc = LEVEL_COLORS[c.level];
                  return (
                    <span key={c.slug} style={{ background: lc.bg, border: `1px solid ${lc.border}`, borderRadius: "100px", padding: "2px 10px", fontSize: "0.62rem", fontFamily: "'IBM Plex Mono',monospace", color: lc.text, textTransform: "uppercase" }}>
                      {c.level}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* ── Expanded Category Challenges ── */}
        {selectedCategory && (
          <div style={{ marginTop: "32px" }}>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.65rem", color: ac, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "16px" }}>
              {CHALLENGE_CATEGORIES.find(c => c.id === selectedCategory)?.name} Challenges
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {CHALLENGE_CATEGORIES.find(c => c.id === selectedCategory)?.challenges.map(challenge => {
                const lc = LEVEL_COLORS[challenge.level];
                return (
                  <div
                    key={challenge.slug}
                    onClick={() => navigate(`/breakit/${challenge.slug}`)}
                    style={{
                      background: isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)",
                      border: `1px solid ${isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)"}`,
                      borderRadius: "12px",
                      padding: "20px 24px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = `${ac}33`; e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)"; e.currentTarget.style.background = isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.02)"; }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px", flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 700, fontSize: "1rem", color: isDark ? "#fff" : "#1a1a1a" }}>{challenge.title}</span>
                        <span style={{ background: lc.bg, border: `1px solid ${lc.border}`, borderRadius: "100px", padding: "2px 10px", fontSize: "0.62rem", fontFamily: "'IBM Plex Mono',monospace", color: lc.text, textTransform: "uppercase" }}>{challenge.level}</span>
                      </div>
                      <div style={{ fontSize: "0.82rem", color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.55)", lineHeight: 1.5, textAlign: "left" }}>{challenge.description}</div>
                      <div style={{ display: "flex", gap: "16px", marginTop: "10px", fontSize: "0.68rem", color: isDark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.4)", fontFamily: "'IBM Plex Mono',monospace" }}>
                        <span>⏱ {challenge.time}</span>
                      </div>
                    </div>
                    <span style={{ color: ac, fontSize: "1.2rem", flexShrink: 0, opacity: 0.7 }}>→</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Submit Your Bug CTA ── */}
        <div style={{ marginTop: "48px", background: isDark ? "rgba(60,197,173,0.03)" : "rgba(13,110,99,0.04)", border: `1px dashed ${isDark ? "rgba(60,197,173,0.2)" : "rgba(13,110,99,0.2)"}`, borderRadius: "16px", padding: "32px", textAlign: "center" }}>
          <div style={{ fontSize: "1.8rem", marginBottom: "12px" }}>🐛</div>
          <div style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontWeight: 700, fontSize: "1.1rem", color: isDark ? "#fff" : "#1a1a1a", marginBottom: "8px" }}>Found a nasty bug in production?</div>
          <div style={{ fontSize: "0.85rem", color: isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.55)", marginBottom: "16px", lineHeight: 1.6 }}>
            Submit it and help thousands of developers learn from your pain.
          </div>
          <button 
            onClick={() => navigate("/contact")}
            style={{ background: "transparent", border: `1px solid ${ac}44`, borderRadius: "10px", padding: "10px 24px", color: ac, fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, fontSize: "0.82rem", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = `${ac}11`; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >
            Submit a Bug →
          </button>
        </div>
      </div>
    </div>
  );
}
