import { Mail, MessageCircle } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolioData'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      style={{ backgroundColor: 'var(--footer-bg)' }}
      className="border-t border-[var(--border)] py-10 transition-colors duration-200"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <Logo className="h-9 w-9 shrink-0" />
          <div>
            <p className="text-sm font-bold text-[var(--text)]">
              Muhammad Hamza<span className="text-[#FF4D00]">.</span>
            </p>
            <p className="text-[10px] tracking-[0.18em] text-[var(--muted)]">Qadri</p>
            <p className="mt-0.5 text-xs text-[var(--muted)]">{PROFILE.role}</p>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--accent)]"
          >
            <Mail className="h-3.5 w-3.5" />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--accent)]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
          <span className="text-xs text-[var(--muted)]">© {year}</span>
        </div>
      </div>
    </footer>
  )
}
