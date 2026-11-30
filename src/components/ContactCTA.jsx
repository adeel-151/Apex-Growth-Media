import { useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Mail,
  Sparkles,
} from 'lucide-react'
import { BRAND, SERVICES } from '../data/services'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const TIMELINE_OPTIONS = [
  { id: '1-2 Weeks', label: '1–2 Weeks (Sprint)' },
  { id: '2-4 Weeks', label: '2–4 Weeks (Standard)' },
  { id: '1+ Month', label: '1+ Month (Full Product)' },
]

const NEXT_STEPS = [
  {
    step: '01',
    title: '24-Hour Brief Review',
    detail: 'A creative & technical lead reviews your goals and constraints.',
  },
  {
    step: '02',
    title: 'Discovery Call & Scope',
    detail: 'We align on milestones, deliverables, and exact service mix.',
  },
  {
    step: '03',
    title: 'Clear Proposal & Kickoff',
    detail: 'You receive a structured roadmap and transparent sprint schedule.',
  },
]

/**
 * Contact / CTA Section (#contact)
 *
 * Detailed editorial consultation desk featuring:
 *  - Section header matching Hero/Services/Process pill-badge design system
 *  - Left (#231F20): Direct contact utilities (one-click copy email, availability,
 *    "What Happens Next" roadmap, and live selected-brief preview)
 *  - Right (#E9E9E9): Interactive project brief builder with quick service pills,
 *    timeline selector, inline validation, and formatted mailto confirmation state
 */
