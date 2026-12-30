import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  Droplets,
  GraduationCap,
  Map,
  Satellite,
  ThermometerSun,
} from 'lucide-react'
import AppLink from './AppLink'

function SkillCategoryIcon({ icon }) {
  if (icon === 'map') return <Map size={20} strokeWidth={1.85} />
  if (icon === 'satellite') return <Satellite size={20} strokeWidth={1.85} />
  if (icon === 'thermometer') return <ThermometerSun size={20} strokeWidth={1.85} />
  if (icon === 'code') return <Code2 size={20} strokeWidth={1.85} />
  if (icon === 'droplets') return <Droplets size={20} strokeWidth={1.85} />
  return <BookOpen size={20} strokeWidth={1.85} />
}

export default function SkillsEducation({ education, skills, achievements }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const categoryNames = ['All', ...skills.map((s) => s.category)]
  const visibleSkills =
    activeCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === activeCategory)

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <span>Skills</span>
        </div>

        <div className="section-header section-header-row">
          <div>
            <span className="section-index">06 // TECHNICAL COMPETENCIES &amp; CREDENTIALS</span>
            <h1 className="page-title">Technical Skills, Education &amp; Certifications</h1>
            <p className="section-subtitle">
              Geospatial software, cloud remote sensing, statistical modeling packages, and
              laboratory soil-hydrology methods grounded in verified degrees and projects.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
            <AppLink to="/education" className="btn btn-secondary btn-sm">
              <GraduationCap size={15} />
              Full Education
            </AppLink>
            <AppLink to="/achievements" className="btn btn-secondary btn-sm">
              <Award size={15} />
              All Credentials
            </AppLink>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="filter-group" style={{ marginBottom: '1.5rem' }} role="tablist" aria-label="Filter skill categories">
          {categoryNames.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Technical Skills Grid */}
        <div className="skills-grid">
          {visibleSkills.map((group) => (
            <article
              key={group.id}
              className={`card card-glow skill-card grad-${group.gradient || 'teal'}`}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div className="icon-box">
                  <SkillCategoryIcon icon={group.icon} />
                </div>
                <div>
                  <h2 className="card-title">{group.category}</h2>
                  <p className="card-text" style={{ fontSize: '0.84rem' }}>
                    {group.summary}
                  </p>
                </div>
              </div>

              <div className="tag-list">
                {group.items.map((item) => (
                  <span key={item} className="tech-tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Linked Education & Achievements Summary */}
        <div className="about-editorial-grid" style={{ marginTop: '2.75rem', marginBottom: 0 }}>
          <div className="card grad-ocean">
            <div className="ri-card-header" style={{ marginBottom: '0.85rem' }}>
              <div>
                <span className="mono-label">Academic Qualifications</span>
                <h2 className="subsection-heading" style={{ marginTop: '0.2rem', marginBottom: 0 }}>
                  Education Summary
                </h2>
              </div>
              <AppLink to="/education" className="inline-link">
                Coursework &amp; Details <ArrowRight size={14} />
              </AppLink>
            </div>

            {education.map((edu) => (
              <div key={edu.id} className="journey-mini-item">
                <div>
                  <div className="mono-date">{edu.period}</div>
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', marginTop: '0.15rem' }}>
                    {edu.degree}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {edu.institution} · {edu.status}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="card grad-indigo">
            <div className="ri-card-header" style={{ marginBottom: '0.85rem' }}>
              <div>
                <span className="mono-label">Recognition &amp; Training</span>
                <h2 className="subsection-heading" style={{ marginTop: '0.2rem', marginBottom: 0 }}>
                  Selected Certifications
                </h2>
              </div>
              <AppLink to="/achievements" className="inline-link">
                View All ({achievements.length}) <ArrowRight size={14} />
              </AppLink>
            </div>

            {achievements.slice(0, 4).map((cert) => (
              <div key={cert.id} className="journey-mini-item">
                <div>
                  <div className="mono-date">{cert.date} · {cert.category}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', marginTop: '0.15rem' }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {cert.issuer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
