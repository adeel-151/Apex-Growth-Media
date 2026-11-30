/**
 * Structured content and domain data for the Apex Growth Media landing page
 * and dedicated Service Details pages.
 */

export const BRAND = {
  name: 'Apex Growth Media',
  tagline: 'Where Vision Becomes Digital',
  email: 'hello@apexgrowthmedia.com',
  responsePromise: 'Response within 24 hours',
  availability: 'Accepting New Projects',
}

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
]

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services', count: 8 },
  { id: 'creative', label: 'Creative & Growth', count: 4 },
  { id: 'engineering', label: 'Design & Engineering', count: 4 },
]

/**
 * All 8 core services specified in the Apex Growth Media brief,
 * enriched with curated web photography and detailed scope specs for the
 * Service Details page.
 */
export const SERVICES = [
  {
    id: 'graphic-designing',
    number: '01',
    title: 'Graphic Designing',
    category: 'creative',
    icon: 'palette',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/XDMB0IC7TX.jpg',
    imageAlt: 'Mechanical drafting pencil sketching on a dotted design pad',
    turnaround: '5–10 Business Days',
    summary:
      'Cohesive brand identities, campaign visuals, and high-impact digital assets that make your business unmistakable.',
    overview:
      'Strong visual identity builds instant credibility before a single word is read. We craft scalable logos, typography rules, social campaign kits, and print collateral designed to unify every customer touchpoint.',
    highlights: ['Brand Identity', 'Marketing Collateral', 'Vector Systems'],
    deliverables: [
      {
        title: 'Logo & Visual Marks',
        detail: 'Primary, secondary, and icon marks exported in SVG, PNG, and vector PDF.',
      },
      {
        title: 'Brand Guidelines Book',
        detail: 'Colour tokens, typography pairing, spacing rules, and misuse guardrails.',
      },
      {
        title: 'Social & Ad Creatives',
        detail: 'Modular campaign templates sized for feeds, stories, and display banners.',
      },
      {
        title: 'Print & Pitch Collateral',
        detail: 'Press-ready decks, brochures, business cards, and packaging assets.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Visual Audit & Moodboarding',
        detail: 'Define brand personality, positioning angles, and typographic tone.',
      },
      {
        step: '02',
        title: 'Concept Exploration',
        detail: 'Present distinct visual directions tested in real-world mockups.',
      },
      {
        step: '03',
        title: 'Systemization & Handoff',
        detail: 'Package final source files, brand book, and editable asset kits.',
      },
    ],
    idealFor: [
      'New ventures establishing an unmistakable brand identity from day one',
      'Growing companies unifying inconsistent marketing and social visuals',
      'Product launches needing cohesive decks, ads, and digital banners',
    ],
    faqs: [
      {
        question: 'Do we receive full editable source files?',
        answer:
          'Yes. Every completed branding and graphic design engagement includes clean vector files (SVG, PDF, AI/Figma) alongside web-ready exports.',
      },
      {
        question: 'How many concept revisions are included?',
        answer:
          'We include structured milestone feedback rounds after concept presentation and during final refinement so the finished visuals feel spot-on.',
      },
      {
        question: 'Can you match our existing brand colours and logo?',
        answer:
          'Absolutely. We can build fresh campaign assets strictly inside your existing palette and typography standards.',
      },
    ],
  },
  {
    id: 'video-editing',
    number: '02',
    title: 'Video Editing',
    category: 'creative',
    icon: 'film',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/LAYS8FQZWO.jpg',
    imageAlt: 'Studio DSLR cinema camera mounted on tripod for video production',
    turnaround: '3–7 Business Days',
    summary:
      'Sharp narrative pacing, motion graphics, and platform-ready edits engineered to hold viewer attention.',
    overview:
      'Modern audiences decide within the first three seconds whether to keep watching. We transform raw footage into crisp, story-driven brand films, reels, and product explainers enhanced with kinetic captions and sound design.',
    highlights: ['Short-Form Reels', 'Motion Graphics', 'Colour & Sound'],
    deliverables: [
      {
        title: 'Narrative & Pacing Cuts',
        detail: 'Tight storytelling structure optimized for retention and watch-time.',
      },
      {
        title: 'Motion Titles & Lower Thirds',
        detail: 'On-brand kinetic typography, callouts, and clean animated transitions.',
      },
      {
        title: 'Audio Mixing & Colour Grade',
        detail: 'Balanced dialogue levels, subtle SFX, and cohesive tonal grading.',
      },
      {
        title: 'Multi-Ratio Exports',
        detail: 'Delivered in 16:9 widescreen, 9:16 vertical, and 1:1 square formats.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Footage Review & Storyboard',
        detail: 'Select strongest takes, map narrative beats, and align hook timing.',
      },
      {
        step: '02',
        title: 'Rough Cut & Motion Pass',
        detail: 'Assemble pacing, B-roll layering, brand motion graphics, and captions.',
      },
      {
        step: '03',
        title: 'Master Grade & Format Export',
        detail: 'Finalize audio mix, colour balance, and platform-specific encodes.',
      },
    ],
    idealFor: [
      'Brands scaling high-retention vertical reels and product launch teasers',
      'Founders turning webinars or podcasts into crisp short-form clips',
      'Agencies and SaaS teams needing polished UI walkthrough demos',
    ],
    faqs: [
      {
        question: 'What footage formats can we send you?',
        answer:
          'You can upload raw camera files (MP4, MOV, ProRes, Log), screen recordings, or cloud drive folders—we handle transcoding and proxy workflows.',
      },
      {
        question: 'Are captions and branded motion templates included?',
        answer:
          'Yes. We craft reusable motion lower-thirds, kinetic captions, and intro/outro stingers matching your brand style.',
      },
      {
        question: 'Do you support ongoing monthly video batches?',
        answer:
          'Yes, many clients book recurring weekly or monthly editing sprints for consistent publishing cadence.',
      },
    ],
  },
  {
    id: 'digital-marketing',
    number: '03',
    title: 'Digital Marketing',
    category: 'creative',
    icon: 'megaphone',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/VKYWD8XTYJ.jpg',
    imageAlt: 'Creative social media marketing strategy tiles laid out on grid',
    turnaround: 'Ongoing / Monthly Sprints',
    summary:
      'Data-backed multichannel campaigns built to attract qualified audiences, boost engagement, and convert demand.',
    overview:
      'Visibility without conversion wastes budget. We connect sharp ad creatives, landing page messaging, and audience targeting into measurable growth funnels across search, social, and email channels.',
    highlights: ['Paid & Organic', 'Conversion Funnels', 'Campaign Analytics'],
    deliverables: [
      {
        title: 'Channel & Funnel Strategy',
        detail: 'Audience segmentation, messaging angles, and full-funnel campaign plan.',
      },
      {
        title: 'Ad Creative & Copywriting',
        detail: 'Scroll-stopping visuals and persuasive copy tailored per platform.',
      },
      {
        title: 'Campaign Setup & Tracking',
        detail: 'Pixel/UTM attribution, conversion events, and A/B audience testing.',
      },
      {
        title: 'Performance Reporting',
        detail: 'Clear weekly insights tracking CTR, CPA, ROAS, and next iterations.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Audience & Offer Alignment',
        detail: 'Identify high-intent segments, buyer objections, and funnel gaps.',
      },
      {
        step: '02',
        title: 'Creative Launch & Split Tests',
        detail: 'Deploy structured ad sets testing hooks, formats, and landing CTAs.',
      },
      {
        step: '03',
        title: 'Scale & Optimize ROI',
        detail: 'Shift spend toward top performers and refine landing conversion rates.',
      },
    ],
    idealFor: [
      'Businesses ready to generate consistent qualified leads online',
      'E-commerce and SaaS brands launching new products or seasonal offers',
      'Teams wanting creative production and ad execution under one roof',
    ],
    faqs: [
      {
        question: 'Do you create the ad visuals and copy yourselves?',
        answer:
          'Yes. Because our graphic designers, video editors, and marketers work together, every campaign includes custom visuals and ad copy.',
      },
      {
        question: 'How do we measure campaign success?',
        answer:
          'We configure clean UTM tracking and conversion events upfront and report transparent cost-per-lead and engagement metrics.',
      },
      {
        question: 'Can you optimize our landing page alongside ads?',
        answer:
          'Yes—combining Digital Marketing with our UI/UX and Web Development teams often lifts conversion rates significantly.',
      },
    ],
  },
  {
    id: 'seo',
    number: '04',
    title: 'SEO',
    category: 'creative',
    icon: 'search',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/89AZTB8E5H.jpg',
    imageAlt: 'Laptop showing website analytics traffic growth chart',
    turnaround: '2–4 Weeks Setup + Monthly',
    summary:
      'Technical audits, keyword architecture, and search optimization that drive sustainable organic visibility.',
    overview:
      'Paid traffic stops the moment spend pauses; strong organic search compounds month after month. We fix crawl bottlenecks, structure semantic content, and optimize page speed so search engines reward your site.',
    highlights: ['Technical SEO', 'Keyword Architecture', 'On-Page Optimization'],
    deliverables: [
      {
        title: 'Comprehensive Technical Audit',
        detail: 'Resolve crawl errors, broken links, redirect chains, and Core Web Vitals.',
      },
      {
        title: 'Keyword & Topic Mapping',
        detail: 'Search-intent blueprint mapping high-value queries to dedicated pages.',
      },
      {
        title: 'On-Page & Schema Markup',
        detail: 'Semantic HTML headings, structured JSON-LD data, and metadata polish.',
      },
      {
        title: 'Search Visibility Tracking',
        detail: 'Search Console indexing health, ranking movement, and organic growth.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Crawl & Competitor Audit',
        detail: 'Benchmark current indexing, speed bottlenecks, and keyword gaps.',
      },
      {
        step: '02',
        title: 'Technical & On-Page Fixes',
        detail: 'Implement semantic markup, internal linking, metadata, and schema.',
      },
      {
        step: '03',
        title: 'Content Authority Expansion',
        detail: 'Publish intent-focused pages and monitor organic impression gains.',
      },
    ],
    idealFor: [
      'Websites losing traffic due to slow performance or weak site structure',
      'Service businesses targeting local and national high-intent search queries',
      'New web builds wanting clean technical SEO baked in from launch',
    ],
    faqs: [
      {
        question: 'How soon do SEO improvements show results?',
        answer:
          'Technical indexing and speed fixes register within weeks, while competitive keyword rankings typically compound over 2–4 months.',
      },
      {
        question: 'Do you implement the code fixes directly?',
        answer:
          'Yes. Our SEO specialists collaborate directly with our web developers so technical fixes ship cleanly without waiting on external queues.',
      },
      {
        question: 'Is local SEO included?',
        answer:
          'Yes—we optimize local schema, location landing pages, and Google Business alignment when regional visibility matters.',
      },
    ],
  },
  {
    id: 'app-development',
    number: '05',
    title: 'App Development',
    category: 'engineering',
    icon: 'smartphone',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/XLCKX6HJKD.jpg',
    imageAlt: 'Smartphone displaying mobile application icons and interface',
    turnaround: '3–8 Weeks',
    summary:
      'Fast, reliable mobile and cross-platform applications tailored for seamless daily customer experiences.',
    overview:
      'Mobile users expect zero lag and effortless ergonomics. We engineer cross-platform iOS and Android applications backed by clean state management, secure APIs, and thorough device testing.',
    highlights: ['iOS & Android', 'Clean Architecture', 'API Integration'],
    deliverables: [
      {
        title: 'Cross-Platform Mobile App',
        detail: 'Smooth native-feel performance across iOS and Android devices.',
      },
      {
        title: 'Backend & API Integration',
        detail: 'Authentication, real-time sync, push notifications, and cloud storage.',
      },
      {
        title: 'Offline & Error Resilience',
        detail: 'Graceful network state handling, caching, and reliable validation.',
      },
      {
        title: 'App Store Readiness',
        detail: 'Store metadata, screenshots, build signing, and release checklist.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Architecture & API Planning',
        detail: 'Define data models, auth flows, offline rules, and core screens.',
      },
      {
        step: '02',
        title: 'Iterative Feature Sprints',
        detail: 'Build modular UI screens and wire live APIs with weekly TestFlight previews.',
      },
      {
        step: '03',
        title: 'Device QA & Store Launch',
        detail: 'Verify on physical iOS/Android viewports and prepare store submission.',
      },
    ],
    idealFor: [
      'Startups launching an MVP mobile app for iOS and Android simultaneously',
      'Existing web platforms expanding into dedicated customer companion apps',
      'Operations teams needing custom mobile tools with reliable sync',
    ],
    faqs: [
      {
        question: 'Can one codebase power both iOS and Android?',
        answer:
          'Yes. Using modern cross-platform stacks, we deliver unified iOS and Android builds faster while preserving native responsiveness.',
      },
      {
        question: 'Will we get regular preview builds during development?',
        answer:
          'Yes—you receive milestone builds throughout the sprint to test real flows on your own phone.',
      },
      {
        question: 'Do you help with App Store and Play Store publishing?',
        answer:
          'Yes, we assist with build signing, store compliance checks, and submission assets.',
      },
    ],
  },
  {
    id: 'software-testing',
    number: '06',
    title: 'Software Testing',
    category: 'engineering',
    icon: 'shieldCheck',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/NT1Q3GZVFI.jpg',
    imageAlt: 'Laptop screen displaying software testing and experiment validation code',
    turnaround: '3–10 Business Days',
    summary:
      'Rigorous functional, usability, and cross-device QA validation to ship dependable software with confidence.',
    overview:
      'One broken checkout flow or mobile layout glitch erodes hard-won user trust. Our QA engineers stress-test every route, form, edge case, and viewport so your releases ship rock-solid.',
    highlights: ['Manual & Automated QA', 'Cross-Browser Audits', 'Bug Reporting'],
    deliverables: [
      {
        title: 'Structured Test Plan & Cases',
        detail: 'Step-by-step functional test coverage across critical user journeys.',
      },
      {
        title: 'Cross-Device Matrix Audit',
        detail: 'Verification across desktop, tablet, mobile, and major browsers.',
      },
      {
        title: 'Actionable Bug Reports',
        detail: 'Clear reproduction steps, severity tags, console logs, and screenshots.',
      },
      {
        title: 'Regression Sign-Off',
        detail: 'Re-verification pass after fixes confirm zero unintended side effects.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Scope & Risk Mapping',
        detail: 'Identify high-impact user flows, auth boundaries, and form edge cases.',
      },
      {
        step: '02',
        title: 'Exploratory & Matrix Testing',
        detail: 'Execute functional, responsive, accessibility, and negative-input checks.',
      },
      {
        step: '03',
        title: 'Triage & Release Verification',
        detail: 'Collaborate with developers on fixes and sign off clean regression passes.',
      },
    ],
    idealFor: [
      'Product teams preparing a major launch or redesign release',
      'Web and mobile apps needing independent responsive and usability QA',
      'Founders wanting reliable automated regression safety nets',
    ],
    faqs: [
      {
        question: 'Can you test an existing app built by another team?',
        answer:
          'Yes. We regularly run independent QA audits on third-party web and mobile codebases and deliver clear fix tickets.',
      },
      {
        question: 'What devices and browsers do you cover?',
        answer:
          'We verify desktop, tablet, and mobile viewports across Chromium, Firefox, Safari/WebKit, plus keyboard and accessibility checks.',
      },
      {
        question: 'Do you re-test after bugs are resolved?',
        answer:
          'Yes—every QA cycle includes a dedicated verification pass once fixes are deployed.',
      },
    ],
  },
  {
    id: 'ui-ux-designing',
    number: '07',
    title: 'UI/UX Designing',
    category: 'engineering',
    icon: 'layoutTemplate',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/72RTRWFO25.jpg',
    imageAlt: 'Hand-sketched mobile UI wireframes alongside a smartphone prototype',
    turnaround: '1–3 Weeks',
    summary:
      'User-centered wireframes, interactive prototypes, and accessible design systems that turn friction into flow.',
    overview:
      'Great interfaces feel effortless because complexity has been thoughtfully organized behind the scenes. We design clean, accessible Figma systems and interactive prototypes built for real-world engineering handoff.',
    highlights: ['Design Systems', 'Clickable Prototypes', 'UX Architecture'],
    deliverables: [
      {
        title: 'User Flows & Wireframes',
        detail: 'Low-friction journeys eliminating guesswork across key actions.',
      },
      {
        title: 'High-Fidelity UI Screens',
        detail: 'Responsive desktop, tablet, and mobile layouts with crisp hierarchy.',
      },
      {
        title: 'Reusable Design System',
        detail: 'Tokenized colours, typography scales, buttons, states, and components.',
      },
      {
        title: 'Interactive Prototype',
        detail: 'Clickable flows ready for stakeholder review and user validation.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Journey Mapping & Wireframing',
        detail: 'Structure navigation, layout hierarchy, and core interaction states.',
      },
      {
        step: '02',
        title: 'Visual UI & Component Tokens',
        detail: 'Apply brand palette, contrast-checked typography, and modular cards.',
      },
      {
        step: '03',
        title: 'Prototype Review & Dev Handoff',
        detail: 'Deliver developer-ready Figma specs with responsive state notes.',
      },
    ],
    idealFor: [
      'SaaS products and web apps seeking higher activation and lower churn',
      'Businesses redesigning outdated interfaces for mobile usability',
      'Engineering teams needing clean, unambiguous component specs',
    ],
    faqs: [
      {
        question: 'Do you check accessibility contrast during UI design?',
        answer:
          'Yes—every palette pairing, focus ring, and typographic scale is designed against WCAG AA+ contrast standards.',
      },
      {
        question: 'Are mobile and tablet screens included?',
        answer:
          'Yes. We design responsive breakpoints alongside desktop views so layouts adapt gracefully.',
      },
      {
        question: 'Can your developers build directly from the Figma files?',
        answer:
          'Yes! Our UI/UX designers and web/app developers collaborate directly for pixel-faithful implementation.',
      },
    ],
  },
  {
    id: 'web-development',
    number: '08',
    title: 'Web Development',
    category: 'engineering',
    icon: 'code2',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/BRHQBEKMEW.jpg',
    imageAlt: 'Web developer workspace with laptop and eyeglasses',
    turnaround: '1–4 Weeks',
    summary:
      'Modern, responsive, semantic web applications crafted for speed, accessibility, and measurable business growth.',
    overview:
      'Your website is your highest-leverage storefront. Using modern React, semantic HTML5, and Tailwind CSS architecture, we build lightning-fast, responsive web applications ready to scale on Vercel, Netlify, or custom infrastructure.',
    highlights: ['Responsive Builds', 'Clean Semantic Code', 'Fast Performance'],
    deliverables: [
      {
        title: 'Responsive Frontend & Web App',
        detail: 'Fluid layouts engineered for mobile, tablet, and widescreen desktops.',
      },
      {
        title: 'Semantic & Accessible Markup',
        detail: 'Clean landmarks, keyboard navigation, ARIA attributes, and SEO tags.',
      },
      {
        title: 'Interactive UI & State Flows',
        detail: 'Smooth animations, dynamic filters, validated forms, and fast routing.',
      },
      {
        title: 'Deployment & Documentation',
        detail: 'Clean Git repository, linted codebase, and live hosting setup.',
      },
    ],
    workflowSteps: [
      {
        step: '01',
        title: 'Architecture & Component Plan',
        detail: 'Structure modular React components, routing, and Tailwind tokens.',
      },
      {
        step: '02',
        title: 'Clean Code & Interactivity',
        detail: 'Implement semantic markup, responsive grids, and subtle micro-motion.',
      },
      {
        step: '03',
        title: 'Build Audit & Live Launch',
        detail: 'Verify zero lint warnings, fast bundle size, and production deployment.',
      },
    ],
    idealFor: [
      'Brands needing a high-converting custom landing page or marketing site',
      'Startups building interactive React & Tailwind web applications',
      'Teams migrating legacy templates to fast, maintainable modern stacks',
    ],
    faqs: [
      {
        question: 'What stack do you use for modern web builds?',
        answer:
          'We specialize in semantic HTML5, modern CSS / Tailwind CSS, JavaScript, and React with Vite for ultra-fast load times and clean code quality.',
      },
      {
        question: 'Will my website look great on phones and tablets?',
        answer:
          'Yes. Every layout is built responsive-first across mobile, tablet, and desktop viewports.',
      },
      {
        question: 'Can you deploy the live link to Vercel, Netlify, or GitHub Pages?',
        answer:
          'Yes—we deliver clean Git repositories and production-ready builds configured for effortless live hosting.',
      },
    ],
  },
]

