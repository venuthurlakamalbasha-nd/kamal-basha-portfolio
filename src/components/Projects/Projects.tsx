import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, FolderGit2, CheckCircle2, Clock } from 'lucide-react'
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/projects'
import { SectionHeader } from '../common/SectionHeader'

const GROUP_LABEL: Record<ProjectItem['group'], string> = {
  flagship: 'Flagship Systems',
  ml: 'Machine Learning Suite',
  analytics: 'Data Analytics & SQL',
  numpy: 'NumPy Mini Projects',
  journey: 'Learning Repositories',
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('All Projects')

  const filtered =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter))

  const flagship = filtered.filter((p) => p.group === 'flagship')
  const nonFlagship = filtered.filter((p) => p.group !== 'flagship')

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="hairline-divider mx-auto mb-24 max-w-7xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="03"
            label="Selected Work & Case Studies"
            title="Project showcase & verified analysis."
            description="Flagship AI systems alongside 13 verified Data Analytics, SQL, NumPy, and Machine Learning projects with exact GitHub folder paths and authentic repository outputs."
          />
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Showing {filtered.length} of {PROJECTS.length} entries
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((filter) => {
            const active = activeFilter === filter
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.11em] transition-all ${
                  active
                    ? 'border border-[var(--border-strong)] bg-[var(--accent-cyan-soft)] text-[var(--accent-cyan)]'
                    : 'border border-[var(--border-hairline)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {filter}
              </button>
            )
          })}
        </div>

        {/* Flagship Editorial Showcase */}
        <AnimatePresence mode="popLayout">
          {flagship.length > 0 && (
            <div className="mt-12 space-y-6">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                // Flagship Intelligence Systems
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {flagship.map((project, idx) => {
                  const isWide = idx === 0 && flagship.length >= 2
                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className={`lab-panel lab-panel-interactive group flex flex-col overflow-hidden ${
                        isWide ? 'lg:col-span-12 lg:grid lg:grid-cols-12' : 'lg:col-span-6'
                      }`}
                    >
                      <Link
                        to={`/projects/${project.id}`}
                        className={`relative block overflow-hidden bg-[#050912] ${
                          isWide ? 'aspect-[16/9] lg:col-span-7 lg:aspect-auto' : 'aspect-[16/9]'
                        }`}
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#04070d]/85 via-transparent to-transparent" />
                        <div className="absolute left-4 top-4 flex items-center gap-2 border border-white/15 bg-[#04070d]/75 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#00e5ff] backdrop-blur-md">
                          <span>{project.code}</span>
                        </div>
                      </Link>

                      <div
                        className={`flex flex-col justify-between p-6 sm:p-7 ${
                          isWide ? 'lg:col-span-5 lg:p-8' : ''
                        }`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                              {project.categoryLabel}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--accent-amber)]">
                              <Clock className="h-3 w-3" />
                              {project.status}
                            </span>
                          </div>

                          <Link to={`/projects/${project.id}`}>
                            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)]">
                              {project.title}
                            </h3>
                          </Link>

                          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {project.summary}
                          </p>

                          {project.metrics && (
                            <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[var(--border-hairline)] py-3.5">
                              {project.metrics.map((m) => (
                                <div key={m.label}>
                                  <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                                    {m.value}
                                  </div>
                                  <div className="mt-0.5 font-mono-tech text-[9px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                                    {m.label}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.technologies.slice(0, 6).map((tech) => (
                              <span
                                key={tech}
                                className="border border-[var(--border-hairline)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                          <Link
                            to={`/projects/${project.id}`}
                            className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[var(--accent-cyan)] transition-transform hover:translate-x-0.5"
                          >
                            View Case Study
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                            >
                              <FolderGit2 className="h-3.5 w-3.5" />
                              Source
                            </a>
                          ) : (
                            <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                              Repo link pending
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          )}

          {/* Remaining Verified Projects Grid */}
          {nonFlagship.length > 0 && (
            <div className="mt-14">
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                  // Verified Repositories, Analytics &amp; ML Projects
                </span>
                <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                  {nonFlagship.length} items
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {nonFlagship.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.36, delay: Math.min(idx * 0.03, 0.24) }}
                    className="lab-panel lab-panel-interactive group flex h-full flex-col overflow-hidden"
                  >
                    <Link
                      to={`/projects/${project.id}`}
                      className="relative block aspect-[16/9] overflow-hidden bg-[#050912]"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04070d]/80 via-transparent to-transparent" />
                      <div className="absolute left-3.5 top-3.5 flex items-center gap-2 border border-white/15 bg-[#04070d]/75 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#00e5ff] backdrop-blur-md">
                        {project.code}
                      </div>
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-white/80">
                          {GROUP_LABEL[project.group]}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#2ee59d]">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.13em] text-[var(--text-muted)]">
                          {project.categoryLabel}
                        </span>
                        <Link to={`/projects/${project.id}`}>
                          <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)]">
                            {project.title}
                          </h3>
                        </Link>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.summary}
                        </p>

                        {project.metrics && (
                          <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[var(--border-hairline)] py-2.5">
                            {project.metrics.map((m) => (
                              <div key={m.label}>
                                <div className="truncate font-display text-xs font-semibold text-[var(--text-primary)]">
                                  {m.value}
                                </div>
                                <div className="truncate font-mono-tech text-[9px] uppercase text-[var(--text-muted)]">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3">
                        <Link
                          to={`/projects/${project.id}`}
                          className="inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-cyan)]"
                        >
                          Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                          >
                            GitHub Folder
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
