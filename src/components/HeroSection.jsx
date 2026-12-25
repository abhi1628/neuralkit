// src/components/HeroSection.jsx
import { useNavigate } from 'react-router-dom';

const MAP = [
  { title: 'Labs',     desc: 'Circuits, Verilog, 8085, 8086 and computer networks, matched to the syllabus.', target: 'labs' },
  { title: 'AI tools', desc: 'Research summarizer, code explainer, MCQ generator, resume analyzer and builder, LabLens, regex and citation helpers.', target: 'tools' },
  { title: 'Learn',    desc: 'Guides, tutorial series and roadmaps for engineering students.', route: '/learn' },
  { title: 'Practice', desc: 'Run Python, C, C++, Java and JavaScript in the browser, and take a mock test for campus placement.', target: 'playground' },
];

export default function HeroSection({ visitorStats }) {
  const navigate = useNavigate();
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const open = (item) => (item.route ? navigate(item.route) : scrollTo(item.target));

  return (
    <section className="hero-section">
      <h1 className="hero-title">Free virtual labs and AI tools for engineering students.</h1>

      <p className="hero-sub">
        Build circuits, write Verilog and 8086 code, configure networks, summarise papers and run programs in the browser.
        No signup, no API key. Built and maintained by Prof. Abhishek Singh, CSE faculty at BGIEM, Jabalpur.
      </p>

      <div className="hero-cta">
        <button className="btn btn-primary" onClick={() => scrollTo('labs')}>Open the labs</button>
        <button className="btn btn-secondary" onClick={() => scrollTo('tools')}>AI tools</button>
        <button className="btn btn-secondary" onClick={() => navigate('/learn')}>Read the guides</button>
      </div>

      {visitorStats?.value ? (
        <p className="hero-meta">
          {Number(visitorStats.value).toLocaleString('en-IN')} visits so far
          {visitorStats.uniqueToday > 0 && <> · {Number(visitorStats.uniqueToday).toLocaleString('en-IN')} {visitorStats.uniqueToday === 1 ? 'person' : 'people'} today</>}
          {visitorStats.online > 1 && <> · {visitorStats.online} online now</>}
        </p>
      ) : null}

      <nav className="hero-map" aria-label="What's on ZeroAPI">
        {MAP.map((item) => (
          <button key={item.title} type="button" className="hero-map-item" onClick={() => open(item)}>
            <div className="hero-map-title">{item.title} <span aria-hidden="true">→</span></div>
            <div className="hero-map-desc">{item.desc}</div>
          </button>
        ))}
      </nav>
    </section>
  );
}
