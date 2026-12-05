import { useEffect } from 'react'
import { navigation, personalInfo } from '../data/portfolioData'
import { DownloadIcon, MoonIcon, SunIcon } from './Icons'

export function Navbar({ activeSection, theme, toggleTheme, isMenuOpen, setIsMenuOpen }) {
  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setIsMenuOpen])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Main navigation">
        <div className="container nav-container">
          <a
            className="logo"
            href="#home"
            onClick={closeMenu}
            aria-label={`${personalInfo.name} home`}
          >
            <span className="logo-mark" aria-hidden="true">
              Y
            </span>
            <span className="logo-text">
              {personalInfo.shortName}
              <span className="logo-dot">.</span>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <div
            className={`nav-panel ${isMenuOpen ? 'mobile-open' : ''}`}
            id="primary-navigation"
          >
            <ul className="nav-links">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <a
                    className={activeSection === id ? 'active' : ''}
                    href={`#${id}`}
                    aria-current={activeSection === id ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-actions">
              <button
                className="theme-toggle"
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                aria-pressed={theme === 'light'}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
              </button>
              <a
                className="nav-resume"
                href={personalInfo.resumeHref}
                download={personalInfo.resumeDownloadName}
                onClick={closeMenu}
              >
                <DownloadIcon />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      {isMenuOpen && (
        <div
          className="nav-backdrop"
          aria-hidden="true"
          onClick={closeMenu}
        />
      )}
    </header>
  )
}
