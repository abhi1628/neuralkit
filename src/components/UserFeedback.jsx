// src/components/UserFeedback.jsx
//
// What changed
//  • Messages are shown as plain text. The old code escaped them AND React escaped them again, so "R&D <3" appeared as
//    "R&amp;D &lt;3"; and '☆'.repeat(5 - rating) crashed the whole page when a rating was above 5.
//  • Rating summary (average + breakdown), optional category, optional reply email (with consent), page context
//  • Works with moderation: if your message is held for review the thank-you says so (no false "visible to everyone")
//  • Spam resistance: hidden honeypot field, time-to-fill, 1-hour cooldown per browser, character counter
//  • No 30-second polling: loads once, refreshes when the tab becomes visible again (and CDN-cached on the server)
//  • Accessible star rating (radio group, arrow keys)

//  • Restyled to the site palette (CSS variables from appStyles.js) — no hard-coded colours, fonts or emoji

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { orderReviews } from '../lib/feedback';

const CATEGORIES = [['praise', 'Praise'], ['idea', 'Idea'], ['bug', 'Problem'], ['question', 'Question']];
const STAR = '#f97316'; // saffron (theme highlight colour)
const COOLDOWN_MS = 60 * 60 * 1000;
const REFRESH_AFTER_MS = 5 * 60 * 1000;
const LS_LAST = 'zeroapi:feedback:last';
const MAX_MSG = 500;

const clampStars = (v) => Math.min(5, Math.max(0, Math.round(Number(v)) || 0));
const mask = (n) => (!n || n === 'Anonymous' ? 'Anonymous' : String(n).split(' ').filter(Boolean).map((p) => `${[...p][0]}***`).join(' '));
const lastSent = () => { try { return Number(localStorage.getItem(LS_LAST)) || 0; } catch { return 0; } };

