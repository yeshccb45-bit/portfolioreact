import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { achievementsAndCerts, personalInfo } from '../data/portfolioData'
import { ArrowUpRightIcon, CloseIcon, TrophyIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null)

  useEffect(() => {
    if (!selectedCert) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCert(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedCert])

  return (
    <section id="certifications" className="section section-alt reveal">
      <div className="container">
        <SectionHeading
          index="07"
          title="Achievements & certifications"
          description="Recognitions, internships, and technical credentials."
        />

        <div className="cert-grid">
          {achievementsAndCerts.map((item) => (
            <article className="cert-card" key={item.title}>
              {item.image ? (
                <button
                  type="button"
                  className="cert-image-button"
                  onClick={() => setSelectedCert(item)}
                  aria-label={`Inspect ${item.title} certificate`}
                >
                  <img
                    src={item.image}
                    alt={`${item.title} certificate`}
                    className="cert-img"
                    loading="lazy"
                  />
                  <span className="cert-zoom-hint">View</span>
                </button>
              ) : (
                <div className="cert-award-banner" aria-hidden="true">
                  <span className="cert-award-icon">
                    <TrophyIcon />
                  </span>
                  <span className="cert-award-badge">{item.badge}</span>
                </div>
              )}

              <div className="cert-content">
                <span className="cert-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p className="cert-issuer">{item.issuer}</p>
                <p className="cert-description">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="section-reference section-footer-note">
          View additional certificates, workshop highlights, and achievements on my{' '}
          <a
            className="inline-ref-link"
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn profile <ArrowUpRightIcon />
          </a>
          .
        </p>
      </div>

      {selectedCert &&
        createPortal(
          <div
            className="cert-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCert.title}
            onClick={() => setSelectedCert(null)}
          >
            <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
              <div className="cert-modal-header">
                <div>
                  <span className="cert-year">{selectedCert.year}</span>
                  <h3>{selectedCert.title}</h3>
                </div>
                <button
                  type="button"
                  className="cert-modal-close"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                >
                  <CloseIcon />
                </button>
              </div>
              <img
                src={selectedCert.image}
                alt={`${selectedCert.title} certificate full view`}
                className="cert-modal-img"
              />
            </div>
          </div>,
          document.body,
        )}
    </section>
  )
}
