/* Guard against reusing a class name that already means something else.
   Three collisions in one build cycle (.rv/.rvl, .chk, .band) each shipped
   a visible bug, so the check is cheap insurance. */
import fs from 'node:fs';
const css = fs.readFileSync('src/styles/ns.css', 'utf8');
const defined = new Map();                    // class -> how many rules define it
for (const m of css.matchAll(/(^|[\s,>+~{}])\.([a-zA-Z][\w-]*)/g)) {
  const c = m[2];
  defined.set(c, (defined.get(c) || 0) + 1);
}
// a class is "compound-only" if it never appears as a lone selector
const lone = new Set();
for (const m of css.matchAll(/(?:^|\})\s*([^{}]+)\{/g)) {
  for (const sel of m[1].split(',')) {
    const s = sel.trim();
    if (/^\.[a-zA-Z][\w-]*$/.test(s)) lone.add(s.slice(1));
  }
}
const args = process.argv.slice(2);
if (!args.length) {
  console.log(`${defined.size} classes defined, ${lone.size} usable as a bare selector`);
  process.exit(0);
}
let bad = 0;
for (const c of args) {
  if (lone.has(c)) { console.error(`  COLLISION: .${c} is already a standalone rule in ns.css`); bad++; }
  else if (defined.has(c)) console.log(`  .${c} appears in ${defined.get(c)} compound selector(s) — check it is yours`);
  else console.log(`  .${c} is free`);
}
process.exit(bad ? 1 : 0);
