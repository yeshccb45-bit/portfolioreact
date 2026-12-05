import { useEffect, useState } from 'react'
import { certifications } from '../data/portfolioData'
import { CloseIcon } from './Icons'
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
    <section id="certifications" className="section reveal">
      <div className="container">
        <SectionHeading
          index="06"
          title="Certifications & workshops"
          description="Verified credentials and hands-on workshops complementing my academic journey."
        />

        <div className="cert-grid">
          {certifications.map((cert) => (
            <article className="cert-card" key={cert.title}>
              <button
                type="button"
                className="cert-image-button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Inspect ${cert.title} certificate`}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="cert-img"
                  loading="lazy"
                />
                <span className="cert-zoom-hint">View</span>
              </button>

              <div className="cert-content">
                <span className="cert-year">{cert.year}</span>
                <h3>{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-description">{cert.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCert && (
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
        </div>
      )}
    </section>
  )
}
