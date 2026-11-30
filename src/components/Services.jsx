import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Code2,
  Film,
  LayoutTemplate,
  Megaphone,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { SERVICE_CATEGORIES, SERVICES } from '../data/services'

const SERVICE_ICONS = {
  palette: Palette,
  film: Film,
  megaphone: Megaphone,
  search: Search,
  smartphone: Smartphone,
  shieldCheck: ShieldCheck,
  layoutTemplate: LayoutTemplate,
  code2: Code2,
}

/**
 * Services Section (#services)
 *
 * Clean, uncluttered interactive split showcase:
 *  - Left: Minimalist numbered directory (01–08) free of card clutter
 *  - Right (Desktop): Sticky visual spotlight frame showcasing curated web
 *    photography in brand monochrome + teal grading with "Explore Service Details"
 *  - Mobile / Tablet: Smooth inline preview expansion inside the active row
 */
export function Services({
  activeCategory,
  onCategoryChange,
  onSelectService,
  onOpenService,
}) {
  const [spotlightId, setSpotlightId] = useState(SERVICES[0].id)
  const [failedImages, setFailedImages] = useState({})

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory)

  const activeService =
    filteredServices.find((service) => service.id === spotlightId) ||
    filteredServices[0] ||
    SERVICES[0]

  const ActiveIcon = SERVICE_ICONS[activeService.icon] || Code2

  const handleRequestService = (serviceTitle) => {
    onSelectService(serviceTitle)
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip bg-brand-grey py-16 text-brand-black sm:py-20 lg:py-24"
    >
      {/* Subtle radial depth matching Hero surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_38%,rgba(35,31,32,0.04)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Pill Discipline Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-black/10 bg-brand-grey p-1 pr-3.5 shadow-[0_6px_18px_-8px_rgba(35,31,32,0.16)]">
              <span className="rounded-full bg-brand-teal px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-brand-black uppercase">
                08
              </span>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-brand-black/70 uppercase">
                Our Services
              </span>
            </div>

            <h2
              id="services-heading"
              className="mt-4 font-display text-3xl leading-[1.08] font-medium tracking-[-0.035em] text-brand-black sm:text-4xl lg:text-[2.75rem]"
            >
              Eight Disciplines. One{' '}
              <span className="relative z-10 inline-block font-semibold">
                Unified Studio.
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-2.5 bg-brand-teal/65"
                />
              </span>
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-brand-black/75 sm:text-[15px]">
              Hover or select any capability to preview it—or open its dedicated
              service page for full deliverables, timelines, and FAQs.
            </p>
          </div>

          {/* Segmented Filter Pill */}
          <div
            role="group"
            aria-label="Filter services by discipline"
            className="inline-flex w-full flex-wrap items-center gap-1 self-start rounded-2xl border border-brand-black/10 bg-brand-grey p-1.5 shadow-[0_10px_28px_-12px_rgba(35,31,32,0.16)] sm:w-auto sm:rounded-full lg:self-auto"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  aria-pressed={isSelected}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-tight transition-all duration-200 sm:text-sm ${
                    isSelected
                      ? 'bg-brand-black text-brand-grey shadow-sm'
                      : 'text-brand-black/70 hover:bg-brand-black/[0.05] hover:text-brand-black'
                  }`}
                >
                  {category.label}{' '}
                  <span
                    className={`ml-1 text-xs font-semibold ${
                      isSelected ? 'text-brand-teal' : 'text-brand-black/45'
                    }`}
                  >
                    {category.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Split Showcase: Left Index List + Right Visual Spotlight */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Minimalist Hairline Service List (zero clutter) */}
          <div className="divide-y divide-brand-black/10 border-y border-brand-black/10 lg:col-span-5">
            {filteredServices.map((service) => {
              const isActive = activeService.id === service.id
              const Icon = SERVICE_ICONS[service.icon] || Code2
              const hasFailed = Boolean(failedImages[service.id])

              return (
                <div key={service.id} className="py-1">
                  {/* Interactive Row Trigger */}
                  <div
                    className={`group flex items-center justify-between gap-3 rounded-xl px-3 py-3.5 transition-all duration-200 sm:px-4 ${
                      isActive
                        ? 'bg-brand-black text-brand-grey shadow-[0_14px_30px_-14px_rgba(35,31,32,0.45)]'
                        : 'hover:bg-brand-black/[0.04]'
                    }`}
                    onMouseEnter={() => setSpotlightId(service.id)}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSpotlightId(service.id)
                        if (window.innerWidth >= 1024) {
                          onOpenService(service.id)
                        }
                      }}
                      onFocus={() => setSpotlightId(service.id)}
                      className="flex min-w-0 flex-1 items-center gap-4 text-left"
                    >
                      <span
                        className={`font-display text-xs font-semibold tracking-widest ${
                          isActive
                            ? 'text-brand-teal'
                            : 'text-brand-black/45 group-hover:text-brand-black'
                        }`}
                      >
                        {service.number}
                      </span>

                      <span
                        className={`truncate font-display text-lg font-medium tracking-[-0.02em] sm:text-xl ${
                          isActive
                            ? 'text-brand-grey'
                            : 'text-brand-black'
                        }`}
                      >
                        {service.title}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenService(service.id)}
                      aria-label={`Open ${service.title} details page`}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all ${
                        isActive
                          ? 'bg-brand-teal text-brand-black hover:bg-brand-grey'
                          : 'text-brand-black/60 hover:bg-brand-black hover:text-brand-grey'
                      }`}
                    >
                      <span className="hidden sm:inline">Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Mobile / Tablet Inline Visual Preview Accordion */}
                  {isActive && (
                    <div className="mt-2 mb-3 overflow-hidden rounded-2xl bg-brand-black text-brand-grey lg:hidden">
                      <div className="relative h-48 w-full overflow-hidden">
                        {!hasFailed ? (
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            loading="lazy"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [service.id]: true,
                              }))
                            }
                            className="h-full w-full object-cover grayscale contrast-[1.08]"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-brand-black text-brand-teal">
                            <Icon className="h-10 w-10" aria-hidden="true" />
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-brand-teal/20 mix-blend-multiply"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/30 to-transparent"
                        />
                      </div>

                      <div className="p-5">
                        <p className="text-sm leading-relaxed text-brand-grey/80">
                          {service.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onOpenService(service.id)}
                            className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-4 py-2 text-xs font-semibold text-brand-black"
                          >
                            <span>View Service Page</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRequestService(service.title)}
                            className="text-xs font-medium text-brand-grey/80 underline underline-offset-4 hover:text-brand-teal"
                          >
                            Quick Inquire
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* RIGHT: Sticky Desktop Image Spotlight Card */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-24 overflow-hidden rounded-3xl border border-brand-black/15 bg-brand-black text-brand-grey shadow-[0_28px_70px_-20px_rgba(35,31,32,0.34)]">
              {/* Curated Web Image Stage */}
              <div className="relative h-76 w-full overflow-hidden xl:h-84">
                {!failedImages[activeService.id] ? (
                  <img
                    key={activeService.id}
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeService.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover grayscale contrast-[1.08] transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-brand-black text-brand-teal">
                    <ActiveIcon className="h-16 w-16" aria-hidden="true" />
                  </div>
                )}

                {/* Brand Teal & Charcoal Duotone Wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-brand-teal/20 mix-blend-multiply"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/45 to-brand-black/15"
                />

                {/* Top Overlay Badges */}
                <div className="absolute top-5 right-6 left-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal/45 bg-brand-black/80 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-brand-teal uppercase backdrop-blur-md">
                    <span>{activeService.number}</span>
                    <span aria-hidden="true">•</span>
                    <span>
                      {activeService.category === 'creative'
                        ? 'Creative & Growth'
                        : 'Design & Engineering'}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-grey/20 bg-brand-black/80 px-3 py-1 text-[11px] font-medium text-brand-grey backdrop-blur-md">
                    <Clock className="h-3 w-3 text-brand-teal" aria-hidden="true" />
                    {activeService.turnaround}
                  </span>
                </div>
              </div>

              {/* Bottom Spotlight Content */}
              <div className="p-7 xl:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-brand-grey xl:text-3xl">
                      {activeService.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-brand-grey/80">
                      {activeService.summary}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-teal text-brand-black">
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                {/* Clean Dot Highlights */}
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-brand-grey/15 pt-5">
                  {activeService.highlights.map((tag) => (
                    <li
                      key={tag}
                      className="flex items-center gap-2 text-xs font-medium text-brand-grey/85"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-brand-teal"
                      />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>

                {/* Primary Details Page CTA + Quick Inquire */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenService(activeService.id)}
                    className="group inline-flex items-center gap-3.5 rounded-full bg-brand-teal py-1.5 pr-1.5 pl-6 text-sm font-semibold text-brand-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-grey"
                  >
                    <span>Explore {activeService.title}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-black text-brand-teal transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleRequestService(activeService.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-grey/80 underline decoration-brand-grey/30 underline-offset-4 transition-colors hover:text-brand-teal hover:decoration-brand-teal"
                  >
                    <span>Book This Service</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
