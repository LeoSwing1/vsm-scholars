/**
 * Search-intent and nearby-area pages.
 * Each entry becomes a page at /<slug>/ with its own copy, FAQ and schema.
 *
 * Same content rules as the rest of the site: no invented numbers, no published
 * fees, no job guarantee. Local pages say something genuinely different or they
 * do not get written.
 */
export const LOCALS = [
  {
    slug: 'graphic-design-course-in-meerut',
    kind: 'course',
    course: 'graphic-design',
    title: 'Graphic Design Course in Meerut | VSM Scholars',
    description:
      'Graphic design course in Meerut with Photoshop, Illustrator, Canva and branding, practised on live agency client work. Free demo class, weekday or weekend batches.',
    eyebrow: 'Graphic design · Meerut',
    h1: 'Graphic design course in Meerut',
    lead:
      'Learn design the way an agency does it: a brief comes in, you design, it goes out, a client reacts. Not fifty hours of tool tutorials.',
    intro: [
      'Most design courses teach software. You finish knowing where the buttons are and still freeze when someone says "make it look premium". The gap is judgement, and judgement only comes from doing the work and being corrected.',
      'At VSM Scholars you learn the tools properly — Photoshop, Illustrator and Canva — and then use them on creatives that go out on real client pages of VSM Marketing, the agency that runs this institute.',
    ],
    points: [
      'Photoshop for editing, retouching, compositing and ad creatives',
      'Illustrator for logos, icons and print-ready files a press will accept',
      'Canva for fast daily brand content, built on your own templates',
      'Branding: colour, type and guidelines, not just a logo',
      'Live client briefs with real deadlines and real revisions',
      'A portfolio of work that actually went out, which is what interviews ask for',
    ],
    sections: [
      {
        h2: 'Who joins this course',
        body: [
          'Students after 12th or during college who want a skill that pays while they study. Working people moving out of jobs with no future in them. Business owners tired of waiting on a designer for every small post. And self-taught designers whose work is close but keeps getting rejected.',
          'The batch is mixed on purpose. A shop owner asking "why does this look cheap" teaches the class more than another lecture would.',
        ],
      },
      {
        h2: 'Why learn it in Meerut rather than online',
        body: [
          'Recorded courses are cheap and most people never finish them. What stops you is not the information; it is that nobody is checking your work. Sitting in a room where a trainer looks at your file and tells you the kerning is wrong is a different experience from watching a video at 1.5x.',
          'The campus is at Aakansha Tower, Mangal Pandey Nagar, Meerut, open Monday to Saturday, 10 to 7. Come and sit in a class before you decide anything.',
        ],
      },
    ],
    faq: [
      {
        q: 'Do I need a laptop for the graphic design course?',
        a: 'Systems are available at the campus for class work. Your own laptop helps you practise at home — come and ask what specification is enough before you buy anything, so you do not overspend.',
      },
      {
        q: 'Can I join if I cannot draw?',
        a: 'Yes. Graphic design is arranging, choosing and deciding far more than it is drawing. Most of our students cannot sketch.',
      },
      {
        q: 'What are the fees for the graphic design course in Meerut?',
        a: 'Fees depend on the batch and there are flexible payment options. We share the full structure on WhatsApp or at your free demo class, where you can also see what you are paying for.',
      },
      {
        q: 'Is there a job guarantee?',
        a: 'No. We do not promise jobs and we would not trust an institute that does. What you get is live agency work, a real portfolio, interview preparation and references.',
      },
    ],
  },
  {
    slug: 'social-media-marketing-course-in-meerut',
    kind: 'module',
    course: 'digital-marketing',
    module: 'social-media-marketing',
    title: 'Social Media Marketing Course in Meerut | VSM Scholars',
    description:
      'Social media marketing training in Meerut: content planning, reels strategy, page growth, Meta ads and community management, practised on live client pages.',
    eyebrow: 'Social media marketing · Meerut',
    h1: 'Social media marketing course in Meerut',
    lead:
      'Running a brand page is a job, not a hobby. This is the part of our Digital Marketing course that teaches it properly.',
    intro: [
      'Everybody can post. Very few people can say why a brand should post that, this week, in that format, and what it should get back. That gap is the entire skill, and it is what local businesses actually pay for.',
      'You learn it as part of the Digital Marketing course, and you practise on live pages the agency manages — planning the month, designing the calendar, running the comments and reading what happened afterwards.',
    ],
    points: [
      'Content pillars and a monthly calendar a small team can keep up with',
      'Reels strategy: hooks, formats and why most brand reels lose people in two seconds',
      'Growing a page without buying followers, and why bought followers hurt reach',
      'Meta ads to put budget behind what is already working',
      'Community management: the enquiries hiding in comments and DMs',
      'Monthly reporting that shows more than likes',
    ],
    sections: [
      {
        h2: 'This is a module, not a separate course',
        body: [
          'Social media marketing is taught inside the Digital Marketing course, alongside SEO, Google Ads, Meta Ads and analytics. We keep it that way on purpose: a social media person who cannot read analytics or run an ad stays a junior for a long time.',
          'If you only want the social media part, come to the demo class and say so. We will tell you honestly whether the full course is worth it for your situation.',
        ],
      },
      {
        h2: 'What you practise on',
        body: [
          'Live client pages of VSM Marketing across retail, education, food and services in Meerut and Delhi NCR. Real audiences, real comments, real client opinions about what you posted.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I take only the social media module?',
        a: 'The course is taught as a whole, because the modules support each other. Come to the free demo and tell us what you need — we will give you a straight answer rather than a sales pitch.',
      },
      {
        q: 'Do I need to appear on camera?',
        a: 'No. Many brand pages run entirely on design, screen content and voiceover. If you do want to be on camera, we help with that too.',
      },
      {
        q: 'Will I learn to run ads as well?',
        a: 'Yes. Meta Ads and Google Ads are separate modules of the same course, which is what turns a page manager into a marketer.',
      },
    ],
  },
  {
    slug: 'photoshop-course-in-meerut',
    kind: 'module',
    course: 'graphic-design',
    module: 'photoshop',
    title: 'Photoshop Course in Meerut | VSM Scholars',
    description:
      'Adobe Photoshop training in Meerut: layers and masking, retouching, compositing, mockups and ad creatives, taught on real client work with a free demo class.',
    eyebrow: 'Adobe Photoshop · Meerut',
    h1: 'Photoshop course in Meerut',
    lead:
      'Photoshop is enormous and most of it you will never open. We teach the part that earns, until it is muscle memory.',
    intro: [
      'The usual Photoshop class walks through every menu and leaves you able to follow a tutorial but not able to produce work on a deadline. We go the other way: a small set of tools, used constantly, on creatives that go out.',
      'Photoshop is taught as part of the Graphic Design course, next to Illustrator, Canva and branding, because almost no real job needs only one of them.',
    ],
    points: [
      'Layers, masks and selections, done non-destructively so late changes do not mean starting again',
      'Retouching product and people photos without the plastic look',
      'Compositing a product into a scene so it does not look pasted',
      'Mockups that let a client see the design on a real bag, board or bottle',
      'Ad and social creatives at the right sizes, readable on a phone',
      'File handling an agency expects: naming, exporting and handover',
    ],
    sections: [
      {
        h2: 'Who this suits in Meerut',
        body: [
          'Students aiming for designer roles, freelancers who want to charge for retouching, and shop owners whose product photos are losing them sales online. A sellable product photo is often worth more to a small business than a month of posts.',
        ],
      },
      {
        h2: 'Photoshop or Canva?',
        body: [
          'Both, and we teach both. Canva is faster for routine daily content. Anything involving real photo work, print or a brand asset still needs Photoshop. Knowing which to open is part of the skill.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is there a separate Photoshop-only course?',
        a: 'Photoshop is a module of the Graphic Design course. We teach it inside that course because employers in this field hire people who can also handle vectors, branding and fast daily content.',
      },
      {
        q: 'Which Photoshop version do you teach?',
        a: 'The current Adobe Creative Cloud release. The habits we teach — masking, non-destructive edits, clean file handover — do not change between versions.',
      },
      {
        q: 'How long does it take to get good at Photoshop?',
        a: 'You will be useful within weeks and fast within months, provided you practise between classes. We will not pretend it happens in a weekend.',
      },
    ],
  },
  {
    slug: 'digital-marketing-course-fees-in-meerut',
    kind: 'fees',
    course: 'digital-marketing',
    title: 'Digital Marketing Course Fees in Meerut | VSM Scholars',
    description:
      'What a digital marketing course in Meerut should include before you compare fees: live projects, trainers who practise, batch size and real placement support.',
    eyebrow: 'Fees · Meerut',
    h1: 'Digital marketing course fees in Meerut',
    lead:
      'We do not publish a number on this page, and here is the honest reason why — plus exactly what to compare before you pay anyone, including us.',
    intro: [
      'Fees depend on the course, the batch you pick and the payment option you choose. A number on a web page without that context tells you nothing useful, and institutes that advertise one usually recover it elsewhere.',
      'So instead of a price tag, here is what actually decides whether a course is worth its fee. Use this list on us and on every other institute you are considering.',
    ],
    points: [
      'Who teaches: someone who runs live campaigns this month, or someone reading from a deck',
      'Whether you touch real client accounts, or only practice accounts with no money in them',
      'Batch size, and how much of a trainer you actually get',
      'What the certificate is worth without a portfolio behind it — usually very little',
      'Whether placement support means real introductions or a WhatsApp group of job links',
      'What is included: tools, materials, doubt sessions, repeat classes if you miss one',
    ],
    sections: [
      {
        h2: 'How to get our fee structure',
        body: [
          'WhatsApp us on +91 82795 74755 and ask, or book the free demo class and we will walk you through it in person. There is no cost or obligation for the demo, and nobody will chase you afterwards.',
          'You will get the full structure: course fee, what is included, duration, batch options and the payment options available.',
        ],
      },
      {
        h2: 'A word on cheap courses',
        body: [
          'A very low fee usually means a very large batch, a trainer who has never run a campaign, or both. The cost of a bad course is not the fee — it is the months you spend and the portfolio you do not have at the end.',
          'That does not make expensive automatically better either. Ask what the money buys. If an institute cannot answer that clearly, you have your answer.',
        ],
      },
    ],
    faq: [
      {
        q: 'Why are the fees not listed on the website?',
        a: 'Because the right number depends on the course and batch you choose, and a figure without that context misleads people. Ask us on WhatsApp and you will get the full structure the same day in working hours.',
      },
      {
        q: 'Are there instalment or payment options?',
        a: 'Yes, there are flexible payment options. We explain them at the demo class so you can plan properly.',
      },
      {
        q: 'Is the demo class really free?',
        a: 'Yes. You sit in one full class, meet the trainers, see the batch and the campus, and leave. No fee, no deposit.',
      },
      {
        q: 'Do you offer any discount?',
        a: 'Ask at the demo. We would rather discuss it face to face than advertise a discount on a page and build it into the price first.',
      },
    ],
  },
  {
    slug: 'best-digital-marketing-institute-in-meerut',
    kind: 'compare',
    course: 'digital-marketing',
    title: 'Best Digital Marketing Institute in Meerut: How to Choose',
    description:
      'Seven questions to ask any digital marketing institute in Meerut before you pay, and an honest account of where VSM Scholars fits and where it does not.',
    eyebrow: 'Choosing an institute · Meerut',
    h1: 'How to pick a digital marketing institute in Meerut',
    lead:
      'Every institute in this city calls itself the best, us included if we are not careful. Here are the questions that actually separate them.',
    intro: [
      'You are about to spend months and a real amount of money. The brochure will not tell you much — they all list the same modules. These questions will.',
      'Ask them at every institute you visit. Ask us too, at the free demo, and compare the answers rather than the brochures.',
    ],
    points: [
      'Who will actually teach me, and what campaigns are they running right now?',
      'Will I work on live client accounts, or only on dummy projects?',
      'How many students are in a batch?',
      'What exactly will I have to show at the end — show me a past student\u2019s portfolio',
      'What does your placement support mean, in specific terms?',
      'What happens if I miss classes — can I repeat them?',
      'What is not included in the fee?',
    ],
    sections: [
      {
        h2: 'Where VSM Scholars fits',
        body: [
          'We are the training arm of VSM Marketing, an agency running campaigns for brands across Meerut and Delhi NCR since 2021. That is the whole reason this institute exists and it is the one thing that is genuinely hard for others to copy: the live client work you practise on is our own.',
          'Trainers here run accounts the same week they teach them. When Google changes something, you hear it from someone it happened to.',
        ],
      },
      {
        h2: 'Where we are not the right choice',
        body: [
          'If you want a guaranteed job in writing, we are not your institute — we do not give that promise, and we think you should be careful with anyone who does.',
          'If you want a fully online recorded course you can watch at midnight, we are also not it. This is classroom training on a campus in Meerut, with weekday and weekend batches.',
          'If you want the cheapest option in the city, we will not win on that either.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is VSM Scholars the best digital marketing institute in Meerut?',
        a: 'That is not a claim we can honestly make about ourselves. Visit the free demo, ask the seven questions above here and elsewhere, and decide from the answers.',
      },
      {
        q: 'Do you provide placement?',
        a: 'We provide placement support: portfolio building, interview preparation, references and introductions through the agency network. There is no job guarantee and we never promise one.',
      },
      {
        q: 'Can I talk to past students?',
        a: 'Ask at the demo class. Meeting people who sat where you are sitting is a reasonable thing to want before paying.',
      },
    ],
  },
  {
    slug: 'digital-marketing-course-in-modipuram',
    kind: 'area',
    area: 'Modipuram',
    course: 'digital-marketing',
    title: 'Digital Marketing Course for Modipuram Students | Meerut',
    description:
      'Studying around Modipuram and want a digital marketing course in Meerut? Weekday and weekend batches, live agency projects, and a free demo class before you decide.',
    eyebrow: 'Modipuram · Meerut',
    h1: 'Digital marketing course for Modipuram students',
    lead:
      'If you are studying in the Modipuram belt, a skill that earns alongside your degree is worth more than another certificate that sits in a folder.',
    intro: [
      'College teaches you theory and gives you a marksheet. It does not give you something to show an employer in an interview. Digital marketing can, because the work is visible: campaigns you ran, pages you grew, reports you wrote.',
      'Our campus is in Mangal Pandey Nagar, Meerut, which most Modipuram students can reach without rearranging their week. Pick the batch that fits around your college timetable.',
    ],
    points: [
      'Weekday or weekend batches, so classes sit around college hours',
      'A skill you can freelance with while you are still studying',
      'Live client campaigns from VSM Marketing, not practice accounts',
      'A portfolio and case studies ready before your final year ends',
      'Free demo class first, so you lose nothing by coming to look',
    ],
    sections: [
      {
        h2: 'Why students start this before they graduate',
        body: [
          'The students who do well are usually the ones who started early. By the time placements arrive they have campaigns to talk about, not just a syllabus. Local businesses also hire part-time help for their pages, which is often a first paid project while you are still in college.',
        ],
      },
      {
        h2: 'Which batch to ask for',
        body: [
          'If your college hours are fixed, ask for the weekend batch when you book the demo. If you have gaps in the week, the weekday batch is usually the faster way through. Tell us your timetable at the demo and we will say which one actually fits.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can I do this along with my college course?',
        a: 'Yes, and most students here do. Pick the batch that fits your timetable and tell us about exam weeks in advance so classes can be adjusted.',
      },
      {
        q: 'Will I be able to earn while studying?',
        a: 'Many students take small freelance work once they are a few modules in — a local page, a small ad account. We cannot promise income, but the skill is one you can sell early.',
      },
      {
        q: 'Where exactly is the campus?',
        a: 'Aakansha Tower, 3rd Floor, Mangal Pandey Nagar, Meerut 250001. Monday to Saturday, 10 to 7. Call +91 82795 74755 before coming and we will keep a seat in a running class.',
      },
    ],
  },
  {
    slug: 'digital-marketing-course-in-partapur',
    kind: 'area',
    area: 'Partapur',
    course: 'digital-marketing',
    title: 'Digital Marketing Course for Partapur, Meerut | VSM Scholars',
    description:
      'Working near Partapur and want to move into digital marketing? Weekend and weekday batches in Meerut, live client campaigns, and a free demo class to judge it first.',
    eyebrow: 'Partapur · Meerut',
    h1: 'Digital marketing course for Partapur',
    lead:
      'Most people who come to us from the Partapur side are already working. The question is never interest — it is whether the timetable can be made to fit.',
    intro: [
      'Changing track while holding a job is harder than starting fresh, and it needs a format that respects your hours. The weekend batch exists for exactly this, and plenty of our students take it that way.',
      'What makes the switch work is not the certificate. It is finishing with campaigns you have actually run, so your first interview is a conversation about work rather than about intentions.',
    ],
    points: [
      'Weekend batch built for people already in a job',
      'Live client accounts from a working agency, so your practice has consequences',
      'Portfolio and case studies you can show at interviews',
      'Trainers who run these campaigns daily, not career teachers',
      'Free demo class before you commit any money or any Sunday',
    ],
    sections: [
      {
        h2: 'Switching careers without quitting first',
        body: [
          'We do not advise anyone to resign before they have something to show. Learn on weekends, build a portfolio, take small freelance work, and move when you have evidence. That path is slower and far safer than the one the ads promise.',
        ],
      },
      {
        h2: 'For business owners in the industrial belt',
        body: [
          'A good number of enquiries from this side are owners, not job seekers. If you run a business and want to understand what your agency is doing with your money — or run it yourself — say so at the demo. The course works for that too, and you will stop being sold to.',
        ],
      },
    ],
    faq: [
      {
        q: 'I work six days a week. Can I still do this?',
        a: 'Talk to us at the demo. Between weekend batches and flexible scheduling, something usually works out. If it genuinely does not, we will say so instead of taking your fee.',
      },
      {
        q: 'Will the course help my own business?',
        a: 'Yes, and that is a common reason people join. You will be able to run your own campaigns, or at minimum judge whether the agency you hired is doing anything useful.',
      },
      {
        q: 'What if I miss a class because of work?',
        a: 'Tell us in advance. Missed sessions can usually be covered with a repeat class or a doubt session — ask how this works at the demo so there are no surprises.',
      },
    ],
  },
  {
    slug: 'digital-marketing-course-in-muzaffarnagar',
    kind: 'area',
    area: 'Muzaffarnagar',
    course: 'digital-marketing',
    title: 'Digital Marketing Course for Muzaffarnagar Students | Meerut',
    description:
      'Travelling from Muzaffarnagar for a digital marketing course? Weekend batches in Meerut, live agency projects and a free demo class to judge the trainers first.',
    eyebrow: 'Muzaffarnagar · Meerut',
    h1: 'Digital marketing course for Muzaffarnagar students',
    lead:
      'If you are willing to travel to Meerut for this, make the travel count. Ask harder questions than a local student would.',
    intro: [
      'Students come to Meerut from Muzaffarnagar for the same reason they come for anything else: the options at home are limited and the ones here are worth the road. That is fair, but it also means your cost is higher than the fee alone.',
      'So before you commit, use the free demo class properly. Come once, sit through a full class, meet the trainer, look at the batch, and then decide.',
    ],
    points: [
      'Weekend batch, which usually suits anyone travelling in',
      'One free demo class before you commit to months of travel',
      'Live campaigns from a working agency, which is what you cannot get locally',
      'A portfolio that works whether you stay in the district or move to NCR',
      'Straight answers about fees and batches on WhatsApp, before you make the trip',
    ],
    sections: [
      {
        h2: 'Make the first visit do the work',
        body: [
          'WhatsApp us before you travel. Ask the fee structure, the batch days, the timings and what the current batch is working on. Then book the demo for a day you can reach comfortably.',
          'Nobody should be travelling between districts to find out basic information that could have been answered on a phone.',
        ],
      },
      {
        h2: 'Does the skill transfer back home?',
        body: [
          'Yes. Local businesses in every district need the same things: a Google listing that shows up, a page that posts, ads that do not waste money. Several students use the skill in their own district or family business instead of moving to NCR.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is there a weekend-only batch?',
        a: 'Yes. Ask for the weekend batch when you book the demo and mention you are travelling in, so timings are set sensibly.',
      },
      {
        q: 'Do you have a centre in Muzaffarnagar?',
        a: 'No. The campus is in Meerut at Aakansha Tower, Mangal Pandey Nagar. We would rather say that plainly than have you arrive somewhere that does not exist.',
      },
      {
        q: 'Can I get the fee details before travelling?',
        a: 'Yes. WhatsApp +91 82795 74755 and you will get the full structure in working hours, before you spend anything on the trip.',
      },
    ],
  },
  {
    slug: 'digital-marketing-course-in-baghpat',
    kind: 'area',
    area: 'Baghpat',
    course: 'digital-marketing',
    title: 'Digital Marketing Course for Baghpat Students | Meerut',
    description:
      'Choosing between local coaching in Baghpat and a digital marketing course in Meerut? Here is how to compare them honestly, plus a free demo class before you decide.',
    eyebrow: 'Baghpat · Meerut',
    h1: 'Digital marketing course for Baghpat students',
    lead:
      'The real question is not Meerut versus Baghpat. It is whether a course puts you on live work or leaves you watching slides.',
    intro: [
      'There are computer and coaching centres closer to home, and some of them are fine for the basics. Where they usually stop is live work: a centre with no clients cannot put you on client campaigns, however good the teacher is.',
      'That is the only reason to travel for this. If a local option can show you real campaigns and a real portfolio from past students, take it — it will cost you less in time.',
    ],
    points: [
      'Live client campaigns from VSM Marketing, which is what local coaching cannot offer',
      'Weekend batch for anyone travelling in',
      'Trainers running accounts the same week they teach them',
      'Portfolio and case studies, not only a completion certificate',
      'Free demo class, so the first visit costs you nothing but the journey',
    ],
    sections: [
      {
        h2: 'What to ask a local centre first',
        body: [
          'Ask whose campaigns you will work on. Ask to see a past student\u2019s portfolio. Ask who teaches and what they run. If the answers are solid, you have saved yourself months of travel and we have given you honest advice.',
          'If the answers are vague, you now know exactly what to compare us against.',
        ],
      },
      {
        h2: 'Using the skill in your own area',
        body: [
          'Shops, clinics, schools and traders in and around Baghpat need the same digital work as anywhere else, and most of them are not being served well. A student who can set up a Google Business Profile properly and run a clean ad campaign has local work available immediately.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is it worth travelling to Meerut for this?',
        a: 'Only if the local option cannot put you on live client work. We have said that plainly above because sending you on a pointless journey helps nobody.',
      },
      {
        q: 'Which batch suits someone travelling in?',
        a: 'Usually the weekend batch. Mention your travel when you book the demo and we will set timings that work.',
      },
      {
        q: 'How do I reach the campus?',
        a: 'Aakansha Tower, 3rd Floor, Mangal Pandey Nagar, Meerut 250001, open Monday to Saturday 10 to 7. Call +91 82795 74755 before you set out.',
      },
    ],
  },
];
