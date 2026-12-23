/**
 * Courses and their modules.
 * Every module here becomes a page at /courses/<course>/<module>/ and a card on the
 * course page. Add an entry and the route, the sitemap and the internal links follow.
 *
 * Content rules for this site (do not break them):
 *   - no invented numbers: no student counts, no placement percentages, no salary figures
 *   - fees are never published; they go to the demo class or WhatsApp
 *   - no job guarantee, anywhere, in any wording
 */

export const COURSES = [
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    short: 'Digital Marketing',
    blurb:
      'SEO, Google Ads, Meta Ads, social media and analytics, learned on live client campaigns of a working agency.',
    modules: [
      {
        slug: 'foundations',
        name: 'Digital marketing foundations',
        title: 'Digital Marketing Basics Class in Meerut | VSM Scholars',
        description:
          'The first module of the Digital Marketing course in Meerut: how brands find customers online, and how a funnel turns a click into a paying lead.',
        lead:
          'Before any tool, you need to see how money actually moves online. This module gives you that map, so every later module has somewhere to sit.',
        learn: [
          'How a customer goes from never hearing of a brand to paying it, and what marketing does at each step',
          'The difference between traffic, leads and sales, and why a page full of visitors can still earn nothing',
          'Funnels in plain language, drawn for a real Meerut business rather than a textbook example',
          'How to pick a channel: when SEO is the right answer, when it is Google Ads, when it is just a better Instagram page',
          'The vocabulary a client or a boss will use in a meeting, so you are not guessing on day one',
        ],
        practice:
          'You take a real local business, map its customer journey, and argue which channel deserves its first rupee. Trainers push back the way a client would.',
        forWho: [
          'Students starting from zero with no marketing background',
          'Shop and business owners who want to understand what their agency is doing',
          'Anyone who has watched free videos and still cannot connect them into one picture',
        ],
        tools: ['Google Trends', 'Google Business Profile', 'Pen and paper funnels'],
        faq: [
          {
            q: 'Do I need any marketing knowledge before this module?',
            a: 'No. This is the starting point of the course and it assumes nothing. If you can use a smartphone and read English, you can follow it.',
          },
          {
            q: 'Is this module just theory?',
            a: 'The ideas are simple and we do not spend long on them. Most of the time goes into applying them to a real business, which is where they start to make sense.',
          },
        ],
      },
      {
        slug: 'seo',
        name: 'SEO',
        title: 'SEO Module | Digital Marketing Course in Meerut | VSM Scholars',
        description:
          'Learn SEO in Meerut: keyword research, on-page and technical SEO, local SEO and Google Business Profile, and link building that does not get a site penalised.',
        lead:
          'SEO is the slowest channel to start and the cheapest to keep. This module teaches the version that still works, not the tricks that stopped working years ago.',
        learn: [
          'Keyword research that separates what people search from what you assume they search',
          'On-page SEO: titles, descriptions, headings and internal links, and why they are written for a person first',
          'Technical SEO you will actually meet: crawling, indexing, sitemaps, robots.txt, page speed, mobile layout',
          'Local SEO and Google Business Profile, which for most Meerut businesses matters more than anything else',
          'Link building done the right way, and the shortcuts that get a site punished instead',
          'Reading Search Console so you can tell a client what changed and why',
        ],
        practice:
          'You run an audit on a live client site from the agency, fix what you find, and watch Search Console over the following weeks. Slow channels need patient students, and this is where that habit starts.',
        forWho: [
          'Anyone who wants a skill that keeps paying after the ad budget stops',
          'Business owners whose competitors keep showing up above them on Google',
          'Writers and designers who want a skill that pairs with what they already do',
        ],
        tools: ['Google Search Console', 'Google Business Profile', 'Google Keyword Planner', 'PageSpeed Insights'],
        faq: [
          {
            q: 'How long does SEO take to show results?',
            a: 'On a new site, months rather than weeks. Local SEO on Google Maps can move faster. We say this plainly in class because students who expect overnight rankings quit early.',
          },
          {
            q: 'Will I learn technical SEO without coding?',
            a: 'Yes. You will read and understand what needs fixing, and make the common fixes yourself in WordPress. Deep development work is handed to a developer, and you will know what to ask for.',
          },
          {
            q: 'Is SEO still worth learning with AI answers everywhere?',
            a: 'The search box changed, the need did not. Businesses still want to be the answer people find. What matters more now is genuinely useful pages, which is what we teach.',
          },
        ],
      },
      {
        slug: 'google-ads',
        name: 'Google Ads',
        title: 'Google Ads Module | Digital Marketing Course, Meerut',
        description:
          'Google Ads training in Meerut: Search campaigns, match types, ad copy, Display and YouTube, bidding, and conversion tracking for calls, forms and WhatsApp.',
        lead:
          'Google Ads is the fastest way to turn budget into enquiries, and the fastest way to waste it. This module is mostly about not wasting it.',
        learn: [
          'Account structure: campaigns, ad groups and keywords arranged so you can read the results later',
          'Match types and negative keywords, which is where most small budgets quietly leak',
          'Writing ad copy that matches the search, and landing pages that match the ad',
          'Display and YouTube campaigns, and the kinds of business they suit',
          'Bidding strategies in plain terms: what each one optimises for and when to switch',
          'Conversion tracking for phone calls, form fills and WhatsApp clicks, so spend can be judged honestly',
        ],
        practice:
          'You build a campaign for a real agency client, set the tracking yourself, and sit with the trainer to read the search terms report once traffic starts arriving.',
        forWho: [
          'Students who want a skill businesses pay for immediately',
          'Owners who have boosted and burned money without knowing why',
          'Anyone aiming for a performance marketing job rather than a content role',
        ],
        tools: ['Google Ads', 'Google Analytics', 'Google Tag Manager basics', 'Keyword Planner'],
        faq: [
          {
            q: 'Do I need to spend my own money on ads to learn?',
            a: 'No. You practise on agency client campaigns under supervision. Spending your own budget is optional and never required to finish the course.',
          },
          {
            q: 'Will I get the Google Ads certification?',
            a: 'The Google Ads certifications are free and taken on Google Skillshop. We cover the syllabus they test and point you at the exams; the certificate itself comes from Google, not from us.',
          },
        ],
      },
      {
        slug: 'meta-ads',
        name: 'Meta Ads',
        title: 'Meta Ads Module | Facebook & Instagram Ads, Meerut',
        description:
          'Facebook and Instagram ads training in Meerut: campaign objectives, audiences and retargeting, creatives that stop the scroll, lead forms and the pixel.',
        lead:
          'On Meta the creative does most of the work. This module splits the job into the part the platform handles and the part you have to be good at.',
        learn: [
          'Objectives and what each one actually optimises for, so you stop paying for the wrong result',
          'Audiences: interests, lookalikes, custom audiences, and when broad beats clever targeting',
          'Retargeting that does not annoy, and the pixel and events setup behind it',
          'Creative that stops a scroll: hooks, first three seconds, static versus reel',
          'Lead forms, and the follow-up speed that decides whether those leads turn into anything',
          'Reading the numbers that matter and ignoring the ones that only look good in a screenshot',
        ],
        practice:
          'You write, brief and launch creatives for a live client page, then watch which hook wins. Losing creatives are discussed as openly as winning ones.',
        forWho: [
          'Students who want to run ads for local businesses and D2C brands',
          'Creators and designers who want their work to be judged on results',
          'Owners whose boosted posts get likes but no enquiries',
        ],
        tools: ['Meta Ads Manager', 'Meta Pixel and events', 'Meta Business Suite', 'Canva'],
        faq: [
          {
            q: 'Is boosting a post the same as running a Meta ad?',
            a: 'No, and the difference is most of this module. Boosting is a shortcut with almost no control. Ads Manager gives you objectives, audiences, placements and tracking.',
          },
          {
            q: 'My ad account keeps getting restricted. Is that covered?',
            a: 'Yes. We cover the policy mistakes that cause it, how business verification works, and how to appeal, because this is a real part of the job.',
          },
        ],
      },
      {
        slug: 'social-media-marketing',
        name: 'Social media marketing',
        title: 'Social Media Marketing Module | VSM Scholars, Meerut',
        description:
          'Social media marketing training in Meerut: content planning and calendars, reels strategy, page growth and community management for real brands.',
        lead:
          'Posting daily is not a strategy. This module is about deciding what a brand should say, how often, and what it expects back.',
        learn: [
          'Content pillars: deciding what a brand talks about before deciding what it posts',
          'Building a monthly calendar a small team can actually keep up with',
          'Reels strategy: hooks, formats, and why most brand reels lose people in two seconds',
          'Growing a page without buying followers, and why bought followers damage reach',
          'Community management: comments, DMs and the enquiries hiding in them',
          'Reporting that shows a client what the month achieved beyond likes',
        ],
        practice:
          'You plan and schedule a real month for an agency client page, then run the comments and DMs for it with a trainer watching.',
        forWho: [
          'Students aiming for social media executive roles',
          'Freelancers who want to handle pages for local brands',
          'Business owners handling their own page with no plan',
        ],
        tools: ['Meta Business Suite', 'Canva', 'Instagram Insights', 'Content calendars'],
        faq: [
          {
            q: 'Do I need to show my face on camera?',
            a: 'No. Plenty of brand pages are run entirely with design, screen content and voiceover. If you do want to be on camera, we help with that too.',
          },
          {
            q: 'How is this different from the video editing course?',
            a: 'This module is strategy and planning: what to post and why. The video editing course is craft: how to cut and finish the video itself. Many students do both.',
          },
        ],
      },
      {
        slug: 'analytics',
        name: 'Analytics and reporting',
        title: 'Analytics & Reporting Module | Digital Marketing, Meerut',
        description:
          'Google Analytics and reporting training in Meerut: what to measure, how to read a report, and how to prove results to a client or a boss.',
        lead:
          'The module that decides whether you keep a client. Anyone can run a campaign; being able to explain it is rarer.',
        learn: [
          'Google Analytics 4 without the fear: the handful of reports that answer real questions',
          'Events and conversions, and why a form fill and a page view are not the same achievement',
          'Traffic sources: knowing which channel brought the enquiry, and what UTM tags are for',
          'Reading Search Console and Ads data next to each other instead of in isolation',
          'Building a monthly report a non-marketer can understand in two minutes',
          'Saying what did not work, in a way that keeps the client instead of losing them',
        ],
        practice:
          'You build the real monthly report for a live client account, present it to the trainer, and get questioned on it the way a client would question you.',
        forWho: [
          'Students who want to move past executing and into owning accounts',
          'Freelancers who lose clients despite doing decent work',
          'Owners who are paying an agency and cannot tell if it is working',
        ],
        tools: ['Google Analytics 4', 'Google Search Console', 'Google Sheets', 'Looker Studio basics'],
        faq: [
          {
            q: 'Is analytics very mathematical?',
            a: 'No. It is mostly careful reading and honest comparison. If you can read a shop ledger, you can read these reports.',
          },
          {
            q: 'Will I learn Looker Studio dashboards?',
            a: 'You will learn enough to build a clean client dashboard. Deep data work is a different field and we say so rather than pretending otherwise.',
          },
        ],
      },
      {
        slug: 'live-projects',
        name: 'Live projects and portfolio',
        title: 'Live Agency Projects | Digital Marketing Course, Meerut',
        description:
          'The final module: work on real VSM Marketing client campaigns, with deadlines and feedback, and leave with case studies you can show in an interview.',
        lead:
          'This is the part a recorded course cannot give you. Real brief, real deadline, real client who notices.',
        learn: [
          'Taking a brief from a real business and asking the questions that stop a project going wrong',
          'Working to an agency deadline, with revisions, and without disappearing halfway',
          'Turning the work into a case study: the problem, what you did, what changed',
          'Presenting that work in an interview or a client meeting without overclaiming',
          'How an agency actually runs day to day, so your first job is not a shock',
        ],
        practice:
          'Everything in this module is the practice. You are given live work from VSM Marketing, guided by trainers who do the same work for paying clients.',
        forWho: [
          'Every student on the course, in the final stretch',
          'Anyone who has certificates but nothing to show for them',
        ],
        tools: ['Whatever the brief needs', 'Agency project trackers', 'Client calls and reviews'],
        faq: [
          {
            q: 'Will my name be on the client work?',
            a: 'The client relationship stays with VSM Marketing, but the work is yours to explain and show as a case study, and we confirm what you may share.',
          },
          {
            q: 'Does this guarantee a job?',
            a: 'No, and we will not say otherwise. It gives you work to show and people who can vouch for how you work, which is what hiring usually turns on.',
          },
        ],
      },
    ],
  },
  {
    slug: 'graphic-design',
    name: 'Graphic Design',
    short: 'Graphic Design',
    blurb:
      'Photoshop, Illustrator, Canva and branding, practised on creatives that actually go out for agency clients.',
    modules: [
      {
        slug: 'design-basics',
        name: 'Design basics',
        title: 'Design Basics Module | Graphic Design Course, Meerut',
        description:
          'Colour, typography and layout, how good design sells, and how to read a client brief properly. The first module of the Graphic Design course in Meerut.',
        lead:
          'Software is easy to teach and taste is not. This module is where taste starts, with rules you can explain rather than feelings you cannot.',
        learn: [
          'Colour: why some combinations feel cheap and others feel expensive, and how to choose on purpose',
          'Typography: pairing fonts, spacing, and the small details that separate professional work from homemade',
          'Layout, alignment and whitespace, and why crowding a design is the most common beginner mistake',
          'Hierarchy: making the eye land where you want it to land first',
          'Reading a client brief, and asking the two or three questions that prevent five rounds of revisions',
        ],
        practice:
          'You rebuild weak designs from real local businesses and defend every change you made, in words, to the trainer.',
        forWho: [
          'Complete beginners who have never opened a design tool',
          'Self-taught designers whose work looks almost right but not quite',
          'Business owners who keep rejecting designs without being able to say why',
        ],
        tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Colour and font tools'],
        faq: [
          {
            q: 'Do I need a drawing or art background?',
            a: 'No. Graphic design is arranging and deciding far more than it is drawing. Most of our students cannot sketch and it has never held them back.',
          },
          {
            q: 'Do I need my own laptop?',
            a: 'Systems are available at the campus for class work. Having your own laptop helps you practise at home, and we will tell you honestly what specification is enough.',
          },
        ],
      },
      {
        slug: 'photoshop',
        name: 'Adobe Photoshop',
        title: 'Adobe Photoshop Module | Graphic Design Course, Meerut',
        description:
          'Photoshop training in Meerut: editing and retouching, compositing and mockups, and social media and ad creatives built the way an agency builds them.',
        lead:
          'Photoshop is a big program and most of it you will never touch. We teach the part that earns, and teach it until it is muscle memory.',
        learn: [
          'Layers, masks and selections, done non-destructively so a change at the end does not mean starting again',
          'Retouching product and people photos without the plastic look',
          'Compositing: putting a product into a scene so it does not look pasted',
          'Mockups that make a client see the design on a real bag, board or bottle',
          'Social and ad creatives at the right sizes, with text that stays readable on a phone',
          'File handling an agency expects: naming, exporting, and keeping a file someone else can open',
        ],
        practice:
          'You take real product photos from agency clients and build the creatives that go out on their pages, to the same deadline the agency works to.',
        forWho: [
          'Students aiming for designer roles at agencies and brands',
          'Freelancers who want to charge for retouching and creatives',
          'Shop owners who want their own product photos to look sellable',
        ],
        tools: ['Adobe Photoshop', 'Adobe Camera Raw basics', 'Mockup templates'],
        faq: [
          {
            q: 'Photoshop or Illustrator, which should I learn first?',
            a: 'You learn both here, Photoshop first. Photoshop handles photos and creatives, Illustrator handles logos and anything that must scale. Working designers use both.',
          },
          {
            q: 'Is Canva making Photoshop pointless?',
            a: 'No. Canva is faster for routine daily content and we teach it for exactly that. Anything involving real photo work, print or a brand asset still needs Photoshop.',
          },
        ],
      },
      {
        slug: 'illustrator',
        name: 'Adobe Illustrator',
        title: 'Adobe Illustrator Module | Logo & Vector Design, Meerut',
        description:
          'Illustrator training in Meerut: vector shapes and icons, logos and brand marks, and print-ready files that a press will accept without arguing.',
        lead:
          'Anything that must look sharp on a visiting card and on a hoarding is built here. That is vector work, and it has rules.',
        learn: [
          'The pen tool, properly, until curves stop fighting you',
          'Building icons and shapes that stay clean at any size',
          'Logo construction: grids, spacing, and versions for light, dark and single colour',
          'Converting text to outlines and why a press will ask you for it',
          'Print-ready files: bleed, margins, CMYK versus RGB, and the settings that stop a job being rejected',
          'Delivering a logo as a package a client can actually use, not one file in one format',
        ],
        practice:
          'You design a complete mark for a real brand brief and hand over the full file package, then take the feedback a client gives.',
        forWho: [
          'Students who want logo and branding work, which pays better than daily posts',
          'Designers who can edit photos but freeze when asked for a logo',
          'Anyone who works with printers and keeps getting files sent back',
        ],
        tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Print specification sheets'],
        faq: [
          {
            q: 'Can I make a logo in Canva instead?',
            a: 'You can make something that looks like one. It will usually be a template thousands have used, and it will not come with the file formats a printer or a developer needs.',
          },
          {
            q: 'Is the pen tool as hard as people say?',
            a: 'It is awkward for about a week and then it is normal. We drill it deliberately because every other vector skill sits on top of it.',
          },
        ],
      },
      {
        slug: 'canva',
        name: 'Canva for speed',
        title: 'Canva Module | Fast Brand Content | VSM Scholars, Meerut',
        description:
          'Canva training in Meerut: templates and brand kits, and producing fast daily content for brands without it looking like everyone else used the same template.',
        lead:
          'Canva is the tool most brands actually use for daily posts. The skill is making it not look like Canva.',
        learn: [
          'Brand kits: locking colours, fonts and logos so every post looks like the same brand',
          'Building your own templates instead of using the ones everybody else uses',
          'Batching a week of content in one sitting without quality dropping',
          'Sizes and safe areas for posts, stories, reel covers and thumbnails',
          'Where Canva stops being the right tool, and knowing to move to Photoshop or Illustrator',
        ],
        practice:
          'You build a template set for a live client page and then produce a full week of posts from it, timed, because speed is the point of this module.',
        forWho: [
          'Social media executives who have to produce daily',
          'Freelancers juggling several brand pages',
          'Business owners who want to handle their own content between designer jobs',
        ],
        tools: ['Canva', 'Brand kits', 'Content calendars'],
        faq: [
          {
            q: 'Is a Canva Pro subscription required?',
            a: 'Not for learning. You will know what Pro adds and whether it is worth it for the kind of work you take on.',
          },
        ],
      },
      {
        slug: 'branding',
        name: 'Branding',
        title: 'Branding Module | Logo, Colours & Guidelines, Meerut',
        description:
          'Branding training in Meerut: building a logo, colour and type system for a brand, writing brand guidelines, and the basics of packaging and print.',
        lead:
          'A logo is not a brand. This module is about the system around it, which is what keeps a brand looking consistent when ten different people produce its content.',
        learn: [
          'Turning a business into a brand direction: what it should feel like before what it should look like',
          'Building the system: logo versions, colour palette, type scale, spacing rules',
          'Writing brand guidelines someone else can follow without calling you',
          'Packaging and print basics: labels, boxes, visiting cards, and what the press needs',
          'Presenting a brand to a client so they buy the thinking and not just the picture',
        ],
        practice:
          'You take a real brand brief from the agency and deliver the full identity with guidelines, then present it and defend it.',
        forWho: [
          'Designers who want to move from posts to identity work',
          'Freelancers who want bigger single projects instead of monthly content work',
          'Founders building their own brand from scratch',
        ],
        tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Guideline templates'],
        faq: [
          {
            q: 'How long does a branding project take in real life?',
            a: 'Far longer than a post, and most of it is thinking and revisions rather than drawing. Seeing that timeline honestly is part of what this module teaches.',
          },
        ],
      },
      {
        slug: 'social-media-creatives',
        name: 'Social media creatives',
        title: 'Social Media Creatives Module | Design Course, Meerut',
        description:
          'Design posts, carousels and stories, ad creatives that get clicks, and reel covers and thumbnails that earn the tap, on live agency client work.',
        lead:
          'The highest volume work in any agency. This module is about making it good and making it fast, because you will need both.',
        learn: [
          'Posts, carousels and stories, and the different job each one does',
          'Designing for the feed: what survives being seen small, in a hurry, on a phone',
          'Ad creatives: the hierarchy of offer, proof and action, and testing more than one version',
          'Reel covers and YouTube thumbnails that earn a tap without lying about the content',
          'Working from a copywriter or marketer brief, and pushing back when the brief will not work',
        ],
        practice:
          'Your creatives go into live client campaigns, and you see which version performed better in Ads Manager with the marketing team.',
        forWho: [
          'Students aiming for agency or in-house design roles',
          'Designers who want their work judged on performance, not only looks',
          'Freelancers handling brand pages end to end',
        ],
        tools: ['Adobe Photoshop', 'Canva', 'Meta Ads Manager', 'Brand kits'],
        faq: [
          {
            q: 'Do designers need to understand ads?',
            a: 'The ones who get paid most do. Knowing why a creative won or lost is what turns a designer into someone a client keeps.',
          },
        ],
      },
      {
        slug: 'live-projects',
        name: 'Live projects and portfolio',
        title: 'Live Design Projects & Portfolio | VSM Scholars, Meerut',
        description:
          'The final design module: work on real agency client briefs with deadlines and revisions, and leave with a portfolio built for jobs and freelancing.',
        lead:
          'Course exercises look like course exercises. Client work looks like client work, and a hiring manager can tell the difference instantly.',
        learn: [
          'Taking a design brief from a real client and clarifying it before starting',
          'Handling revisions without losing the design, and knowing which feedback to argue with',
          'Delivering files correctly: formats, sizes, naming, source files',
          'Building a portfolio that shows thinking, not only finished pictures',
          'Pricing conversations for freelance work, and what to charge for revisions',
        ],
        practice:
          'The whole module is live agency work, guided by designers doing the same work for paying clients that week.',
        forWho: ['Every student on the course, in the final stretch', 'Anyone with skills but nothing to show'],
        tools: ['Photoshop', 'Illustrator', 'Canva', 'Agency file handover'],
        faq: [
          {
            q: 'Can I use the client work in my portfolio?',
            a: 'Yes, with what we confirm you may show. We tell you clearly what is shareable and what stays with the client.',
          },
          {
            q: 'Does the course place me in a job?',
            a: 'There is no job guarantee here and we will not pretend otherwise. You get a portfolio, agency references and interview help, which is the part that actually moves.',
          },
        ],
      },
    ],
  },
  {
    slug: 'video-editing',
    name: 'Video Editing',
    short: 'Video Editing',
    blurb:
      'Premiere Pro, reels, motion and sound, learned by cutting real content for brands the agency works with.',
    modules: [
      {
        slug: 'premiere-pro',
        name: 'Premiere Pro',
        title: 'Premiere Pro Module | Video Editing Course, Meerut',
        description:
          'Premiere Pro training in Meerut: timeline, cuts and transitions, colour correction and clean audio, taught on real brand footage.',
        lead:
          'The editing room itself. Once the timeline stops feeling foreign, everything after this module gets faster.',
        learn: [
          'Project setup, media management and a timeline that stays organised on a long edit',
          'Cutting: pace, rhythm, and why a cut one second late loses the viewer',
          'Transitions used sparingly and on purpose, instead of decorating every join',
          'Colour correction first, colour grading second, and the difference between them',
          'Clean audio: levels, noise, and making a phone-shot clip sound acceptable',
          'Keyboard-driven editing, because speed is what makes editing pay',
        ],
        practice:
          'You cut real footage shot for agency clients, to their brief, and the version that gets approved is the one that goes out.',
        forWho: [
          'Beginners who have only edited on a phone',
          'Creators who want their own content to look finished',
          'Students aiming for editor roles at agencies and production houses',
        ],
        tools: ['Adobe Premiere Pro', 'Adobe Audition basics', 'Media storage and backups'],
        faq: [
          {
            q: 'What laptop do I need for video editing?',
            a: 'Campus systems handle class work. If you are buying, come and ask before you spend: we will tell you what is enough for this work and what is a waste of money.',
          },
          {
            q: 'Premiere Pro or CapCut?',
            a: 'CapCut is quick for phone-first content and has its place. Premiere is what agencies and clients expect for anything longer or more complex, so that is the base we build on.',
          },
        ],
      },
      {
        slug: 'reels-and-shorts',
        name: 'Reels and Shorts',
        title: 'Reels & Shorts Module | Video Editing Course, Meerut',
        description:
          'Learn to edit reels and shorts in Meerut: hooks and pacing, captions and trending formats, and vertical video that keeps people watching to the end.',
        lead:
          'Short form is its own craft. The first second decides everything, and almost nothing else matters if you lose it.',
        learn: [
          'Hooks: the first second, visually and in words, and how to test more than one',
          'Pacing for vertical video, where the acceptable gap between cuts is much shorter',
          'Captions and on-screen text that stay readable with the sound off',
          'Using trending formats and audio without making the brand look like a copy',
          'Retention: reading where viewers dropped off and recutting because of it',
          'Batching: cutting several reels from one shoot without them feeling identical',
        ],
        practice:
          'Your reels go out on live client pages, and you see the retention graph afterwards with the social team.',
        forWho: [
          'Students who want the work agencies hire for most right now',
          'Creators growing their own page',
          'Freelancers who want a repeatable monthly service to sell',
        ],
        tools: ['Premiere Pro', 'CapCut', 'Instagram Insights', 'Caption tools'],
        faq: [
          {
            q: 'Can I edit reels on a phone?',
            a: 'For simple cuts, yes, and we cover CapCut for that. Client work with branding, graphics and sound usually moves to a desktop edit.',
          },
        ],
      },
      {
        slug: 'storytelling',
        name: 'Storytelling',
        title: 'Storytelling Module | Video Editing Course in Meerut',
        description:
          'Structure a video so people watch to the end, and learn how editing for an ad differs from editing for content. Part of the Video Editing course in Meerut.',
        lead:
          'Two editors get the same footage and one video holds attention. The difference is structure, and structure can be taught.',
        learn: [
          'Beginning, tension and payoff, applied to a thirty second brand video',
          'Choosing what to cut out, which matters more than what you keep',
          'Editing for an ad: the offer, the proof, the ask, and where each belongs',
          'Editing for content: earning attention before you ask for anything',
          'Building a rough cut fast, so the structure is judged before you polish',
          'Taking feedback on structure without rebuilding the whole edit',
        ],
        practice:
          'You cut the same footage twice, once as an ad and once as content, and the class watches both and argues about which works.',
        forWho: [
          'Editors whose videos look good but feel flat',
          'Marketers who brief video and want to brief it better',
          'Anyone making videos that people stop watching halfway',
        ],
        tools: ['Premiere Pro', 'Paper edits and scripts', 'Reference breakdowns'],
        faq: [
          {
            q: 'Is this a writing module?',
            a: 'Partly. You will write short scripts and hooks, because an editor who can structure a story is worth more than one who only knows the software.',
          },
        ],
      },
      {
        slug: 'motion-basics',
        name: 'Motion basics',
        title: 'Motion Graphics Basics | Video Editing Course, Meerut',
        description:
          'Titles and simple animation, lower thirds and motion graphics basics that make a brand video look finished rather than homemade.',
        lead:
          'The layer that separates a plain cut from something that looks produced. You do not need to be a motion designer to use it well.',
        learn: [
          'Animated titles, lower thirds and end cards that match a brand',
          'Keyframes, easing, and why linear motion looks cheap',
          'Simple logo animation for intros and outros',
          'Masking and tracking for text that sits inside the shot',
          'Templates: building your own and reusing them across a client without it looking lazy',
        ],
        practice:
          'You build a reusable title and end-card set for a real client brand and use it across that month of videos.',
        forWho: [
          'Editors who want their work to look more finished',
          'Designers moving from static to motion',
          'Freelancers who want to charge more for the same footage',
        ],
        tools: ['Adobe After Effects', 'Premiere Pro', 'Essential Graphics templates'],
        faq: [
          {
            q: 'Is this a full After Effects course?',
            a: 'No, and we say so plainly. It is the working subset an editor uses most weeks. Full motion design is a separate discipline.',
          },
        ],
      },
      {
        slug: 'audio',
        name: 'Audio',
        title: 'Audio for Video Module | Editing Course in Meerut',
        description:
          'Music, sound effects and voice for brand video, and mixing for phone speakers, where almost all of your audience will actually hear it.',
        lead:
          'Viewers forgive a soft picture and leave over bad sound. This module is short and it saves more videos than any other.',
        learn: [
          'Cleaning dialogue: noise, levels, and what cannot be rescued and must be reshot',
          'Choosing music that fits the cut, and licensing you can actually use for a client',
          'Sound effects used lightly, where they help the edit instead of decorating it',
          'Voiceover recording with what you have, and the small changes that make a room sound better',
          'Mixing for phone speakers, which is where almost all of this will be heard',
        ],
        practice:
          'You fix the audio on real client footage that was shot in a noisy shop, and compare before and after on a phone speaker.',
        forWho: [
          'Editors whose videos sound thin or harsh',
          'Creators recording voiceovers at home',
          'Anyone shooting in shops, showrooms and streets',
        ],
        tools: ['Premiere Pro', 'Adobe Audition basics', 'Licensed music libraries'],
        faq: [
          {
            q: 'Can I use any song from Instagram in a client video?',
            a: 'Not safely. Trending audio inside the app is one thing; a client ad or a YouTube upload is another. We cover what is safe and what gets a video muted or struck.',
          },
        ],
      },
      {
        slug: 'export-and-delivery',
        name: 'Export and delivery',
        title: 'Export & Delivery Module | Video Editing, Meerut',
        description:
          'The right export settings for Instagram, YouTube and ads, and working with client briefs, revisions and deadlines the way an agency does.',
        lead:
          'The module nobody films a tutorial about, and the one that decides whether a client pays on time.',
        learn: [
          'Export settings for Instagram, YouTube and ad platforms, and why one master file is not enough',
          'File sizes and compression: keeping quality within the limits each platform sets',
          'Naming, versioning and handover so a client can find the right file in six months',
          'Managing revisions: collecting feedback once instead of in forty messages',
          'Deadlines, and what to do when a shoot runs late but the campaign date does not move',
        ],
        practice:
          'You deliver a real campaign package to the agency standard, with every size the campaign needs, by the date the campaign needs it.',
        forWho: [
          'Students about to start agency or freelance work',
          'Editors who keep getting asked to re-export',
          'Freelancers who lose time to disorganised revisions',
        ],
        tools: ['Premiere Pro export presets', 'Media Encoder', 'Client review tools'],
        faq: [
          {
            q: 'Why does my video look blurry after uploading to Instagram?',
            a: 'Almost always export settings and compression. This module fixes that specific problem, and it is one of the most common reasons students come to us.',
          },
        ],
      },
      {
        slug: 'live-projects',
        name: 'Live projects and portfolio',
        title: 'Live Video Projects & Showreel | VSM Scholars, Meerut',
        description:
          'The final module: edit for real agency brands to real deadlines, and leave with a showreel you can send to clients and employers.',
        lead:
          'You finish with work that went out and was seen, not practice files nobody watched.',
        learn: [
          'Working from a client brief and a shoot you did not control',
          'Hitting campaign deadlines with revisions built into the schedule',
          'Building a showreel: what to include, what to cut, and how long it should run',
          'Talking about your work in an interview or a client call',
          'Deciding between a job and freelancing, with the real trade-offs of each',
        ],
        practice:
          'The module is live agency work from start to finish, guided by editors doing the same work for paying clients.',
        forWho: ['Every student on the course, in the final stretch', 'Anyone who needs a reel to show'],
        tools: ['Premiere Pro', 'After Effects', 'Agency delivery process'],
        faq: [
          {
            q: 'How long should a showreel be?',
            a: 'Short. Most people deciding about you stop watching early, so the strongest work goes first and weak work is left out entirely.',
          },
        ],
      },
    ],
  },

  {
    slug: 'web-development',
    name: 'Web Development',
    short: 'Web Development',
    blurb:
      'HTML, CSS, JavaScript, WordPress and deployment, learned by building the same kind of client websites the agency ships.',
    modules: [
      {
        slug: 'how-the-web-works',
        name: 'How the web actually works',
        title: 'Web Development Basics Class in Meerut | VSM Scholars',
        description:
          'The first module of the Web Development course in Meerut: what happens between typing a web address and a page appearing, in plain language.',
        lead:
          'Most people learn to write code before they understand what the code is talking to. This module fixes the order, so nothing later feels like magic.',
        learn: [
          'What a browser, a server, a domain and hosting each actually do, with no hand-waving',
          'What happens in the seconds between pressing Enter and a page appearing',
          'Why a site can be fast on your laptop and slow on a client\u2019s phone',
          'The difference between a static site, a CMS site and a web app, and when each is the right answer',
          'The words a client or a senior developer will use, so you are not guessing in a meeting',
        ],
        practice:
          'You take a live Meerut business website, open the browser tools, and explain out loud what every request on the network tab is for.',
        forWho: [
          'Students starting from zero with no coding background',
          'Designers who want to understand what happens after the design is handed over',
          'Anyone who has watched tutorials and still cannot picture the whole system',
        ],
        tools: ['Chrome DevTools', 'A text editor', 'A real website to pull apart'],
        faq: [
          {
            q: 'Do I need to be good at maths to learn web development?',
            a: 'No. Front-end work is mostly structure, layout and logic you can reason about in plain language. Maths matters in a few specific areas you will not meet in this course.',
          },
        ],
      },
      {
        slug: 'html-and-css',
        name: 'HTML and CSS',
        title: 'HTML CSS Classes in Meerut | VSM Scholars',
        description:
          'Learn HTML and CSS properly in Meerut: semantic structure, modern layout with flexbox and grid, and pages that hold up on a real phone.',
        lead:
          'HTML and CSS are where most self-taught developers pick up habits that slow them down for years. This module gets the foundation right.',
        learn: [
          'Semantic HTML, and why the tag you choose changes how search engines and screen readers read the page',
          'The box model, spacing and typography \u2014 the three things that make a page look amateur or finished',
          'Flexbox and CSS grid, used the way production sites actually use them',
          'Working with a design: turning a Figma or Photoshop file into a page that matches it',
          'Writing CSS you can still read a month later',
        ],
        practice:
          'You rebuild a page from one of the agency\u2019s own client sites, from the design file, and it is reviewed against the original.',
        forWho: [
          'Anyone who finished the first module',
          'Graphic design students who want to build what they design',
        ],
        tools: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Figma handoff'],
        faq: [
          {
            q: 'Should I learn Bootstrap or Tailwind instead?',
            a: 'Later, and only after plain CSS makes sense. A framework hides the thing you need to understand, and every framework expects you to know what it is hiding.',
          },
        ],
      },
      {
        slug: 'javascript',
        name: 'JavaScript',
        title: 'JavaScript Classes in Meerut | VSM Scholars',
        description:
          'JavaScript classes in Meerut: the language fundamentals, working with the DOM, fetching data, and the patterns real client sites use.',
        lead:
          'This is the module where a page stops being a picture and starts responding to a person.',
        learn: [
          'Variables, functions, arrays and objects \u2014 the parts you will use every day, not the whole language at once',
          'The DOM: finding elements, changing them, and reacting to what a visitor does',
          'Events, forms and validation, including the things that go wrong on real forms',
          'Fetching data from an API and putting it on the page',
          'Reading an error message and working out what it is telling you',
        ],
        practice:
          'You build a working enquiry form and a small interactive component, then debug one that is deliberately broken.',
        forWho: [
          'Students who have HTML and CSS in hand',
          'Anyone who wants to move past static pages',
        ],
        tools: ['JavaScript (ES6+)', 'Browser DevTools', 'Fetch API'],
        faq: [
          {
            q: 'Is JavaScript the same as Java?',
            a: 'No, and the names are the only thing they share. JavaScript runs in the browser and is what this course teaches.',
          },
        ],
      },
      {
        slug: 'responsive-and-accessible',
        name: 'Responsive and accessible pages',
        title: 'Responsive Web Design Class in Meerut | VSM Scholars',
        description:
          'Build pages that work on a real phone and for real people: responsive layout, performance basics and accessibility that actually matters.',
        lead:
          'Most of your visitors are on a mid-range Android phone on a patchy connection. This module makes you build for them rather than for your laptop.',
        learn: [
          'Mobile-first layout, and why it is easier than shrinking a desktop design',
          'Images: sizes, formats and lazy loading, and what each one saves',
          'Accessibility basics \u2014 contrast, focus, alt text, keyboard use \u2014 and who they are for',
          'Testing on a real device instead of a browser window you dragged narrower',
          'The handful of performance checks worth running before anything ships',
        ],
        practice:
          'You take a page you built earlier, test it on a real phone, and fix what breaks.',
        forWho: ['Everyone on the course', 'Anyone whose sites look fine until someone opens them on a phone'],
        tools: ['Chrome DevTools device mode', 'Lighthouse', 'A real Android phone'],
        faq: [
          {
            q: 'Does accessibility help SEO?',
            a: 'Some of it overlaps \u2014 headings, alt text and semantic structure help both. But accessibility is worth doing for the people it serves, not only for search.',
          },
        ],
      },
      {
        slug: 'wordpress',
        name: 'WordPress and CMS work',
        title: 'WordPress Course in Meerut | VSM Scholars',
        description:
          'WordPress training in Meerut: themes, page builders, plugins, and handing a site over to a client who has to update it themselves.',
        lead:
          'A large share of the paid website work in Meerut is WordPress. This module is about doing it properly rather than dragging blocks until it looks right.',
        learn: [
          'Installing and setting up WordPress on real hosting, not a local sandbox',
          'Themes and page builders, and where each one stops being enough',
          'The plugins worth having and the ones that slow a site to a crawl',
          'Setting a site up so the client can edit it without breaking it',
          'Backups, updates and the basic security steps every live site needs',
        ],
        practice:
          'You build and hand over a small business site, including a short handover note written for a non-technical owner.',
        forWho: [
          'Students who want paid freelance work soonest',
          'Business owners who want to run their own site',
        ],
        tools: ['WordPress', 'Elementor', 'cPanel', 'Hosting and domains'],
        faq: [
          {
            q: 'Is WordPress still worth learning?',
            a: 'For the kind of client work common in this market, yes. It is what most small businesses already run, and most paid work is editing or rebuilding one of those sites.',
          },
        ],
      },
      {
        slug: 'hosting-and-deployment',
        name: 'Domains, hosting and deployment',
        title: 'Website Hosting and Deployment Class in Meerut | VSM Scholars',
        description:
          'Take a site from your laptop to a live domain: hosting, DNS, SSL, file uploads and the checks to run before you tell a client it is live.',
        lead:
          'Plenty of people can build a page and freeze at the point of putting it on the internet. This module removes that step as a problem.',
        learn: [
          'Domains and DNS in plain language, including why a change can take hours to show',
          'cPanel, file uploads and where a site actually lives on a server',
          'SSL, HTTPS and the redirects every site needs on day one',
          'Deploying from Git, and why that beats dragging files once a site is real',
          'The pre-launch checklist: 404 page, redirects, sitemap, analytics, mobile check',
        ],
        practice:
          'You put one of your own builds on a live domain and run the full launch checklist on it.',
        forWho: ['Everyone on the course', 'Freelancers who need to deliver, not just build'],
        tools: ['cPanel', 'DNS', 'Git', 'Vercel', 'SSL certificates'],
        faq: [
          {
            q: 'Do I need to buy a domain for the course?',
            a: 'Not necessarily. The institute provides a space to deploy to during the course. Buying your own is useful if you want the live site in your portfolio afterwards.',
          },
        ],
      },
      {
        slug: 'live-projects',
        name: 'Live projects and portfolio',
        title: 'Web Development Live Projects in Meerut | VSM Scholars',
        description:
          'The final module: build real websites for real briefs from the agency, and turn them into a portfolio you can send to anyone.',
        lead:
          'Everything before this was preparation. Here you build sites that go out to people who did not have to be nice about them.',
        learn: [
          'Taking a brief from a real client and asking the questions that stop rework later',
          'Scoping and quoting a small website honestly',
          'Working to a deadline with someone reviewing your work',
          'Writing a case study that shows the thinking, not just the screenshot',
          'Where to find freelance web work in this market, and how to talk about price',
        ],
        practice:
          'Live agency briefs from start to delivery, reviewed by developers doing the same work for paying clients.',
        forWho: ['Every student on the course, in the final stretch', 'Anyone who needs a portfolio that exists'],
        tools: ['The whole stack from this course', 'Agency delivery process'],
        faq: [
          {
            q: 'Will the work I do here be in my portfolio?',
            a: 'Yes, within whatever the client agreement allows. Where a live client site cannot be shown publicly, you build an equivalent piece you own outright.',
          },
        ],
      },
    ],
  },
  {
    slug: 'app-development',
    name: 'App Development',
    short: 'App Development',
    blurb:
      'Build and publish real Android apps with Flutter \u2014 screens, data, APIs and the Play Store, on live project briefs.',
    modules: [
      {
        slug: 'how-apps-work',
        name: 'How apps actually work',
        title: 'App Development Basics Class in Meerut | VSM Scholars',
        description:
          'The first module of the App Development course in Meerut: what an app is, where its data lives, and why apps are built differently from websites.',
        lead:
          'Before any code, you need a picture of where an app ends and a server begins. Everything later sits on that picture.',
        learn: [
          'What actually sits on the phone and what comes from a server every time',
          'Why an app must work on a bad connection, and what that changes in how it is built',
          'Native, cross-platform and web apps \u2014 what each costs and what each gives up',
          'App stores, permissions and why they say no',
          'Reading an app you already use and naming how it was probably built',
        ],
        practice:
          'You take an app on your own phone, map its screens and data, and present where you think each piece comes from.',
        forWho: [
          'Students starting from zero',
          'Web students who want to understand the difference',
          'Anyone with an app idea who wants to know what building it involves',
        ],
        tools: ['An Android phone', 'A notebook', 'An app you already use'],
        faq: [
          {
            q: 'Do I need a Mac to learn app development?',
            a: 'Not for this course. The work is Android-first and runs on Windows. Publishing to the iPhone App Store needs a Mac, and that is outside what this course covers.',
          },
        ],
      },
      {
        slug: 'designing-for-a-phone',
        name: 'Designing for a phone',
        title: 'Mobile App UI Design Class in Meerut | VSM Scholars',
        description:
          'Learn mobile UI: thumb reach, navigation patterns, states and the Material rules an Android user already expects.',
        lead:
          'An app that ignores what a phone user already knows feels broken, even when every feature works.',
        learn: [
          'Thumb reach, tap target size and why desktop layouts fail on a phone',
          'Navigation patterns \u2014 tabs, stacks, drawers \u2014 and when each is right',
          'The four states every screen needs: loading, empty, error, full',
          'Material Design conventions, and when breaking one is a mistake',
          'Turning a Figma screen into something a developer can actually build',
        ],
        practice:
          'You design the main screens of a small app in Figma, including every state, and defend the layout in review.',
        forWho: ['Everyone on the course', 'Graphic design students moving into product work'],
        tools: ['Figma', 'Material Design guidelines'],
        faq: [
          {
            q: 'Do I need to be a designer to build apps?',
            a: 'No, but you need to recognise a bad screen. This module is about judgement more than drawing skill.',
          },
        ],
      },
      {
        slug: 'flutter-basics',
        name: 'Flutter basics',
        title: 'Flutter Course in Meerut | VSM Scholars',
        description:
          'Flutter training in Meerut: Dart fundamentals, widgets, layout and building your first running Android screens.',
        lead:
          'Flutter is where the design becomes something you can hold in your hand. This is the first module where your work runs on a phone.',
        learn: [
          'Enough Dart to be productive \u2014 the parts you use daily, not the whole language',
          'Widgets, and why almost everything in Flutter is one',
          'Layout: rows, columns, stacks and the constraints that decide what fits',
          'Setting up the toolchain and getting a build onto a real device',
          'Reading Flutter\u2019s error output, which is long but usually tells you the answer',
        ],
        practice:
          'You build the screens you designed in the previous module and run them on your own phone.',
        forWho: ['Everyone on the course'],
        tools: ['Flutter', 'Dart', 'Android Studio', 'A real Android device'],
        faq: [
          {
            q: 'Why Flutter and not React Native or Kotlin?',
            a: 'Flutter gets a beginner to a running app on a real phone fastest, and one codebase covers Android and iOS. The concepts carry over if you move to something else later.',
          },
        ],
      },
      {
        slug: 'screens-state-navigation',
        name: 'Screens, state and navigation',
        title: 'Flutter State and Navigation Class in Meerut | VSM Scholars',
        description:
          'Make an app behave: moving between screens, holding state, passing data, and handling what happens when something fails.',
        lead:
          'This is the module where separate screens become an app that remembers what the user did.',
        learn: [
          'Navigating between screens and passing data without losing it',
          'State: what it is, where it should live, and the bugs that come from getting that wrong',
          'Forms, input validation and keyboard behaviour on a real device',
          'Loading and error states that tell the user something useful',
          'Keeping a growing project organised instead of one enormous file',
        ],
        practice:
          'You wire your screens into a working flow, including the paths where things go wrong.',
        forWho: ['Students who have Flutter basics in hand'],
        tools: ['Flutter', 'Dart', 'Provider or Riverpod'],
        faq: [
          {
            q: 'Which state management should I learn?',
            a: 'One, properly. The course uses a single approach end to end; switching between three while learning is what confuses people.',
          },
        ],
      },
      {
        slug: 'data-and-apis',
        name: 'Data, APIs and storage',
        title: 'App Data and API Integration Class in Meerut | VSM Scholars',
        description:
          'Connect an app to the outside world: REST APIs, JSON, authentication, local storage and working offline.',
        lead:
          'An app without data is a slideshow. This module connects yours to a real backend.',
        learn: [
          'REST APIs and JSON, and how to read documentation you have never seen before',
          'Calling an API from Flutter and putting the result on screen',
          'Login and tokens \u2014 what they are, and how to store them safely',
          'Saving data on the device so the app still opens with no signal',
          'What to do when a request fails, which on a phone is often',
        ],
        practice:
          'You connect your app to a live API, including the login flow and the offline case.',
        forWho: ['Everyone on the course', 'Web students who already know fetch and want the mobile version'],
        tools: ['REST APIs', 'JSON', 'Supabase or Firebase', 'Local storage'],
        faq: [
          {
            q: 'Do I need to learn backend development too?',
            a: 'Not for this course. You consume an API rather than build one. Enough backend is covered that you can talk to whoever does.',
          },
        ],
      },
      {
        slug: 'testing-and-publishing',
        name: 'Testing and publishing to the Play Store',
        title: 'Publish an App to Google Play \u2014 Class in Meerut | VSM Scholars',
        description:
          'Take an app from your laptop to the Play Store: testing on real devices, signing, store listing, and what gets a submission rejected.',
        lead:
          'Plenty of people build an app and never ship it. This module is the part nobody teaches.',
        learn: [
          'Testing on real devices, and the bugs an emulator never shows you',
          'App signing, build variants and release builds',
          'Preparing a store listing \u2014 icon, screenshots, description \u2014 that does not look abandoned',
          'The Play Store policies that get submissions rejected, including billing rules',
          'Shipping an update, and why the first one always needs to be quick',
        ],
        practice:
          'You take a build all the way to a release-ready state and run the full pre-submission checklist.',
        forWho: ['Everyone on the course, in the final stretch'],
        tools: ['Android Studio', 'Google Play Console', 'Real devices'],
        faq: [
          {
            q: 'Does the institute pay the Play Store developer fee?',
            a: 'Google charges a one-time developer registration fee for a personal account. The course covers the full process; whether you register your own account is your choice.',
          },
        ],
      },
      {
        slug: 'live-projects',
        name: 'Live projects and portfolio',
        title: 'App Development Live Projects in Meerut | VSM Scholars',
        description:
          'The final module: build a real app against a real brief, and turn it into a portfolio piece you can hand to anyone.',
        lead:
          'Here you build something with a user who is not you, and a deadline you did not set.',
        learn: [
          'Taking an app brief and cutting it down to what can actually ship',
          'Working in small reviewable pieces instead of one long build',
          'Handling feedback on work you are attached to',
          'Writing a case study that shows the decisions, not only the screens',
          'Where app work comes from in this market, and what it pays for',
        ],
        practice:
          'A live project brief from start to a running build, reviewed by people who ship client work.',
        forWho: ['Every student on the course, in the final stretch'],
        tools: ['The whole stack from this course', 'Agency delivery process'],
        faq: [
          {
            q: 'Will I have a published app at the end?',
            a: 'You will have a release-ready build and the full process behind it. Whether it goes on the store depends on the project and on review timelines outside the institute\u2019s control.',
          },
        ],
      },
    ],
  },
];
