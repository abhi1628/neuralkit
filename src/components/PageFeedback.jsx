// src/components/PageFeedback.jsx — "Was this helpful?" at the end of articles, tutorials, tools, lab programs
// and BreakIt challenges. The rating is filed under this page, and the page shows its own reviews once it has
// a few written ones. Rules and API calls: src/lib/feedback.js.
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  pageKey, fetchPageFeedback, postFeedback, ratedRecently, markRated, maskName, clampStars,
  MIN_REVIEWS_TO_SHOW, MAX_REVIEWS_SHOWN,
} from '../lib/feedback';
import { trackEvent } from '../utils';

const STAR = '#f97316'; // saffron, as on the home page feedback wall
const PROMPT = { 1: 'What was wrong or missing?', 2: 'What was wrong or missing?', 3: 'What would have made it better?', 4: 'What helped, and what could be better?', 5: 'What helped you? Your words may appear on this page.' };
const fmtDate = (iso) => { try { return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); } catch { return ''; } };

// Keyed by page, so moving to another article starts with a fresh form.
export default function PageFeedback({ what = 'page' }) {
  const page = pageKey(useLocation().pathname);
  return <PageFeedbackForm key={page} page={page} what={what} />;
}

function PageFeedbackForm({ page, what }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null); // 'published' | 'pending'
  const [already] = useState(() => ratedRecently(page));
  const [data, setData] = useState({ count: 0, average: 0, reviews: [] });
  const shownAt = useRef(0);
  const starRefs = useRef([]);

  useEffect(() => {
    let live = true;
    shownAt.current = Date.now();
    fetchPageFeedback(page).then((d) => { if (live) setData(d); });
    return () => { live = false; };
  }, [page]);

  const send = async () => {
    if (!rating || sending) return;
    setSending(true); setError('');
    const res = await postFeedback({ rating, message: comment.trim(), name: name.trim() || 'Anonymous', page, website, elapsed: Date.now() - shownAt.current });
    setSending(false);
    if (!res.ok) { setError(res.error); return; }
    markRated(page);
    trackEvent('page_feedback', { page, rating, with_comment: !!comment.trim() });
    setDone(res.status);
    if (res.status === 'published') {
      setData((d) => ({
        count: d.count + 1,
        average: Math.round(((d.average * d.count + rating) / (d.count + 1)) * 10) / 10,
        reviews: comment.trim() ? [{ id: `local-${Date.now()}`, name: maskName(name.trim() || 'Anonymous'), rating, message: comment.trim(), created_at: new Date().toISOString() }, ...d.reviews] : d.reviews,
      }));
    }
  };

  const onStarKey = (e, s) => {
    let next;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = Math.min(5, s + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = Math.max(1, s - 1);
    else return;
    e.preventDefault(); setRating(next); starRefs.current[next - 1]?.focus();
  };

  const written = data.reviews.filter((r) => (r.message || '').trim());
  const showReviews = written.length >= MIN_REVIEWS_TO_SHOW;
  const shown = hover || rating;
  const input = { width: '100%', boxSizing: 'border-box', background: 'var(--bg-primary)', border: '1px solid var(--border-medium)', borderRadius: 8, padding: '10px 12px', color: 'var(--text-primary)', fontSize: '16px', fontFamily: 'inherit' };
  const label = { fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600 };

  return (
    <section aria-label="Reader feedback" style={{ margin: '48px 0 8px', border: '1px solid var(--border-medium)', borderRadius: 14, background: 'var(--bg-secondary)', padding: 'clamp(16px, 4vw, 24px)', textAlign: 'left' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 10 }}>
        <div style={label}>Reader feedback</div>
        {data.count >= MIN_REVIEWS_TO_SHOW && (
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <span style={{ color: STAR }}>★</span> <strong style={{ color: 'var(--text-primary)' }}>{data.average.toFixed(1)}</strong> from {data.count} {data.count === 1 ? 'rating' : 'ratings'}
          </div>
        )}
      </div>

      {done ? (
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6 }}>
          {done === 'pending' ? 'Thank you. Your comment will appear after a quick check.' : 'Thank you. Your rating helps decide what gets improved next.'}
        </p>
      ) : already ? (
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem' }}>You rated this {what} recently. Thank you.</p>
      ) : (
        <>
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1.02rem', marginBottom: 8 }}>Was this {what} helpful?</div>
          <div role="radiogroup" aria-label="Your rating" style={{ display: 'flex', gap: 4, marginBottom: rating ? 14 : 0 }} onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} ref={(el) => { starRefs.current[s - 1] = el; }} type="button" role="radio" aria-checked={rating === s} aria-label={`${s} out of 5`}
                tabIndex={rating ? (rating === s ? 0 : -1) : (s === 1 ? 0 : -1)}
                onClick={() => setRating(s)} onMouseEnter={() => setHover(s)} onKeyDown={(e) => onStarKey(e, s)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '2px 4px', fontSize: '1.7rem', lineHeight: 1, color: shown >= s ? STAR : 'var(--border-strong)', minWidth: 40, minHeight: 40 }}>★</button>
            ))}
          </div>
          {rating > 0 && (
            <div style={{ display: 'grid', gap: 10 }}>
              <textarea value={comment} onChange={(e) => setComment(e.target.value.slice(0, 500))} rows={3} placeholder={PROMPT[rating]} aria-label="Comment (optional)" style={{ ...input, resize: 'vertical' }} />
              <input value={name} onChange={(e) => setName(e.target.value.slice(0, 50))} placeholder="Your name (optional)" aria-label="Your name (optional)" style={input} />
              <input value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <button type="button" onClick={send} disabled={sending} className="btn btn-primary btn-sm">{sending ? 'Sending…' : 'Send'}</button>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Names are shortened (A*** S***). No links.</span>
              </div>
              {error && <div role="alert" style={{ color: 'var(--error)', fontSize: '0.84rem' }}>{error}</div>}
            </div>
          )}
        </>
      )}

      {showReviews && (
        <div style={{ marginTop: 20, borderTop: '1px solid var(--border-subtle)', paddingTop: 16 }}>
          <div style={{ ...label, color: 'var(--text-muted)', marginBottom: 10 }}>What readers say</div>
          <div style={{ display: 'grid', gap: 12 }}>
            {written.slice(0, MAX_REVIEWS_SHOWN).map((r) => (
              <figure key={r.id} style={{ margin: 0 }}>
                <blockquote style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{r.message}</blockquote>
                <figcaption style={{ marginTop: 4, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span style={{ color: STAR }} aria-label={`${clampStars(r.rating)} out of 5`}>{'★'.repeat(clampStars(r.rating))}</span> · {r.name || 'Anonymous'}{r.created_at ? ` · ${fmtDate(r.created_at)}` : ''}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
