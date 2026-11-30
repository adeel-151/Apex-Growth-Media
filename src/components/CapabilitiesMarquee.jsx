import { useEffect, useState } from 'react'
import {
  Code2,
  Film,
  LayoutTemplate,
  Megaphone,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react'

const TOP_MARQUEE_ITEMS = [
  { label: 'Graphic Designing', category: 'creative', icon: Palette },
  { label: 'Video Editing', category: 'creative', icon: Film },
  { label: 'Digital Marketing', category: 'creative', icon: Megaphone },
  { label: 'SEO', category: 'creative', icon: Search },
  { label: 'Brand Identity Systems', category: 'creative', icon: Sparkles },
  { label: 'Where Vision Becomes Digital', category: 'all', icon: Sparkles },
]

const BOTTOM_MARQUEE_ITEMS = [
  { label: 'Web Development', category: 'engineering', icon: Code2 },
  { label: 'App Development', category: 'engineering', icon: Smartphone },
  { label: 'UI/UX Designing', category: 'engineering', icon: LayoutTemplate },
  { label: 'Software Testing', category: 'engineering', icon: ShieldCheck },
  { label: 'Cross-Device QA', category: 'engineering', icon: ShieldCheck },
  { label: 'Full-Cycle Delivery', category: 'all', icon: Code2 },
]

const TRACK_COPIES = [0, 1, 2, 3]

/**
 * CapabilitiesMarquee Component
 *
 * Dual opposite-direction infinite marquee placed directly beneath the Hero grid:
 *  - Row 1 moves Left -> Right (Creative & Growth pillars on #E9E9E9 elevated pills)
 *  - Row 2 moves Right -> Left (Design & Engineering pillars on #231F20 contrast pills)
 *  - Scroll-linked horizontal parallax accelerates both rows smoothly as the user scrolls
 */
export function CapabilitiesMarquee({ onExploreCategory }) {
  const [scrollOffset, setScrollOffset] = useState(0)

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) return undefined

    let frameId = 0

    const updateOffset = () => {
      frameId = 0
      const clamped = Math.min(window.scrollY * 0.24, 340)
      setScrollOffset(clamped)
    }

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateOffset)
      }
    }

    updateOffset()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  const handlePillClick = (categoryId) => {
    onExploreCategory(categoryId)
    const servicesEl = document.getElementById('services')
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div
      aria-label="Core digital capabilities marquee"
      className="marquee-edge-fade mt-5 border-t border-brand-black/10 pt-4"
    >
      {/* Row 1: Left -> Right (Scrolls further right as page scrolls down) */}
      <div className="marquee-row overflow-hidden py-1">
        <div
          className="will-change-transform"
          style={{ transform: `translate3d(${scrollOffset}px, 0, 0)` }}
        >
          <div className="animate-marquee-ltr flex w-max items-center gap-3">
            {TRACK_COPIES.map((copyIndex) => (
              <div
                key={`top-copy-${copyIndex}`}
                aria-hidden={copyIndex > 0 ? 'true' : undefined}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {TOP_MARQUEE_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={`top-${copyIndex}-${item.label}`}
                      type="button"
                      tabIndex={copyIndex > 0 ? -1 : 0}
                      onClick={() => handlePillClick(item.category)}
                      className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-brand-black/15 bg-brand-grey px-4 py-2 text-xs font-semibold text-brand-black shadow-[0_6px_16px_-8px_rgba(35,31,32,0.16)] transition-colors duration-200 hover:border-brand-teal hover:bg-brand-teal sm:text-[13px]"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-black text-brand-teal transition-colors group-hover:bg-brand-black group-hover:text-brand-teal">
                        <Icon className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span className="whitespace-nowrap">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Right -> Left (Scrolls further left as page scrolls down) */}
      <div className="marquee-row mt-2 overflow-hidden py-1">
        <div
          className="will-change-transform"
          style={{ transform: `translate3d(${-scrollOffset}px, 0, 0)` }}
        >
          <div className="animate-marquee-rtl flex w-max items-center gap-3">
            {TRACK_COPIES.map((copyIndex) => (
              <div
                key={`bottom-copy-${copyIndex}`}
                aria-hidden={copyIndex > 0 ? 'true' : undefined}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {BOTTOM_MARQUEE_ITEMS.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={`bottom-${copyIndex}-${item.label}`}
                      type="button"
                      tabIndex={copyIndex > 0 ? -1 : 0}
                      onClick={() => handlePillClick(item.category)}
                      className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-brand-black bg-brand-black px-4 py-2 text-xs font-medium text-brand-grey shadow-[0_8px_18px_-10px_rgba(35,31,32,0.35)] transition-colors duration-200 hover:border-brand-teal hover:bg-brand-teal hover:text-brand-black sm:text-[13px]"
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-brand-teal transition-colors group-hover:text-brand-black"
                        aria-hidden="true"
                      />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
