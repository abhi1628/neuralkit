// src/components/UserFeedback.jsx
import { useState, useEffect } from 'react';

export default function UserFeedback() {
  const [name,             setName]             = useState('');
  const [comment,          setComment]          = useState('');
  const [rating,           setRating]           = useState(0);
  const [hoverRating,      setHoverRating]      = useState(0);
  const [submitted,        setSubmitted]        = useState(false);
  const [submitting,       setSubmitting]       = useState(false);
  const [feedbacks,        setFeedbacks]        = useState([]);
  const [loadingFeedbacks, setLoadingFeedbacks] = useState(true);
  const [error,            setError]            = useState('');

  async function fetchFeedbacks() {
    try {
      const r = await fetch('/api/feedback');
      const data = await r.json();
      if (Array.isArray(data)) setFeedbacks(data);
    } catch { /* silent */ }
    setLoadingFeedbacks(false);
  }

  useEffect(() => {
    fetchFeedbacks();
    const interval = setInterval(fetchFeedbacks, 30000);
    return () => clearInterval(interval);
  }, []);

  async function submitFeedback() {
    if (rating === 0) return;
    setSubmitting(true); setError('');
    try {
      const r = await fetch('/api/feedback', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() || 'Anonymous', rating, message: comment.trim() }),
      });
      const data = await r.json();
      if (r.ok) {
        setSubmitted(true); setName(''); setComment(''); setRating(0);
        setTimeout(() => setSubmitted(false), 3000);
        fetchFeedbacks();
      } else setError(data.error || 'Failed to submit. Please try again.');
    } catch { setError('Connection error. Please try again.'); }
    setSubmitting(false);
  }

  const inputStyle = {
    width: '100%', background: 'var(--bg-primary)',
    border: '1px solid var(--border-medium)',
    borderRadius: '8px', padding: '12px 14px', color: 'var(--text-primary)',
    fontSize: '0.88rem', outline: 'none', boxSizing: 'border-box',
  };
  const focusOn  = e => { e.target.style.borderColor = 'var(--accent)'; };
  const focusOff = e => { e.target.style.borderColor = 'var(--border-medium)'; };
  const disabled = rating === 0 || submitting;

  return (
    <section style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 32px 64px' }}>
      <div className="panel" style={{ padding: '32px', maxWidth: '760px' }}>
        <div className="section-kicker">Feedback</div>
        <h2 className="section-title" style={{ fontSize: '1.3rem' }}>Tell me what to fix or build next</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: '6px 0 22px' }}>Ratings and comments appear below for everyone to read.</p>

        {!submitted ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginRight: '8px' }}>Your rating:</span>
              {[1,2,3,4,5].map(s => (
                <button key={s} type="button" onClick={() => setRating(s)} onMouseEnter={() => setHoverRating(s)} onMouseLeave={() => setHoverRating(0)}
                  style={{ background: 'none', border: 'none', fontSize: '1.35rem', cursor: 'pointer', padding: '0 2px' }}
                  aria-label={`Rate ${s} stars`}>
                  <span style={{ color: (hoverRating || rating) >= s ? '#e8a317' : 'var(--border-strong)' }}>★</span>
                </button>
              ))}
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: '8px' }}>{rating > 0 ? `${rating}/5` : ''}</span>
            </div>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name (optional)"
              style={inputStyle} onFocus={focusOn} onBlur={focusOff} aria-label="Your name" />
            <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="What worked, what didn't, what you'd like added…" rows={4}
              style={{ ...inputStyle, resize: 'vertical' }} onFocus={focusOn} onBlur={focusOff} aria-label="Your feedback" />
            {error && <div style={{ color: 'var(--error)', fontSize: '0.82rem' }}>{error}</div>}
            <button type="button" onClick={submitFeedback} disabled={disabled}
              className="btn btn-primary btn-sm"
              style={{ alignSelf: 'flex-start', opacity: disabled ? 0.5 : 1, cursor: disabled ? 'not-allowed' : 'pointer' }}
              aria-label="Submit feedback">
              {submitting ? <><span className="spinner" style={{ width: '12px', height: '12px' }} />Submitting…</> : 'Submit feedback'}
            </button>
          </div>
        ) : (
          <div style={{ padding: '16px 0' }}>
            <div style={{ color: 'var(--accent)', fontSize: '1rem', fontWeight: 600, marginBottom: '4px' }}>Thanks — your feedback is posted.</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>It now shows in the list below.</div>
          </div>
        )}

        <div style={{ marginTop: '28px', borderTop: '1px solid var(--border-subtle)', paddingTop: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Recent feedback</div>
            {feedbacks.length > 0 && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{feedbacks.length} review{feedbacks.length !== 1 ? 's' : ''}</div>}
          </div>
          {loadingFeedbacks && <div style={{ padding: '16px 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}><span className="spinner" style={{ marginRight: '8px' }} />Loading feedback…</div>}
          {!loadingFeedbacks && feedbacks.length === 0 && <div style={{ padding: '16px 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>No feedback yet.</div>}
          {feedbacks.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '480px', overflowY: 'auto', paddingRight: '4px' }}>
              {feedbacks.map(fb => (
                <div key={fb.id} style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '12px 16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>{fb.name}</span>
                      <span style={{ color: '#e8a317', fontSize: '0.8rem' }} aria-label={`${fb.rating} out of 5`}>{'★'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {new Date(fb.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  {/* React already escapes text; escapeHtml here showed &amp; / &#39; literally */}
                  {fb.message && <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{fb.message}</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
