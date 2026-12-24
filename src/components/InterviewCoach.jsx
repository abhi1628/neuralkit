// src/components/InterviewCoach.jsx
import { useState, useEffect, useRef } from 'react';
import { useTheme } from '../ThemeContext';
import { INTERVIEW_ROLES, INTERVIEW_LEVELS, TOOL_MODELS } from '../constants';
import { getQuestions, evaluateAnswer } from '../lib/interviewCore';

export default function InterviewCoach() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const ac = isDark ? '#34d399' : '#047857';

  const [step,      setStep]      = useState('setup');
  const [role,      setRole]      = useState(INTERVIEW_ROLES[0]);
  const [level,     setLevel]     = useState(INTERVIEW_LEVELS[0]);
  const [qNum,      setQNum]      = useState(0);
  const [questions, setQuestions] = useState([]);
  const [answer,    setAnswer]    = useState('');
  const [results,   setResults]   = useState([]);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [timeLeft,  setTimeLeft]  = useState(120);
  const [timerActive, setTimerActive] = useState(false);
  const timerRef = useRef(null);
  const topRef   = useRef(null);
  const TOTAL_Q  = 7;

  useEffect(() => {
    if (timerActive && timeLeft > 0) { timerRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000); }
    else if (timeLeft === 0)         { clearInterval(timerRef.current); }
    return () => clearInterval(timerRef.current);
  }, [timerActive, timeLeft]);

  useEffect(() => { topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, [step]);

  async function startInterview() {
    setLoading(true); setError('');
    try {
      const qs = await getQuestions({ role, level, total: TOTAL_Q, model: TOOL_MODELS.interviewQuestions });
      setQuestions(qs); setQNum(0); setResults([]); setAnswer('');
      setTimeLeft(120); setTimerActive(true); setStep('interview');
    } catch (e) { setError(e.message || 'Failed to load questions. Please try again.'); }
    setLoading(false);
  }

  async function submitAnswer() {
    if (!answer.trim()) return;
    setTimerActive(false); clearInterval(timerRef.current);
    setLoading(true); setError('');
    try {
      const mark = await evaluateAnswer({ question: questions[qNum], answer, role, level, model: TOOL_MODELS.interviewEval });
      setResults(prev => [...prev, { q: questions[qNum].q, a: answer, time: 120 - timeLeft, ...mark }]);
      if (qNum + 1 >= questions.length) { setStep('report'); }
      else { setQNum(q => q + 1); setAnswer(''); setTimeLeft(120); setTimerActive(true); }
    } catch (e) { setError(e.message || 'The answer could not be checked. Please submit it again.'); } // the answer stays in the box
    setLoading(false);
  }

  function skipQuestion() {
    setTimerActive(false); clearInterval(timerRef.current); setError('');
    const skipped = { q: questions[qNum].q, a: '', score: 0, points: questions[qNum].points.map(point => ({ point, worth: 0, quote: '' })), improvement: '', sample: '', time: 120 - timeLeft };
    setResults(prev => [...prev, skipped]);
    if (qNum + 1 >= questions.length) setStep('report');
    else { setQNum(q => q + 1); setAnswer(''); setTimeLeft(120); setTimerActive(true); }
  }

  const timerColor = timeLeft <= 30 ? '#ff6b6b' : timeLeft <= 60 ? (isDark ? '#febc2e' : '#ea580c') : ac;
  const mins = Math.floor(timeLeft / 60), secs = timeLeft % 60;

  const good = isDark ? '#34d399' : '#047857', half = isDark ? '#febc2e' : '#9a5b00', bad = isDark ? '#f87171' : '#c02626', soft = isDark ? 'rgba(255,255,255,0.62)' : 'rgba(0,0,0,0.62)';

  if (step === 'report') {
    const avg = (results.reduce((a, r) => a + r.score, 0) / results.length).toFixed(1);
    const grade = avg >= 8 ? { label: 'Excellent', color: good } : avg >= 6 ? { label: 'Good', color: good } : avg >= 4 ? { label: 'Average', color: half } : { label: 'Needs Work', color: bad };
    return (
      <div ref={topRef} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ background: 'rgba(52,211,153,0.04)', border: '1px solid rgba(52,211,153,0.2)', borderRadius: '14px', padding: '24px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.65rem', color: ac, marginBottom: '8px' }}>INTERVIEW COMPLETE</div>
          <div style={{ fontSize: '3rem', fontWeight: 800, fontFamily: "'IBM Plex Sans',sans-serif", color: grade.color }}>{avg}<span style={{ fontSize: '1.2rem', color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}>/10</span></div>
          <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.85rem', color: grade.color, marginBottom: '4px' }}>{grade.label}</div>
          <div style={{ fontSize: '0.8rem', color: isDark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.5)' }}>{role} · {level}</div>
        </div>
        {results.map((r, i) => {
          const sc = r.score >= 7 ? good : r.score >= 5 ? half : bad;
          return (
            <div key={i} style={{ background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)'}`, borderRadius: '12px', padding: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', gap: '10px' }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', color: isDark ? '#fff' : '#1a1a1a', lineHeight: 1.5 }}>Q{i+1}. {r.q}</div>
                <div style={{ background: `${sc}20`, border: `1px solid ${sc}`, borderRadius: '8px', padding: '3px 12px', fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.75rem', color: sc, flexShrink: 0, fontWeight: 700 }}>{r.score}/10</div>
              </div>
              <div style={{ fontSize: '0.86rem', color: soft, marginBottom: '10px', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{r.a || 'Skipped.'}</div>
              {r.points.length > 0 && (
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 10px', display: 'grid', gap: '7px' }}>
                  {r.points.map((p, k) => (
                    <li key={k} style={{ fontSize: '0.86rem', lineHeight: 1.5, color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.78)' }}>
                      <b style={{ color: p.worth === 1 ? good : p.worth ? half : bad }}>{p.worth === 1 ? 'Said' : p.worth ? 'Partly' : 'Missing'}:</b> {p.point}
                      {p.quote && <span style={{ display: 'block', color: soft }}>You wrote: “{p.quote}”</span>}
                    </li>
                  ))}
                </ul>
              )}
              {r.improvement && <div style={{ fontSize: '0.86rem', color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.78)', marginBottom: '6px' }}><b>Next time:</b> {r.improvement}</div>}
              {r.sample && <details style={{ fontSize: '0.86rem', color: soft }}><summary style={{ cursor: 'pointer' }}>A good answer</summary><p style={{ margin: '8px 0 0', lineHeight: 1.6 }}>{r.sample}</p></details>}
              <div style={{ fontSize: '0.7rem', color: soft, marginTop: '8px', fontFamily: "'IBM Plex Mono',monospace" }}>⏱ {r.time}s</div>
            </div>
          );
        })}
        {error && <div className="error-box">⚠ {error}</div>}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => { setStep('setup'); setResults([]); setQuestions([]); setQNum(0); setAnswer(''); setError(''); }} className="action-btn" style={{ color: ac, borderColor: ac }}>↺ New Interview</button>
        </div>
      </div>
    );
  }

  if (step === 'interview') return (
    <div ref={topRef} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.65rem', color: ac }}>QUESTION {qNum + 1} OF {questions.length} · {role}</div>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.9rem', color: timerColor, fontWeight: 700 }}>⏱ {String(mins).padStart(2,'0')}:{String(secs).padStart(2,'0')}</div>
      </div>
      <div style={{ height: '4px', background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)', borderRadius: '2px' }}>
        <div style={{ width: `${((qNum + 1) / questions.length) * 100}%`, height: '100%', background: 'var(--accent)', borderRadius: '2px', transition: 'width 0.4s' }} />
      </div>
      <div style={{ background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`, borderRadius: '12px', padding: '20px' }}>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.65rem', color: ac, marginBottom: '10px' }}>INTERVIEWER ASKS</div>
        <div style={{ fontSize: '1rem', fontWeight: 600, color: isDark ? '#fff' : '#1a1a1a', lineHeight: 1.6 }}>{questions[qNum].q}</div>
      </div>
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.65rem', color: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.5)', marginBottom: '8px' }}>YOUR ANSWER</div>
        <textarea value={answer} onChange={e => setAnswer(e.target.value)} aria-label="Your answer" placeholder="Type your answer here..." rows={5} className="tool-textarea" />
      </div>
      {timeLeft === 0 && !loading && <div role="status" style={{ fontSize: '0.86rem', color: soft }}>Time is up. Finish the sentence and submit, or skip.</div>}
      {error && <div className="error-box" role="alert">⚠ {error}</div>}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button onClick={submitAnswer} disabled={loading || !answer.trim()} className={`run-btn ${loading || !answer.trim() ? 'run-btn-disabled' : ''}`} style={{ flex: '1' }}>
          {loading ? <><span className="spinner" />Evaluating...</> : 'Submit Answer →'}
        </button>
        <button onClick={skipQuestion} disabled={loading} className="action-btn">Skip</button>
      </div>
    </div>
  );

  // Setup screen
  return (
    <div ref={topRef} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.65rem', color: ac, marginBottom: '10px' }}>SELECT ROLE</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {INTERVIEW_ROLES.map(r => (
            <button key={r} onClick={() => setRole(r)} style={{ background: role === r ? ac : 'transparent', border: `1px solid ${role === r ? ac : isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.15)'}`, borderRadius: '8px', padding: '6px 14px', color: role === r ? (isDark ? '#000' : '#fff') : isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)', fontSize: '0.8rem', cursor: 'pointer', fontWeight: role === r ? 700 : 400, transition: 'all 0.2s' }}>{r}</button>
          ))}
        </div>
      </div>
      <div>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.65rem', color: ac, marginBottom: '10px' }}>EXPERIENCE LEVEL</div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {INTERVIEW_LEVELS.map(l => (
            <button key={l} onClick={() => setLevel(l)} style={{ background: level === l ? ac : 'transparent', border: `1px solid ${level === l ? ac : isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.15)'}`, borderRadius: '8px', padding: '6px 14px', color: level === l ? (isDark ? '#000' : '#fff') : isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)', fontSize: '0.8rem', cursor: 'pointer', fontWeight: level === l ? 700 : 400 }}>{l}</button>
          ))}
        </div>
      </div>
      <div style={{ background: isDark ? 'rgba(52,211,153,0.04)' : 'rgba(4,120,87,0.04)', border: `1px solid ${isDark ? 'rgba(52,211,153,0.12)' : 'rgba(4,120,87,0.15)'}`, borderRadius: '12px', padding: '16px' }}>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: '0.65rem', color: ac, marginBottom: '8px' }}>WHAT TO EXPECT</div>
        {[`${TOTAL_Q} questions tailored to ${role}`, '2 minutes per question with countdown timer', 'Each answer is checked against the points it should contain, and marks need proof from your own words', 'The report shows what you said, what was missing and a good answer'].map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', marginBottom: '6px' }}>
            <span style={{ color: ac, fontSize: '0.72rem', flexShrink: 0 }}>✓</span>
            <span style={{ fontSize: '0.82rem', color: isDark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.65)' }}>{item}</span>
          </div>
        ))}
      </div>
      {error && <div className="error-box">⚠ {error}</div>}
      <button onClick={startInterview} disabled={loading} className={`run-btn ${loading ? 'run-btn-disabled' : ''}`}>
        {loading ? <><span className="spinner" />Preparing questions...</> : `🎤 Start ${role} Interview →`}
      </button>
    </div>
  );
}
