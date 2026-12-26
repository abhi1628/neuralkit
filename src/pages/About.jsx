// src/pages/About.jsx: the text lives in src/data/aboutContent.js
import { TITLE, INTRO, MISSION, CREDENTIALS, BOOK_URL, YOUTUBE_URL, EMAIL, LOCATION, BUSINESS } from '../data/aboutContent';
import PageHead from '../components/PageHead';

export default function About() {
  return (
    <main className="pg">
      <PageHead title={TITLE}>{INTRO[0]}</PageHead>
      <div className="pg-in prose">
        {INTRO.slice(1).map((t) => <p key={t}>{t}</p>)}
        <h2>Why ZeroAPI exists</h2>
        {MISSION.map((t) => <p key={t}>{t}</p>)}
        <h2>In short</h2>
        <ul>{CREDENTIALS.map((c) => <li key={c}>{c}</li>)}</ul>
        <dl className="facts">
          <dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
          <dt>Place</dt><dd>{LOCATION}</dd>
          <dt>Book</dt><dd><a href={BOOK_URL} target="_blank" rel="noopener noreferrer">Agentic AI Systems, on Amazon</a></dd>
          <dt>Videos</dt><dd><a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">pyofpython on YouTube</a></dd>
          <dt>Business</dt><dd>Operated by {BUSINESS.name}, Udyam registration {BUSINESS.udyam}. <a href={BUSINESS.verifyUrl} target="_blank" rel="noopener noreferrer">Verify on the Udyam portal</a></dd>
        </dl>
      </div>
    </main>
  );
}
