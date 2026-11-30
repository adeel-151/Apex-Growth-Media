import { ArrowUp, Mail } from 'lucide-react'
import { BRAND, NAV_LINKS, SERVICES } from '../data/services'
import { BrandLogo } from './BrandLogo'

/**
 * Footer Component
 *
 * Grounded dark (#231F20) footer topped with a #37AB9C Teal border, presenting
 * brand identity, navigation anchors, clickable directory of all 8 services,
 * direct contact details, and a smooth back-to-top button.
 */
export function Footer({ onSelectService }) {
  const handleServiceClick = (serviceTitle) => {
    onSelectService(serviceTitle)
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="border-t-2 border-brand-teal bg-brand-black text-brand-grey">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#hero"
              aria-label="Apex Growth Media — Back to top"
              className="inline-block rounded-md transition-opacity hover:opacity-85"
            >
              <BrandLogo
                variant="dark"
                showTagline
                markClassName="h-10 w-auto"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-grey/75">
              A creative media and software engineering studio transforming bold
              business ideas into high-performing digital products and campaigns.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.14em] text-brand-teal uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-brand-grey/80 transition-colors hover:text-brand-teal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Directory (All 8 Services) */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold tracking-[0.14em] text-brand-teal uppercase">
              Services
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => handleServiceClick(service.title)}
                    className="text-left text-brand-grey/80 transition-colors hover:text-brand-teal"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Back to Top */}
          <div className="flex flex-col justify-between lg:col-span-2">
            <div>
              <h3 className="text-xs font-bold tracking-[0.14em] text-brand-teal uppercase">
                Connect
              </h3>
              <a
                href={`mailto:${BRAND.email}`}
                className="mt-4 inline-flex items-center gap-2 text-sm text-brand-grey/85 transition-colors hover:text-brand-teal"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
                <span className="break-all">{BRAND.email}</span>
              </a>
            </div>

            <div className="mt-6 lg:mt-0">
              <a
                href="#hero"
                className="inline-flex items-center gap-2 rounded-lg border border-brand-grey/20 bg-brand-grey/[0.04] px-4 py-2 text-xs font-bold tracking-wider text-brand-grey uppercase transition-colors hover:border-brand-teal hover:text-brand-teal"
              >
                Back to Top
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-brand-grey/15 pt-8 text-xs text-brand-grey/65 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-medium text-brand-teal">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
