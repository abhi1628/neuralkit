// src/components/UserFeedback.jsx: "Write to Prof. Singh" on the homepage. One box first; stars, kind and name appear once someone writes.
//  • Works with moderation: if a message is held for review, the thank-you says so
//  • Spam resistance: hidden honeypot field, time to fill, one message an hour per browser, character counter
//  • What others wrote is shown only when there is something to show
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { orderReviews } from '../lib/feedback';

const CATEGORIES = [['idea', 'An idea'], ['bug', 'A problem'], ['question', 'A question'], ['praise', 'Praise']];
const COOLDOWN_MS = 60 * 60 * 1000, REFRESH_AFTER_MS = 5 * 60 * 1000, LS_LAST = 'zeroapi:feedback:last', MAX_MSG = 500;
const clampStars = (v) => Math.min(5, Math.max(0, Math.round(Number(v)) || 0));
const mask = (n) => (!n || n === 'Anonymous' ? 'Anonymous' : String(n).split(' ').filter(Boolean).map((p) => `${[...p][0]}***`).join(' '));
const cooling = () => { try { return Date.now() - (Number(localStorage.getItem(LS_LAST)) || 0) < COOLDOWN_MS; } catch { return false; } };
const EMPTY = { message: '', rating: 0, category: '', name: '', reply: false, email: '', consent: false, website: '' };

