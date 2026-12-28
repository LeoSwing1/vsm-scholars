// Regenerates every /public/og/*.jpg from the live page metadata.
// Run after changing titles or descriptions:  node tools/make-og.mjs
import { execFileSync } from 'node:child_process';
import { PAGES } from '../src/config/site.js';
import { writeFileSync } from 'node:fs';
const rows = Object.entries(PAGES).map(([path, m]) => ({
  slug: path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '-'),
  title: m.title, description: m.description,
}));
writeFileSync('/tmp/og-rows.json', JSON.stringify(rows));
execFileSync('python3', ['-I', 'tools/make-og.py'], { stdio: 'inherit' });
