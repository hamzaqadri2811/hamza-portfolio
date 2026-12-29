import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, highlight, description, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${alignClass}`}
    >
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)] ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}{' '}
        {highlight && (
          <span className="font-serif italic font-medium text-[var(--accent)]">{highlight}</span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">{description}</p>
      )}
    </motion.div>
  )
}
