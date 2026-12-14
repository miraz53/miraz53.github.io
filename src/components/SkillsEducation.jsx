export default function SkillsEducation({ education, skills, certifications }) {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <a href="#/" className="inline-link">Home</a>
          <span aria-hidden="true">/</span>
          <span>Skills</span>
        </div>

        <div className="section-header">
          <span className="section-index">05 // CREDENTIALS</span>
          <h1 className="page-title">Education, Technical Skills &amp; Training</h1>
        </div>

        <div className="edu-skills-grid">
          <div className="edu-column">
            <h3 className="subsection-heading">Academic Degrees</h3>
            <div className="stack-list">
              {education.map((edu) => (
                <article key={edu.id} className="card edu-card">
                  <div className="project-meta-top">
                    <span className="mono-label accent-text">{edu.institution}</span>
                    <span className="mono-date">{edu.period}</span>
                  </div>
                  <h4 className="card-title">{edu.degree}</h4>
                  <p className="timeline-org">{edu.location}</p>
                  <p className="card-text">{edu.details}</p>
                </article>
              ))}
            </div>

            <h3 className="subsection-heading cert-heading">Selected Training &amp; Certifications</h3>
            <div className="cert-list">
              {certifications.map((cert) => (
                <div key={cert.title} className="cert-row">
                  <div>
                    <div className="cert-title">{cert.title}</div>
                    <div className="cert-issuer">{cert.issuer}</div>
                  </div>
                  <span className="mono-date">{cert.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills-column">
            <h3 className="subsection-heading">Technical Competencies</h3>
            <div className="stack-list">
              {skills.map((group) => (
                <article key={group.category} className="card skill-card">
                  <h4 className="card-title">{group.category}</h4>
                  <div className="tag-list">
                    {group.items.map((skill) => (
                      <span key={skill} className="tech-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
