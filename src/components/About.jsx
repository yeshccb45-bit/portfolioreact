import { aboutFacts, personalInfo } from '../data/portfolioData'
import { ArrowUpRightIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="section section-alt reveal">
      <div className="container">
        <SectionHeading index="01" title="About me" />

        <div className="about-layout">
          <div className="about-sidebar">
            <p className="about-lead">
              Engineering practical software.
              <br />
              <span className="muted">Grounded in craft &amp; curiosity.</span>
            </p>
            <div className="about-facts">
              {aboutFacts.map((fact) => (
                <div className="fact-card" key={fact.label}>
                  <span className="fact-value">{fact.value}</span>
                  <span className="fact-label">{fact.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-copy">
            <p>
              I am <strong>Yeshwanth C</strong>, a Master of Computer Applications (
              <strong>MCA</strong>) student at{' '}
              <strong>East Point College of Higher Education</strong>, Bengaluru. In
              2026, I completed my Bachelor of Computer Applications specializing in{' '}
              <strong>Cloud Computing</strong> at CMR University with an{' '}
              <strong>8.48 CGPA</strong>.
            </p>
            <p>
              Through my Full Stack Developer internship at{' '}
              <strong>Eduphoenix Solutions Pvt Ltd</strong>, I gained hands-on
              experience engineering React.js interfaces, Node.js and RESTful backend
              APIs, and database-driven web applications within agile workflows.
            </p>
            <p>
              My core interests lie in software engineering, full-stack architecture,
              cloud computing, and applied AI—focused on building clean, reliable, and
              accessible digital solutions.
            </p>
            <p className="section-reference">
              For my latest career updates and background, connect on{' '}
              <a
                className="inline-ref-link"
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRightIcon />
              </a>{' '}
              or explore my repositories on{' '}
              <a
                className="inline-ref-link"
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRightIcon />
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
