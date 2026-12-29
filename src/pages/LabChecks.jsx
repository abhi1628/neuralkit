// src/pages/LabChecks.jsx: /virtual-labs/how-they-are-checked. The texts are in src/data/labChecks.js.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CHECKS, CHECK_PAGE as T } from '../data/labChecks';
import { SUBJECT_PAGES } from '../data/virtualLabs';
import LabArt from '../components/LabArt';
import PageFeedback from '../components/PageFeedback';
import PageHead from '../components/PageHead';

export default function LabChecks() {
  useEffect(() => { document.title = T.title; }, []);
  return (
    <main className="pg vl sl">
      <PageHead back={[{ to: '/virtual-labs', label: 'All virtual labs' }]} title={T.h1}>{T.lede}</PageHead>
      <div className="pg-in">
        <section><h2>How a comparison works</h2>{T.how.map((t) => <p key={t}>{t}</p>)}</section>
        <section><h2>Lab by lab</h2>
          <ul className="ck">{Object.entries(CHECKS).map(([id, c]) => { const p = SUBJECT_PAGES.find((x) => x.id === id); return (
            <li key={id} id={id} style={{ '--bg': p.bg, '--ink': p.ink }}>
              <span className="lab-art" aria-hidden="true"><LabArt id={id} /></span>
              <div><h3><Link to={`/virtual-labs/${p.slug}`}>{p.lab}</Link>, compared with {c.with}</h3>{c.text.map((t) => <p key={t}>{t}</p>)}<p className="ck-not"><strong>Not compared or not included:</strong> {c.not}</p></div>
            </li>); })}</ul>
        </section>
        <section><h2>Found a mistake?</h2><p>{T.wrong} <Link to="/contact">Write to me</Link>.</p></section>
        <PageFeedback what="page" />
      </div>
    </main>
  );
}
