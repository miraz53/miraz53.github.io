import { useState } from 'react'
import { resolveAssetUrl } from '../utils/assetUrl'

export default function Projects({ categories, projects }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [previewImage, setPreviewImage] = useState(null)

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((proj) => proj.category === selectedCategory)

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <a href="#/" className="inline-link">Home</a>
          <span aria-hidden="true">/</span>
          <span>Research &amp; Projects</span>
        </div>

        <div className="section-header section-header-row">
          <div>
            <span className="section-index">02 // TECHNICAL WORK</span>
            <h1 className="page-title">Featured Projects &amp; Assessments</h1>
          </div>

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
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="card project-card">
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
                  <span className="thumb-caption">Click to inspect figure</span>
                </button>
              )}

              <div className="project-meta-top">
                <span className="mono-badge">{project.category}</span>
                <span className="mono-date">{project.timeline}</span>
              </div>

              <h3 className="card-title">{project.title}</h3>
              <p className="project-role">
                <strong>{project.role}</strong> · {project.institution}
              </p>

              <p className="card-text">{project.summary}</p>

              <div className="project-details">
                <p className="detail-line">
                  <span className="detail-label">Methodology:</span> {project.methodology}
                </p>
                <p className="detail-line">
                  <span className="detail-label">Outcome:</span> {project.outcome}
                </p>
              </div>

              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-tag">
                    {tag}
                  </span>
                ))}
              </div>

              {project.links && project.links.length > 0 && (
                <div className="project-links">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={resolveAssetUrl(link.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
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
                className="modal-close"
                onClick={() => setPreviewImage(null)}
                aria-label="Close figure preview"
              >
                ×
              </button>
            </div>
            <img src={previewImage.src} alt={previewImage.title} className="modal-img" />
          </div>
        </div>
      )}
    </section>
  )
}
