// src/components/AskAuthor.jsx: "Didn't find it? Ask." on the homepage. An AI answers and points to labs, articles and books of the site when they fit.
// Safe markdown (React elements only) and conversation memory. The rules are in src/lib/askAuthorCore.js.
import { useState, useRef, useEffect, useCallback, Fragment } from 'react';
import { TOOL_MODELS } from '../constants';
import { trackEvent } from '../utils';
import { aiCall, copyTo } from '../resumeCore';
import { parseMarkdown, retrieve, buildMessages, siteKnowledge, SUGGESTIONS } from '../lib/askAuthorCore';
import { AUTHOR_KNOWLEDGE } from '../data/authorKnowledge';
import { TILES } from '../data/catalog';
import { SUBJECTS } from '../data/subjects';

const KNOWN = [...AUTHOR_KNOWLEDGE, ...siteKnowledge(TILES, SUBJECTS, AUTHOR_KNOWLEDGE)];

function Inline({ nodes }) {
  return nodes.map((n, i) => {
    if (n.t === 'text') return <Fragment key={i}>{n.v}</Fragment>;
    if (n.t === 'code') return <code key={i}>{n.v}</code>;
    if (n.t === 'strong') return <strong key={i}><Inline nodes={n.c} /></strong>;
    if (n.t === 'em') return <em key={i}><Inline nodes={n.c} /></em>;
    if (n.t === 'link') return <a key={i} href={n.href} target="_blank" rel="noopener noreferrer nofollow"><Inline nodes={n.c} /></a>;
    return null;
  });
}
function Markdown({ text }) {
  return parseMarkdown(text).map((b, i) => {
    if (b.t === 'p') return <p key={i}><Inline nodes={b.c} /></p>;
    if (b.t === 'heading') return <p key={i}><strong><Inline nodes={b.c} /></strong></p>;
    if (b.t === 'ul') return <ul key={i}>{b.items.map((it, j) => <li key={j}><Inline nodes={it} /></li>)}</ul>;
    if (b.t === 'ol') return <ol key={i} start={b.start}>{b.items.map((it, j) => <li key={j}><Inline nodes={it} /></li>)}</ol>;
    if (b.t === 'quote') return <blockquote key={i}><Inline nodes={b.c} /></blockquote>;
    if (b.t === 'hr') return <hr key={i} />;
    if (b.t === 'code') return <div key={i} className="ak-code"><button type="button" onClick={() => copyTo(b.v)}>Copy code</button><pre tabIndex={0} aria-label="Code">{b.v}</pre></div>;
    return null;
  });
}

/** ask = { text, id }: a question from the search box. A new id sends it. */
export default function AskAuthor({ ask }) {
  const [msgs, setMsgs] = useState([]), [q, setQ] = useState(''), [loading, setLoading] = useState(false), [copied, setCopied] = useState(-1);
  const endRef = useRef(null), busy = useRef(false), done = useRef(0);
  useEffect(() => { if (msgs.length) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [msgs.length, loading]);

  const send = useCallback(async (text, base) => {
    const question = String(text || '').trim();
    if (!question || busy.current) return;
    busy.current = true; setLoading(true);
    const history = base ?? msgs;
    setMsgs([...history, { role: 'user', text: question }]); setQ('');
    try {
      const matches = retrieve(question, KNOWN, 3);
      const r = await aiCall({ toolId: 'ask-author', model: TOOL_MODELS.askAuthor, messages: buildMessages({ history, question, matches }), temperature: 0.4, maxTokens: 1800, reasoning: 'low' });
      setMsgs((m) => [...m, { role: 'assistant', text: r.text, refs: matches.filter((x) => x.url).map(({ id, title, url }) => ({ id, title, url })) }]);
      trackEvent('ask_author', { turns: history.length / 2 + 1, grounded: matches.length > 0 });
    } catch (e) {
      setMsgs((m) => [...m, { role: 'assistant', text: e.message || 'Something went wrong. Please try again.', error: true }]);
    } finally { busy.current = false; setLoading(false); }
  }, [msgs]);
  useEffect(() => { if (ask?.id && ask.id !== done.current) { done.current = ask.id; send(ask.text); } }, [ask, send]);

  const last = msgs.length - 1;
  const again = () => send(msgs[last - 1].text, msgs.slice(0, last - 1));
  // Enter sends, Shift+Enter makes a new line. Never while an input method (Hindi and others) is composing.
  const onKey = (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent?.isComposing && e.keyCode !== 229) { e.preventDefault(); send(q); } };
  const copy = async (i) => { if (await copyTo(msgs[i].text)) { setCopied(i); setTimeout(() => setCopied(-1), 1600); } };

  return (
    <>
      <h2 id="ask-t">Didn’t find it? Ask.</h2>
      <div role="log" aria-live="polite" className="ak-log">
        {msgs.map((m, i) => m.role === 'user' ? <p key={i} className="ak-q">{m.text}</p> : (
          <div key={i} className="ak-a">
            {m.error ? <p>{m.text}</p> : <Markdown text={m.text} />}
            {m.refs?.length > 0 && <p className="ak-refs">On this site: {m.refs.map((r, k) => <Fragment key={r.id}>{k ? ', ' : ''}<a href={r.url.replace('https://zeroapi.in', '')} target="_blank" rel="noopener">{r.title}</a></Fragment>)}</p>}
            <p className="ak-act">{!m.error && <button type="button" onClick={() => copy(i)}>{copied === i ? 'Copied' : 'Copy'}</button>}{i === last && i > 0 && !loading && <button type="button" onClick={again}>{m.error ? 'Try again' : 'Another answer'}</button>}</p>
          </div>
        ))}
        {loading && <p className="ak-wait">Thinking</p>}
        <div ref={endRef} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(q); }}>
        <label htmlFor="ask-q">{msgs.length ? 'Your next question' : 'Your question, in English, Hindi or Hinglish'}</label>
        <textarea id="ask-q" rows={3} maxLength={2000} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Why does my recursion not stop?" />
        <div className="bd-row"><button type="submit" className="bd-btn" disabled={loading}>Ask</button>{msgs.length > 0 && <button type="button" className="bd-link" onClick={() => { setMsgs([]); setQ(''); }}>Start again</button>}<span>An AI answers and can be wrong. Check important details.</span></div>
      </form>
      {!msgs.length && <ul className="ak-try">{SUGGESTIONS.map((s) => <li key={s}><button type="button" onClick={() => send(s)}>{s}</button></li>)}</ul>}
    </>
  );
}
