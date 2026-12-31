/**
 * The notice board.
 *
 * EDIT THIS FILE to post a notice — nothing else needs changing. The board
 * sorts by `date` (newest first), shows undated notices after dated ones, and
 * pins anything marked `pin: true` to the top regardless of date.
 *
 * Fields:
 *   tag   — short label on the chip: 'Admissions', 'Batch', 'Holiday', 'Result'
 *   title — one line, the thing itself
 *   body  — optional, one or two sentences
 *   date  — optional 'YYYY-MM-DD'. Leave it off for a standing notice.
 *   href  — optional link; the whole notice becomes clickable
 *   pin   — optional, keeps it at the top
 *
 * The seed notices below are standing facts already stated elsewhere on the
 * site, so the board is never empty. They carry no dates on purpose: a date
 * that nobody updates is worse than no date, because a stale one tells every
 * visitor the board is abandoned.
 */
export const NOTICES = [
  {
    tag: 'Admissions',
    title: 'Admissions are open for the 1 Year Advanced Diploma',
    body: 'Digital Marketing, Graphic Design and Video Editing in one programme — 24 marketing modules across four phases, taught on live client accounts.',
    href: '/1-year-advanced-diploma/',
    pin: true,
  },
  {
    tag: 'Demo class',
    title: 'Free demo class runs every week',
    body: 'Sit in on a real session before you decide anything. No fee, no commitment.',
    href: '/free-demo-class/',
  },
  {
    tag: 'Batches',
    title: 'Morning and evening batches, Monday to Saturday',
    body: 'Timings are set so students travelling in from outside Meerut city can make a round trip the same day.',
  },
  {
    tag: 'Campuses',
    title: 'Two campuses — Meerut and Noida',
    body: 'Both run the same curriculum, the same live client accounts and the same trainers’ standard.',
    href: '/contact/',
  },
];
