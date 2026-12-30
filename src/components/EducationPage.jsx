import { useState } from 'react'
import { ArrowRight, BookOpen, ChevronDown, ChevronUp, GraduationCap, MapPin } from 'lucide-react'
import AppLink from './AppLink'

function CompactCourseRows({ courses }) {
  return (
    <div className="coursework-compact-list">
      {courses.map((course) => (
        <div key={course.code} className="course-row-compact">
          <span className="course-code-inline">{course.code}</span>
          <span className="course-title-inline">{course.title}</span>
          <span className="course-cr-inline">{course.credits}</span>
        </div>
      ))}
    </div>
  )
}

export default function EducationPage({ education }) {
  const [expandedByEdu, setExpandedByEdu] = useState({ 'ju-msc': true, 'ku-bsc': true })
  const [filterByEdu, setFilterByEdu] = useState({})

  const toggleCoursework = (eduId) => {
    setExpandedByEdu((prev) => ({
      ...prev,
      [eduId]: !(prev[eduId] ?? true),
    }))
  }

  const setCourseFilter = (eduId, value) => {
    setFilterByEdu((prev) => ({
      ...prev,
      [eduId]: value,
    }))
  }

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
            <h1 className="page-title">Education &amp; Academic Coursework</h1>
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
            const isExpanded = expandedByEdu[edu.id] ?? true
            const activeFilter = filterByEdu[edu.id] || 'All'

            const statusOptions = ['Completed', 'In Progress', 'Planned'].filter((s) =>
              courses.some((c) => c.status === s)
            )
            const yearOptions = ['1st Year', '2nd Year', '3rd Year', '4th Year'].filter((y) =>
              courses.some((c) => c.year === y)
            )
            const useStatusFilter = statusOptions.length > 1
            const filterOptions = useStatusFilter
              ? ['All', ...statusOptions]
              : yearOptions.length > 1
                ? ['All', ...yearOptions]
                : []

            const filteredCourses =
              activeFilter === 'All'
                ? courses
                : useStatusFilter
                  ? courses.filter((c) => c.status === activeFilter)
                  : courses.filter((c) => c.year === activeFilter)

            const hasGroupedYears = courses.some((c) => Boolean(c.year && c.term))
            const hasTermOnlyGroups = !hasGroupedYears && courses.some((c) => Boolean(c.term))

            const groupedYears = hasGroupedYears
              ? ['1st Year', '2nd Year', '3rd Year', '4th Year']
                  .filter((yr) => activeFilter === 'All' || activeFilter === yr)
                  .map((yr) => {
                    const yrCourses = filteredCourses.filter((c) => c.year === yr)
                    const totalCredits = yrCourses.reduce(
                      (sum, c) => sum + (parseFloat(c.credits) || 0),
                      0
                    )
                    const terms = ['Term 1', 'Term 2']
                      .map((tm) => {
                        const tmCourses = yrCourses.filter((c) => c.term === tm)
                        const tmCredits = tmCourses.reduce(
                          (sum, c) => sum + (parseFloat(c.credits) || 0),
                          0
                        )
                        return { term: tm, courses: tmCourses, credits: tmCredits }
                      })
                      .filter((t) => t.courses.length > 0)

                    return {
                      year: yr,
                      session: edu.courseworkSessions?.[yr] || '',
                      totalCredits,
                      count: yrCourses.length,
                      terms,
                    }
                  })
                  .filter((g) => g.count > 0)
              : []

            const groupedTermsOnly = hasTermOnlyGroups
              ? Array.from(new Set(filteredCourses.map((c) => c.term))).map((tm) => {
                  const tmCourses = filteredCourses.filter((c) => c.term === tm)
                  const totalCredits = tmCourses.reduce(
                    (sum, c) => sum + (parseFloat(c.credits) || 0),
                    0
                  )
                  const allCompleted = tmCourses.every((c) => c.status === 'Completed')
                  const allInProgress = tmCourses.every((c) => c.status === 'In Progress')
                  const termStatus = allCompleted
                    ? 'Completed'
                    : allInProgress
                      ? 'In Progress'
                      : 'Mixed'

                  return {
                    term: tm,
                    courses: tmCourses,
                    count: tmCourses.length,
                    totalCredits,
                    termStatus,
                  }
                })
              : []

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
                        style={{ border: 'none', background: 'none', padding: 0, cursor: 'pointer', textAlign: 'left', alignItems: 'center' }}
                        onClick={() => toggleCoursework(edu.id)}
                        aria-expanded={isExpanded}
                      >
                        <BookOpen size={15} style={{ flexShrink: 0 }} />
                        <span>
                          {edu.courseworkTitle || `Coursework Curriculum (${courses.length} Courses)`}
                        </span>
                        {isExpanded ? <ChevronUp size={15} style={{ flexShrink: 0 }} /> : <ChevronDown size={15} style={{ flexShrink: 0 }} />}
                      </button>

                      {isExpanded && filterOptions.length > 0 && (
                        <div className="filter-group" role="tablist" aria-label={`Filter ${edu.degree} coursework`}>
                          {filterOptions.map((option) => (
                            <button
                              key={option}
                              type="button"
                              role="tab"
                              aria-selected={activeFilter === option}
                              className={`filter-btn ${activeFilter === option ? 'active' : ''}`}
                              onClick={() => setCourseFilter(edu.id, option)}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {isExpanded && hasGroupedYears ? (
                      <div
                        className={`coursework-years-grid ${
                          groupedYears.length === 1 ? 'coursework-years-grid--single' : ''
                        }`}
                      >
                        {groupedYears.map((yrGroup) => (
                          <div key={yrGroup.year} className="coursework-year-box">
                            <div className="coursework-year-header">
                              <div>
                                <span className="coursework-year-title">{yrGroup.year}</span>
                                {yrGroup.session && (
                                  <span className="coursework-year-session">
                                    {' '}· {yrGroup.session}
                                  </span>
                                )}
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                <span className="mono-date">
                                  {yrGroup.count} courses · {yrGroup.totalCredits.toFixed(1)} Cr
                                </span>
                                <span
                                  className="mono-badge status-badge-active"
                                  style={{ fontSize: '0.62rem', padding: '0.12rem 0.45rem' }}
                                >
                                  Completed
                                </span>
                              </div>
                            </div>

                            <div
                              className={`coursework-terms-wrap ${
                                groupedYears.length === 1 ? 'coursework-terms-wrap--split' : ''
                              }`}
                            >
                              {yrGroup.terms.map((tmGroup) => (
                                <div key={tmGroup.term} className="coursework-term-block">
                                  <div className="coursework-term-header">
                                    <span>{tmGroup.term}</span>
                                    <span>{tmGroup.credits.toFixed(1)} Cr</span>
                                  </div>
                                  <CompactCourseRows courses={tmGroup.courses} />
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : isExpanded && hasTermOnlyGroups ? (
                      <div
                        className={`coursework-terms-grid ${
                          groupedTermsOnly.length <= 2
                            ? `coursework-terms-grid--cols-${groupedTermsOnly.length}`
                            : ''
                        }`}
                      >
                        {groupedTermsOnly.map((tmGroup) => (
                          <div key={tmGroup.term} className="coursework-year-box">
                            <div className="coursework-year-header">
                              <span className="coursework-year-title">{tmGroup.term}</span>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                <span className="mono-date">
                                  {tmGroup.count} courses · {tmGroup.totalCredits.toFixed(1)} Cr
                                </span>
                                <span
                                  className={`mono-badge ${
                                    tmGroup.termStatus === 'Completed'
                                      ? 'status-badge-active'
                                      : 'status-badge-neutral'
                                  }`}
                                  style={{ fontSize: '0.62rem', padding: '0.12rem 0.45rem' }}
                                >
                                  {tmGroup.termStatus}
                                </span>
                              </div>
                            </div>

                            <CompactCourseRows courses={tmGroup.courses} />
                          </div>
                        ))}
                      </div>
                    ) : isExpanded && (
                      <div className="course-grid">
                        {filteredCourses.map((course) => (
                          <div key={course.code} className="course-pill">
                            <div style={{ minWidth: 0 }}>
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
