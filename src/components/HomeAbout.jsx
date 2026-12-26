// src/components/HomeAbout.jsx: who runs the site, at the end of the homepage. The registration stays here because partners look for it.
import { Link } from 'react-router-dom';
export default function HomeAbout() {
  return (
    <section id="about" className="hd-w ha" aria-labelledby="ha-t">
      <h2 id="ha-t">Who runs ZeroAPI</h2>
      <div>
        <p>Prof. Abhishek Singh builds it. He teaches computer science at Baderia Global Institute of Engineering &amp; Management, Jabalpur, and holds an M.Tech in Data Science and an M.Tech in VLSI Design. ZeroAPI is free for students and teachers, without accounts or keys.</p>
        <p className="ha-links"><Link to="/about">More about him</Link><a href="https://www.youtube.com/@pyofpython9668" target="_blank" rel="noopener noreferrer">YouTube: pyofpython</a><a href="https://www.linkedin.com/in/abhishek-singh-170726123" target="_blank" rel="noopener noreferrer">LinkedIn</a><Link to="/privacy">Terms and privacy</Link></p>
        <p className="ha-reg">ZeroAPI.in is operated by CodeWorksPress, Udyam registration UDYAM-MP-24-0112722. <a href="https://udyamregistration.gov.in/" target="_blank" rel="noopener noreferrer">Verify on the Udyam portal</a></p>
      </div>
    </section>
  );
}
