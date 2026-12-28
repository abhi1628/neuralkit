// src/pages/DriveDay.jsx: /drive-day (choose a test, take it, see the result) and /drive-day/coding.
// Questions are made in the browser from src/data/drive. Everything the student does stays in this browser.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PATTERNS, analyse, decode, encode, marksOf, newSeed, problems, questions } from '../lib/drive/paper';
import { add, missed } from '../lib/drive/back';
import { APTITUDE, CORE, ELEC, MAKERS, TOPICS } from '../lib/drive/make';
import { trackEvent } from '../utils';
import Ticket from '../components/drive/Ticket';
import Quiz from '../components/drive/Quiz';
import Again from '../components/drive/Again';
import Drill from '../components/drive/Drill';
import BackButton from '../components/BackButton';
import PageFeedback from '../components/PageFeedback';
import '../components/drive/drive.css';

const K = { now: 'zeroapi:driveday:now', name: 'zeroapi:driveday:name', past: 'zeroapi:driveday:past', set: 'zeroapi:driveday:set' };
const get = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }, put = (k, v) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage is blocked */ } };
const ALL = APTITUDE.map((t) => t.id), CS = CORE.map((t) => t.id), TECH = [...CORE, ...ELEC], TECHS = TECH.map((t) => t.id), count = (l) => l.reduce((s, t) => s + t.q.length, 0), fresh = (p) => ({ n: p.n, m: p.m || 0, core: p.core || CS, sec: p.sec, k: p.k, min: p.min || 0, topics: p.topics || ALL, seed: newSeed() });
const fromHash = (h) => { const p = /^#p=([\w-]+)$/.exec(h), o = /^#c=([\w-]+)$/.exec(h); return p ? decode(p[1]) : o ? { n: 0, sec: 0, k: 1, min: 30, topics: ALL, m: 0, seed: 'practice', only: o[1] } : null; };
const TRY = ['pct1', 'bug-binary', 'osg-lru', 'pl2', 'c-swap', 'cng-network', 'sqg-notin', 'dir5', 'py-default', 'dg-race', 'mpg-setbit'];
const loadCode = () => Promise.all([import('../data/drive/coding'), import('../data/drive/answers.json'), import('../components/drive/Code'), import('../components/drive/Report')]).then(([a, b, C, R]) => ({ all: a.PROBLEMS.map((p) => ({ ...p, want: b.default[p.id] })), Code: C.default, Report: R.default }));

export default function DriveDay() {
  const loc = useLocation(), nav = useNavigate(), given = useMemo(() => fromHash(loc.hash), [loc.hash]);
  const [saved, setRun] = useState(() => get(K.now, null)), [name, setName] = useState(() => get(K.name, '')), [own, setOwn] = useState(() => fresh(get(K.set, PATTERNS[0]))), [pat, setPat] = useState(() => get(K.set, PATTERNS[0]).id || 'own'), [mods, setMods] = useState(null), [fail, setFail] = useState(''), [copied, setCopied] = useState(''), [past, setPast] = useState(() => get(K.past, []));
  const key = (x) => x.only || encode(x), run = saved && saved.phase === 'done' && given && key(given) !== key(saved.c) ? null : saved; // a link to another paper comes before an old result
  const c = run ? run.c : given || own, active = run && run.phase !== 'done';
  useEffect(() => { document.title = 'Drive Day: Free Campus Placement Mock Test, Aptitude, Technical, Coding | ZeroAPI'; }, []);
  useEffect(() => { document.body.classList.toggle('dd-on', Boolean(active)); return () => document.body.classList.remove('dd-on'); }, [active]);
  const need = Boolean(run) || c.k > 0;
  useEffect(() => { if (!need || mods) return undefined; let on = true; loadCode().then((m) => on && setMods(m)).catch(() => on && setFail('A part of the page could not be loaded. Check your connection and reload.')); return () => { on = false; }; }, [need, mods]);
  const qs = useMemo(() => (c.n || c.m ? questions(c) : []), [c]), ps = useMemo(() => (mods && c.k ? problems(c, mods.all) : []), [mods, c]);
  const save = useCallback((r) => { setRun(r); put(K.now, r); }, []);
  const done = useCallback((r) => {
    const x = { ...r, phase: 'done', codeMs: r.phase === 'code' ? Math.min(Date.now() - r.start, r.c.min * 60000) : 0 }; save(x); window.scrollTo(0, 0); trackEvent('driveday_done', { n: r.c.n, k: r.c.k });
    if (!r.c.only) { const right = r.a.filter((a, i) => a.pick === (r.key || [])[i]).length, m = Object.values(r.code).reduce((s, v) => s + marksOf(v.best), 0), l = [{ t: Date.now(), p: encode(r.c), right, n: r.c.n + (r.c.m || 0), m, k: r.c.k }, ...get(K.past, [])].slice(0, 12); put(K.past, l); setPast(l); if (l[0].n) add(missed(analyse(questions(r.c), r.a, r.c).rows)); }
  }, [save]);
  const start = () => { trackEvent('driveday_start', { n: c.n, m: c.m || 0, k: c.k, sec: c.sec, link: Boolean(given) }); const r = { c, phase: qs.length ? 'quiz' : 'code', i: 0, a: [], code: {}, start: Date.now(), key: qs.map((q) => q.answer), lang: get('zeroapi:playground:v2:last', '') === 'java' ? 'java' : 'python' }; save(r); window.scrollTo(0, 0); };
  const leave = () => { put(K.now, null); setRun(null); if (loc.hash) nav('/drive-day', { replace: true }); window.scrollTo(0, 0); };
  const change = (x, id = 'own') => { const n = { ...own, ...x }; setOwn({ ...n, seed: newSeed() }); setPat(id); put(K.set, { ...n, id, seed: undefined }); if (loc.hash) nav('/drive-day', { replace: true }); };
  const again = () => { const b = run.c, n = b.only ? b : { ...b, seed: newSeed() }; put(K.now, null); if (!b.only) { setOwn(n); setPat('own'); if (loc.hash) nav('/drive-day', { replace: true }); } setRun(null); window.scrollTo(0, 0); };
  const quizEnd = useCallback((r) => { if (r.c.k) { save({ ...r, phase: 'break' }); window.scrollTo(0, 0); } else done(r); }, [save, done]);
  const share = async () => { try { await navigator.clipboard.writeText(`${window.location.origin}/drive-day#p=${encode(c)}`); setCopied('Copied. Everyone who opens this link gets this paper.'); } catch { setCopied(`Copy this address: ${window.location.origin}/drive-day#p=${encode(c)}`); } };
  const only = c.only && ps[0]?.title, bad = (given === null && /^#[pc]=/.test(loc.hash)) || (c.only && mods && !ps.length);

  if (active) return (
    <div className="dd dd-test"><div className="dd-in">
      <div className="dd-strip"><strong>Drive Day</strong><span>{c.only ? 'Practice' : `Paper ${c.seed.toUpperCase()}`}</span><button type="button" className="dd-link" onClick={() => { if (window.confirm('Leave the test? Your answers will be lost.')) leave(); }}>Leave the test</button></div>
      {fail && <p className="dd-no" role="alert">{fail}</p>}
      {run.phase === 'quiz' && <Quiz c={c} qs={qs} run={run} save={save} onEnd={quizEnd} />}
      {run.phase === 'break' && <section className="dd-break"><h2 tabIndex={-1} ref={(e) => e?.focus()}>{c.n && c.m ? 'The first two rounds are over' : 'Round 1 is over'}</h2><p>Take a breath. The coding round has {c.k} {c.k === 1 ? 'problem' : 'problems'} and one clock of {c.min} minutes for all of them. You can go back and forth between them, and submit as often as you like. Your best try counts.</p><p>A larger screen helps for this round.</p><div className="dd-row"><button type="button" className="btn btn-primary" disabled={!mods} onClick={() => { save({ ...run, phase: 'code', start: Date.now() }); window.scrollTo(0, 0); }}>Start round 2</button><button type="button" className="btn btn-secondary" onClick={() => done({ ...run, code: {} })}>Stop here and see the result</button></div></section>}
      {run.phase === 'code' && (mods && ps.length ? <mods.Code c={c} ps={ps} run={run} save={save} onEnd={done} /> : <p className="dd-soft">Loading the problems…</p>)}
    </div></div>
  );
  if (run) return (
    <div className="dd"><div className="dd-in">
      <div className="dd-row dd-back"><button type="button" className="btn btn-secondary btn-sm" onClick={leave}>Drive Day</button></div>
      <h1 className="dd-sr">Your result</h1>
      {fail && <p className="dd-no" role="alert">{fail}</p>}
      {mods ? <mods.Report c={c} qs={qs} ps={ps} run={run} name={name} onAgain={again} onNew={again} /> : <p className="dd-soft">Loading your result…</p>}
      <PageFeedback what="test" />
    </div></div>
  );
  const N = ({ k, label, list, unit = '' }) => <label>{label}<select value={own[k]} onChange={(e) => { const v = +e.target.value, x = { [k]: v }; if (k === 'k' && v && !own.min) x.min = 25 * v; if (k === 'k' && !v && !own.n && !own.m) x.n = 20; if ((k === 'n' ? !v && !own.m : k === 'm' && !v && !own.n) && !own.k) { x.k = 1; x.min = 25; } change(x); }}>{list.map((v) => <option key={v} value={v}>{v === 0 && k === 'sec' ? 'No clock' : `${v}${unit}`}</option>)}</select></label>;
  return (
    <div className="dd"><div className="dd-in">
      <BackButton style={{ marginBottom: 28 }} />
      <div className="dd-start">
        <div className="dd-pick">
          <h1>Drive Day</h1>
          <p className="dd-lede">Sit a campus drive before the real one: aptitude and technical questions with a clock on each, then coding with hidden tests. Afterwards you see why you lost each mark, and what to repair first.</p>
          {bad && <p className="dd-note">This link is not complete, so here is a new test instead.</p>}
          {given && !bad ? <div className="dd-note"><p>{c.only ? <>Practice with one problem: <strong>{only || '…'}</strong>. You have {c.min} minutes.</> : <>This link belongs to <strong>paper {c.seed.toUpperCase()}</strong>. Everyone who opens it gets the same questions.</>}</p><button type="button" className="dd-link" onClick={() => nav('/drive-day', { replace: true })}>Choose my own test</button></div> : <>
            <fieldset className="dd-pats"><legend>Choose your test</legend>{PATTERNS.map((p) => <label key={p.id} className={pat === p.id ? 'on' : ''}><input type="radio" name="pat" checked={pat === p.id} onChange={() => change({ n: p.n, m: p.m || 0, core: p.core || CS, sec: p.sec, k: p.k, min: p.min, topics: ALL }, p.id)} /><span><strong>{p.name}</strong>{p.note}</span></label>)}<label className={pat === 'own' ? 'on' : ''}><input type="radio" name="pat" checked={pat === 'own'} onChange={() => setPat('own')} /><span><strong>Your own</strong>Match the company that is coming</span></label></fieldset>
            {pat === 'own' && <div className="dd-own">
              <div className="grid">{N({ k: 'n', label: 'Aptitude questions', list: [0, 5, 10, 15, 20, 25, 30, 40, 50, 60] })}{N({ k: 'm', label: 'Technical questions', list: [0, 5, 10, 15, 20, 25, 30, 40, 50, 60] })}{(own.n > 0 || own.m > 0) && N({ k: 'sec', label: 'Clock for each question', list: [30, 45, 60, 75, 90, 120, 180, 0], unit: ' seconds' })}{N({ k: 'k', label: 'Coding problems', list: [0, 1, 2, 3, 4, 5] })}{own.k > 0 && N({ k: 'min', label: 'Time for coding', list: [15, 20, 25, 30, 45, 60, 75, 90, 120, 150, 180], unit: ' minutes' })}</div>
              {own.n > 0 && <details><summary>Aptitude topics ({own.topics.length} of {ALL.length})</summary><div className="dd-checks">{APTITUDE.map((t) => <label key={t.id}><input type="checkbox" checked={own.topics.includes(t.id)} disabled={own.topics.length === 1 && own.topics[0] === t.id} onChange={(e) => change({ topics: e.target.checked ? ALL.filter((x) => x === t.id || own.topics.includes(x)) : own.topics.filter((x) => x !== t.id) })} />{t.name}</label>)}</div></details>}
              {own.m > 0 && <details><summary>Technical subjects ({own.core.length} of {TECH.length})</summary><p className="dd-row"><button type="button" className="dd-link" onClick={() => change({ core: CS })}>Computer science</button><button type="button" className="dd-link" onClick={() => change({ core: ELEC.map((t) => t.id) })}>Electronics</button><button type="button" className="dd-link" onClick={() => change({ core: TECHS })}>Both</button></p><div className="dd-checks">{TECH.map((t) => <label key={t.id}><input type="checkbox" checked={own.core.includes(t.id)} disabled={own.core.length === 1 && own.core[0] === t.id} onChange={(e) => change({ core: e.target.checked ? TECHS.filter((x) => x === t.id || own.core.includes(x)) : own.core.filter((x) => x !== t.id) })} />{t.name}</label>)}</div></details>}
            </div>}
          </>}
          {fail && <p className="dd-no" role="alert">{fail}</p>}
        </div>
        <div className="dd-side">
          <Ticket c={c} qs={qs} only={only} name={name} onName={(v) => { setName(v); put(K.name, v); }}><button type="button" className="go" onClick={start} disabled={bad && Boolean(given)}>Start the test</button></Ticket>
          {!c.only && <p className="dd-soft dd-share"><button type="button" className="dd-link" onClick={share}>Copy the link of this paper</button> <span role="status">{copied || 'For a class or friends: the same paper for all.'}</span></p>}
        </div>
      </div>
      <Again />
      {past.length > 0 && <section><h2>Your last tests</h2><ul className="dd-past">{past.slice(0, 6).map((x) => <li key={x.t}><span>{new Date(x.t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>{x.n > 0 && <span>Questions <strong>{x.right}/{x.n}</strong></span>}{x.k > 0 && <span>Coding <strong>{x.m}/{x.k * 10}</strong></span>}<Link to={`/drive-day#p=${x.p}`} onClick={() => window.scrollTo(0, 0)}>Same paper again</Link></li>)}</ul><p className="dd-soft">Kept only in this browser. <button type="button" className="dd-link" onClick={() => { put(K.past, null); setPast([]); }}>Delete</button></p></section>}
      <section className="dd-taste"><div><h2>Try one now</h2><p>Choose a wrong answer on purpose. The options are made from mistakes that students really make, so Drive Day can tell you which one it was.</p></div><Drill ids={TRY} /></section>
      <section><h2>Practise one topic</h2><p>{MAKERS.size} different questions: {count(APTITUDE)} for aptitude, {count(CORE)} for computer science and {count(ELEC)} for electronics. Most of those with numbers get new ones every time. Each page has the rules, solved examples and practice.</p>
        {['Computer science core', 'Reading programs', 'Electronics core', 'Numerical ability', 'Logical reasoning'].map((part) => <div key={part}><h3>{part}</h3><ul className="dd-links">{TOPICS.filter((t) => t.part === part).map((t) => <li key={t.id}><Link to={`/drive-day/${t.id}`}>{t.name}</Link></li>)}</ul></div>)}
        <h3>Coding</h3><ul className="dd-links"><li><Link to="/drive-day/coding">75 coding problems with solutions</Link></li></ul></section>
      <section><h2>Good to know</h2><ul className="dd-know"><li>Companies change their pattern from year to year. Ask your placement cell for the current one, and set it under “Your own”.</li><li>All questions are written for this site. They are not from any company’s papers.</li><li>It works without AI and without a login. Your answers and results stay in this browser.</li><li>It is for practice. The answers are part of the page, so don’t use it to give marks.</li></ul></section>
      <PageFeedback what="test" />
    </div></div>
  );
}
