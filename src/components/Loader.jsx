import { useLayoutEffect, useRef } from 'react'

const SESSION_KEY = 'hamza-loader-played'
const REPEAT_VISIT = (() => {
  if (
    typeof window === 'undefined' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return false
  }

  try {
    const hasPlayed = window.sessionStorage.getItem(SESSION_KEY) === 'true'
    if (!hasPlayed) window.sessionStorage.setItem(SESSION_KEY, 'true')
    return hasPlayed
  } catch {
    return false
  }
})()

const TIME_SCALE = REPEAT_VISIT ? 0.486486 : 1
const MAX_DURATION = REPEAT_VISIT ? 2000 : 3950

export default function Loader({ onComplete }) {
  const completed = useRef(false)
  const completeRef = useRef(() => {})

  useLayoutEffect(() => {
    const root = document.documentElement
    const body = document.body
    const previousRootOverflow = root.style.overflow
    const previousBodyOverflow = body.style.overflow

    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    const complete = () => {
      if (completed.current) return
      completed.current = true
      root.style.overflow = previousRootOverflow
      body.style.overflow = previousBodyOverflow
      onComplete()
    }

    completeRef.current = complete
    const fallbackTimer = window.setTimeout(complete, MAX_DURATION)

    return () => {
      window.clearTimeout(fallbackTimer)
      root.style.overflow = previousRootOverflow
      body.style.overflow = previousBodyOverflow
      completeRef.current = () => {}
    }
  }, [onComplete])

  const handleAnimationEnd = (event) => {
    if (event.target === event.currentTarget && event.animationName === 'loader-exit') {
      completeRef.current()
    }
  }

  return (
    <div
      className={`cartoon-loader${REPEAT_VISIT ? ' cartoon-loader--repeat' : ''}`}
      style={{ '--loader-time-scale': TIME_SCALE }}
      role="status"
      aria-label="Loading portfolio"
      onAnimationEnd={handleAnimationEnd}
    >
      <svg
        className="cartoon-loader__logo"
        viewBox="0 0 370 160"
        role="img"
        aria-label="Hamza Qadri"
      >
        <g className="loader__part loader__head">
          <path
            className="loader__shape"
            pathLength="1"
            d="M39 45c0-18 13-31 32-31s32 13 32 31v14c0 18-14 32-32 32S39 77 39 59V45Z"
          />
          <path className="loader__shape" pathLength="1" d="M40 49c-8-2-10 9-2 13m64-13c8-2 10 9 2 13" />
          <path className="loader__shape" pathLength="1" d="M58 53v2m27-2v2m-20 15c4 5 12 5 16 0" />
        </g>
        <g className="loader__part loader__cap">
          <path
            className="loader__shape"
            pathLength="1"
            d="M38 39c2-18 14-29 32-29 14 0 25 8 30 20l-16 4c-7-7-20-8-30-1l-8 9-8-3Z"
          />
          <path className="loader__shape" pathLength="1" d="M38 38c-7 1-13 5-17 11 8 1 16 0 23-4" />
        </g>
        <g className="loader__part loader__hoodie">
          <path
            className="loader__shape"
            pathLength="1"
            d="M47 82 34 89c-7 4-11 12-11 21v35h99v-35c0-9-4-17-12-21l-13-7-26 12-24-12Z"
          />
          <path className="loader__shape" pathLength="1" d="m62 91 9 12 9-12m-9 12v18m-6-18-4 8m16-8 4 8" />
          <path className="loader__shape" pathLength="1" d="M38 104v23m78-23v23" />
        </g>
        <g className="loader__part loader__wave">
          <path
            className="loader__shape"
            pathLength="1"
            d="M104 91c7-8 12-14 15-22l1-16c0-4 6-5 8-1l2 11 3-14c1-4 7-3 7 1v14l4-10c2-4 7-2 6 2l-4 15c-2 11-8 19-18 26l-12 9-12-15Z"
          />
        </g>
        <g className="loader__part loader__laptop">
          <path className="loader__shape" pathLength="1" d="M8 101h39v31H8z" />
          <path className="loader__shape" pathLength="1" d="M4 135h49l-5 6H9l-5-6Z" />
          <path className="loader__shape" pathLength="1" d="M15 109h25v16H15z" />
          <path className="loader__shape" pathLength="1" d="M33 95c5 3 9 8 11 14" />
        </g>
        <g className="loader__lettering">
          <text className="loader__text loader__text-small" x="157" y="61">
            hamza
          </text>
          <text className="loader__text loader__text-large" x="154" y="125">
            qadri
          </text>
        </g>
      </svg>
    </div>
  )
}
