import { useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Mail,
  Video,
} from 'lucide-react'
import { BRAND, SERVICES } from '../data/services'
import { BrandLogo } from './BrandLogo'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const TIMELINE_OPTIONS = ['1–2 Weeks', '2–4 Weeks', '1+ Month']
const CALL_DAYS = ['Tomorrow', 'This Week', 'Next Week']
const CALL_WINDOWS = ['Morning', 'Afternoon', 'Evening']
const CALL_PLATFORMS = ['Google Meet', 'Zoom', 'WhatsApp']

/**
 * Contact / CTA Section (#contact)
 *
 * Architectural two-column consultation experience:
 *  - Left (#231F20): Live-updating perforated "Apex Studio Pass" reflecting the
 *    client's active selections in real time, paired with copyable direct email
 *    and SLA guarantees.
 *  - Right (#E9E9E9): Clean dual-mode form ("Send Project Brief" or "Book 20-Min Call")
 *    with minimalist architectural underline inputs, inline validation, and
 *    formatted mailto confirmation handoff.
 */
export function ContactCTA({ selectedService, onSelectService }) {
  const [mode, setMode] = useState('brief') // 'brief' | 'call'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [timeline, setTimeline] = useState('2–4 Weeks')
  const [callDay, setCallDay] = useState('This Week')
  const [callWindow, setCallWindow] = useState('Afternoon')
  const [callPlatform, setCallPlatform] = useState('Google Meet')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const activeServiceLabel =
    selectedService || 'Full Package / All Services'

  const isFormReady =
    name.trim().length > 0 &&
    EMAIL_REGEX.test(email.trim()) &&
    (mode === 'call' || message.trim().length >= 10)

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
      nextErrors.name = 'Please enter your name.'
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (mode === 'brief' && message.trim().length < 10) {
      nextErrors.message =
        'Please share at least 10 characters about your project.'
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
      mode,
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || 'Independent / Brand Team',
      service: activeServiceLabel,
      timeline,
      callDay,
      callWindow,
      callPlatform,
      message: message.trim(),
    })
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setCompany('')
    setMessage('')
    setErrors({})
    setSubmittedData(null)
  }

  const buildMailtoHref = () => {
    if (!submittedData) return `mailto:${BRAND.email}`

    if (submittedData.mode === 'call') {
      const subject = encodeURIComponent(
        `Discovery Call Request: ${submittedData.service} — ${submittedData.name}`,
      )
      const body = encodeURIComponent(
        `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nService Focus: ${submittedData.service}\nPreferred Day: ${submittedData.callDay}\nTime Window: ${submittedData.callWindow}\nPlatform: ${submittedData.callPlatform}\n\nNotes:\n${submittedData.message || 'Looking forward to discussing our project.'}`,
      )
      return `mailto:${BRAND.email}?subject=${subject}&body=${body}`
    }

    const subject = encodeURIComponent(
      `Project Brief: ${submittedData.service} — ${submittedData.name}`,
    )
    const body = encodeURIComponent(
      `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nBrand/Company: ${submittedData.company}\nService Focus: ${submittedData.service}\nTarget Timeline: ${submittedData.timeline}\n\nProject Vision:\n${submittedData.message}`,
    )
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip bg-brand-grey py-16 text-brand-black sm:py-20 lg:py-24"
    >
      {/* Subtle radial depth wash matching Hero & Services */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_38%,rgba(35,31,32,0.04)_100%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-black/10 bg-brand-grey p-1 pr-3.5 shadow-[0_6px_18px_-8px_rgba(35,31,32,0.16)]">
              <span className="rounded-full bg-brand-teal px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-brand-black uppercase">
                Contact
              </span>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-brand-black/70 uppercase">
                Start a Conversation
              </span>
            </div>

            <h2
              id="contact-heading"
              className="mt-4 font-display text-3xl leading-[1.06] font-medium tracking-[-0.035em] text-brand-black sm:text-4xl lg:text-5xl"
            >
              Have a Vision? Let’s Make It{' '}
              <span className="relative z-10 inline-block font-semibold">
                Digital.
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-10 h-2.5 bg-brand-teal/65 sm:h-3"
                />
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-brand-black/75 sm:text-[15px]">
            Send a structured project brief or book a 20-minute discovery call—watch
            your live studio pass update as you configure your goals.
          </p>
        </div>

        {/* Main Asymmetric Concierge Grid */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Live Perforated "Apex Studio Pass" (#231F20) */}
          <aside
            aria-label="Live studio project pass"
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-brand-black bg-brand-black text-brand-grey shadow-[0_30px_70px_-20px_rgba(35,31,32,0.34)]">
              {/* Pass Top Header */}
              <div className="flex items-center justify-between border-b border-dashed border-brand-grey/20 px-6 py-5 sm:px-7">
                <BrandLogo
                  variant="dark"
                  showWordmark={false}
                  markClassName="h-7 w-auto"
                />

                <div className="text-right">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-brand-grey/55 uppercase">
                    Apex Studio Pass
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-brand-teal"
                    />
                    {submittedData
                      ? 'CONFIRMED'
                      : isFormReady
                        ? 'READY TO SEND'
                        : 'CONFIGURING'}
                  </span>
                </div>
              </div>

              {/* Pass Dynamic Live Preview Body */}
              <div className="space-y-5 px-6 py-6 sm:px-7">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.14em] text-brand-grey/50 uppercase">
                    Prepared For
                  </p>
                  <p className="mt-1 truncate font-display text-xl font-semibold tracking-[-0.02em] text-brand-grey">
                    {name.trim() || 'Your Name'}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-brand-grey/65">
                    {company.trim() || email.trim() || 'Brand or Startup Team'}
                  </p>
                </div>

                {/* Live Service & Schedule Grid */}
                <div className="grid grid-cols-1 gap-3 border-y border-brand-grey/15 py-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-brand-grey/50 uppercase">
                      Service Focus
                    </p>
                    <p className="mt-1 break-words text-xs font-semibold text-brand-teal sm:text-sm">
                      {activeServiceLabel}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-brand-grey/50 uppercase">
                      {mode === 'call' ? 'Call Slot' : 'Target Timeline'}
                    </p>
                    <p className="mt-1 break-words text-xs font-semibold text-brand-grey sm:text-sm">
                      {mode === 'call'
                        ? `${callDay} • ${callWindow}`
                        : timeline}
                    </p>
                  </div>
                </div>

                {/* Direct Contact Action Strip inside Pass */}
                <div className="rounded-2xl border border-brand-grey/15 bg-brand-grey/[0.04] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold tracking-[0.14em] text-brand-teal uppercase">
                        Direct Email Desk
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="mt-0.5 block truncate text-sm font-medium text-brand-grey underline decoration-brand-grey/30 underline-offset-4 hover:text-brand-teal hover:decoration-brand-teal"
                      >
                        {BRAND.email}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-grey/10 px-3.5 py-1.5 text-xs font-medium text-brand-grey transition-colors hover:bg-brand-teal hover:text-brand-black"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied</span>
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

                {/* Footer Guarantees */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-medium text-brand-grey/65">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock
                      className="h-3.5 w-3.5 text-brand-teal"
                      aria-hidden="true"
                    />
                    {BRAND.responsePromise}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe
                      className="h-3.5 w-3.5 text-brand-teal"
                      aria-hidden="true"
                    />
                    Remote Worldwide
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Clean Architectural Dual-Mode Form */}
          <div className="rounded-3xl border border-brand-black/10 bg-brand-grey p-6 shadow-[0_24px_60px_-20px_rgba(35,31,32,0.16)] sm:p-8 lg:col-span-7 lg:p-10">
            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col justify-center py-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal text-brand-black">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-brand-black sm:text-3xl">
                  {submittedData.mode === 'call'
                    ? `Call Request Ready, ${submittedData.name}!`
                    : `Project Brief Ready, ${submittedData.name}!`}
                </h3>

                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-brand-black/75">
                  {submittedData.mode === 'call'
                    ? `We formatted your 20-minute ${submittedData.callPlatform} consultation request for ${submittedData.callDay} (${submittedData.callWindow}) regarding ${submittedData.service}.`
                    : `We formatted your ${submittedData.timeline} inquiry for ${submittedData.service}. Launch it directly in your email app below to send.`}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-brand-black/10 py-5 text-xs sm:grid-cols-3">
                  <div>
                    <dt className="font-semibold tracking-wider text-brand-black/55 uppercase">
                      Reply Email
                    </dt>
                    <dd className="mt-1 font-semibold text-brand-black">
                      {submittedData.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wider text-brand-black/55 uppercase">
                      Service
                    </dt>
                    <dd className="mt-1 font-semibold text-brand-black">
                      {submittedData.service}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold tracking-wider text-brand-black/55 uppercase">
                      {submittedData.mode === 'call' ? 'Slot' : 'Timeline'}
                    </dt>
                    <dd className="mt-1 font-semibold text-brand-black">
                      {submittedData.mode === 'call'
                        ? `${submittedData.callDay} • ${submittedData.callWindow}`
                        : submittedData.timeline}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href={buildMailtoHref()}
                    className="group inline-flex items-center gap-3.5 rounded-full bg-brand-black py-1.5 pr-1.5 pl-6 text-sm font-medium text-brand-grey shadow-[0_14px_28px_-10px_rgba(35,31,32,0.42)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>Send via Email App</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-teal text-brand-black transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-brand-black/20 px-5 py-2.5 text-sm font-medium text-brand-black transition-colors hover:border-brand-black hover:bg-brand-black hover:text-brand-grey"
                  >
                    Create Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Mode Toggle Pill: Brief vs Discovery Call */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-black/10 pb-5">
                  <div
                    role="tablist"
                    aria-label="Contact preference"
                    className="inline-flex rounded-full border border-brand-black/15 bg-brand-black/[0.03] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'brief'}
                      onClick={() => {
                        setMode('brief')
                        setErrors({})
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        mode === 'brief'
                          ? 'bg-brand-black text-brand-grey shadow-sm'
                          : 'text-brand-black/65 hover:text-brand-black'
                      }`}
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Brief</span>
                    </button>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={mode === 'call'}
                      onClick={() => {
                        setMode('call')
                        setErrors({})
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        mode === 'call'
                          ? 'bg-brand-black text-brand-grey shadow-sm'
                          : 'text-brand-black/65 hover:text-brand-black'
                      }`}
                    >
                      <Video className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Book 20-Min Call</span>
                    </button>
                  </div>

                  <span className="text-xs font-medium text-brand-black/55">
                    {mode === 'call'
                      ? 'Free consultation call'
                      : 'Zero-obligation scope'}
                  </span>
                </div>

                {/* Row 1: Name & Email (Architectural Underline Inputs) */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase"
                    >
                      01 / Full Name *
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
                      className={`mt-1.5 w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-brand-black placeholder:text-brand-black/35 focus:outline-none ${
                        errors.name
                          ? 'border-brand-black'
                          : 'border-brand-black/15 focus:border-brand-teal'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-brand-black"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase"
                    >
                      02 / Email Address *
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
                      className={`mt-1.5 w-full border-b-2 bg-transparent py-2.5 text-sm font-medium text-brand-black placeholder:text-brand-black/35 focus:outline-none ${
                        errors.email
                          ? 'border-brand-black'
                          : 'border-brand-black/15 focus:border-brand-teal'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-brand-black"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Service Focus Select & Brand/Company */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase"
                    >
                      03 / Service Interest
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={selectedService}
                      onChange={(event) => onSelectService(event.target.value)}
                      className="mt-1.5 w-full border-b-2 border-brand-black/15 bg-brand-grey py-2.5 text-sm font-medium text-brand-black focus:border-brand-teal focus:outline-none"
                    >
                      <option value="">Full Package / All Services</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.number} — {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase"
                    >
                      04 / Brand or Company{' '}
                      <span className="font-normal text-brand-black/45 normal-case">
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
                      placeholder="Your brand name"
                      className="mt-1.5 w-full border-b-2 border-brand-black/15 bg-transparent py-2.5 text-sm font-medium text-brand-black placeholder:text-brand-black/35 focus:border-brand-teal focus:outline-none"
                    />
                  </div>
                </div>

                {/* Conditional Mode Controls: Timeline vs Call Slot */}
                {mode === 'brief' ? (
                  <div>
                    <span className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase">
                      05 / Target Delivery Window
                    </span>
                    <div
                      role="group"
                      aria-label="Target delivery window"
                      className="mt-2.5 flex flex-wrap gap-2"
                    >
                      {TIMELINE_OPTIONS.map((option) => {
                        const isSelected = timeline === option
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTimeline(option)}
                            aria-pressed={isSelected}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                              isSelected
                                ? 'bg-brand-teal text-brand-black shadow-sm'
                                : 'border border-brand-black/15 text-brand-black/70 hover:border-brand-black hover:text-brand-black'
                            }`}
                          >
                            {option}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        Preferred Day
                      </span>
                      <div className="mt-2 flex flex-col gap-1.5">
                        {CALL_DAYS.map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setCallDay(day)}
                            aria-pressed={callDay === day}
                            className={`rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all ${
                              callDay === day
                                ? 'bg-brand-teal text-brand-black'
                                : 'border border-brand-black/15 text-brand-black/75 hover:border-brand-black'
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Time Window
                      </span>
                      <div className="mt-2 flex flex-col gap-1.5">
                        {CALL_WINDOWS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setCallWindow(slot)}
                            aria-pressed={callWindow === slot}
                            className={`rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all ${
                              callWindow === slot
                                ? 'bg-brand-teal text-brand-black'
                                : 'border border-brand-black/15 text-brand-black/75 hover:border-brand-black'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase">
                        <Video className="h-3.5 w-3.5" aria-hidden="true" />
                        Call Platform
                      </span>
                      <div className="mt-2 flex flex-col gap-1.5">
                        {CALL_PLATFORMS.map((platform) => (
                          <button
                            key={platform}
                            type="button"
                            onClick={() => setCallPlatform(platform)}
                            aria-pressed={callPlatform === platform}
                            className={`rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all ${
                              callPlatform === platform
                                ? 'bg-brand-teal text-brand-black'
                                : 'border border-brand-black/15 text-brand-black/75 hover:border-brand-black'
                            }`}
                          >
                            {platform}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Brief / Notes Textarea */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-bold tracking-[0.12em] text-brand-black/75 uppercase"
                  >
                    {mode === 'call'
                      ? '06 / Agenda Notes (Optional)'
                      : '06 / Project Vision & Goals *'}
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
                    placeholder={
                      mode === 'call'
                        ? 'Any links or quick context you want us to review before the call...'
                        : 'Share what you are building, target audience, or deliverables needed...'
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    className={`mt-1.5 w-full resize-y border-b-2 bg-transparent py-2.5 text-sm font-medium text-brand-black placeholder:text-brand-black/35 focus:outline-none ${
                      errors.message
                        ? 'border-brand-black'
                        : 'border-brand-black/15 focus:border-brand-teal'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-brand-black"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs font-medium text-brand-black/55">
                    {BRAND.tagline}
                  </p>

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-3.5 rounded-full bg-brand-black py-1.5 pr-1.5 pl-6 text-sm font-medium text-brand-grey shadow-[0_14px_28px_-10px_rgba(35,31,32,0.42)] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <span>
                      {mode === 'call'
                        ? 'Request Discovery Call'
                        : 'Prepare Project Brief'}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-teal text-brand-black transition-transform group-hover:translate-x-0.5">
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
