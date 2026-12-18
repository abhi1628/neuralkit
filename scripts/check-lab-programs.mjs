// node scripts/check-lab-programs.mjs [lang] [--update]
// Compiles and runs every program in src/data/labPrograms.js and compares its output with the stored `output`.
// Needs gcc, g++, javac/java and python3 on the PATH. Not part of the build.
// --update prints the new outputs instead of failing (copy them into the data file yourself).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { LAB_LANGUAGES } from '../src/data/labPrograms.js';

const only = process.argv.slice(2).find((a) => !a.startsWith('--'));
const update = process.argv.includes('--update');
const quiet = (s) => s.split('\n').filter((l) => l && !l.startsWith('Picked up')).join('\n');

const STEPS = {
  c: { file: 'main.c', build: ['gcc', ['-std=c17', '-O2', '-o', 'a.out', 'main.c', '-lm']], run: ['./a.out', []] },
  cpp: { file: 'main.cpp', build: ['g++', ['-std=c++17', '-O2', '-o', 'a.out', 'main.cpp']], run: ['./a.out', []] },
  java: { file: 'Main.java', build: ['javac', ['Main.java']], run: ['java', ['-cp', '.', 'Main']] },
  python: { file: 'main.py', build: null, run: ['python3', ['-I', 'main.py']] },
};

let failed = 0, passed = 0;
for (const L of LAB_LANGUAGES) {
  if (only && L.lang !== only) continue;
  const step = STEPS[L.lang];
  for (const p of L.programs) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lab-'));
    try {
      fs.writeFileSync(path.join(dir, step.file), p.code);
      if (step.build) {
        const b = spawnSync(step.build[0], step.build[1], { cwd: dir, encoding: 'utf8' });
        if (b.status !== 0) throw new Error(`does not compile:\n${quiet(b.stderr)}`);
      }
      const r = spawnSync(step.run[0], step.run[1], {
        cwd: dir, encoding: 'utf8', timeout: 30000,
        input: p.stdin ? `${p.stdin}\n` : '', env: { ...process.env, MPLBACKEND: 'Agg' },
      });
      if (r.status !== 0) throw new Error(`exits with ${r.status}:\n${quiet(r.stderr || '')}`);
      const out = r.stdout.replace(/\n+$/, '');
      if (out !== p.output) {
        if (update) { console.log(`--- ${L.lang}/${p.id} new output:\n${out}\n`); continue; }
        throw new Error(`output differs.\nExpected:\n${p.output}\nGot:\n${out}`);
      }
      passed++;
    } catch (e) {
      failed++;
      console.error(`✗ ${L.lang}/${p.id} ${e.message}\n`);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
}
console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
