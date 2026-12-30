import { useEffect, useState } from 'react'
import { Download, Menu, Moon, Sun, X, ChevronRight } from 'lucide-react'
import { resolveAssetUrl } from '../utils/assetUrl'
import { useScrolled } from '../utils/hooks'

export const NAV_LINKS = [
  { route: 'about', href: '#/about', label: 'About' },
  { route: 'projects', href: '#/projects', label: 'Research & Projects', matchRoutes: ['projects', 'project-detail', 'research'] },
  { route: 'portfolio', href: '#/portfolio', label: 'Portfolio' },
  { route: 'publications', href: '#/publications', label: 'Publications' },
  { route: 'experience', href: '#/experience', label: 'Experience' },
  { route: 'skills', href: '#/skills', label: 'Skills', matchRoutes: ['skills', 'education', 'achievements'] },
  { route: 'contact', href: '#/contact', label: 'Contact' },
]

export default function Navbar({ name, photoUrl, cvUrl, currentRoute, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(12)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const checkActive = (item) => {
    if (item.matchRoutes) return item.matchRoutes.includes(currentRoute)
    return currentRoute === item.route
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#/"
          className={`brand ${currentRoute === 'home' ? 'brand-active' : ''}`}
          aria-label={`${name} Home`}
          aria-current={currentRoute === 'home' ? 'page' : undefined}
          onClick={closeMenu}
        >
          {photoUrl && (
            <img
              src={resolveAssetUrl(photoUrl)}
              alt={name}
              className="brand-avatar"
            />
          )}
          <span className="brand-text">{name}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary Navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => {
              const isActive = checkActive(item)
              return (
                <li key={item.route}>
                  <a
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={17} strokeWidth={1.8} /> : <Sun size={17} strokeWidth={1.8} />}
          </button>

          <a
            href={resolveAssetUrl(cvUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm nav-cv-btn"
          >
            <Download size={15} strokeWidth={2} />
            Download CV
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={19} strokeWidth={1.9} /> : <Menu size={19} strokeWidth={1.9} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="nav-mobile" aria-label="Mobile Navigation">
          <div className="container nav-mobile-inner">
            <a
              href="#/"
              className={`nav-mobile-link ${currentRoute === 'home' ? 'active' : ''}`}
              onClick={closeMenu}
            >
              <span>Home</span>
              <ChevronRight size={16} />
            </a>
            {NAV_LINKS.map((item) => {
              const isActive = checkActive(item)
              return (
                <a
                  key={item.route}
                  href={item.href}
                  className={`nav-mobile-link ${isActive ? 'active' : ''}`}
                  onClick={closeMenu}
                >
                  <span>{item.label}</span>
                  <ChevronRight size={16} />
                </a>
              )
            })}
            <a
              href={resolveAssetUrl(cvUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              style={{ marginTop: '0.5rem' }}
              onClick={closeMenu}
            >
              <Download size={15} />
              Download Academic CV
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
