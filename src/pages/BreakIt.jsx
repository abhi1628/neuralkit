// src/pages/BreakIt.jsx: /breakit. The list comes from the same data as the challenge pages (src/data/breakitChallenges.js).
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CHALLENGE_CATEGORIES } from '../data/breakitChallenges';
import PageHead from '../components/PageHead';

const LEVELS = ['beginner', 'intermediate', 'advanced'], N = { beginner: 1, intermediate: 2, advanced: 3 };
const store = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const total = CHALLENGE_CATEGORIES.reduce((n, c) => n + c.challenges.length, 0);

export default function BreakIt() {
  const [level, setLevel] = useState(''), [streak] = useState(() => parseInt(store('breakit_streak') || '0', 10) || 0);
  const [solved] = useState(() => new Set(CHALLENGE_CATEGORIES.flatMap((c) => c.challenges).filter((c) => store(`breakit_solved_${c.slug}`)).map((c) => c.slug)));
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="pg">
      <PageHead title="BreakIt" wide facts={[`${total} broken programs`, solved.size ? `${solved.size} solved by you` : '', streak > 1 ? `${streak} days in a row` : '']}>The program runs, and the answer is wrong. Find out why, with hints if you need them.</PageHead>
      <div className="pg-in pg-wide">
        <div className="hd-kinds" role="group" aria-label="Level">{['', ...LEVELS].map((l) => <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>{l ? l[0].toUpperCase() + l.slice(1) : 'All levels'}</button>)}</div>
        {CHALLENGE_CATEGORIES.map((c) => {
          const list = c.challenges.filter((x) => !level || x.level === level);
          return list.length ? (
            <section key={c.id} id={c.id} className="bk" aria-labelledby={`bk-${c.id}`}>
              <h2 id={`bk-${c.id}`}>{c.name}</h2>
              <ul>{list.map((x) => (
                <li key={x.slug}><Link to={`/breakit/${x.slug}`}>
                  <strong>{x.title}</strong><span>{x.description}</span>
                  <small><span className="lv" aria-hidden="true">{[1, 2, 3].map((n) => <i key={n} className={n <= N[x.level] ? 'on' : ''} />)}</span>{x.level}, {x.time}{solved.has(x.slug) ? ', solved' : ''}</small>
                </Link></li>
              ))}</ul>
            </section>
          ) : null;
        })}
        <p className="pg-note">Met a nasty bug yourself? <Link to="/contact">Send it</Link>, and others can learn from it.</p>
      </div>
    </main>
  );
}
