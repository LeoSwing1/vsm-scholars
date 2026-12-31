/* Two logo files with identical bytes are emitted as ONE asset by Vite, so a
   duplicated mark shows the same picture under two different tool names --
   which is exactly what happened when Meta Ads and Meta Business Suite were
   both generated from simple-icons' Meta glyph in the same colour. Comparing
   filenames does not catch it; only comparing contents does. */
import fs from 'node:fs';
import crypto from 'node:crypto';
const dir = 'src/assets/logos';
const byHash = {};
for (const f of fs.readdirSync(dir)) {
  const h = crypto.createHash('md5').update(fs.readFileSync(`${dir}/${f}`)).digest('hex');
  (byHash[h] = byHash[h] || []).push(f);
}
const dups = Object.values(byHash).filter(v => v.length > 1);
if (!dups.length) { console.log(`no duplicate logo files: ${fs.readdirSync(dir).length} distinct marks`); process.exit(0); }
dups.forEach(v => console.log('IDENTICAL:', v.join(' == ')));
process.exit(1);
