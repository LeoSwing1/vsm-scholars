/**
 * Pre-publish audit of dist/.
 *   npm run build && npm run verify
 * Fails (exit 1) on anything that would hurt the site in search or in a browser.
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PAGES } from '../src/config/site.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const problems = [];
const notes = [];
const bad = (w, m) => problems.push(`${w.padEnd(42)} ${m}`);
const warn = (w, m) => notes.push(`${w.padEnd(42)} ${m}`);
const grab = (re, s) => (s.match(re) || [])[1];
const unescape = (t = '') =>
  t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
   .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&rsquo;/g, '\u2019');

if (!existsSync(DIST)) {
  console.error('dist/ not found — run `npm run build` first.');
  process.exit(1);
}

const routes = Object.keys(PAGES);
console.log('Site :', SITE.url);
console.log('Dist :', DIST, '\n');
console.log(['ROUTE'.padEnd(42), 'TITLE', 'DESC', 'CANON', 'OG', 'LD', 'H1'].join(' '));
console.log('-'.repeat(86));

const walk = (dir) =>
  readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

for (const route of [...routes, '/404.html']) {
  const is404 = route === '/404.html';
  const file = is404 ? join(DIST, '404.html') : join(DIST, route.replace(/^\//, ''), 'index.html');
  if (!existsSync(file)) {
    bad(route, 'page missing from dist');
    continue;
  }
  const s = readFileSync(file, 'utf8');
  const title = grab(/<title>(.*?)<\/title>/s, s) || '';
  const desc = grab(/<meta name="description" content="(.*?)">/s, s) || '';
  const canon = grab(/<link rel="canonical" href="(.*?)">/, s);
  const og = (s.match(/<meta property="og:/g) || []).length;
  const tw = (s.match(/<meta name="twitter:/g) || []).length;
  const lds = [...s.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map((m) => m[1]);
  const h1 = (s.match(/<h1[ >]/g) || []).length;

  const types = [];
  for (const block of lds) {
    let data;
    try {
      data = JSON.parse(block);
    } catch (e) {
      bad(route, 'JSON-LD does not parse: ' + e.message);
      continue;
    }
    for (const node of data['@graph'] ?? [data]) {
      types.push(...(Array.isArray(node['@type']) ? node['@type'] : [node['@type']]));
    }
  }

  if (!title) bad(route, 'no <title>');
  else if (title.length > 65) warn(route, `title is ${title.length} chars, Google truncates past ~60`);
  if (!desc) bad(route, 'no meta description');
  else if (desc.length < 50 || desc.length > 170) warn(route, `description is ${desc.length} chars`);

  if (is404) {
    if (canon) bad(route, '404 must not carry a canonical');
    if (!/noindex/.test(grab(/<meta name="robots" content="(.*?)">/, s) || '')) bad(route, '404 is not noindex');
  } else {
    const want = SITE.url + route;
    if (canon !== want) bad(route, `canonical is ${canon}, expected ${want}`);
    if (!s.includes('hreflang="en-IN"')) bad(route, 'missing hreflang en-IN');
    if (!s.includes('hreflang="x-default"')) bad(route, 'missing hreflang x-default');
    if (!/name="robots" content="index/.test(s)) bad(route, 'robots meta is not index,follow');
    if (!types.includes('WebPage')) bad(route, 'no WebPage node in JSON-LD');
    if (route !== '/' && !types.includes('BreadcrumbList')) warn(route, 'no BreadcrumbList');
    if (PAGES[route].title !== unescape(title)) warn(route, 'title differs from src/config/pages.js');
  }
  if (og < 10) bad(route, `only ${og} og: tags`);
  if (tw < 4) bad(route, `only ${tw} twitter: tags`);
  if (!types.includes('EducationalOrganization')) bad(route, 'site-wide Organization JSON-LD missing');
  if (h1 !== 1) bad(route, `${h1} <h1> tags, expected exactly 1`);

  console.log(
    [route.padEnd(42), String(title.length).padEnd(5), String(desc.length).padEnd(4),
     (canon || is404 ? 'ok   ' : '--   '), String(og).padEnd(2), String(lds.length).padEnd(2), h1].join(' ')
  );
}

// sitemap + robots
const smIndex = join(DIST, 'sitemap-index.xml');
if (!existsSync(smIndex)) bad('sitemap-index.xml', 'missing');
const sm0 = join(DIST, 'sitemap.xml');
if (!existsSync(sm0)) bad('sitemap.xml', 'missing');
else {
  const locs = [...readFileSync(sm0, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  for (const r of routes) if (!locs.includes(SITE.url + r)) bad('sitemap.xml', `does not list ${r}`);
  for (const u of locs) if (!routes.includes(u.replace(SITE.url, ''))) bad('sitemap.xml', `unknown url ${u}`);
  console.log(`\nsitemap.xml: ${locs.length} urls`);
}
const robots = join(DIST, 'robots.txt');
if (!existsSync(robots)) bad('robots.txt', 'missing');
else {
  const t = readFileSync(robots, 'utf8');
  if (!t.includes(SITE.url + '/sitemap.xml')) bad('robots.txt', 'no Sitemap: line for this domain');
  if (/^Disallow: \/$/m.test(t)) bad('robots.txt', 'blocks the whole site');
}

// links and assets
for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
  const rel = relative(DIST, file);
  const s = readFileSync(file, 'utf8');
  for (const m of new Set([...s.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]))) {
    const target = m.endsWith('/') ? join(DIST, m, 'index.html') : join(DIST, m);
    if (!existsSync(target)) bad(rel, `broken link ${m}`);
  }
  for (const m of new Set([...s.matchAll(/src="(\/[^"?]*)"/g)].map((m) => m[1]))) {
    if (!existsSync(join(DIST, m))) bad(rel, `missing asset ${m}`);
  }
}

// integrations that are still switched off
const idsRaw = existsSync(join(DIST, 'ids.js')) ? readFileSync(join(DIST, 'ids.js'), 'utf8') : '';
// read only the assignment, never the worked example inside the comment block
const idsFile = idsRaw.slice(Math.max(0, idsRaw.lastIndexOf('window.VSM_IDS')));
const idGa = /ga4:\s*"([^"]+)"/.exec(idsFile)?.[1] || '';
const idPx = /pixel:\s*"([^"]+)"/.exec(idsFile)?.[1] || '';
if (!SITE.ga4 && !idGa) warn('integrations', 'GA4 id not set — paste it into /ids.js on the server, no rebuild needed');
if (!SITE.metaPixel && !idPx) warn('integrations', 'Meta pixel not set — paste it into /ids.js on the server, no rebuild needed');
const gscFile = readdirSync(DIST).some((f) => /^google[0-9a-f]+\.html$/.test(f));
if (!SITE.searchConsole && !gscFile) warn('integrations', 'Search Console not verified — no meta tag and no google…html file');

if (notes.length) {
  console.log(`\nWARNINGS (${notes.length})`);
  notes.forEach((n) => console.log('  ' + n));
}
if (problems.length) {
  console.log(`\nPROBLEMS (${problems.length})`);
  problems.forEach((p) => console.log('  ' + p));
  console.log('\nFAILED');
  process.exit(1);
}
console.log(`\nAll checks passed: ${routes.length} routes + 404, sitemap, robots, JSON-LD, links and assets.`);
