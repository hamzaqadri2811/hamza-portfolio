import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { ABOUT } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-20 transition-colors duration-200 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Photo — Matching Always-Dark Arch Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[400px]">
              {/* Explicit burnt-orange arch frame — crisp in both themes */}
              <div
                style={{ borderRadius: '182px 182px 28px 28px' }}
                className="relative bg-[#E85D1F]/80 p-[2px] shadow-xl shadow-black/20"
              >
                {/* Arch doorway container — keeps dark studio background in both themes */}
                <div
                  style={{ borderRadius: '180px 180px 26px 26px' }}
                  className="relative flex aspect-[5/4.85] w-full justify-center overflow-hidden arch-studio-bg"
                >
                  {/* Soft warm orange studio glow behind upper body */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-[12%] mx-auto h-[72%] w-[84%] rounded-full bg-[radial-gradient(circle,rgba(232,93,31,0.34)_0%,rgba(232,93,31,0.08)_50%,transparent_76%)]"
                  />

                  {/* Upper-body crop of the same final character */}
                  <img
                    src="/character-final.png"
                    alt="Muhammad Hamza Qadri wearing a beige oversized jacket and black turtleneck"
                    width="337"
                    height="1100"
                    loading="lazy"
                    className="relative z-10 mt-6 h-[178%] w-auto max-w-none object-contain object-top drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)] transition-transform duration-500 hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="arch-inner-vignette pointer-events-none absolute inset-0 z-20"
                  />
                </div>
              </div>

              {/* Floating Name Pill at arch bottom */}
              <div
                style={{ boxShadow: '0 10px 26px -10px var(--shadow-color)' }}
                className="absolute -bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-semibold text-[var(--text)]"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                Muhammad Hamza Qadri
              </div>
            </div>
          </motion.div>

          {/* Right Bio + Skill Pill Groups (No Percentages / No Progress Bars) */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Me"
              title="Engineering reliable products with"
              highlight="clean code."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base"
            >
              {ABOUT.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </motion.div>

            {/* Quick Highlights */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ABOUT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">{item.label}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Skill Groups — Pill Tags Only */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
            >
              {ABOUT.skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4"
                >
                  <p className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {group.label}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
