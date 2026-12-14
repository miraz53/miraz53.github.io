export default function Footer({ name }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} {name}. Built for academic review &amp; open static hosting.
        </p>
        <div className="footer-links">
          <a href="#/" className="inline-link">
            Home
          </a>
          <button type="button" onClick={scrollToTop} className="footer-top-btn inline-link">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
