import { ArrowUp } from 'lucide-react'
import AppLink from './AppLink'

export default function Footer({ name }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} {name} · Geoinformatics &amp; Environmental Science Portfolio
        </p>

        <div className="footer-links">
          <AppLink to="/" className="inline-link">Home</AppLink>
          <AppLink to="/portfolio" className="inline-link">Portfolio</AppLink>
          <AppLink to="/research" className="inline-link">Research</AppLink>
          <AppLink to="/education" className="inline-link">Education</AppLink>
          <AppLink to="/achievements" className="inline-link">Achievements</AppLink>
          <AppLink to="/contact" className="inline-link">Contact</AppLink>
          <button type="button" onClick={scrollToTop} className="footer-top-btn inline-link">
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
