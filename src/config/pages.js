/**
 * Route metadata: title, description and sitemap weight for every page.
 *
 * Hand-written pages are listed below. Module pages and local pages are derived
 * from the data that generates them, so a new entry in src/data/ shows up in the
 * sitemap and the verifier without being registered twice.
 */
import { COURSES } from '../data/courses.js';
import { LOCALS } from '../data/locations.js';

const STATIC = {
  "/": {
    "title": "VSM Scholars | Digital Marketing Institute in Meerut",
    "description": "VSM Scholars, Meerut: Digital Marketing, Graphic Design and Video Editing courses on live agency projects. Certificate, placement help, free demo.",
    "priority": 1.0,
    "changefreq": "weekly"
  },
  "/about/": {
    "title": "About VSM Scholars | Digital Skills Institute in Meerut",
    "description": "VSM Scholars is a practical digital skills institute in Meerut, run inside VSM Marketing, a working digital agency. Learn from practitioners on live projects.",
    "priority": 0.7,
    "changefreq": "monthly"
  },
  "/admissions/": {
    "title": "Admissions Open | Batches & Fees | VSM Scholars Meerut",
    "description": "Admissions open at VSM Scholars, Meerut. Weekday and weekend batches for Digital Marketing, Graphic Design and Video Editing. Start with a free demo class.",
    "priority": 0.8,
    "changefreq": "weekly"
  },
  "/blog/": {
    "title": "Blog: Digital Marketing Careers in Meerut | VSM Scholars",
    "description": "Guides on digital marketing, SEO, Google Ads and video editing courses in Meerut, and how to choose the right institute. By VSM Scholars.",
    "priority": 0.7,
    "changefreq": "weekly"
  },
  "/contact/": {
    "title": "Contact VSM Scholars | Book a Free Demo Class in Meerut",
    "description": "Contact VSM Scholars, Aakansha Tower, Mangal Pandey Nagar, Meerut. Call or WhatsApp +91 82795 74755 to book a free demo class.",
    "priority": 0.8,
    "changefreq": "monthly"
  },
  "/courses/": {
    "title": "Courses in Meerut: Digital Marketing, Design, Video | VSM",
    "description": "Compare VSM Scholars courses in Meerut: Digital Marketing, Graphic Design and Video Editing. Live agency projects, weekday and weekend batches, free demo class.",
    "priority": 0.9,
    "changefreq": "weekly"
  },
  "/courses/digital-marketing/": {
    "title": "Digital Marketing Course in Meerut | VSM Scholars",
    "description": "Digital marketing course in Meerut: SEO, Google Ads, Meta Ads, social media and analytics on live agency projects. Free demo class.",
    "priority": 0.9,
    "changefreq": "monthly"
  },
  "/courses/graphic-design/": {
    "title": "Graphic Design Course in Meerut | VSM Scholars",
    "description": "Graphic design course in Meerut: Photoshop, Illustrator, Canva, branding and social media creatives, practised on live agency projects. Free demo class.",
    "priority": 0.9,
    "changefreq": "monthly"
  },
  "/courses/video-editing/": {
    "title": "Video Editing Course in Meerut | VSM Scholars",
    "description": "Video editing course in Meerut: Premiere Pro, reels and shorts editing, storytelling and motion basics, practised on real brand projects. Free demo class.",
    "priority": 0.9,
    "changefreq": "monthly"
  },
  "/digital-marketing-course-in-meerut/": {
    "title": "Best Digital Marketing Course in Meerut | VSM Scholars",
    "description": "Looking for the best digital marketing course in Meerut? What to learn, how to compare institutes, fees and certification at VSM Scholars.",
    "priority": 0.8,
    "changefreq": "monthly"
  },
  "/digital-marketing-institute-in-meerut/": {
    "title": "Digital Marketing Institute in Meerut | VSM Scholars",
    "description": "VSM Scholars is a digital marketing institute in Meerut run inside a working agency. Mangal Pandey Nagar campus, weekday and weekend batches, free demo class.",
    "priority": 0.8,
    "changefreq": "monthly"
  },
  "/google-ads-course-in-meerut/": {
    "title": "Google Ads Course in Meerut | PPC Training | VSM Scholars",
    "description": "Google Ads course in Meerut: search, display and YouTube campaigns, bidding and conversion tracking on live campaigns. Free demo class.",
    "priority": 0.8,
    "changefreq": "monthly"
  },
  "/placements/": {
    "title": "Placements & Results | VSM Scholars Meerut",
    "description": "Placement assistance at VSM Scholars, Meerut: portfolio building, interview prep, job referrals and internships at VSM Marketing for top performers.",
    "priority": 0.8,
    "changefreq": "monthly"
  },
  "/seo-course-in-meerut/": {
    "title": "SEO Course in Meerut | Practical SEO Training | VSM Scholars",
    "description": "Practical SEO course in Meerut: keyword research, on-page, technical and local SEO on live agency websites. Certificate and free demo class.",
    "priority": 0.8,
    "changefreq": "monthly"
  },
  "/video-editing-course-in-meerut/": {
    "title": "Video Editing Classes in Meerut: Start Earning | VSM Scholars",
    "description": "Thinking about video editing as a career in Meerut? What editors are actually hired for, what to charge, and how to build a reel that gets you the work.",
    "priority": 0.8,
    "changefreq": "monthly"
  },
  "/free-demo-class/": {
    "title": "Free Demo Class in Meerut | VSM Scholars",
    "description": "Sit in one full class free of cost at VSM Scholars, Meerut. Meet the trainers, see the batch, get the fee structure, and decide after, not before.",
    "priority": 0.9,
    "changefreq": "monthly"
  },
  "/faq/": {
    "title": "FAQ | VSM Scholars, Meerut",
    "description": "Straight answers about courses, fees, batches, eligibility, certificates and placement support at VSM Scholars, the digital skills institute in Meerut.",
    "priority": 0.6,
    "changefreq": "monthly"
  },
  "/privacy-policy/": {
    "title": "Privacy Policy | VSM Scholars",
    "description": "What VSM Scholars collects when you enquire or book a demo class, why we collect it, who it is shared with, how long we keep it, and how to ask us to delete it.",
    "priority": 0.3,
    "changefreq": "yearly"
  },
  "/terms/": {
    "title": "Terms of Use | VSM Scholars",
    "description": "The terms for using the VSM Scholars website and enrolling in a course, including what we do and do not promise about placements.",
    "priority": 0.3,
    "changefreq": "yearly"
  },
  "/refund-policy/": {
    "title": "Fee & Refund Policy | VSM Scholars",
    "description": "How fees, cancellations, batch transfers and refunds work at VSM Scholars, Meerut, written plainly so there is nothing to discover later.",
    "priority": 0.3,
    "changefreq": "yearly"
  }
};

const MODULES = Object.fromEntries(
  COURSES.flatMap((course) =>
    course.modules.map((mod) => [
      `/courses/${course.slug}/${mod.slug}/`,
      { title: mod.title, description: mod.description, priority: 0.7, changefreq: 'monthly' },
    ])
  )
);

const LOCAL_PAGES = Object.fromEntries(
  LOCALS.map((page) => [
    `/${page.slug}/`,
    {
      title: page.title,
      description: page.description,
      priority: page.kind === 'area' ? 0.6 : 0.8,
      changefreq: 'monthly',
    },
  ])
);

export const PAGES = { ...STATIC, ...MODULES, ...LOCAL_PAGES };
