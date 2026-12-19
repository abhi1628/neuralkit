// src/components/AdSlot.jsx: one Google AdSense ad unit.
//
// OFF by default. It shows nothing until you set these in Vercel → Settings → Environment Variables
// (then redeploy):
//   VITE_ADS_ENABLED              = 1
//   VITE_AD_SLOT_IN_ARTICLE       = <data-ad-slot number of your "in article" display unit>
//   VITE_AD_SLOT_END_OF_ARTICLE   = <data-ad-slot number of your "end of article" display unit>
// A placement whose slot number is missing renders nothing.
//
// Why a component: this site is a single-page app. AdSense only fills an <ins> once, so every
// page change needs a fresh <ins> and a new adsbygoogle.push(). Keying the unit by the page path
// does exactly that. Unfilled units are hidden so readers never see an empty box.
//
// Used on articles (Blog.jsx) and tutorial parts (TutorialPost.jsx); not on BreakIt challenges or tools.
// The AdSense script itself is already in index.html. Keep ads OUT of tools and away from
// buttons (Run, Submit, Show solution): accidental clicks get accounts flagged.
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const CLIENT = "ca-pub-5748273843361979";
const ENABLED = import.meta.env.VITE_ADS_ENABLED === "1";
const SLOTS = {
  inArticle: import.meta.env.VITE_AD_SLOT_IN_ARTICLE,
  endOfArticle: import.meta.env.VITE_AD_SLOT_END_OF_ARTICLE,
};

const CSS = `
.zx-ad{margin:40px 0;text-align:center}
.zx-ad-label{font-size:0.7rem;letter-spacing:0.04em;color:var(--text-muted,#5f6b76);margin-bottom:6px}
.zx-ad:has(ins[data-ad-status="unfilled"]){display:none}
`;

function Unit({ slot }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    // React StrictMode runs effects twice in development; AdSense throws if one <ins> is pushed twice.
    if (!el || el.getAttribute("data-adsbygoogle-status")) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* ad blocker or script not loaded */ }
  }, []);
  return (
    <ins
      ref={ref}
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client={CLIENT}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}

export default function AdSlot({ placement = "inArticle" }) {
  const { pathname } = useLocation();
  const slot = SLOTS[placement];
  if (!ENABLED || !slot) return null;

  // Never request real ads from your laptop: impressions there count as invalid traffic.
  const host = typeof window !== "undefined" ? window.location.hostname : "";
  if (import.meta.env.DEV || /^(localhost|127\.|192\.168\.|10\.)/.test(host)) {
    return (
      <div style={{ margin: "40px 0", padding: "28px", border: "1px dashed var(--border-strong,#c3cec9)", borderRadius: "8px", textAlign: "center", fontSize: "0.8rem", color: "var(--text-muted,#5f6b76)" }}>
        Ad slot: {placement} (shown only on the live site)
      </div>
    );
  }

  return (
    <aside className="zx-ad" aria-label="Advertisement">
      <style>{CSS}</style>
      <div className="zx-ad-label">Advertisement</div>
      <Unit key={`${pathname}|${slot}`} slot={slot} />
    </aside>
  );
}
