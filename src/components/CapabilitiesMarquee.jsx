import { useEffect, useState } from 'react'

const TOP_RIBBON_ITEMS = [
  { label: 'Graphic Designing', category: 'creative' },
  { label: 'Video Editing', category: 'creative' },
  { label: 'Digital Marketing', category: 'creative' },
  { label: 'SEO', category: 'creative' },
  { label: 'Where Vision Becomes Digital', category: 'all' },
]

const BOTTOM_RIBBON_ITEMS = [
  { label: 'Web Development', category: 'engineering' },
  { label: 'App Development', category: 'engineering' },
  { label: 'UI/UX Designing', category: 'engineering' },
  { label: 'Software Testing', category: 'engineering' },
  { label: 'End-to-End Digital Delivery', category: 'all' },
]

const TRACK_COPIES = [0, 1, 2, 3]

/**
 * CapabilitiesMarquee Component
 *
 * Placed directly after the Hero section and revealed on scroll so the initial
 * Hero viewport stays uncluttered:
 *  - Ribbon 1 (#E9E9E9): Simple continuous strip scrolling Left -> Right
 *  - Ribbon 2 (#231F20): Contrasting continuous strip scrolling Right -> Left
 *  - Scroll-linked horizontal parallax shifts both ribbons with scroll position
 */
export function CapabilitiesMarquee({ onExploreCategory }) {
  const [scrollState, setScrollState] = useState({
    revealed: false,
    offset: 0,
  })

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      return undefined
    }

    let frameId = 0

    const updateOnScroll = () => {
      frameId = 0
      const y = window.scrollY
      setScrollState({
        revealed: y > 16,
        offset: Math.min(y * 0.26, 360),
      })
    }

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateOnScroll)
      }
    }

    updateOnScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  const handleItemClick = (categoryId) => {
    onExploreCategory(categoryId)
    const servicesEl = document.getElementById('services')
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      aria-label="Capabilities ticker ribbons"
      onFocusCapture={() =>
        setScrollState((prev) =>
          prev.revealed ? prev : { ...prev, revealed: true },
        )
      }
      className={`overflow-hidden bg-brand-grey transition-all duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
        scrollState.revealed
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      {/* Ribbon 1: Light Grey Strip (Left -> Right) */}
      <div className="marquee-row border-y border-brand-black/15 bg-brand-grey py-3.5">
        <div
          className="will-change-transform"
          style={{ transform: `translate3d(${scrollState.offset}px, 0, 0)` }}
        >
          <div className="animate-marquee-ltr flex w-max items-center">
            {TRACK_COPIES.map((copyIndex) => (
              <div
                key={`top-copy-${copyIndex}`}
                aria-hidden={copyIndex > 0 ? 'true' : undefined}
                className="flex shrink-0 items-center"
              >
                {TOP_RIBBON_ITEMS.map((item) => (
                  <div
                    key={`top-${copyIndex}-${item.label}`}
                    className="flex shrink-0 items-center"
                  >
                    <button
                      type="button"
                      tabIndex={copyIndex > 0 ? -1 : 0}
                      onClick={() => handleItemClick(item.category)}
                      className="px-5 font-display text-sm font-medium tracking-[-0.02em] whitespace-nowrap text-brand-black transition-colors hover:underline hover:decoration-brand-teal hover:decoration-2 hover:underline-offset-4 sm:px-7 sm:text-base"
                    >
                      {item.label}
                    </button>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rotate-45 bg-brand-teal"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ribbon 2: Charcoal Black Strip (Right -> Left) */}
      <div className="marquee-row border-b-2 border-brand-teal bg-brand-black py-3.5 text-brand-grey">
        <div
          className="will-change-transform"
          style={{ transform: `translate3d(${-scrollState.offset}px, 0, 0)` }}
        >
          <div className="animate-marquee-rtl flex w-max items-center">
            {TRACK_COPIES.map((copyIndex) => (
              <div
                key={`bottom-copy-${copyIndex}`}
                aria-hidden={copyIndex > 0 ? 'true' : undefined}
                className="flex shrink-0 items-center"
              >
                {BOTTOM_RIBBON_ITEMS.map((item) => (
                  <div
                    key={`bottom-${copyIndex}-${item.label}`}
                    className="flex shrink-0 items-center"
                  >
                    <button
                      type="button"
                      tabIndex={copyIndex > 0 ? -1 : 0}
                      onClick={() => handleItemClick(item.category)}
                      className="px-5 font-display text-sm font-medium tracking-[-0.02em] whitespace-nowrap text-brand-grey transition-colors hover:text-brand-teal sm:px-7 sm:text-base"
                    >
                      {item.label}
                    </button>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rotate-45 bg-brand-teal"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
