import { ArrowUp } from 'lucide-react'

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
          <a href="#/" className="inline-link">Home</a>
          <a href="#/portfolio" className="inline-link">Portfolio</a>
          <a href="#/research" className="inline-link">Research</a>
          <a href="#/education" className="inline-link">Education</a>
          <a href="#/achievements" className="inline-link">Achievements</a>
          <a href="#/contact" className="inline-link">Contact</a>
          <button type="button" onClick={scrollToTop} className="footer-top-btn inline-link">
            <span>Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
