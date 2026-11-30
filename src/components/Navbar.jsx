import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/services'
import { BrandLogo } from './BrandLogo'

/**
 * Sticky responsive navigation bar styled with centered links and a pill CTA
 * matching the clean editorial header layout, supporting both landing sections
 * and returning cleanly from Service Details pages.
 */
export function Navbar({ activeSection, onNavigateSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Add subtle elevation once the user scrolls past the top edge
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile drawer when pressing Escape
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileMenuOpen])

  const handleNavClick = (event, sectionId) => {
    event.preventDefault()
    setIsMobileMenuOpen(false)
    onNavigateSection(sectionId)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-brand-black/15 bg-brand-grey/95 shadow-[0_8px_30px_-14px_rgba(35,31,32,0.18)] backdrop-blur-md'
          : 'border-b border-brand-black/[0.07] bg-brand-grey/95 backdrop-blur-sm'
      }`}
    >
      {/* Accessible skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-brand-black focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-brand-grey"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        {/* Left: Brand Logo */}
        <a
          href="#hero"
          onClick={(event) => handleNavClick(event, 'hero')}
          className="rounded-md transition-opacity hover:opacity-85"
          aria-label="Apex Growth Media — Back to top"
        >
          <BrandLogo variant="light" markClassName="h-7 w-auto sm:h-8" />
        </a>

        {/* Center: Clean Horizontal Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <ul className="flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => handleNavClick(event, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative py-1 text-sm font-medium tracking-[-0.01em] transition-colors ${
                      isActive
                        ? 'text-brand-black'
                        : 'text-brand-black/65 hover:text-brand-black'
                    }`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand-teal transition-transform duration-200 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Right: Primary Pill CTA */}
        <div className="hidden items-center md:flex">
          <a
            href="#contact"
            onClick={(event) => handleNavClick(event, 'contact')}
            className="inline-flex items-center justify-center rounded-full bg-brand-black px-5 py-2.5 text-sm font-medium text-brand-grey transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-teal hover:text-brand-black"
          >
            Start a Project
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-black/20 bg-brand-grey text-brand-black transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-grey md:hidden"
        >
          {isMobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Responsive Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-brand-teal/40 bg-brand-black px-4 pt-4 pb-6 text-brand-grey md:hidden"
        >
          <ul className="space-y-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => handleNavClick(event, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-grey/10 text-brand-teal'
                        : 'text-brand-grey hover:bg-brand-grey/10'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        isActive ? 'bg-brand-teal' : 'bg-brand-grey/25'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="mt-4 border-t border-brand-grey/15 pt-4">
            <a
              href="#contact"
              onClick={(event) => handleNavClick(event, 'contact')}
              className="flex w-full items-center justify-center rounded-full bg-brand-teal px-5 py-3 text-sm font-semibold text-brand-black transition-opacity hover:opacity-90"
            >
              Start a Project
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
