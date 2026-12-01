// scripts/retheme.mjs
// One-time sweep: swaps the old purple palette and the Syne / Space Mono / DM Sans fonts
// for the new teal palette and IBM Plex in every file under src/.
// Only exact colour/font strings are replaced, so logic is never touched.
//
//   node scripts/retheme.mjs --dry   → list what would change, write nothing
//   node scripts/retheme.mjs         → apply
//
// Safe to run more than once. Review with `git diff` before committing.

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname, relative } from 'node:path';

const ROOT = join(process.cwd(), 'src');
const DRY = process.argv.includes('--dry');
const EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.css', '.mjs']);

// [pattern, replacement]
const RULES = [
  // light-theme accents  → #0d6e63
  [/#7c3aed/gi, '#0d6e63'], [/#4f46e5/gi, '#0d6e63'], [/#6366f1/gi, '#0d6e63'], [/#6d28d9/gi, '#0d6e63'],
  // dark-theme accents   → #3cc5ad
  [/#a78bfa/gi, '#3cc5ad'], [/#818cf8/gi, '#3cc5ad'], [/#c084fc/gi, '#3cc5ad'], [/#8b5cf6/gi, '#3cc5ad'],
  // purple-tinted neutrals → warm neutrals
  [/#1e1b4b/gi, '#1c1b19'], [/#4b4580/gi, '#4a4843'], [/#6d6a8a/gi, '#6b6862'], [/#3730a3/gi, '#3d3b37'],
  [/#faf8ff/gi, '#fbfaf7'], [/#f3f0ff/gi, '#f3f1ec'], [/#ede9fe/gi, '#e3f1ee'],
  [/#08070f/gi, '#141413'], [/#0d0b1a/gi, '#1a1a18'], [/#1e1b2e/gi, '#1f1f1d'], [/#e2e0ff/gi, '#ecebe6'],
  // rgba() versions of the accents
  [/rgba\(\s*167\s*,\s*139\s*,\s*250\s*,/g, 'rgba(60,197,173,'],
  [/rgba\(\s*124\s*,\s*58\s*,\s*237\s*,/g, 'rgba(13,110,99,'],
  [/rgba\(\s*139\s*,\s*92\s*,\s*246\s*,/g, 'rgba(13,110,99,'],
  [/rgba\(\s*129\s*,\s*140\s*,\s*248\s*,/g, 'rgba(60,197,173,'],
  // fonts
  [/'Syne'/g, "'IBM Plex Sans'"], [/"Syne"/g, '"IBM Plex Sans"'],
  [/'Space Mono'/g, "'IBM Plex Mono'"], [/"Space Mono"/g, '"IBM Plex Mono"'],
  [/'DM Sans'/g, "'IBM Plex Sans'"], [/"DM Sans"/g, '"IBM Plex Sans"'],
  // decorative section markers
  [/◆ /g, ''],
];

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
for await (const file of walk(ROOT)) {
  const before = await readFile(file, 'utf8');
  let after = before;
  let hits = 0;
  for (const [re, rep] of RULES) {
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
