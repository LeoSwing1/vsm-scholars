/**
 * Single source of truth for the whole site.
 * Change a value here and every page, tag and schema block follows.
 */
export const SITE = {
  url: 'https://vsmscholars.com',
  name: 'VSM Scholars',
  tagline: 'The Digital School',
  slogan: 'Skills that actually pay',
  description:
    'Practical digital skills training institute in Meerut offering Digital Marketing, Graphic Design and Video Editing courses with live agency projects and placement assistance.',
  locale: 'en_IN',
  lang: 'en-IN',

  // contact
  whatsapp: '918279574755',
  phone: '+918279574755',
  phoneLabel: '+91 82795 74755',
  email: 'info@vsmgrowth.com',

  // address
  street: 'Aakansha Tower, 3rd Floor, Mangal Pandey Nagar',
  city: 'Meerut',
  region: 'Uttar Pradesh',
  regionCode: 'IN-UP',
  postalCode: '250001',
  country: 'IN',
  lat: '28.9845',
  lng: '77.7064',
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' },

  // profiles
  maps: 'https://share.google/tkf08HWF8C15Yf95v',
  instagram: 'https://www.instagram.com/vsmscholars',
  facebook: 'https://www.facebook.com/vsmscholars',
  agency: 'https://vsmgrowth.com',

  // integrations — fill these in and rebuild; empty means the script never loads
  ga4: '',                       // 'G-XXXXXXXXXX'
  metaPixel: '',                 // '1234567890'
  searchConsole: '',             // google-site-verification content
  leadEndpoint: '/api/lead',     // Zoho CRM function (Vercel: api/, Cloudflare: functions/api/)

  // social share image
  ogImage: '/assets/img/og-cover.jpg',
  ogImageAlt: 'VSM Scholars, digital skills institute in Meerut',
};

export const COURSES = [
  { slug: 'digital-marketing', name: 'Digital Marketing' },
  { slug: 'graphic-design', name: 'Graphic Design' },
  { slug: 'video-editing', name: 'Video Editing' },
];

/** The organisation node every page points at with @id. */
export const orgSchema = () => ({
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  '@id': SITE.url + '/#org',
  name: SITE.name,
  alternateName: `${SITE.name} Meerut`,
  slogan: SITE.slogan,
  url: SITE.url + '/',
  description: SITE.description,
  telephone: SITE.phone,
  email: SITE.email,
  logo: {
    '@type': 'ImageObject',
    '@id': SITE.url + '/#logo',
    url: SITE.url + '/assets/img/logo.webp',
    contentUrl: SITE.url + '/assets/img/logo.webp',
    width: 720,
    height: 720,
    caption: SITE.name,
  },
  image: SITE.url + SITE.ogImage,
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Bank transfer',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: SITE.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.lat, longitude: SITE.lng },
  hasMap: SITE.maps,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: SITE.hours.days, opens: SITE.hours.opens, closes: SITE.hours.closes },
  ],
  areaServed: ['Meerut', 'Modipuram', 'Partapur', 'Muzaffarnagar', 'Baghpat', 'Ghaziabad'].map((name) => ({
    '@type': 'City',
    name,
  })),
  knowsAbout: [
    'Digital marketing', 'Search engine optimisation', 'Google Ads', 'Meta Ads',
    'Social media marketing', 'Graphic design', 'Video editing', 'Content creation',
  ],
  sameAs: [SITE.instagram, SITE.facebook, SITE.maps],
  parentOrganization: { '@type': 'Organization', name: 'VSM Marketing', url: SITE.agency },
});

/** The website node. */
export const siteSchema = () => ({
  '@type': 'WebSite',
  '@id': SITE.url + '/#website',
  url: SITE.url + '/',
  name: SITE.name,
  description: SITE.description,
  inLanguage: SITE.lang,
  publisher: { '@id': SITE.url + '/#org' },
});

/** Breadcrumb helper: crumbs([['Courses','/courses/'],['SEO','/seo/']]) */
export const breadcrumb = (path, crumbs) => ({
  '@type': 'BreadcrumbList',
  '@id': SITE.url + path + '#breadcrumb',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' }].concat(
    crumbs.map(([name, href], i) => ({
      '@type': 'ListItem',
      position: i + 2,
      name,
      item: SITE.url + href,
    }))
  ),
});

export { PAGES } from './pages.js';
