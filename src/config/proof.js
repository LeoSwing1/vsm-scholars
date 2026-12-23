/* ============================================================
   REAL, CHECKABLE PROOF — the only place these live.
   Every figure here must be verifiable by a stranger.
   Leave a field empty and it is simply not shown.
   ============================================================ */
export const PROOF = {
  /* Google Business Profile — a stranger can click and verify this. */
  googleRating: '4.9',
  googleReviews: '369',
  googleUrl: 'https://share.google/tkf08HWF8C15Yf95v',

  /* Instagram — public follower count. */
  instagramFollowers: '5,277',
  instagramUrl: 'https://www.instagram.com/vsmscholars',

  /* Still needed from VSM — nothing goes in until it is real. */
  studentsTrained: '',        // total since 2021
  placed: '',                 // students in paid roles
  internsAtVSM: '',           // in-house interns at VSM Marketing
  companies: [],              // where students went, by name
  reportUrl: '',              // a published placement report
};

export const LOCATIONS = [
  { city: 'Meerut', line: 'Aakansha Tower, 3rd Floor, Mangal Pandey Nagar', hours: 'Mon–Sat, 10am–6:30pm' },
  { city: 'Noida',  line: 'Office 102, First Floor, H-207, Sector 63',      hours: 'Mon–Sat, 10am–7pm' },
];

/** Four headline stats: the verifiable ones first, facts to fill the rest. */
export function proofStats() {
  const out = [];
  if (PROOF.googleRating && PROOF.googleReviews)
    out.push({ b: PROOF.googleRating + '★', s: `From ${PROOF.googleReviews} Google reviews`, href: PROOF.googleUrl });
  if (PROOF.studentsTrained) out.push({ b: PROOF.studentsTrained, s: 'Students trained since 2021' });
  if (PROOF.placed) out.push({ b: PROOF.placed, s: 'Placed in paid roles' });
  if (PROOF.internsAtVSM) out.push({ b: PROOF.internsAtVSM, s: 'Interned in-house at VSM Marketing' });
  if (PROOF.instagramFollowers)
    out.push({ b: PROOF.instagramFollowers, s: 'Following on Instagram', href: PROOF.instagramUrl });
  const FACTS = [
    { b: '2021', s: 'Running since' },
    { b: '02',   s: 'Campuses — Meerut and Noida' },
    { b: '21',   s: 'Modules across 3 programs' },
    { b: 'Live', s: 'Client work, not practice files' },
  ];
  for (const f of FACTS) { if (out.length >= 4) break; out.push(f); }
  return out.slice(0, 4);
}

/**
 * Real Google reviews, pasted from the VSM Scholars listing.
 * Nothing here is written by us — each entry must be a real review.
 * Shape:  { name: 'Student name', course: 'Digital Marketing', stars: 5, text: 'what they wrote' }
 * Leave the array empty and the section falls back to the rating and the
 * link to Google, rather than showing invented quotes.
 */
export const REVIEWS = [];
