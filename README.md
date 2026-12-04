# VSM Scholars — vsmscholars.com

Astro 7 + Vite. Static output: every route builds to a real HTML file, so search engines get the
page without running any JavaScript, and the browser gets view transitions, prefetching and the
original animations on top.

```
npm install
npm run dev        # http://localhost:4321
npm run build      # type-checks, then builds to dist/
npm run verify     # audits dist/ before you publish
npm run preview    # serves dist/ exactly as a host would
```

---

## Configure once, applies everywhere

`src/config/site.js` is the only file you edit for day-to-day settings:

| Field | What it drives |
|---|---|
| `url` | canonicals, hreflang, Open Graph, sitemap, every schema `@id` |
| `whatsapp`, `phone`, `phoneLabel`, `email` | every contact link and the lead message |
| `street`, `city`, `postalCode`, `lat`, `lng`, `hours` | footer, geo meta, LocalBusiness schema |
| `ga4` | Google Analytics 4. Empty = the script never loads |
| `metaPixel` | Meta pixel. Empty = never loads |
| `searchConsole` | the `google-site-verification` meta tag |
| `leadEndpoint` | where the demo form POSTs the lead |
| `instagram`, `facebook`, `maps`, `agency` | footer links and `sameAs` in schema |

Change a value, run `npm run build`, done. Nothing is hard-coded in a page.

---

## How a page is put together

```
src/pages/seo-course-in-meerut.astro     content + title + description + schema
  └─ src/layouts/Base.astro              html shell, ClientRouter, global.css, app.js
       ├─ src/components/Head.astro       every meta tag + the JSON-LD graph
       ├─ src/components/Header.astro     nav, active state rendered on the server
       └─ src/components/Footer.astro     contact, map facade, WhatsApp button
```

To add a page: copy an existing one in `src/pages/`, change the title, description, schema and
content, then add its route to `src/config/pages.js` so the sitemap gets the right priority.
The file name is the URL — `seo-course-in-meerut.astro` → `/seo-course-in-meerut/`.

---

## What's wired

**SEO** — unique title and description per page, canonical, hreflang `en-IN` + `x-default`, robots
with `max-image-preview:large`, geo meta, Open Graph and Twitter cards with a 1200×630 image,
`sitemap-index.xml` + `sitemap-0.xml` generated at build with per-route priority and changefreq,
robots.txt that also welcomes the AI answer engines, PWA manifest and the full icon set.
Schema: `EducationalOrganization` + `LocalBusiness` and `WebSite` site-wide, then `WebPage`,
`BreadcrumbList` and `Course` / `FAQPage` / `BlogPosting` per page — every `@id` resolves.

**Lead capture** — the demo form validates, blocks bots with a honeypot and a minimum fill time,
captures UTM / gclid / fbclid, POSTs the lead to `/api/lead`, and opens WhatsApp inside the same
click so nothing is lost if the CRM is down. `api/lead.js` (Vercel) and `functions/api/lead.js`
(Cloudflare Pages) push it into Zoho CRM when these secrets exist:
`ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN`, and optionally `LEAD_WEBHOOK`.

**Analytics** — GA4 and the Meta pixel load after the first interaction, never before. Events:
`page_view` on every view transition, `form_start`, `generate_lead`, `call`, `whatsapp`, `email`,
`directions`, `map_load`, `outbound_click`, `exception`.

**Performance** — fonts preloaded with `font-display: swap`, WebP with width and height, the Google
Maps embed behind a click-to-load facade, hashed immutable assets, links prefetched on hover, and
the hero's WebGL ring falling back to a still image on software renderers.

**Resilience** — if `app.js` never loads, a CSS animation clears the loader at 3.4s, the page
reveals itself and every link still works. The site is readable with JavaScript switched off.

---

## Deploy

**Vercel** — import the repo. `vercel.json` sets the framework, build command, output directory,
trailing slashes, caching, security headers and the legacy redirects. Add the Zoho variables under
Settings → Environment Variables if you want CRM leads.

**Cloudflare Pages** — build command `npm run build:fast`, output directory `dist`. `_headers`,
`_redirects` and `functions/api/lead.js` are picked up automatically.

**Netlify** — same build command and publish directory; `_headers` and `_redirects` apply.

**cPanel / Hostinger** — run `npm run build` locally and upload everything inside `dist/` to
`public_html` (including the hidden `.htaccess`, which handles HTTPS, www → apex, trailing slashes,
compression and caching). No Node needed on the server.

After the first deploy: Search Console → add the domain property → submit `sitemap-index.xml` →
request indexing for `/`, `/courses/`, `/admissions/` and the five `…-in-meerut/` pages.

---

## Numbers

| | Old single file | This build |
|---|---|---|
| Home, first visit | 620 KB in one blocking file | 336 KB across 13 cached requests |
| Second page | the whole file again | ~18 KB |
| First contentful paint (local) | 204 ms | 116 ms |
| Routes a crawler can read | 1 | 15 + 404 |

`dist/` is 1.1 MB in total: 16 HTML files averaging 23 KB, 35 KB of JavaScript, 38 KB of CSS, and
the fonts and photos.
