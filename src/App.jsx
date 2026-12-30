import { useEffect, useState } from 'react'
import { portfolioData } from './data/data'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutPage from './components/AboutPage'
import ResearchInterests from './components/ResearchInterests'
import Projects from './components/Projects'
import ProjectDetail from './components/ProjectDetail'
import Publications from './components/Publications'
import Experience from './components/Experience'
import EducationPage from './components/EducationPage'
import SkillsEducation from './components/SkillsEducation'
import AchievementsPage from './components/AchievementsPage'
import PortfolioPage from './components/PortfolioPage'
import PortfolioDetailPage from './components/PortfolioDetailPage'
import Contact from './components/Contact'
import NotFound from './components/NotFound'
import Footer from './components/Footer'
import { parseCurrentRoute, routeToHref, subscribeNavigation } from './utils/router'

const ROUTE_META = {
  home: {
    title: 'MD. Miraz Hossain | Geoinformatics & Environmental Science',
    description:
      'Academic and research portfolio of MD. Miraz Hossain — GIS, Remote Sensing, CMIP6 Climate-Edaphic Modeling, and Soil-Water Systems.',
  },
  about: {
    title: 'About & Academic Profile | MD. Miraz Hossain',
    description:
      'Academic background, credit metrics, Khulna University and Jahangirnagar University trajectory, and research themes.',
  },
  research: {
    title: 'Research Interests | MD. Miraz Hossain',
    description:
      'Core research themes in Climate-Edaphic Modeling, Remote Sensing, Watershed Hydrology, and Soil Biogeochemistry.',
  },
  projects: {
    title: 'Research & Projects | MD. Miraz Hossain',
    description:
      'Filterable research projects covering CMIP6 crop suitability, soil-water nutrients, urban heat risk, and watershed hydrology.',
  },
  'project-detail': {
    title: 'Project Brief | MD. Miraz Hossain',
    description:
      'Detailed methodology, research question, objectives, data sources, and findings.',
  },
  portfolio: {
    title: 'Cartographic Portfolio | MD. Miraz Hossain',
    description:
      'Visual GIS and remote sensing map gallery featuring Sylhet ECA, Ispahani master plan, urban heat (UTFVI), GIZ climate risk, UAV/RTK, and M.Sc. research plates.',
  },
  'portfolio-detail': {
    title: 'Portfolio Project | MD. Miraz Hossain',
    description:
      'Cartographic project case study, institutional credit, study area, data and methods, and plate outputs.',
  },
  publications: {
    title: 'Publications & Peer Review | MD. Miraz Hossain',
    description:
      'M.Sc. and B.Sc. theses, APA citations, and Springer Nature peer-review service.',
  },
  experience: {
    title: 'Professional Experience | MD. Miraz Hossain',
    description:
      'Chronological timeline across GPAD Ltd and Khulna University leadership appointments.',
  },
  education: {
    title: 'Education & Coursework | MD. Miraz Hossain',
    description:
      'M.Sc. in GIS for Environment and Development (JU) and B.Sc. in Soil, Water and Environment (KU).',
  },
  skills: {
    title: 'Technical Skills & Credentials | MD. Miraz Hossain',
    description:
      'ArcGIS Pro, QGIS, Google Earth Engine, R, Python, MaxEnt, soil assays, and certifications.',
  },
  achievements: {
    title: 'Achievements & Certifications | MD. Miraz Hossain',
    description:
      'Springer Nature reviewer certificate, Esri and World Bank EDGE credentials, and cartographic gallery.',
  },
  contact: {
    title: 'Contact | MD. Miraz Hossain',
    description:
      'Contact MD. Miraz Hossain for graduate research supervision, academic collaboration, and GIS projects.',
  },
  notfound: {
    title: 'Page Not Found | MD. Miraz Hossain',
    description: 'Requested academic portfolio route could not be found.',
  },
}

