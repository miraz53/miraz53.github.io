import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Database,
  ExternalLink,
  FileText,
  FlaskConical,
  MapPin,
  Maximize2,
  Target,
  UserCheck,
  X,
} from 'lucide-react'
import AppLink from './AppLink'
import { resolveAssetUrl } from '../utils/assetUrl'

export default function ProjectDetail({ slug, projects }) {
  const [previewOpen, setPreviewOpen] = useState(false)
  const index = projects.findIndex((p) => p.slug === slug)
  const project = index >= 0 ? projects[index] : null

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  if (!project) {
    return (
      <section className="section page-section">
        <div className="container">
          <div className="card empty-state grad-indigo">
            <span className="section-index">PROJECT NOT FOUND</span>
            <h1 className="page-title" style={{ marginBottom: '0.75rem' }}>
              Requested Project Brief Not Found
            </h1>
            <p className="card-text" style={{ marginBottom: '1.5rem' }}>
              The requested project identifier does not match any record in the portfolio.
            </p>
            <AppLink to="/projects" className="btn btn-primary btn-sm">
              <ArrowLeft size={15} />
              Back to Research &amp; Projects
            </AppLink>
          </div>
        </div>
      </section>
    )
  }

  const prevProject = index > 0 ? projects[index - 1] : null
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <AppLink to="/projects" className="inline-link">Research &amp; Projects</AppLink>
          <span aria-hidden="true">/</span>
          <span>{project.slug}</span>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <AppLink to="/projects" className="btn btn-ghost btn-sm">
            <ArrowLeft size={15} />
            All Research &amp; Projects
          </AppLink>
        </div>

        <div className="section-header">
          <div className="hero-status-row" style={{ marginBottom: '0.75rem' }}>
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
            <span className="mono-date">{project.timeline}</span>
          </div>
          <h1 className="page-title">{project.title}</h1>
          <p className="section-subtitle">
            <strong>{project.role}</strong> · {project.institution}
          </p>
        </div>

        <div className="detail-grid">
          <div className="detail-section-block">
            {project.image && (
              <button
                type="button"
                className="project-thumb-btn"
                onClick={() => setPreviewOpen(true)}
                aria-label={`Inspect full figure for ${project.title}`}
              >
                <img
                  src={resolveAssetUrl(project.image)}
                  alt={project.title}
                  style={{ width: '100%', maxHeight: '380px', objectFit: 'cover' }}
                />
                <span className="thumb-caption">
                  <Maximize2 size={12} />
                  Click for full-resolution view
                </span>
              </button>
            )}

            <article className={`card grad-${project.gradient || 'teal'}`}>
              <h2 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={18} style={{ color: 'var(--accent-primary)' }} />
                Executive Overview
              </h2>
              <p className="body-text">{project.summary}</p>
              <span className="mono-label">Core Research Question</span>
              <p className="card-text" style={{ marginTop: '0.35rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                {project.researchQuestion}
              </p>
            </article>

            <article className="card">
              <h2 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Target size={18} style={{ color: 'var(--accent-primary)' }} />
                Research Objectives
              </h2>
              <ol className="objectives-list">
                {project.objectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ol>
            </article>

            <article className="card">
              <h2 className="subsection-heading" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FlaskConical size={18} style={{ color: 'var(--accent-primary)' }} />
                Methodology &amp; Key Findings
              </h2>
              <span className="mono-label">Analytical Workflow</span>
              <p className="body-text" style={{ marginTop: '0.35rem' }}>
                {project.methodology}
              </p>
              <span className="mono-label">Documented Outcomes &amp; Findings</span>
              <p className="card-text" style={{ marginTop: '0.35rem' }}>
                {project.findings}
              </p>
            </article>
          </div>

          <aside className="about-aside-stack">
            <div className="card grad-ocean">
              <span className="mono-label">Project Metadata</span>

              <div className="journey-mini-item">
                <MapPin size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div className="mono-label">Study Area</div>
                  <div className="card-text" style={{ fontSize: '0.88rem' }}>{project.studyArea}</div>
                </div>
              </div>

              {project.supervisor && (
                <div className="journey-mini-item">
                  <UserCheck size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div className="mono-label">Supervision / Division</div>
                    <div className="card-text" style={{ fontSize: '0.88rem' }}>{project.supervisor}</div>
                    {project.supervisorUrl && (
                      <a
                        href={project.supervisorUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                        style={{ fontSize: '0.82rem', marginTop: '0.25rem' }}
                      >
                        {project.supervisorLabel || 'Faculty Profile'}
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="journey-mini-item">
                <Database size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <div className="mono-label">Data Sources</div>
                  <ul className="bullet-list" style={{ marginTop: '0.35rem', fontSize: '0.84rem' }}>
                    {project.dataSources.map((src) => (
                      <li key={src}>{src}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="card">
              <span className="mono-label">Technologies &amp; Analytical Tools</span>
              <div className="tag-list" style={{ marginTop: '0.75rem' }}>
                {project.tools.map((tool) => (
                  <span key={tool} className="tech-tag">
                    {tool}
                  </span>
                ))}
              </div>

              {project.links && project.links.length > 0 && (
                <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <span className="mono-label">Reports &amp; Outputs</span>
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={resolveAssetUrl(link.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      {link.label}
                      <ExternalLink size={14} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>

        <div className="project-card-actions" style={{ marginTop: '2.25rem' }}>
          {prevProject ? (
            <AppLink to={`/projects/${prevProject.slug}`} className="btn btn-secondary btn-sm">
              <ArrowLeft size={14} />
              Previous: {prevProject.title.slice(0, 34)}...
            </AppLink>
          ) : (
            <span />
          )}

          {nextProject && (
            <AppLink to={`/projects/${nextProject.slug}`} className="btn btn-secondary btn-sm">
              Next: {nextProject.title.slice(0, 34)}...
              <ArrowRight size={14} />
            </AppLink>
          )}
        </div>
      </div>

      {previewOpen && project.image && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          onClick={() => setPreviewOpen(false)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">{project.title}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close full figure"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={resolveAssetUrl(project.image)}
              alt={project.title}
              className="modal-img"
            />
          </div>
        </div>
      )}
    </section>
  )
}
