import { useRef } from 'react'
import { heroSpecialties, personalInfo } from '../data/portfolioData'
import {
  ArrowRightIcon,
  DownloadIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from './Icons'

export function Hero() {
  const heroRef = useRef(null)

  const handlePointerMove = (event) => {
    const node = heroRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    node.style.setProperty('--mx', `${x.toFixed(1)}%`)
    node.style.setProperty('--my', `${y.toFixed(1)}%`)
  }

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero"
      aria-label="Introduction"
      onPointerMove={handlePointerMove}
    >
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-copy hero-enter">
          <div className="eyebrow-pill">
            <span className="status-dot status-dot-pulse" aria-hidden="true" />
            <span>{personalInfo.status}</span>
          </div>

          <h1 className="hero-name">
            <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <p className="hero-subtitle">{personalInfo.role}</p>

          <p className="hero-description">{personalInfo.intro}</p>

          <div className="hero-specialties" aria-label="Technical specializations">
            {heroSpecialties.map((item) => (
              <span key={item} className="specialty-chip">
                {item}
              </span>
            ))}
          </div>

          <div className="hero-actions">
            <a className="button button-primary button-sheen" href="#projects">
              <span>View My Work</span>
              <ArrowRightIcon />
            </a>
            <a
              className="button button-secondary"
              href={personalInfo.resumeHref}
              download={personalInfo.resumeDownloadName}
            >
              <DownloadIcon />
              <span>Download Resume</span>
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
            <a
              href={personalInfo.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Portfolio website"
            >
              <GlobeIcon />
              <span>Portfolio</span>
            </a>
          </div>
        </div>

        <div className="hero-visual hero-enter hero-enter-delay">
          <div className="dev-card" aria-label="Developer profile summary">
            <div className="dev-scan-beam" aria-hidden="true" />
            <div className="dev-card-bar">
              <div className="dev-card-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="dev-card-filename">developer.config.ts</span>
              <span className="dev-card-live">
                <i aria-hidden="true" /> ACTIVE
              </span>
            </div>

            <div className="dev-card-body">
              <div className="dev-code-line">
                <span className="code-key">const</span>{' '}
                <span className="code-var">developer</span> = {'{'}
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">name:</span>{' '}
                <span className="code-str">&apos;{personalInfo.displayName}&apos;</span>,
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">current:</span>{' '}
                <span className="code-str">&apos;MCA (2026–Present)&apos;</span>,
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">completed:</span>{' '}
                <span className="code-str">&apos;BCA Cloud · 8.48 CGPA&apos;</span>,
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">stack:</span> [
                <span className="code-str">&apos;MERN&apos;</span>,{' '}
                <span className="code-str">&apos;Java&apos;</span>,{' '}
                <span className="code-str">&apos;Cloud&apos;</span>],
              </div>
              <div className="dev-code-line dev-indent">
                <span className="code-prop">openToWork:</span>{' '}
                <span className="code-bool">true</span>,
              </div>
              <div className="dev-code-line">
                {'}'}
                <span className="dev-cursor" aria-hidden="true" />
              </div>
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
