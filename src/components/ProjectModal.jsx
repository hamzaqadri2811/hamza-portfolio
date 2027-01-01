import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ExternalLink, Github, X } from 'lucide-react'

function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null)
  const [activeImage, setActiveImage] = useState(project.gallery[0])

  useEffect(() => {
    const previousActiveElement = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      previousActiveElement?.focus()
    }
  }, [onClose])

  const hasLive = Boolean(project.liveUrl && project.liveUrl !== '#')
  const hasGithub = Boolean(project.githubUrl)

  return (
    <motion.div
      className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
        className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[900px] flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] text-[var(--text)] shadow-2xl sm:max-h-[calc(100dvh-3rem)]"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)]/90 text-[var(--text)] backdrop-blur transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:right-4 sm:top-4"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <div className="bg-[var(--bg)]">
            <img
              src={activeImage}
              alt={`${project.title} project screenshot`}
              className="h-52 w-full object-contain sm:h-[340px]"
            />
          </div>

          {project.gallery.length > 1 && (
            <div className="flex gap-2 overflow-x-auto border-b border-[var(--border)] px-4 py-3 sm:px-6">
              {project.gallery.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  aria-label={`Show screenshot ${index + 1} of ${project.title}`}
                  aria-pressed={activeImage === image}
                  onClick={() => setActiveImage(image)}
                  className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors sm:h-[68px] sm:w-28 ${
                    activeImage === image
                      ? 'border-[var(--accent)]'
                      : 'border-[var(--border)] hover:border-[var(--accent)]/60'
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="p-5 sm:p-7">
            <h2 className="pr-10 text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {project.description}
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <section aria-labelledby="project-features-heading">
                <h3
                  id="project-features-heading"
                  className="text-sm font-bold uppercase tracking-wider text-[var(--muted)]"
                >
                  Features
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm leading-relaxed">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="project-tech-heading">
                <h3
                  id="project-tech-heading"
                  className="text-sm font-bold uppercase tracking-wider text-[var(--muted)]"
                >
                  Tech stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            </div>

            {(hasLive || hasGithub) && (
              <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
                {hasLive && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#111111] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {project.liveLabel || 'Live'}
                  </a>
                )}
                {hasGithub && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--accent)]"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function ProjectModalLayer({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <ProjectModal key={project.id} project={project} onClose={onClose} />
      )}
    </AnimatePresence>
  )
}
