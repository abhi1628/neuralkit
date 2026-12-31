import PageHead from '../components/PageHead';

const LABS = [
  ['RegWire', 'Verilog, SystemVerilog and VHDL'],
  ['BusStop', '8086, 8085 and 8051 assembly; computer organisation'],
  ['PatchCord', 'Computer networks and network security'],
  ['ProbeTip', 'Circuits, electronics, signals, DSP and control'],
  ['CaseTrail', 'Process mining and business process analysis'],
  ['RowCall', 'SQL and database systems'],
  ['TapeHead', 'Automata and theory of computation'],
  ['ChainStitch', 'Blockchain, consensus and Solidity'],
  ['SideLobe', 'Antennas and microwave engineering'],
  ['LastDrop', 'Chemistry practicals and water analysis'],
  ['LeastCount', 'Engineering physics and measurement practicals'],
  ['ParseTree', 'Compiler design, parsing, Lex and Yacc'],
  ['LossCurve', 'Machine learning, deep learning, NLP and Python'],
  ['BigOak', 'Data structures and algorithms'],
  ['LockStep', 'Operating systems, concurrency and scheduling'],
  ['PullThread', 'Software engineering, UML, design and testing'],
];

const steps = [
  ['Choose', 'Select two or three laboratories that match a course, module or STEM topic.'],
  ['Explore', 'Ask an educator or a small group of learners to work through selected experiments.'],
  ['Evaluate', 'Review subject accuracy, clarity, accessibility, browser behaviour and curriculum fit.'],
  ['Share feedback', 'Send observations, reproducible issues and suggestions so the platform can be improved.'],
];

export default function AcademicCollaboration() {
  return (
    <main className="pg academic-page">
      <PageHead
        title="Academic collaboration"
        color="#2459b8"
        facts={['16 virtual laboratories', 'Free educational access', 'No login or installation']}
      >
        An invitation to universities, schools, STEM educators and engineering faculty to evaluate ZeroAPI’s browser-based practical learning resources and share independent feedback.
      </PageHead>

      <div className="pg-in academic-in">
        <section className="academic-intro">
          <p className="academic-kicker">INSTITUTIONAL EVALUATION · EDUCATOR FEEDBACK · PILOT USE</p>
          <h2>Practical learning, directly in the browser.</h2>
          <p>ZeroAPI is an independently developed educational platform created by Prof. Abhishek Singh, Assistant Professor of Computer Science &amp; Engineering at Baderia Global Institute of Engineering and Management, Jabalpur, India.</p>
          <p>The platform brings together 16 interactive virtual laboratories for engineering, computing and STEM education. The laboratories are available free of charge to students and educators, run in a web browser, and do not require account registration or local software installation. Supported laboratories can continue to work offline after their initial loading.</p>
          <div className="academic-stats" aria-label="Platform summary">
            <div><strong>16</strong><span>virtual laboratories</span></div>
            <div><strong>0</strong><span>accounts required</span></div>
            <div><strong>Free</strong><span>educational access</span></div>
            <div><strong>Browser</strong><span>based delivery</span></div>
          </div>
        </section>

        <section>
          <h2>The virtual laboratories</h2>
          <p className="academic-muted">Each laboratory focuses on a defined subject area and includes practical activities such as experiments, simulations, exercises, calculators or debugging tasks.</p>
          <div className="academic-labs">
            {LABS.map(([name, subject]) => (
              <a className="academic-lab" href={`/${name.toLowerCase()}/`} key={name}>
                <strong>{name}</strong><span>{subject}</span><span className="academic-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <p className="academic-all"><a href="/virtual-labs">View all virtual laboratories and details →</a></p>
        </section>

        <section>
          <h2>What educators can evaluate</h2>
          <ul className="academic-list">
            <li><strong>Subject and technical accuracy:</strong> whether explanations, models, simulations and expected results are appropriate for the intended level.</li>
            <li><strong>Teaching usefulness:</strong> whether activities support demonstrations, guided practice, independent work or laboratory preparation.</li>
            <li><strong>Usability and accessibility:</strong> clarity of instructions, navigation, browser compatibility and learner experience.</li>
            <li><strong>Curriculum alignment:</strong> which course outcomes, topics or practical sessions the laboratory could support.</li>
            <li><strong>Reliability:</strong> reproducible errors, performance concerns and offline behaviour on supported browsers.</li>
          </ul>
        </section>

        <section>
          <h2>A simple institutional pilot</h2>
          <div className="academic-steps">
            {steps.map(([title, body], i) => (
              <div className="academic-step" key={title}>
                <span className="academic-step-no">0{i + 1}</span>
                <div><h3>{title}</h3><p>{body}</p></div>
              </div>
            ))}
          </div>
          <p>There is no required formal agreement for an educator to explore the publicly available laboratories and provide feedback. Any broader institutional deployment, formal research study, co-development or use of institutional names and endorsements should be discussed and agreed separately in writing.</p>
        </section>

        <section>
          <h2>Educational access and intellectual property</h2>
          <div className="academic-policy">
            <h3>Free educational access</h3>
            <p>Students and educators may access and use the publicly available ZeroAPI laboratories for personal learning, classroom teaching, demonstrations and educational evaluation, without a fee or account registration.</p>
            <h3>Ownership and reuse</h3>
            <p>ZeroAPI is independently developed. No blanket open-source or Creative Commons licence is granted. The platform, source code, original written content, designs and other original materials remain the property of their respective rights holders. Free access does not grant permission to copy, clone, mirror, modify, republish, redistribute or commercially reproduce the platform or its underlying materials.</p>
            <h3>Requests for permission</h3>
            <p>For a proposed use beyond ordinary access and teaching, including hosting a copy, adapting or integrating source code, redistributing materials, or commercial use, please request written permission before proceeding. Specific third-party components, if any, remain subject to their own licences and notices.</p>
          </div>
        </section>

        <section className="academic-contact">
          <h2>Discuss an evaluation or collaboration</h2>
          <p>Educators, faculty members, academic coordinators and STEM organisations are welcome to get in touch. Please include your institution, subject area, the laboratories you are interested in and the kind of feedback or collaboration you have in mind.</p>
          <a className="academic-email" href="mailto:abhi16.2007@gmail.com?subject=ZeroAPI%20academic%20evaluation%20or%20collaboration">abhi16.2007@gmail.com</a>
          <div className="academic-links"><a href="https://zeroapi.in/virtual-labs">Explore all laboratories</a><a href="/about">About the creator</a><a href="/contact">Contact page</a></div>
          <p className="academic-signature"><strong>Prof. Abhishek Singh</strong><br />Assistant Professor, Computer Science &amp; Engineering<br />Baderia Global Institute of Engineering and Management<br />Jabalpur, Madhya Pradesh, India</p>
        </section>
      </div>
    </main>
  );
}
