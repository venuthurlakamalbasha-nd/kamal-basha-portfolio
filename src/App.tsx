import { useMemo } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useTheme } from './hooks/useTheme'
import { useActiveSection } from './hooks/useActiveSection'
import { Navbar } from './components/Navbar/Navbar'
import { Footer } from './components/Footer/Footer'
import { LoadingIntro } from './components/common/LoadingIntro'
import { Home } from './pages/Home/Home'
import { ProjectDetails } from './pages/ProjectDetails/ProjectDetails'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const sectionIds = useMemo(
    () => ['hero', 'about', 'skills', 'projects', 'github', 'resume', 'contact'],
    []
  )
  const activeSection = useActiveSection(sectionIds)

  return (
    <BrowserRouter>
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <LoadingIntro />
      <div className="flex min-h-screen flex-col">
        <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home theme={theme} />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="*" element={<Home theme={theme} />} />
            </Routes>
          </AnimatePresence>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
