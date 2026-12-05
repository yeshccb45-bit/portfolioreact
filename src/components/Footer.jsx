import { personalInfo } from '../data/portfolioData'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="logo" href="#home" aria-label={`${personalInfo.name} back to top`}>
          <span className="logo-mark" aria-hidden="true">
            Y
          </span>
          <span className="logo-text">
            {personalInfo.shortName}
            <span className="logo-dot">.</span>
          </span>
        </a>

        <p className="footer-copy">
          Designed &amp; built by {personalInfo.name} &copy; {new Date().getFullYear()}
        </p>

        <a className="back-to-top" href="#home">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  )
}
