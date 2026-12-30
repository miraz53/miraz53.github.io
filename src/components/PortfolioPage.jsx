import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Layers,
  Map,
  Maximize2,
  RotateCcw,
  Search,
  X,
} from 'lucide-react'
import AppLink from './AppLink'
import { resolveAssetUrl } from '../utils/assetUrl'

export default function PortfolioPage({ atlas }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activePlates, setActivePlates] = useState({})
  const [lightbox, setLightbox] = useState(null)

  const filteredWorks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return atlas.works.filter((work) => {
      if (selectedCategory !== 'All' && work.category !== selectedCategory) return false
      if (!q) return true
      const haystack = [
        work.title,
        work.category,
        work.subtitle,
        work.summary,
        work.creditOrg,
        work.crs,
        ...work.tools,
        ...work.images.map((im) => `${im.plate} ${im.caption}`),
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [atlas.works, selectedCategory, searchQuery])

  const flatPlates = useMemo(() => {
    const items = []
    filteredWorks.forEach((work) => {
      work.images.forEach((im, idx) => {
        items.push({
          workId: work.id,
          workTitle: work.title,
          creditOrg: work.creditOrg,
          crs: work.crs,
          plateIndex: idx,
          plate: im.plate,
          caption: im.caption,
          src: resolveAssetUrl(im.src),
        })
      })
    })
    return items
  }, [filteredWorks])

  useEffect(() => {
    if (lightbox === null) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') {
        setLightbox((idx) => (idx + 1) % flatPlates.length)
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((idx) => (idx - 1 + flatPlates.length) % flatPlates.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightbox, flatPlates.length])

  const openLightboxFor = (workId, plateIndex) => {
    const targetIdx = flatPlates.findIndex(
      (item) => item.workId === workId && item.plateIndex === plateIndex
    )
    if (targetIdx >= 0) setLightbox(targetIdx)
  }

  const getActivePlateIdx = (workId) => activePlates[workId] || 0

  const setWorkPlateIdx = (workId, idx) => {
    setActivePlates((prev) => ({ ...prev, [workId]: idx }))
  }

  const activeLightboxItem = lightbox !== null ? flatPlates[lightbox] : null

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <span>Portfolio</span>
        </div>

        <div className="section-header section-header-row">
          <div>
            <span className="section-index">CARTOGRAPHIC PORTFOLIO // 13 WORKS · FEATURED PLATES</span>
            <h1 className="page-title">Geospatial &amp; Remote Sensing Portfolio</h1>
            <p className="section-subtitle">
              Select any work below to open its dedicated project page with full study area,
              objectives, data/methods, results, and GPAD / university attribution.
            </p>
          </div>

          {atlas.pdfUrl && (
            <a
              href={resolveAssetUrl(atlas.pdfUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <Download size={15} />
              Portfolio Atlas (PDF)
              <ExternalLink size={13} />
            </a>
          )}
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="card toolbar-panel">
          <div className="toolbar-top">
            <div className="search-input-wrap">
              <Search size={16} className="search-icon" />
              <input
                type="search"
                className="form-input search-input"
                placeholder="Search maps by project, GPAD, site, CRS, or tool (e.g. Lala Khal, UTFVI, CMIP6, UAV)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search geospatial portfolio works"
              />
            </div>

            <span className="mono-date">
              <Layers size={13} style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
              {filteredWorks.length} works · {flatPlates.length} featured plates
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div className="filter-group" role="tablist" aria-label="Filter geospatial portfolio by category">
              {atlas.categories.map((cat) => (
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

            {(selectedCategory !== 'All' || searchQuery) && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setSelectedCategory('All')
                  setSearchQuery('')
                }}
              >
                <RotateCcw size={13} />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* 3-Column Visual Map Portfolio Grid */}
        {filteredWorks.length === 0 ? (
          <div className="card empty-state grad-cyan">
            <h2 className="card-title" style={{ marginBottom: '0.45rem' }}>
              No Matching Portfolio Maps
            </h2>
            <p className="card-text" style={{ marginBottom: '1rem' }}>
              Try another keyword or clear your active category filter.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setSelectedCategory('All')
                setSearchQuery('')
              }}
            >
              Show All Works
            </button>
          </div>
        ) : (
          <div className="portfolio-grid">
            {filteredWorks.map((work) => {
              const activeIdx = getActivePlateIdx(work.id)
              const currentImg = work.images[activeIdx] || work.images[0]

              return (
                <article
                  key={work.id}
                  className={`card card-glow portfolio-card grad-${work.gradient || 'ocean'}`}
                >
                  <div className="portfolio-plate-wrap">
                    <AppLink
                      to={`/portfolio/${work.id}`}
                      className="portfolio-plate-frame"
                      aria-label={`Open full project page for ${work.title}`}
                    >
                      <img
                        src={resolveAssetUrl(currentImg.src)}
                        alt={currentImg.caption}
                        className="portfolio-plate-img"
                        loading="lazy"
                      />
                      <span className="plate-badge-overlay">{currentImg.plate}</span>
                    </AppLink>
                    <button
                      type="button"
                      className="thumb-caption thumb-zoom-btn"
                      onClick={() => openLightboxFor(work.id, activeIdx)}
                      aria-label={`Zoom ${currentImg.plate}`}
                    >
                      <Maximize2 size={11} />
                      Zoom Plate
                    </button>
                  </div>

                  {work.images.length > 1 && (
                    <div className="portfolio-dual-strip" aria-label="Featured plates for this work">
                      {work.images.map((im, idx) => (
                        <button
                          key={im.plate}
                          type="button"
                          className={`portfolio-thumb-switch ${idx === activeIdx ? 'active' : ''}`}
                          onClick={() => setWorkPlateIdx(work.id, idx)}
                          title={im.caption}
                        >
                          <img
                            src={resolveAssetUrl(im.src)}
                            alt={im.plate}
                            className="portfolio-mini-thumb"
                            loading="lazy"
                          />
                          <span className="portfolio-mini-label">{im.plate}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="project-meta-top">
                    <span className="mono-badge">
                      <Map size={11} />
                      {work.category}
                    </span>
                    <span className="mono-date">{work.crs}</span>
                  </div>

                  <div>
                    <h2 className="card-title" style={{ fontSize: '1.02rem' }}>
                      <AppLink to={`/portfolio/${work.id}`} className="card-title-link">
                        {work.title}
                      </AppLink>
                    </h2>
                    <p className="project-role" style={{ marginTop: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Building2 size={12} />
                      <span>{work.isGpad ? 'GPAD Ltd' : work.creditOrg}</span>
                    </p>
                  </div>

                  <p className="card-text" style={{ fontSize: '0.86rem' }}>
                    {work.summary}
                  </p>

                  <div className="tag-list">
                    {work.tools.map((tool) => (
                      <span key={tool} className="tech-tag">
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-actions" style={{ marginTop: 'auto' }}>
                    <AppLink to={`/portfolio/${work.id}`} className="inline-link">
                      View Project Page <ArrowRight size={14} />
                    </AppLink>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>

      {activeLightboxItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.caption}
          onClick={() => setLightbox(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div className="modal-title">
                  {activeLightboxItem.plate} — {activeLightboxItem.caption}
                </div>
                <div className="mono-date">
                  {activeLightboxItem.creditOrg} · {activeLightboxItem.crs}
                </div>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setLightbox(null)}
                aria-label="Close plate preview"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={activeLightboxItem.src}
              alt={activeLightboxItem.caption}
              className="modal-img"
              style={{ background: '#ffffff' }}
            />
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() =>
                  setLightbox((idx) => (idx - 1 + flatPlates.length) % flatPlates.length)
                }
              >
                <ChevronLeft size={15} />
                Previous Plate
              </button>
              <span className="mono-date">
                {lightbox + 1} / {flatPlates.length}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setLightbox((idx) => (idx + 1) % flatPlates.length)}
              >
                Next Plate
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
