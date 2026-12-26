// src/components/MCQPanel.jsx — "Quiz Studio"
// Structured, validated MCQs: the AI drafts, code validates, a blind second pass checks the key.
// Props: { tool } (kept for compatibility with ToolDetailView).

import { useState, useMemo, useRef, useCallback } from 'react';
import { TOOL_MODELS, WORD_LIMIT } from '../constants';
import { trackEvent, countWords } from '../utils';
import { aiCall, parseJsonLoose, copyTo, downloadBlob } from '../resumeCore';
import {
  TYPES, DIFFICULTY, LETTERS, buildGenMessages, buildVerifyMessages, validateAll, applyVerification,
  shuffleQuestions, toText, toPaperHtml, toKeyHtml, toGift, toCsv, toJson, score,
} from '../lib/quizCore';
import { useTk, Card, Btn, Label, Notice, Spinner, Chip } from './ResumeShared';

const slug = (s) => (String(s || 'quiz').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'quiz');
const blobOf = (txt, type) => new Blob([type.includes('csv') ? '﻿' + txt : txt], { type: `${type};charset=utf-8` });

export default function MCQPanel({ tool }) {
  const tk = useTk();
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('topic'); // topic | notes
  const [count, setCount] = useState(10);
  const [difficulty, setDifficulty] = useState('medium');
  const [types, setTypes] = useState(['concept']);
  const [title, setTitle] = useState('');
  const [phase, setPhase] = useState('setup'); // setup | working | done
  const [stage, setStage] = useState('');
  const [error, setError] = useState('');
  const [questions, setQuestions] = useState([]);
  const [report, setReport] = useState(null); // {asked, dropped, disagreed, unchecked}
  const [view, setView] = useState('review'); // review | take
  const [picks, setPicks] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [note, setNote] = useState('');
  const topRef = useRef(null);
  const busy = useRef(false);

  const words = useMemo(() => countWords(input), [input]);
  const over = words > WORD_LIMIT;
  const result = useMemo(() => (submitted ? score(questions, picks) : null), [submitted, questions, picks]);

  const toggleType = (t) => setTypes((cur) => (cur.includes(t) ? (cur.length > 1 ? cur.filter((x) => x !== t) : cur) : [...cur, t]));
  const flash = (m) => { setNote(m); setTimeout(() => setNote(''), 2200); };

  const generate = useCallback(async (append) => {
    if (busy.current || !input.trim() || over) return;
    busy.current = true;
    setPhase('working'); setError(''); setStage('Writing questions…');
    try {
      const existing = append ? questions : [];
      const messages = buildGenMessages({ source: input, mode, count, difficulty, types, avoid: existing.map((q) => q.q) });
      const model = TOOL_MODELS.mcqGenerator;
      const gen = await aiCall({
        toolId: 'mcq', model, messages, json: true, temperature: 0.5, reasoning: 'low',
        maxTokens: Math.min(8000, 1200 + count * 380),
      });
      let parsed;
      try { parsed = parseJsonLoose(gen.text); } catch (e) { throw new Error('The AI reply was not usable. Please try again.'); }
      const list = Array.isArray(parsed) ? parsed : parsed?.questions;
      const { kept, dropped } = validateAll(list, { mode, source: input, existing: existing.map((q) => ({ q: q.q })) });
      if (!kept.length) throw new Error('None of the generated questions passed our checks. Try again, or give a bit more material.');

      setStage('Double-checking every answer…');
      let verified = kept.map((q) => ({ ...q, checked: false })), disagreed = 0;
      try {
        const v = await aiCall({ toolId: 'mcq-check', model, messages: buildVerifyMessages(kept), json: true, temperature: 0, reasoning: 'low', maxTokens: 800 + kept.length * 60 });
        const r = applyVerification(kept, parseJsonLoose(v.text));
        verified = r.kept; disagreed = r.disagreed;
      } catch { /* verification is best-effort; questions stay flagged "unchecked" */ }
      if (!verified.length) throw new Error('The AI could not confirm the answers to any question, so none were kept. Please try again.');

      const finalQs = shuffleQuestions(verified, Date.now());
      const merged = append ? [...questions, ...finalQs] : finalQs;
      setQuestions(merged);
      setReport({ asked: (list || []).length, dropped: dropped.length, disagreed, unchecked: verified.filter((q) => !q.checked).length });
      setPicks({}); setSubmitted(false); setView('review'); setPhase('done');
      trackEvent('quiz_generated', { n: finalQs.length, mode, difficulty });
      setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.');
      setPhase(questions.length ? 'done' : 'setup');
    } finally { busy.current = false; setStage(''); }
  }, [input, over, mode, count, difficulty, types, questions]);

  const name = slug(title || 'zeroapi-quiz');
  const meta = `${DIFFICULTY[difficulty]} · ${questions.length} questions`;
  const dl = (kind) => {
    const t = title.trim() || 'Quiz';
    if (kind === 'paper') downloadBlob(blobOf(toPaperHtml(questions, { title: t, meta }), 'application/msword'), `${name}-paper.doc`);
    if (kind === 'key') downloadBlob(blobOf(toKeyHtml(questions, { title: t }), 'application/msword'), `${name}-answer-key.doc`);
    if (kind === 'gift') downloadBlob(blobOf(toGift(questions, { title: t }), 'text/plain'), `${name}.gift.txt`);
    if (kind === 'csv') downloadBlob(blobOf(toCsv(questions), 'text/csv'), `${name}.csv`);
    if (kind === 'json') downloadBlob(blobOf(toJson(questions, { title: t }), 'application/json'), `${name}.json`);
    trackEvent('quiz_export', { kind });
  };
  const copyAll = async (withKey) => { flash((await copyTo(toText(questions, { withKey }))) ? 'Copied ✓' : 'Copy failed'); };
  const removeQ = (i) => { setQuestions((qs) => qs.filter((_, k) => k !== i)); setPicks({}); setSubmitted(false); };

  const pill = (active, onClick, label, key) => (
    <button key={key || label} type="button" onClick={onClick} aria-pressed={active} style={{
      fontFamily: 'inherit', fontSize: '0.86rem', padding: '7px 12px', borderRadius: 4, cursor: 'pointer',
      background: active ? tk.acSoft : tk.soft, color: active ? tk.ac : tk.sub, border: `1px solid ${active ? tk.ac : tk.line}`,
    }}>{label}</button>
  );

  const renderStem = (q) => {
    const parts = String(q.q).split('\n');
    if (q.type === 'code' && parts.length > 1) {
      return (<>
        <div>{parts[0]}</div>
        <pre style={{ margin: '8px 0 0', padding: 10, borderRadius: 4, background: tk.soft, border: `1px solid ${tk.line}`, fontFamily: 'monospace', fontSize: '0.9rem', overflowX: 'auto', whiteSpace: 'pre', color: tk.text }}>{parts.slice(1).join('\n')}</pre>
      </>);
    }
    return <div style={{ whiteSpace: 'pre-wrap' }}>{q.q}</div>;
  };

  return (
    <div ref={topRef} style={{ display: 'grid', gap: 14, scrollMarginTop: 80 }}>
      <Card tk={tk} style={{ display: 'grid', gap: 12 }}>
        <Label tk={tk}>Quiz Studio</Label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {pill(mode === 'topic', () => setMode('topic'), 'Topic or subject')}
          {pill(mode === 'notes', () => setMode('notes'), 'Use only my notes')}
        </div>
        <textarea
          value={input} onChange={(e) => setInput(e.target.value)} rows={6} aria-label="Topic or notes"
          placeholder={mode === 'notes' ? 'Paste your notes or chapter text. Every question will be based only on this text, with a quote to prove it.' : (tool?.placeholder || 'e.g. Transformer architecture in deep learning')}
          style={{ width: '100%', boxSizing: 'border-box', background: tk.input, border: `1px solid ${over ? tk.bad : tk.inputLine}`, borderRadius: 4, padding: '11px 12px', color: tk.text, fontFamily: 'inherit', fontSize: 16, lineHeight: 1.5, resize: 'vertical', outline: 'none' }}
        />
        <div style={{ fontFamily: 'inherit', fontSize: '0.82rem', color: over ? tk.bad : tk.mute }}>{words.toLocaleString()} / {WORD_LIMIT.toLocaleString()} words</div>

        <div style={{ display: 'grid', gap: 10 }}>
          <div>
            <div style={{ fontFamily: 'inherit', fontSize: '0.82rem', color: tk.mute, textTransform: 'none', marginBottom: 5 }}>Questions</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{[5, 10, 15, 20].map((n) => pill(count === n, () => setCount(n), String(n), `c${n}`))}</div>
          </div>
          <div>
            <div style={{ fontFamily: 'inherit', fontSize: '0.82rem', color: tk.mute, textTransform: 'none', marginBottom: 5 }}>Difficulty</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{Object.entries(DIFFICULTY).map(([k, v]) => pill(difficulty === k, () => setDifficulty(k), v, `d${k}`))}</div>
          </div>
          <div>
            <div style={{ fontFamily: 'inherit', fontSize: '0.82rem', color: tk.mute, textTransform: 'none', marginBottom: 5 }}>Types (pick any)</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{Object.entries(TYPES).map(([k, v]) => pill(types.includes(k), () => toggleType(k), v.label, `t${k}`))}</div>
          </div>
        </div>

        {error && <Notice tk={tk} kind="bad">{error}</Notice>}
        <Btn tk={tk} full disabled={phase === 'working' || !input.trim() || over} onClick={() => generate(false)}>
          {phase === 'working' ? <><Spinner /> {stage || 'Working…'}</> : over ? 'Over word limit — trim input' : `Generate ${count} questions`}
        </Btn>
        {phase === 'working' && <div style={{ fontFamily: 'inherit', fontSize: '0.86rem', color: tk.mute }}>Takes 15–40 seconds — each answer is checked by a second pass.</div>}
      </Card>

      {questions.length > 0 && (
        <>
          {report && (
            <Notice tk={tk} kind={report.unchecked ? 'warn' : 'good'} title={`${questions.length} questions ready`}>
              {report.disagreed > 0 && <>{report.disagreed} removed because the second check disagreed with the answer key. </>}
              {report.dropped > 0 && <>{report.dropped} removed for format problems or duplicates. </>}
              {report.unchecked > 0 && <>{report.unchecked} could not be double-checked — review them before using. </>}
              {!report.disagreed && !report.dropped && !report.unchecked && 'Every answer was independently confirmed.'}
              {mode === 'notes' && ' Notes mode: each question is backed by a quote from your text.'}
              <div style={{ marginTop: 4, color: tk.mute }}>Still skim them once — AI can be wrong about niche or very recent facts.</div>
            </Notice>
          )}

          <Card tk={tk} style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', gap: 6 }}>
                {pill(view === 'review', () => setView('review'), 'Review & export', 'vr')}
                {pill(view === 'take', () => { setView('take'); setPicks({}); setSubmitted(false); }, 'Take the quiz', 'vt')}
              </div>
              <Chip tk={tk} color={tk.mute}>{meta}</Chip>
            </div>

            {view === 'review' && (
              <>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Quiz title (optional) — used in exports" aria-label="Quiz title" maxLength={80}
                  style={{ width: '100%', boxSizing: 'border-box', background: tk.input, border: `1px solid ${tk.inputLine}`, borderRadius: 4, padding: '10px 12px', color: tk.text, fontFamily: 'inherit', fontSize: 16, outline: 'none' }} />
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Btn tk={tk} small onClick={() => dl('paper')} title="Question paper without answers">Paper (Word)</Btn>
                  <Btn tk={tk} small kind="ghost" onClick={() => dl('key')} title="Answers and explanations">Answer key (Word)</Btn>
                  <Btn tk={tk} small kind="plain" onClick={() => dl('gift')} title="Import into Moodle: Question bank → Import → GIFT">Moodle GIFT</Btn>
                  <Btn tk={tk} small kind="plain" onClick={() => dl('csv')}>CSV</Btn>
                  <Btn tk={tk} small kind="plain" onClick={() => dl('json')}>JSON</Btn>
                  <Btn tk={tk} small kind="plain" onClick={() => copyAll(true)}>Copy with answers</Btn>
                  <Btn tk={tk} small kind="plain" onClick={() => copyAll(false)}>Copy questions only</Btn>
                </div>
                {note && <div role="status" style={{ fontFamily: 'inherit', fontSize: '0.86rem', color: tk.good }}>{note}</div>}

                {questions.map((q, i) => (
                  <div key={i} style={{ borderTop: `1px solid ${tk.line}`, paddingTop: 12, display: 'grid', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'inherit', fontSize: '0.82rem', color: tk.ac, letterSpacing: 0 }}>QUESTION {i + 1}</span>
                        <Chip tk={tk} color={tk.mute}>{TYPES[q.type]?.label || 'Concept'}</Chip>
                        {q.checked === false && <Chip tk={tk} color={tk.warn} title="The second check did not run for this question">unchecked</Chip>}
                      </div>
                      <button type="button" onClick={() => removeQ(i)} aria-label={`Remove question ${i + 1}`} style={{ background: 'none', border: 'none', color: tk.mute, cursor: 'pointer', fontSize: '0.86rem' }}>✕ remove</button>
                    </div>
                    <div style={{ fontFamily: 'inherit', fontSize: '0.92rem', color: tk.text, lineHeight: 1.55 }}>{renderStem(q)}</div>
                    <div style={{ display: 'grid', gap: 4 }}>
                      {q.options.map((o, j) => (
                        <div key={j} style={{ fontFamily: 'inherit', fontSize: '0.86rem', padding: '7px 10px', borderRadius: 4, lineHeight: 1.45,
                          background: j === q.answer ? `${tk.good}18` : tk.soft, border: `1px solid ${j === q.answer ? tk.good + '66' : tk.line}`, color: tk.text }}>
                          <b>{LETTERS[j]})</b> {o}{j === q.answer && <span style={{ color: tk.good }}> ✓</span>}
                        </div>
                      ))}
                    </div>
                    <div style={{ fontFamily: 'inherit', fontSize: '0.9rem', color: tk.sub, lineHeight: 1.55 }}><b>Why:</b> {q.explanation}</div>
                    {mode === 'notes' && q.evidence && <div style={{ fontFamily: 'inherit', fontSize: '0.86rem', color: tk.mute, borderLeft: `3px solid ${tk.acLine}`, paddingLeft: 8 }}>From your notes: “{q.evidence}”</div>}
                  </div>
                ))}

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Btn tk={tk} small kind="ghost" disabled={phase === 'working' || questions.length >= 40} onClick={() => generate(true)}>＋ Add {count} more (no repeats)</Btn>
                  <Btn tk={tk} small kind="danger" onClick={() => { setQuestions([]); setReport(null); setPhase('setup'); setPicks({}); setSubmitted(false); }}>Clear all</Btn>
                </div>
              </>
            )}

            {view === 'take' && (
              <>
                {questions.map((q, i) => (
                  <fieldset key={i} style={{ border: 'none', borderTop: `1px solid ${tk.line}`, margin: 0, padding: '12px 0 0', display: 'grid', gap: 6 }}>
                    <legend style={{ fontFamily: 'inherit', fontSize: '0.82rem', color: tk.ac, letterSpacing: 0, padding: 0 }}>QUESTION {i + 1}</legend>
                    <div style={{ fontFamily: 'inherit', fontSize: '0.92rem', color: tk.text, lineHeight: 1.55 }}>{renderStem(q)}</div>
                    {q.options.map((o, j) => {
                      const sel = picks[i] === j;
                      const show = submitted;
                      const right = show && j === q.answer;
                      const wrong = show && sel && j !== q.answer;
                      return (
                        <label key={j} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontFamily: 'inherit', fontSize: '0.86rem', padding: '8px 10px', borderRadius: 4, cursor: submitted ? 'default' : 'pointer', lineHeight: 1.45, color: tk.text,
                          background: right ? `${tk.good}18` : wrong ? `${tk.bad}14` : sel ? tk.acSoft : tk.soft,
                          border: `1px solid ${right ? tk.good + '66' : wrong ? tk.bad + '66' : sel ? tk.ac : tk.line}` }}>
                          <input type="radio" name={`q${i}`} checked={sel} disabled={submitted} onChange={() => setPicks((p) => ({ ...p, [i]: j }))} style={{ marginTop: 3 }} />
                          <span><b>{LETTERS[j]})</b> {o}{right && <span style={{ color: tk.good }}> ✓ correct</span>}{wrong && <span style={{ color: tk.bad }}> ✗ your answer</span>}</span>
                        </label>
                      );
                    })}
                    {submitted && picks[i] !== q.answer && <div style={{ fontFamily: 'inherit', fontSize: '0.9rem', color: tk.sub, lineHeight: 1.55 }}><b>Why:</b> {q.explanation}</div>}
                  </fieldset>
                ))}
                {!submitted ? (
                  <Btn tk={tk} full disabled={Object.keys(picks).length === 0} onClick={() => { setSubmitted(true); trackEvent('quiz_submitted'); }}>
                    Submit ({Object.keys(picks).length}/{questions.length} answered)
                  </Btn>
                ) : (
                  <Notice tk={tk} kind={result.pct >= 60 ? 'good' : 'warn'} title={`Score: ${result.right} / ${result.total} (${result.pct}%)`}>
                    {result.wrong.length ? `Review the ${result.wrong.length} you missed — explanations are shown under each.` : 'Perfect score!'}
                    <div style={{ marginTop: 8 }}><Btn tk={tk} small kind="ghost" onClick={() => { setPicks({}); setSubmitted(false); }}>↺ Try again</Btn></div>
                  </Notice>
                )}
              </>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
