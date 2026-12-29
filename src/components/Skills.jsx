import { motion } from 'framer-motion'
import { Database, Layout, Server, Wrench } from 'lucide-react'
import { SKILL_GROUPS } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

const ICON_MAP = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border)] bg-[var(--bg)] py-20 transition-colors duration-200 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills across every"
          highlight="layer."
          description="Practical tools and frameworks I use to design interfaces, architect APIs, manage relational and document databases, and ship reliable web software."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.id] || Layout
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ boxShadow: '0 8px 24px -18px var(--shadow-color)' }}
                className="group flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 transition-colors duration-300 hover:border-[var(--accent)]/50"
              >
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-bold text-[var(--text)]">{group.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 pt-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition-colors group-hover:border-[var(--accent)]/30"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
