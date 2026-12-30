import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDownRight, Download, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons'
import heroCore from '../../assets/hero-neural-core.jpg'
import { PROFILE } from '../../data/profile'
import type { Theme } from '../../hooks/useTheme'
import { NeuralField } from '../common/NeuralField'
import { MagneticButton } from '../common/MagneticButton'

interface HeroProps {
  theme: Theme
}

const ROTATING_ROLES = [
  'Data Analyst',
  'Data Scientist',
  'AI & ML Developer',
  'Generative AI Developer',
]

export function Hero({ theme }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [linkedinHint, setLinkedinHint] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [])

  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-[72px]"
      style={{ backgroundColor: 'var(--bg-void)' }}
    >
      {/* Editorial 3D lab centerpiece backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={heroCore}
          alt=""
          className={`h-full w-full object-cover object-center transition-opacity duration-500 ${
            theme === 'dark' ? 'opacity-65' : 'opacity-20 saturate-50'
          }`}
        />
        <div className="absolute inset-0" style={{ background: 'var(--hero-scrim)' }} />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, var(--bg-void) 100%)',
          }}
        />
      </div>

      {/* Interactive neural lattice connections */}
      <NeuralField theme={theme} className="absolute inset-0 z-[1]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-10 lg:py-16">
        <div className="lg:col-span-8">
          {/* Status Telemetry Line (clean, restrained) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tech text-[11px] uppercase tracking-[0.16em]"
          >
            <span className="inline-flex items-center gap-2 text-[var(--accent-cyan)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-emerald)]" />
              {PROFILE.status}
            </span>
            <span className="hidden h-3 w-px bg-[var(--border-hairline)] sm:inline-block" />
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <MapPin className="h-3 w-3" />
              {PROFILE.location}
            </span>
          </motion.div>

          {/* Animated Intro Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono-tech text-xs tracking-[0.22em] text-[var(--text-secondary)] sm:text-sm"
          >
            {PROFILE.heroGreeting}
          </motion.p>

          {/* Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-display text-[clamp(2.4rem,5.8vw,5rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[var(--text-primary)]"
          >
            <span className="block">{PROFILE.heroLines[0]}</span>
            <span className="mt-1 block text-[var(--text-primary)]">
              {PROFILE.heroLines[1]}
            </span>
          </motion.h1>

          {/* Dynamic Professional Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Focus //
            </span>
            <div className="relative flex min-h-[2.1rem] items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_ROLES[roleIndex]}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block font-display text-lg font-medium leading-snug text-[var(--accent-cyan)] sm:text-xl"
                >
                  {ROTATING_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
          >
            {PROFILE.headline}
          </motion.p>

          {/* Lead Copy */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.05rem]"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={scrollToProjects}
                className="lab-btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </MagneticButton>

            <MagneticButton strength={0.16}>
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeFileName}
                className="lab-btn-secondary inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </MagneticButton>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="lab-btn-secondary inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium"
              aria-label="GitHub profile"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>

            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="lab-btn-secondary inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLinkedinHint((v) => !v)}
                  className="lab-btn-secondary inline-flex items-center gap-2 px-4 py-3.5 text-sm font-medium"
                  aria-expanded={linkedinHint}
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </button>
                <AnimatePresence>
                  {linkedinHint && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="lab-panel absolute left-0 top-full z-20 mt-2 w-64 p-3 text-xs text-[var(--text-secondary)]"
                    >
                      LinkedIn URL was not provided yet. Add it in{' '}
                      <code className="font-mono-tech text-[var(--accent-cyan)]">
                        src/data/profile.ts
                      </code>
                      .
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.div>
        </div>

        {/* Right Floating Telemetry Panel — 100% verified repository metrics */}
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4"
        >
          <div className="lab-panel p-6">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-cyan)]">
                Verified Repo Index
              </span>
              <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                branch: main
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-5">
              <div>
                <div className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                  5
                </div>
                <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Public GitHub Repos
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                  389
                </div>
                <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Python Scripts
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                  179
                </div>
                <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  SQL Query Files
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                  13
                </div>
                <div className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Data &amp; ML Mini Projects
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 font-mono-tech text-[11px] leading-relaxed text-[var(--text-muted)]">
              &ldquo;{PROFILE.statement}&rdquo;
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  )
}
