import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/portfolioData'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

export default function Navbar({ theme, onToggleTheme, onReplayLoader }) {
  const [activeSection, setActiveSection] = useState('#home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = NAV_LINKS.map((link) => link.href.slice(1))
      const scrollPos = window.scrollY + 180

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(`#${sections[i]}`)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = (href) => {
    setActiveSection(href)
    setMobileOpen(false)
  }

  const handleLogoClick = (event) => {
    event.preventDefault()
    setActiveSection('#home')
    setMobileOpen(false)
    if (onReplayLoader) {
      onReplayLoader()
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header
      style={
        scrolled
          ? {
              backgroundColor: 'var(--nav-glass)',
              boxShadow: '0 8px 28px -18px var(--shadow-color)',
            }
          : undefined
      }
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--border)] py-2.5 backdrop-blur-xl'
          : 'border-b border-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={handleLogoClick}
          aria-label="Muhammad Hamza Qadri, replay intro"
          title="Replay intro"
          className="relative z-10 flex shrink-0 items-center gap-2 text-[var(--text)] transition-opacity hover:opacity-85"
        >
          <Logo className="h-8 w-8 sm:h-9 sm:w-9" />
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap text-[10px] font-bold tracking-tight min-[360px]:text-[11px] sm:text-sm">
              Muhammad Hamza<span className="text-[#FF4D00]">.</span>
            </span>
            <span className="hidden text-[10px] tracking-[0.18em] text-[var(--muted)] min-[360px]:block">
              Qadri
            </span>
          </span>
        </a>

        {/* Center Glass Pill Nav (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          style={{
            backgroundColor: 'var(--nav-glass)',
            boxShadow: scrolled ? '0 10px 30px -10px var(--shadow-color)' : 'none',
          }}
          className="hidden items-center gap-1 rounded-full border border-[var(--border)] px-2 py-1.5 backdrop-blur-xl transition-all duration-300 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    style={{ backgroundColor: 'var(--nav-pill-active)' }}
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--border)]"
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Right Controls (Desktop) */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href="#contact"
            onClick={() => handleLinkClick('#contact')}
            className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#111111] transition-all duration-200 hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            style={{ backgroundColor: 'var(--nav-glass)' }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text)] backdrop-blur-xl transition-colors hover:border-[var(--accent)]/60"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            aria-label="Mobile Navigation"
            style={{
              backgroundColor: 'var(--nav-glass)',
              boxShadow: '0 20px 40px -15px var(--shadow-color)',
            }}
            className="mx-5 mt-3 rounded-3xl border border-[var(--border)] p-4 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--card)] text-[var(--text)] border border-[var(--border)]'
                        : 'text-[var(--muted)] hover:bg-[var(--card)]/60 hover:text-[var(--text)]'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}
              <a
                href="#contact"
                onClick={() => handleLinkClick('#contact')}
                className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#111111] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Let&apos;s Talk
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
