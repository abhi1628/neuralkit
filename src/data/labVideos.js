// The YouTube tutorials of each lab. After a change: node scripts/lab-videos/make.mjs, and raise the number in public/<lab>/sw.js.
// v: [YouTube id, short title, what it shows, length, where to try it, places in the lab where it is offered]
export const INTRO = { id: '-bF7X_q1uPA', time: '2:40' };
export const VIDEOS = {
  bigoak: { list: 'PLAEPXcixRK0g', v: [
    ['Yk4ahwBjNKA', 'The complete tour', 'Every part of the lab, from Run to the lab file.', '1:56', 'show-bst', []],
    ['cLZTyt1q_3s', 'One practical, up to the lab file', 'Add a node at the end of a linked list, check it, and print it.', '1:42', 'run-list-append', ['run-list-append']],
    ['cGFSgH4VlYM', 'Where did my list go?', 'One wrong line loses a whole list. Step back and find it.', '1:48', 'run-list-insert-bug', ['run-list-insert-bug']],
    ['DdfAcWOd7co', 'Why is quick sort slow on sorted data?', 'Watch it work, then measure how the work grows.', '2:12', 'show-quick-sort', ['show-quick-sort']],
    ['7hF9mv2s0rk', 'Infix to postfix, and Dijkstra', 'Exam questions, step by step.', '1:47', 'machine-infixpost', ['machine-infixpost', 'machine-dijkstra']]] },
  losscurve: { list: 'PLFld9mgzYVIQ', v: [
    ['nVOHEtZtDWk', 'The complete tour', 'Every part of the lab, from Run to the lab file.', '1:47', 'show-log-sklearn', []],
    ['L2f_6PKZCqk', 'Your first honest project', 'A small machine learning project in 11 lines, up to the lab file.', '1:43', 'run-w-project', ['run-w-project']],
    ['aR4P8CNdcO4', '83 % from pure chance', 'Random numbers and a great score. Find the mistake.', '1:36', 'run-t-chance', ['run-t-chance']],
    ['3ucAEAZ_WN8', 'Why this wrong guess?', 'Press a wrong guess and see what misled the model.', '1:49', 'show-log-sklearn', ['show-log-sklearn']],
    ['R6It579_Aqs', 'Decision tree and confusion matrix', 'Exam questions, step by step.', '1:50', 'machine-id3', ['machine-id3', 'machine-confusion']]] },
  rowcall: { list: 'PLEvW-r6vp75I', v: [
    ['OTBerD1Vbq4', 'The complete tour', 'Every part of the lab, from Run to the lab record.', '1:38', 'sql', []],
    ['HbJBsUpvuPM', 'Two students are missing', 'JOIN loses two students. LEFT JOIN brings them back.', '1:30', 'run-leftjoin', ['run-leftjoin']],
    ['LkScX5el6Eo', 'NOT IN and its trap', 'The query looks right, and the result is empty.', '1:20', 'run-notin', ['run-notin']],
    ['scuYyIHizRA', 'Interview: second highest salary', 'The quick answer, why it fails, and a better one.', '1:34', 'run-iv-second', ['run-iv-second']],
    ['NIphHr57eaA', '2NF, 3NF and BCNF with one table', 'One college register climbs the ladder of normal forms.', '1:49', 'ladder', ['ladder']]] },
  probetip: { list: 'PLADvfPkIkRhM', v: [
    ['dqadkkp-Ieg', 'The complete tour', 'Touch a wire and ask why. Then every page of the lab.', '1:30', 'run-halfwave', []],
    ['ORjielCHPJ4', 'Rectifier with filter, the full practical', 'Waveforms, readings, theory and the lab record.', '1:31', 'run-filter', ['run-filter']],
    ['y8gvnHSsjs4', 'Find the broken part', 'Look, suspect, measure, with oscilloscope and multimeter.', '1:23', 'run-filter', ['hunt']],
    ['eU4OaGfrk5A', 'Why did the LED burn?', 'One line of Ohm\'s law finds the resistor that saves it.', '1:31', 'run-leds', ['run-leds']],
    ['UbsgDxrmKX0', 'From the circuit to a real board', 'The 555 timer, from the drawing to tracks on paper.', '1:33', 'pcb-timer555', ['run-timer555']]] },
};
