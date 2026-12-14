import { useEffect, useState } from 'react'
import { portfolioData } from './data/data'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ResearchInterests from './components/ResearchInterests'
import Projects from './components/Projects'
import Publications from './components/Publications'
import Experience from './components/Experience'
import SkillsEducation from './components/SkillsEducation'
import Contact from './components/Contact'
import Footer from './components/Footer'

const ROUTE_TITLES = {
  home: 'MD. Miraz Hossain | Geoinformatics & Environmental Science',
  about: 'About & Research Interests | MD. Miraz Hossain',
  projects: 'Research & Projects | MD. Miraz Hossain',
  publications: 'Publications & Peer Review | MD. Miraz Hossain',
  experience: 'Experience | MD. Miraz Hossain',
  skills: 'Skills & Education | MD. Miraz Hossain',
  contact: 'Contact | MD. Miraz Hossain',
}

function parseRouteFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase()
  if (!raw || raw === 'home' || raw === 'top') return 'home'
  return Object.prototype.hasOwnProperty.call(ROUTE_TITLES, raw) ? raw : 'home'
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('academic-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [currentRoute, setCurrentRoute] = useState(parseRouteFromHash)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('academic-theme', theme)
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme])

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseRouteFromHash())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute] || ROUTE_TITLES.home
  }, [currentRoute])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const renderPage = () => {
    switch (currentRoute) {
      case 'about':
        return (
          <ResearchInterests
            aboutParagraphs={portfolioData.profile.aboutParagraphs}
            interests={portfolioData.researchInterests}
          />
        )
      case 'projects':
        return (
          <Projects
            categories={portfolioData.projectCategories}
            projects={portfolioData.projects}
          />
        )
      case 'publications':
        return (
          <Publications
            publications={portfolioData.publications}
            peerReview={portfolioData.peerReview}
          />
        )
      case 'experience':
        return <Experience experience={portfolioData.experience} />
      case 'skills':
        return (
          <SkillsEducation
            education={portfolioData.education}
            skills={portfolioData.skills}
            certifications={portfolioData.certifications}
          />
        )
      case 'contact':
        return <Contact profile={portfolioData.profile} />
      case 'home':
      default:
        return <Hero profile={portfolioData.profile} />
    }
  }

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        name={portfolioData.profile.shortName}
        photoUrl={portfolioData.profile.photoUrl}
        cvUrl={portfolioData.profile.cvUrl}
        currentRoute={currentRoute}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="page-main">
        {renderPage()}
      </main>

      <Footer name={portfolioData.profile.name} />
    </div>
  )
}
