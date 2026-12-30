import { useState } from 'react'
import { Briefcase, ChevronDown, ChevronUp, MapPin, Sparkles } from 'lucide-react'
import AppLink from './AppLink'

export default function Experience({ experience }) {
  const [expandedIds, setExpandedIds] = useState(() =>
    experience.filter((item) => item.isCurrent).map((item) => item.id)
  )

  const toggleItem = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <span>Experience</span>
        </div>

        <div className="section-header">
          <span className="section-index">05 // APPOINTMENTS &amp; LEADERSHIP</span>
          <h1 className="page-title">Research &amp; Professional Experience</h1>
          <p className="section-subtitle">
            Chronological appointments across applied geospatial consulting, climate &amp; disaster
            risk analysis, and university academic leadership.
          </p>
        </div>

        <div className="timeline-track">
          {experience.map((item) => {
            const isExpanded = expandedIds.includes(item.id)
            const cardGrad = item.isCurrent ? 'grad-teal' : 'grad-blue'

            return (
              <article key={item.id} className={`timeline-entry card card-glow ${cardGrad}`}>
                <span
                  className={`timeline-node ${item.isCurrent ? 'current' : ''}`}
                  aria-hidden="true"
                />

                <div className="timeline-header">
                  <div>
                    <div className="hero-status-row" style={{ marginBottom: '0.5rem' }}>
                      <span
                        className={`mono-badge ${
                          item.isCurrent ? 'status-badge-active' : 'status-badge-neutral'
                        }`}
                      >
                        <Briefcase size={12} />
                        {item.isCurrent ? 'Current Appointment' : item.employmentType}
                      </span>
                      {item.isCurrent && (
                        <span className="mono-label" style={{ color: 'var(--accent-emerald)' }}>
                          Active
                        </span>
                      )}
                    </div>

                    <h2 className="card-title">{item.role}</h2>
                    <p className="timeline-org">
                      <strong>{item.organization}</strong> ·{' '}
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <MapPin size={13} />
                        {item.location}
                      </span>
                    </p>
                  </div>

                  <span className="mono-date">{item.period}</span>
                </div>

                <p className="card-text">{item.summary}</p>

                {isExpanded && (
                  <div className="ri-expand-panel" style={{ marginTop: '0.85rem' }}>
                    <span className="mono-label">Key Responsibilities</span>
                    <ul className="bullet-list">
                      {item.responsibilities.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>

                    {item.achievements && item.achievements.length > 0 && (
                      <div style={{ marginTop: '0.85rem' }}>
                        <span className="mono-label" style={{ color: 'var(--accent-primary)' }}>
                          <Sparkles size={11} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
                          Documented Impact
                        </span>
                        <ul className="bullet-list">
                          {item.achievements.map((ach, idx) => (
                            <li key={idx}>{ach}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                <div style={{ marginTop: '0.85rem' }}>
                  <button
                    type="button"
                    className="inline-link"
                    style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer' }}
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? (
                      <>
                        Collapse Details <ChevronUp size={15} />
                      </>
                    ) : (
                      <>
                        View Responsibilities &amp; Impact <ChevronDown size={15} />
                      </>
                    )}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
