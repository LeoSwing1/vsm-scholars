/* Placement partners, transcribed from VSM Scholars' own "Our Placement
   Partners" banner (supplied as approved material, Dec 2026).

   Framing matters: the banner claims these as placement partners, which is
   a tie-up for hiring. That is NOT the same claim as "our alumni work at
   these companies", which would need per-student records and consent. The
   section below uses the institute's own wording and claims nothing beyond
   it. Names only, no logos -- a partner's mark needs their sign-off. */
export const PARTNERS = [
  'Techcentrica', 'Garage Media', 'Omegaprogrammer', 'Curix Infotech',
  'DigiSharks', 'AdsDad Digital', 'FPV', 'Digics', 'Merkle', 'Cordex',
  'DMCS India', 'Six Soft Media', 'Mittal Solutions', 'HiaDigi', 'Ogilvy',
  'Sun Social', 'K-JAK Media', 'Niswey', 'JustSearchMe', 'Social Panga',
  'Maitreya', 'Nine O\u2019clock Media', 'Wisitech', 'Astroindusoot',
  'unbundl', 'Bizovate', 'Mind Mingles', 'DigiDir',
].map(name => ({ name, slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') }));
