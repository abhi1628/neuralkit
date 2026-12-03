// src/pages/About.jsx — the text lives in src/data/aboutContent.js
import { useNavigate } from "react-router-dom";
import { TITLE, INTRO, MISSION, CREDENTIALS, BOOK_URL, YOUTUBE_URL, EMAIL, LOCATION, BUSINESS } from "../data/aboutContent";

export default function About() {
  const navigate = useNavigate();
  const text1 = "var(--text-primary, #1c1b19)";
  const text2 = "var(--text-secondary, #3d3b37)";
  const text3 = "var(--text-muted, #6b6862)";
  const accent = "var(--accent, #0d6e63)";
  const line = "var(--border-medium, #e2ded6)";
  const p = { fontSize: "1rem", lineHeight: 1.8, color: text2, margin: "0 0 14px" };
  const h2 = { fontSize: "1.25rem", fontWeight: 600, color: text1, margin: "36px 0 12px" };
  const btn = { display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 20px", borderRadius: "8px", fontSize: "0.92rem", fontWeight: 600, textDecoration: "none" };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary, #fbfaf7)", color: text1 }}>
      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "96px 24px 80px" }}>
        <button onClick={() => navigate("/")} style={{ background: "none", border: "none", padding: 0, color: text3, fontSize: "0.88rem", cursor: "pointer", marginBottom: "32px" }}>
          ← Back to ZeroAPI
        </button>

        <div style={{ fontSize: "0.8rem", fontWeight: 600, color: accent, marginBottom: "8px" }}>About</div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.6rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.15, margin: "0 0 24px" }}>{TITLE}</h1>

        {INTRO.map((t) => <p key={t} style={p}>{t}</p>)}

        <h2 style={h2}>Why ZeroAPI exists</h2>
        {MISSION.map((t) => <p key={t} style={p}>{t}</p>)}

        <h2 style={h2}>Credentials</h2>
        <ul style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "8px" }}>
          {CREDENTIALS.map((c) => <li key={c} style={{ fontSize: "1rem", lineHeight: 1.6, color: text2 }}>{c}</li>)}
        </ul>

        <h2 style={h2}>Contact</h2>
        <p style={p}>Email: <a href={`mailto:${EMAIL}`} style={{ color: accent }}>{EMAIL}</a><br />Location: {LOCATION}</p>

        <section style={{ marginTop: "28px", padding: "20px 22px", border: `1px solid ${line}`, borderRadius: "12px", background: "var(--bg-secondary, #fff)" }}>
          <h2 style={{ ...h2, margin: "0 0 10px", fontSize: "1.05rem" }}>Business registration</h2>
          <p style={{ ...p, margin: "0 0 6px" }}>ZeroAPI is operated by <strong style={{ color: text1 }}>{BUSINESS.name}</strong>.</p>
          <p style={{ ...p, margin: "0 0 10px", overflowWrap: "anywhere" }}>Udyam Registration No.: <strong style={{ color: text1 }}>{BUSINESS.udyam}</strong></p>
          <a href={BUSINESS.verifyUrl} target="_blank" rel="noopener noreferrer" style={{ color: accent, fontSize: "0.9rem" }}>Verify on the official Udyam portal ↗</a>
        </section>

        <div style={{ marginTop: "32px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, background: accent, color: "var(--on-accent, #fff)" }}>See the book on Amazon</a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" style={{ ...btn, border: `1px solid ${line}`, color: text1 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="5" fill="#ff0000" /><polygon points="9.5,7.5 9.5,16.5 17,12" fill="#fff" /></svg>
            pyofpython on YouTube
          </a>
        </div>
      </main>
    </div>
  );
}
