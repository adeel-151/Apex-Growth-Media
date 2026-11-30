import { useState } from 'react'
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Globe,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react'
import { BRAND, NAV_LINKS, PROCESS_PHASES, SERVICES } from '../data/services'
import { BrandLogo } from './BrandLogo'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Super Mega Footer Component
 *
 * Grounded dark (#231F20) footer topped with a #37AB9C Teal accent line,
 * structured across 4 cohesive tiers:
 *  1. Pre-Footer Studio CTA Banner
 *  2. 5-Column Mega Directory (Brand + Newsletter, Navigation, Creative & Growth,
 *     Design & Engineering, Delivery Process & Studio Info)
 *  3. Oversized architectural Apex Growth Media watermark strip
 *  4. Copyright, brand tagline, and smooth Back-to-Top pill
 */
export function Footer({ onOpenService, onNavigateSection }) {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState('idle')

  const creativeServices = SERVICES.filter(
    (service) => service.category === 'creative',
  )
  const engineeringServices = SERVICES.filter(
    (service) => service.category === 'engineering',
  )

  const handleNavClick = (event, sectionId) => {
    event.preventDefault()
    onNavigateSection(sectionId)
  }

  const handleNewsletterSubmit = (event) => {
    event.preventDefault()
    if (!EMAIL_REGEX.test(newsletterEmail.trim())) {
      setNewsletterStatus('error')
      return
    }
    setNewsletterStatus('subscribed')
    setNewsletterEmail('')
  }

  return (
    <footer className="border-t-2 border-brand-teal bg-brand-black text-brand-grey">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6 lg:px-8 lg:pt-18">
        {/* TIER 1: Pre-Footer Conversion Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-brand-grey/15 bg-brand-grey/[0.04] p-6 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-brand-teal/15 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal/40 bg-brand-teal/10 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-brand-teal uppercase">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Partner With Apex Growth Media
              </span>
              <h2 className="mt-3 font-display text-2xl leading-tight font-medium tracking-[-0.03em] text-brand-grey sm:text-3xl">
                Ready to elevate your brand, product, and digital growth?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                onClick={(event) => handleNavClick(event, 'contact')}
                className="group inline-flex items-center gap-3 rounded-full bg-brand-teal py-1.5 pr-1.5 pl-5 text-sm font-semibold text-brand-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-grey"
              >
                <span>Start a Project</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-black text-brand-teal transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#services"
                onClick={(event) => handleNavClick(event, 'services')}
                className="rounded-full border border-brand-grey/25 px-5 py-2.5 text-sm font-medium text-brand-grey transition-colors hover:border-brand-teal hover:text-brand-teal"
              >
                Explore 8 Services
              </a>
            </div>
          </div>
        </div>

        {/* TIER 2: Mega Directory Columns */}
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Identity + Newsletter Updates */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#hero"
              onClick={(event) => handleNavClick(event, 'hero')}
              aria-label="Apex Growth Media — Back to top"
              className="inline-block rounded-md transition-opacity hover:opacity-85"
            >
              <BrandLogo
                variant="dark"
                showTagline
                markClassName="h-10 w-auto"
              />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-grey/70">
              Full-spectrum creative media, growth marketing, UI/UX design, and
              software engineering studio helping ambitious brands scale cleanly.
            </p>

            {/* Studio Updates / Newsletter Subscribe */}
            <div className="mt-6 max-w-sm">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-teal uppercase">
                Monthly Digital Insights
              </p>

              {newsletterStatus === 'subscribed' ? (
                <div
                  role="status"
                  className="mt-2.5 flex items-center gap-2 rounded-xl border border-brand-teal/40 bg-brand-teal/10 px-4 py-3 text-xs font-medium text-brand-grey"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-teal"
                    aria-hidden="true"
                  />
                  <span>Subscribed! We will share only high-signal updates.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  noValidate
                  className="mt-2.5"
                >
                  <div className="flex items-center rounded-full border border-brand-grey/20 bg-brand-grey/[0.04] p-1 focus-within:border-brand-teal">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email address for updates
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={newsletterEmail}
                      onChange={(event) => {
                        setNewsletterEmail(event.target.value)
                        if (newsletterStatus === 'error') {
                          setNewsletterStatus('idle')
                        }
                      }}
                      placeholder="Enter your email"
                      className="min-w-0 flex-1 bg-transparent px-3.5 py-2 text-xs text-brand-grey placeholder:text-brand-grey/45 focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to insights"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-teal px-4 py-2 text-xs font-semibold text-brand-black transition-opacity hover:opacity-90"
                    >
                      <span>Join</span>
                      <Send className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                  {newsletterStatus === 'error' && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-brand-teal"
                    >
                      Please enter a valid email address.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Site Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand-teal uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => handleNavClick(event, link.id)}
                    className="text-brand-grey/75 transition-colors hover:text-brand-teal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(event) => handleNavClick(event, 'contact')}
                  className="font-medium text-brand-teal transition-colors hover:text-brand-grey"
                >
                  Request Proposal
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Creative & Growth Services (opens Service Details page) */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand-teal uppercase">
              Creative &amp; Growth
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {creativeServices.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onOpenService(service.id)}
                    className="text-left text-brand-grey/75 transition-colors hover:text-brand-teal"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Design & Engineering Services (opens Service Details page) */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand-teal uppercase">
              Design &amp; Tech
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {engineeringServices.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onOpenService(service.id)}
                    className="text-left text-brand-grey/75 transition-colors hover:text-brand-teal"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Process & Direct Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand-teal uppercase">
              Workflow &amp; Desk
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              {PROCESS_PHASES.map((phase) => (
                <li key={phase.id}>
                  <a
                    href="#process"
                    onClick={(event) => handleNavClick(event, 'process')}
                    className="inline-flex items-center gap-2 text-brand-grey/75 transition-colors hover:text-brand-teal"
                  >
                    <span className="font-semibold text-brand-teal">
                      {phase.step}
                    </span>
                    <span>{phase.shortTitle}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 border-t border-brand-grey/15 pt-4 text-xs">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-2 text-brand-grey/80 transition-colors hover:text-brand-teal"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-brand-teal"
                  aria-hidden="true"
                />
                <span className="truncate">{BRAND.email}</span>
              </a>
              <p className="flex items-center gap-2 text-brand-grey/60">
                <Globe
                  className="h-3.5 w-3.5 shrink-0 text-brand-teal"
                  aria-hidden="true"
                />
                <span>Remote • Worldwide</span>
              </p>
            </div>
          </div>
        </div>

        {/* TIER 3: Oversized Architectural Wordmark Strip */}
        <div
          aria-hidden="true"
          className="mt-14 overflow-hidden border-t border-brand-grey/10 pt-8 select-none"
        >
          <p className="text-center font-display text-2xl font-bold tracking-[0.08em] text-brand-grey/[0.06] uppercase sm:text-5xl sm:tracking-[0.12em] md:text-6xl lg:text-[5.25rem]">
            Apex Growth Media
          </p>
        </div>

        {/* TIER 4: Legal & Back-to-Top Bottom Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-brand-grey/15 pt-7 text-xs text-brand-grey/65 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>

          <p className="font-medium text-brand-teal">{BRAND.tagline}</p>

          <a
            href="#hero"
            onClick={(event) => handleNavClick(event, 'hero')}
            className="inline-flex items-center gap-2 rounded-full border border-brand-grey/20 bg-brand-grey/[0.04] px-4 py-2 text-xs font-medium text-brand-grey transition-colors hover:border-brand-teal hover:text-brand-teal"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
