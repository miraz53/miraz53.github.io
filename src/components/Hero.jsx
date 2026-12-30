import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Compass,
  Copy,
  Download,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Microscope,
  Send,
  User,
} from 'lucide-react'
import { resolveAssetUrl } from '../utils/assetUrl'
import AppLink from './AppLink'
import { GitHubGlyph, LinkedInGlyph, TopographicBackdrop } from './ResearchVisuals'

const DIRECTORY_CARDS = [
  {
    to: '/about',
    code: '01',
    title: 'About & Academic Profile',
    desc: 'Academic trajectory, verified credit metrics, referees, and research orientation.',
    gradient: 'grad-indigo',
    Icon: User,
  },
  {
    to: '/research',
    code: '02',
    title: 'Research Themes (RI-01–04)',
    desc: 'Climate-edaphic crop modeling, satellite remote sensing, watershed hydrology, and soil biogeochemistry.',
    gradient: 'grad-cyan',
    Icon: Microscope,
  },
  {
    to: '/projects',
    code: '03',
    title: 'Research & Projects',
    desc: 'Filterable thesis work, GIS spatial assessments, map figures, and technical reports.',
    gradient: 'grad-emerald',
    Icon: Compass,
  },
  {
    to: '/publications',
    code: '04',
    title: 'Publications & Peer Review',
    desc: 'M.Sc. & B.Sc. theses, expandable abstracts, APA citation copy, and Springer Nature peer review.',
    gradient: 'grad-ocean',
    Icon: BookOpen,
  },
  {
    to: '/experience',
    code: '05',
    title: 'Professional Experience',
    desc: 'Environment, Disaster & Climate appointments at GPAD Ltd and university leadership.',
    gradient: 'grad-blue',
    Icon: Briefcase,
  },
  {
    to: '/skills',
    code: '06',
    title: 'Education, Skills & Credentials',
    desc: 'Degrees, M.Sc. coursework syllabus, spatial modeling tools, and Esri/Google training.',
    gradient: 'grad-violet',
    Icon: GraduationCap,
  },
]

function SocialIcon({ id }) {
  if (id === 'email') return <Mail size={14} strokeWidth={1.9} />
  if (id === 'linkedin') return <LinkedInGlyph size={14} />
  if (id === 'github') return <GitHubGlyph size={14} />
  return <Award size={14} strokeWidth={1.9} />
}

export default function Hero({ profile }) {
  const [copied, setCopied] = useState(false)
  const activeSocials = profile.socialLinks.filter((item) => Boolean(item.url))
  const orcidLink = activeSocials.find((item) => item.id === 'orcid')
  const orcidId = orcidLink?.url.split('/').filter(Boolean).pop()

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <>
      <section className="hero-section">
        <TopographicBackdrop />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-status-row">
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                {profile.availability}
              </span>
              <span className="coord-pill">
                <MapPin size={13} strokeWidth={2} />
                {profile.coordinates}
              </span>
            </div>

            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-headline">
              {profile.headline}{' '}
              <span className="serif-accent">— Spatial &amp; Climate-Soil Systems</span>
            </p>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-cta-row">
              <AppLink to="/projects" className="btn btn-primary">
                <Compass size={17} strokeWidth={2} />
                Explore Research
                <ArrowRight size={16} strokeWidth={2} />
              </AppLink>
              <a
                href={resolveAssetUrl(profile.cvUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Download size={16} strokeWidth={2} />
                Download CV
              </a>
              <AppLink to="/contact" className="btn btn-ghost">
                <Send size={15} strokeWidth={1.9} />
                Contact
              </AppLink>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-ghost"
                title="Copy primary email address"
              >
                {copied ? <Check size={15} strokeWidth={2} /> : <Copy size={15} strokeWidth={1.9} />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>

            <div className="quick-links" aria-label="Academic and professional profiles">
              {activeSocials.map((link) => {
                const isExternal = link.url.startsWith('http')
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="quick-link-pill"
                  >
                    <SocialIcon id={link.id} />
                    <span>{link.label}</span>
                    <ArrowUpRight size={12} strokeWidth={2} />
                  </a>
                )
              })}
            </div>
          </div>

          <aside className="hero-card card-glow" aria-label="Researcher profile summary">
            <div className="hero-portrait-header">
              {profile.photoUrl && (
                <div className="hero-portrait-frame">
                  <img
                    src={resolveAssetUrl(profile.photoUrl)}
                    alt={`${profile.name} portrait`}
                    className="hero-portrait-img"
                  />
                </div>
              )}
              <div className="hero-portrait-meta">
                <span className="mono-label" style={{ color: 'var(--accent-primary)' }}>
                  Researcher Profile
                </span>
                <div className="hero-card-name">{profile.name}</div>
                <div className="hero-card-affil">
                  {profile.designation}
                  <br />
                  {profile.location}
                </div>
              </div>
            </div>

            <dl className="snapshot-list">
              {profile.quickHighlights.map((item) => (
                <div key={item.label} className="snapshot-item">
                  <dt className="snapshot-term">{item.label}</dt>
                  <dd className="snapshot-desc">{item.value}</dd>
                </div>
              ))}
              <div className="snapshot-item">
                <dt className="snapshot-term">Academic Email</dt>
                <dd className="snapshot-desc mono-text">{profile.academicEmail}</dd>
              </div>
              {orcidLink && (
                <div className="snapshot-item">
                  <dt className="snapshot-term">ORCID iD</dt>
                  <dd className="snapshot-desc">
                    <a
                      href={orcidLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="orcid-link mono-text"
                    >
                      <span className="orcid-icon" aria-hidden="true">iD</span>
                      <span>{orcidId}</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header section-header-row">
            <div>
              <span className="section-index">PORTFOLIO ARCHITECTURE</span>
              <h2 className="section-title">Navigate Academic Dossier</h2>
              <p className="section-subtitle">
                Dedicated pages structured for graduate admissions committees, prospective supervisors,
                and geospatial research partners.
              </p>
            </div>
            <div className="quick-links">
              <AppLink to="/portfolio" className="quick-link-pill">
                <Compass size={13} />
                Map Portfolio
              </AppLink>
              <AppLink to="/education" className="quick-link-pill">
                <GraduationCap size={13} />
                Education
              </AppLink>
              <AppLink to="/achievements" className="quick-link-pill">
                <Layers size={13} />
                Certifications
              </AppLink>
            </div>
          </div>

          <div className="directory-grid">
            {DIRECTORY_CARDS.map(({ to, code, title, desc, gradient, Icon }) => (
              <AppLink key={to} to={to} className={`card card-glow directory-card ${gradient}`}>
                <div className="directory-top">
                  <div className="icon-box">
                    <Icon size={20} strokeWidth={1.85} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="mono-label">{code}</span>
                    <ArrowRight size={16} className="directory-arrow" />
                  </div>
                </div>
                <h3 className="card-title">{title}</h3>
                <p className="card-text">{desc}</p>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
