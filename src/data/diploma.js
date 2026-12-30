/* The 1 Year Advanced Diploma, transcribed from the approved Elite Module
   PDF (28pp). Every figure here is the institute's own: no counts,
   placement rates or fees are invented, and none are added that the PDF
   does not state. */

export const DIPLOMA = {
  slug: '1-year-advanced-diploma',
  name: '1 Year Advanced Diploma',
  tagline: 'Three career skills. One complete program. 100% practical training.',
  lede:
    'Digital Marketing, Graphic Design and Video Editing taught as one year-long programme, ' +
    'on live agency accounts rather than practice briefs.',
  stats: [
    { n: '24', l: 'Marketing modules' },
    { n: '20+', l: 'Software & AI tools' },
    { n: '3', l: 'Career skills' },
    { n: '1 Year', l: 'To become job-ready' },
  ],
  why: [
    'Three in-demand skills in one programme — marketing, design and video',
    'Advanced AI tools alongside the industry software',
    '100% practical training on real projects',
    'A portfolio of designs, videos and campaigns you can show',
    'Freelancing, internship and placement guidance',
    'Mock interviews, resume building and personality development',
  ],
  tracks: [
    { slug: 'digital-marketing', name: 'Digital Marketing (Advanced)', meta: '24 modules · 4 phases',
      blurb: 'AI tools, Meta and Google Ads, websites and e-commerce, local and global SEO, and campaigns measured on results.' },
    { slug: 'graphic-design', name: 'Graphic Design (Advanced)', meta: '41 topics · 4 tools',
      blurb: 'Photoshop, CorelDRAW, Illustrator and Lightroom — photo editing through to logos, print layouts and colour grading.' },
    { slug: 'video-editing', name: 'Video Editing (Advanced)', meta: '90 topics · 5 tools',
      blurb: 'Premiere Pro, After Effects, DaVinci Resolve, Blender and Audition — editing, motion graphics, 3D and sound.' },
  ],
  phases: [
    { id: 'P1', name: 'Foundation & Social', range: 'Modules 01–06', focus: 'Funnels, Canva, search and Meta.',
      modules: [
        ['01', 'The Modern Digital Ecosystem & Funnel Psychology', 'Map channels, apply attract-to-retain funnel stages, use ethical buying triggers.'],
        ['02', 'Customer Avatars & Buyer Journey Mapping', 'Build data-backed avatars, map pain points, align offers per stage.'],
        ['03', 'Advanced Canva for Business', 'Create brand kits, templates, social ads and decks without a designer.'],
        ['04', 'Keyword & Intent Analysis', 'Build high-intent keyword roadmaps.'],
        ['05', 'Organic Social Strategy', 'Grow reach using repeatable calendars.'],
        ['06', 'Meta Ads Ecosystem', 'Launch profitable Facebook and Instagram campaigns.'],
      ] },
    { id: 'P2', name: 'Ads, Email & Data', range: 'Modules 07–12', focus: 'Retargeting, Google, automation and GA4.',
      modules: [
        ['07', 'Meta Ads Advanced Retargeting', 'Custom and lookalike audiences, ad sequencing by intent, higher ROAS across layered funnels.'],
        ['08', 'Google Ads Mastery', 'Search and Display setup, match types, high-converting copy, smart bidding and conversion tracking.'],
        ['09', 'Email Deliverability & Drips', 'Inbox setup plus automated sequences.'],
        ['10', 'Amazon Affiliate Marketing', 'Earn commissions from product reviews.'],
        ['11', 'Marketing Automation', 'Connect CRM, forms and email workflows.'],
        ['12', 'Google Analytics', 'Track conversions into clear dashboards.'],
      ] },
    { id: 'P3', name: 'Web, SEO & Income', range: 'Modules 13–18', focus: 'Freelancing, websites, domains and SEO.',
      modules: [
        ['13', 'Freelance & Retainers', 'Pitch clients for recurring retainers.'],
        ['14', 'Website & Product Store', 'Launch websites with payment setup.'],
        ['15', 'Domain & SSL Setup', 'Connect custom domains securely.'],
        ['16', 'Local SEO & GBP Hacks', 'Optimise Google Business Profiles and citations for map rankings.'],
        ['17', 'SEO (Local + Global)', 'On-page, technical speed and authority backlinks for organic traffic.'],
        ['18', 'Resume & Portfolio Branding', 'Build a LinkedIn profile and real case studies.'],
      ] },
    { id: 'P4', name: 'AI Studio & Career', range: 'Modules 19–24', focus: 'AI creation, interviews and soft skills.',
      modules: [
        ['19', 'Product Images & Graphics', 'Generate brand mockups using prompts.'],
        ['20', 'Viral-Style AI Videos', 'Produce Reels, voiceovers and auto-captions.'],
        ['21', 'AI Web & Presentation Studio', 'Build websites plus client pitch decks.'],
        ['22', 'AI Music & Audio Studio', 'Create original brand jingles and video audio.'],
        ['23', 'Mock Interviews', 'Rehearse role-specific questions, structure answers, get direct feedback on delivery.'],
        ['24', 'Personality Development', 'Communication, professionalism and a growth mindset.'],
      ] },
  ],
  alsoIncluded: [
    'Social Media Marketing', 'YouTube Marketing', 'Google Analytics', 'PPC Advertising',
    'Dropshipping', 'Keyword Research', 'Portfolio Design', 'Resume Building',
    'Mock Interview', 'Personality Development Sessions',
  ],
  career: [
    'Internship guidance', 'Placement assistance', 'Freelancing guidance', 'Portfolio design',
    'Resume building', 'Mock interview', 'Personality development sessions',
    'Communication & confidence building',
  ],
};