export default function UserFeedback({ embedded = false }) {
  const text1 = 'var(--text-primary)';
  const text2 = 'var(--text-secondary)';
  const text3 = 'var(--text-muted)';
  const line = 'var(--border-medium)';

  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [category, setCategory] = useState('');
  const [wantReply, setWantReply] = useState(false);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(''); // honeypot — humans never see or fill it
  const [done, setDone] = useState(null);     // 'published' | 'pending'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [feedbacks, setFeedbacks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cooling, setCooling] = useState(() => Date.now() - lastSent() < COOLDOWN_MS);
  const shownAt = useRef(Date.now());
  const loadedAt = useRef(0);
  const starRefs = useRef([]);

  const load = useCallback(async () => {
    loadedAt.current = Date.now();
    try {
      const [a, b] = await Promise.allSettled([fetch('/api/feedback').then((r) => r.json()), fetch('/api/feedback?summary=1').then((r) => r.json())]);
      if (a.status === 'fulfilled' && Array.isArray(a.value)) setFeedbacks(a.value.filter((f) => f && clampStars(f.rating) > 0));
      if (b.status === 'fulfilled' && b.value && typeof b.value.count === 'number') setSummary(b.value);
    } catch { /* keep what we have */ }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const onVisible = () => { if (document.visibilityState === 'visible' && Date.now() - loadedAt.current > REFRESH_AFTER_MS) load(); };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [load]);

  // Only reviews with a written comment are listed (newest first); star-only ratings still count in the summary.
  const written = useMemo(() => orderReviews(feedbacks).filter((f) => String(f.message || '').trim()), [feedbacks]);

  // summary falls back to the loaded list when the server cannot provide it
  const stats = useMemo(() => {
    if (summary && summary.count > 0) return summary;
    if (!feedbacks.length) return null;
    const dist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    feedbacks.forEach((f) => { dist[clampStars(f.rating)]++; });
    const count = feedbacks.length;
    return { count, average: Math.round((feedbacks.reduce((a, f) => a + clampStars(f.rating), 0) / count) * 10) / 10, distribution: dist };
  }, [summary, feedbacks]);

  async function submitFeedback() {
    if (rating === 0 || submitting || cooling) return;
    setSubmitting(true); setError('');
    try {
      const payload = {
        name: name.trim() || 'Anonymous', rating, message: comment.trim(), category: category || undefined,
        page: typeof window !== 'undefined' ? window.location.pathname : undefined,
        website, elapsed: Date.now() - shownAt.current,
        ...(wantReply && consent && email.trim() ? { email: email.trim(), consent: true } : {}),
      };
      const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      let data = {};
      try { data = await r.json(); } catch { /* non-JSON error page */ }
      if (r.ok) {
        const status = data && data.status === 'pending' ? 'pending' : 'published';
        try { localStorage.setItem(LS_LAST, String(Date.now())); } catch { /* private mode */ }
        setCooling(true); setDone(status);
        if (status === 'published') setFeedbacks((cur) => [{ id: `local-${Date.now()}`, name: mask(payload.name), rating, message: comment.trim(), created_at: new Date().toISOString(), category: category || undefined }, ...cur]);
        setName(''); setComment(''); setRating(0); setCategory(''); setEmail(''); setConsent(false); setWantReply(false);
        setTimeout(() => load(), 35000); // the list is CDN-cached for ~30 s
      } else setError((data && data.error) || 'Failed to submit. Please try again.');
    } catch { setError('Connection error. Please try again.'); }
    setSubmitting(false);
  }

  const inputStyle = {
    width: '100%', background: 'var(--bg-primary)', border: `1px solid ${line}`, borderRadius: '8px', padding: '12px 14px',
    color: text1, fontSize: '16px', outline: 'none', boxSizing: 'border-box',
  };
  const focusOn = (e) => { e.target.style.borderColor = 'var(--accent)'; };
  const focusOff = (e) => { e.target.style.borderColor = line; };
  const shown = hoverRating || rating;
  const onStarKey = (e, s) => {
    let next = 0;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = Math.min(5, s + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = Math.max(1, s - 1);
    else if (e.key === 'Home') next = 1; else if (e.key === 'End') next = 5; else return;
    e.preventDefault(); setRating(next); starRefs.current[next - 1]?.focus();
  };
  const disabled = rating === 0 || submitting;

  return (
    <Wrapper embedded={embedded}>
      <div className="panel" style={{ padding: embedded ? 'clamp(18px, 5vw, 32px)' : 'clamp(20px, 5vw, 32px)', maxWidth: embedded ? 'none' : '760px', minWidth: 0 }}>
        <div className="section-kicker">Feedback</div>
        <h2 className="section-title" style={{ fontSize: '1.3rem' }}>Tell me what to fix or build next</h2>
        <p style={{ color: text3, fontSize: '0.88rem', margin: '6px 0 22px' }}>A rating is enough. Comments help more.</p>

        {!done ? (
          cooling ? (
            <div style={{ padding: '14px 16px', borderRadius: 8, border: `1px solid ${line}`, color: text2, fontSize: '0.88rem', lineHeight: 1.6 }}>
              Thanks — you’ve already sent feedback recently. You can send more in about an hour.
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); submitFeedback(); }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} noValidate>
              <div role="radiogroup" aria-label="Rate your experience from 1 to 5 stars" style={{ display: 'flex', gap: '2px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.85rem', color: text2, flexBasis: '100%', marginBottom: 2 }}>Your rating</span>
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} type="button" ref={(el) => { starRefs.current[s - 1] = el; }} role="radio" aria-checked={rating === s} aria-label={`${s} star${s > 1 ? 's' : ''}`} tabIndex={rating === s || (rating === 0 && s === 1) ? 0 : -1}
                    onClick={() => setRating(s)} onKeyDown={(e) => onStarKey(e, s)} onMouseEnter={() => setHoverRating(s)} onMouseLeave={() => setHoverRating(0)}
                    style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', padding: '4px 3px', minWidth: 40, minHeight: 40 }}>
                    <span style={{ color: shown >= s ? STAR : 'var(--border-strong)' }}>★</span>
                  </button>
                ))}
                <span aria-live="polite" style={{ fontSize: '0.78rem', color: text3, marginLeft: '4px' }}>{rating > 0 ? `${rating}/5` : ''}</span>
              </div>

              <div role="group" aria-label="What kind of feedback is this?" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {CATEGORIES.map(([k, l]) => (
                  <button key={k} type="button" aria-pressed={category === k} onClick={() => setCategory(category === k ? '' : k)}
                    style={{ cursor: 'pointer', padding: '6px 12px', borderRadius: 999, fontSize: '0.8rem', fontWeight: 500, background: category === k ? 'var(--accent-light)' : 'transparent', color: category === k ? 'var(--accent)' : text2, border: `1px solid ${category === k ? 'var(--accent)' : line}` }}>{l}</button>
                ))}
              </div>

              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" maxLength={50} style={inputStyle} onFocus={focusOn} onBlur={focusOff} aria-label="Your name" autoComplete="name" />
              <div>
                <textarea value={comment} onChange={(e) => setComment(e.target.value.slice(0, MAX_MSG))} placeholder="What worked, what didn't, what you'd like added…" rows={4} maxLength={MAX_MSG} style={{ ...inputStyle, resize: 'vertical' }} onFocus={focusOn} onBlur={focusOff} aria-label="Your feedback" />
                <div style={{ textAlign: 'right', fontSize: '0.72rem', color: comment.length > MAX_MSG - 40 ? 'var(--warning)' : text3, marginTop: 4 }}>{comment.length}/{MAX_MSG}</div>
              </div>

              <div>
                <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: '0.85rem', color: text2, cursor: 'pointer' }}>
                  <input type="checkbox" checked={wantReply} onChange={(e) => setWantReply(e.target.checked)} /> I’d like a reply (optional)
                </label>
                {wantReply && (
                  <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" maxLength={120} style={inputStyle} onFocus={focusOn} onBlur={focusOff} aria-label="Your email for a reply" autoComplete="email" />
                    <label style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: '0.8rem', color: text3, cursor: 'pointer', lineHeight: 1.5 }}>
                      <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 3 }} /> You may use this email only to reply to my feedback. It is never shown publicly.
                    </label>
                  </div>
                )}
              </div>

              {/* honeypot: off-screen, not focusable, ignored by people and screen readers */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
                <label>Website <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
              </div>

              <div style={{ fontSize: '0.78rem', color: text3, lineHeight: 1.5 }}>Your name appears shortened (for example “A*** R***”). We note which page you’re on to help fix problems.</div>
              {error && <div role="alert" style={{ color: 'var(--error)', fontSize: '0.85rem' }}>{error}</div>}
              <button type="submit" disabled={disabled} aria-label="Submit feedback" className="btn btn-primary btn-sm"
                style={{ alignSelf: 'flex-start', minHeight: 44, opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}>
                {submitting ? <><span className="spinner" style={{ width: '12px', height: '12px' }} />Submitting…</> : 'Submit feedback'}
              </button>
              {wantReply && email.trim() && !consent && <div style={{ fontSize: '0.78rem', color: 'var(--warning)' }}>Tick the consent box, or your email won’t be sent.</div>}
            </form>
          )
        ) : (
          <div role="status" style={{ padding: '12px 0' }}>
            <div style={{ color: 'var(--accent)', fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Thanks for the feedback.</div>
            <div style={{ color: text3, fontSize: '0.85rem' }}>{done === 'pending' ? 'It will appear here after a quick review.' : 'It now shows in the list below.'}</div>
            <button type="button" onClick={() => setDone(null)} className="text-link" style={{ marginTop: 10, fontSize: '0.85rem' }}>OK</button>
          </div>
        )}

        <div style={{ marginTop: '28px', borderTop: '1px solid var(--border-subtle)', paddingTop: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: text1 }}>What others say</div>
            {stats && <div style={{ fontSize: '0.78rem', color: text3 }}>{stats.count} review{stats.count !== 1 ? 's' : ''}</div>}
          </div>

          {stats && (
            <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap', marginBottom: 18 }} aria-label={`Average rating ${stats.average} out of 5 from ${stats.count} reviews`}>
              <div style={{ minWidth: 84 }}>
                <div style={{ fontSize: '2rem', fontWeight: 700, color: text1, lineHeight: 1 }}>{stats.average.toFixed(1)}</div>
                <div style={{ color: STAR, fontSize: '0.9rem', letterSpacing: 2 }}>{'★'.repeat(Math.round(stats.average))}{'☆'.repeat(5 - Math.round(stats.average))}</div>
              </div>
              <div style={{ flex: 1, minWidth: 180, display: 'grid', gap: 4 }}>
                {[5, 4, 3, 2, 1].map((s) => { const n = stats.distribution[s] || 0; return (
                  <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.72rem', color: text3 }}>
                    <span style={{ width: 10 }}>{s}</span>
                    <div style={{ flex: 1, height: 6, borderRadius: 99, background: 'var(--bg-tertiary)', overflow: 'hidden' }}><div style={{ width: `${stats.count ? (n / stats.count) * 100 : 0}%`, height: '100%', background: STAR }} /></div>
                    <span style={{ width: 24, textAlign: 'right' }}>{n}</span>
                  </div>
                ); })}
              </div>
            </div>
          )}

          {loading && <div style={{ padding: '16px 0', color: text3, fontSize: '0.85rem' }}>Loading reviews…</div>}
          {!loading && feedbacks.length === 0 && <div style={{ padding: '16px 0', color: text3, fontSize: '0.85rem' }}>No feedback yet.</div>}
          {written.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '480px', overflowY: 'auto', paddingRight: '4px' }}>
              {written.map((fb, i) => {
                const stars = clampStars(fb.rating);
                const when = new Date(fb.created_at);
                const cat = CATEGORIES.find(([k]) => k === fb.category)?.[1] || (fb.category ? String(fb.category) : '');
                return (
                  <div key={fb.id ?? i} style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '12px 16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: 6 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.88rem', fontWeight: 600, color: text1 }}>{String(fb.name ?? 'Anonymous')}</span>
                        <span aria-label={`${stars} out of 5 stars`} style={{ color: STAR, fontSize: '0.8rem' }}>{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
                        {cat && <span style={{ fontSize: '0.7rem', color: text2, border: `1px solid ${line}`, borderRadius: 999, padding: '1px 8px' }}>{cat}</span>}
                      </div>
                      <span style={{ fontSize: '0.75rem', color: text3 }}>
                        {Number.isNaN(when.getTime()) ? '' : when.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    {fb.message ? <div style={{ fontSize: '0.86rem', color: text2, lineHeight: 1.6, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{String(fb.message)}</div> : null}
                  </div>
                );
              })}
            </div>
          )}
          {!loading && feedbacks.length > written.length && (
            <div style={{ marginTop: 10, fontSize: '0.75rem', color: text3 }}>
              {written.length ? '+ ' : ''}{feedbacks.length - written.length} {feedbacks.length - written.length === 1 ? 'rating' : 'ratings'} without a comment
            </div>
          )}
        </div>
      </div>
    </Wrapper>
  );
}

// Standalone it brings its own page section; embedded it sits inside the home page's Ask + Feedback grid.
function Wrapper({ embedded, children }) {
  if (embedded) return children;
  return <section style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 clamp(16px, 4vw, 32px) 64px' }}>{children}</section>;
}
