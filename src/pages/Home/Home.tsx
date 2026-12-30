import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../../components/Hero/Hero'
import { About } from '../../components/About/About'
import { Skills } from '../../components/Skills/Skills'
import { Projects } from '../../components/Projects/Projects'
import { GithubShowcase } from '../../components/Projects/GithubShowcase'
import { Resume } from '../../components/Resume/Resume'
import { Contact } from '../../components/Contact/Contact'
import type { Theme } from '../../hooks/useTheme'

interface HomeProps {
  theme: Theme
}

export function Home({ theme }: HomeProps) {
  const location = useLocation()

  useEffect(() => {
    document.title = 'Venuthurla Kamal Basha — Data Analyst, Data Scientist & AI/GenAI Developer'
    const state = location.state as { scrollTo?: string } | null
    const targetId = state?.scrollTo ?? (location.hash ? location.hash.slice(1) : undefined)
    if (targetId) {
      window.setTimeout(() => {
        const el = document.getElementById(targetId)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
    }
  }, [location])

  return (
    <main>
      <Hero theme={theme} />
      <About />
      <Skills />
      <Projects />
      <GithubShowcase />
      <Resume />
      <Contact />
    </main>
  )
}
