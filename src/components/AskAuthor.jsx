// src/components/AskAuthor.jsx
// "Ask Prof. Abhishek Singh": an AI assistant for any learning question, pointing to his books and tutorials when they help. Honest about being an AI.
// Safe markdown (React elements only), conversation memory, grounded "Based on…" references.

import { useState, useRef, useEffect, useCallback, Fragment } from 'react';
import { TOOL_MODELS } from '../constants';
import { trackEvent } from '../utils';
import { aiCall, copyTo } from '../resumeCore';
import { parseMarkdown, retrieve, buildMessages, SUGGESTIONS } from '../lib/askAuthorCore';
import { AUTHOR_KNOWLEDGE } from '../data/authorKnowledge';
import { useTk, Btn, Notice, Spinner, Chip } from './ResumeShared';

function Inline({ nodes, tk }) {
  return nodes.map((n, i) => {
    if (n.t === 'text') return <Fragment key={i}>{n.v}</Fragment>;
    if (n.t === 'code') return <code key={i} style={{ background: tk.soft, border: `1px solid ${tk.line}`, padding: '1px 5px', borderRadius: 4, fontFamily: 'monospace', fontSize: '0.86em' }}>{n.v}</code>;
    if (n.t === 'strong') return <strong key={i}><Inline nodes={n.c} tk={tk} /></strong>;
    if (n.t === 'em') return <em key={i}><Inline nodes={n.c} tk={tk} /></em>;
    if (n.t === 'link') return <a key={i} href={n.href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: tk.ac }}><Inline nodes={n.c} tk={tk} /></a>;
    return null;
  });
}

