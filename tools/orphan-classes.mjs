/* Find classes used in the built pages that no stylesheet defines.
   The 1200px arrow came from exactly this: markup left over from an
   earlier design, whose classes were never carried into ns.css. */
import fs from 'node:fs';
import path from 'node:path';

const css = fs.readdirSync('dist/assets')
  .filter(f => f.endsWith('.css'))
  .map(f => fs.readFileSync(path.join('dist/assets', f), 'utf8')).join('\n');
const defined = new Set();
for (const m of css.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)) defined.add(m[1]);

function walk(d) {
  let out = [];
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) out = out.concat(walk(p));
    else if (f.endsWith('.html')) out.push(p);
  }
  return out;
}

const IGNORE = /^(js|no-js|in|on|done|instant|busy|hidden|active|rev)$/;

// A class can legitimately carry no styling if scripts select on it.
// Collect those so the report shows real orphans rather than JS hooks.
const js = walk('dist').length && fs.readdirSync('dist')
  .filter(f => f.endsWith('.js')).map(f => fs.readFileSync('dist/' + f, 'utf8')).join('\n');
const inlineJs = walk('dist').map(f => {
  const h = fs.readFileSync(f, 'utf8');
  return [...h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
}).join('\n');
const scripts = (js || '') + inlineJs;
const hooks = new Set();
for (const m of scripts.matchAll(/['"`]\.(-?[_a-zA-Z][\w-]*)/g)) hooks.add(m[1]);
for (const m of scripts.matchAll(/classList\.[a-zA-Z]+\(\s*['"`]([\w-]+)/g)) hooks.add(m[1]);
const seen = new Map();                        // class -> Set(pages)
for (const file of walk('dist')) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/class="([^"]+)"/g)) {
    for (const c of m[1].split(/\s+/)) {
      if (!c || IGNORE.test(c) || defined.has(c) || hooks.has(c)) continue;
      if (!seen.has(c)) seen.set(c, new Set());
      seen.get(c).add(file.replace('dist', '').replace('/index.html', '/'));
    }
  }
}
if (!seen.size) { console.log('no orphaned classes: every class in the markup is styled'); process.exit(0); }
const rows = [...seen.entries()].sort((a, b) => b[1].size - a[1].size);
console.log(`${rows.length} classes used in markup but defined in no stylesheet:\n`);
for (const [c, pages] of rows.slice(0, 25)) {
  const list = [...pages];
  console.log(`  .${c.padEnd(18)} ${String(pages.size).padStart(3)} page(s)   ${list.slice(0, 2).join(' ')}${list.length > 2 ? ' …' : ''}`);
}
process.exit(1);