export default function UserFeedback() {
  const [f, setF] = useState(EMPTY), [hover, setHover] = useState(0), [sent, setSent] = useState(() => (cooling() ? 'before' : '')), [busy, setBusy] = useState(false), [error, setError] = useState(''), [every, setEvery] = useState(false);
  const [all, setAll] = useState([]), [summary, setSummary] = useState(null);
  const [shownAt] = useState(() => Date.now()), loadedAt = useRef(0), stars = useRef([]);
  const set = (patch) => { setF((c) => ({ ...c, ...patch })); setError(''); };

  const load = useCallback(async () => {
    loadedAt.current = Date.now();
    const [a, b] = await Promise.allSettled([fetch('/api/feedback').then((r) => r.json()), fetch('/api/feedback?summary=1').then((r) => r.json())]);
    if (a.status === 'fulfilled' && Array.isArray(a.value)) setAll(a.value.filter((x) => x && clampStars(x.rating) > 0));
    if (b.status === 'fulfilled' && typeof b.value?.count === 'number') setSummary(b.value);
  }, []);
  useEffect(() => {
    load(); // eslint-disable-line react-hooks/set-state-in-effect -- loads from the server
    const back = () => { if (document.visibilityState === 'visible' && Date.now() - loadedAt.current > REFRESH_AFTER_MS) load(); };
    document.addEventListener('visibilitychange', back);
    return () => document.removeEventListener('visibilitychange', back);
  }, [load]);
  const written = useMemo(() => orderReviews(all).filter((x) => String(x.message || '').trim()).slice(0, 6), [all]);
  const stats = summary?.count >= 3 ? summary : null; // an average of one or two ratings says nothing

  const started = f.message.trim() || f.rating > 0;
  const send = async (e) => {
    e.preventDefault();
    if (busy) return;
    if (!f.message.trim() && !f.rating) { setError('Write a few words first.'); return; }
    if (!f.rating) { setError('Please choose the stars too.'); stars.current[0]?.focus(); return; }
    if (f.reply && f.email.trim() && !f.consent) { setError('Tick the box under your email, or leave the email out.'); return; }
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        name: f.name.trim() || 'Anonymous', rating: f.rating, message: f.message.trim(), category: f.category || undefined, page: window.location.pathname,
        website: f.website, elapsed: Date.now() - shownAt, ...(f.reply && f.consent && f.email.trim() ? { email: f.email.trim(), consent: true } : {}),
      }) });
      const data = await r.json().catch(() => ({}));
      if (r.ok) {
        const status = data?.status === 'pending' ? 'pending' : 'published';
        try { localStorage.setItem(LS_LAST, String(Date.now())); } catch { /* private window */ }
        if (status === 'published' && f.message.trim()) setAll((c) => [{ id: `local-${Date.now()}`, name: mask(f.name.trim()), rating: f.rating, message: f.message.trim(), created_at: new Date().toISOString() }, ...c]);
        setSent(status); setF(EMPTY);
      } else setError(data?.error || 'It could not be sent. Please try again.');
    } catch { setError('No connection. Please try again.'); }
    setBusy(false);
  };
  const onStar = (e, s) => {
    const next = { ArrowRight: Math.min(5, s + 1), ArrowUp: Math.min(5, s + 1), ArrowLeft: Math.max(1, s - 1), ArrowDown: Math.max(1, s - 1), Home: 1, End: 5 }[e.key];
    if (next) { e.preventDefault(); set({ rating: next }); stars.current[next - 1]?.focus(); }
  };

  return (
    <>
      <div className="bd-write">
      <h2 id="write-t">Write to Prof. Singh</h2>
      {sent ? <p className="fb-done" role="status">{sent === 'before' ? 'You wrote recently. Thank you. You can write again in about an hour.' : sent === 'pending' ? 'Thank you. Your message is with him. It appears here after a quick check.' : 'Thank you. Your message is with him.'}</p> : (
        <form onSubmit={send} noValidate>
          <label htmlFor="fb-m">What should be fixed or built next?</label>
          <textarea id="fb-m" rows={3} maxLength={MAX_MSG} value={f.message} onChange={(e) => set({ message: e.target.value })} placeholder="A lab for my subject, a mistake you found, or what helped you" />
          {started ? (
            <div className="fb-more">
              <div role="radiogroup" aria-label="Your rating of ZeroAPI, 1 to 5 stars" className="fb-stars" onMouseLeave={() => setHover(0)}>
                <span>ZeroAPI so far</span>
                {[1, 2, 3, 4, 5].map((s) => <button key={s} type="button" ref={(el) => { stars.current[s - 1] = el; }} role="radio" aria-checked={f.rating === s} aria-label={`${s} star${s > 1 ? 's' : ''}`} tabIndex={f.rating === s || (!f.rating && s === 1) ? 0 : -1} className={(hover || f.rating) >= s ? 'on' : ''} onClick={() => set({ rating: s })} onKeyDown={(e) => onStar(e, s)} onMouseEnter={() => setHover(s)}>★</button>)}
              </div>
              <div role="group" aria-label="What is it?" className="fb-kind">{CATEGORIES.map(([k, l]) => <button key={k} type="button" aria-pressed={f.category === k} onClick={() => set({ category: f.category === k ? '' : k })}>{l}</button>)}</div>
              <label>Your name, if you like<input value={f.name} maxLength={50} autoComplete="name" onChange={(e) => set({ name: e.target.value })} /></label>
              <label className="fb-tick"><input type="checkbox" checked={f.reply} onChange={(e) => set({ reply: e.target.checked })} /> I would like a reply</label>
              {f.reply && <><label>Your email<input type="email" value={f.email} maxLength={120} autoComplete="email" onChange={(e) => set({ email: e.target.value })} /></label><label className="fb-tick"><input type="checkbox" checked={f.consent} onChange={(e) => set({ consent: e.target.checked })} /> Use it only to answer me. It is never shown.</label></>}
              <p className="fb-note">Your message can appear below, with your name shortened to A*** R***. {MAX_MSG - f.message.length} characters left.</p>
            </div>
          ) : null}
          <div aria-hidden="true" className="fb-trap"><label>Website<input type="text" name="website" value={f.website} tabIndex={-1} autoComplete="off" onChange={(e) => set({ website: e.target.value })} /></label></div>
          {error && <p role="alert" className="fb-err">{error}</p>}
          <div className="bd-row"><button type="submit" className="bd-btn" disabled={busy}>{busy ? 'Sending' : 'Send'}</button>{!started && <span>It goes to him, not to an AI.</span>}</div>
        </form>
      )}
      </div>
      {written.length > 0 && (
        <div className="fb-wall">
          <div className="fb-sum"><h3>What others wrote</h3>{stats ? <p><b>{stats.average.toFixed(1)}</b> of 5, from {stats.count} ratings</p> : null}{written.length > 3 && <button type="button" className="bd-link" aria-expanded={every} onClick={() => setEvery(!every)}>{every ? 'Show fewer' : `Show all ${written.length}`}</button>}</div>
          <ul>{(every ? written : written.slice(0, 3)).map((x, i) => { const n = clampStars(x.rating), when = new Date(x.created_at); return <li key={x.id ?? i}><p>{String(x.message)}</p><small>{String(x.name ?? 'Anonymous')}, <span aria-label={`${n} of 5 stars`}>{'★'.repeat(n)}</span>{Number.isNaN(+when) ? '' : `, ${when.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`}</small></li>; })}</ul>
        </div>
      )}
    </>
  );
}
