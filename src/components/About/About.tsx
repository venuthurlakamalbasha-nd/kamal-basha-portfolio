import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Briefcase, GraduationCap, Compass, ArrowUpRight, Layers } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { LEARNING_PROGRESSION, TIMELINE_ENTRIES, type TimelineEntry } from '../../data/experience'
import { SectionHeader } from '../common/SectionHeader'

const KIND_ICON: Record<TimelineEntry['kind'], typeof GraduationCap> = {
  Education: GraduationCap,
  Training: Layers,
  Internship: Briefcase,
  Achievement: Award,
  Milestone: Compass,
}

export function About() {
  const [selectedKind, setSelectedKind] = useState<'All' | TimelineEntry['kind']>('All')

  const filtered =
    selectedKind === 'All'
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((t) => t.kind === selectedKind)

  const filterTabs: Array<'All' | TimelineEntry['kind']> = [
    'All',
    'Training',
    'Internship',
    'Education',
    'Achievement',
  ]

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Bio Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <SectionHeader
              index="01"
              label="About Me"
              title="From foundational code to intelligent systems."
            />

            <p className="mt-6 text-[1.03rem] leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.introduction}
            </p>

            <blockquote className="mt-7 border-l-2 border-[var(--accent-cyan)] pl-5 font-display text-lg font-medium leading-snug text-[var(--text-primary)]">
              {PROFILE.statement}
            </blockquote>

            {/* Technical Interests */}
            <div className="mt-10">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Technical Interests
              </h3>
              <ul className="mt-4 space-y-2.5">
                {PROFILE.technicalInterests.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-cyan)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Career Goals */}
            <div className="mt-10 border-t border-[var(--border-hairline)] pt-7">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Career Goals
              </h3>
              <ul className="mt-4 space-y-2.5">
                {PROFILE.careerGoals.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span className="font-mono-tech text-[11px] text-[var(--accent-cyan)]">→</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Interactive Timeline Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Education, Experience &amp; Recognition
              </span>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter timeline">
                {filterTabs.map((tab) => {
                  const active = selectedKind === tab
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedKind(tab)}
                      className={`px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        active
                          ? 'border border-[var(--border-strong)] bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]'
                          : 'border border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="relative space-y-5 pl-6 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-[var(--border-hairline)]">
              {filtered.map((entry, idx) => {
                const Icon = KIND_ICON[entry.kind]
                return (
                  <motion.article
                    key={entry.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.38, delay: idx * 0.05 }}
                    className="lab-panel lab-panel-interactive relative p-5 sm:p-6"
                  >
                    <span
                      className="absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center border border-[var(--accent-cyan)] bg-[var(--bg-void)]"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 bg-[var(--accent-cyan)]" />
                    </span>

                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-[var(--accent-cyan)]" />
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-cyan)]">
                          {entry.kind}
                        </span>
                      </div>
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl">
                      {entry.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                      {entry.organization}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.description}
                    </p>
                    <ul className="mt-3.5 space-y-1.5 border-t border-[var(--border-hairline)] pt-3">
                      {entry.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-muted)]"
                        >
                          <span className="text-[var(--accent-cyan)]">+</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Learning Progression Track */}
        <div className="mt-20 border-t border-[var(--border-hairline)] pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="section-index">Progression</span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--text-primary)]">
                Python &amp; SQL → Analytics → Machine Learning → Generative AI
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEARNING_PROGRESSION.map((stage, idx) => (
              <motion.a
                key={stage.step}
                href={stage.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="lab-panel lab-panel-interactive group flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[var(--accent-cyan)]">
                      {stage.step}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-cyan)]" />
                  </div>
                  <div className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {stage.phase}
                  </div>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {stage.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {stage.detail}
                  </p>
                </div>
                <div className="mt-5 h-px w-full bg-[var(--border-hairline)] transition-colors group-hover:bg-[var(--border-strong)]" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
