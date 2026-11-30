import {
  ArrowRight,
  Code2,
  Film,
  LayoutTemplate,
  Megaphone,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import {
  DELIVERY_STEPS,
  SERVICE_CATEGORIES,
  SERVICES,
} from '../data/services'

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
 * Services Section
 *
 * Styled to match the Hero's clean light-grey editorial design system:
 *  - Two-part [08] pill badge & Inter medium/semibold tight-tracked typography
 *  - Pill-shaped discipline filter control
 *  - Elevated floating cards (1 -> 2 -> 4 columns) with dark icon boxes,
 *    progressive dot-listed deliverables, and circular arrow inquiry triggers
 *  - Floating 3-step delivery workflow strip (#process)
 */
export function Services({
  activeCategory,
  onCategoryChange,
  onSelectService,
}) {
  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory)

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
      className="relative overflow-hidden border-t border-brand-black/10 bg-brand-grey py-14 text-brand-black sm:py-18 lg:py-22"
    >
      {/* Subtle radial depth matching Hero surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,transparent_38%,rgba(35,31,32,0.04)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Pill Filter Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            {/* Two-part Pill Badge matching Hero eyebrow */}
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
              End-to-End Capabilities Built for{' '}
              <span className="relative z-10 inline-block font-semibold">
                Growth
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-2.5 bg-brand-teal/65"
                />
              </span>
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-brand-black/75 sm:text-[15px]">
              From visual branding and high-retention video to full-stack web,
              mobile apps, and QA testing—every discipline works under one roof.
            </p>
          </div>

          {/* Floating Segmented Pill Filter */}
          <div
            role="group"
            aria-label="Filter services by discipline"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-full border border-brand-black/10 bg-brand-grey p-1.5 shadow-[0_10px_28px_-12px_rgba(35,31,32,0.16)] lg:self-auto"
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

        {/* Responsive Floating Service Cards Grid (1 -> 2 -> 4 columns) */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-5 xl:grid-cols-4">
          {filteredServices.map((service) => {
            const IconComponent = SERVICE_ICONS[service.icon] || Code2
            return (
              <article
                key={service.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-brand-black/10 bg-brand-grey p-5 shadow-[0_18px_40px_-16px_rgba(35,31,32,0.14)] transition-all duration-200 hover:-translate-y-1 hover:border-brand-teal hover:shadow-[0_24px_48px_-16px_rgba(35,31,32,0.2)] sm:p-6"
              >
                <div>
                  {/* Card Top Row: Hero-matched Dark Icon Box + Number Pill */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-black text-brand-teal transition-colors duration-200 group-hover:bg-brand-teal group-hover:text-brand-black">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-brand-black/10 bg-brand-black/[0.03] px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-brand-black/55 transition-colors group-hover:border-brand-teal/60 group-hover:text-brand-black">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.02em] text-brand-black">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-brand-black/70">
                    {service.summary}
                  </p>

                  {/* Progressive Dot Highlights matching Hero stream style */}
                  <ul className="mt-4 space-y-1.5">
                    {service.highlights.map((tag, index) => (
                      <li
                        key={tag}
                        className={`flex items-center gap-2 text-xs font-medium ${
                          index === 0
                            ? 'text-brand-black/85'
                            : 'text-brand-black/60'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            index === 0
                              ? 'bg-brand-teal'
                              : 'bg-brand-black/25'
                          }`}
                        />
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interactive Action Footer with Circular Arrow Badge */}
                <div className="mt-6 border-t border-brand-black/[0.08] pt-4">
                  <button
                    type="button"
                    onClick={() => handleRequestService(service.title)}
                    className="flex w-full items-center justify-between text-xs font-semibold tracking-tight text-brand-black/80 transition-colors group-hover:text-brand-black"
                  >
                    <span>Inquire About Service</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-black/[0.06] text-brand-black transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-brand-teal group-hover:text-brand-black">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>

        {/* Agency Delivery Workflow Strip (#process) */}
        <div
          id="process"
          className="mt-12 scroll-mt-20 border-t border-brand-black/10 pt-10"
        >
          <p className="text-center text-[11px] font-semibold tracking-[0.14em] text-brand-black/55 uppercase">
            How We Deliver — From Vision to Launch
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
            {DELIVERY_STEPS.map((item, index) => (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-2xl border border-brand-black/10 bg-brand-grey p-5 shadow-[0_14px_34px_-16px_rgba(35,31,32,0.14)]"
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold tracking-wider ${
                    index === 0
                      ? 'bg-brand-teal text-brand-black'
                      : 'bg-brand-black text-brand-teal'
                  }`}
                >
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold tracking-[-0.02em] text-brand-black">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-brand-black/70 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
