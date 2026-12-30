import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Layers,
} from 'lucide-react'
import { getProjectById, PROJECTS } from '../../data/projects'
import { ProjectChart } from '../../components/Projects/ProjectChart'

export function ProjectDetails() {
  const { id } = useParams<{ id: string }>()
  const project = id ? getProjectById(id) : undefined

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    if (project) {
      document.title = `${project.title} — Venuthurla Kamal Basha`
    }
  }, [project])

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[75vh] max-w-4xl flex-col items-center justify-center px-5 pt-28 text-center">
        <span className="section-index">404</span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[var(--text-primary)]">
          Project not found
        </h1>
        <p className="mt-3 text-[var(--text-secondary)]">
          The requested case study could not be located in the portfolio catalog.
        </p>
        <Link to="/" className="lab-btn-primary mt-6 inline-flex items-center gap-2 px-5 py-3 text-sm">
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </main>
    )
  }

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id)
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]

  return (
    <main className="min-h-screen pb-24 pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Back Link */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-cyan)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Projects
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-6"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
            <span className="text-[var(--accent-cyan)]">{project.code}</span>
            <span className="text-[var(--border-strong)]">/</span>
            <span className="text-[var(--text-muted)]">{project.categoryLabel}</span>
            <span className="border border-[var(--border-hairline)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[var(--text-secondary)]">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lab-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
              >
                <FolderGit2 className="h-4 w-4" />
                Open GitHub Folder
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 border border-dashed border-[var(--border-strong)] px-4 py-3 font-mono-tech text-xs text-[var(--text-secondary)]">
                {project.githubNote ?? 'GitHub repository URL pending publication'}
              </span>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lab-btn-secondary inline-flex items-center gap-2 px-5 py-3 text-sm"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="lab-panel mt-10 overflow-hidden"
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            className="max-h-[480px] w-full object-cover"
          />
        </motion.div>

        {/* Metrics Strip */}
        {project.metrics && (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="lab-panel p-5">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {m.label}
                </div>
                <div className="mt-1.5 font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Problem, Dataset & Stack */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <section className="lab-panel p-6 sm:p-7">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Business / Engineering Problem
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                {project.problemStatement}
              </p>
            </section>

            <section className="lab-panel p-6 sm:p-7">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Dataset / Input Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.datasetOverview}
              </p>
            </section>

            <section className="lab-panel p-6 sm:p-7">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Key Features &amp; Scope
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.keyFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="lab-panel p-6 sm:p-7">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Verified Findings &amp; Observations
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.findings.map((finding) => (
                  <li key={finding} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                    <span className="font-mono-tech text-xs text-[var(--accent-cyan)]">→</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <section className="lab-panel p-6">
              <h2 className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                <Layers className="h-3.5 w-3.5" />
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="border border-[var(--border-hairline)] bg-[var(--bg-void)]/60 px-2.5 py-1 font-mono-tech text-xs text-[var(--text-primary)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </section>

            <section className="lab-panel p-6">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                Methods &amp; Techniques
              </h2>
              <ul className="mt-3.5 space-y-2">
                {project.techniques.map((tech) => (
                  <li key={tech} className="text-sm text-[var(--text-secondary)]">
                    · {tech}
                  </li>
                ))}
              </ul>
            </section>

            {project.subTasks && (
              <section className="lab-panel p-6">
                <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
                  Documented SQL Tasks ({project.subTasks.length})
                </h2>
                <ul className="mt-3.5 space-y-1.5 font-mono-tech text-xs text-[var(--text-secondary)]">
                  {project.subTasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.limitations && (
              <section className="border border-[var(--accent-amber)]/35 bg-[var(--accent-amber)]/8 p-5">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent-amber)]">
                  <AlertTriangle className="h-4 w-4" />
                  Honest Scope &amp; Limitations
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.limitations}
                </p>
              </section>
            )}
          </div>
        </div>

        {/* Interactive Verified Chart */}
        {project.chart && (
          <div className="mt-10">
            <ProjectChart chart={project.chart} height={300} />
          </div>
        )}

        {/* Real Verified Output Plot Gallery */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <div className="mt-10">
            <h2 className="mb-4 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-cyan)]">
              Verified Repository Output Plots
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {project.galleryImages.map((img) => (
                <figure key={img.caption} className="lab-panel overflow-hidden p-3">
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full bg-white object-contain"
                  />
                  <figcaption className="mt-2.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Prev / Next Navigation */}
        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2">
          <Link
            to={`/projects/${prevProject.id}`}
            className="lab-panel lab-panel-interactive flex items-center justify-between gap-4 p-5"
          >
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                ← Previous
              </span>
              <div className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                {prevProject.shortTitle}
              </div>
            </div>
            <ArrowLeft className="h-4 w-4 text-[var(--accent-cyan)]" />
          </Link>

          <Link
            to={`/projects/${nextProject.id}`}
            className="lab-panel lab-panel-interactive flex items-center justify-between gap-4 p-5 sm:text-right"
          >
            <ArrowRight className="order-2 h-4 w-4 text-[var(--accent-cyan)] sm:order-1" />
            <div className="order-1 sm:order-2">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Next →
              </span>
              <div className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                {nextProject.shortTitle}
              </div>
            </div>
          </Link>
        </div>
      </div>
    </main>
  )
}
