// src/pages/Contact.jsx
import { Link } from 'react-router-dom';
import { BOOK_URL, YOUTUBE_URL, EMAIL } from '../data/aboutContent';
import PageHead from '../components/PageHead';

export default function Contact() {
  return (
    <main className="pg">
      <PageHead title="Write to me">A lab for your subject, a mistake on a page, a question from your class: send an email. It comes straight to me.</PageHead>
      <div className="pg-in">
        <p className="big-link"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <dl className="facts">
          <dt>Who</dt><dd>Prof. Abhishek Singh, Assistant Professor of Computer Science</dd>
          <dt>Where</dt><dd>Baderia Global Institute of Engineering and Management, Jabalpur, Madhya Pradesh, India</dd>
          <dt>Elsewhere</dt><dd><a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">YouTube: pyofpython</a>, <a href="https://www.linkedin.com/in/abhishek-singh-170726123" target="_blank" rel="noopener noreferrer">LinkedIn</a>, <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">the book on Amazon</a></dd>
          <dt>Teachers</dt><dd>Tell me the subject and the list of experiments. <Link to="/lab-programs">See what is ready</Link></dd>
        </dl>
        <p className="pg-note">Prefer not to write an email? <Link to="/#ask">Leave a message on the homepage</Link>.</p>
      </div>
    </main>
  );
}
