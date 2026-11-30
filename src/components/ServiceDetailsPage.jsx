import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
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
import { BRAND, SERVICES } from '../data/services'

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
 * Dedicated Service Details Page
 *
 * Displays full specifications for a selected Apex Growth Media service:
 *  - Back navigation & quick 8-service switcher
 *  - Editorial hero split with curated monochrome/teal-graded web photography
 *  - Detailed 4-item deliverables breakdown
 *  - Tailored 3-step execution workflow & "Ideal For" panel
 *  - Interactive FAQ accordion & Next/Previous service navigation
 */
export function ServiceDetailsPage({
  service,
  onBackToServices,
  onOpenService,
  onBookService,
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0)
  const [imageFailed, setImageFailed] = useState(false)

  const currentIndex = SERVICES.findIndex((item) => item.id === service.id)
  const prevService =
    SERVICES[(currentIndex - 1 + SERVICES.length) % SERVICES.length]
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length]
  const Icon = SERVICE_ICONS[service.icon] || Code2

  const categoryLabel =
    service.category === 'creative'
      ? 'Creative & Growth'
      : 'Design & Engineering'

  return (
    <article className="bg-brand-grey text-brand-black">
      {/* Top Breadcrumb & Quick Service Switcher Bar */}
      <div className="border-b border-brand-black/10 bg-brand-grey/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackToServices}
              className="inline-flex items-center gap-2 rounded-full border border-brand-black/15 bg-brand-grey px-4 py-2 text-xs font-semibold text-brand-black shadow-sm transition-all hover:border-brand-black hover:bg-brand-black hover:text-brand-grey"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Services</span>
            </button>

            <nav aria-label="Breadcrumb" className="hidden text-xs sm:block">
              <ol className="flex items-center gap-2 text-brand-black/60">
                <li>
                  <button
                    type="button"
                    onClick={onBackToServices}
                    className="hover:text-brand-black"
                  >
                    Services
                  </button>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-brand-black">
                  {service.title}
                </li>
              </ol>
            </nav>
          </div>

          {/* Quick Jump Dropdown / Pills */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="service-detail-switcher"
              className="text-xs font-medium text-brand-black/65"
            >
              Switch:
            </label>
            <select
              id="service-detail-switcher"
              value={service.id}
              onChange={(event) => onOpenService(event.target.value)}
              className="rounded-full border border-brand-black/15 bg-brand-grey px-3.5 py-1.5 text-xs font-semibold text-brand-black focus:border-brand-teal focus:outline-none"
            >
              {SERVICES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.number} — {item.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Service Detail Hero Split */}
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_38%,rgba(35,31,32,0.04)_100%)]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-black/10 bg-brand-grey p-1 pr-3.5 shadow-[0_6px_18px_-8px_rgba(35,31,32,0.16)]">
              <span className="rounded-full bg-brand-teal px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-brand-black uppercase">
                {service.number}
              </span>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-brand-black/70 uppercase">
                {categoryLabel}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl leading-[1.06] font-medium tracking-[-0.035em] text-brand-black sm:text-5xl">
              {service.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-brand-black/80 sm:text-lg">
              {service.overview}
            </p>

            {/* Quick Service Metadata Strip */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-brand-black/10 bg-brand-grey p-4 shadow-[0_12px_28px_-14px_rgba(35,31,32,0.14)]">
                <p className="text-[10px] font-bold tracking-wider text-brand-black/55 uppercase">
                  Turnaround
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-black sm:text-sm">
                  <Clock className="h-3.5 w-3.5 text-brand-black" aria-hidden="true" />
                  {service.turnaround}
                </p>
              </div>

              <div className="rounded-2xl border border-brand-black/10 bg-brand-grey p-4 shadow-[0_12px_28px_-14px_rgba(35,31,32,0.14)]">
                <p className="text-[10px] font-bold tracking-wider text-brand-black/55 uppercase">
                  Studio Pillar
                </p>
                <p className="mt-1 text-xs font-semibold text-brand-black sm:text-sm">
                  {categoryLabel}
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border border-brand-black/10 bg-brand-grey p-4 shadow-[0_12px_28px_-14px_rgba(35,31,32,0.14)] sm:col-span-1">
                <p className="text-[10px] font-bold tracking-wider text-brand-black/55 uppercase">
                  Ownership
                </p>
                <p className="mt-1 text-xs font-semibold text-brand-black sm:text-sm">
                  100% Source Files
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookService(service.title)}
                className="group inline-flex items-center gap-3.5 rounded-full bg-brand-black py-1.5 pr-1.5 pl-6 text-sm font-medium text-brand-grey shadow-[0_14px_28px_-10px_rgba(35,31,32,0.42)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Start {service.title} Project</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-teal text-brand-black transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <a
                href="#service-deliverables"
                className="text-sm font-medium text-brand-black/75 underline decoration-brand-black/30 underline-offset-4 transition-colors hover:text-brand-black hover:decoration-brand-teal"
              >
                Inspect Deliverables
              </a>
            </div>
          </div>

          {/* Right Curated Web Image Frame (Monochrome + Teal Duotone) */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-brand-black/15 bg-brand-black shadow-[0_28px_68px_-20px_rgba(35,31,32,0.32)]">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                {!imageFailed ? (
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover grayscale contrast-[1.08] transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-brand-black text-brand-teal">
                    <Icon className="h-16 w-16" aria-hidden="true" />
                  </div>
                )}

                {/* Brand Charcoal + Teal Duotone Wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-brand-teal/20 mix-blend-multiply"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/25 to-transparent"
                />

                <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-teal uppercase">
                      {BRAND.name}
                    </p>
                    <p className="mt-1 font-display text-lg font-medium text-brand-grey">
                      {service.highlights.join(' • ')}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-teal text-brand-black">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Breakdown */}
      <section
        id="service-deliverables"
        className="border-t border-brand-black/10 py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.14em] text-brand-black/55 uppercase">
              Scope &amp; Deliverables
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] text-brand-black sm:text-3xl">
              What Is Included in {service.title}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-black/10 bg-brand-grey p-6 shadow-[0_16px_38px_-16px_rgba(35,31,32,0.14)]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-black text-xs font-bold text-brand-teal">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-brand-black">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-black/70">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Mini Service Execution Workflow + Ideal For Panel */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Execution Steps */}
            <div className="rounded-2xl border border-brand-black/10 bg-brand-grey p-6 shadow-[0_16px_38px_-16px_rgba(35,31,32,0.14)] sm:p-8 lg:col-span-7">
              <p className="text-[11px] font-bold tracking-[0.14em] text-brand-black/55 uppercase">
                How We Execute {service.title}
              </p>
              <div className="mt-6 space-y-5">
                {service.workflowSteps.map((step) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-xs font-bold text-brand-black">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-brand-black">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-brand-black/70">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ideal For Dark Contrast Panel */}
            <div className="flex flex-col justify-between rounded-2xl bg-brand-black p-6 text-brand-grey shadow-[0_24px_54px_-18px_rgba(35,31,32,0.28)] sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brand-teal uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Ideal Fit
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-brand-grey">
                  Best Suited For
                </h3>

                <ul className="mt-5 space-y-3.5">
                  {service.idealFor.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                        aria-hidden="true"
                      />
                      <span className="text-brand-grey/85">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-brand-grey/15 pt-5">
                <button
                  type="button"
                  onClick={() => onBookService(service.title)}
                  className="group flex w-full items-center justify-between rounded-full bg-brand-teal py-2 pr-2 pl-5 text-sm font-semibold text-brand-black transition-opacity hover:opacity-95"
                >
                  <span>Request a Custom Quote</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-black text-brand-teal transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQ Accordion */}
      <section className="border-t border-brand-black/10 py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold tracking-[0.14em] text-brand-black/55 uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] text-brand-black sm:text-3xl">
              Common Questions About {service.title}
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-brand-black/10 bg-brand-grey shadow-[0_10px_28px_-14px_rgba(35,31,32,0.12)]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqIndex((prev) => (prev === index ? -1 : index))
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-sm font-semibold text-brand-black sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-brand-black transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-brand-black/10 px-6 py-4 text-sm leading-relaxed text-brand-black/75">
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Previous / Next Service Navigator */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-brand-black/10 pt-8 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onOpenService(prevService.id)}
              className="group flex items-center gap-4 rounded-2xl border border-brand-black/10 bg-brand-grey p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-teal"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-black text-brand-teal">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-brand-black/55 uppercase">
                  Previous Service
                </p>
                <p className="font-display text-sm font-semibold text-brand-black">
                  {prevService.number} — {prevService.title}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenService(nextService.id)}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-brand-black/10 bg-brand-grey p-4 text-right shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-teal"
            >
              <div className="ml-auto">
                <p className="text-[10px] font-bold tracking-wider text-brand-black/55 uppercase">
                  Next Service
                </p>
                <p className="font-display text-sm font-semibold text-brand-black">
                  {nextService.number} — {nextService.title}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-teal text-brand-black">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </section>
    </article>
  )
}
