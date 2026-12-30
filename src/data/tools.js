/* Tools actually taught in the curriculum, each mapped to the course that
   covers it. Pulled from courses.js rather than chosen for the logo wall,
   so the section stays a statement of what is taught and not decoration.

   Logos: drop an official file into src/assets/logos/<slug>.svg (or .png)
   and LogoWall picks it up automatically. Until then the tile renders the
   name as a wordmark. Only add a logo the brand's own guidelines permit --
   most allow naming the tool in a "what we teach" context, and some
   restrict the mark itself. */
export const TOOLS = [
  { name: 'Canva',            slug: 'canva',            courses: ['digital-marketing', 'graphic-design'] },
  { name: 'Adobe Photoshop',  slug: 'photoshop',        courses: ['graphic-design', 'web-development'] },
  { name: 'Adobe Illustrator',slug: 'illustrator',      courses: ['graphic-design'] },
  { name: 'CorelDRAW',        slug: 'coreldraw',        courses: ['graphic-design'] },
  { name: 'Adobe Lightroom',  slug: 'lightroom',        courses: ['graphic-design'] },
  { name: 'Premiere Pro',     slug: 'premiere-pro',     courses: ['video-editing'] },
  { name: 'After Effects',    slug: 'after-effects',    courses: ['video-editing'] },
  { name: 'CapCut',           slug: 'capcut',           courses: ['video-editing'] },
  { name: 'Figma',            slug: 'figma',            courses: ['web-development', 'app-development'] },
  { name: 'WordPress',        slug: 'wordpress',        courses: ['digital-marketing', 'web-development'] },
  { name: 'Elementor',        slug: 'elementor',        courses: ['web-development'] },
  { name: 'Google Ads',       slug: 'google-ads',       courses: ['digital-marketing'] },
  { name: 'Google Analytics', slug: 'google-analytics', courses: ['digital-marketing'] },
  { name: 'Search Console',   slug: 'search-console',   courses: ['digital-marketing'] },
  { name: 'Tag Manager',      slug: 'tag-manager',      courses: ['digital-marketing'] },
  { name: 'Looker Studio',    slug: 'looker-studio',    courses: ['digital-marketing'] },
  { name: 'Meta Ads Manager', slug: 'meta-ads',         courses: ['digital-marketing', 'graphic-design'] },
  { name: 'Meta Business Suite', slug: 'business-suite',courses: ['digital-marketing'] },

  /* AI tools, named in the approved Elite module and the Digital Marketing
     foundation programme. courses.js predates them. */
  { name: 'ChatGPT',          slug: 'chatgpt',          courses: ['digital-marketing'] },
  { name: 'Gemini',           slug: 'gemini',           courses: ['digital-marketing'] },
  { name: 'Microsoft Copilot',slug: 'copilot',          courses: ['digital-marketing'] },
  { name: 'Gamma',            slug: 'gamma',            courses: ['digital-marketing'] },
  { name: 'Ideogram',         slug: 'ideogram',         courses: ['graphic-design'] },
  { name: 'Picsart',          slug: 'picsart',          courses: ['graphic-design'] },
  { name: 'ElevenLabs',       slug: 'elevenlabs',       courses: ['video-editing'] },
  { name: 'Runway',           slug: 'runway',           courses: ['video-editing'] },
  { name: 'Suno',             slug: 'suno',             courses: ['video-editing'] },
];
