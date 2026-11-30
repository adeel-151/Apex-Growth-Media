import {
  ArrowRight,
  Code2,
  Film,
  Layers,
  Megaphone,
  Palette,
  Smartphone,
  Star,
  TrendingUp,
} from 'lucide-react'
import heroPortrait from '../assets/hero-centerpiece.jpg'
import { BRAND } from '../data/services'
import { BrandLogo } from './BrandLogo'

const STUDIO_STREAM = [
  { label: 'Graphic Designing & Video Editing', active: true, opacity: 'text-brand-black/90' },
  { label: 'Digital Marketing & SEO', active: false, opacity: 'text-brand-black/70' },
  { label: 'UI/UX Designing Systems', active: false, opacity: 'text-brand-black/55' },
  { label: 'Web & App Development', active: false, opacity: 'text-brand-black/40' },
  { label: 'End-to-End Software Testing', active: false, opacity: 'text-brand-black/28' },
]

const HERO_PILLARS = [
  {
    title: 'Graphic & Video',
    category: 'creative',
    icon: Palette,
  },
  {
    title: 'Marketing & SEO',
    category: 'creative',
    icon: Megaphone,
  },
  {
    title: 'UI/UX & Web Dev',
    category: 'engineering',
    icon: Code2,
  },
  {
    title: 'Apps & Testing',
    category: 'engineering',
    icon: Smartphone,
  },
]

const BADGE_ICONS = [
  { Icon: Palette, bg: 'bg-brand-black text-brand-teal' },
  { Icon: Film, bg: 'bg-brand-teal text-brand-black' },
  { Icon: Code2, bg: 'bg-brand-black text-brand-grey' },
  { Icon: Layers, bg: 'bg-brand-grey text-brand-black' },
]

/**
 * Hero Section
 *
 * Three-column editorial hero composition featuring:
 *  - Left: Brand pill badge, "Where Vision Becomes Digital" headline,
 *    dual-tone capsule CTA, and studio capability proof row.
 *  - Center: Monochrome-and-teal studio portrait seamlessly blended into #E9E9E9.
 *  - Right: Floating studio activity card with progressive service list,
 *    core metrics card, and editorial positioning statement.
 *  - Bottom: Centered capability strip linking directly into filtered Services.
 */
