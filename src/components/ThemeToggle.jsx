import { useRef } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, onToggle, compact = false }) {
  const buttonRef = useRef(null)
  const isDark = theme === 'dark'

  const handleClick = () => {
    const rect = buttonRef.current?.getBoundingClientRect()
    const origin = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: window.innerWidth - 48, y: 36 }
    onToggle(origin)
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      className={`relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] transition-colors duration-200 hover:border-[var(--accent)]/60 ${
        compact ? 'h-9 px-2.5' : 'h-10 px-1.5'
      }`}
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 ${
          !isDark
            ? 'bg-[var(--accent)] text-[#111111] shadow-sm'
            : 'text-[var(--muted)] hover:text-[var(--text)]'
        }`}
      >
        <Sun className="h-3.5 w-3.5" />
      </span>
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200 ${
          isDark
            ? 'bg-[var(--accent)] text-[#111111] shadow-sm'
            : 'text-[var(--muted)] hover:text-[var(--text)]'
        }`}
      >
        <Moon className="h-3.5 w-3.5" />
      </span>
    </button>
  )
}
