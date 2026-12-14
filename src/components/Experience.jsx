export default function Experience({ experience }) {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <a href="#/" className="inline-link">Home</a>
          <span aria-hidden="true">/</span>
          <span>Experience</span>
        </div>

        <div className="section-header">
          <span className="section-index">04 // APPOINTMENTS &amp; LEADERSHIP</span>
          <h1 className="page-title">Research &amp; Professional Experience</h1>
        </div>

        <div className="timeline">
          {experience.map((item) => (
            <article key={item.id} className="timeline-item card">
              <div className="timeline-header">
                <div>
                  <h3 className="card-title">{item.role}</h3>
                  <p className="timeline-org">
                    {item.organization} · <span>{item.location}</span>
                  </p>
                </div>
                <span className="mono-date">{item.period}</span>
              </div>

              <ul className="bullet-list">
                {item.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
