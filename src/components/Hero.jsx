import profilePic from '../assets/profilepic.jpg'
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
          <div className="portrait-card">
            <div className="portrait-frame">
              <img
                src={profilePic}
                alt={`Portrait of ${personalInfo.name}`}
                className="profile-img"
                width="390"
                height="440"
                fetchPriority="high"
              />
              <div className="portrait-overlay" aria-hidden="true" />
              <div className="portrait-caption">
                <div className="caption-location">
                  <MapPinIcon />
                  <div>
                    <strong>{personalInfo.location}</strong>
                    <small>Developer &middot; Lifelong Learner</small>
                  </div>
                </div>
                <span className="caption-coords">{personalInfo.coordinates}</span>
              </div>
            </div>

            <div className="floating-badge" aria-hidden="true">
              <span className="floating-badge-dot" />
              <span>React &middot; Node.js &middot; Cloud</span>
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
