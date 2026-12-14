export default function ResearchInterests({ aboutParagraphs, interests }) {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <a href="#/" className="inline-link">Home</a>
          <span aria-hidden="true">/</span>
          <span>About</span>
        </div>

        <div className="section-header">
          <span className="section-index">01 // ACADEMIC OVERVIEW</span>
          <h1 className="page-title">About &amp; Research Interests</h1>
        </div>

        <div className="about-narrative">
          {aboutParagraphs.map((paragraph, idx) => (
            <p key={idx} className="body-text">
              {paragraph}
            </p>
          ))}
        </div>

        <h2 className="subsection-heading">Core Research Themes</h2>
        <div className="interests-grid">
          {interests.map((item) => (
            <article key={item.id} className="card interest-card">
              <span className="mono-label accent-text">{item.code}</span>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="page-next-row">
          <a href="#/projects" className="btn btn-secondary">
            View Research &amp; Projects →
          </a>
        </div>
      </div>
    </section>
  )
}
