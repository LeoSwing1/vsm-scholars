import type { APIRoute } from 'astro';
import { SITE, PAGES } from '../config/site.js';

/** The full sitemap, at the path everyone expects: /sitemap.xml */
export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = Object.entries(PAGES as Record<string, { priority: number; changefreq: string }>)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([path, meta]) =>
        `  <url>\n` +
        `    <loc>${SITE.url}${path}</loc>\n` +
        `    <lastmod>${lastmod}</lastmod>\n` +
        `    <changefreq>${meta.changefreq}</changefreq>\n` +
        `    <priority>${meta.priority.toFixed(1)}</priority>\n` +
        `  </url>`
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
