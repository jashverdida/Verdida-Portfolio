import { useCallback, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Toast } from './components/Chrome'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import { About } from './components/Sections'
import { Achievements, AwardsWall } from './components/Achievements'
import Contact from './components/Contact'
import ResumeModal from './components/ResumeModal'
import { useActiveSection, useBugHunt, useTheme } from './hooks'
import { SECTIONS } from './data'

const SECTION_IDS = SECTIONS.map((s) => s.id)
const navigate = (id) => document.getElementById(id)?.scrollIntoView()

export default function App() {
  const [dark, setDark] = useTheme()
  const [resumeOpen, setResumeOpen] = useState(false)
  const [toast, setToast] = useState({ show: false, message: '' })
  const toastTimer = useRef(null)
  const active = useActiveSection(SECTION_IDS)
  const hunt = useBugHunt()

  const openResume = useCallback(() => setResumeOpen(true), [])
  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current)
    setToast({ show: true, message })
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 3500)
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar active={active} dark={dark} onToggleTheme={() => setDark(!dark)} onPreviewResume={openResume} />

      <main id="main">
        <Hero hunt={hunt} onPreviewResume={openResume} />
        <Projects hunt={hunt} />
        <Experience hunt={hunt} />
        <Skills hunt={hunt} />
        <Achievements />
        <AwardsWall />
        <About onNavigate={navigate} onPreviewResume={openResume} />
        <Contact onToast={showToast} onNavigate={navigate} onPreviewResume={openResume} />
      </main>

      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
      <Toast message={toast.message} show={toast.show} />
    </>
  )
}