export function ContactCTA({ selectedService, onSelectService }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [timeline, setTimeline] = useState('2-4 Weeks')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      setCopiedEmail(false)
    }
  }

  const validateForm = () => {
    const nextErrors = {}
    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        'Please share at least 10 characters about your project goals.'
    }
    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || 'Independent / Brand Team',
      service: selectedService || 'Full Package / Multiple Services',
      timeline,
      message: message.trim(),
    })
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setCompany('')
    setTimeline('2-4 Weeks')
    setMessage('')
    setErrors({})
    setSubmittedData(null)
  }

  const buildMailtoHref = () => {
    if (!submittedData) return `mailto:${BRAND.email}`
    const subject = encodeURIComponent(
      `Project Inquiry: ${submittedData.service} — ${submittedData.name}`,
    )
    const body = encodeURIComponent(
      `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nCompany/Brand: ${submittedData.company}\nService: ${submittedData.service}\nTarget Timeline: ${submittedData.timeline}\n\nProject Details:\n${submittedData.message}`,
    )
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`
  }

  const activeServiceLabel =
    selectedService || 'Full Package / Multiple Services'

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-brand-black/10 bg-brand-grey py-16 text-brand-black sm:py-20 lg:py-24"
    >
      {/* Subtle radial depth wash matching Hero, Services & Process */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_38%,rgba(35,31,32,0.04)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-black/10 bg-brand-grey p-1 pr-3.5 shadow-[0_6px_18px_-8px_rgba(35,31,32,0.16)]">
              <span className="rounded-full bg-brand-teal px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-brand-black uppercase">
                CTA
              </span>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-brand-black/70 uppercase">
                Start Your Project
              </span>
            </div>

            <h2
              id="contact-heading"
              className="mt-4 font-display text-3xl leading-[1.08] font-medium tracking-[-0.035em] text-brand-black sm:text-4xl lg:text-[2.75rem]"
            >
              Let’s Turn Your Vision Into{' '}
              <span className="relative z-10 inline-block font-semibold">
                Digital Impact
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-2.5 bg-brand-teal/65"
                />
              </span>
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-brand-black/75 sm:text-[15px]">
              Configure your project brief below—select the discipline, target
              timeline, and goals. We reply within 24 business hours.
            </p>
          </div>

          {/* Availability Status Pill */}
          <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-brand-black/10 bg-brand-black px-4 py-2 text-xs font-medium text-brand-grey shadow-[0_12px_28px_-12px_rgba(35,31,32,0.28)] lg:self-auto">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-brand-teal"
            />
            <span>{BRAND.availability}</span>
            <span className="text-brand-grey/40" aria-hidden="true">
              •
            </span>
            <span className="text-brand-teal">{BRAND.responsePromise}</span>
          </div>
        </div>

        {/* Main Split Consultation Card */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-brand-black/15 shadow-[0_26px_64px_-20px_rgba(35,31,32,0.22)] lg:grid-cols-12">
          {/* LEFT PANEL: Dark Consultation Desk & Live Brief Telemetry */}
          <div className="flex flex-col justify-between bg-brand-black p-6 text-brand-grey sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="flex items-center justify-between border-b border-brand-grey/15 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brand-teal uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Consultation Desk
                </span>
                <span className="text-xs font-medium text-brand-grey/60">
                  Direct Access
                </span>
              </div>

              {/* Direct Email Card with Copy Utility */}
              <div className="mt-6 rounded-2xl border border-brand-grey/15 bg-brand-grey/[0.04] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-brand-black">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wider text-brand-teal uppercase">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="block truncate text-sm font-semibold text-brand-grey underline decoration-brand-grey/30 underline-offset-4 transition-colors hover:text-brand-teal hover:decoration-brand-teal"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand-grey/20 bg-brand-grey/[0.06] px-3 py-1.5 text-xs font-medium text-brand-grey transition-colors hover:border-brand-teal hover:text-brand-teal"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-brand-teal"
                          aria-hidden="true"
                        />
                        <span className="text-brand-teal">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Studio Availability & Global Coverage Mini-Grid */}
              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-brand-grey/15 bg-brand-grey/[0.03] p-3.5">
                  <Clock
                    className="h-4 w-4 shrink-0 text-brand-teal"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] font-semibold tracking-wider text-brand-grey/55 uppercase">
                      Response SLA
                    </p>
                    <p className="text-xs font-semibold text-brand-grey">
                      Within 24 Hours
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-brand-grey/15 bg-brand-grey/[0.03] p-3.5">
                  <Globe
                    className="h-4 w-4 shrink-0 text-brand-teal"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] font-semibold tracking-wider text-brand-grey/55 uppercase">
                      Coverage
                    </p>
                    <p className="text-xs font-semibold text-brand-grey">
                      Remote &amp; Worldwide
                    </p>
                  </div>
                </div>
              </div>

              {/* What Happens Next Steps */}
              <div className="mt-7">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-grey/55 uppercase">
                  What Happens Next
                </p>
                <ol className="mt-3.5 space-y-3">
                  {NEXT_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-teal/20 text-[11px] font-bold text-brand-teal">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-brand-grey">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-brand-grey/65">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Live Brief Summary Card */}
            <div className="mt-8 rounded-2xl border border-brand-teal/35 bg-brand-teal/10 p-4">
              <p className="text-[10px] font-bold tracking-[0.14em] text-brand-teal uppercase">
                Live Selection Summary
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-medium text-brand-grey/80">
                  Focus:{' '}
                  <strong className="font-semibold text-brand-grey">
                    {activeServiceLabel}
                  </strong>
                </span>
                <span className="rounded-full bg-brand-black px-2.5 py-0.5 text-[11px] font-semibold text-brand-teal">
                  {timeline}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Light Grey Interactive Project Brief Builder */}
          <div className="bg-brand-grey p-6 text-brand-black sm:p-8 lg:col-span-7 lg:p-10">
            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-center rounded-2xl border border-brand-black/15 bg-brand-black/[0.03] p-6 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal text-brand-black">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-brand-black">
                  Brief Ready, {submittedData.name}!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-black/75">
                  Your inquiry for{' '}
                  <span className="font-semibold text-brand-black underline decoration-brand-teal decoration-2 underline-offset-4">
                    {submittedData.service}
                  </span>{' '}
                  is formatted and ready. Click below to launch it in your email
                  client or adjust your brief.
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-brand-black/10 bg-brand-grey p-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold tracking-wider text-brand-black/55 uppercase">
                      Contact Email
                    </dt>
                    <dd className="mt-0.5 font-semibold text-brand-black">
                      {submittedData.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wider text-brand-black/55 uppercase">
                      Target Timeline
                    </dt>
                    <dd className="mt-0.5 font-semibold text-brand-black">
                      {submittedData.timeline}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-semibold tracking-wider text-brand-black/55 uppercase">
                      Project Brief
                    </dt>
                    <dd className="mt-1 leading-relaxed text-brand-black/80">
                      {submittedData.message}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="group inline-flex items-center gap-3 rounded-full bg-brand-black py-1.5 pr-1.5 pl-6 text-sm font-medium text-brand-grey shadow-[0_12px_24px_-10px_rgba(35,31,32,0.4)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Open in Email App</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-teal text-brand-black transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-brand-black/20 px-5 py-2.5 text-sm font-medium text-brand-black transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-grey"
                  >
                    Edit or Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-brand-black/10 pb-4">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-brand-black sm:text-2xl">
                    Project Inquiry Form
                  </h3>
                  <p className="mt-1 text-xs text-brand-black/65 sm:text-sm">
                    Pick a service, select a timeframe, and share a quick overview.
                  </p>
                </div>

                {/* Quick Service Pills Selector */}
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase"
                  >
                    Select Service Focus
                  </label>

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectService('')}
                      aria-pressed={selectedService === ''}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                        selectedService === ''
                          ? 'bg-brand-black text-brand-grey shadow-sm'
                          : 'border border-brand-black/15 bg-brand-grey text-brand-black/75 hover:border-brand-teal hover:text-brand-black'
                      }`}
                    >
                      Full Package
                    </button>

                    {SERVICES.map((service) => {
                      const isSelected = selectedService === service.title
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => onSelectService(service.title)}
                          aria-pressed={isSelected}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                            isSelected
                              ? 'bg-brand-teal font-semibold text-brand-black shadow-sm'
                              : 'border border-brand-black/15 bg-brand-grey text-brand-black/75 hover:border-brand-teal hover:text-brand-black'
                          }`}
                        >
                          {service.title}
                        </button>
                      )
                    })}
                  </div>

                  {/* Accessible Select Synced with Pills */}
                  <select
                    id="contact-service"
                    name="service"
                    value={selectedService}
                    onChange={(event) => onSelectService(event.target.value)}
                    className="sr-only"
                    aria-label="Service needed"
                  >
                    <option value="">Full Package / Multiple Services</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name, Email & Company Inputs */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/80 uppercase"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value)
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }))
                        }
                      }}
                      placeholder="Alex Morgan"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-brand-black/[0.03] px-4 py-3 text-sm text-brand-black placeholder:text-brand-black/40 focus:bg-brand-grey focus:outline-none ${
                        errors.name
                          ? 'border-brand-black ring-2 ring-brand-teal'
                          : 'border-brand-black/15 focus:border-brand-teal'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-brand-black"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0 text-brand-black"
                          aria-hidden="true"
                        />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/80 uppercase"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value)
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }))
                        }
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-brand-black/[0.03] px-4 py-3 text-sm text-brand-black placeholder:text-brand-black/40 focus:bg-brand-grey focus:outline-none ${
                        errors.email
                          ? 'border-brand-black ring-2 ring-brand-teal'
                          : 'border-brand-black/15 focus:border-brand-teal'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-brand-black"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0 text-brand-black"
                          aria-hidden="true"
                        />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Company & Target Timeline Row */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/80 uppercase"
                    >
                      Company / Brand{' '}
                      <span className="font-normal text-brand-black/50 normal-case">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={company}
                      onChange={(event) => setCompany(event.target.value)}
                      placeholder="Your brand or startup"
                      className="mt-2 w-full rounded-xl border border-brand-black/15 bg-brand-black/[0.03] px-4 py-3 text-sm text-brand-black placeholder:text-brand-black/40 focus:border-brand-teal focus:bg-brand-grey focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-brand-black/80 uppercase">
                      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                      Target Timeline
                    </span>
                    <div
                      role="group"
                      aria-label="Target project timeline"
                      className="mt-2 grid grid-cols-3 gap-1.5 rounded-xl border border-brand-black/15 bg-brand-black/[0.03] p-1"
                    >
                      {TIMELINE_OPTIONS.map((option) => {
                        const isSelected = timeline === option.id
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setTimeline(option.id)}
                            aria-pressed={isSelected}
                            className={`rounded-lg px-2 py-2 text-[11px] font-semibold transition-all ${
                              isSelected
                                ? 'bg-brand-black text-brand-teal shadow-sm'
                                : 'text-brand-black/70 hover:text-brand-black'
                            }`}
                          >
                            {option.id}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>

                {/* Project Brief Textarea */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/80 uppercase"
                  >
                    Project Details <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value)
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }))
                      }
                    }}
                    placeholder="Share your project vision, target audience, or key deliverables..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    className={`mt-2 w-full resize-y rounded-xl border bg-brand-black/[0.03] px-4 py-3 text-sm text-brand-black placeholder:text-brand-black/40 focus:bg-brand-grey focus:outline-none ${
                      errors.message
                        ? 'border-brand-black ring-2 ring-brand-teal'
                        : 'border-brand-black/15 focus:border-brand-teal'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-brand-black"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0 text-brand-black"
                        aria-hidden="true"
                      />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Capsule Submit Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-brand-black/60">
                    Protected scope • Zero commitment inquiry
                  </p>

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3.5 rounded-full bg-brand-black py-1.5 pr-1.5 pl-6 text-sm font-medium text-brand-grey shadow-[0_14px_28px_-10px_rgba(35,31,32,0.4)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Send Project Inquiry</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-teal text-brand-black transition-transform duration-200 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
