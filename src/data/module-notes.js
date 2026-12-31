/* Per-module teaching notes. Keyed "course-slug/module-slug".
   stuck      — where students genuinely lose time in this module
   checkpoint — what must be true before the batch moves on       */
export const MODULE_NOTES = {

/* ---------------- DIGITAL MARKETING ---------------- */
'digital-marketing/advanced-ai-tools': {
  stuck: 'Students arrive able to get an answer out of a model and leave having to judge one. The hard week is the one where a confident, well-written, completely wrong output goes into a draft and nobody catches it until review. Prompting is learned in a day; verifying is the module.',
  checkpoint: 'You can produce a full client asset set with these tools and then defend every factual claim in it, having found at least one thing the model invented.'
},
'digital-marketing/website-design': {
  stuck: 'The build is not what stalls people — the structure is. Students want to start placing sections before deciding what the page is for, and then cannot say why anything is where it is. The second sticking point is the phone: a layout that looks right on a laptop and falls apart at 360px.',
  checkpoint: 'You can take a brief, write the page plan before opening the builder, and ship a site that loads fast and takes an enquiry on a mid-range phone.'
},
'digital-marketing/ecommerce': {
  stuck: 'Setting up a store is clicking. Understanding unit economics is not, and that is where students stall: working out what an order actually costs once the gateway fee, the shipping and the returns are counted, and realising a product they liked cannot make money.',
  checkpoint: 'You can set up a store with live payments in test mode and state what one order costs you and what it earns.'
},
'digital-marketing/advanced-canva': {
  stuck: 'Students make good one-off designs and never make a system. The week that matters is the one where somebody else has to use your templates without asking you anything — that is when sloppy naming and unlocked brand kits show up.',
  checkpoint: 'Another student can produce a week of on-brand assets from your templates with no help from you.'
},
'digital-marketing/affiliate-marketing': {
  stuck: 'The honest timeline is what people struggle with. Affiliate work pays nothing for months, and students who came for quick income drift away in week three. The ones who stay treat it as SEO with a commission attached, which is what it is.',
  checkpoint: 'You have a live affiliate page with tracking in place and can say which content on it earned, rather than how much traffic it had.'
},
'digital-marketing/email-marketing': {
  stuck: 'Deliverability. Everyone can write a campaign; far fewer can work out why it landed in spam. SPF, DKIM and DMARC are the part students skip and the part that decides whether any of the rest mattered.',
  checkpoint: 'You can set up sending on a fresh domain, prove it authenticates, and build a sequence that runs without you touching it.'
},
'digital-marketing/google-business-profile': {
  stuck: 'This one is easy to learn and easy to do badly. Students fill in the obvious fields, skip categories and services, and then wonder why a competitor with worse photos ranks above them. Review handling is the other half nobody practises until a bad one arrives.',
  checkpoint: 'You can audit a live profile against every ranking signal in your control and show movement in calls or direction requests.'
},
'digital-marketing/local-seo': {
  stuck: 'Citations are tedious and students rush them, which is exactly where the damage is — one wrong phone number across directories undoes the rest. The other trap is building location pages by find-and-replace, which Google treats as the thin content it is.',
  checkpoint: 'You can run a full local audit on a Meerut business, fix NAP consistency across directories, and report on calls rather than positions.'
},
'digital-marketing/result-oriented-campaigns': {
  stuck: 'Tracking is the module. Students want to launch and then add conversion tracking afterwards, and lose the data that would have told them anything. The harder week is the one where a campaign fails and they have to say so to a client in plain words rather than hiding behind impressions.',
  checkpoint: 'You can run a live campaign to a stated cost per lead, and present a report that says honestly what worked, what did not, and what you would change.'
},
'digital-marketing/seo': {
  stuck: 'Keyword research feels productive and is where students hide. Pulling a list of 400 keywords is easy; deciding which twelve a small shop can realistically rank for, and admitting the rest are not worth writing, is the actual skill. The other sticking point is patience — SEO shows nothing for weeks, which is hard after the instant feedback of ads.',
  checkpoint: 'You can audit a live site, find the three things holding it back, and say in plain words what you would change first and why that one before the others.'
},
'digital-marketing/google-ads': {
  stuck: 'Match types. Every batch loses a week to broad match quietly eating budget on searches nobody wanted, and the lesson only lands when it happens on a real account with real money. The second trap is optimising a campaign that was never going to work because the landing page was the problem.',
  checkpoint: 'You can build a search campaign from scratch, explain every setting you chose, and look at a week of its search terms and say what to cut.'
},
'digital-marketing/meta-ads': {
  stuck: 'Students want to blame targeting. Nine times out of ten it is the creative, and proving that to yourself takes a few rounds of changing the audience, seeing nothing move, then changing the hook and watching it move. Attribution is the other hard part — understanding why the platform claims more sales than the shop actually got.',
  checkpoint: 'You can read a campaign and separate creative problems from targeting problems from offer problems, and say which one you would fix first with the budget available.'
},

/* ---------------- GRAPHIC DESIGN ---------------- */
'graphic-design/design-basics': {
  stuck: 'This module looks like theory and gets treated as a warm-up. It is the opposite: hierarchy and spacing are what separate a design that works from one that is merely busy, and students who skip ahead to Photoshop spend the rest of the course wondering why their work looks amateur without being able to name the reason.',
  checkpoint: 'You can look at a weak design and name what is wrong with it — spacing, hierarchy, contrast, alignment — instead of saying it just does not look nice.'
},
'graphic-design/photoshop': {
  stuck: 'Students learn twenty tools and use four. The tempting route is collecting techniques from tutorials; the useful route is doing one brief well with layers, masks and type, cleanly enough that somebody else could open the file and work in it.',
  checkpoint: 'You can take a messy brief to a finished, print-ready and web-ready file, with layers named and organised well enough to hand over.'
},
'graphic-design/illustrator': {
  stuck: 'Vector thinking is genuinely a different way of seeing, and the pen tool humbles everybody for about a week. The other trap is designing a logo at one size and discovering it falls apart on a visiting card and a hoarding.',
  checkpoint: 'You can draw a clean logo in vector, and show it working at visiting-card size and at hoarding size without redrawing it.'
},
'graphic-design/canva': {
  stuck: 'Two opposite mistakes. Some students look down on Canva and lose hours in Photoshop on work that paid for twenty minutes. Others lean on templates until everything they make looks like everybody else. The module is about knowing which job wants which tool.',
  checkpoint: 'You can produce a week of on-brand social creatives at speed, and say honestly which of them should have been built properly instead.'
},
'graphic-design/branding': {
  stuck: 'A logo is not a brand, and that takes a while to believe. Students design a mark they love and then cannot build a usable system around it — no type scale, no colour rules, no idea what happens when somebody else makes the next post.',
  checkpoint: 'You can hand somebody a brand sheet — logo, colours, type, spacing, do and do not — and they can make something on-brand without asking you a question.'
},
'graphic-design/social-media-creatives': {
  stuck: 'Designing for a phone held at arm\'s length is not the same as designing on a 24-inch monitor. Almost every first draft is too detailed and the text is too small, and the fix is to check every design on a phone before it is sent, not after.',
  checkpoint: 'Your creatives read in under a second on a phone, hold the brand, and still make sense when the caption is not there.'
},
'graphic-design/live-projects': {
  stuck: 'Client feedback that contradicts itself. "Make it pop, but keep it minimal." Learning to translate that into a question you can actually answer is most of the job, and it cannot be practised on imaginary briefs.',
  checkpoint: 'You have shipped work that went out under a client\'s name, survived a revision round, and belongs in a portfolio you would show.'
},

/* ---------------- VIDEO EDITING ---------------- */
'video-editing/premiere-pro': {
  stuck: 'Not the software — the file management. Students lose a day to missing media, projects that will not open on another machine, and footage spread across a desktop. The editing is learnable in a fortnight; working tidily is a habit that has to be forced early.',
  checkpoint: 'You can take a card of raw footage to a finished cut, with the project organised well enough that somebody else can open it next week.'
},
'video-editing/reels-and-shorts': {
  stuck: 'Students cut what they find interesting rather than what holds a stranger for three seconds. Watching your own edit with the sound off, on a phone, and being honest about where you would have scrolled, is the exercise nobody enjoys and everybody needs.',
  checkpoint: 'Your first three seconds earn the next three, and you can say what each cut is doing instead of saying it felt right.'
},
'video-editing/storytelling': {
  stuck: 'Hardest module in the course and the one with the least clicking. Sequencing shots so a stranger feels something cannot be solved with an effect, and students who have been rewarded for fast cuts find the slower craft genuinely difficult.',
  checkpoint: 'You can take the same footage and cut it two ways that land differently, and explain what changed and why.'
},
'video-editing/motion-basics': {
  stuck: 'Motion is where taste shows up fastest. Everything can be animated, so first attempts animate everything — text flying from every direction. Learning which three elements should move, and how little movement is enough, takes restraint rather than skill.',
  checkpoint: 'You can build titles and lower thirds that look intentional, sit on-brand, and do not announce themselves.'
},
'video-editing/audio': {
  stuck: 'The invisible module. Students obsess over the picture and ship edits with harsh dialogue, music drowning the voice, and jumps in level between cuts. Audiences forgive bad video and never forgive bad audio, and you can only hear it once somebody points it out.',
  checkpoint: 'Your dialogue is clear and level, music sits under it, and the edit sounds the same on a phone speaker, headphones and a laptop.'
},
'video-editing/export-and-delivery': {
  stuck: 'This looks like the last and easiest step and is where real deadlines are missed. Wrong codec, wrong aspect, a file too heavy for WhatsApp, the client\'s logo cropped by the platform\'s safe area. Each mistake costs a re-export at the worst moment.',
  checkpoint: 'You can deliver the same cut correctly for Reels, YouTube and WhatsApp without re-editing, and nothing important gets cropped.'
},
'video-editing/live-projects': {
  stuck: 'Shooting to a brief rather than shooting what looks nice. On a real shoot you have one hour, a shop that is still serving customers, and a list of shots you actually need — and you find out on the edit what you forgot to get.',
  checkpoint: 'You have shot and cut work that went out for a client, and your shot list now survives contact with a real location.'
},

/* ---------------- WEB DEVELOPMENT ---------------- */
'web-development/how-the-web-works': {
  stuck: 'Students want to start writing code and this module has none. But every later bug — the site works on my laptop and not on the client\'s phone, the change is live but not showing — resolves back to what is in this week. Skipping it means debugging blind for three months.',
  checkpoint: 'You can explain what happens between typing a URL and seeing the page, and use that to explain why a broken site is broken.'
},
'web-development/html-and-css': {
  stuck: 'Layout. Centring things, columns that collapse, the gap nobody asked for. Most students fight CSS element by element until they understand the box model and flow properly, at which point layout becomes almost boring. Getting to that point takes a frustrating fortnight.',
  checkpoint: 'You can build any layout you are shown, in clean markup, without hunting for a code snippet to paste.'
},
'web-development/javascript': {
  stuck: 'The step up in difficulty is real, and this is where a batch spreads out. Logic that has to be reasoned through rather than copied is a new kind of work for most students. Asking for help early is the difference; the ones who go quiet for a week are the ones who fall behind.',
  checkpoint: 'You can add real behaviour to a page — a form that validates, content that loads, something that reacts — and debug it yourself when it breaks.'
},
'web-development/responsive-and-accessible': {
  stuck: 'Treating mobile as an afterthought. A desktop design squeezed small is not responsive, and students only learn this when they test on an actual phone instead of a resized browser window. Accessibility gets skipped until somebody points out the client\'s own father cannot read the contact number.',
  checkpoint: 'Your pages work from a 320px phone to a wide monitor, are keyboard-navigable, and pass a contrast check without you removing anything.'
},
'web-development/wordpress': {
  stuck: 'Plugins. The instinct is to install one for every problem, and the result is a slow, fragile site that nobody can update. Learning what a theme and a plugin actually do — and solving things without reaching for another one — is the point of the module.',
  checkpoint: 'You can build a client site on WordPress that a non-technical owner can update, and it still loads quickly on a mobile connection.'
},
'web-development/hosting-and-deployment': {
  stuck: 'The gap between "it works locally" and "it is live" is where students discover DNS, SSL and caching the hard way, usually on a day it needed to be up. Domain transfers and nameservers cause more panic than any code in this course.',
  checkpoint: 'You can take a finished site to a live domain with HTTPS working, and fix it yourself when the DNS has not propagated.'
},
'web-development/live-projects': {
  stuck: 'Content. The build is rarely the blocker; waiting for the client\'s photos, text and approvals is. Learning to launch with real structure and placeholder discipline, rather than stalling, is a professional skill in itself.',
  checkpoint: 'You have a live site with your name on the work — real domain, real client, real content — that you can open in an interview.'
},

/* ---------------- APP DEVELOPMENT ---------------- */
'app-development/how-apps-work': {
  stuck: 'Students who have built websites assume an app is a website in a box. It is not: the phone keeps its own state, the connection drops, and the store decides whether you ship. Unlearning the website model takes longer than learning the app one.',
  checkpoint: 'You can take an app on your own phone and map what lives on the device, what comes from a server, and what happens to it on a weak connection.'
},
'app-development/designing-for-a-phone': {
  stuck: 'Designing with a mouse for something used with a thumb. First layouts put the important button where a thumb cannot reach, make tap targets too small, and ignore what happens when the keyboard covers half the screen.',
  checkpoint: 'You can lay out a screen that works one-handed, with reachable targets, and that does not break when the keyboard opens or the text is longer than you planned.'
},
'app-development/flutter-basics': {
  stuck: 'Widget trees nest fast, and early code turns into a wall of brackets nobody can read a week later. The habit of pulling a screen apart into small pieces has to be built deliberately, because it feels slower right up until it saves you.',
  checkpoint: 'You can build a multi-screen app from scratch, with your widgets split sensibly enough that you can find and change one thing.'
},
'app-development/screens-state-navigation': {
  stuck: 'State is the hardest idea in the course. Everything works until two screens need the same data and disagree about it — then bugs appear that have nothing to do with the code you just wrote. Most students need this explained twice, and that is normal.',
  checkpoint: 'You can move data around an app without screens falling out of step, and explain where each piece of state lives and why there.'
},
'app-development/data-and-apis': {
  stuck: 'The happy path is quick to build. What takes the time is everything else: no network, a slow server, a response in a different shape than expected, a user tapping twice. Writing for the failure cases is the difference between a demo and an app.',
  checkpoint: 'Your app loads real data, saves what it should on the device, and behaves sensibly with no signal — loading, empty and error states included.'
},
'app-development/testing-and-publishing': {
  stuck: 'The store is slower and fussier than anybody expects. Signing keys, permissions you must justify, a privacy policy, screenshots at the right sizes, and a review that can come back with a line of feedback and a week\'s delay. None of it is hard; all of it is new.',
  checkpoint: 'You can take a finished build through signing, testing and a store listing, and read a rejection without panicking.'
},
'app-development/live-projects': {
  stuck: 'Scope. A real brief always wants more than the time allows, and the skill is cutting it to something that ships and works rather than something half-built across six features.',
  checkpoint: 'You have an app that runs on a real phone, does one job properly, and you can hand somebody the device and let them use it.'
},
};
