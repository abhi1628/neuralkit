// src/components/TriviaSection.jsx
import { useState, useEffect, useMemo, useRef } from 'react';
import { GROQ_API_URL, TOOL_MODELS } from '../constants';
import { fireConfetti, fetchWithBackoff } from '../utils';

// ── Robust JSON parser (handles thinking tags, markdown, truncation)
function safeParseTrivia(raw) {
  if (!raw) throw new Error('Empty response.');
  // Strip thinking / thought tags from reasoning models
  let s = raw.replace(/<think>[\s\S]*?<\/think>/g, '')
             .replace(/<thinking>[\s\S]*?<\/thinking>/g, '')
             .replace(/```json\s*|\s*```/g, '')
             .trim();
  const first = s.indexOf('{');
  if (first === -1) throw new Error('No JSON found.');
  s = s.slice(first);
  const last = s.lastIndexOf('}');
  if (last === -1) throw new Error('Incomplete JSON.');
  s = s.slice(0, last + 1)
       .replace(/,\s*([}\]])/g, '$1')
       .replace(/[\u201C\u201D]/g, '"')
       .replace(/[\u2018\u2019]/g, "'");
  return JSON.parse(s);
}

export default function TriviaSection() {
  const [trivia,     setTrivia]     = useState(null);
  const [selected,   setSelected]   = useState(null);
  const [loading,    setLoading]    = useState(false);
  const [shared,     setShared]     = useState(false);
  const retryCount = useRef(0);
  const [score, setScore] = useState(() => {
    const saved = localStorage.getItem('zeroapi_trivia_score');
    return saved ? JSON.parse(saved) : { score: 0, total: 0 };
  });
  const MAX_RETRIES = 3;

  const topics = useMemo(() => [
    'history of artificial intelligence and its pioneers',
    'large language models and transformer architecture',
    'computer vision and image recognition breakthroughs',
    'reinforcement learning and famous RL milestones',
    'famous AI researchers and their contributions',
    'natural language processing techniques',
    'AI ethics and bias in machine learning',
    'robotics and autonomous systems',
    'neural network architectures like CNN, RNN, LSTM',
    'AI applications in healthcare and medicine',
    'generative AI and diffusion models',
    'AI in gaming — AlphaGo, AlphaStar, OpenAI Five',
    'Python libraries for machine learning',
    'data science and statistics fundamentals',
    'AI safety and alignment research',
    'famous AI failures and lessons learned',
    'quantum computing and AI',
    'edge AI and on-device machine learning',
    'multimodal AI models',
    'AI regulation and global policies',
  ], []);

  useEffect(() => {
    localStorage.setItem('zeroapi_trivia_score', JSON.stringify(score));
  }, [score]);

  async function loadTrivia() {
    setLoading(true); setSelected(null); setTrivia(null);
    const topic = topics[Math.floor(Math.random() * topics.length)];
    const seed  = Math.floor(Math.random() * 10000);
    try {
      const res = await fetchWithBackoff(GROQ_API_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: TOOL_MODELS.trivia,
          max_tokens: 600,        // ↑ raised — thinking tokens burn ~200-300
          temperature: 0.3,       // ↓ lowered — strict JSON needs predictability, not creativity
          messages: [
            { role: 'system', content: `You are a trivia generator. Respond ONLY in this exact JSON format with no extra text, no markdown, no thinking tags:\n{"question":"...","options":["A) ...","B) ...","C) ...","D) ..."],"answer":"A","fact":"one interesting sentence about the answer"}` },
            { role: 'user',   content: `Generate a UNIQUE trivia question (seed:${seed}) specifically about: ${topic}. Make it different from common questions.` },
          ],
        }),
      });
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content || '';
      
      let parsed;
      try {
        parsed = safeParseTrivia(text);
        if (!parsed.question || !Array.isArray(parsed.options) || parsed.options.length !== 4) {
          throw new Error('Invalid schema');
        }
      } catch {
        if (retryCount.current < MAX_RETRIES) {
          retryCount.current += 1;
          setLoading(false);
          loadTrivia();
          return;
        }
        parsed = { error: true };
      }
      retryCount.current = 0;
      setTrivia(parsed);
    } catch (e) {
      retryCount.current = 0;
      setTrivia({ error: true });
    }
    setLoading(false);
  }

  useEffect(() => { loadTrivia(); }, []);

  function handleAnswer(opt) {
    if (selected || !trivia || trivia.error) return;
    setSelected(opt);
    if (opt.startsWith(trivia.answer)) {
      setScore(s => ({ ...s, score: s.score + 1, total: s.total + 1 }));
      fireConfetti();
    } else {
      setScore(s => ({ ...s, total: s.total + 1 }));
    }
  }

  function shareScore() {
    const text = `I scored ${score.score}/${score.total} on ZeroAPI AI Trivia!\nTest your AI knowledge for free → zeroapi.in`;
    navigator.clipboard.writeText(text).then(() => { setShared(true); setTimeout(() => setShared(false), 2500); });
  }

  const isCorrect = selected && trivia && !trivia.error && selected.startsWith(trivia.answer);

  return (
    <section className="trivia-section" style={{ borderTop: '1px solid var(--border-medium)', borderBottom: '1px solid var(--border-medium)', padding: '48px 32px', background: 'var(--bg-tertiary)' }}>
      <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
        <div style={{ maxWidth: '760px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '6px', flexWrap: 'wrap' }}>
            <div className="section-kicker" style={{ marginBottom: 0 }}>AI trivia</div>
            {score.total > 0 && (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Score: {score.score}/{score.total}</div>
                <button onClick={shareScore} className="share-score-btn" aria-label="Copy score">{shared ? 'Copied!' : 'Share score'}</button>
              </div>
            )}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '20px' }}>A random question on AI and ML. Answer it, then get another.</p>
          {loading && <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}><span className="spinner" style={{ marginRight: '10px' }} />Loading a question…</div>}
          {trivia && !trivia.error && !loading && (
            <div>
              <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '18px', lineHeight: 1.5 }}>{trivia.question}</div>
              <div className="trivia-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
                {trivia.options.map((opt) => {
                  const isThis = selected === opt, correct = opt.startsWith(trivia.answer);
                  let bg = 'var(--bg-secondary)';
                  let border = '1px solid var(--border-medium)';
                  let color = 'var(--text-primary)';
                  if (selected) {
                    if (correct)      { bg = 'var(--accent-light)'; border = '1px solid var(--accent)'; color = 'var(--accent)'; }
                    else if (isThis)  { bg = 'var(--error-bg)';     border = '1px solid var(--error)';  color = 'var(--error)'; }
                  }
                  return <button key={opt} onClick={() => handleAnswer(opt)} style={{ background: bg, border, borderRadius: '8px', padding: '12px 14px', color, fontSize: '0.88rem', cursor: selected ? 'default' : 'pointer', textAlign: 'left', transition: 'all 0.2s' }}>{opt}</button>;
                })}
              </div>
              {selected && (
                <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-medium)', borderLeft: `3px solid ${isCorrect ? 'var(--accent)' : 'var(--warning)'}`, borderRadius: '8px', padding: '14px 16px', marginBottom: '18px', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>{isCorrect ? 'Correct. ' : `Not quite — the answer is ${trivia.answer}. `}</strong>{trivia.fact}
                </div>
              )}
              <button onClick={loadTrivia} className="new-question-btn">Next question</button>
            </div>
          )}
          {trivia?.error && !loading && (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              Couldn&apos;t load a question. <button onClick={loadTrivia} className="text-link">Try again</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
