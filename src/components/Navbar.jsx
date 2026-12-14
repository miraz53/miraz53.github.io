import { useState } from 'react'
import { resolveAssetUrl } from '../utils/assetUrl'

export const NAV_LINKS = [
  { route: 'about', href: '#/about', label: 'About' },
  { route: 'projects', href: '#/projects', label: 'Research & Projects' },
  { route: 'publications', href: '#/publications', label: 'Publications' },
  { route: 'experience', href: '#/experience', label: 'Experience' },
  { route: 'skills', href: '#/skills', label: 'Skills' },
  { route: 'contact', href: '#/contact', label: 'Contact' },
]

export default function Navbar({ name, photoUrl, cvUrl, currentRoute, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#/"
          className={`brand ${currentRoute === 'home' ? 'brand-active' : ''}`}
          aria-label={`${name} Home`}
          aria-current={currentRoute === 'home' ? 'page' : undefined}
          onClick={handleNavClick}
        >
          {photoUrl ? (
            <img
              src={resolveAssetUrl(photoUrl)}
              alt={name}
              className="brand-avatar"
            />
          ) : (
            <span className="brand-dot" aria-hidden="true" />
          )}
          <span className="brand-text">{name}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary Navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.route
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
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          <a
            href={resolveAssetUrl(cvUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm nav-cv-btn"
          >
            Download CV
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="nav-mobile" aria-label="Mobile Navigation">
          <div className="container nav-mobile-inner">
            <a
              href="#/"
              className={`nav-mobile-link ${currentRoute === 'home' ? 'active' : ''}`}
              onClick={handleNavClick}
            >
              Home
            </a>
            {NAV_LINKS.map((item) => (
              <a
                key={item.route}
                href={item.href}
                className={`nav-mobile-link ${currentRoute === item.route ? 'active' : ''}`}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <a
              href={resolveAssetUrl(cvUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              onClick={handleNavClick}
            >
              Download Academic CV
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
