import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Layers } from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'
import ProjectModalLayer from './ProjectModal'
import SectionHeading from './SectionHeading'

function ProjectImage({ src, alt, stackBadge, isLiveClient = false }) {
  const imgRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true)
    }
  }, [src])

  return (
    <div className="relative aspect-video overflow-hidden bg-[#141414]">
      {/* Skeleton shimmer shown until image finishes loading */}
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0 z-10 flex items-center justify-center"
        >
          <span className="sr-only">Loading project preview...</span>
        </div>
      )}

      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width="640"
        height="360"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <span
        className={`absolute left-3.5 top-3.5 z-20 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-sm ${
          isLiveClient
            ? 'border-[#E85D1F]/60 bg-[#111111]/92 text-[#F5F0E8]'
            : 'border-[#F5F0E8]/15 bg-[#111111]/85 text-[#E85D1F]'
        }`}
      >
        {isLiveClient && (
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E85D1F] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85D1F]" />
          </span>
        )}
        {stackBadge}
      </span>
    </div>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-20 transition-colors duration-200 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured"
            highlight="projects."
            description="End-to-end applications built across MERN, .NET, and PHP—focused on clean UX, practical business logic, and responsive performance."
          />
          <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-1.5 text-xs font-medium text-[var(--muted)]">
            {PROJECTS.length} Projects
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => {
            const hasLive = Boolean(project.liveUrl && project.liveUrl !== '#')
            const hasGithub = Boolean(project.githubUrl)

            return (
              <motion.article
                key={project.id}
                tabIndex={0}
                aria-label={`View ${project.title} project details`}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedProject(project)
                  }
                }}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.52,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ boxShadow: '0 10px 28px -20px var(--shadow-color)' }}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border bg-[var(--card)] transition-all duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                  project.featured
                    ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/35'
                    : 'border-[var(--border)] hover:border-[var(--accent)]/50'
                }`}
              >
                {/* Top Preview Image with Skeleton Loading */}
                <ProjectImage
                  src={project.image}
                  alt={`${project.title} (${project.stackBadge}) interface preview`}
                  stackBadge={project.stackBadge}
                  isLiveClient={Boolean(project.isLiveClient)}
                />
                <span className="pointer-events-none absolute right-3.5 top-3.5 z-20 rounded-full border border-white/15 bg-[#111111]/85 px-3 py-1 text-[11px] font-semibold text-[#F5F0E8] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  View details
                </span>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--text)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons (only shown for real links) or Demo Project Badge */}
                  <div className="mt-6 flex items-center gap-2.5 border-t border-[var(--border)] pt-5">
                    {hasLive || hasGithub ? (
                      <>
                        {hasLive && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(event) => event.stopPropagation()}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-[var(--accent-hover)]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {project.liveLabel || 'Live'}
                          </a>
                        )}
                        {hasGithub && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(event) => event.stopPropagation()}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]/60 hover:text-[var(--accent)]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        )}
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs font-semibold text-[var(--muted)]">
                        <Layers className="h-3.5 w-3.5 text-[var(--accent)]" />
                        Demo Project
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
      <ProjectModalLayer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