/**
 * Detailed 4-phase agency delivery roadmap driving the interactive Process section.
 */
export const PROCESS_PHASES = [
  {
    id: 'discover',
    step: '01',
    shortTitle: 'Discovery & Strategy',
    phaseTag: 'Phase 01 • Foundation',
    duration: 'Days 1–3',
    progress: 25,
    icon: 'compass',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/GVUWVKUHZE.jpg',
    imageAlt: 'Team collaborating around conference table with laptops during project discovery',
    headline: 'Clarify Your Vision, Audience & Technical Roadmap',
    summary:
      'Before a single pixel or line of code is created, we audit your market, map customer journeys, and lock down a transparent execution plan. Every stakeholder knows the exact milestones, priorities, and KPIs from day one.',
    deliverables: [
      {
        title: 'Brand & Market Audit',
        detail: 'Positioning analysis, competitor benchmarks, and audience insights.',
      },
      {
        title: 'Technical & SEO Architecture',
        detail: 'Information hierarchy, keyword mapping, and platform stack selection.',
      },
      {
        title: 'Sprint Scope & Timeline',
        detail: 'Clear milestone calendar with transparent deliverables and sign-offs.',
      },
    ],
    servicesInvolved: ['Digital Marketing', 'SEO', 'UI/UX Designing'],
    clientOutcome: 'Approved Strategy Blueprint & Sprint Plan',
  },
  {
    id: 'design',
    step: '02',
    shortTitle: 'Creative & UI/UX',
    phaseTag: 'Phase 02 • Visual Systems',
    duration: 'Days 4–9',
    progress: 50,
    icon: 'penTool',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/42H3JH8QI5.jpg',
    imageAlt: 'Designer working on laptop over wireframe blueprints and smartphone mockup',
    headline: 'Craft Visual Identity, Motion Stories & User Flows',
    summary:
      'Our graphic designers, video editors, and UI/UX architects work side by side so your visual brand and digital product feel unmistakably unified. You review clickable prototypes and creative cuts early before engineering begins.',
    deliverables: [
      {
        title: 'Brand Visuals & Asset Kit',
        detail: 'Cohesive typography, graphics, and campaign-ready creative templates.',
      },
      {
        title: 'Interactive UI/UX Prototypes',
        detail: 'High-fidelity responsive wireframes, component tokens, and user flows.',
      },
      {
        title: 'Motion & Video Cuts',
        detail: 'Storyboards, pacing edits, and brand video assets for launch campaigns.',
      },
    ],
    servicesInvolved: ['Graphic Designing', 'Video Editing', 'UI/UX Designing'],
    clientOutcome: 'Signed-Off Prototype & Creative Direction',
  },
  {
    id: 'build',
    step: '03',
    shortTitle: 'Engineering & QA',
    phaseTag: 'Phase 03 • Build & Verify',
    duration: 'Days 10–18',
    progress: 75,
    icon: 'code2',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/BKWZJHXR57.jpg',
    imageAlt: 'Clean frontend and application source code displayed on developer monitor',
    headline: 'Clean Semantic Code Validated Across Every Device',
    summary:
      'Developers translate approved designs into fast, maintainable web and mobile builds while QA engineers run structured functional, responsive, and cross-browser testing in parallel—catching edge cases before launch.',
    deliverables: [
      {
        title: 'Responsive Web & App Build',
        detail: 'Accessible semantic markup, modular components, and smooth interactions.',
      },
      {
        title: 'Comprehensive Software Testing',
        detail: 'Cross-device responsiveness, form validation, and edge-case QA checks.',
      },
      {
        title: 'Speed & Core Vitals Optimization',
        detail: 'Asset optimization, clean bundling, and lighthouse performance tuning.',
      },
    ],
    servicesInvolved: ['Web Development', 'App Development', 'Software Testing'],
    clientOutcome: 'Production-Ready, Zero-Defect Build',
  },
  {
    id: 'launch',
    step: '04',
    shortTitle: 'Launch & Scale',
    phaseTag: 'Phase 04 • Growth Engine',
    duration: 'Launch & Beyond',
    progress: 100,
    icon: 'rocket',
    image: 'https://cdn.stocksnap.io/img-thumbs/960w/JVSII4KCCK.jpg',
    imageAlt: 'Laptop and mobile device showing upward SEO and traffic analytics growth',
    headline: 'Go Live with Search Authority & Measurable Momentum',
    summary:
      'Launch is the starting line. We handle smooth deployment, technical SEO indexing, and full-funnel marketing activation—continuously refining campaigns and product metrics so your vision compounds into long-term growth.',
    deliverables: [
      {
        title: 'Zero-Downtime Deployment',
        detail: 'Production release, analytics verification, and post-launch monitoring.',
      },
      {
        title: 'Technical SEO Activation',
        detail: 'Metadata, semantic indexing, search console tracking, and crawl health.',
      },
      {
        title: 'Multichannel Growth Campaigns',
        detail: 'Targeted paid and organic creatives driving qualified conversions.',
      },
    ],
    servicesInvolved: ['SEO', 'Digital Marketing', 'Web Development'],
    clientOutcome: 'Live Product + Compounding Organic & Paid Growth',
  },
]
