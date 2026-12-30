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
import Contact from './components/Contact'
import NotFound from './components/NotFound'
import Footer from './components/Footer'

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
      'Filterable portfolio of GIS modeling, CMIP6 crop suitability, LULC mapping, hydrology, and field surveys.',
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

function parseRouteFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim()
  const lower = raw.toLowerCase()

  if (!lower || lower === 'home' || lower === 'top') {
    return { route: 'home', slug: null, raw: '/' }
  }

  if (lower.startsWith('projects/')) {
    const slug = raw.slice('projects/'.length).replace(/\/+$/, '')
    return { route: 'project-detail', slug, raw: `/${raw}` }
  }

  if (Object.prototype.hasOwnProperty.call(ROUTE_META, lower) && lower !== 'project-detail' && lower !== 'notfound') {
    return { route: lower, slug: null, raw: `/${lower}` }
  }

  return { route: 'notfound', slug: null, raw: `/${raw}` }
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
  const [routeState, setRouteState] = useState(parseRouteFromHash)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('academic-theme', theme)
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme])

  useEffect(() => {
    const onHashChange = () => {
      setRouteState(parseRouteFromHash())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const meta = ROUTE_META[routeState.route] || ROUTE_META.home
    if (routeState.route === 'project-detail' && routeState.slug) {
      const matched = portfolioData.projects.find((p) => p.slug === routeState.slug)
      document.title = matched ? `${matched.title} | MD. Miraz Hossain` : meta.title
    } else {
      document.title = meta.title
    }

    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) {
      descEl.setAttribute('content', meta.description)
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
