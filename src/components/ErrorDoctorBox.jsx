// src/components/ErrorDoctorBox.jsx: the paste box on the homepage. The rules are loaded only on /errors.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './errorDoctor.css';

export default function ErrorDoctorBox() {
  const navigate = useNavigate(), [text, setText] = useState('');
  const go = (e) => { e.preventDefault(); navigate('/errors', { state: { text } }); };
  return (
    <section id="error-doctor" className="ed-home" aria-labelledby="ed-home-t">
      <div className="ed-home-box">
        <div>
          <div className="section-kicker">Error Doctor</div>
          <h2 className="section-title" id="ed-home-t">Stuck on an error message?</h2>
          <p>Paste it. You see what it means, the usual causes, and a broken program with its repaired version.</p>
          <p>For Python, C, C++, Java, JavaScript, SQL, PL/SQL, Verilog, 8086 and Cisco. It uses no AI, and your text stays in your browser. <Link to="/errors#all">See all errors</Link></p>
        </div>
        <form onSubmit={go}>
          <label htmlFor="ed-home-m">Error message</label>
          <textarea id="ed-home-m" className="ed-msg" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" placeholder={'Traceback (most recent call last):\n  File "main.py", line 3, in <module>\nIndexError: list index out of range'} />
          <div className="ed-row"><button type="submit" className="btn btn-primary">Find the cause</button></div>
        </form>
      </div>
    </section>
  );
}
