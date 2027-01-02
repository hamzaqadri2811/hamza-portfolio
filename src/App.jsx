import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import Loader, { shouldPlayLoader } from './components/Loader'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = localStorage.getItem('hamza-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage access errors
  }
  return 'dark'
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [selectedServices, setSelectedServices] = useState([])
  const [loaderKey, setLoaderKey] = useState(0)
  const [loaderComplete, setLoaderComplete] = useState(() => !shouldPlayLoader())

  const handleLoaderComplete = useCallback(() => {
    setLoaderComplete(true)
  }, [])

  const handleReplayLoader = useCallback(() => {
    if (!loaderComplete) return
    window.scrollTo({ top: 0, behavior: 'instant' })
    setLoaderKey((k) => k + 1)
    setLoaderComplete(false)
  }, [loaderComplete])

  // Keep DOM attribute, meta theme-color, and localStorage synced
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const meta = document.getElementById('theme-color-meta')
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#F5F0E8' : '#111111')
    }
    try {
      localStorage.setItem('hamza-theme', theme)
    } catch {
      // Ignore storage access errors
    }
  }, [theme])

  // Theme toggle with View Transitions API circular reveal (600ms), respecting reduced motion
  const handleToggleTheme = useCallback(
    (origin) => {
      const nextTheme = theme === 'dark' ? 'light' : 'dark'
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (!document.startViewTransition || prefersReduced) {
        setTheme(nextTheme)
        return
      }

      const x = origin?.x ?? window.innerWidth - 48
      const y = origin?.y ?? 36
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme)
          document.documentElement.setAttribute('data-theme', nextTheme)
        })
      })

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 600,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
    },
    [theme],
  )

  const handleToggleService = useCallback((serviceTitle) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle)
        ? prev.filter((item) => item !== serviceTitle)
        : [...prev, serviceTitle],
    )
  }, [])

  const handleClearServices = useCallback(() => {
    setSelectedServices([])
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
        {!loaderComplete && <Loader key={loaderKey} onComplete={handleLoaderComplete} />}
        <Navbar theme={theme} onToggleTheme={handleToggleTheme} onReplayLoader={handleReplayLoader} />
        <main>
          <Hero entranceReady={loaderComplete} />
          <About />
          <Skills />
          <Projects />
          <Services
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            onClearServices={handleClearServices}
          />
          <Contact
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
          />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  )
}
