import { communityInfo, educationList, personalInfo } from '../data/portfolioData'
import { ArrowUpRightIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="section section-alt reveal">
      <div className="container">
        <SectionHeading
          index="03"
          title="Education"
          description="Academic qualifications in computer applications and cloud computing."
        />

        <div className="education-layout">
          <div className="education-list">
            {educationList.map((item) => (
              <article
                className={`education-item ${item.isCurrent ? 'education-current' : ''}`}
                key={item.title}
              >
                <span className="timeline-marker" aria-hidden="true" />
                <div className="education-period">
                  <span>{item.period}</span>
                  {item.status && (
                    <span
                      className={`education-status-pill ${
                        item.isCurrent ? 'status-active' : 'status-completed'
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </div>
                <div className="education-description">
                  <h3>{item.title}</h3>
                  <p className="education-institution">{item.institution}</p>
                  {item.result && <span className="education-result">{item.result}</span>}
                </div>
              </article>
            ))}
          </div>

          <aside className="beyond-card">
            <span className="beyond-eyebrow">{communityInfo.eyebrow}</span>
            <h3>{communityInfo.heading}</h3>
            <p>{communityInfo.description}</p>

            <div className="community-hours">
              <strong>{communityInfo.hours}</strong>
              <span>{communityInfo.hoursDetail}</span>
            </div>

            <div className="language-block">
              <span className="language-label">LANGUAGES</span>
              <div className="language-chips">
                {communityInfo.languages.map((lang) => (
                  <span className="language-chip" key={lang}>
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <p className="section-reference card-reference">
              Academic milestones and updates are also shared on{' '}
              <a
                className="inline-ref-link"
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRightIcon />
              </a>
              .
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
