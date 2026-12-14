import { useState } from 'react'
import { resolveAssetUrl } from '../utils/assetUrl'

const PAGE_DIRECTORY = [
  {
    href: '#/about',
    code: '01',
    title: 'About & Research Interests',
    desc: 'Academic narrative and core themes in GIS, climate-edaphic modeling, hydrology, and remote sensing.',
  },
  {
    href: '#/projects',
    code: '02',
    title: 'Research & Projects',
    desc: 'Filterable thesis work, spatial assessments, cartography outputs, and technical reports.',
  },
  {
    href: '#/publications',
    code: '03',
    title: 'Publications & Peer Review',
    desc: 'M.Sc. and B.Sc. thesis abstracts alongside Springer Nature journal peer-review credentials.',
  },
  {
    href: '#/experience',
    code: '04',
    title: 'Experience',
    desc: 'Environment, Disaster & Climate operations at GPAD Ltd and university leadership roles.',
  },
  {
    href: '#/skills',
    code: '05',
    title: 'Skills, Education & Training',
    desc: 'Degrees at Jahangirnagar & Khulna University, modeling stack (R, MaxEnt, GEE), and Esri training.',
  },
  {
    href: '#/contact',
    code: '06',
    title: 'Contact',
    desc: 'Direct academic email, CV download, LinkedIn, and ORCID correspondence details.',
  },
]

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
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow-row">
              <span className="mono-badge">Academic Portfolio</span>
              <span className="location-label">{profile.location}</span>
            </div>

            <h1 className="hero-title">{profile.name}</h1>
            <p className="hero-headline">{profile.headline}</p>
            <p className="hero-summary">{profile.summary}</p>

            <div className="hero-cta-row">
              <a
                href={resolveAssetUrl(profile.cvUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Download Academic CV
              </a>
              <a href="#/contact" className="btn btn-secondary">
                Contact Me
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-ghost"
                title="Copy email address"
              >
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>

            <div className="quick-links" aria-label="Academic and contact profiles">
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
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                )
              })}
            </div>
          </div>

          <aside className="hero-card" aria-label="Research profile summary">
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
                <span className="mono-label accent-text">RESEARCHER PROFILE</span>
                <div className="hero-card-name">{profile.name}</div>
                <div className="hero-card-affil">
                  M.Sc. in GIS, Jahangirnagar University
                  <br />
                  B.Sc. (Hons.), Khulna University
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
                      {orcidId} ↗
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
          <div className="section-header">
            <span className="section-index">PORTFOLIO DIRECTORY</span>
            <h2 className="section-title">Explore Academic Sections</h2>
          </div>

          <div className="directory-grid">
            {PAGE_DIRECTORY.map((item) => (
              <a key={item.href} href={item.href} className="card directory-card">
                <div className="directory-top">
                  <span className="mono-label accent-text">{item.code}</span>
                  <span className="directory-arrow" aria-hidden="true">→</span>
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-text">{item.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
