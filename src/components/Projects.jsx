import { personalInfo, projects } from '../data/portfolioData'
import { ArrowUpRightIcon, GitHubIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

function ProjectPreview({ project, index }) {
  return (
    <div className={`project-art project-art-${index + 1}`} aria-hidden="true">
      <div className="art-window">
        <div className="art-window-bar">
          <span className="art-window-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="art-window-title">
            {project.title.split('–')[0].trim().toLowerCase().replace(/\s+/g, '-')}.app
          </span>
        </div>

        {project.previewType === 'platform' && (
          <div className="art-body art-body-platform">
            <div className="art-mark">{project.mark}</div>
            <div className="art-metrics">
              <div className="art-pill">ATS Match &middot; Skill Gaps</div>
              <div className="art-lines">
                <i />
                <i />
              </div>
            </div>
            <div className="art-modules">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}

        {project.previewType === 'agritech' && (
          <div className="art-body art-body-platform">
            <div className="art-mark art-mark-agri">{project.mark}</div>
            <div className="art-metrics">
              <div className="art-pill">Multilingual &middot; AI Assistant</div>
              <div className="art-lines">
                <i />
                <i />
              </div>
            </div>
            <div className="art-modules">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}

        {project.previewType === 'broadcast' && (
          <div className="art-body art-body-broadcast">
            <div className="art-mark art-mark-round">{project.mark}</div>
            <div className="art-waveform">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        )}

        {project.previewType === 'cli' && (
          <div className="art-body art-body-cli">
            <div className="cli-line">
              <span className="cli-prompt">$</span> bank-cli --status
            </div>
            <div className="cli-line cli-muted">mysql: connected (3306)</div>
            <div className="cli-line cli-success">accounts.verified: OK</div>
          </div>
        )}

        {project.previewType === 'security' && (
          <div className="art-body art-body-cli">
            <div className="cli-line">
              <span className="cli-prompt">&gt;</span> AccessControl.verify(role)
            </div>
            <div className="cli-line cli-muted">policy: RBAC_ENABLED</div>
            <div className="cli-line cli-success">status: ACCESS_GRANTED</div>
          </div>
        )}
      </div>
      <span className="project-index">0{index + 1}</span>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section section-alt reveal">
      <div className="container">
        <SectionHeading
          index="05"
          title="Selected projects"
          description="Full-stack web platforms, database systems, and software applications I’ve engineered."
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card ${project.featured ? 'project-featured' : ''}`}
              key={project.title}
            >
              <ProjectPreview project={project} index={index} />

              <div className="project-content">
                <div className="project-header">
                  <p className="project-kind">{project.kind}</p>
                  {project.featured && <span className="featured-badge">Featured</span>}
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="skill-tags">
                  {project.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                {(project.github || project.liveUrl) && (
                  <div className="project-links">
                    {project.github && (
                      <a
                        className="project-link"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <GitHubIcon />
                        <span>GitHub Repository</span>
                        <ArrowUpRightIcon />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        className="project-link"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open live demo for ${project.title}`}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRightIcon />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <p className="section-reference">
            Explore more source code, practice repositories, and ongoing builds on{' '}
            <a
              className="inline-ref-link"
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ({personalInfo.github.replace('https://', '')}) <ArrowUpRightIcon />
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
