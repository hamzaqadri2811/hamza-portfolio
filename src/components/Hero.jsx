import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

function entrance(ready, initial, animate, duration, delay = 0, ease = 'easeOut') {
  return {
    initial,
    animate: ready ? animate : initial,
    transition: { duration, delay, ease },
  }
}

export default function Hero({ entranceReady = true }) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[var(--bg)] pt-20 pb-10 transition-colors duration-200 sm:pt-28"
    >
      {/* Massive bold "HAMZA" background wordmark adapting to theme.
          On mobile: positioned neatly behind the upper arch only so heading text stays 100% crisp.
          On desktop: centered behind both the arch panel and copy column. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-20 z-0 flex select-none justify-center overflow-hidden lg:inset-y-0 lg:top-0 lg:-translate-y-10 lg:items-center"
      >
        <span
          style={{ color: 'var(--watermark)' }}
          className="font-sans text-[clamp(4.4rem,22vw,18.5rem)] font-extrabold uppercase leading-none tracking-[-0.04em] transition-colors duration-300"
        >
          {PROFILE.firstName.toUpperCase()}
        </span>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column — Arch-shaped Always-Dark Studio Panel (renders FIRST on mobile) */}
        <motion.div
          {...entrance(
            entranceReady,
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0 },
            0.7,
            0,
            [0.22, 1, 0.36, 1],
          )}
          className="relative flex justify-center lg:col-span-5 lg:justify-start"
        >
          {/* Outer wrapper holds floating badge outside overflow-hidden */}
          <div className="relative w-full max-w-[260px] sm:max-w-[350px] lg:max-w-[400px]">
            {/* Explicit burnt-orange arch frame — crisp in both dark & light themes */}
            <div
              style={{ borderRadius: '200px 200px 28px 28px' }}
              className="relative p-[2px] bg-[#E85D1F]/80 shadow-2xl shadow-black/25"
            >
              {/* Doorway Arch Inner Panel — stays dark charcoal + soft burnt orange glow in BOTH themes */}
              <div
                style={{ borderRadius: '198px 198px 26px 26px' }}
                className="relative flex aspect-[4/4.65] w-full items-end justify-center overflow-hidden arch-studio-bg"
              >
                {/* Soft burnt orange studio halo behind character */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-[14%] mx-auto h-[68%] w-[84%] rounded-full bg-[radial-gradient(circle,rgba(232,93,31,0.38)_0%,rgba(232,93,31,0.1)_48%,transparent_74%)]"
                />

                {/* Soft floor shadow/glow directly beneath character's white sneakers */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-1/2 z-10 h-6 w-48 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.68)_0%,rgba(232,93,31,0.16)_52%,transparent_78%)] blur-sm"
                />

                {/* Full-body final character centered cleanly inside arch */}
                <img
                  src="/character-final.png"
                  alt="3D developer character representing Muhammad Hamza Qadri in a beige oversized jacket, black turtleneck, cream wide pants, and white sneakers"
                  width="337"
                  height="1100"
                  fetchPriority="high"
                  className="relative z-20 mx-auto mb-4 block h-[87%] w-auto max-w-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.45)] sm:mb-5 sm:h-[89%]"
                />

                {/* Subtle inner vignette blending edges seamlessly into dark arch */}
                <div aria-hidden="true" className="arch-inner-vignette pointer-events-none absolute inset-0 z-30" />
              </div>
            </div>

            {/* Floating Arch Corner Badge — white bg in light theme, dark bg in dark theme */}
            <motion.div
              {...entrance(
                entranceReady,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0 },
                0.5,
                0.35,
              )}
              style={{ boxShadow: '0 12px 30px -10px var(--shadow-color)' }}
              className="absolute -bottom-3 -right-2 z-30 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] text-[var(--text)] sm:-right-5 sm:bottom-5 sm:px-4 sm:py-2 sm:text-xs"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              MERN <span className="text-[var(--accent)]">•</span> .NET{' '}
              <span className="text-[var(--accent)]">•</span> PHP
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column — Copy, Stack Pills, CTAs */}
        <div className="relative z-10 flex flex-col items-start lg:col-span-7 lg:pl-6">
          {/* Availability badge */}
          <motion.div
            {...entrance(
              entranceReady,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0 },
              0.5,
              0.1,
            )}
            className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--text)] sm:mb-5 sm:px-4 sm:py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            {PROFILE.availability}
          </motion.div>

          {/* Editorial Heading */}
          <motion.h1
            {...entrance(
              entranceReady,
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0 },
              0.6,
              0.18,
            )}
            className="font-serif text-[2.5rem] font-medium leading-[1.06] tracking-tight text-[var(--text)] sm:text-6xl lg:text-[4.65rem]"
          >
            Hi, I&apos;m{' '}
            <span className="italic text-[var(--accent)]">{PROFILE.firstName}.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            {...entrance(
              entranceReady,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0 },
              0.55,
              0.24,
            )}
            className="mt-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted)] sm:mt-3 sm:text-sm"
          >
            {PROFILE.role}
          </motion.p>

          {/* Supporting Paragraph */}
          <motion.p
            {...entrance(
              entranceReady,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0 },
              0.55,
              0.3,
            )}
            className="mt-3.5 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:mt-5 sm:text-base"
          >
            {PROFILE.tagline}
          </motion.p>

          {/* Tech Stack Pills */}
          <motion.div
            {...entrance(
              entranceReady,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0 },
              0.5,
              0.36,
            )}
            className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2"
          >
            {PROFILE.heroTechTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]/60 sm:px-3.5 sm:py-1.5"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            {...entrance(
              entranceReady,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0 },
              0.55,
              0.42,
            )}
            className="mt-5 flex w-full flex-wrap items-center gap-2.5 sm:mt-8 sm:w-auto sm:gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-xs font-semibold text-[#111111] transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:px-7 sm:py-3.5 sm:text-sm"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-xs font-semibold text-[var(--text)] transition-all duration-200 hover:border-[var(--accent)]/60 active:scale-[0.98] sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <Mail className="h-4 w-4 text-[var(--accent)]" />
              Contact Me
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Stats Row */}
      <motion.div
        {...entrance(
          entranceReady,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0 },
          0.6,
          0.5,
        )}
        className="relative z-10 mx-auto mt-12 w-full max-w-7xl px-5 sm:px-8"
      >
        <div
          style={{ boxShadow: '0 10px 30px -15px var(--shadow-color)' }}
          className="grid grid-cols-1 divide-y divide-[var(--border)] rounded-3xl border border-[var(--border)] bg-[var(--card)] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {PROFILE.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-start justify-center px-6 py-5 sm:items-center sm:text-center lg:py-6"
            >
              <span className="text-2xl font-bold tracking-tight text-[var(--accent)] sm:text-3xl">
                {stat.value}
              </span>
              <span className="mt-1 text-sm font-semibold text-[var(--text)]">
                {stat.label}
              </span>
              <span className="mt-0.5 text-xs text-[var(--muted)]">{stat.detail}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
