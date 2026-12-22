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
}
