// The board: the design running live, driven by switches. Also turns what was clicked into a testbench.
import { Sim, isVar } from './sim.js';
import { isReset } from './why.js';

export function boardTop(files) { // which module goes on the board
  const s = new Sim(files, { all: true }), ms = [...s.mods.values()], has = m => m.order.length > 0; const tops = s.tops.filter(has); if (tops.length) return { names: ms.filter(has).map(m => m.name), pick: tops.at(-1).name };
  const list = ms.filter(has); return { names: list.map(m => m.name), pick: list.at(-1)?.name };
}
export class Board {
  constructor(files, top) {
    this.sim = new Sim(files, { top, maxLog: 300000 }); this.sim.files = files; const sc = this.sim.top; this.top = top; this.acts = [];
    this.ins = sc.ports.map(p => sc.syms.get(p)).filter(g => g.dir === 'input'); this.outs = sc.ports.map(p => sc.syms.get(p)).filter(g => g.dir !== 'input');
    const cl = this.ins.filter(g => g.w === 1 && g.clocked && !isReset(g.name)); this.clk = cl.find(g => /cl?k|clock/i.test(g.name)) || cl[0] || null;
    this.sim.start(); for (const g of this.ins) this.sim.poke(g.name, 0n); this.go(5);
  }
  go(d) { this.sim.steps = 0; this.sim.run(this.sim.now + d); }
  set(g, v) { this.acts.push([g.name, v, g.w]); this.sim.poke(g.name, v); this.go(5); }
  pulse() { this.acts.push(['clk']); this.sim.poke(this.clk.name, 1n); this.go(5); this.sim.poke(this.clk.name, 0n); this.go(5); }
  testbench() {
    const m = this.top, sz = g => g.w > 1 ? `[${g.msb}:${g.lsb}] ` : '', all = [...this.ins, ...this.outs], c = this.clk?.name; const pad = Math.max(...all.map(g => g.name.length));
    const L = ['// Written from what was clicked on the board', 'module tb;']; for (const g of this.ins) L.push(`  reg  ${sz(g)}${g.name};`); for (const g of this.outs) L.push(`  wire ${sz(g)}${g.name};`);
    L.push('', `  ${m} dut (`, all.map(g => `    .${g.name.padEnd(pad)}(${g.name})`).join(',\n'), '  );', '', '  initial begin', '    $dumpfile("wave.vcd");', '    $dumpvars(0, tb);');
    const mon = all.filter(g => g !== this.clk); L.push(`    $monitor("t=%0t  ${mon.map(g => `${g.name}=${g.w > 1 ? '%0d' : '%b'}`).join(' ')}", $time, ${mon.map(g => g.name).join(', ')});`, '', ...this.ins.map(g => `    ${g.name} = 0;`), '    #5;');
    let i = 0; const a = this.acts; while (i < a.length) { if (a[i][0] === 'clk') { let n = 0; while (a[i]?.[0] === 'clk') { n++; i++; } L.push(n > 1 ? `    repeat (${n}) begin ${c} = 1; #5; ${c} = 0; #5; end` : `    ${c} = 1; #5; ${c} = 0; #5;`); } else { const [n, v, w] = a[i++]; L.push(`    ${n} = ${w > 1 ? `${w}'d${v}` : v}; #5;`); } }
    L.push('    $finish;', '  end', 'endmodule', ''); return L.join('\n');
  }
  autoTb() { // a testbench made from the ports alone: every input for small circuits, random inputs for the rest
    const m = this.top, sz = g => g.w > 1 ? `[${g.msb}:${g.lsb}] ` : '', c = this.clk, all = [...this.ins, ...this.outs], pad = Math.max(...all.map(g => g.name.length)), low = g => /(_n|_b|n|_l)$/i.test(g.name) && /rst|reset|clr|clear/i.test(g.name), rs = c ? this.ins.filter(g => g !== c && g.w === 1 && isReset(g.name)) : [], free = this.ins.filter(g => g !== c && !rs.includes(g)), bits = free.reduce((n, g) => n + g.w, 0), every = !c && bits > 0 && bits <= 8, q = '    ';
    let v = 'i'; while (all.some(g => g.name === v)) v += '_i'; const L = [`// Made from the ports of ${m}. ${every ? `It tries all ${2 ** bits} input combinations.` : c ? 'It gives a clock, a reset if there is one, and random inputs.' : 'It tries 40 random inputs.'}`, '// It shows what the design does. It can\'t know what is right, so check the answers yourself.', 'module tb;', ...this.ins.map(g => `  reg  ${sz(g)}${g.name};`), ...this.outs.map(g => `  wire ${sz(g)}${g.name};`), ...(every || free.length ? [`  integer ${v};`] : []), '', `  ${m} dut (`, all.map(g => `    .${g.name.padEnd(pad)}(${g.name})`).join(',\n'), '  );', '']; if (c) L.push(`  initial ${c.name} = 0;`, `  always #5 ${c.name} = ~${c.name};          // one clock period is 10`, '');
    const sh = all.filter(g => g !== c), mon = sh.length ? `$monitor("t=%0t  ${sh.map(g => `${g.name}=${g.w > 1 ? '%0d' : '%b'}`).join(' ')}", $time, ${sh.map(g => g.name).join(', ')});` : ''; L.push('  initial begin', q + '$dumpfile("wave.vcd");', q + '$dumpvars(0, tb);', ...(mon ? [q + mon] : []));
    if (every) L.push(`${q}for (${v} = 0; ${v} < ${2 ** bits}; ${v} = ${v} + 1) begin`, `${q}  {${free.map(g => g.name).join(', ')}} = ${v};`, `${q}  #10;`, `${q}end`); else { for (const g of free) L.push(`${q}${g.name} = 0;`); for (const g of rs) L.push(`${q}${g.name} = ${low(g) ? 0 : 1};${' '.repeat(12)}// reset on`); if (c) { L.push(`${q}repeat (2) @(negedge ${c.name});   // change inputs away from the rising edge`); for (const g of rs) L.push(`${q}${g.name} = ${low(g) ? 1 : 0};${' '.repeat(12)}// reset off`); } if (free.length) L.push(`${q}for (${v} = 0; ${v} < ${c ? 24 : 40}; ${v} = ${v} + 1) begin`, ...free.map(g => `${q}  ${g.name} = ${g.w > 32 ? `{${Array(Math.ceil(g.w / 32)).fill('$random').join(', ')}}` : '$random'};`), `${q}  ${c ? `@(negedge ${c.name});` : '#10;'}`, `${q}end`); else L.push(c ? `${q}repeat (24) @(negedge ${c.name});` : `${q}#10;`); }
    L.push(`${q}$finish;`, '  end', 'endmodule', ''); return L.join('\n');
  }
}
