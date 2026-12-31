/* Full-site audit. Crawls every built route in a real browser and checks the
   things a build step cannot see: runtime errors, rendered layout, link
   targets that resolve, and the accessibility basics. */
import pw from '/opt/npm-tools/node_modules/playwright/index.js';
const { chromium } = pw;
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PORT = 6301, ROOT = 'dist';
const walk = (d, b = '') => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })
  .flatMap(e => e.isDirectory() ? walk(path.join(d, e.name), b)
    : e.name === 'index.html' ? [('/' + d + '/').replace(/^\.\//, '/').replace(/\/+/g, '/')] : []);
const routes = [...new Set(walk('.'))].sort();

const srv = spawn('npx', ['http-server', ROOT, '-p', String(PORT), '-s', '--silent'], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 2200));
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

const issues = [];
const add = (route, kind, detail) => issues.push({ route, kind, detail });
const seenHref = new Map();

for (const w of [1440, 390]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500 });
  for (const route of routes) {
    const p = await ctx.newPage();
    const errs = [], bad404 = [];
    p.on('pageerror', e => errs.push(String(e).slice(0, 160)));
    p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 140)); });
    p.on('response', r => { if (r.status() >= 400) bad404.push(r.status() + ' ' + r.url().replace(`http://127.0.0.1:${PORT}`, '')); });
    try {
      await p.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: 'load', timeout: 25000 });
      await p.waitForFunction(() => !document.getElementById('sp'), { timeout: 12000 }).catch(() => {});
      const hh = await p.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < hh; y += 900) { await p.evaluate(v => scrollTo(0, v), y); await p.waitForTimeout(12); }
      await p.evaluate(() => document.querySelectorAll('img').forEach(i => i.loading = 'eager'));
      await p.waitForTimeout(450);

      const d = await p.evaluate(() => {
        const vis = [...document.querySelectorAll('img')].filter(i => !i.closest('[hidden]'));
        const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
        const dupIds = ids.filter((x, i) => ids.indexOf(x) !== i);
        const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => +h.tagName[1]);
        let jump = null;
        for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) { jump = `h${hs[i-1]} -> h${hs[i]}`; break; }
        const links = [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'));
        const emptyA = [...document.querySelectorAll('a')].filter(a => !a.textContent.trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]:not([alt=""])')).length;
        const btnNoName = [...document.querySelectorAll('button')].filter(x => !x.textContent.trim() && !x.getAttribute('aria-label')).length;
        return {
          ov: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          broken: vis.filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src')),
          noAlt: vis.filter(i => i.getAttribute('alt') === null).length,
          noDim: vis.filter(i => !i.getAttribute('width') || !i.getAttribute('height')).length,
          h1: document.querySelectorAll('h1').length,
          title: (document.title || '').length,
          desc: (document.querySelector('meta[name=description]')?.content || '').length,
          canon: document.querySelector('link[rel=canonical]')?.getAttribute('href') || null,
          dupIds: [...new Set(dupIds)], jump, links, emptyA, btnNoName,
          jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent),
          lang: document.documentElement.lang || null,
        };
      });

      if (w === 1440) {
        d.links.forEach(h => { if (h) seenHref.set(h, (seenHref.get(h) || new Set()).add(route)); });
        if (d.h1 !== 1) add(route, 'h1', `${d.h1} h1 elements`);
        if (d.title > 60 || d.title < 15) add(route, 'title', `${d.title} chars`);
        if (d.desc > 165 || d.desc < 50) add(route, 'description', `${d.desc} chars`);
        if (!d.canon) add(route, 'canonical', 'missing');
        if (!d.lang) add(route, 'lang', 'missing on <html>');
        if (d.dupIds.length) add(route, 'duplicate-id', d.dupIds.join(', '));
        if (d.jump) add(route, 'heading-order', d.jump);
        if (d.noAlt) add(route, 'img-alt', `${d.noAlt} image(s) with no alt attribute`);
        if (d.noDim) add(route, 'img-dimensions', `${d.noDim} image(s) without width/height`);
        if (d.emptyA) add(route, 'link-name', `${d.emptyA} link(s) with no accessible name`);
        if (d.btnNoName) add(route, 'button-name', `${d.btnNoName} button(s) with no accessible name`);
        d.jsonld.forEach((t, i) => { try { JSON.parse(t); } catch { add(route, 'json-ld', `block ${i} does not parse`); } });
      }
      if (d.ov) add(route, 'overflow', `${d.ov}px at ${w}px`);
      d.broken.forEach(s => add(route, 'broken-image', `${s} at ${w}px`));
      errs.forEach(e => add(route, 'js-error', e));
      [...new Set(bad404)].forEach(u => add(route, 'http-error', u));
    } catch (e) {
      add(route, 'load-failed', String(e).slice(0, 120));
    }
    await p.close();
  }
  await ctx.close();
}

// every internal href must resolve to a built file or an in-page anchor
const have = new Set(routes);
for (const [href, pages] of seenHref) {
  if (/^(https?:|mailto:|tel:|#|javascript:)/.test(href)) continue;
  const clean = href.split('#')[0].split('?')[0];
  if (!clean) continue;
  const asRoute = clean.endsWith('/') ? clean : clean + '/';
  const asFile = path.join(ROOT, clean);
  if (!have.has(asRoute) && !fs.existsSync(asFile)) {
    add([...pages][0] + (pages.size > 1 ? ` (+${pages.size - 1} more)` : ''), 'dead-link', href);
  }
}

await b.close(); srv.kill();

console.log(`audited ${routes.length} routes at 1440 and 390\n`);
if (!issues.length) { console.log('no issues found'); process.exit(0); }
const byKind = {};
issues.forEach(i => (byKind[i.kind] = byKind[i.kind] || []).push(i));
for (const k of Object.keys(byKind).sort((a, b) => byKind[b].length - byKind[a].length)) {
  console.log(`${k.toUpperCase()}  (${byKind[k].length})`);
  const seen = new Set();
  byKind[k].slice(0, 12).forEach(i => {
    const line = `  ${i.route}  ${i.detail}`;
    if (!seen.has(line)) { seen.add(line); console.log(line); }
  });
  if (byKind[k].length > 12) console.log(`  ... ${byKind[k].length - 12} more`);
  console.log('');
}
