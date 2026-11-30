import { useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Globe,
  Mail,
  Send,
} from 'lucide-react'
import { BRAND, NAV_LINKS, PROCESS_PHASES, SERVICES } from '../data/services'
import { BrandLogo } from './BrandLogo'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Architectural Studio Footer
 *
 * Grounded dark (#231F20) footer framed with a #37AB9C top border:
 *  1. Top editorial tagline strip + quick copyable email & newsletter pill
 *  2. Asymmetric 4 + 8 directory linking all 8 Service Details pages cleanly
 *  3. Interactive 4-phase workflow bar & smooth Back-to-Top capsule
 *  4. Subtle monumental wordmark & legal bar
 */
export function Footer({ onOpenService, onNavigateSection }) {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState('idle')
  const [copiedEmail, setCopiedEmail] = useState(false)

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      setCopiedEmail(false)
    }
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
        {/* TIER 1: Top Editorial Tagline & Direct Updates Strip */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-brand-grey/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-grey/15 bg-brand-grey/[0.05] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-brand-teal uppercase">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-brand-teal"
              />
              {BRAND.availability}
            </div>

            <h2 className="mt-5 font-display text-3xl leading-[1.08] font-medium tracking-[-0.035em] text-brand-grey sm:text-4xl lg:text-[2.75rem]">
              Where Vision Becomes{' '}
              <span className="font-semibold text-brand-teal">Digital.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-grey/55 uppercase">
              Monthly Studio Insights
            </p>

            {newsletterStatus === 'subscribed' ? (
              <div
                role="status"
                className="mt-3 flex items-center gap-2.5 rounded-full border border-brand-teal/40 bg-brand-teal/10 px-4 py-3 text-xs font-medium text-brand-grey"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-brand-teal"
                  aria-hidden="true"
                />
                <span>Subscribed — thank you for joining Apex Growth Media.</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="mt-3"
              >
                <div className="flex items-center rounded-full border border-brand-grey/20 bg-brand-grey/[0.04] p-1.5 focus-within:border-brand-teal">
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
                    placeholder="Enter your email for updates"
                    className="min-w-0 flex-1 bg-transparent px-4 py-2 text-xs text-brand-grey placeholder:text-brand-grey/45 focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to studio insights"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-teal px-4 py-2 text-xs font-semibold text-brand-black transition-opacity hover:opacity-90 sm:px-5 sm:py-2.5"
                  >
                    <span>Subscribe</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                {newsletterStatus === 'error' && (
                  <p
                    role="alert"
                    className="mt-2 pl-4 text-xs font-medium text-brand-teal"
                  >
                    Please enter a valid email address.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* TIER 2: Asymmetric Studio Brand + Clean 3-Column Directory */}
        <div className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Brand & Direct Desk */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              onClick={(event) => handleNavClick(event, 'hero')}
              aria-label="Apex Growth Media — Back to top"
              className="inline-block rounded-md transition-opacity hover:opacity-85"
            >
              <BrandLogo
                variant="dark"
                showTagline
                markClassName="h-9 w-auto"
              />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-grey/70">
              Full-spectrum creative media, growth marketing, UI/UX design, and
              web &amp; mobile engineering crafted under one roof.
            </p>

            {/* Quick Copyable Contact Pill */}
            <div className="mt-6 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border border-brand-grey/15 bg-brand-grey/[0.04] p-2 pr-2.5">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex min-w-0 items-center gap-2 px-2 py-1 text-xs font-medium text-brand-grey/90 transition-colors hover:text-brand-teal"
              >
                <Mail
                  className="h-3.5 w-3.5 shrink-0 text-brand-teal"
                  aria-hidden="true"
                />
                <span className="truncate">{BRAND.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 rounded-xl bg-brand-grey/10 px-2.5 py-1.5 text-[11px] font-semibold text-brand-grey transition-colors hover:bg-brand-teal hover:text-brand-black"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 inline-flex items-center gap-2 text-xs text-brand-grey/55">
              <Globe
                className="h-3.5 w-3.5 text-brand-teal"
                aria-hidden="true"
              />
              <span>Remote Studio • Serving Clients Worldwide</span>
            </p>
          </div>

          {/* Right 3-Column Navigation & Services Directory */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {/* Column 1: Explore */}
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand-teal uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(event) => handleNavClick(event, link.id)}
                      className="group inline-flex items-center gap-1.5 text-brand-grey/75 transition-colors hover:text-brand-teal"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Creative & Growth (opens dedicated Service Details page) */}
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand-teal uppercase">
                Creative &amp; Growth
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {creativeServices.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => onOpenService(service.id)}
                      className="group inline-flex items-center gap-2 text-left text-brand-grey/75 transition-colors hover:text-brand-teal"
                    >
                      <span className="text-[11px] font-semibold text-brand-grey/35 group-hover:text-brand-teal">
                        {service.number}
                      </span>
                      <span>{service.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Design & Engineering (opens dedicated Service Details page) */}
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.14em] text-brand-teal uppercase">
                Design &amp; Tech
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {engineeringServices.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => onOpenService(service.id)}
                      className="group inline-flex items-center gap-2 text-left text-brand-grey/75 transition-colors hover:text-brand-teal"
                    >
                      <span className="text-[11px] font-semibold text-brand-grey/35 group-hover:text-brand-teal">
                        {service.number}
                      </span>
                      <span>{service.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* TIER 3: Interactive 4-Phase Workflow Quick Bar + Back to Top */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-brand-grey/15 bg-brand-grey/[0.03] px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="text-[11px] font-bold tracking-[0.14em] text-brand-teal uppercase">
              Workflow
            </span>
            {PROCESS_PHASES.map((phase) => (
              <a
                key={phase.id}
                href="#process"
                onClick={(event) => handleNavClick(event, 'process')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-grey/75 transition-colors hover:text-brand-teal"
              >
                <span className="text-brand-teal">{phase.step}</span>
                <span>{phase.shortTitle}</span>
              </a>
            ))}
          </div>

          <a
            href="#hero"
            onClick={(event) => handleNavClick(event, 'hero')}
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-brand-teal py-1.5 pr-1.5 pl-4 text-xs font-semibold text-brand-black transition-all hover:bg-brand-grey sm:self-auto"
          >
            <span>Back to Top</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-black text-brand-teal transition-transform group-hover:-translate-y-0.5">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* TIER 4: Monumental Architectural Wordmark & Legal Line */}
        <div
          aria-hidden="true"
          className="mt-10 overflow-hidden pt-2 select-none"
        >
          <p className="text-center font-display text-2xl font-bold tracking-[0.08em] text-brand-grey/[0.055] uppercase sm:text-5xl sm:tracking-[0.12em] md:text-6xl lg:text-[5.25rem]">
            Apex Growth Media
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-brand-grey/15 pt-6 text-xs text-brand-grey/60 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-medium text-brand-teal">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
