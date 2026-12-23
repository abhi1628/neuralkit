// scripts/teacherPages.js: the texts of /<tool>/for-teachers/. scripts/tools.js puts them into a page.
// {labs}, {more} and {chapters} are counted from the tool itself.
const S = 'https://zeroapi.in';
const login = ['Do students need an account?', 'No. Nobody logs in, and nothing is installed. The work stays in the browser of the student.'];
const offline = ['Does it work without internet?', 'After the first visit, yes. Open it once with internet on each computer or phone.'];
const cost = ['What does it cost?', 'Nothing, for students and for colleges.'];
const mark = ['Can I use it for marks?', 'Students can print or save their work and hand it in. There is no online submission and no class list yet.'];

export const TEACHERS = {
  probetip: {
    title: 'Free Circuit Simulator for College Labs', h1: 'A free circuit simulator for college labs',
    desc: 'Teach electrical, electronics, digital and measurement labs in the browser. Students tap any point to see why its voltage is what it is. No login, works on phones.',
    intro: 'ProbeTip has {labs} ready circuits, from Ohm\'s law to bridges and sensors. Students measure them with a multimeter, oscilloscope and Bode plotter, and tap any wire or part to read why its voltage is what it is.',
    gives: ['<strong>Reasons, not only results.</strong> A tap on a diode says whether it conducts, and why.', '<strong>Theory beside measurement.</strong> Each lab compares the hand formula with the simulated value.', '<strong>Fault finding.</strong> "Break something" hides one broken part, and the student must find it with the instruments.', '<strong>Different readings for each student.</strong> With a roll number the parts differ a little, as on a real bench, so readings can\'t simply be copied.', '<strong>A lab record.</strong> Circuit, theory, observation table and graph on one page to print.', '<strong>{more} practicals</strong> for signals, control systems, machines and digital communication, and {chapters} short chapters with viva questions.'],
    lesson: ['Open <a href="../#run-halfwave">the half-wave rectifier</a> on the projector. Tap the diode and let the class read why it conducts.', 'Ask what happens with a capacitor across RL. Then open <a href="../#run-filter">the filter</a> and compare.', 'Let students enter their roll number, take the readings, and compare them with the theory table.', 'Press "Break something" and let pairs of students find the fault with the meter.', 'They open "Lab record" and print it or save it as a PDF.'],
    syllabus: `The labs are matched one by one to six RGPV subjects and to the practicals of IOE in Nepal: <a href="${S}/rgpv-labs/">RGPV labs</a>, <a href="${S}/ioe-labs/">IOE labs</a>. Each lab also shows its subject and experiment number under its name.`,
    limits: ['It doesn\'t replace the bench. Students still need to hold a probe, read a resistor and burn an LED once.', 'Part values are typical ones from datasheets. A real transistor will differ.', 'There is no board layout, no microcontroller and no RF simulation. For these use KiCad, Proteus or similar tools.'],
    faq: [login, ['Can I give the class my own circuit?', 'Yes. Draw it, press "Share" and send the link. It opens with your circuit on it.'], offline, ['How exact is it?', 'The engine is compared with ngspice, a standard circuit simulator, on random circuits. The theory table of every lab is checked automatically.'], mark, cost],
  },
  regwire: {
    title: 'Free Verilog Simulator for College Labs', h1: 'A free Verilog simulator for college labs',
    desc: 'Teach digital design with Verilog in the browser. Students flip switches on a board, see waveforms and click any value to see why. No login or installation.',
    intro: 'RegWire runs Verilog in the browser. It has {labs} commented programs, from single gates to a tiny processor. The inputs of a design become switches and its outputs become lamps, so students see the circuit work before they write a testbench.',
    gives: ['<strong>"Why?" on every value.</strong> A click shows the line of code and the inputs behind it.', '<strong>No testbench at first.</strong> The board makes the inputs. RegWire can also write a testbench from the clicks.', '<strong>Bugs to find.</strong> "Plant a bug" hides one mistake in the code.', '<strong>Build it yourself.</strong> Students start from an empty module and their design is compared with the right one.', '<strong>{chapters} short chapters</strong> with viva questions.'],
    lesson: ['Open <a href="../#run-half-adder">the half adder</a> and flip the switches on the projector.', 'Click the output and read why it has its value.', 'Let students press "Build it yourself" and write the two lines.', 'Open <a href="../#run-counter">the counter</a>. Its output shows X. Ask why, before you click it.', 'Finish with "Plant a bug".'],
    syllabus: `RegWire goes with Digital Systems (CS304) and Digital System Design (EC303) at RGPV: <a href="${S}/rgpv-labs/#cs304">see the matching labs</a>. The same circuits with 74-series chips are in <a href="${S}/probetip/for-teachers/">ProbeTip</a>.`,
    limits: ['It simulates Verilog. It does not load a design onto an FPGA board.', 'It covers the Verilog of a first course. Large projects, VHDL and SystemVerilog need Vivado, Quartus or a similar tool.', 'Delays of real gates are not modelled.'],
    faq: [login, ['Can I share a design with the class?', 'Yes. "Share" makes a link with the design and the testbench in it.'], offline, mark.with(1, 'Students can download their files or send you a link. There is no online submission and no class list yet.'), cost],
  },
  busstop: {
    title: 'Free 8086 Emulator for College Labs', h1: 'A free 8086 emulator for college labs',
    desc: 'Teach computer organization and 8086 assembly in the browser. Every step shows which way the values take on the bus. {more} numericals step by step. No login.',
    intro: 'BusStop runs 8086 assembly and shows the inside of the computer: registers, buses, memory and stack. It has {labs} commented programs and {more} step-by-step solvers, for example for Booth\'s algorithm, cache mapping and IEEE 754.',
    gives: ['<strong>Every value on its way.</strong> Each step shows which register puts what on which bus.', '<strong>Step back.</strong> Students can go back and look again.', '<strong>Numericals with every step.</strong> They can also fill in the table themselves and have it checked.', '<strong>Write it yourself.</strong> The answer is tested with many different numbers.', '<strong>Bugs to find,</strong> and a lab record to print.'],
    lesson: ['Open <a href="../#run-add8">Add two numbers</a> on the projector and press Step four times.', 'Before each step ask: which register changes now?', 'Let students change A and B so that a carry appears, and find the carry flag.', 'Open <a href="../solve/booths-algorithm-calculator.html">Booth\'s algorithm</a> and let them fill in the table.', 'Finish with "Plant a bug".'],
    syllabus: `<a href="${S}/busstop/learn/syllabus.html">CD504 (C), Computer Organization and Architecture</a>, is matched topic by topic. For Nepal see <a href="${S}/ioe-labs/">the IOE labs</a>.`,
    limits: ['It runs 8086 programs, not 8085 programs.', 'It doesn\'t replace a trainer kit with real ports and displays.', 'Only the common DOS and BIOS services for keyboard and text are included, no graphics.'],
    faq: [login, ['Can I give the class my own program?', 'Yes. "Share" makes a link with the program in it.'], offline, mark, cost],
  },
  patchcord: {
    title: 'Free Network Simulator for College Labs', h1: 'A free network simulator for college labs',
    desc: 'Teach computer networks in the browser with Cisco IOS-style commands. Follow every packet and see why a ping failed. {labs} labs, {more} numericals. No login.',
    intro: 'PatchCord has {labs} ready networks with routers, switches and PCs. Students type Cisco IOS-style commands, follow each packet from device to device, and read why a ping failed.',
    gives: ['<strong>Why a ping failed.</strong> The packet stops at the device that dropped it, with the reason.', '<strong>Two ways to start.</strong> Look at a finished network, or configure it yourself with a goal list.', '<strong>Troubleshooting.</strong> "Plant a fault" breaks one line, and students repair it.', '<strong>{more} numericals</strong> such as subnetting, CRC and sliding window, with every step.', '<strong>A lab record</strong> to print.'],
    lesson: ['Open <a href="../#run-router">a router joins two networks</a> and send a ping on the projector.', 'Go through the packet step by step. Ask when the MAC address changes and when the IP address does.', 'Let students press "Configure it yourself" and type the addresses.', 'Solve one <a href="../solve/subnet-calculator.html">subnetting numerical</a> together.', 'Finish with "Plant a fault".'],
    syllabus: `<a href="${S}/patchcord/learn/syllabus.html">Computer Networks</a> is matched topic by topic. For Nepal see <a href="${S}/ioe-labs/">the IOE labs</a>.`,
    limits: ['It follows Cisco IOS, but has only the commands of a first course. For certificates use Cisco Packet Tracer.', 'There is no wireless network and no BGP.', 'It doesn\'t connect to real devices. It is not made by or connected with Cisco.'],
    faq: [login, ['Can I give the class my own network?', 'Yes. "Share" makes a link with the network in it.'], offline, mark, cost],
  },
};

