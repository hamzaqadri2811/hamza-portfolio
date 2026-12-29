import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  X,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const HOLD_DURATION_MS = 700
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Contact({ selectedServices = [], onToggleService }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [emailTouched, setEmailTouched] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('')
  const [holdProgress, setHoldProgress] = useState(0)
  const [isHolding, setIsHolding] = useState(false)

  const rafRef = useRef(null)
  const holdStartRef = useRef(null)
  const firedRef = useRef(false)

  const isEmailValid = EMAIL_REGEX.test(form.email.trim())
  const showEmailInvalid = emailTouched && form.email.trim().length > 0 && !isEmailValid

  const cancelHold = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    holdStartRef.current = null
    setIsHolding(false)
    setHoldProgress(0)
  }, [])

  useEffect(() => () => cancelHold(), [cancelHold])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const submitToWhatsApp = useCallback(() => {
    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()

    if (!name || !email || !message) {
      setError('Please fill in your name, email, and project message.')
      return false
    }

    if (!EMAIL_REGEX.test(email)) {
      setEmailTouched(true)
      setError('Please enter a valid email address.')
      return false
    }

    const lines = [
      `Hi Hamza, I'm ${name}.`,
      `Email: ${email}`,
    ]
    if (selectedServices.length > 0) {
      lines.push(`Services: ${selectedServices.join(', ')}`)
    }
    lines.push('', message)

    const whatsappLink = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`
    setLastWhatsappUrl(whatsappLink)
    window.open(whatsappLink, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
    setError('')
    setForm({ name: '', email: '', message: '' })
    setEmailTouched(false)
    return true
  }, [form, selectedServices])

  // Keyboard Enter inside form submits immediately (accessible & fast)
  const handleFormSubmit = (e) => {
    e.preventDefault()
    cancelHold()
    submitToWhatsApp()
  }

  // Hold-to-send pointer handlers (700ms)
  const startHold = (e) => {
    // Only primary mouse button or touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return
    firedRef.current = false
    setIsHolding(true)
    holdStartRef.current = performance.now()

    const tick = (now) => {
      if (holdStartRef.current == null) return
      const elapsed = now - holdStartRef.current
      const pct = Math.min(elapsed / HOLD_DURATION_MS, 1)
      setHoldProgress(pct)

      if (pct >= 1) {
        firedRef.current = true
        cancelHold()
        submitToWhatsApp()
        return
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
  }

  const endHold = () => {
    if (!firedRef.current) {
      cancelHold()
    }
  }

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-20 transition-colors duration-200 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="contact-ambient pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Direct Contact Info */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get in Touch"
              title="Let's build something"
              highlight="together."
              description="Have a web app, store, or dashboard in mind? Send a message and it will open directly in WhatsApp so we can discuss scope, timeline, and goals right away."
            />

            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-medium text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Availability
                  </p>
                  <p className="text-sm font-medium text-[var(--text)]">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Button */}
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[#111111] transition-all duration-200 hover:bg-[var(--accent-hover)] sm:w-auto"
            >
              <MessageCircle className="h-4.5 w-4.5" />
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Right Form (Opens WhatsApp pre-filled) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleFormSubmit}
              noValidate
              style={{ boxShadow: '0 14px 36px -22px var(--shadow-color)' }}
              className="rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="text-lg font-bold text-[var(--text)]">Send a Message</h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Hold the send button for 0.7s (or press Enter) to open WhatsApp with your details pre-filled.
                </p>
              </div>

              {/* Selected Services Chips (synced from Services section) */}
              {selectedServices.length > 0 && (
                <div className="mb-5">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Selected Services
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedServices.map((title) => (
                      <span
                        key={title}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent)]"
                      >
                        {title}
                        {onToggleService && (
                          <button
                            type="button"
                            onClick={() => onToggleService(title)}
                            aria-label={`Remove ${title}`}
                            className="cursor-pointer rounded-full hover:text-[var(--text)]"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    style={{ backgroundColor: 'var(--input-bg)' }}
                    className="w-full rounded-2xl border border-[var(--border)] px-4 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)]/60 outline-none transition-colors focus:border-[var(--accent)]"
                  />
                </div>

                {/* Email input with live validation orange check */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text)]"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={() => setEmailTouched(true)}
                      placeholder="your.name@gmail.com"
                      required
                      aria-invalid={showEmailInvalid}
                      style={{ backgroundColor: 'var(--input-bg)' }}
                      className={`w-full rounded-2xl border px-4 py-3 pr-10 text-sm text-[var(--text)] placeholder-[var(--muted)]/60 outline-none transition-colors ${
                        isEmailValid
                          ? 'border-[var(--accent)]'
                          : showEmailInvalid
                          ? 'border-[var(--accent)]/60'
                          : 'border-[var(--border)] focus:border-[var(--accent)]'
                      }`}
                    />
                    {isEmailValid && (
                      <motion.span
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                        aria-label="Valid email"
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--accent)]"
                      >
                        <CheckCircle2 className="h-4.5 w-4.5" />
                      </motion.span>
                    )}
                  </div>
                  {showEmailInvalid && (
                    <p className="mt-1.5 text-[11px] font-medium text-[var(--accent)]">
                      Please enter a valid email address.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, preferred stack, and timeline..."
                  required
                  style={{ backgroundColor: 'var(--input-bg)' }}
                  className="w-full resize-none rounded-2xl border border-[var(--border)] px-4 py-3 text-sm text-[var(--text)] placeholder-[var(--muted)]/60 outline-none transition-colors focus:border-[var(--accent)]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-2.5 text-xs font-medium text-[var(--text)]"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-xs font-medium text-[var(--text)]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>WhatsApp opened with your message pre-filled.</span>
                  {lastWhatsappUrl && (
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--accent)] underline underline-offset-2"
                    >
                      Open link manually
                    </a>
                  )}
                </div>
              )}

              {/* Hold-to-Send WhatsApp Button (700ms pointer hold, instant keyboard Enter/Space) */}
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <button
                  type="submit"
                  onClick={(e) => {
                    // Pointer clicks require the 700ms hold; keyboard activation (detail === 0) submits instantly
                    if (e.detail !== 0) {
                      e.preventDefault()
                    }
                  }}
                  onPointerDown={startHold}
                  onPointerUp={endHold}
                  onPointerLeave={endHold}
                  onPointerCancel={endHold}
                  aria-label="Hold for 0.7 seconds to send via WhatsApp, or press Enter"
                  className="relative inline-flex w-full cursor-pointer select-none items-center justify-center gap-2 overflow-hidden rounded-full border border-[var(--accent)] bg-[var(--bg)] px-7 py-3.5 text-sm font-semibold text-[var(--text)] transition-transform active:scale-[0.99] sm:w-auto"
                >
                  {/* Animated fill bar driven smoothly over 700ms */}
                  <span
                    aria-hidden="true"
                    style={{
                      transform: `scaleX(${holdProgress})`,
                      transformOrigin: 'left center',
                    }}
                    className="pointer-events-none absolute inset-0 bg-[var(--accent)] transition-none"
                  />
                  <span
                    className={`relative z-10 inline-flex items-center gap-2 transition-colors ${
                      holdProgress > 0.48 ? 'text-[#111111]' : 'text-[var(--text)]'
                    }`}
                  >
                    <Send className={`h-4 w-4 ${holdProgress > 0.48 ? 'text-[#111111]' : 'text-[var(--accent)]'}`} />
                    {isHolding
                      ? holdProgress > 0.85
                        ? 'Launching WhatsApp...'
                        : 'Keep holding...'
                      : 'Hold to Send via WhatsApp'}
                  </span>
                </button>
                <span className="text-[11px] text-[var(--muted)]">
                  Hold 0.7s or press <kbd className="rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-sans font-semibold text-[var(--text)]">Enter</kbd>
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
