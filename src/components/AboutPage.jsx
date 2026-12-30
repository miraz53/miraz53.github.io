import { useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import AppLink from './AppLink'
import { resolveAssetUrl } from '../utils/assetUrl'
import { useAnimatedCounter } from '../utils/hooks'
import { ResearchThemesGrid } from './ResearchInterests'

function StatCard({ stat }) {
  const { displayValue, elementRef } = useAnimatedCounter(stat.value, 850)
  return (
    <article ref={elementRef} className={`card card-glow stat-card grad-${stat.accent || 'teal'}`}>
      <div className="stat-value">
        {displayValue}
        {stat.suffix}
      </div>
      <div className="stat-label">{stat.label}</div>
      <div className="stat-sublabel">{stat.sublabel}</div>
    </article>
  )
}

export default function AboutPage({ profile, interests, education, references }) {
  const [showFullBio, setShowFullBio] = useState(true)

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <span>About</span>
        </div>

        <div className="section-header">
          <span className="section-index">01 // ACADEMIC OVERVIEW</span>
          <h1 className="page-title">
            About &amp; Academic Profile
          </h1>
          <p className="section-subtitle">{profile.aboutLead}</p>
        </div>

        {/* Verified Academic Metrics */}
        <div className="stats-grid" aria-label="Verified academic metrics">
          {profile.academicStats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>

        {/* Editorial Biography + Academic Trajectory Aside */}
        <div className="about-editorial-grid">
          <div className="card grad-ocean">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className="mono-badge">Academic Biography</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowFullBio((prev) => !prev)}
                aria-expanded={showFullBio}
              >
                {showFullBio ? (
                  <>
                    Condense Narrative <ChevronUp size={15} />
                  </>
                ) : (
                  <>
                    Expand Full Narrative <ChevronDown size={15} />
                  </>
                )}
              </button>
            </div>

            <p className="about-lead">{profile.summary}</p>

            {showFullBio && (
              <div>
                {profile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="body-text">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}

            <div className="hero-cta-row" style={{ marginTop: '1.25rem', marginBottom: 0 }}>
              <a
                href={resolveAssetUrl(profile.cvUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <Download size={15} />
                Download Academic CV
              </a>
              <AppLink to="/projects" className="btn btn-secondary btn-sm">
                View Projects <ArrowRight size={14} />
              </AppLink>
              <AppLink to="/publications" className="btn btn-ghost btn-sm">
                Theses &amp; Peer Review
              </AppLink>
            </div>
          </div>

          <div className="about-aside-stack">
            <div className="card grad-indigo">
              <div className="ri-card-header" style={{ marginBottom: '0.75rem' }}>
                <span className="mono-label">Academic Trajectory</span>
                <GraduationCap size={18} style={{ color: 'var(--accent-primary)' }} />
              </div>

              {education.map((edu) => (
                <div key={edu.id} className="journey-mini-item">
                  <div>
                    <div className="mono-date">{edu.period}</div>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem', marginTop: '0.15rem' }}>
                      {edu.degree}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      {edu.institution} · {edu.status}
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '0.85rem' }}>
                <AppLink to="/education" className="inline-link">
                  View Full Education &amp; Coursework <ArrowRight size={14} />
                </AppLink>
              </div>
            </div>

            <div className="card grad-emerald">
              <div className="ri-card-header" style={{ marginBottom: '0.75rem' }}>
                <span className="mono-label">Academic Referees</span>
                <ShieldCheck size={18} style={{ color: 'var(--accent-emerald)' }} />
              </div>
              {references.map((ref) => (
                <div key={ref.email} className="journey-mini-item">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{ref.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {ref.role}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {ref.affiliation}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem 0.9rem', alignItems: 'center', marginTop: '0.25rem' }}>
                      <a href={`mailto:${ref.email}`} className="inline-link" style={{ fontSize: '0.8rem' }}>
                        <Mail size={12} />
                        {ref.email}
                      </a>
                      {ref.profileUrl && (
                        <a
                          href={ref.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-link"
                          style={{ fontSize: '0.8rem' }}
                        >
                          Faculty Profile (KU)
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.75rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                <MapPin size={14} />
                <span>{references[0]?.location || 'Khulna, Bangladesh'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Research Themes Section */}
        <div className="section-header" style={{ marginTop: '1rem' }}>
          <span className="section-index">RESEARCH ORIENTATION</span>
          <h2 className="section-title">Core Research Interests</h2>
        </div>

        <ResearchThemesGrid interests={interests} />
      </div>
    </section>
  )
}
