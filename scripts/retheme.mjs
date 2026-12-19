// scripts/retheme.mjs
// Sweep that swaps hard-coded palette colours for the current ones in every file under src/
// (Dec 2026: muted teal + warm beige → emerald + saffron on cool white / deep green-black).
// Earlier rules (purple → teal, fonts) were applied in 2026 and removed.
// Only exact colour/font strings are replaced, so logic is never touched.
//
//   node scripts/retheme.mjs --dry   → list what would change, write nothing
//   node scripts/retheme.mjs         → apply
//
// Safe to run more than once. Review with `git diff` before committing.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';

const ROOTS = ['src', 'public', 'scripts/prerender.js'].map((p) => join(process.cwd(), p));
const DRY = process.argv.includes('--dry');
const EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.css', '.mjs', '.svg', '.html']);

// [pattern, replacement]
const RULES = [
  // accents: light #0d6e63 → #047857, dark #3cc5ad → #34d399
  [/#0d6e63/gi, '#047857'], [/#0a5a51/gi, '#065f46'], [/#3cc5ad/gi, '#34d399'], [/#5fd3be/gi, '#6ee7b7'], [/#e3f1ee/gi, '#e7f6ef'],
  [/rgba\(\s*13\s*,\s*110\s*,\s*99\s*,/g, 'rgba(4,120,87,'],
  [/rgba\(\s*60\s*,\s*197\s*,\s*173\s*,/g, 'rgba(52,211,153,'],
  // warm beige / brown-grey neutrals → cool white / deep green-black
  [/#fbfaf7/gi, '#f7f9f8'], [/#f3f1ec/gi, '#eef3f1'],
  [/#141413/gi, '#0b1412'], [/#1c1c1a/gi, '#111d1a'], [/#232321/gi, '#172521'],
  // code-block backgrounds (were near-black) → tinted dark green
  [/#1a1a18/gi, '#0f1f1a'], [/#1f1f1d/gi, '#0f1f1a'],
  // warm text and border greys → cool slate greys
  [/#1c1b19/gi, '#0f1a17'], [/#3d3b37/gi, '#334155'], [/#6b6862/gi, '#5f6b76'], [/#4a4843/gi, '#475569'],
  [/#ecebe6/gi, '#e8f0ed'], [/#c9c7c0/gi, '#c3d0cb'], [/#9b9890/gi, '#8fa39b'],
  [/#eeebe5/gi, '#e8eeeb'], [/#e2ded6/gi, '#dbe3df'], [/#cfc9bf/gi, '#c3cec9'],
  [/#262624/gi, '#182722'], [/#2f2f2c/gi, '#1f332c'], [/#45443f/gi, '#2f4a40'], [/#0b1a17/gi, '#022c22'],
  [/#0b5d54/gi, '#065f46'],
  // leftover violet-tinted surfaces (editor, menus, diagram canvas) → green-tinted
  [/#14141c/gi, '#0e1916'], [/#1a1a24/gi, '#13221e'], [/#1f1f2b/gi, '#172521'],
  [/#f7f6fb/gi, '#f4f7f6'], [/#fbfbfd/gi, '#fbfcfc'], [/#f4f4f6/gi, '#eef3f1'],
];
// Amber UI highlights → saffron. Not applied to content (src/posts, src/data) or chart palettes (src/lib),
// where amber is a category or series colour, not a theme colour.
const UI_ONLY_RULES = [[/#f59e0b/gi, '#f97316'], [/#fbbf24/gi, '#fb923c'], [/#d97706/gi, '#ea580c']];
const isContent = (f) => /[\\/]src[\\/](posts|data|lib)[\\/]/.test(f);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (EXT.has(extname(entry.name))) yield full;
  }
}

let filesChanged = 0;
let totalHits = 0;
async function* files() {
  for (const r of ROOTS) {
    if (extname(r)) yield r; else yield* walk(r);
  }
}
for await (const file of files()) {
  const before = await readFile(file, 'utf8');
  let after = before;
  let hits = 0;
  for (const [re, rep] of isContent(file) ? RULES : [...RULES, ...UI_ONLY_RULES]) {
    after = after.replace(re, () => { hits++; return rep; });
  }
  if (hits) {
    filesChanged++;
    totalHits += hits;
    console.log(`${DRY ? '[dry] ' : ''}${relative(process.cwd(), file)}  (${hits})`);
    if (!DRY) await writeFile(file, after, 'utf8');
  }
}
console.log(`\n${DRY ? 'Would change' : 'Changed'} ${filesChanged} file(s), ${totalHits} replacement(s).`);
