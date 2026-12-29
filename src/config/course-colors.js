/* One colour per course. --c is the accent, --cd a darker tone that stays
   readable as text on white, --cf the text colour that sits on the accent. */
/* c  — the bright fill, and the colour used as text on dark
   cd — darkened tone, readable as text on white (>=4.5:1)
   cf — text that sits on the fill; ink everywhere, which clears 4.5:1
        on all five and keeps the fills bright instead of muddied   */
export const COURSE_COLORS = {
  'digital-marketing': { c: '#12C062', cd: '#0A7B3F', cf: '#0A0F0C' },
  'graphic-design':    { c: '#A78BFA', cd: '#6D28D9', cf: '#0A0F0C' },
  'video-editing':     { c: '#F59E0B', cd: '#A16807', cf: '#0A0F0C' },
  'web-development':   { c: '#5B9BFF', cd: '#1D4ED8', cf: '#0A0F0C' },
  'app-development':   { c: '#22C9E5', cd: '#0E7490', cf: '#0A0F0C' },
};
export const FALLBACK = { c: '#12C062', cd: '#0A7B3F', cf: '#0A0F0C' };
export const courseColor = (slug) => COURSE_COLORS[slug] || FALLBACK;
export const courseVars = (slug) => {
  const k = courseColor(slug);
  return `--c:${k.c};--cd:${k.cd};--cf:${k.cf}`;
};