const VALID_ROUTES = Object.keys(ROUTE_META).filter(
  (r) => !['project-detail', 'portfolio-detail', 'notfound'].includes(r)
)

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
  const [routeState, setRouteState] = useState(() => parseCurrentRoute(VALID_ROUTES))

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('academic-theme', theme)
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme])

  useEffect(() => {
    return subscribeNavigation(() => {
      setRouteState(parseCurrentRoute(VALID_ROUTES))
      window.scrollTo({ top: 0, behavior: 'auto' })
    })
  }, [])

  useEffect(() => {
    const meta = ROUTE_META[routeState.route] || ROUTE_META.home
    let pageTitle = meta.title
    let pageDesc = meta.description

    if (routeState.route === 'project-detail' && routeState.slug) {
      const matched = portfolioData.projects.find((p) => p.slug === routeState.slug)
      if (matched) {
        pageTitle = `${matched.title} | MD. Miraz Hossain`
        pageDesc = matched.summary || pageDesc
      }
    } else if (routeState.route === 'portfolio-detail' && routeState.slug) {
      const matchedWork = portfolioData.portfolioAtlas.works.find((w) => w.id === routeState.slug)
      if (matchedWork) {
        pageTitle = `${matchedWork.title} | Portfolio | MD. Miraz Hossain`
        pageDesc = matchedWork.summary || pageDesc
      }
    }

    document.title = pageTitle

    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) {
      descEl.setAttribute('content', pageDesc)
    }

    const hrefPath = routeState.route === 'home' ? '/' : routeState.raw
    const canonicalUrl = `https://mdmirazhossain.com${routeToHref(hrefPath)}`
    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl && routeState.route !== 'notfound') {
      canonicalEl.setAttribute('href', canonicalUrl)
    }
    const ogUrlEl = document.querySelector('meta[property="og:url"]')
    if (ogUrlEl && routeState.route !== 'notfound') {
      ogUrlEl.setAttribute('content', canonicalUrl)
    }
  }, [routeState])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const orcidUrl = portfolioData.profile.socialLinks.find((s) => s.id === 'orcid')?.url || ''

  const renderPage = () => {
    switch (routeState.route) {
      case 'about':
        return (
          <AboutPage
            profile={portfolioData.profile}
            interests={portfolioData.researchInterests}
            education={portfolioData.education}
            references={portfolioData.references}
          />
        )
      case 'research':
        return <ResearchInterests interests={portfolioData.researchInterests} />
      case 'projects':
        return (
          <Projects
            categories={portfolioData.projectCategories}
            projects={portfolioData.projects}
          />
        )
      case 'project-detail':
        return <ProjectDetail slug={routeState.slug} projects={portfolioData.projects} />
      case 'portfolio':
        return <PortfolioPage atlas={portfolioData.portfolioAtlas} />
      case 'portfolio-detail':
        return <PortfolioDetailPage slug={routeState.slug} atlas={portfolioData.portfolioAtlas} />
      case 'publications':
        return (
          <Publications
            publications={portfolioData.publications}
            peerReview={portfolioData.peerReview}
            orcidUrl={orcidUrl}
          />
        )
      case 'experience':
        return <Experience experience={portfolioData.experience} />
      case 'education':
        return <EducationPage education={portfolioData.education} />
      case 'skills':
        return (
          <SkillsEducation
            education={portfolioData.education}
            skills={portfolioData.skills}
            achievements={portfolioData.achievements}
          />
        )
      case 'achievements':
        return (
          <AchievementsPage
            achievements={portfolioData.achievements}
            projects={portfolioData.projects}
          />
        )
      case 'contact':
        return (
          <Contact
            profile={portfolioData.profile}
            contactConfig={portfolioData.contactConfig}
          />
        )
      case 'notfound':
        return <NotFound routeAttempt={routeState.raw} />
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
        currentRoute={routeState.route}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main key={`${routeState.route}-${routeState.slug || ''}`} id="main-content" className="page-main route-transition">
        {renderPage()}
      </main>

      <Footer name={portfolioData.profile.name} />
    </div>
  )
}
