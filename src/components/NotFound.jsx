import { ArrowLeft, Compass } from 'lucide-react'
import AppLink from './AppLink'

export default function NotFound({ routeAttempt }) {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="card empty-state grad-indigo" style={{ maxWidth: '640px', margin: '2rem auto' }}>
          <span className="section-index">ERROR 404 // PAGE NOT FOUND</span>
          <h1 className="page-title" style={{ marginBottom: '0.75rem' }}>
            Section Not Found
          </h1>
          <p className="card-text" style={{ marginBottom: '1.5rem' }}>
            The route <code className="mono-text">{routeAttempt}</code> does not exist in this portfolio.
            Choose one of the verified sections below to continue exploring.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <AppLink to="/" className="btn btn-primary btn-sm">
              <ArrowLeft size={15} />
              Return Home
            </AppLink>
            <AppLink to="/projects" className="btn btn-secondary btn-sm">
              <Compass size={15} />
              Browse Research &amp; Projects
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  )
}
