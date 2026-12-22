import type { APIRoute } from 'astro';
import { SITE } from '../config/site.js';

/** Index file, for Search Console. Points at the single sitemap. */
export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString();
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      `  <sitemap>\n    <loc>${SITE.url}/sitemap.xml</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>\n` +
      `</sitemapindex>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
