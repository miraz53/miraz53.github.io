import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Compass,
  Database,
  ExternalLink,
  FileText,
  Layers,
  MapPin,
  Maximize2,
  Target,
  UserCheck,
  X,
} from 'lucide-react'
import AppLink from './AppLink'
import { resolveAssetUrl } from '../utils/assetUrl'

export default function PortfolioDetailPage({ slug, atlas }) {
  const [lightboxImg, setLightboxImg] = useState(null)
  const index = atlas.works.findIndex((w) => w.id === slug)
  const work = index >= 0 ? atlas.works[index] : null

  useEffect(() => {
    if (!lightboxImg) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImg(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxImg])

  if (!work) {
    return (
      <section className="section page-section">
        <div className="container">
          <div className="card empty-state grad-indigo">
            <span className="section-index">PORTFOLIO ENTRY NOT FOUND</span>
            <h1 className="page-title" style={{ marginBottom: '0.75rem' }}>
              Requested Portfolio Page Not Found
            </h1>
            <p className="card-text" style={{ marginBottom: '1.5rem' }}>
              This cartographic portfolio page does not match an available project slug.
            </p>
            <AppLink to="/portfolio" className="btn btn-primary btn-sm">
              <ArrowLeft size={15} />
              Return to Portfolio Gallery
            </AppLink>
          </div>
        </div>
      </section>
    )
  }

  const plate1 = work.images[0]
  const plate2 = work.images[1] || work.images[0]
  const prevWork = index > 0 ? atlas.works[index - 1] : null
  const nextWork = index < atlas.works.length - 1 ? atlas.works[index + 1] : null

  return (
    <section className="section page-section">
      <div className="container">
        {/* Section 1: Breadcrumb & Top Navigation */}
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <AppLink to="/portfolio" className="inline-link">Portfolio</AppLink>
          <span aria-hidden="true">/</span>
          <span>{work.id}.html</span>
        </div>

        <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <AppLink to="/portfolio" className="btn btn-ghost btn-sm">
            <ArrowLeft size={15} />
            Back to Portfolio
          </AppLink>
          <span className="mono-badge">
            <Building2 size={12} />
            {work.isGpad ? 'GPAD Ltd Applied Project' : work.creditOrg}
          </span>
        </div>

        {/* Section 2: Split Title & Featured Map Showcase */}
        <article className={`card card-glow portfolio-detail-hero grad-${work.gradient || 'ocean'}`}>
          {plate1 && (
            <button
              type="button"
              className="portfolio-plate-frame"
              style={{ aspectRatio: '16 / 11' }}
              onClick={() => setLightboxImg(plate1)}
              aria-label={`Zoom ${plate1.caption}`}
            >
              <img
                src={resolveAssetUrl(plate1.src)}
                alt={plate1.caption}
                className="portfolio-plate-img"
              />
              <span className="plate-badge-overlay">{plate1.plate}</span>
              <span className="thumb-caption">
                <Maximize2 size={11} />
                Enlarge Map
              </span>
            </button>
          )}

          <div className="portfolio-hero-copy">
            <div className="hero-status-row" style={{ marginBottom: '0.65rem' }}>
              <span className="mono-badge">{work.category}</span>
              <span className="mono-badge status-badge-neutral">{work.crs}</span>
              <span className="mono-date">{work.timeline}</span>
            </div>

            <h1 className="page-title" style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2rem)' }}>
              {work.title}
            </h1>
            <p className="portfolio-hero-sub serif-accent">{work.subtitle}</p>
            <p className="card-text">{work.summary}</p>

            <div className="tag-list" style={{ marginTop: '0.35rem' }}>
              {work.tools.map((tool) => (
                <span key={tool} className="tech-tag">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Section 3: Project Information & Institutional Credit Grid */}
        <div className="card portfolio-meta-grid grad-indigo">
          <div className="portfolio-meta-col">
            <div>
              <div className="mono-label" style={{ color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>
                <UserCheck size={12} style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
                Executed By &amp; Role
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{work.role}</div>
            </div>

            <div>
              <div className="mono-label" style={{ color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>
                <Building2 size={12} style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
                Institutional Credit &amp; Attribution
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--text-primary)' }}>
                {work.creditOrg}
              </div>
              {work.isGpad && (
                <p className="card-text" style={{ fontSize: '0.84rem', marginTop: '0.2rem' }}>
                  Cartographic deliverables and spatial datasets executed during professional tenure at{' '}
                  <strong>Geo-Planning for Advanced Development (GPAD) Ltd</strong>; proprietary raw
                  client registries remain excluded.
                </p>
              )}
            </div>
          </div>

          <div className="portfolio-meta-col">
            <div>
              <div className="mono-label" style={{ color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>
                Partners / Program Context
              </div>
              <div className="card-text" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                {work.partner}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div>
                <div className="mono-label" style={{ marginBottom: '0.2rem' }}>Coordinate System</div>
                <div className="mono-text" style={{ fontSize: '0.88rem', fontWeight: 600 }}>{work.crs}</div>
              </div>
              <div>
                <div className="mono-label" style={{ marginBottom: '0.2rem' }}>Timeline</div>
                <div className="mono-text" style={{ fontSize: '0.88rem', fontWeight: 600 }}>{work.timeline}</div>
              </div>
              <div>
                <div className="mono-label" style={{ marginBottom: '0.2rem' }}>Featured Plates</div>
                <div className="mono-text" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                  {work.images.map((im) => im.plate).join(' & ')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Editorial Project Narrative, Study Area, Data/Methods & Results */}
        <div className="detail-section-block" style={{ marginTop: '1.75rem' }}>
          <article className="card">
            <h2 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={18} style={{ color: 'var(--accent-primary)' }} />
              Project Description
            </h2>
            <p className="body-text">{work.description}</p>

            <h3 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.25rem', fontSize: '1.02rem' }}>
              <Target size={17} style={{ color: 'var(--accent-primary)' }} />
              Project Objectives
            </h3>
            <ul className="objectives-list">
              {work.objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </article>

          {/* Study Area Split Band (Plate 1 + Text) */}
          <article className="card portfolio-split-band grad-teal">
            <div className="portfolio-split-media">
              {plate1 && (
                <button
                  type="button"
                  className="portfolio-plate-frame"
                  onClick={() => setLightboxImg(plate1)}
                  aria-label={`Zoom ${plate1.caption}`}
                >
                  <img
                    src={resolveAssetUrl(plate1.src)}
                    alt={plate1.caption}
                    className="portfolio-plate-img"
                    loading="lazy"
                  />
                  <span className="plate-badge-overlay">{plate1.plate}</span>
                  <span className="thumb-caption">
                    <Maximize2 size={11} />
                    Inspect
                  </span>
                </button>
              )}
              <div className="mono-date" style={{ marginTop: '0.5rem', whiteSpace: 'normal' }}>
                {plate1?.caption}
              </div>
            </div>

            <div className="portfolio-split-body">
              <h2 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={18} style={{ color: 'var(--accent-primary)' }} />
                Study Area
              </h2>
              <p className="body-text" style={{ marginBottom: 0 }}>
                {work.studyAreaText}
              </p>
            </div>
          </article>

          {/* Data & Methods */}
          <article className="card">
            <h2 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Database size={18} style={{ color: 'var(--accent-primary)' }} />
              Data &amp; Methods
            </h2>
            <p className="body-text" style={{ marginBottom: 0 }}>
              {work.dataMethodsText}
            </p>
          </article>

          {/* Results Split Band (Plate 2 + Text) */}
          <article className="card portfolio-split-band portfolio-split-reverse grad-ocean">
            <div className="portfolio-split-body">
              <h2 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Layers size={18} style={{ color: 'var(--accent-primary)' }} />
                Results &amp; Cartographic Output
              </h2>
              <p className="body-text" style={{ marginBottom: 0 }}>
                {work.resultsText}
              </p>
            </div>

            <div className="portfolio-split-media">
              {plate2 && (
                <button
                  type="button"
                  className="portfolio-plate-frame"
                  onClick={() => setLightboxImg(plate2)}
                  aria-label={`Zoom ${plate2.caption}`}
                >
                  <img
                    src={resolveAssetUrl(plate2.src)}
                    alt={plate2.caption}
                    className="portfolio-plate-img"
                    loading="lazy"
                  />
                  <span className="plate-badge-overlay">{plate2.plate}</span>
                  <span className="thumb-caption">
                    <Maximize2 size={11} />
                    Inspect
                  </span>
                </button>
              )}
              <div className="mono-date" style={{ marginTop: '0.5rem', whiteSpace: 'normal' }}>
                {plate2?.caption}
              </div>
            </div>
          </article>

          {/* Project Deliverables & Links */}
          <article className="card grad-emerald">
            <h2 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Compass size={18} style={{ color: 'var(--accent-primary)' }} />
              Project Deliverables &amp; Related Links
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {work.deliverables.map((dl) => {
                const isExternal = /^https?:/i.test(dl.url)
                return (
                  <a
                    key={dl.label}
                    href={isExternal ? dl.url : resolveAssetUrl(dl.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <FileText size={14} />
                    {dl.label}
                    <ExternalLink size={13} />
                  </a>
                )
              })}

              {work.relatedProjectRoute && (
                <AppLink to={work.relatedProjectRoute} className="btn btn-secondary btn-sm">
                  View Related Research Brief
                  <ArrowRight size={14} />
                </AppLink>
              )}

              <AppLink to="/contact" className="btn btn-ghost btn-sm">
                Inquire About This Work
              </AppLink>
            </div>
          </article>
        </div>

        {/* Bottom Prev / Next Project Page Links */}
        <div className="project-card-actions" style={{ marginTop: '2.25rem' }}>
          {prevWork ? (
            <AppLink to={`/portfolio/${prevWork.id}`} className="btn btn-secondary btn-sm">
              <ArrowLeft size={14} />
              Previous: {prevWork.title.slice(0, 32)}...
            </AppLink>
          ) : (
            <span />
          )}

          <AppLink to="/portfolio" className="btn btn-ghost btn-sm">
            All Portfolio Works
          </AppLink>

          {nextWork ? (
            <AppLink to={`/portfolio/${nextWork.id}`} className="btn btn-secondary btn-sm">
              Next: {nextWork.title.slice(0, 32)}...
              <ArrowRight size={14} />
            </AppLink>
          ) : (
            <span />
          )}
        </div>
      </div>

      {/* Full-Resolution Map Lightbox */}
      {lightboxImg && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.caption}
          onClick={() => setLightboxImg(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">
                  {lightboxImg.plate} — {lightboxImg.caption}
                </div>
                <div className="mono-date">{work.creditOrg} · {work.crs}</div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setLightboxImg(null)}
                aria-label="Close map preview"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={resolveAssetUrl(lightboxImg.src)}
              alt={lightboxImg.caption}
              className="modal-img"
              style={{ background: '#ffffff' }}
            />
          </div>
        </div>
      )}
    </section>
  )
}
