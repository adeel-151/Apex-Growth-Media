/**
 * Structured content and domain data for the Apex Growth Media landing page.
 * Keeping copy and service lists centralized makes updates clean and consistent
 * across Navigation, Services, Process, Contact CTA, and Footer sections.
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
 * All 8 core services specified in the Apex Growth Media brief.
 * Icon identifiers map directly to Lucide React icons in Services.jsx.
 */
export const SERVICES = [
  {
    id: 'graphic-designing',
    number: '01',
    title: 'Graphic Designing',
    category: 'creative',
    icon: 'palette',
    summary:
      'Cohesive brand identities, campaign visuals, and high-impact digital assets that make your business unmistakable.',
    highlights: ['Brand Identity', 'Marketing Collateral'],
  },
  {
    id: 'video-editing',
    number: '02',
    title: 'Video Editing',
    category: 'creative',
    icon: 'film',
    summary:
      'Sharp narrative pacing, motion graphics, and platform-ready edits engineered to hold viewer attention.',
    highlights: ['Short-Form Reels', 'Brand Stories'],
  },
  {
    id: 'digital-marketing',
    number: '03',
    title: 'Digital Marketing',
    category: 'creative',
    icon: 'megaphone',
    summary:
      'Data-backed multichannel campaigns built to attract qualified audiences, boost engagement, and convert demand.',
    highlights: ['Paid & Organic', 'Conversion Funnels'],
  },
  {
    id: 'seo',
    number: '04',
    title: 'SEO',
    category: 'creative',
    icon: 'search',
    summary:
      'Technical audits, keyword architecture, and search optimization that drive sustainable organic visibility.',
    highlights: ['Technical SEO', 'Search Strategy'],
  },
  {
    id: 'app-development',
    number: '05',
    title: 'App Development',
    category: 'engineering',
    icon: 'smartphone',
    summary:
      'Fast, reliable mobile and cross-platform applications tailored for seamless daily customer experiences.',
    highlights: ['iOS & Android', 'Scalable APIs'],
  },
  {
    id: 'software-testing',
    number: '06',
    title: 'Software Testing',
    category: 'engineering',
    icon: 'shieldCheck',
    summary:
      'Rigorous functional, usability, and cross-device QA validation to ship dependable software with confidence.',
    highlights: ['Automated & Manual QA', 'Cross-Browser Audits'],
  },
  {
    id: 'ui-ux-designing',
    number: '07',
    title: 'UI/UX Designing',
    category: 'engineering',
    icon: 'layoutTemplate',
    summary:
      'User-centered wireframes, interactive prototypes, and accessible design systems that turn friction into flow.',
    highlights: ['Design Systems', 'User Journeys'],
  },
  {
    id: 'web-development',
    number: '08',
    title: 'Web Development',
    category: 'engineering',
    icon: 'code2',
    summary:
      'Modern, responsive, semantic web applications crafted for speed, accessibility, and measurable business growth.',
    highlights: ['Responsive Builds', 'Clean Architecture'],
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