export function Hero({ onExploreCategory }) {
  const handlePillarJump = (categoryId) => {
    onExploreCategory(categoryId)
    const servicesEl = document.getElementById('services')
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-brand-grey pt-4 pb-10 sm:pt-6 sm:pb-12 lg:pt-5 lg:pb-10"
    >
      {/* Ultra-subtle radial depth wash using only brand black at very low opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_35%,rgba(35,31,32,0.045)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main 3-Column Editorial Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN: Pill Eyebrow, Tagline H1, Capsule CTA, Proof Row */}
          <div className="relative z-10 lg:col-span-4">
            {/* Two-part Brand Pill Tag */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-black/10 bg-brand-grey p-1 pr-3.5 shadow-[0_6px_18px_-8px_rgba(35,31,32,0.16)]">
              <span className="rounded-full bg-brand-teal px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-brand-black uppercase">
                AGM
              </span>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-brand-black/70 uppercase">
                {BRAND.name}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-4xl leading-[1.05] font-medium tracking-[-0.035em] text-brand-black sm:text-5xl xl:text-[3.2rem]"
            >
              Where Vision Becomes{' '}
              <span className="relative z-10 inline-block font-semibold">
                Digital
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-2.5 bg-brand-teal/65 sm:h-3"
                />
              </span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-black/75 sm:text-[15px]">
              Creative storytelling, performance marketing, intuitive UI/UX, and
              reliable web &amp; mobile engineering—built together under one roof.
            </p>

            {/* Primary Dual-Tone Capsule CTA + Secondary Link */}
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3.5 rounded-full bg-brand-black py-1.5 pr-1.5 pl-6 text-sm font-medium text-brand-grey shadow-[0_14px_28px_-10px_rgba(35,31,32,0.42)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start a Project</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-teal text-brand-black transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#services"
                className="text-sm font-medium text-brand-black/75 underline decoration-brand-black/30 underline-offset-4 transition-colors hover:text-brand-black hover:decoration-brand-teal"
              >
                Explore Services
              </a>
            </div>

            {/* Bottom-Left Studio Proof Row */}
            <div className="mt-6 flex items-center gap-3.5">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {BADGE_ICONS.map(({ Icon, bg }, index) => (
                  <span
                    key={index}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-brand-grey shadow-sm ${bg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                ))}
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-brand-teal text-brand-teal"
                      />
                    ))}
                  </span>
                  <span className="text-xs font-semibold text-brand-black">
                    8 Core Services
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-brand-black/65">
                  Creative, Marketing, UI/UX &amp; Engineering
                </p>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Seamless Blended Monochrome & Teal Portrait */}
          <div className="relative flex items-center justify-center lg:col-span-4">
            {/* Soft radial teal ambient glow behind the temple circuitry */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-56 w-56 rounded-full bg-brand-teal/15 blur-3xl"
            />
            <div className="relative w-full max-w-[330px] sm:max-w-[370px] lg:max-w-[385px]">
              <img
                src={heroPortrait}
                alt="Apex Growth Media creative and digital engineering visual"
                className="mx-auto block h-[300px] w-full object-cover object-center brightness-[1.026] select-none sm:h-[340px] lg:h-[355px]"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 74% 78% at 50% 48%, #000 50%, transparent 92%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 74% 78% at 50% 48%, #000 50%, transparent 92%)',
                }}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Floating Status Card, Fading List, Metric Card & Statement */}
          <div className="relative z-10 flex flex-col lg:col-span-4 lg:pl-4">
            {/* Floating Studio Status Card */}
            <div className="rounded-2xl border border-brand-black/10 bg-brand-grey p-3 shadow-[0_18px_40px_-14px_rgba(35,31,32,0.16)]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-black">
                  <BrandLogo
                    variant="dark"
                    showWordmark={false}
                    markClassName="h-4.5 w-auto"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-brand-black">
                    Apex Studio Active
                  </p>
                  <p className="text-[11px] font-medium text-brand-black/65">
                    Full-cycle digital delivery
                  </p>
                </div>
              </div>
            </div>

            {/* Progressive-Fade Service Checklist */}
            <ul
              aria-label="Studio workflow highlights"
              className="mt-3 space-y-1.5 pl-2.5"
            >
              {STUDIO_STREAM.map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-2.5 text-xs font-medium ${item.opacity}`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      item.active ? 'bg-brand-teal' : 'bg-brand-black/25'
                    }`}
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            {/* Floating Core Capability Metric Card */}
            <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-brand-black/10 bg-brand-grey px-5 py-3.5 shadow-[0_18px_40px_-14px_rgba(35,31,32,0.16)]">
              <div>
                <p className="text-xs font-medium text-brand-black/65">
                  Delivery Focus
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-brand-black/80">
                  2 Integrated Pillars
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-2xl font-semibold tracking-tight text-brand-black">
                  100%
                </p>
                <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-black/75">
                  <TrendingUp
                    className="h-3 w-3 text-brand-teal"
                    aria-hidden="true"
                  />
                  <span>8 Core Services</span>
                </p>
              </div>
            </div>

            {/* Editorial Closing Statement */}
            <div className="mt-4">
              <p className="font-display text-2xl leading-[1.12] font-medium tracking-[-0.03em] text-brand-black">
                Your Brand
                <br />
                Built for Growth.
              </p>
              <p className="mt-1 text-xs font-medium text-brand-black/60">
                Design. Code. Strategy.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Capability Strip (mirrors bottom trusted-cards row) */}
        <div className="mt-6 border-t border-brand-black/10 pt-5 lg:mt-6">
          <p className="text-center text-[11px] font-semibold tracking-[0.14em] text-brand-black/55 uppercase">
            End-to-End Digital Capabilities
          </p>

          <div className="mx-auto mt-3 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {HERO_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <button
                  key={pillar.title}
                  type="button"
                  onClick={() => handlePillarJump(pillar.category)}
                  className="group flex items-center justify-center gap-2.5 rounded-xl border border-brand-black/10 bg-brand-grey px-4 py-2.5 text-xs font-semibold text-brand-black/80 shadow-[0_8px_22px_-12px_rgba(35,31,32,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-teal hover:text-brand-black sm:text-sm"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-brand-black/70 transition-colors group-hover:text-brand-teal"
                    aria-hidden="true"
                  />
                  <span>{pillar.title}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
