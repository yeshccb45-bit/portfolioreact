import { heroSpecialties, personalInfo } from '../data/portfolioData'
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from './Icons'

export function Hero() {
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="eyebrow-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{personalInfo.status}</span>
          </div>

          <h1>
            Building thoughtful digital{' '}
            <span className="gradient-text">experiences.</span>
          </h1>

          <p className="hero-subtitle">
            Hi, I&rsquo;m <strong>{personalInfo.name}</strong> &mdash;{' '}
            {personalInfo.role}.
          </p>

          <p className="hero-description">
            I engineer user-focused web applications and explore the intersection of
            full-stack development, cloud computing, and emerging AI technologies.
          </p>

          <div className="hero-specialties" aria-label="Technical specializations">
            {heroSpecialties.map((item) => (
              <span key={item} className="specialty-chip">
                {item}
              </span>
            ))}
          </div>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              <span>View Projects</span>
              <ArrowRightIcon />
            </a>
            <a className="button button-secondary" href={personalInfo.resumeHref}>
              <DownloadIcon />
              <span>Request Resume</span>
            </a>
          </div>

          <div className="hero-socials" aria-label="Social and contact links">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Send email">
              <MailIcon />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="dev-card" aria-label="Developer profile summary">
            <div className="dev-card-bar">
              <div className="dev-card-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="dev-card-filename">developer.config.ts</span>
            </div>

            <div className="dev-card-body">
              <div className="dev-code-line">
                <span className="code-key">const</span>{' '}
                <span className="code-var">engineer</span> = {'{'}
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">name:</span>{' '}
                <span className="code-str">&apos;{personalInfo.name}&apos;</span>,
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">location:</span>{' '}
                <span className="code-str">&apos;{personalInfo.location}&apos;</span>,
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">education:</span>{' '}
                <span className="code-str">&apos;Master&rsquo;s · BCA (8.48 CGPA)&apos;</span>,
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">stack:</span> [
                <span className="code-str">&apos;React&apos;</span>,{' '}
                <span className="code-str">&apos;Node.js&apos;</span>,{' '}
                <span className="code-str">&apos;Cloud&apos;</span>],
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">available:</span>{' '}
                <span className="code-bool">true</span>,
              </div>
              <div className="dev-code-line">{'}'}</div>
            </div>

            <div className="dev-card-footer">
              <span className="dev-footer-item">
                <MapPinIcon />
                <span>{personalInfo.location}</span>
              </span>
              <span className="dev-footer-coords">{personalInfo.coordinates}</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-cue-line" aria-hidden="true" />
        <span>SCROLL TO EXPLORE</span>
      </a>
    </section>
  )
}
