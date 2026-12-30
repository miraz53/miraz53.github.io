import { useEffect, useMemo, useState } from 'react'
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from 'lucide-react'
import AppLink from './AppLink'
import { resolveAssetUrl } from '../utils/assetUrl'

export default function AchievementsPage({ achievements, projects }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [galleryIndex, setGalleryIndex] = useState(null)

  const categories = useMemo(() => {
    const set = new Set(achievements.map((a) => a.category))
    return ['All', ...Array.from(set)]
  }, [achievements])

  const filteredAchievements = useMemo(
    () =>
      selectedCategory === 'All'
        ? achievements
        : achievements.filter((a) => a.category === selectedCategory),
    [achievements, selectedCategory]
  )

  const figureGallery = useMemo(
    () =>
      projects
        .filter((p) => Boolean(p.image))
        .map((p) => ({
          title: p.title,
          subtitle: `${p.role} · ${p.institution}`,
          src: resolveAssetUrl(p.image),
        })),
    [projects]
  )

  useEffect(() => {
    if (galleryIndex === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setGalleryIndex(null)
      if (e.key === 'ArrowRight') {
        setGalleryIndex((idx) => (idx + 1) % figureGallery.length)
      }
      if (e.key === 'ArrowLeft') {
        setGalleryIndex((idx) => (idx - 1 + figureGallery.length) % figureGallery.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [galleryIndex, figureGallery.length])

  const activeFigure = galleryIndex !== null ? figureGallery[galleryIndex] : null

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <AppLink to="/skills" className="inline-link">Skills &amp; Credentials</AppLink>
          <span aria-hidden="true">/</span>
          <span>Achievements &amp; Certifications</span>
        </div>

        <div className="section-header section-header-row">
          <div>
            <span className="section-index">07 // RECOGNITION &amp; CREDENTIALS</span>
            <h1 className="page-title">Achievements, Certifications &amp; Training</h1>
            <p className="section-subtitle">
              Verified scholarly peer-review recognition, Esri and World Bank EDGE geospatial
              certifications, and university leadership honors.
            </p>
          </div>

          <div className="filter-group" role="tablist" aria-label="Filter recognition by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="achievements-grid">
          {filteredAchievements.map((item, idx) => {
            const gradPool = ['grad-emerald', 'grad-indigo', 'grad-cyan', 'grad-ocean', 'grad-blue', 'grad-teal', 'grad-violet']
            const gradClass = gradPool[idx % gradPool.length]

            return (
              <article key={item.id} className={`card card-glow achievement-card ${gradClass}`}>
                <div className="project-meta-top">
                  <span className="mono-badge">
                    <Award size={12} />
                    {item.category}
                  </span>
                  <span className="mono-date">{item.date}</span>
                </div>

                <h2 className="card-title">{item.title}</h2>
                <p className="project-role">
                  <strong>{item.issuer}</strong>
                </p>
                <p className="card-text">{item.description}</p>

                <div className="project-card-actions" style={{ marginTop: 'auto' }}>
                  {item.pdfUrl && (
                    <a
                      href={resolveAssetUrl(item.pdfUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      <FileText size={14} />
                      View Certificate PDF
                      <ExternalLink size={13} />
                    </a>
                  )}
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      Verify Esri Record
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {/* Cartographic & Research Plate Visual Gallery */}
        {figureGallery.length > 0 && (
          <div style={{ marginTop: '3.25rem' }}>
            <div className="section-header">
              <span className="section-index">VISUAL PLATES &amp; CARTOGRAPHY</span>
              <h2 className="section-title">Selected Research &amp; Survey Figures</h2>
              <p className="section-subtitle">
                Click any figure to open the interactive full-resolution viewer with keyboard navigation.
              </p>
            </div>

            <div className="directory-grid">
              {figureGallery.map((fig, idx) => (
                <button
                  key={fig.title}
                  type="button"
                  className="card card-glow project-thumb-btn"
                  style={{ padding: '0.75rem', textAlign: 'left', cursor: 'zoom-in' }}
                  onClick={() => setGalleryIndex(idx)}
                >
                  <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-sm)' }}>
                    <img src={fig.src} alt={fig.title} className="project-thumb" loading="lazy" />
                    <span className="thumb-caption">
                      <Maximize2 size={11} />
                      View Plate
                    </span>
                  </div>
                  <div style={{ paddingTop: '0.75rem' }}>
                    <div className="card-title" style={{ fontSize: '0.96rem' }}>{fig.title}</div>
                    <div className="project-role" style={{ marginTop: '0.2rem' }}>{fig.subtitle}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {activeFigure && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeFigure.title}
          onClick={() => setGalleryIndex(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">{activeFigure.title}</div>
                <div className="mono-date">{activeFigure.subtitle}</div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setGalleryIndex(null)}
                aria-label="Close figure viewer"
              >
                <X size={18} />
              </button>
            </div>
            <img src={activeFigure.src} alt={activeFigure.title} className="modal-img" />
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  setGalleryIndex((idx) => (idx - 1 + figureGallery.length) % figureGallery.length)
                }
              >
                <ChevronLeft size={15} />
                Previous
              </button>
              <span className="mono-date">
                {galleryIndex + 1} / {figureGallery.length}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setGalleryIndex((idx) => (idx + 1) % figureGallery.length)}
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
