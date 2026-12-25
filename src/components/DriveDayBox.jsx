// src/components/DriveDayBox.jsx: Drive Day on the homepage, as a hall ticket. No question data is loaded here.
import { Link } from 'react-router-dom';
import './drive/drive.css';
export default function DriveDayBox() {
  return (
    <section id="drive-day" className="dd-home" aria-labelledby="dd-home-t">
      <div className="dd-ticket"><div className="main"><p className="kind">Hall ticket</p><h2 id="dd-home-t">Is a company coming to your campus?</h2><p>Sit the test before the real one: aptitude with a clock on every question, then coding with hidden tests. Afterwards you see which mistake you made, not only that you made one.</p></div><div className="stub"><p>Round 1 <strong>Aptitude</strong></p><p>Round 2 <strong>Coding</strong></p><Link className="go" to="/drive-day">Take the test</Link></div></div>
    </section>
  );
}
