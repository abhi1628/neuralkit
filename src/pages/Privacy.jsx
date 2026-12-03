// src/pages/Privacy.jsx
// Plain-language privacy policy. The text lives in src/data/privacyContent.js.
import { useNavigate } from "react-router-dom";
import { UPDATED, CONTACT, SUMMARY, SECTIONS } from "../data/privacyContent";

// turn bare https:// links in a sentence into real links
function Linked({ text }) {
  const parts = text.split(/(https:\/\/[^\s)]+)/g);
  return parts.map((p, i) =>
    p.startsWith("https://")
      ? <a key={i} href={p} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent, #0d6e63)", overflowWrap: "anywhere" }}>{p.replace(/^https:\/\//, "")}</a>
      : <span key={i}>{p}</span>
  );
}

export default function Privacy() {
  const navigate = useNavigate();
  const text1 = "var(--text-primary, #1c1b19)";
  const text2 = "var(--text-secondary, #3d3b37)";
  const text3 = "var(--text-muted, #6b6862)";
  const line = "var(--border-medium, #e2ded6)";

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary, #fbfaf7)", color: text1 }}>
      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "96px 24px 80px" }}>
        <button onClick={() => navigate("/")} style={{ background: "none", border: "none", padding: 0, color: text3, fontSize: "0.88rem", cursor: "pointer", marginBottom: "32px" }}>
          ← Back to ZeroAPI
        </button>

        <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--accent, #0d6e63)", marginBottom: "8px" }}>Legal</div>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 2.6rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.15, margin: "0 0 8px" }}>Privacy Policy</h1>
        <p style={{ fontSize: "0.88rem", color: text3, margin: "0 0 32px" }}>Last updated: {UPDATED}</p>

        <section aria-label="Summary" style={{ background: "var(--bg-secondary, #fff)", border: `1px solid ${line}`, borderRadius: "12px", padding: "20px 24px", marginBottom: "36px" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 600, margin: "0 0 12px" }}>In short</h2>
          <ul style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "8px" }}>
            {SUMMARY.map((s) => <li key={s} style={{ fontSize: "0.92rem", lineHeight: 1.6, color: text2 }}>{s}</li>)}
          </ul>
        </section>

        {SECTIONS.map((s) => (
          <section key={s.title} style={{ marginBottom: "28px" }}>
            <h2 style={{ fontSize: "1.15rem", fontWeight: 600, margin: "0 0 10px" }}>{s.title}</h2>
            {s.body.map((p, i) => (
              <p key={i} style={{ fontSize: "0.95rem", lineHeight: 1.75, color: text2, margin: "0 0 10px" }}><Linked text={p} /></p>
            ))}
          </section>
        ))}

        <section style={{ marginBottom: "28px" }}>
          <h2 style={{ fontSize: "1.15rem", fontWeight: 600, margin: "0 0 10px" }}>10. Contact</h2>
          <p style={{ fontSize: "0.95rem", lineHeight: 1.75, color: text2, margin: 0 }}>
            For anything about your data, email <a href={`mailto:${CONTACT}`} style={{ color: "var(--accent, #0d6e63)" }}>{CONTACT}</a>.
          </p>
        </section>

        <div style={{ borderTop: `1px solid ${line}`, paddingTop: "20px", fontSize: "0.8rem", color: text3 }}>
          © {new Date().getFullYear()} ZeroAPI · Made in Jabalpur, India
        </div>
      </main>
    </div>
  );
}
