import {
  ArrowUpRight,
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
 * Displays all 8 required Apex Growth Media services in a balanced responsive grid
 * (1 col mobile, 2 cols tablet, 4 cols desktop) with category filters, hover
 * transitions, and direct inquiry selection connected to the Contact CTA form.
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
      className="bg-apex-grid-dark bg-brand-black py-16 text-brand-grey sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Category Filters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] text-brand-teal uppercase">
              Our Services
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-brand-grey sm:text-4xl lg:text-5xl"
            >
              End-to-End Capabilities Built for Growth
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-grey/75">
              From visual branding and high-retention video to full-stack web,
              mobile apps, and QA testing—every discipline works under one roof.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter services by discipline"
            className="flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 sm:text-sm ${
                    isSelected
                      ? 'bg-brand-teal text-brand-black'
                      : 'border border-brand-grey/20 bg-brand-grey/[0.04] text-brand-grey/85 hover:border-brand-teal hover:text-brand-teal'
                  }`}
                >
                  {category.label}{' '}
                  <span
                    className={`ml-1 text-xs ${
                      isSelected ? 'text-brand-black/80' : 'text-brand-grey/50'
                    }`}
                  >
                    ({category.count})
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Responsive Services Grid (1 -> 2 -> 4 columns) */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {filteredServices.map((service) => {
            const IconComponent = SERVICE_ICONS[service.icon] || Code2
            return (
              <article
                key={service.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-brand-grey/15 bg-brand-grey/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal hover:bg-brand-grey/[0.08]"
              >
                {/* Animated Top Accent Line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-teal transition-transform duration-300 group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-teal/35 bg-brand-teal/15 text-brand-teal transition-colors duration-300 group-hover:bg-brand-teal group-hover:text-brand-black">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-bold tracking-widest text-brand-grey/40 transition-colors group-hover:text-brand-teal">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-brand-grey">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-brand-grey/75">
                    {service.summary}
                  </p>

                  {/* Deliverable Tags */}
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-brand-grey/15 bg-brand-grey/[0.05] px-2.5 py-1 text-[11px] font-medium text-brand-grey/85"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Link to Pre-select Service in Contact Form */}
                <div className="mt-6 border-t border-brand-grey/10 pt-4">
                  <button
                    type="button"
                    onClick={() => handleRequestService(service.title)}
                    className="inline-flex w-full items-center justify-between text-xs font-bold tracking-wider text-brand-teal uppercase transition-colors hover:text-brand-grey"
                  >
                    <span>Inquire About Service</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            )
          })}
        </div>

        {/* Agency Delivery Workflow Strip */}
        <div
          id="process"
          className="mt-16 border-t border-brand-grey/15 pt-12 scroll-mt-24"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex gap-4 rounded-xl border border-brand-grey/10 bg-brand-grey/[0.03] p-5"
              >
                <span className="font-display text-2xl font-extrabold text-brand-teal">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-brand-grey">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-grey/70">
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