/** The form and the list of reviews. Same server as the feedback on the website (api/feedback.js). */
export const FORM_JS = `// Feedback of teachers. Written by scripts/teacherPages.js
const f = document.getElementById('tf'), out = document.getElementById('tfs'), said = document.getElementById('said'), page = '/' + f.dataset.tool + '/for-teachers', start = Date.now();
f.addEventListener('submit', async e => { e.preventDefault(); const d = new FormData(f), v = k => String(d.get(k) || '').trim(), who = d.get('show') ? [v('name'), v('college')].filter(Boolean).join(', ') : ''; const b = f.querySelector('button'); b.disabled = true; out.textContent = 'Sending…';
  try { const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: v('name') || 'Anonymous', rating: +v('rating'), message: v('message') + (who ? ' (' + who + ')' : ''), page, website: v('website'), elapsed: Date.now() - start }) }); const a = await r.json().catch(() => ({})); if (r.ok) { f.reset(); out.textContent = 'Thank you. Your message has arrived.'; } else out.textContent = a.error || 'It could not be sent. Please try again.'; }
  catch { out.textContent = 'No connection. Please try again.'; } b.disabled = false; });
fetch('/api/feedback?page=' + encodeURIComponent(page)).then(r => r.ok ? r.json() : null).then(a => { const l = (a?.reviews || []).filter(x => (x.message || '').trim()).slice(0, 6); if (!l.length) return; const h = document.createElement('h2'); h.textContent = 'What teachers say'; said.append(h, ...l.map(x => { const q = document.createElement('blockquote'), p = document.createElement('p'); p.textContent = x.message; q.append(p); return q; })); }).catch(() => { });
`;
