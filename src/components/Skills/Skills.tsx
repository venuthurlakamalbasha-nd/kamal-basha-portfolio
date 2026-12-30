import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Brain,
  BarChart3,
  Code2,
  Cpu,
  Database,
  Sparkles,
  Terminal,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react'
import { SKILL_CATEGORIES, type SkillCategory } from '../../data/skills'
import { SectionHeader } from '../common/SectionHeader'

const CATEGORY_ICON: Record<string, typeof Code2> = {
  programming: Code2,
  analytics: TrendingUp,
  visualization: BarChart3,
  databases: Database,
  ml: Brain,
  dl: Cpu,
  genai: Sparkles,
  tools: Terminal,
}

const ACCENT_VAR: Record<SkillCategory['accent'], string> = {
  cyan: 'var(--accent-cyan)',
  indigo: 'var(--accent-indigo)',
  emerald: 'var(--accent-emerald)',
  amber: 'var(--accent-amber)',
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const displayed =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory)

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="hairline-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            label="Technical Universe"
            title="Capabilities grounded in real engineering."
            description="Organized across analytics, databases, machine learning, deep learning, and generative AI. No arbitrary percentage bars — just clear scope and linked repository evidence where verified."
          />

          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {SKILL_CATEGORIES.length} Domains ·{' '}
            {SKILL_CATEGORIES.reduce((sum, c) => sum + c.skills.length, 0)} Core Capabilities
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skill categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors ${
              activeCategory === 'all'
                ? 'border border-[var(--border-strong)] bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]'
                : 'border border-[var(--border-hairline)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICON[cat.id] ?? Code2
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'border border-[var(--border-strong)] bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.title}
              </button>
            )
          })}
        </div>

        {/* Connected Skill Domain Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {displayed.map((category, idx) => {
            const Icon = CATEGORY_ICON[category.id] ?? Code2
            const accent = ACCENT_VAR[category.accent]
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.04 }}
                className="lab-panel lab-panel-interactive flex flex-col p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono-tech text-[11px] tracking-[0.16em]"
                        style={{ color: accent }}
                      >
                        {category.index}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                      {category.subtitle}
                    </p>
                  </div>
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-void)]"
                    style={{ color: accent }}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                </div>

                {/* Connected Nodes */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group relative border border-[var(--border-hairline)] bg-[var(--bg-void)]/50 p-3.5 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)]">
                          {skill.name}
                        </span>
                        {skill.verifiedRepo && (
                          <a
                            href={skill.verifiedRepo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View verified ${skill.name} repository evidence`}
                            className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent-cyan)]"
                          >
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {skill.description}
                      </p>
                      {skill.evidence && (
                        <div className="mt-2 font-mono-tech text-[10px] text-[var(--accent-cyan)]/90">
                          {skill.evidence}
                        </div>
                      )}
                    </div>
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
