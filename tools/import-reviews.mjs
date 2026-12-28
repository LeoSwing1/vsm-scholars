#!/usr/bin/env node
// Turns a pasted export of real Google reviews into src/data/reviews.json
//
//   node tools/import-reviews.mjs reviews.csv
//   node tools/import-reviews.mjs reviews.txt
//
// CSV/TSV: a header row naming the columns, in any order.
//   name, text (or review/comment), stars (or rating), course, date
// Plain text: one review per block, blocks separated by a blank line, with
//   the first line as "Name — 5" or just "Name", and the rest as the review.
import { readFileSync, writeFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) { console.error('usage: node tools/import-reviews.mjs <file.csv|file.txt>'); process.exit(1); }
const raw = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').trim();

function splitRow(line, d) {
  const out = []; let cur = '', q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q; }
    else if (ch === d && !q) { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur); return out.map(s => s.trim());
}

let rows = [];
const firstLine = raw.split('\n')[0];
const delim = firstLine.includes('\t') ? '\t' : (firstLine.includes(',') ? ',' : null);

if (delim && /name/i.test(firstLine)) {
  const lines = raw.split('\n');
  const head = splitRow(lines[0], delim).map(h => h.toLowerCase());
  const col = (...names) => head.findIndex(h => names.some(n => h.includes(n)));
  const iName = col('name', 'author'), iText = col('text', 'review', 'comment', 'body'),
        iStar = col('star', 'rating', 'score'), iCourse = col('course', 'program'), iDate = col('date', 'time');
  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    const c = splitRow(line, delim);
    const text = (c[iText] || '').trim();
    if (!text) continue;
    rows.push({
      name: (c[iName] || 'Student').trim(),
      text,
      stars: Math.max(1, Math.min(5, parseInt(c[iStar], 10) || 5)),
      ...(iCourse > -1 && c[iCourse] ? { course: c[iCourse].trim() } : {}),
      ...(iDate > -1 && c[iDate] ? { date: c[iDate].trim() } : {}),
    });
  }
} else {
  for (const block of raw.split(/\n\s*\n/)) {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length < 2) continue;
    const m = lines[0].match(/^(.+?)\s*[—\-–|]\s*([1-5])\s*$/);
    rows.push({
      name: (m ? m[1] : lines[0]).trim(),
      stars: m ? +m[2] : 5,
      text: lines.slice(1).join(' ').trim(),
    });
  }
}

const seen = new Set();
rows = rows.filter(r => { const k = r.name + '|' + r.text.slice(0, 40); if (seen.has(k)) return false; seen.add(k); return true; });

writeFileSync('src/data/reviews.json', JSON.stringify({
  _readme: ['Real Google reviews for VSM Scholars. Nothing here is written by us.',
            'Regenerate with: node tools/import-reviews.mjs <file>'],
  reviews: rows,
}, null, 2) + '\n');

const stars = rows.reduce((a, r) => a + r.stars, 0) / (rows.length || 1);
console.log(`imported ${rows.length} reviews · average ${stars.toFixed(2)}★`);
if (rows.length && !rows.some(r => r.stars < 5))
  console.log('note: every review is 5★. A wall of only 5★ reads as fake — include the 4★ ones too.');
