import { resolveAssetUrl } from '../utils/assetUrl'

export default function Publications({ publications, peerReview }) {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-breadcrumb">
          <a href="#/" className="inline-link">Home</a>
          <span aria-hidden="true">/</span>
          <span>Publications</span>
        </div>

        <div className="section-header">
          <span className="section-index">03 // SCHOLARLY OUTPUT</span>
          <h1 className="page-title">Publications, Theses &amp; Peer Review</h1>
        </div>

        <div className="pub-layout">
          <div className="pub-list">
            {publications.map((pub) => (
              <article key={pub.id} className="card pub-card">
                <div className="project-meta-top">
                  <span className="mono-badge">{pub.type}</span>
                  <span className="mono-date">{pub.year}</span>
                </div>
                <h3 className="card-title">{pub.title}</h3>
                <p className="pub-authors">{pub.authors}</p>
                <p className="pub-venue">{pub.venue}</p>
                <p className="card-text">{pub.abstract}</p>

                <div className="tag-list">
                  {pub.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="peer-review-stack">
            <h3 className="subsection-heading">Academic Service &amp; Peer Review</h3>
            {peerReview.map((item) => (
              <article key={item.id} className="card review-card">
                <div className="project-meta-top">
                  <span className="mono-badge">{item.publisher}</span>
                  <span className="mono-date">{item.year}</span>
                </div>
                <h4 className="card-title">{item.journal}</h4>
                <p className="project-role">
                  <strong>{item.role}</strong>
                </p>
                <p className="card-text">{item.focus}</p>
                {item.certificateUrl && (
                  <div className="project-links">
                    <a
                      href={resolveAssetUrl(item.certificateUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      View Reviewer Certificate (PDF) ↗
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
