import { useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  GlobeIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from './Icons'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  return (
    <section id="contact" className="section contact-section reveal">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-copy">
            <div className="eyebrow-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>GET IN TOUCH</span>
            </div>

            <h2>
              Have an idea or opportunity?{' '}
              <span className="gradient-text">Let&rsquo;s build something meaningful.</span>
            </h2>

            <p>
              I&rsquo;m open to software developer roles, full-stack engineering
              internships, and collaborative technology projects.
            </p>

            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${personalInfo.email}`}>
                <MailIcon />
                <span>Send an Email</span>
                <ArrowUpRightIcon />
              </a>

              <button
                type="button"
                className="button button-secondary"
                onClick={handleCopyEmail}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          <div className="contact-details">
            <ContactItem
              icon={<MailIcon />}
              label="EMAIL"
              value={personalInfo.email}
              href={`mailto:${personalInfo.email}`}
            />
            <ContactItem
              icon={<PhoneIcon />}
              label="PHONE"
              value={personalInfo.phone}
              href={personalInfo.phoneHref}
            />
            <ContactItem
              icon={<GitHubIcon />}
              label="GITHUB"
              value="github.com/yeshccb45-bit"
              href={personalInfo.github}
              external
            />
            <ContactItem
              icon={<LinkedInIcon />}
              label="LINKEDIN"
              value="linkedin.com/in/yeshwanth-c1270"
              href={personalInfo.linkedin}
              external
            />
            <ContactItem
              icon={<GlobeIcon />}
              label="PORTFOLIO"
              value="myportfolio-yesh1270.vercel.app"
              href={personalInfo.portfolioUrl}
              external
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactItem({ icon, label, value, href, external }) {
  return (
    <a
      className="contact-item"
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <div className="contact-item-left">
        <span className="contact-icon-box" aria-hidden="true">
          {icon}
        </span>
        <div>
          <span className="contact-label">{label}</span>
          <span className="contact-value">{value}</span>
        </div>
      </div>
      <ArrowUpRightIcon className="contact-arrow" />
    </a>
  )
}
