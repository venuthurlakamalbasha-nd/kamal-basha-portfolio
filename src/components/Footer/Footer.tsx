import { ArrowUp, Mail } from 'lucide-react'
import { GithubIcon } from '../common/BrandIcons'
import { PROFILE } from '../../data/profile'

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-base)]/80 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div>
          <div className="font-display text-sm font-semibold tracking-[0.06em] text-[var(--text-primary)]">
            {PROFILE.name}
          </div>
          <p className="mt-1 font-mono-tech text-[11px] text-[var(--text-muted)]">
            {PROFILE.statement} · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Venuthurla Kamal Basha"
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-9 items-center gap-1.5 border border-[var(--border-hairline)] px-3 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
