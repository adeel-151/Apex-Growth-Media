import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  PenTool,
  Rocket,
  ShieldCheck,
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
 * Presents Apex Growth Media's 4-phase delivery methodology through a connected
 * interactive progress stepper, detailed phase blueprint inspector, animated SVG
 * milestone ring, and direct service-to-contact shortcuts.
 */
export function Process({ onSelectService }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activePhase = PROCESS_PHASES[activeIndex]
  const ActiveIcon = PHASE_ICONS[activePhase.icon] || Compass

  // SVG progress ring geometry (radius 44 -> circumference ~ 276.46)
  const radius = 44
  const circumference = 2 * Math.PI * radius
  const strokeOffset =
    circumference - (activePhase.progress / 100) * circumference

  const handleStartFromProcess = (serviceTitle = '') => {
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
      className="relative overflow-hidden border-t border-brand-black/10 bg-brand-grey py-16 text-brand-black sm:py-20 lg:py-24"
    >
      {/* Soft radial depth wash matching Hero & Services */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_38%,rgba(35,31,32,0.04)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header Row + Live Progress Bar Pill */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-black/10 bg-brand-grey p-1 pr-3.5 shadow-[0_6px_18px_-8px_rgba(35,31,32,0.16)]">
              <span className="rounded-full bg-brand-teal px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-brand-black uppercase">
                04
              </span>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-brand-black/70 uppercase">
                Our Delivery Process
              </span>
            </div>

            <h2
              id="process-heading"
              className="mt-4 font-display text-3xl leading-[1.08] font-medium tracking-[-0.035em] text-brand-black sm:text-4xl lg:text-[2.75rem]"
            >
              A Transparent Blueprint From{' '}
              <span className="relative z-10 inline-block font-semibold">
                Vision to Launch
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-2.5 bg-brand-teal/65"
                />
              </span>
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-brand-black/75 sm:text-[15px]">
              Select any stage below to inspect exact deliverables, turnaround
              windows, and how our creative and engineering teams collaborate.
            </p>
          </div>

          {/* Live Stage Progress Pill */}
          <div className="inline-flex items-center gap-4 self-start rounded-2xl border border-brand-black/10 bg-brand-grey px-4 py-3 shadow-[0_12px_28px_-12px_rgba(35,31,32,0.15)] lg:self-auto">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-brand-black/55 uppercase">
                Active Stage
              </p>
              <p className="font-display text-sm font-semibold text-brand-black">
                Step {activePhase.step} of 0{PROCESS_PHASES.length}
              </p>
            </div>
            <div className="h-2 w-28 overflow-hidden rounded-full bg-brand-black/10 sm:w-36">
              <div
                className="h-full rounded-full bg-brand-teal transition-all duration-500 ease-out"
                style={{ width: `${activePhase.progress}%` }}
              />
            </div>
            <span className="font-display text-sm font-bold text-brand-black">
              {activePhase.progress}%
            </span>
          </div>
        </div>

        {/* Connected Horizontal Progress Stepper (4 Interactive Phase Nodes) */}
        <div className="relative mt-10">
          {/* Desktop Connecting Progress Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-[12%] left-[12%] hidden h-1 rounded-full bg-brand-black/10 lg:block"
          >
            <div
              className="h-full rounded-full bg-brand-teal transition-all duration-500 ease-out"
              style={{
                width: `${(activeIndex / (PROCESS_PHASES.length - 1)) * 100}%`,
              }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Project delivery phases"
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {PROCESS_PHASES.map((phase, index) => {
              const Icon = PHASE_ICONS[phase.icon] || Compass
              const isActive = index === activeIndex
              const isCompleted = index < activeIndex

              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  id={`process-tab-${phase.id}`}
                  aria-selected={isActive}
                  aria-controls={`process-panel-${phase.id}`}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-200 sm:p-5 ${
                    isActive
                      ? '-translate-y-1 border-brand-black bg-brand-black text-brand-grey shadow-[0_20px_44px_-14px_rgba(35,31,32,0.38)]'
                      : 'border-brand-black/10 bg-brand-grey text-brand-black shadow-[0_12px_30px_-14px_rgba(35,31,32,0.14)] hover:-translate-y-0.5 hover:border-brand-teal'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? 'bg-brand-teal text-brand-black'
                          : isCompleted
                            ? 'bg-brand-teal/25 text-brand-black'
                            : 'bg-brand-black text-brand-teal group-hover:bg-brand-teal group-hover:text-brand-black'
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase ${
                        isActive
                          ? 'bg-brand-grey/15 text-brand-teal'
                          : isCompleted
                            ? 'bg-brand-teal text-brand-black'
                            : 'border border-brand-black/10 bg-brand-black/[0.04] text-brand-black/60'
                      }`}
                    >
                      {isCompleted ? 'Done' : `Step ${phase.step}`}
                    </span>
                  </div>

                  <p
                    className={`mt-4 font-display text-base font-semibold tracking-[-0.02em] ${
                      isActive ? 'text-brand-grey' : 'text-brand-black'
                    }`}
                  >
                    {phase.shortTitle}
                  </p>

                  <p
                    className={`mt-1 text-xs font-medium ${
                      isActive ? 'text-brand-grey/70' : 'text-brand-black/60'
                    }`}
                  >
                    {phase.duration}
                  </p>
                </button>
              )
            })}
          </div>
        </div>

        {/* Detailed Interactive Phase Blueprint Panel */}
        <div
          role="tabpanel"
          id={`process-panel-${activePhase.id}`}
          aria-labelledby={`process-tab-${activePhase.id}`}
          className="mt-6 grid grid-cols-1 overflow-hidden rounded-2xl border border-brand-black/15 shadow-[0_24px_60px_-20px_rgba(35,31,32,0.2)] lg:grid-cols-12"
        >
          {/* Left Panel: Detailed Phase Breakdown & Deliverables */}
          <div className="flex flex-col justify-between bg-brand-grey p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-black px-3.5 py-1 text-[11px] font-semibold tracking-wider text-brand-teal uppercase">
                  <ActiveIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  {activePhase.phaseTag}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-black/15 bg-brand-black/[0.04] px-3 py-1 text-xs font-semibold text-brand-black/75">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {activePhase.duration}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl leading-snug font-semibold tracking-[-0.03em] text-brand-black sm:text-3xl">
                {activePhase.headline}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-brand-black/75 sm:text-[15px]">
                {activePhase.summary}
              </p>

              {/* Deliverables List */}
              <div className="mt-6">
                <p className="text-[11px] font-bold tracking-[0.14em] text-brand-black/55 uppercase">
                  Key Phase Deliverables
                </p>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activePhase.deliverables.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-brand-black/10 bg-brand-black/[0.03] p-3.5"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-black"
                          aria-hidden="true"
                        />
                        <p className="text-xs font-semibold text-brand-black">
                          {item.title}
                        </p>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-brand-black/65">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Phase Stepper Controls & Direct CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-black/10 pt-5">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  disabled={activeIndex === 0}
                  aria-label="Previous phase"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-black/15 px-3.5 text-xs font-semibold text-brand-black transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-grey disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-brand-black/15 disabled:hover:bg-transparent disabled:hover:text-brand-black"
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
                  aria-label="Next phase"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-black/15 px-3.5 text-xs font-semibold text-brand-black transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-grey disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-brand-black/15 disabled:hover:bg-transparent disabled:hover:text-brand-black"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleStartFromProcess(activePhase.servicesInvolved[0])
                }
                className="group inline-flex items-center gap-3 rounded-full bg-brand-black py-1.5 pr-1.5 pl-5 text-xs font-medium text-brand-grey transition-all duration-200 hover:-translate-y-0.5 sm:text-sm"
              >
                <span>Start Your Project</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-teal text-brand-black transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Panel: Dark Telemetry & Radial Progress Gauge */}
          <div className="flex flex-col justify-between bg-brand-black p-6 text-brand-grey sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="flex items-center justify-between border-b border-brand-grey/15 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brand-teal uppercase">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-brand-teal"
                  />
                  Milestone Progress
                </span>
                <span className="text-xs font-medium text-brand-grey/60">
                  Stage {activePhase.step} / 0{PROCESS_PHASES.length}
                </span>
              </div>

              {/* Animated SVG Radial Progress Gauge + Client Milestone Gate */}
              <div className="mt-6 flex items-center gap-5 rounded-2xl border border-brand-grey/15 bg-brand-grey/[0.04] p-5">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <svg
                    viewBox="0 0 100 100"
                    className="h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="rgba(233, 233, 233, 0.14)"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke="#37AB9C"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeOffset}
                      className="transition-all duration-500 ease-out"
                    />
                  </svg>
                  <span className="absolute font-display text-lg font-semibold text-brand-grey">
                    {activePhase.progress}%
                  </span>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-brand-teal uppercase">
                    Client Sign-Off Gate
                  </p>
                  <p className="mt-1 font-display text-base font-semibold leading-snug text-brand-grey">
                    {activePhase.clientOutcome}
                  </p>
                </div>
              </div>

              {/* Collaborating Services in this Phase */}
              <div className="mt-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-grey/55 uppercase">
                  Teams Collaborating Here
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activePhase.servicesInvolved.map((serviceName) => (
                    <button
                      key={serviceName}
                      type="button"
                      onClick={() => handleStartFromProcess(serviceName)}
                      className="rounded-full border border-brand-grey/20 bg-brand-grey/[0.06] px-3.5 py-1.5 text-xs font-medium text-brand-grey transition-colors hover:border-brand-teal hover:bg-brand-teal hover:text-brand-black"
                    >
                      {serviceName}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Client Assurance Strip */}
            <div className="mt-8 flex items-center gap-3 rounded-xl border border-brand-teal/30 bg-brand-teal/10 p-4">
              <ShieldCheck
                className="h-5 w-5 shrink-0 text-brand-teal"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-brand-grey/85">
                Clear checkpoints at every stage—zero surprise scope changes and
                full source handover upon completion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
