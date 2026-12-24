// src/pages/ErrorDoctor.jsx: /errors (paste a message, and the list of all errors) and /errors/:slug (one error).
// The texts are in src/data/errors, the rules in src/lib/errorDoctor.js. scripts/prerender.js writes the same pages as HTML.
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ERRORS, LANGS, LANG_NAME, SETUP } from '../data/errors/index.js';
import RUNS from '../data/errors/runs.json';
import { checkedWith, TITLE } from '../data/errors/facts.js';
import { diagnose, kindOf, meaning, reasons, detectLang, clean } from '../lib/errorDoctor';
import { CAN_RUN, LAB, labLink, runSmall } from '../lib/runSmall';
import { tracePython } from '../lib/browserPython';
import { Text, Listing, Output, RepairIt } from '../components/ErrorPieces';
import BackButton from '../components/BackButton';
import PageFeedback from '../components/PageFeedback';
import '../components/errorDoctor.css';

const SITE = 'https://zeroapi.in', BY = new Map(ERRORS.map((e) => [e.slug, e]));
const head = (title, description, url) => { document.title = title; const m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute('content', description); const c = document.querySelector('link[rel="canonical"]'); if (c) c.setAttribute('href', SITE + url); };
const count = (id) => fetch('/api/track-event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'run', targetId: `errdoc-${id}`.slice(0, 64).replace(/[^\w-]/g, '-') }) }).catch(() => {});
const inLang = (l) => ERRORS.filter((e) => e.lang === l);
const EXAMPLES = ['python-list-index-out-of-range', 'java-nullpointerexception', 'sql-unknown-column', 'c-implicit-declaration-of-function'];

/** The values of the variables in the last step before the crash */
const say = (v, heap, deep = 0) => { if (!v) return ''; if (v[0] !== 'r') return v[1]; const o = heap[v[1]]; if (!o || deep > 3) return '…'; const more = o.more ? ', …' : '', L = (o.i || []).map((x) => say(x, heap, deep + 1)).join(', '), K = (o.k || []).map(([a, b]) => `${o.t === 'obj' ? a[1] : say(a, heap, deep + 1)}: ${say(b, heap, deep + 1)}`).join(', '); return o.t === 'list' ? `[${L}${more}]` : o.t === 'tuple' ? `(${L}${more})` : o.t === 'set' ? `{${L}${more}}` : o.t === 'obj' ? `${o.c} {${K}${more}}` : `{${K}${more}}`; };
function valuesAt(t) { let s = null; for (let i = t.steps.length - 1; i >= 0 && t.steps[i].ev !== 'line'; i--) if (t.steps[i].ev === 'exception' && (!s || t.steps[i].stack.length > s.stack.length)) s = t.steps[i]; /* where the crash began, not where it ended */ if (!s) return null; const f = s.stack.at(-1); return { line: s.line, where: f.name === 'Global frame' ? '' : f.name, vars: f.vars.filter(([, v]) => v[0] !== 'f').map(([k, v]) => [k, say(v, s.heap)]) }; }

function Answer({ item, code, first, many }) {
  const { entry: e, caps, line } = item, n = code ? code.split('\n').length : 0, here = code && line > 0 && line <= n;
  return (
    <>
      {first && many > 0 && <span className="ed-first">Repair this one first</span>}
      <h2 id="ed-ans" tabIndex={-1}>{e.title}</h2>
      <p className="ed-lede"><Text>{meaning(e, caps)}</Text></p>
      {here ? <Listing code={code} lang={e.lang} line={line} from={Math.max(1, line - 3)} to={Math.min(n, line + 2)} label={`Line ${line} of your program`} copy={false} /> : line > 0 && <p>The message points to <strong>line {line}</strong>.</p>}
      <h3>Usual causes</h3>
      <ol className="ed-why">{reasons(e, caps).map((w) => <li key={w}><Text>{w}</Text></li>)}</ol>
      {!e.noRun && <><h3>An example</h3><div className="ed-two"><Listing code={e.bad} lang={e.lang} line={RUNS[e.slug]?.line} label="Broken" kind="bad" copy={false} /><Listing code={e.good} lang={e.lang} label="Repaired" kind="good" /></div></>}
      <p><Link to={`/errors/${e.slug}`}>{CAN_RUN.has(e.lang) && !e.noRun && !e.needs ? 'Open this page and repair the example yourself' : 'Open the page of this error'}</Link></p>
    </>
  );
}

export function ErrorHub() {
  const loc = useLocation(), given = loc.state?.text?.trim() ? loc.state : null, id = useId(); // text handed over by the homepage or the playground
  const [text, setText] = useState(given?.text || ''), [code, setCode] = useState(given?.code || ''), [stdin, setStdin] = useState(''), [lang, setLang] = useState(given?.lang || ''), [ans, setAns] = useState(() => (given ? { ...diagnose(given.text, { lang: given.lang || '' }), text: given.text } : null)), [busy, setBusy] = useState(''), [vals, setVals] = useState(null), [note, setNote] = useState('');
  const [tab, setTab] = useState('python'), [q, setQ] = useState(''), box = useRef(null);
  useEffect(() => { head('Error Doctor: What Your Error Message Means and How to Fix It | ZeroAPI', `Paste an error from Python, C, C++, Java, JavaScript, SQL, Verilog, 8086 or Cisco IOS. See the cause, the line and a repaired example. ${ERRORS.length} errors, no AI, no signup.`, '/errors'); }, []);
  const find = (t, l) => {
    setVals(null); setNote(''); if (!t.trim()) { setAns(null); setNote('Paste an error message first.'); return; }
    setAns({ ...diagnose(t, { lang: l }), text: t });
  };
  useEffect(() => { // a new answer: count its type, and go there
    if (!ans) return undefined; count(ans.items[0] ? ans.items[0].entry.slug : `miss-${kindOf(ans.text, ans.lang)}`);
    const t = setTimeout(() => { const h = box.current?.querySelector('h2'); h?.focus({ preventScroll: true }); box.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, 60);
    return () => clearTimeout(t);
  }, [ans]);
  useEffect(() => { if (loc.hash === '#all') document.getElementById('all')?.scrollIntoView(); }, [loc.hash]);
  const guess = lang || ans?.lang || detectLang(clean(text)) || (/^\s*(?:def |import |from |print\(|for .+:$|if .+:$)/m.test(code) && !/[;{]\s*$/m.test(code) ? 'python' : ''), py = guess === 'python' && code.trim();
  const runMine = async () => {
    setNote(''); setBusy('Starting Python…');
    try { const r = await runSmall('python', code, stdin, (s) => setBusy(s || 'Running…'), { local: true }); if (r.ok) { setAns(null); setNote('Your program ran without an error here. If it needs input, open "Input" and type it.'); setBusy(''); return; } setText(r.text); find(r.text, 'python'); setBusy('Looking at the values…'); try { const t = await tracePython(code, stdin, { maxSteps: 3000 }); if (t.errorLine && t.steps.length) setVals(valuesAt(t)); } catch { /* the cause is shown anyway */ } } catch (e) { setNote(e.message || 'Python could not be started here.'); }
    setBusy('');
  };
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean), found = words.length ? ERRORS.filter((e) => { const s = `${e.title} ${e.short} ${LANG_NAME[e.lang]} ${e.ora || ''}`.toLowerCase(); return words.every((w) => s.includes(w)); }) : inLang(tab);
  const example = (slug) => { const e = BY.get(slug), t = RUNS[slug].bad; setLang(''); setText(t); setCode(e.lang === 'sql' ? '' : e.bad); find(t, ''); };
  return (
    <div className="ed"><div className="ed-in">
      <BackButton style={{ marginBottom: 28 }} />
      <h1>Error Doctor</h1>
      <p className="ed-lede">Paste the message from your compiler, terminal or database. You see what it means, the usual causes, and a broken example with its repaired version.</p>
      <p className="ed-soft">It works with rules and not with AI, so it can’t invent an answer. Your text stays in this browser. If a message is unknown, only its type is counted, for example “OverflowError”.</p>
      <form className="ed-form" onSubmit={(e) => { e.preventDefault(); find(text, lang); }}>
        <div><label htmlFor={`${id}m`}>Error message</label><textarea id={`${id}m`} className="ed-msg" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" placeholder="Paste the whole message, not only the last line" /></div>
        <details open={!!code || undefined}><summary>Add your program (optional)</summary>
          <label htmlFor={`${id}c`}>Program</label><textarea id={`${id}c`} className="ed-prog" value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
          <p className="ed-soft" style={{ marginTop: 6 }}>With it you see the line in your own code. A Python program can also be run here, and you see the values at the line where it stops.</p>
          {guess === 'python' && <><label htmlFor={`${id}i`}>Input for the program, one value on each line</label><textarea id={`${id}i`} className="ed-prog" style={{ minHeight: 60 }} rows={2} value={stdin} onChange={(e) => setStdin(e.target.value)} /></>}
        </details>
        <div className="ed-row"><button type="submit" className="btn btn-primary">Find the cause</button>{py && <button type="button" className="btn btn-secondary" onClick={runMine} disabled={!!busy}>Run my program and look</button>}
          <label htmlFor={`${id}l`} style={{ margin: 0 }}>Language</label><select id={`${id}l`} value={lang} onChange={(e) => setLang(e.target.value)}><option value="">Find out</option>{LANGS.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></div>
        <div className="ed-row ed-soft" style={{ gap: '0 16px' }}>Try one: {EXAMPLES.map((s) => <button key={s} type="button" className="ed-link" onClick={() => example(s)}>{LANG_NAME[BY.get(s).lang]}</button>)}</div>
        <p role="status" style={{ margin: 0 }}>{busy || note}</p>
      </form>

      {ans && <section className="ed-ans" ref={box} aria-label="Result">
        {ans.items.length === 0 && <><h2 tabIndex={-1}>I don’t know this message yet</h2><p>{ans.lang ? `It looks like ${LANG_NAME[ans.lang]}. ` : ''}These steps help with nearly every error:</p><ol className="ed-why"><li>Look for the <strong>first</strong> error in the message. The later ones often come from it.</li><li>Look for a line number. The mistake is on that line or on the one above.</li><li>Take away the lines that you added last, and run it again.</li><li>Search the web for the line with the word “error”, without your own names and numbers.</li></ol></>}
        {ans.items.length > 0 && ans.unknown.length > 0 && <p className="ed-note">The first error in your message is one that I don’t know: <code>{ans.unknown[0].raw.split('\n')[0].slice(0, 200)}</code> Look at it first. This is the next one:</p>}
        {ans.items[0] && <Answer item={ans.items[0]} code={code} first many={ans.rest + ans.items.length - 1} />}
        {vals && vals.vars.length > 0 && <><h3>The values when it stopped on line {vals.line}{vals.where ? `, in ${vals.where}()` : ''}</h3><table><thead><tr><th scope="col">Name</th><th scope="col">Value</th></tr></thead><tbody>{vals.vars.slice(0, 20).map(([k, v]) => <tr key={k}><td>{k}</td><td>{v.slice(0, 300)}</td></tr>)}</tbody></table></>}
        {ans.items.length > 1 && <><h3>Also in your message</h3><p>Run your program again after the first repair. These may be gone then.</p><ul className="ed-other">{ans.items.slice(1, 7).map((k, i) => <li key={i}><Link to={`/errors/${k.entry.slug}`}>{k.entry.title}</Link>{k.line > 0 && ` on line ${k.line}`}<span><Text>{meaning(k.entry, k.caps)}</Text></span></li>)}</ul></>}
      </section>}

      <h2 id="all" style={{ scrollMarginTop: 84 }}>All {ERRORS.length} errors</h2>
      <label className="ed-lab" htmlFor={`${id}q`}>Search</label>
      <input id={`${id}q`} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="for example: null, 1064, semicolon" style={{ width: 'min(100%, 420px)' }} />
      {!words.length && <div className="ed-tabs" role="group" aria-label="Language">{LANGS.map(([k, n]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{n} ({inLang(k).length})</button>)}</div>}
      {words.length > 0 && <p role="status" style={{ marginTop: 12 }}>{found.length ? `${found.length} found` : 'Nothing found. Try one word of the message.'}</p>}
      <ul className="ed-list">{found.map((e) => <li key={e.slug}><Link to={`/errors/${e.slug}`}>{e.title}</Link><span>{e.short}</span></li>)}</ul>
      <p>Is the program right but the answer wrong? Then there is no message to read. Follow it line by line in the <Link to="/playground">Code Playground</Link>, or practise with <Link to="/breakit">BreakIt</Link>.</p>
    </div></div>
  );
}

function LabButton({ e }) {
  const [url, setUrl] = useState(`/${LAB[e.lang][0]}/`), [id, name] = LAB[e.lang];
  useEffect(() => { let on = true; labLink(e, e.bad, SETUP).then((u) => on && setUrl(u)).catch(() => {}); return () => { on = false; }; }, [e]);
  return <p style={{ marginTop: 28 }}><a className="btn btn-primary" href={url}>{id === 'patchcord' ? `Try it in ${name}` : `Repair it yourself in ${name}`}</a></p>;
}

export function ErrorPage() {
  const { slug } = useParams(), navigate = useNavigate(), e = BY.get(slug), r = RUNS[slug] || {};
  useEffect(() => { if (!e) return; head(`${TITLE(e)} | ZeroAPI`, `${e.short} See the usual causes of this ${LANG_NAME[e.lang]} error, a broken example and the repaired one.`, `/errors/${slug}`); window.scrollTo(0, 0); }, [e, slug]);
  const near = useMemo(() => { if (!e) return []; const L = inLang(e.lang), i = L.indexOf(e); return [...L.slice(i + 1), ...L.slice(0, i)].slice(0, 6); }, [e]);
  if (!e) return <div className="ed"><div className="ed-in"><h1>This error is not in the list</h1><p>It may have moved. <Link to="/errors">Go to Error Doctor</Link></p></div></div>;
  const DB = [['mysql', 'MySQL'], ['pg', 'PostgreSQL'], ['sqlite', 'SQLite']].filter(([k]) => r.db?.[k]), marked = e.noRun ? 0 : r.line;
  return (
    <div className="ed"><div className="ed-in">
      <BackButton to="/errors" style={{ marginBottom: 24 }}>← Error Doctor</BackButton>
      <p className="ed-crumb">{LANG_NAME[e.lang]}</p>
      <h1 style={{ fontSize: 'clamp(1.45rem, 3.4vw, 2.1rem)', overflowWrap: 'anywhere' }}>{e.title}</h1>
      <p className="ed-lede"><Text>{e.short}</Text></p>
      <h2>What it means</h2>
      <p><Text>{meaning(e, r.caps)}</Text></p>
      <h2>Usual causes</h2>
      <ol className="ed-why">{reasons(e, r.caps).map((w) => <li key={w}><Text>{w}</Text></li>)}</ol>
      {e.tip && <p className="ed-note"><Text>{e.tip}</Text></p>}
      <h2>{e.noRun ? 'How it looks, and what to type' : 'A broken example, and the repair'}</h2>
      {e.lang === 'sql' && !e.noRun && <details><summary>The two tables used here</summary><Listing code={SETUP} lang="sql" label="Tables" /></details>}
      <div className="ed-two">
        <div><Listing code={e.badText || e.bad} lang={e.lang} line={marked} label="Broken" kind="bad" copy={!e.noRun} />
          {e.stdin && <Output label="Input" text={e.stdinBad ?? e.stdin} />}
          {DB.length ? DB.map(([k, n]) => <Output key={k} label={`${n} says`} text={r.db[k]} kind="bad" />) : <Output label={e.symptom && !e.noRun ? 'Output' : 'Message'} text={r.bad} kind="bad" />}
          {e.lang === 'sql' && e.ora && <Output label="Oracle says" text={e.ora} kind="bad" />}
          {r.lab && <Output label="BusStop says" text={r.lab} kind="bad" />}</div>
        <div><Listing code={e.goodText || e.good} lang={e.lang} label="Repaired" kind="good" />
          {e.stdin && <Output label="Input" text={e.stdin} />}
          {r.good && <Output label="Output" text={r.good} kind="good" />}</div>
      </div>
      <p className="ed-soft">{checkedWith(e)}</p>
      {CAN_RUN.has(e.lang) && !e.noRun && !e.needs && !e.symptom && <RepairIt key={slug} entry={e} want={r.good} />}
      {LAB[e.lang] && !e.noRun && <LabButton e={e} />}
      <h2>Do you have another message?</h2>
      <p><button type="button" className="btn btn-secondary" onClick={() => navigate('/errors')}>Paste your error</button></p>
      <h2>More {LANG_NAME[e.lang]} errors</h2>
      <ul className="ed-list">{near.map((x) => <li key={x.slug}><Link to={`/errors/${x.slug}`}>{x.title}</Link><span>{x.short}</span></li>)}</ul>
      <PageFeedback what="page" />
    </div></div>
  );
}
