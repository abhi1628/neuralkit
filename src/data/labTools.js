import { LAB_COUNTS as N } from './labCounts.js';

const count = (id) => `${N[id].labs} ${['casetrail', 'rowcall', 'pullthread'].includes(id) ? 'exercises' : 'experiments'}${N[id].more ? `, ${N[id].more} calculators` : ''}${N[id].puzzles ? `, ${N[id].puzzles} puzzles` : ''}`;
// The seven virtual labs in public/. Used on the home page, the lab hub and in scripts/prerender.js.
export const LAB_TOOLS = [
  { id: 'probetip', name: 'ProbeTip', subject: 'Circuits and electronics', desc: 'Touch any wire to see why its voltage is what it is. Multimeter, oscilloscope, real part numbers, sensors, AM and FM.', count: count('probetip') },
  { id: 'regwire', name: 'RegWire', subject: 'Verilog and digital design', desc: 'Your code becomes a board with switches and lamps. Click any value to see the line behind it.', count: count('regwire') },
  { id: 'busstop', name: 'BusStop', subject: 'Computer organization, 8085 and 8086', desc: 'Watch every value travel on the bus. Solve Booth, cache and pipeline numericals step by step.', count: count('busstop') },
  { id: 'patchcord', name: 'PatchCord', subject: 'Networks and cyber security', desc: 'Type Cisco IOS-style commands, follow every packet, find out why a ping failed, and see attacks work and fail.', count: count('patchcord') },
  { id: 'casetrail', name: 'CaseTrail', subject: 'Process mining', desc: 'Open a CSV and see the process as a metro map. Find delays, repeats and skipped steps, draw it in BPMN, and ask why.', count: count('casetrail') },
  { id: 'rowcall', name: 'RowCall', subject: 'SQL and databases', desc: 'Run SQL, PL/SQL and real PostgreSQL, keep your own tables, and ask why a row is missing. A ladder from 1NF to 6NF, and SQL interview questions with their usual mistakes.', count: count('rowcall') },
  { id: 'pullthread', name: 'PullThread', subject: 'Software engineering', desc: 'SRS, UML, DFD, Java code and tests in one linked project. Pull one requirement and see everything it moves. Flow graphs, missing tests, and a sprint game.', count: count('pullthread') },
];

// The cards on /lab-programs. scripts/prerender.js writes the same cards as static HTML.
export const LAB_CARDS = [
  { id: 'regwire', title: 'Verilog labs', sub: 'Digital design', learn: 'Verilog tutorial', desc: 'Gates, adders, multiplexers, flip-flops, counters, state machines, memory, a FIFO, a UART transmitter and a tiny processor, each with a testbench.' },
  { id: 'busstop', title: '8086 and 8085 assembly labs', sub: 'Computer organization', learn: 'Computer organization tutorial', desc: 'Arithmetic, bits, arrays, strings, sorting, searching, keyboard and screen, the stack, procedures and interrupts. The 8085 comes with an 8255, lamps, switches and a stepper motor.' },
  { id: 'patchcord', title: 'Computer networks labs', sub: 'Cisco IOS-style commands', learn: 'Computer networks tutorial', desc: 'Switches, VLANs, spanning tree, static routes, RIP, OSPF, EIGRP, DHCP, DNS, NAT, access lists, Wi-Fi and IPv6. Network security: ARP spoofing, SYN flood, firewall, RADIUS and more, all inside the simulation.' },
  { id: 'probetip', title: 'Circuit labs', sub: 'Electrical, electronics, digital, communication, control', learn: 'Circuits, signals and control tutorial', desc: 'Theorems, resonance, diodes, transistors, op-amps, SCRs, switching regulators, logic gates, counters, AM and FM, bridges and sensors.' },
  { id: 'casetrail', title: 'Process mining labs', sub: 'Data science', learn: 'Process mining tutorial', desc: 'Event logs, variants, waiting times, rules, root causes and messy data, with logs from a college, hospital, bank and shop, and a real one. BPMN, object-centric logs, dashboards. Alpha, heuristic and inductive miner by hand.' },
  { id: 'rowcall', title: 'SQL and DBMS labs', sub: 'Database systems', learn: 'SQL and DBMS tutorial', desc: 'SELECT, joins, groups, subqueries, window functions, views and transactions on ten databases, queries with a mistake, and interview questions. PL/SQL with cursors and procedures. PostgreSQL with JSON, roles, vectors and SQL for machine learning. Keys, normal forms up to 6NF, serializability, locks, recovery, B+ tree and hashing with steps.' },
  { id: 'pullthread', title: 'Software engineering labs', sub: 'SRS, UML, testing, estimation', learn: 'Software engineering tutorial', desc: 'Requirements, use cases, DFD, class, sequence, state and activity diagrams for a library, a cash machine, a parking lot and a canteen, tied to Java code and tests. Changes that customers ask for, white box testing with coverage and mutants, COCOMO, function points, PERT and more with steps.' },
].map((x) => ({ ...x, name: LAB_TOOLS.find((t) => t.id === x.id).name, count: count(x.id), more: N[x.id].more }));
