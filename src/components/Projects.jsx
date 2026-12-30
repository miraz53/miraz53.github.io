import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  ExternalLink,
  Filter,
  MapPin,
  Maximize2,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import AppLink from './AppLink'
import { resolveAssetUrl } from '../utils/assetUrl'

export default function Projects({ categories, projects }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedTool, setSelectedTool] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [previewImage, setPreviewImage] = useState(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewImage(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const allTools = useMemo(() => {
    const set = new Set()
    projects.forEach((p) => p.tools.forEach((t) => set.add(t)))
    return ['All', ...Array.from(set).sort()]
  }, [projects])

  const featuredProject = useMemo(
    () => projects.find((p) => p.featured) || projects[0],
    [projects]
  )

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = projects.filter((proj) => {
      if (selectedCategory !== 'All' && proj.category !== selectedCategory) return false
      if (selectedStatus !== 'All' && proj.status !== selectedStatus) return false
      if (selectedTool !== 'All' && !proj.tools.includes(selectedTool)) return false
      if (!q) return true

      const haystack = [
        proj.title,
        proj.role,
        proj.institution,
        proj.studyArea,
        proj.summary,
        proj.methodology,
        ...proj.tools,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(q)
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'oldest') return a.year - b.year
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return b.year - a.year
    })
  }, [projects, searchQuery, selectedCategory, selectedTool, selectedStatus, sortBy])

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedTool !== 'All' ||
    selectedStatus !== 'All' ||
    sortBy !== 'newest'

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setSelectedTool('All')
    setSelectedStatus('All')
    setSortBy('newest')
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <span>Research &amp; Projects</span>
        </div>

        <div className="section-header">
          <span className="section-index">03 // RESEARCH &amp; TECHNICAL PORTFOLIO</span>
          <h1 className="page-title">Research &amp; Spatial Projects</h1>
          <p className="section-subtitle">
            Structured graduate thesis research, geospatial assessments, remote sensing analyses,
            and field surveys. Select any project for full methodology, study area, and data sources.
          </p>
        </div>

        {/* Featured Research Spotlight */}
        {featuredProject && (
          <article className="card card-glow featured-spotlight grad-indigo">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div className="hero-status-row" style={{ marginBottom: 0 }}>
                <span className="mono-badge">
                  <Sparkles size={12} />
                  Featured Thesis Research
                </span>
                <span
                  className={`mono-badge ${
                    featuredProject.status === 'In Progress'
                      ? 'status-badge-active'
                      : 'status-badge-neutral'
                  }`}
                >
                  {featuredProject.status}
                </span>
                <span className="mono-date">{featuredProject.timeline}</span>
              </div>

              <h2 className="section-title" style={{ fontSize: '1.45rem' }}>
                {featuredProject.title}
              </h2>
              <p className="card-text">{featuredProject.summary}</p>
              <p className="project-role" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={14} />
                <span>{featuredProject.studyArea}</span>
              </p>

              <div className="tag-list">
                {featuredProject.tools.map((tool) => (
                  <span key={tool} className="tech-tag">
                    {tool}
                  </span>
                ))}
              </div>

              <div style={{ paddingTop: '0.35rem' }}>
                <AppLink to={`/projects/${featuredProject.slug}`} className="btn btn-primary btn-sm">
                  View Complete Research Brief
                  <ArrowRight size={15} />
                </AppLink>
              </div>
            </div>

            <div className="card grad-ocean" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <span className="mono-label" style={{ color: 'var(--accent-primary)' }}>
                Research Question
              </span>
              <p className="card-text" style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                {featuredProject.researchQuestion}
              </p>
              <span className="mono-label" style={{ marginTop: '0.35rem' }}>
                Supervision &amp; Institution
              </span>
              <p className="card-text" style={{ fontSize: '0.86rem' }}>
                {featuredProject.supervisor}
                {featuredProject.supervisorUrl && (
                  <>
                    {' · '}
                    <a
                      href={featuredProject.supervisorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                      style={{ fontSize: '0.82rem' }}
                    >
                      Faculty Profile <ExternalLink size={12} />
                    </a>
                  </>
                )}
                <br />
                {featuredProject.institution}
              </p>
            </div>
          </article>
        )}

        {/* Filter & Search Toolbar */}
        <div className="card toolbar-panel">
          <div className="toolbar-top">
            <div className="search-input-wrap">
              <Search size={16} className="search-icon" />
              <input
                type="search"
                className="form-input search-input"
                placeholder="Search projects by title, tool, study area, or method..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search research and projects"
              />
            </div>

            <div className="filter-select-group">
              <select
                className="form-select"
                value={selectedTool}
                onChange={(e) => setSelectedTool(e.target.value)}
                aria-label="Filter by technology or tool"
              >
                {allTools.map((tool) => (
                  <option key={tool} value={tool}>
                    {tool === 'All' ? 'All Technologies' : tool}
                  </option>
                ))}
              </select>

              <select
                className="form-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                aria-label="Filter by research status"
              >
                <option value="All">All Statuses</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <select
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort projects"
              >
                <option value="newest">Sort: Newest First</option>
                <option value="oldest">Sort: Oldest First</option>
                <option value="title">Sort: Title (A–Z)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div className="filter-group" role="tablist" aria-label="Filter projects by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="mono-date">
                <Filter size={12} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                Showing {filteredProjects.length} of {projects.length}
              </span>
              {hasActiveFilters && (
                <button type="button" onClick={resetFilters} className="btn btn-ghost btn-sm">
                  <RotateCcw size={13} />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Projects Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="card empty-state grad-cyan">
            <h2 className="card-title" style={{ marginBottom: '0.5rem' }}>
              No Matching Projects Found
            </h2>
            <p className="card-text" style={{ marginBottom: '1.25rem' }}>
              Try adjusting your search keywords, category, technology filter, or status filter.
            </p>
            <button type="button" onClick={resetFilters} className="btn btn-primary btn-sm">
              <RotateCcw size={14} />
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className={`card card-glow project-card grad-${project.gradient || 'teal'}`}
              >
                {project.image && (
                  <button
                    type="button"
                    className="project-thumb-btn"
                    onClick={() =>
                      setPreviewImage({
                        src: resolveAssetUrl(project.image),
                        title: project.title,
                      })
                    }
                    aria-label={`Enlarge figure for ${project.title}`}
                  >
                    <img
                      src={resolveAssetUrl(project.image)}
                      alt={project.title}
                      className="project-thumb"
                      loading="lazy"
                    />
                    <span className="thumb-caption">
                      <Maximize2 size={11} />
                      Inspect Figure
                    </span>
                  </button>
                )}

                <div className="project-meta-top">
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <span className="mono-badge">{project.category}</span>
                    <span
                      className={`mono-badge ${
                        project.status === 'In Progress'
                          ? 'status-badge-active'
                          : 'status-badge-neutral'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                  <span className="mono-date">{project.timeline}</span>
                </div>

                <h3 className="card-title">{project.title}</h3>
                <p className="project-role">
                  <strong>{project.role}</strong> · {project.institution}
                </p>

                <p className="card-text">{project.summary}</p>

                <div className="tag-list">
                  {project.tools.map((tool) => (
                    <span key={tool} className="tech-tag">
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="project-card-actions">
                  <AppLink to={`/projects/${project.slug}`} className="inline-link">
                    View Full Details <ArrowRight size={14} />
                  </AppLink>

                  {project.links &&
                    project.links.map((link) => (
                      <a
                        key={link.label}
                        href={resolveAssetUrl(link.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        {link.label} <ExternalLink size={13} />
                      </a>
                    ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {previewImage && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={previewImage.title}
          onClick={() => setPreviewImage(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">{previewImage.title}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPreviewImage(null)}
                aria-label="Close figure preview"
              >
                <X size={18} />
              </button>
            </div>
            <img src={previewImage.src} alt={previewImage.title} className="modal-img" />
          </div>
        </div>
      )}
    </section>
  )
}
