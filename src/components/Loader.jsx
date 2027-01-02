import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const SESSION_KEY = 'hamza-loader-played'
const WORD = 'PORTFOLIO'
const COUNT_DURATION_MS = 1750
const HOLD_AT_100_MS = 120
const EXIT_DURATION_MS = 560
const FORCE_FINISH_MS = 3000

export function shouldPlayLoader() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false
  }
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== 'true'
  } catch {
    return true
  }
}

export default function Loader({ onComplete }) {
  const [percent, setPercent] = useState(0)
  const [exiting, setExiting] = useState(false)
  const completedRef = useRef(false)
  const rafRef = useRef(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    const body = document.body
    const prevRootOverflow = root.style.overflow
    const prevBodyOverflow = body.style.overflow

    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    const finish = () => {
      if (completedRef.current) return
      completedRef.current = true
      try {
        window.sessionStorage.setItem(SESSION_KEY, 'true')
      } catch {
        // Ignore sessionStorage restrictions
      }
      root.style.overflow = prevRootOverflow
      body.style.overflow = prevBodyOverflow
      onComplete()
    }

    // Safety fallback — guarantees loader can never get stuck
    const forceTimer = window.setTimeout(finish, FORCE_FINISH_MS)

    let holdTimer = null
    let exitTimer = null
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const raw = Math.min(elapsed / COUNT_DURATION_MS, 1)
      // Smooth ease-out-cubic progression
      const eased = 1 - Math.pow(1 - raw, 2.4)
      const nextPct = raw >= 1 ? 100 : Math.min(99, Math.round(eased * 100))
      setPercent(nextPct)

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        holdTimer = window.setTimeout(() => {
          setExiting(true)
          exitTimer = window.setTimeout(finish, EXIT_DURATION_MS)
        }, HOLD_AT_100_MS)
      }
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.clearTimeout(forceTimer)
      if (holdTimer) window.clearTimeout(holdTimer)
      if (exitTimer) window.clearTimeout(exitTimer)
      root.style.overflow = prevRootOverflow
      body.style.overflow = prevBodyOverflow
    }
  }, [onComplete])

  // Accessibility: ensure scroll lock lifts if component unmounts early
  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      className={`portfolio-loader${exiting ? ' portfolio-loader--exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${percent} percent`}
    >
      {/* Subtle warm radial studio glow behind character */}
      <div aria-hidden="true" className="portfolio-loader__glow" />

      {/* Huge condensed PORTFOLIO text behind the standing character — reveals letter by letter */}
      <div aria-hidden="true" className="portfolio-loader__word-wrap">
        <div className="portfolio-loader__word">
          {WORD.split('').map((letter, idx) => (
            <span
              key={idx}
              className="portfolio-loader__letter"
              style={{ animationDelay: `${idx * 65}ms` }}
            >
              {letter}
            </span>
          ))}
        </div>
        <div className="portfolio-loader__subline">
          <span>MUHAMMAD HAMZA QADRI</span>
          <span>FULL-STACK DEVELOPER</span>
        </div>
      </div>

      {/* Centered standing character overlapping in front of PORTFOLIO text */}
      <div className="portfolio-loader__stage">
        <img
          src="/character-final.png"
          alt="Muhammad Hamza Qadri"
          className="portfolio-loader__character"
          fetchPriority="high"
        />
        {/* Soft grounded floor shadow ellipse directly beneath sneakers */}
        <div aria-hidden="true" className="portfolio-loader__shadow" />
      </div>

      {/* Bottom-right corner: bold percentage counter + thin burnt-orange progress line */}
      <div className="portfolio-loader__counter">
        <div className="portfolio-loader__percent">
          {percent}
          <span className="portfolio-loader__pct-symbol">%</span>
        </div>
        <div className="portfolio-loader__track">
          <div
            className="portfolio-loader__bar"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  )
}
