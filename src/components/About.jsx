import { aboutFacts } from '../data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" className="section section-alt reveal">
      <div className="container">
        <SectionHeading index="01" title="About me" />

        <div className="about-layout">
          <div className="about-sidebar">
            <p className="about-lead">
              Curious by nature.
              <br />
              <span className="muted">Developer by choice.</span>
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
              I am <strong>Yeshwanth C</strong>, currently pursuing my Master&rsquo;s
              degree at <strong>East Point College of Higher Education</strong>,
              Bengaluru. I completed my Bachelor of Computer Applications specializing
              in <strong>Cloud Computing</strong> from CMR University with an{' '}
              <strong>8.48 CGPA</strong>. Driven by a deep interest in full-stack
              engineering and artificial intelligence, I focus on building scalable,
              user-centric web applications using modern technologies such as React.js,
              Node.js, and MongoDB.
            </p>
            <p>
              My technical foundation is complemented by hands-on experience in cloud
              fundamentals, RESTful APIs, and a growing expertise in AI-driven
              solutions. I enjoy turning complex problems into clean, maintainable
              interfaces and reliable backend services.
            </p>
            <p>
              As a proactive problem-solver committed to continuous learning and
              engineering craft, I am eager to contribute to impactful software
              products in collaborative, fast-paced engineering teams.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
