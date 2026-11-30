/**
 * Structured content and domain data for the Apex Growth Media landing page.
 * Keeping copy and service lists centralized makes updates clean and consistent
 * across Navigation, Services, Contact CTA, and Footer sections.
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

export const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Discover & Strategize',
    description:
      'We clarify your audience, creative direction, and technical requirements before writing a single line of code.',
  },
  {
    step: '02',
    title: 'Design & Engineer',
    description:
      'Visual creatives, UX architects, and developers collaborate in unified sprints for cohesive execution.',
  },
  {
    step: '03',
    title: 'Test, Launch & Scale',
    description:
      'Every deliverable passes thorough QA testing before launching into SEO and performance-driven growth campaigns.',
  },
]
