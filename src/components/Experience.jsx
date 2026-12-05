import { experiences } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section section-alt reveal">
      <div className="container">
        <SectionHeading
          index="03"
          title="Experience"
          description="Learning by building, collaborating, and shipping production-ready work."
        />

        <div className="experience-timeline">
          {experiences.map((exp) => (
            <article className="experience-card" key={`${exp.company}-${exp.period}`}>
              <div className="experience-meta">
                <span className="experience-period">{exp.period}</span>
                <span className="experience-badge">
                  <span className="status-dot" aria-hidden="true" />
                  {exp.status}
                </span>
              </div>

              <div className="experience-content">
                <div className="experience-header">
                  <h3>{exp.role}</h3>
                  <p className="experience-company">{exp.company}</p>
                </div>
                <p className="experience-description">{exp.description}</p>
                <ul className="experience-list">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="skill-tags">
                  {exp.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
