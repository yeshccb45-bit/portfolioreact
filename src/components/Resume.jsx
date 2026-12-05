import { personalInfo } from '../data/portfolioData'
import { ArrowUpRightIcon, DownloadIcon, FileTextIcon } from './Icons'
import { SectionHeading } from './SectionHeading'

export function Resume() {
  return (
    <section id="resume" className="section reveal">
      <div className="container">
        <SectionHeading
          index="02"
          title="Resume"
          description="View my actual resume PDF directly in the browser or download a copy."
        />

        <div className="resume-showcase">
          <div className="resume-toolbar">
            <div className="resume-file-info">
              <span className="resume-icon-box" aria-hidden="true">
                <FileTextIcon />
              </span>
              <div>
                <h3 className="resume-file-title">{personalInfo.resumeDownloadName}</h3>
                <p className="resume-file-meta">
                  Software Developer &middot; Full Stack &amp; Cloud Computing &middot; PDF
                </p>
              </div>
            </div>

            <div className="resume-actions">
              <a
                className="button button-secondary"
                href={personalInfo.resumeHref}
                target="_blank"
                rel="noreferrer"
              >
                <span>View Full Resume</span>
                <ArrowUpRightIcon />
              </a>
              <a
                className="button button-primary"
                href={personalInfo.resumeHref}
                download={personalInfo.resumeDownloadName}
              >
                <DownloadIcon />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="resume-viewer-frame">
            <object
              data={`${personalInfo.resumeHref}#view=FitH&navpanes=0`}
              type="application/pdf"
              className="resume-pdf-object"
              aria-label="Yeshwanth C Resume PDF"
            >
              <div className="resume-fallback">
                <p>
                  Your browser does not support inline PDF embedding. Use the options
                  below to open or download the resume PDF.
                </p>
                <div className="resume-actions">
                  <a
                    className="button button-secondary"
                    href={personalInfo.resumeHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>View Full Resume</span>
                    <ArrowUpRightIcon />
                  </a>
                  <a
                    className="button button-primary"
                    href={personalInfo.resumeHref}
                    download={personalInfo.resumeDownloadName}
                  >
                    <DownloadIcon />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>
            </object>
          </div>
        </div>

        <p className="section-reference section-footer-note">
          You can also review my full profile and recent updates on{' '}
          <a
            className="inline-ref-link"
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRightIcon />
          </a>{' '}
          and{' '}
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
    </section>
  )
}
