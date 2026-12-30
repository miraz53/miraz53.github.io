import { useState } from 'react'
import { ArrowRight, BookOpen, ChevronDown, ChevronUp, GraduationCap, MapPin } from 'lucide-react'
import AppLink from './AppLink'

export default function EducationPage({ education }) {
  const [showCoursework, setShowCoursework] = useState(true)
  const [courseFilter, setCourseFilter] = useState('All')

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <span aria-hidden="true">/</span>
          <AppLink to="/skills" className="inline-link">Skills &amp; Credentials</AppLink>
          <span aria-hidden="true">/</span>
          <span>Education</span>
        </div>

        <div className="section-header section-header-row">
          <div>
            <span className="section-index">06 // ACADEMIC JOURNEY</span>
            <h1 className="page-title">Education &amp; Graduate Coursework</h1>
            <p className="section-subtitle">
              Chronological academic progression combining soil-water natural sciences with
              advanced graduate geoinformatics and environmental modeling.
            </p>
          </div>
          <AppLink to="/skills" className="btn btn-secondary btn-sm">
            Technical Skills <ArrowRight size={14} />
          </AppLink>
        </div>

        <div className="timeline-track">
          {education.map((edu) => {
            const courses = edu.coursework || []
            const filteredCourses =
              courseFilter === 'All'
                ? courses
                : courses.filter((c) => c.status === courseFilter)

            return (
              <article
                key={edu.id}
                className={`timeline-entry card card-glow ${
                  edu.isCurrent ? 'grad-indigo' : 'grad-emerald'
                }`}
              >
                <span
                  className={`timeline-node ${edu.isCurrent ? 'current' : ''}`}
                  aria-hidden="true"
                />

                <div className="timeline-header">
                  <div>
                    <div className="hero-status-row" style={{ marginBottom: '0.5rem' }}>
                      <span
                        className={`mono-badge ${
                          edu.isCurrent ? 'status-badge-active' : 'status-badge-neutral'
                        }`}
                      >
                        <GraduationCap size={12} />
                        {edu.status}
                      </span>
                    </div>
                    <h2 className="card-title">{edu.degree}</h2>
                    <p className="timeline-org">
                      <strong>{edu.institution}</strong> · {edu.department}
                    </p>
                    <p className="timeline-org" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <MapPin size={13} />
                      <span>{edu.location}</span>
                    </p>
                  </div>
                  <span className="mono-date">{edu.period}</span>
                </div>

                <p className="card-text">{edu.details}</p>

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="bullet-list">
                    {edu.highlights.map((hl, idx) => (
                      <li key={idx}>{hl}</li>
                    ))}
                  </ul>
                )}

                {courses.length > 0 && (
                  <div className="ri-expand-panel" style={{ marginTop: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <button
                        type="button"
                        className="inline-link"
                        style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer' }}
                        onClick={() => setShowCoursework((prev) => !prev)}
                        aria-expanded={showCoursework}
                      >
                        <BookOpen size={15} />
                        <span>
                          M.Sc. Coursework Curriculum ({courses.length} Courses · 42 Credits)
                        </span>
                        {showCoursework ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>

                      {showCoursework && (
                        <div className="filter-group" role="tablist" aria-label="Filter coursework status">
                          {['All', ...['Completed', 'In Progress', 'Planned'].filter((s) => courses.some((c) => c.status === s))].map((status) => (
                            <button
                              key={status}
                              type="button"
                              role="tab"
                              aria-selected={courseFilter === status}
                              className={`filter-btn ${courseFilter === status ? 'active' : ''}`}
                              onClick={() => setCourseFilter(status)}
                            >
                              {status}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {showCoursework && (
                      <div className="course-grid">
                        {filteredCourses.map((course) => (
                          <div key={course.code} className="course-pill">
                            <div>
                              <div className="mono-label" style={{ color: 'var(--accent-primary)' }}>
                                {course.code} · {course.credits}
                              </div>
                              <div style={{ fontWeight: 600, marginTop: '0.15rem' }}>
                                {course.title}
                              </div>
                            </div>
                            <span
                              className={`mono-badge ${
                                course.status === 'Completed'
                                  ? 'status-badge-active'
                                  : 'status-badge-neutral'
                              }`}
                              style={{ fontSize: '0.66rem', flexShrink: 0 }}
                            >
                              {course.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
