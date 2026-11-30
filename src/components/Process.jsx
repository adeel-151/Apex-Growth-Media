import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  PenTool,
  Rocket,
} from 'lucide-react'
import { PROCESS_PHASES } from '../data/services'

const PHASE_ICONS = {
  compass: Compass,
  penTool: PenTool,
  code2: Code2,
  rocket: Rocket,
}

/**
 * Interactive Process Section (#process)
 *
 * Dark (#231F20) architectural delivery showcase creating dramatic contrast
 * between Services and Contact:
 *  - Left: Vertical kinetic progress timeline with an animated #37AB9C beam
 *    connecting 4 expandable stages without cluttered boxes
 *  - Right (Desktop): Sticky visual studio stage pairing curated monochrome/teal
 *    web photography with a floating milestone HUD, SVG radial progress gauge,
 *    collaborating discipline triggers, and step controls
 */
export function Process({ onSelectService }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [failedImages, setFailedImages] = useState({})

  const activePhase = PROCESS_PHASES[activeIndex]
  const ActiveIcon = PHASE_ICONS[activePhase.icon] || Compass

  // Progress beam percentage along the vertical 4-node rail (0% -> 100%)
  const verticalBeamHeight = (activeIndex / (PROCESS_PHASES.length - 1)) * 100

  // Compact SVG radial ring geometry (radius 30 -> circumference ~ 188.5)
  const radius = 30
  const circumference = 2 * Math.PI * radius
  const strokeOffset =
    circumference - (activePhase.progress / 100) * circumference

  const handleStartFromPhase = (serviceTitle = '') => {
    if (serviceTitle) {
      onSelectService(serviceTitle)
    }
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden border-y-2 border-brand-teal/70 bg-brand-black py-16 text-brand-grey sm:py-20 lg:py-24"
    >
      {/* Subtle Teal radial atmosphere on dark charcoal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(55,171,156,0.14),transparent_52%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Section Header & Segmented Progress Strip */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-grey/15 bg-brand-grey/[0.05] p-1 pr-3.5">
              <span className="rounded-full bg-brand-teal px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-brand-black uppercase">
                04
              </span>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-brand-grey/80 uppercase">
                Delivery Workflow
              </span>
            </div>

            <h2
              id="process-heading"
              className="mt-4 font-display text-3xl leading-[1.08] font-medium tracking-[-0.035em] text-brand-grey sm:text-4xl lg:text-[2.75rem]"
            >
              From First Sketch to{' '}
              <span className="font-semibold text-brand-teal">Live Growth</span>
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-brand-grey/75 sm:text-[15px]">
              Step through our four-stage production pipeline to see how
              strategy, design, engineering, and QA connect into measurable
              launches.
            </p>
          </div>

          {/* Segmented 4-Bar Step Indicator */}
          <div className="flex items-center gap-4 self-start rounded-full border border-brand-grey/15 bg-brand-grey/[0.04] px-4 py-2.5 lg:self-auto">
            <span className="text-xs font-semibold text-brand-teal">
              Phase {activePhase.step}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {PROCESS_PHASES.map((phase, idx) => (
                <button
                  key={phase.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-brand-teal'
                      : idx < activeIndex
                        ? 'w-4 bg-brand-teal/55'
                        : 'w-4 bg-brand-grey/20'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-brand-grey/70">
              {activePhase.progress}%
            </span>
          </div>
        </div>

        {/* Main Split Layout: Kinetic Vertical Timeline (Left) + Sticky Visual Stage (Right) */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Connected Vertical Beam Timeline */}
          <div className="relative lg:col-span-6">
            {/* Vertical Track Line passing cleanly through node centers */}
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-[19px] w-0.5 bg-brand-grey/15"
            >
              <div
                className="w-full bg-brand-teal transition-all duration-500 ease-out"
                style={{ height: `${verticalBeamHeight}%` }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Agency delivery phases"
              className="space-y-2"
            >
              {PROCESS_PHASES.map((phase, index) => {
                const isActive = index === activeIndex
                const isCompleted = index < activeIndex
                const Icon = PHASE_ICONS[phase.icon] || Compass
                const hasFailed = Boolean(failedImages[phase.id])

                return (
                  <div
                    key={phase.id}
                    className={`relative pl-14 transition-all duration-300 ${
                      isActive ? 'py-4' : 'py-3'
                    }`}
                  >
                    {/* Timeline Node sitting directly on the vertical rail */}
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-hidden="true"
                      onClick={() => setActiveIndex(index)}
                      className={`absolute top-4 left-0 flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                        isActive
                          ? 'bg-brand-teal text-brand-black ring-4 ring-brand-teal/25'
                          : isCompleted
                            ? 'bg-brand-teal text-brand-black'
                            : 'border border-brand-grey/25 bg-brand-black text-brand-grey/60 hover:border-brand-teal hover:text-brand-teal'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <span>{phase.step}</span>
                      )}
                    </button>

                    {/* Phase Trigger Button */}
                    <button
                      type="button"
                      role="tab"
                      id={`process-tab-${phase.id}`}
                      aria-selected={isActive}
                      aria-controls={`process-panel-${phase.id}`}
                      onClick={() => setActiveIndex(index)}
                      className="group w-full text-left"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors ${
                            isActive
                              ? 'text-brand-teal'
                              : 'text-brand-grey/45 group-hover:text-brand-teal'
                          }`}
                        >
                          {phase.phaseTag}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand-grey/15 px-2.5 py-0.5 text-[11px] font-medium text-brand-grey/60">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {phase.duration}
                        </span>
                      </div>

                      <h3
                        className={`mt-1.5 font-display text-xl font-medium tracking-[-0.025em] transition-colors sm:text-2xl ${
                          isActive
                            ? 'text-brand-grey'
                            : 'text-brand-grey/50 group-hover:text-brand-grey/85'
                        }`}
                      >
                        {phase.shortTitle}
                      </h3>
                    </button>

                    {/* Expanded Phase Details inside Timeline */}
                    {isActive && (
                      <div
                        role="tabpanel"
                        id={`process-panel-${phase.id}`}
                        aria-labelledby={`process-tab-${phase.id}`}
                        className="mt-4 border-b border-brand-grey/15 pb-6"
                      >
                        <p className="text-sm leading-relaxed text-brand-grey/80 sm:text-[15px]">
                          {phase.summary}
                        </p>

                        {/* Inline Checkmark Deliverables (clean, zero nested card clutter) */}
                        <ul className="mt-5 space-y-3">
                          {phase.deliverables.map((item) => (
                            <li
                              key={item.title}
                              className="flex items-start gap-3"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal"
                                aria-hidden="true"
                              />
                              <div>
                                <p className="text-sm font-semibold text-brand-grey">
                                  {item.title}
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-brand-grey/65">
                                  {item.detail}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>

                        {/* Mobile / Tablet Inline Visual Stage Preview */}
                        <div className="mt-5 overflow-hidden rounded-2xl border border-brand-grey/15 bg-brand-grey/[0.04] lg:hidden">
                          <div className="relative h-44 w-full overflow-hidden">
                            {!hasFailed ? (
                              <img
                                src={phase.image}
                                alt={phase.imageAlt}
                                loading="lazy"
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [phase.id]: true,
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
                            <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-brand-grey">
                                {phase.clientOutcome}
                              </span>
                              <span className="rounded-full bg-brand-teal px-2.5 py-0.5 text-[11px] font-bold text-brand-black">
                                {phase.progress}%
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                            <button
                              type="button"
                              onClick={() =>
                                handleStartFromPhase(phase.servicesInvolved[0])
                              }
                              className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-4 py-2 text-xs font-semibold text-brand-black"
                            >
                              <span>Start From Phase {phase.step}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </button>
                            <span className="text-[11px] font-medium text-brand-grey/60">
                              {phase.servicesInvolved.join(' • ')}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Live Studio Blueprint Stage (Desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-24 overflow-hidden rounded-3xl border border-brand-grey/15 bg-brand-grey/[0.04] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)]">
              {/* Visual Photo Stage with Floating HUD */}
              <div className="relative h-76 w-full overflow-hidden xl:h-84">
                {!failedImages[activePhase.id] ? (
                  <img
                    key={activePhase.id}
                    src={activePhase.image}
                    alt={activePhase.imageAlt}
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activePhase.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover grayscale contrast-[1.08] transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-brand-black text-brand-teal">
                    <ActiveIcon className="h-16 w-16" aria-hidden="true" />
                  </div>
                )}

                {/* Brand Charcoal & Teal Duotone Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-brand-teal/20 mix-blend-multiply"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-brand-black/20"
                />

                {/* Top Overlay Pill */}
                <div className="absolute top-5 right-6 left-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-teal/45 bg-brand-black/80 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-brand-teal uppercase backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-brand-teal"
                    />
                    Stage {activePhase.step} of 0{PROCESS_PHASES.length}
                  </span>

                  <span className="rounded-full border border-brand-grey/20 bg-brand-black/80 px-3 py-1 text-[11px] font-medium text-brand-grey backdrop-blur-md">
                    {activePhase.duration}
                  </span>
                </div>

                {/* Floating Milestone HUD Overlay at Bottom of Image */}
                <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between gap-4 rounded-2xl border border-brand-grey/15 bg-brand-black/85 p-4 backdrop-blur-md">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-brand-teal uppercase">
                      Client Sign-Off Gate
                    </p>
                    <p className="mt-1 truncate font-display text-base font-semibold text-brand-grey">
                      {activePhase.clientOutcome}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-brand-grey/65">
                      {activePhase.headline}
                    </p>
                  </div>

                  {/* Compact SVG Radial Completion Ring */}
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                    <svg
                      viewBox="0 0 72 72"
                      className="h-full w-full -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="36"
                        cy="36"
                        r={radius}
                        fill="none"
                        stroke="rgba(233, 233, 233, 0.16)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="36"
                        cy="36"
                        r={radius}
                        fill="none"
                        stroke="#37AB9C"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeOffset}
                        className="transition-all duration-500 ease-out"
                      />
                    </svg>
                    <span className="absolute font-display text-xs font-bold text-brand-grey">
                      {activePhase.progress}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Studio Controls & Collaborating Teams */}
              <div className="p-6 xl:p-7">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-grey/55 uppercase">
                    Teams Active in {activePhase.shortTitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activePhase.servicesInvolved.map((serviceName) => (
                      <button
                        key={serviceName}
                        type="button"
                        onClick={() => handleStartFromPhase(serviceName)}
                        className="rounded-full border border-brand-grey/20 bg-brand-grey/[0.05] px-3.5 py-1.5 text-xs font-medium text-brand-grey transition-colors hover:border-brand-teal hover:bg-brand-teal hover:text-brand-black"
                      >
                        {serviceName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step Navigation & Primary Capsule CTA */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-brand-grey/15 pt-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => Math.max(0, prev - 1))
                      }
                      disabled={activeIndex === 0}
                      aria-label="Previous workflow phase"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-grey/20 px-3.5 text-xs font-medium text-brand-grey transition-colors hover:border-brand-teal hover:text-brand-teal disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-brand-grey/20 disabled:hover:text-brand-grey"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      Prev
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          Math.min(PROCESS_PHASES.length - 1, prev + 1),
                        )
                      }
                      disabled={activeIndex === PROCESS_PHASES.length - 1}
                      aria-label="Next workflow phase"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-grey/20 px-3.5 text-xs font-medium text-brand-grey transition-colors hover:border-brand-teal hover:text-brand-teal disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-brand-grey/20 disabled:hover:text-brand-grey"
                    >
                      Next
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleStartFromPhase(activePhase.servicesInvolved[0])
                    }
                    className="group inline-flex items-center gap-3 rounded-full bg-brand-teal py-1.5 pr-1.5 pl-5 text-sm font-semibold text-brand-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-grey"
                  >
                    <span>Start From Phase {activePhase.step}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-black text-brand-teal transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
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
