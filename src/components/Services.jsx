import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, Check, Code2, LayoutDashboard, ShoppingBag, Webhook, X } from 'lucide-react'
import { SERVICES } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const SERVICE_ICONS = {
  'web-development': Code2,
  ecommerce: ShoppingBag,
  'admin-dashboard': LayoutDashboard,
  'api-development': Webhook,
}

export default function Services({ selectedServices, onToggleService, onClearServices }) {
  const [contactVisible, setContactVisible] = useState(false)

  useEffect(() => {
    const contactEl = document.getElementById('contact')
    if (!contactEl || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { threshold: 0.12 },
    )
    observer.observe(contactEl)
    return () => observer.disconnect()
  }, [])

  const handleDiscussClick = () => {
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="services"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-20 transition-colors duration-200 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="What I Do"
            title="Services tailored for"
            highlight="real growth."
            description="Click any services below to bundle them into your WhatsApp inquiry automatically."
          />
          {selectedServices.length > 0 && (
            <span className="shrink-0 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)]">
              {selectedServices.length} selected
            </span>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] || Code2
            const isSelected = selectedServices.includes(service.title)

            return (
              <motion.button
                key={service.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggleService(service.title)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ boxShadow: '0 8px 24px -18px var(--shadow-color)' }}
                className={`group flex h-full cursor-pointer flex-col rounded-3xl border p-6 text-left transition-all duration-200 hover:-translate-y-1 ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--card)] ring-1 ring-[var(--accent)]/40'
                    : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)]/50'
                }`}
              >
                <div className="mb-5 flex w-full items-center justify-between">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border transition-colors ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[#111111]'
                        : 'border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[var(--accent)]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs transition-all ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[#111111]'
                        : 'border-[var(--border)] bg-[var(--bg)] text-transparent group-hover:border-[var(--accent)]/50'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[var(--text)]">{service.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>

                <ul className="mt-5 w-full space-y-2 border-t border-[var(--border)] pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[var(--text)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>

                <span
                  className={`mt-4 inline-flex text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                    isSelected ? 'text-[var(--accent)]' : 'text-[var(--muted)] group-hover:text-[var(--text)]'
                  }`}
                >
                  {isSelected ? 'Selected for inquiry' : 'Click to select'}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Floating Stacked Chips Selection Bar (hidden once Contact/Footer is in view so nothing covers footer links) */}
      <AnimatePresence>
        {selectedServices.length > 0 && !contactVisible && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="region"
            aria-label="Selected services"
            style={{
              backgroundColor: 'var(--card)',
              boxShadow: '0 20px 45px -12px var(--shadow-color)',
            }}
            className="fixed bottom-5 left-5 right-22 z-40 mx-auto flex max-w-xl flex-col gap-3 rounded-3xl border border-[var(--accent)]/60 p-3.5 backdrop-blur-xl sm:bottom-7 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:flex-row sm:items-center sm:rounded-full sm:py-2 sm:pl-4 sm:pr-2"
          >
            {/* Stacked Chips */}
            <div className="flex flex-wrap items-center gap-1.5 sm:max-w-[340px]">
              {selectedServices.map((title) => (
                <span
                  key={title}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text)]"
                >
                  {title}
                  <button
                    type="button"
                    onClick={() => onToggleService(title)}
                    aria-label={`Remove ${title}`}
                    className="cursor-pointer rounded-full text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={onClearServices}
                className="cursor-pointer rounded-full px-2.5 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleDiscussClick}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#111111] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Discuss
                <ArrowDownRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
