// scripts/check-core.mjs: checks the technical round of Drive Day. Needs gcc, java and python3.
// 1. Every question has four different options (or its lines), an explanation, a short way and a next question.
// 2. Every program is run: C with gcc, Java with java, Python and pseudocode with python3, SQL with SQLite.
// 3. Every "find the bug" program is run as it is and repaired.
// 4. The questions with changing numbers are solved a second time in scripts/check-core.py, in another way.
//    Verilog runs with Icarus Verilog (iverilog).
// Run: node scripts/check-core.mjs [seeds, default 30]
import fs from 'fs'; import os from 'os'; import path from 'path'; import { execFileSync, spawnSync } from 'child_process';
import { CORE as CS, ELEC, makeQuestion } from '../src/lib/drive/make.js'; import { BUGS } from '../src/data/drive/core/bugs.js';
const CORE = [...CS, ...ELEC], N = +process.argv[2] || 30, D = fs.mkdtempSync(path.join(os.tmpdir(), 'core-')), env = { ...process.env, JAVA_TOOL_OPTIONS: '' }; let bad = 0, n = 0; const say = (...a) => { bad++; console.log('✗', ...a); };
const out = [], runs = [], ids = new Set(), texts = new Set();
for (const t of CORE) for (const [id] of t.q) {
  if (ids.has(id)) say('twice', id); ids.add(id); let longest = 0, all = 0;
  for (let s = 0; s < (makeQuestion(id, 0).fixed ? 1 : N); s++) {
    let q; try { q = makeQuestion(id, `c${s}`); } catch (e) { say(id, s, e.message); break; } n++;
    const T = q.options.map((o) => o.t), txt = JSON.stringify([q.q, q.code, T, q.options.map((o) => o.why || ''), q.steps, q.short, q.next]);
    if (!q.lines && T.length !== 4) say(id, s, 'options', T); if (new Set(T.map((x) => x.trim().toLowerCase())).size !== T.length || T.some((x) => !x.trim())) say(id, s, 'equal or empty options', T); if (q.answer < 0 || !q.options[q.answer].ok) say(id, s, 'no answer');
    if (/undefined|NaN|\[object/.test(txt.replace('behaviour is undefined', '').replace('was undefined for', ''))) say(id, s, 'text', txt.slice(0, 400)); if (!q.steps?.length || !q.short || !q.next?.[0] || !q.next[1]) say(id, s, 'explanation or next question is missing');
    if (q.fixed && !q.lines && q.options.some((o) => !o.ok && !o.why)) say(id, 'a wrong option without a reason'); all++; if (T[q.answer].length > Math.max(...T.filter((_, i) => i !== q.answer).map((x) => x.length)) + 25) longest++;
    if (q.fixed && !q.lines) { if (texts.has(q.q)) say(id, 'same question twice'); texts.add(q.q); if (longest) console.log('  long answer:', id); }
    out.push({ id, p: q.p, a: q.options[q.answer].t, sql: q.sql, code: q.sql && q.code, tb: q.sql && q.tb }); if (['c', 'java', 'python', 'pseudo', 'verilog', 'asm'].includes(q.lang) && !q.lines && s < 6) runs.push({ id, s, lang: q.lang, code: q.code, a: q.options[q.answer].t });
  }
}
/* ── run the programs ── */
const pseudo = (c) => { // line by line to Python
  const L = [], def = new Set(); let pad = 0; for (const raw of c.split('\n')) { const t = raw.trim(); if (!t) continue; let m; if (/^end /.test(t)) { pad--; continue; } if (t === 'else') { L.push(`${'    '.repeat(pad - 1)}else:`); continue; }
    let e = t.replace(/\bmod\b/g, '%').replace(/\bdiv\b/g, '//').replace(/\bxor\b/g, '^').replace(/\btext\(/g, 'str(').replace(/\blength\(/g, 'len('), open = false;
    if ((m = /^set (.+?) = (.+)$/.exec(e))) e = `${m[1]} = ${m[2].replace('empty set', 'set()')}`; else if ((m = /^for (\w+) = (.+) to (.+)$/.exec(e))) { e = `for ${m[1]} in range(${m[2]}, (${m[3]}) + 1):`; open = true; } else if ((m = /^while (.+)$/.exec(e))) { e = `while ${m[1]}:`; open = true; } else if ((m = /^if (.+) then$/.exec(e))) { e = `if ${m[1]}:`; open = true; } else if ((m = /^function (.+)$/.exec(e))) { e = `def ${m[1]}:`; open = true; } else if ((m = /^print (.+)$/.exec(e))) e = `print(${m[1]})`; else if ((m = /^swap (.+), (.+)$/.exec(e))) e = `${m[1]}, ${m[2]} = ${m[2]}, ${m[1]}`; else if ((m = /^add (.+) to (\w+)$/.exec(e))) e = `${m[2]}.add(${m[1]})`; else if ((m = /^append\((\w+), (\w+)\)$/.exec(e))) e = `${m[1]}.append(${m[2]})`;
    e = e.replace(/remove_first\((\w+)\)/g, '$1.pop(0)'); L.push('    '.repeat(pad) + e); if (open) pad++; }
  return L.join('\n'); };
const py = (code) => spawnSync('python3', ['-c', code], { encoding: 'utf8', timeout: 20000 }), norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const cc = (code, i) => { const f = path.join(D, `a${i}`); fs.writeFileSync(`${f}.c`, code); const r = spawnSync('gcc', ['-w', '-O0', '-o', f, `${f}.c`], { encoding: 'utf8' }); if (r.status) return { stdout: '', stderr: r.stderr }; return spawnSync(f, [], { encoding: 'utf8', timeout: 5000 }); };
const jv = (list) => { // many programs in one start of java: each gets a package of its own
  list.forEach(([k, code]) => { const d = path.join(D, `p${k}`); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'Main.java'), `package p${k};\n${code}`); });
  const r = spawnSync('javac', ['-nowarn', '-d', D, ...list.map(([k]) => path.join(D, `p${k}`, 'Main.java'))], { encoding: 'utf8', env }); if (r.status) { say('javac', r.stderr.slice(0, 1500)); return []; }
  fs.writeFileSync(path.join(D, 'All.java'), `public class All { public static void main(String[] a) { ${list.map(([k]) => `System.out.println("\\n@@${k}"); try { p${k}.Main.main(new String[0]); } catch (Throwable t) { System.out.print(t.getClass().getSimpleName()); }`).join('\n')} } }`); const c = spawnSync('javac', ['-cp', D, '-d', D, path.join(D, 'All.java')], { encoding: 'utf8', env }); if (c.status) say(c.stderr.slice(0, 800));
  const o = spawnSync('java', ['-cp', D, 'All'], { encoding: 'utf8', env, maxBuffer: 1e8 }).stdout; return Object.fromEntries(o.split('\n@@').slice(1).map((x) => { const i = x.indexOf('\n'); return [x.slice(0, i), x.slice(i + 1)]; })); };
const vlog = (code, i) => { const f = path.join(D, `v${i}`); fs.writeFileSync(`${f}.v`, code); const c = spawnSync('iverilog', ['-g2005', '-o', f, `${f}.v`], { encoding: 'utf8' }); return c.status ? { stdout: '', stderr: c.stderr } : spawnSync('vvp', ['-n', f], { encoding: 'utf8' }); };
const asm = (code) => { const R = { AX: 0, BX: 0, CX: 0 }, L = code.split('\n').map((l) => l.trim()), at = L.findIndex((l) => /^next:/.test(l)), val = (x) => (x in R ? R[x] : +x); for (let i = 0; i < L.length;) { const [, op, a, b] = /^(?:\w+: *)?(\w+) (\w+)(?:, (\w+))?$/.exec(L[i]); if (op === 'MOV') R[a] = val(b); if (op === 'ADD') R[a] += val(b); if (op === 'LOOP' && --R.CX) { i = at; continue; } i++; } return { stdout: String(R.AX) }; };
runs.forEach((r, i) => { if (r.lang === 'java') return; const o = r.lang === 'verilog' ? vlog(r.code, i) : r.lang === 'asm' ? asm(r.code) : r.lang === 'c' ? cc(r.code, i) : py(r.lang === 'pseudo' ? pseudo(r.code) : r.code), want = r.lang === 'pseudo' ? r.a : r.a; const got = r.id === 'osg-fork' ? String(norm(o.stdout).split(' ').length) : norm(o.stdout); if (got !== norm(want)) say(r.id, r.s, 'prints', JSON.stringify(norm(o.stdout)), 'and not', JSON.stringify(want), String(o.stderr).slice(0, 300)); });
{ const J = runs.map((r, i) => [i, r]).filter(([, r]) => r.lang === 'java'), o = jv(J.map(([i, r]) => [i, r.code])); for (const [i, r] of J) if (norm(o[i]) !== norm(r.a)) say(r.id, r.s, 'java prints', JSON.stringify(norm(o[i])), 'and not', r.a); }
/* ── the bugs ── */
const jb = []; BUGS.forEach(([id, , lang, , code, line, fix, , call, right, wrong], i) => {
  const L = code.split('\n'), good = [...L]; good[line - 1] = fix; if (good.join('\n') === code) say(id, 'nothing is repaired'); [[code, wrong, 'b'], [good.join('\n'), right, 'g']].forEach(([src, want, k]) => {
    if (lang === 'java') { jb.push([`${i}${k}`, `import java.util.*;\npublic class Main {\n${src}\npublic static void main(String[] a) { System.out.print(${call}); }\n}`, want, id]); return; }
    const o = lang === 'c' ? cc(`#include <stdio.h>\n#include <string.h>\n${src}\nint main(void) { ${call} return 0; }`, `b${i}${k}`) : py(`${src}\ntry:\n    print(${call})\nexcept Exception as e:\n    print(type(e).__name__)`); if (norm(o.stdout) !== norm(want)) say(id, k === 'g' ? 'repaired' : 'as it is', 'gives', norm(o.stdout), 'and not', want, String(o.stderr).slice(0, 200)); }); });
{ const o = jv(jb.map(([k, c]) => [k, c])); for (const [k, , want, id] of jb) if (norm(o[k]) !== norm(want)) say(id, k, 'gives', norm(o[k]), 'and not', want); }
fs.writeFileSync(path.join(D, 'q.json'), JSON.stringify(out)); const r = spawnSync('python3', [new URL('./check-core.py', import.meta.url).pathname, path.join(D, 'q.json')], { encoding: 'utf8', maxBuffer: 1e8 }); process.stdout.write(r.stdout + r.stderr); if (r.status) bad++;
fs.rmSync(D, { recursive: true }); console.log(`${ids.size} questions, ${n} made, ${runs.length} programs run, ${BUGS.length} bugs tried, ${bad} problems`); process.exit(bad ? 1 : 0);