function Markdown({ text, tk }) {
  const blocks = parseMarkdown(text);
  return (
    <div style={{ fontFamily: tk.sans, fontSize: '0.9rem', lineHeight: 1.7, color: tk.text, wordBreak: 'break-word' }}>
      {blocks.map((b, i) => {
        if (b.t === 'p') return <p key={i} style={{ margin: '0 0 10px', whiteSpace: 'pre-wrap' }}><Inline nodes={b.c} tk={tk} /></p>;
        if (b.t === 'heading') return <div key={i} style={{ fontWeight: 700, fontSize: b.level <= 2 ? '1.02rem' : '0.95rem', margin: '14px 0 6px' }}><Inline nodes={b.c} tk={tk} /></div>;
        if (b.t === 'ul') return <ul key={i} style={{ margin: '0 0 10px', paddingLeft: 22 }}>{b.items.map((it, j) => <li key={j} style={{ margin: '3px 0' }}><Inline nodes={it} tk={tk} /></li>)}</ul>;
        if (b.t === 'ol') return <ol key={i} start={b.start} style={{ margin: '0 0 10px', paddingLeft: 24 }}>{b.items.map((it, j) => <li key={j} style={{ margin: '3px 0' }}><Inline nodes={it} tk={tk} /></li>)}</ol>;
        if (b.t === 'quote') return <blockquote key={i} style={{ margin: '0 0 10px', paddingLeft: 12, borderLeft: `3px solid ${tk.acLine}`, color: tk.sub }}><Inline nodes={b.c} tk={tk} /></blockquote>;
        if (b.t === 'hr') return <hr key={i} style={{ border: 'none', borderTop: `1px solid ${tk.line}`, margin: '12px 0' }} />;
        if (b.t === 'code') {
          return (
            <div key={i} style={{ margin: '0 0 10px', border: `1px solid ${tk.line}`, borderRadius: 8, overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 10px', background: tk.soft, fontFamily: tk.mono, fontSize: '0.66rem', color: tk.mute }}>
                <span>{b.lang || 'code'}</span>
                <button type="button" onClick={() => copyTo(b.v)} style={{ background: 'none', border: 'none', color: tk.ac, cursor: 'pointer', fontFamily: tk.mono, fontSize: '0.66rem' }}>copy</button>
              </div>
              <pre style={{ margin: 0, padding: 10, overflowX: 'auto', fontFamily: 'monospace', fontSize: '0.8rem', lineHeight: 1.55, color: tk.text }}>{b.v}</pre>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

export default function AskAuthor() {
  const tk = useTk();
  const [msgs, setMsgs] = useState([]); // {role, text, refs?, error?}
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(-1);
  const endRef = useRef(null);
  const taRef = useRef(null);
  const busy = useRef(false);

  useEffect(() => { if (msgs.length) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [msgs.length, loading]);

  const send = useCallback(async (text, baseMsgs) => {
    const question = String(text || '').trim();
    if (!question || busy.current) return;
    busy.current = true; setLoading(true);
    const history = baseMsgs ?? msgs;
    setMsgs([...history, { role: 'user', text: question }]);
    setQ('');
    try {
      const matches = retrieve(question, AUTHOR_KNOWLEDGE, 2);
      const messages = buildMessages({ history, question, matches });
      const r = await aiCall({ toolId: 'ask-author', model: TOOL_MODELS.askAuthor, messages, temperature: 0.4, maxTokens: 1800, reasoning: 'low' });
      setMsgs((m) => [...m, { role: 'assistant', text: r.text, refs: matches.map(({ id, title, url, kind }) => ({ id, title, url, kind })) }]);
      trackEvent('ask_author', { turns: history.length / 2 + 1, grounded: matches.length > 0 });
    } catch (e) {
      setMsgs((m) => [...m, { role: 'assistant', text: e.message || 'Something went wrong. Please try again.', error: true }]);
    } finally { busy.current = false; setLoading(false); }
  }, [msgs]);

  const regenerate = () => {
    // drop the last assistant reply, re-ask the last user question
    const idx = msgs.length - 1;
    if (idx < 1 || msgs[idx].role !== 'assistant') return;
    const lastQ = msgs[idx - 1].text;
    send(lastQ, msgs.slice(0, idx - 1));
  };

  const onKey = (e) => {
    // Enter sends; Shift+Enter = newline; never send while an IME (Hindi etc.) is composing
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent?.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      send(q);
    }
  };

  const copyMsg = async (i) => { if (await copyTo(msgs[i].text)) { setCopied(i); setTimeout(() => setCopied(-1), 1600); } };
  const last = msgs.length - 1;

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Notice tk={tk} kind="info">
        Answers come from an <b>AI assistant</b>, not from Prof. Singh himself. It can make mistakes, so check important details.
      </Notice>

      {msgs.length === 0 && (
        <div style={{ display: 'grid', gap: 8 }}>
          <div style={{ fontFamily: tk.mono, fontSize: '0.66rem', color: tk.mute, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Try asking</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => send(s)} style={{ textAlign: 'left', fontFamily: tk.sans, fontSize: '0.82rem', padding: '9px 12px', borderRadius: 10, cursor: 'pointer', background: tk.soft, color: tk.text, border: `1px solid ${tk.line}` }}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <div role="log" aria-live="polite" style={{ display: 'grid', gap: 12 }}>
        {msgs.map((m, i) => m.role === 'user' ? (
          <div key={i} style={{ justifySelf: 'end', maxWidth: '88%', background: tk.acSoft, border: `1px solid ${tk.acLine}`, borderRadius: 14, padding: '10px 14px', fontFamily: tk.sans, fontSize: '0.9rem', color: tk.text, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{m.text}</div>
        ) : (
          <div key={i} style={{ background: tk.card, border: `1px solid ${m.error ? tk.bad + '55' : tk.line}`, borderRadius: 14, padding: '14px 16px' }}>
            {m.error ? <div style={{ fontFamily: tk.sans, fontSize: '0.88rem', color: tk.bad }}>⚠ {m.text}</div> : <Markdown text={m.text} tk={tk} />}
            {!m.error && m.refs?.length > 0 && (
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', marginTop: 4 }}>
                <span style={{ fontFamily: tk.mono, fontSize: '0.66rem', color: tk.mute }}>Related reading</span>
                {m.refs.map((r) => (r.url
                  ? <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}><Chip tk={tk} onClick={() => {}}>{r.title}</Chip></a>
                  : <Chip key={r.id} tk={tk}>{r.title}</Chip>))}
              </div>
            )}
            {!m.error && (
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <Btn tk={tk} small kind="plain" onClick={() => copyMsg(i)}>{copied === i ? 'Copied ✓' : 'Copy'}</Btn>
                {i === last && !loading && <Btn tk={tk} small kind="plain" onClick={regenerate}>↻ Regenerate</Btn>}
              </div>
            )}
            {m.error && i === last && !loading && <div style={{ marginTop: 8 }}><Btn tk={tk} small kind="plain" onClick={() => send(msgs[i - 1].text, msgs.slice(0, i - 1))}>Try again</Btn></div>}
          </div>
        ))}
        {loading && <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontFamily: tk.sans, fontSize: '0.86rem', color: tk.sub }}><Spinner /> Thinking…</div>}
        <div ref={endRef} />
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <textarea
          ref={taRef} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} rows={2} maxLength={2000}
          placeholder="Ask anything: code, AI, exams, careers…" aria-label="Ask a question"
          style={{ flex: '1 1 220px', minWidth: 0, boxSizing: 'border-box', background: tk.input, border: `1px solid ${tk.inputLine}`, borderRadius: 10, padding: '11px 12px', color: tk.text, fontFamily: tk.sans, fontSize: 16, lineHeight: 1.5, resize: 'vertical', outline: 'none' }}
        />
        <Btn tk={tk} disabled={loading || !q.trim()} onClick={() => send(q)}>{loading ? '…' : 'Ask →'}</Btn>
      </div>
      {msgs.length > 0 && <div><Btn tk={tk} small kind="plain" onClick={() => { setMsgs([]); setQ(''); }}>＋ New conversation</Btn></div>}
    </div>
  );
}
