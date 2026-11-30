import { useState } from 'react'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  Send,
} from 'lucide-react'
import { BRAND, SERVICES } from '../data/services'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Contact / CTA Section
 *
 * Combines a high-contrast Teal (#37AB9C) agency call-to-action panel with an
 * accessible, validated inquiry form on a dark (#231F20) card. Selecting any
 * service in the Services section synchronizes directly with the form dropdown.
 */
export function ContactCTA({ selectedService, onSelectService }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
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
      // Fallback for restricted clipboard environments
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
    if (message.trim().length < 10) {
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
      name: name.trim(),
      email: email.trim(),
      service: selectedService || 'General Inquiry',
      message: message.trim(),
    })
  }

  const handleReset = () => {
    setName('')
    setEmail('')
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
      `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nService: ${submittedData.service}\n\nProject Details:\n${submittedData.message}`,
    )
    return `mailto:${BRAND.email}?subject=${subject}&body=${body}`
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-brand-black/10 bg-brand-grey py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-brand-black/20 shadow-[0_24px_60px_-20px_rgba(35,31,32,0.22)] lg:grid-cols-12">
          {/* Left Panel: High-Contrast Teal CTA Details */}
          <div className="flex flex-col justify-between bg-brand-teal p-8 text-brand-black sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-black px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-brand-teal uppercase">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-brand-teal"
                />
                {BRAND.availability}
              </span>

              <h2
                id="contact-heading"
                className="mt-6 font-display text-3xl leading-tight font-semibold tracking-[-0.03em] text-brand-black sm:text-4xl"
              >
                Ready to Bring Your Vision to Life?
              </h2>

              <p className="mt-4 text-base leading-relaxed text-brand-black/85">
                Tell us what you are building—whether it is a brand overhaul,
                campaign sprint, or a full-scale web and mobile product.{' '}
                <span className="font-semibold">{BRAND.tagline}.</span>
              </p>
            </div>

            {/* Direct Contact Blocks */}
            <div className="mt-10 space-y-4">
              <div className="rounded-xl border border-brand-black/20 bg-brand-black/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-black text-brand-teal">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-brand-black/75 uppercase">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="text-sm font-bold text-brand-black underline decoration-brand-black/40 underline-offset-4 hover:decoration-brand-black"
                      >
                        {BRAND.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-black px-3 py-1.5 text-xs font-semibold text-brand-grey transition-opacity hover:opacity-90"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-brand-teal" aria-hidden="true" />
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

              <div className="flex items-center gap-3 rounded-xl border border-brand-black/20 bg-brand-black/10 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-black text-brand-teal">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-brand-black/75 uppercase">
                    Turnaround
                  </p>
                  <p className="text-sm font-bold text-brand-black">
                    {BRAND.responsePromise}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Inquiry Form */}
          <div className="bg-brand-black p-8 text-brand-grey sm:p-10 lg:col-span-7 lg:p-12">
            {submittedData ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-center rounded-xl border border-brand-teal/40 bg-brand-grey/[0.04] p-6 sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-teal text-brand-black">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-brand-grey">
                  Inquiry Prepared, {submittedData.name}!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-grey/80">
                  Thank you for reaching out regarding{' '}
                  <span className="font-semibold text-brand-teal">
                    {submittedData.service}
                  </span>
                  . We have recorded your project summary below for{' '}
                  <span className="font-semibold text-brand-grey">
                    {submittedData.email}
                  </span>
                  .
                </p>

                <div className="mt-5 rounded-lg border border-brand-grey/15 bg-brand-black p-4 text-sm text-brand-grey/85">
                  {submittedData.message}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-teal px-5 py-3 text-sm font-bold text-brand-black transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send via Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-xl border border-brand-grey/25 px-5 py-3 text-sm font-semibold text-brand-grey transition-colors hover:border-brand-teal hover:text-brand-teal"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-brand-grey/15 pb-4">
                  <h3 className="font-display text-xl font-bold text-brand-grey sm:text-2xl">
                    Start a Conversation
                  </h3>
                  <p className="mt-1 text-sm text-brand-grey/70">
                    Share your goals and we will map out the right creative and
                    technical approach.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Name Field */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold tracking-wider text-brand-grey/90 uppercase"
                    >
                      Full Name <span className="text-brand-teal">*</span>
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
                      className={`mt-2 w-full rounded-xl border bg-brand-grey/[0.05] px-4 py-3 text-sm text-brand-grey placeholder:text-brand-grey/40 focus:outline-none ${
                        errors.name
                          ? 'border-brand-teal ring-1 ring-brand-teal'
                          : 'border-brand-grey/20 focus:border-brand-teal'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-teal"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold tracking-wider text-brand-grey/90 uppercase"
                    >
                      Email Address <span className="text-brand-teal">*</span>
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
                      className={`mt-2 w-full rounded-xl border bg-brand-grey/[0.05] px-4 py-3 text-sm text-brand-grey placeholder:text-brand-grey/40 focus:outline-none ${
                        errors.email
                          ? 'border-brand-teal ring-1 ring-brand-teal'
                          : 'border-brand-grey/20 focus:border-brand-teal'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-teal"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service Selection Field */}
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-bold tracking-wider text-brand-grey/90 uppercase"
                  >
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    value={selectedService}
                    onChange={(event) => onSelectService(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-brand-grey/20 bg-brand-grey/[0.05] px-4 py-3 text-sm text-brand-grey focus:border-brand-teal focus:outline-none"
                  >
                    <option value="" className="bg-brand-black text-brand-grey">
                      Full Package / Multiple Services
                    </option>
                    {SERVICES.map((service) => (
                      <option
                        key={service.id}
                        value={service.title}
                        className="bg-brand-black text-brand-grey"
                      >
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Project Brief Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold tracking-wider text-brand-grey/90 uppercase"
                  >
                    Project Details <span className="text-brand-teal">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value)
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }))
                      }
                    }}
                    placeholder="Briefly describe your goals, timeline, and deliverables..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    className={`mt-2 w-full resize-y rounded-xl border bg-brand-grey/[0.05] px-4 py-3 text-sm text-brand-grey placeholder:text-brand-grey/40 focus:outline-none ${
                      errors.message
                        ? 'border-brand-teal ring-1 ring-brand-teal'
                        : 'border-brand-grey/20 focus:border-brand-teal'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-brand-teal"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-teal px-6 py-3.5 text-sm font-bold text-brand-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-grey sm:w-auto sm:text-base"
                >
                  Send Project Inquiry
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
