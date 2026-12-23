// src/components/LabsSection.jsx: the four virtual labs, near the top of the home page.
// They are plain folders in public/, so these are ordinary links, not router links.
import { Link } from 'react-router-dom';
import { LAB_TOOLS } from '../data/labTools';
import { trackEvent } from '../utils';

export default function LabsSection() {
  return (
    <section id="labs" className="labs-section" aria-labelledby="labs-title">
      <div className="section-kicker">Virtual labs</div>
      <h2 className="section-title" id="labs-title">Four labs that tell you why</h2>
      <p className="section-sub">For lab classes and exams. They open at once, work on a phone, and need no login.</p>
      <div className="labs-grid">
        {LAB_TOOLS.map((t) => (
          <a key={t.id} href={`/${t.id}/`} className="lab-card" onClick={() => trackEvent('tool_selected', { tool_name: t.name })}>
            <img src={`/images/tools/${t.id}.jpg`} alt="" width="1200" height="630" loading="lazy" decoding="async" />
            <span className="lab-card-body">
              <strong>{t.subject}</strong>
              <span>{t.desc}</span>
              <small>{t.name}: {t.count}</small>
            </span>
          </a>
        ))}
      </div>
      <p className="labs-more">
        Labs by syllabus: <a href="/rgpv-labs/">RGPV</a>, <a href="/ioe-labs/">IOE Nepal</a>. Teaching a class? <a href="/probetip/for-teachers/">Pages for teachers</a>. Programs in C, C++, Java and Python: <Link to="/lab-programs">Lab Programs</Link>.
      </p>
    </section>
  );
}
