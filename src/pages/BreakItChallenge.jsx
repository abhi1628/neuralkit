// src/pages/BreakItChallenge.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CHALLENGE_CATEGORIES } from "../data/breakitChallenges";
import PageFeedback from "../components/PageFeedback";
import PageHead from "../components/PageHead";

// Challenge content lives in src/data/breakitChallenges.js

// ── Helper: Find challenge by slug ────────────────────────────
function findChallenge(slug) {
  for (const cat of CHALLENGE_CATEGORIES) {
    const ch = cat.challenges.find(c => c.slug === slug);
    if (ch) return { ...ch, category: cat };
  }
  return null;
}

// ── Helper: Find next challenge ─────────────────────────────
function findNextChallenge(currentSlug) {
  const all = CHALLENGE_CATEGORIES.flatMap(c => c.challenges);
  const idx = all.findIndex(c => c.slug === currentSlug);
  return idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;
}

// ── BreakIt Challenge Page ────────────────────────────────────
export default function BreakItChallenge({ theme }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isDark = theme === "dark";
  const ac = isDark ? "#34d399" : "#047857";

  const [hintIndex, setHintIndex] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [solved, setSolved] = useState(false);
  const [streak, setStreak] = useState(() => {
    try { return parseInt(localStorage.getItem("breakit_streak") || "0"); } catch { return 0; }
  });
  const [solvedToday, setSolvedToday] = useState(() => {
    try { return localStorage.getItem("breakit_last_solve") === new Date().toDateString(); } catch { return false; }
  });

  const challenge = findChallenge(slug);
  const nextChallenge = challenge ? findNextChallenge(challenge.slug) : null;

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!challenge) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "16px" }}>
        <div style={{ fontFamily: 'inherit', fontSize: "1.5rem", fontWeight: 700, color: "var(--text-primary)" }}>Challenge not found</div>
        <button onClick={() => navigate("/breakit")} style={{ background: "var(--shelf)", border: "none", borderRadius: "4px", padding: "10px 24px", color: "var(--bg-primary)", fontWeight: 700, cursor: "pointer", fontFamily: 'inherit' }}>
          All Challenges
        </button>
      </div>
    );
  }


  function handleSolve() {
    if (!solved) {
      setSolved(true);
      const today = new Date().toDateString();
      const lastSolve = localStorage.getItem("breakit_last_solve");
      
      let newStreak = streak;
      if (lastSolve === today) {
        // Already solved today
      } else if (lastSolve === new Date(Date.now() - 86400000).toDateString()) {
        newStreak = streak + 1;
      } else {
        newStreak = 1;
      }
      
      localStorage.setItem("breakit_streak", newStreak.toString());
      localStorage.setItem("breakit_last_solve", today);
      localStorage.setItem(`breakit_solved_${slug}`, "true");
      setStreak(newStreak);
      setSolvedToday(true);
    }
  }

  function openInPlayground() {
    const encodedCode = encodeURIComponent(challenge.brokenCode);
    navigate(`/?playground=true&lang=${challenge.language}&code=${encodedCode}#playground`);
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", width: "100%" }}>
      <PageHead back={[{ to: "/breakit", label: "BreakIt" }]} title={challenge.title} color="#6c9400" facts={[challenge.category.name, challenge.level, challenge.time]}>{challenge.description}</PageHead>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "36px 24px 80px" }}>
        {(solved || solvedToday) && (
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.25)", borderRadius: "4px", padding: "6px 16px", marginBottom: "24px", fontFamily: 'inherit', fontSize: "0.86rem", color: "var(--accent)" }}>
            {solvedToday ? "Solved today!" : "Solved!"} · Streak: {streak} days
          </div>
        )}

        <div style={{ marginBottom: "32px" }}>
          <div style={{ fontFamily: 'inherit', fontSize: "0.82rem", color: ac, letterSpacing: 0, textTransform: 'none', marginBottom: "12px" }}>
            The situation
          </div>
          <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.8, textAlign: "left", borderLeft: `3px solid ${ac}`, paddingLeft: "16px" }}>
            {challenge.setup}
          </p>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px", flexWrap: "wrap", gap: "10px" }}>
            <div style={{ fontFamily: 'inherit', fontSize: "0.82rem", color: "var(--error)", letterSpacing: 0, textTransform: 'none' }}>
              The broken program
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => navigator.clipboard.writeText(challenge.brokenCode)} style={{ background: "var(--bg-tertiary)", border: `1px solid var(--border-medium)`, borderRadius: "4px", padding: "6px 14px", color: "var(--text-secondary)", fontFamily: 'inherit', fontSize: "0.86rem", cursor: "pointer" }}>
                Copy
              </button>
              <button onClick={openInPlayground} style={{ background: "var(--shelf)", border: "none", borderRadius: "4px", padding: "6px 18px", color: "var(--bg-primary)", fontFamily: 'inherit', fontSize: "0.86rem", fontWeight: 700, cursor: "pointer" }}>
                ▶ Run in Playground
              </button>
            </div>
          </div>
          <pre tabIndex={0} style={{ background: "#0f1f1a", border: "1px solid rgba(248,113,113,0.2)", borderRadius: "4px", padding: "20px", margin: 0, overflowX: "auto", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.9rem", lineHeight: 1.8, color: "#e6edf3", whiteSpace: "pre", textAlign: "left" }}>
            <code>{challenge.brokenCode}</code>
          </pre>
        </div>

        <div style={{ marginBottom: "32px" }}>
          <div style={{ fontFamily: 'inherit', fontSize: "0.82rem", color: ac, letterSpacing: 0, textTransform: 'none', marginBottom: "12px" }}>
            Hints
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {challenge.hints.map((hint, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {i < hintIndex ? (
                  <div style={{ background: isDark ? "rgba(52,211,153,0.06)" : "rgba(4,120,87,0.06)", border: `1px solid ${ac}22`, borderRadius: "4px", padding: "14px 18px" }}>
                    <div style={{ fontFamily: 'inherit', fontSize: "0.82rem", color: ac, marginBottom: "6px" }}>
                      Hint {i + 1} / {challenge.hints.length}
                    </div>
                    <div style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                      {hint}
                    </div>
                  </div>
                ) : i === hintIndex ? (
                  <button onClick={() => setHintIndex(i + 1)} style={{ background: isDark ? "rgba(52,211,153,0.08)" : "rgba(4,120,87,0.08)", border: `1px dashed ${ac}44`, borderRadius: "4px", padding: "14px 18px", color: ac, fontFamily: 'inherit', fontSize: "0.9rem", cursor: "pointer", textAlign: "left", width: "100%" }}>
                    Show hint {i + 1} / {challenge.hints.length}
                  </button>
                ) : (
                  <div style={{ background: "var(--bg-secondary)", border: `1px dashed var(--border-medium)`, borderRadius: "4px", padding: "14px 18px", color: "var(--text-muted)", fontFamily: 'inherit', fontSize: "0.9rem", textAlign: "left" }}>
                    Hint {i + 1} locked
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "32px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button onClick={handleSolve} disabled={solved} style={{ background: solved ? "var(--accent-light)" : "var(--shelf)", border: "none", borderRadius: "4px", padding: "14px 32px", color: solved ? "var(--accent)" : "var(--bg-primary)", fontFamily: 'inherit', fontWeight: 700, fontSize: "0.9rem", cursor: solved ? "default" : "pointer", transition: "all 0.2s" }}>
            {solved ? "Solved" : "I found the bug"}
          </button>
          <button onClick={() => setShowSolution(!showSolution)} style={{ background: "transparent", border: `1px solid ${showSolution ? "#f87171" : ac}44`, borderRadius: "4px", padding: "14px 32px", color: showSolution ? "var(--error)" : ac, fontFamily: 'inherit', fontWeight: 700, fontSize: "0.9rem", cursor: "pointer" }}>
            {showSolution ? "Hide the solution" : "Show the solution"}
          </button>
        </div>

        {showSolution && (
          <div style={{ marginBottom: "32px" }}>
            <div style={{ fontFamily: 'inherit', fontSize: "0.82rem", color: "var(--accent)", letterSpacing: 0, textTransform: 'none', marginBottom: "12px" }}>
              The repair
            </div>
            <pre tabIndex={0} style={{ background: "#0f1f1a", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "4px", padding: "20px", margin: 0, overflowX: "auto", fontFamily: "'IBM Plex Mono',monospace", fontSize: "0.9rem", lineHeight: 1.8, color: "#e6edf3", whiteSpace: "pre", textAlign: "left", marginBottom: "20px" }}>
              <code>{challenge.solution}</code>
            </pre>
            
            <div style={{ background: "var(--accent-light)", border: "1px solid rgba(52,211,153,0.2)", borderRadius: "4px", padding: "20px 24px" }}>
              <div style={{ fontFamily: 'inherit', fontSize: "0.82rem", color: "var(--accent)", letterSpacing: 0, textTransform: 'none', marginBottom: "12px" }}>
                Explanation
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.8, textAlign: "left", whiteSpace: "pre-line" }}>
                {challenge.explanation}
              </div>
            </div>
          </div>
        )}

        <div style={{ marginBottom: "40px", background: isDark ? "rgba(52,211,153,0.04)" : "rgba(4,120,87,0.05)", border: `1px solid ${ac}22`, borderRadius: "4px", padding: "24px 28px", textAlign: "center" }}>
  <div style={{ fontFamily: 'inherit', fontSize: "0.82rem", color: ac, letterSpacing: 0, textTransform: 'none', marginBottom: "10px" }}>
    The Lesson
  </div>
  <div style={{ fontFamily: 'inherit', fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)", lineHeight: 1.5, marginBottom: challenge.theorySlug ? "14px" : "0px" }}>
    "{challenge.lesson}"
  </div>

  {/* NEW: Dynamic theory bridge block link */}
  {challenge.theorySlug && (
    <button 
      onClick={() => navigate(`/learn/${challenge.theorySlug}`)}
      style={{ background: "var(--bg-secondary)", border: `1px solid ${ac}44`, borderRadius: "4px", padding: "6px 16px", color: ac, fontFamily: 'inherit', fontSize: "0.86rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.background = `${ac}15`; }}
      onMouseLeave={e => { e.currentTarget.style.background = "var(--bg-secondary)"; }}
    >
      Read the article about it
    </button>
  )}
</div>

        {/* No ad on challenge pages: they are short and interactive (buttons near the content). Ads stay on articles and tutorials. */}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", paddingTop: "32px", borderTop: `1px solid var(--border-medium)` }}>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {challenge.related.map(relSlug => {
              const rel = findChallenge(relSlug);
              if (!rel) return null;
              return (
                <button key={relSlug} onClick={() => navigate(`/breakit/${relSlug}`)} style={{ background: "var(--bg-secondary)", border: `1px solid var(--border-medium)`, borderRadius: "4px", padding: "8px 16px", color: "var(--text-secondary)", fontFamily: 'inherit', fontSize: "0.86rem", cursor: "pointer" }}>
                  {rel.title}
                </button>
              );
            })}
          </div>
          {nextChallenge && (
            <button onClick={() => navigate(`/breakit/${nextChallenge.slug}`)} style={{ background: "var(--shelf)", border: "none", borderRadius: "4px", padding: "12px 24px", color: "var(--bg-primary)", fontFamily: 'inherit', fontWeight: 700, fontSize: "0.9rem", cursor: "pointer" }}>
              Next: {nextChallenge.title}
            </button>
          )}
        </div>

        <PageFeedback what="challenge" />

        <div style={{ marginTop: "40px", textAlign: "center" }}>
          <div style={{ fontFamily: 'inherit', fontSize: "0.82rem", color: "var(--text-muted)", letterSpacing: 0, textTransform: 'none', marginBottom: "14px" }}>
            Share this challenge
          </div>
          <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { label: "𝕏 Twitter", platform: "twitter", bg: "#1a1a1a", color: "#fff" },
              { label: "WhatsApp", platform: "whatsapp", bg: "#25d366", color: "#0b2a17" },
              { label: "LinkedIn", platform: "linkedin", bg: "#0077b5", color: "#fff" },
              { label: "Copy Link", platform: "copy", bg: "var(--bg-tertiary)", color: "var(--text-primary)" },
            ].map(btn => (
              <button key={btn.platform} onClick={() => {
                const url = `https://zeroapi.in/breakit/${challenge.slug}`;
                const text = `I just fixed "${challenge.title}" on ZeroAPI BreakIt! ${url}`;
                if (btn.platform === "twitter") window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
                else if (btn.platform === "whatsapp") window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
                else if (btn.platform === "linkedin") window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer");
                else if (btn.platform === "copy") navigator.clipboard.writeText(url);
              }} style={{ background: btn.bg, border: "none", borderRadius: "4px", padding: "9px 18px", color: btn.color, fontSize: "0.86rem", cursor: "pointer", fontFamily: 'inherit', fontWeight: 500 }}>
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
