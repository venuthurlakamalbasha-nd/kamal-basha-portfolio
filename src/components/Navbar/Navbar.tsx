import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE } from '../../data/profile'
import type { Theme } from '../../hooks/useTheme'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
  activeSection: string
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } })
      return
    }
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--border-hairline)] backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
      style={{
        backgroundColor: scrolled ? 'var(--nav-bg)' : 'transparent',
      }}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
          aria-label={`${PROFILE.name} — Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center border border-[var(--border-strong)] bg-[var(--accent-cyan-soft)] font-mono-tech text-xs font-semibold tracking-wider text-[var(--accent-cyan)] transition-transform duration-200 group-hover:scale-105">
            KB
          </span>
          <div className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-semibold tracking-[0.06em] text-[var(--text-primary)]">
              KAMAL BASHA
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--text-muted)]">
              DATA &amp; AI LAB
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 text-[13px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] ${
                  isActive
                    ? 'text-[var(--accent-cyan)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] bg-[var(--accent-cyan)]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-glass)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--bg-glass)] px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)] sm:inline-flex"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center border border-[var(--border-hairline)] bg-[var(--bg-glass)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[var(--border-hairline)] backdrop-blur-2xl md:hidden"
            style={{ backgroundColor: 'var(--bg-surface-strong)' }}
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-center justify-between border-b border-[var(--border-hairline)] py-3 text-left font-display text-base font-medium text-[var(--text-primary)] last:border-b-0 hover:text-[var(--accent-cyan)]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">→</span>
                </button>
              ))}
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumeFileName}
                className="lab-btn-primary mt-3 flex items-center justify-center px-4 py-2.5 text-sm"
              >
                Download Resume
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
