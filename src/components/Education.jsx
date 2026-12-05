import { communityInfo, educationList } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section id="education" className="section section-alt reveal">
      <div className="container">
        <SectionHeading
          index="05"
          title="Education & beyond"
          description="The academic foundations behind my work and the community experiences that shape it."
        />

        <div className="education-layout">
          <div className="education-list">
            {educationList.map((item) => (
              <article className="education-item" key={item.title}>
                <span className="timeline-marker" aria-hidden="true" />
                <div className="education-period">{item.period}</div>
                <div className="education-description">
                  <h3>{item.title}</h3>
                  {item.detail && <p className="education-detail">{item.detail}</p>}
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
          </aside>
        </div>
      </div>
    </section>
  )
}
