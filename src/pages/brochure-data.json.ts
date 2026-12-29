import type { APIRoute } from 'astro';
import { COURSES } from '../data/courses.js';
import { MODULE_NOTES } from '../data/module-notes.js';
import { PROOF, LOCATIONS } from '../config/proof.js';
import { SITE } from '../config/site.js';
import { courseColor } from '../config/course-colors.js';

export const GET: APIRoute = () => {
  const data = {
    rating: PROOF.googleRating,
    phone: SITE.phoneLabel,
    tel: SITE.phone,
    site: 'vsmscholars.com',
    locations: LOCATIONS.map((l: any) => ({ city: l.city, line: l.line, hours: l.hours })),
    courses: COURSES.map((c: any) => ({
      slug: c.slug,
      name: c.name,
      color: courseColor(c.slug),
      short: c.short,
      blurb: c.blurb,
      modules: c.modules.map((m: any) => ({
        name: m.name,
        lead: m.lead,
        learn: m.learn.slice(0, 3),
        checkpoint: (MODULE_NOTES as any)[`${c.slug}/${m.slug}`]?.checkpoint || '',
      })),
    })),
  };
  return new Response(JSON.stringify(data), {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public,max-age=3600' },
  });
};
