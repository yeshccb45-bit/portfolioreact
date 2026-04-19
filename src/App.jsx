import { useState, useEffect, useRef } from 'react'
import './App.css'

// Image imports
import profilePic from './assets/profilepic.jpg'
import aiCert from './assets/Ai workshop.jpg'
import internshipCert from './assets/internship.jpg'
import iotCert from './assets/Npteliot.jpg'

function App() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  
  const sectionRefs = {
    home: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    experience: useRef(null),
    projects: useRef(null),
    education: useRef(null),
    certifications: useRef(null),
    contact: useRef(null),
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Update active section
      const scrollPos = window.scrollY + 100
      for (const [section, ref] of Object.entries(sectionRefs)) {
        if (ref.current && 
            scrollPos >= ref.current.offsetTop && 
            scrollPos < ref.current.offsetTop + ref.current.offsetHeight) {
          setActiveSection(section)
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    document.querySelectorAll('.section').forEach(section => {
      observer.observe(section)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const scrollTo = (section) => {
    sectionRefs[section].current.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="portfolio-root">
      {/* Navbar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="logo">Yeshwanth.C</div>
          <ul className="nav-links">
            <li><a className={activeSection === 'home' ? 'active' : ''} onClick={() => scrollTo('home')}>Home</a></li>
            <li><a className={activeSection === 'about' ? 'active' : ''} onClick={() => scrollTo('about')}>About</a></li>
            <li><a className={activeSection === 'skills' ? 'active' : ''} onClick={() => scrollTo('skills')}>Skills</a></li>
            <li><a className={activeSection === 'experience' ? 'active' : ''} onClick={() => scrollTo('experience')}>Experience</a></li>
            <li><a className={activeSection === 'projects' ? 'active' : ''} onClick={() => scrollTo('projects')}>Projects</a></li>
            <li><a className={activeSection === 'contact' ? 'active' : ''} onClick={() => scrollTo('contact')}>Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" ref={sectionRefs.home} className="hero">
        <div className="container hero-content">
          <div className="profile-img-container">
            <img src={profilePic} alt="Yeshwanth C" className="profile-img" />
          </div>
          <h1>Hi, I'm <span className="gradient-text">Yeshwanth C</span></h1>
          <p className="hero-title">Full Stack Web Developer & Cloud Enthusiast</p>
          <div className="hero-btns">
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>View My Work</button>
            <a href="mailto:yeshsutherock@gmail.com" className="btn btn-outline" style={{marginLeft: '16px'}}>Contact Me</a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" ref={sectionRefs.about} className="section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="glass summary-card">
            <p>
              I’m Yeshwanth C, a BCA student specializing in **Cloud Computing** at CMR University. 
              I have a strong passion for Full Stack Development and Artificial Intelligence. 
              I'm currently enhancing my skills in web technologies like React.js, Node.js, MongoDB, 
              and exploring AI tools and frameworks. Eager to work on real-world projects and grow as a versatile developer.
            </p>
          </div>
          
          <h3 style={{marginTop: '48px', marginBottom: '24px', textAlign: 'center'}}>Professional Summary</h3>
          <div className="glass summary-card" style={{borderColor: 'var(--primary-light)'}}>
            <p>
              Motivated BCA student specializing in Cloud Computing with hands-on experience in full-stack development and cloud fundamentals. 
              Passionate about building scalable web applications and AI-driven solutions. Strong problem-solving abilities with proven teamwork and communication skills.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" ref={sectionRefs.skills} className="section">
        <div className="container">
          <h2 className="section-title">Technical Expertise</h2>
          <div className="skills-grid">
            <SkillCategory title="Programming" skills={['C', 'C++', 'Java']} />
            <SkillCategory title="Web Technologies" skills={['HTML', 'CSS', 'JavaScript', 'PHP']} />
            <SkillCategory title="Frameworks" skills={['React.js', 'Node.js', 'Express.js', 'Next.js']} />
            <SkillCategory title="Database" skills={['SQL', 'PostgreSQL', 'MongoDB', 'DBMS']} />
            <SkillCategory title="Cloud & IoT" skills={['AWS (Basic)', 'IoT Architecture', 'Sensors']} />
            <SkillCategory title="Professional Skills" skills={['Time Management', 'Communication', 'Team Collaboration', 'Problem Solving', 'Adaptability']} />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" ref={sectionRefs.experience} className="section">
        <div className="container">
          <h2 className="section-title">Professional Experience</h2>
          <div className="timeline-card glass">
            <div className="featured-badge">Active Internship</div>
            <h3>Full Stack Developer Intern</h3>
            <div className="company">Eduphoenix Solutions Pvt Ltd</div>
            <div className="date">June 2025 – August 2025</div>
            <ul>
              <li>Developed web applications using React.js and Node.js</li>
              <li>Collaborated in agile team environment with code reviews</li>
              <li>Built a hotel booking system with frontend-backend integration</li>
              <li>Worked with APIs, databases, and deployment basics</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={sectionRefs.projects} className="section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="card-grid">
            <ProjectCard 
              title="SkillMorph" 
              featured={true}
              description="A professional platform designed to empower users with skill-building pathways. Features a modern UI, roadmap tracking, and production-ready architecture."
              tags={['React', 'Node.js', 'MongoDB', 'Vite']}
            />
            <ProjectCard 
              title="CMR VibeWaves" 
              description="A dynamic web-based live broadcasting portal designed for real-time streaming and interaction. Features user registration and content management."
              tags={['HTML', 'CSS', 'JS', 'PHP', 'MySQL']}
            />
            <ProjectCard 
              title="Bank Management System" 
              description="Command-line based application for managing core banking operations. Implements account creation, transactions, and record management with MySQL."
              tags={['JS', 'PHP', 'MySQL CLI', 'CLI']}
            />
          </div>
        </div>
      </section>

      {/* Education & Certs */}
      <section id="education" ref={sectionRefs.education} className="section">
        <div className="container">
          <div className="card-grid">
            <div>
              <h2 className="section-title" style={{left: '0', transform: 'none'}}>Education</h2>
              <div className="timeline-card glass">
                <h3>BCA (Cloud Computing)</h3>
                <div className="company">CMR University</div>
                <div className="date">2023 - 2026</div>
                <p>CGPA: 8.2 / 10</p>
              </div>
              <div className="timeline-card glass" style={{marginTop: '20px'}}>
                <h3>Higher Education (PUC)</h3>
                <div className="company">Indranagar Composite PU College</div>
                <div className="date">2021 - 2023</div>
                <p>87% - Graduated with 100/100 in Computer Science</p>
              </div>
            </div>
            
            <div ref={sectionRefs.certifications}>
              <h2 className="section-title" style={{left: '0', transform: 'none'}}>Certifications</h2>
              <div className="card-grid" style={{gridTemplateColumns: '1fr'}}>
                <CertItem image={aiCert} title="AI Workshop Participation" issuer="Be10x" year="2025" />
                <CertItem image={internshipCert} title="Full Stack Developer" issuer="Eduphoenix Solutions" year="2025" />
                <CertItem image={iotCert} title="NPTEL IoT Certification" issuer="IIT" year="2024" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Extra-Curricular & Languages */}
      <section className="section">
        <div className="container">
          <div className="card-grid">
            <div className="glass timeline-card">
              <h3 className="gradient-text">Extra-Curricular Activities</h3>
              <ul>
                <li>Participated in community service programs (90 hours)</li>
                <li>Completed community internship program (30 hours)</li>
              </ul>
            </div>
            <div className="glass timeline-card">
              <h3 className="gradient-text">Languages</h3>
              <p style={{fontSize: '1.2rem', fontWeight: '600'}}>English • Hindi • Telugu • Tamil • Kannada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={sectionRefs.contact} className="section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-grid">
            <ContactItem icon="📧" title="Email" value="yeshsutherock@gmail.com" link="mailto:yeshsutherock@gmail.com" />
            <ContactItem icon="📱" title="Phone" value="+91 6366704266" link="tel:+916366704266" />
            <ContactItem icon="💼" title="LinkedIn" value="Connect" link="https://linkedin.com/in/yeshwanth-c1270" />
            <ContactItem icon="🐙" title="GitHub" value="Follow" link="https://github.com/yeshwanthc-1270" />
          </div>
        </div>
      </section>

      <footer style={{textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)'}}>
        <p>&copy; {new Date().getFullYear()} Yeshwanth C. All rights reserved.</p>
      </footer>
    </div>
  )
}

function SkillCategory({ title, skills }) {
  return (
    <div className="skill-card glass">
      <h3>{title}</h3>
      <div className="skill-tags">
        {skills.map(skill => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ title, description, tags, featured }) {
  return (
    <div className={`project-card glass ${featured ? 'featured' : ''}`}>
      <div className="project-info">
        {featured && <span className="featured-badge">Featured Project</span>}
        <h3>{title}</h3>
        <p style={{margin: '16px 0', fontSize: '0.95rem'}}>{description}</p>
        <div className="skill-tags">
          {tags.map(tag => (
            <span key={tag} className="skill-tag" style={{fontSize: '0.75rem', padding: '4px 10px'}}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

function CertItem({ image, title, issuer, year }) {
  return (
    <div className="glass" style={{display: 'flex', gap: '16px', padding: '16px', borderRadius: '12px', alignItems: 'center'}}>
      <img src={image} alt={title} style={{width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover'}} />
      <div>
        <h4 style={{fontSize: '0.95rem'}}>{title}</h4>
        <p style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{issuer} • {year}</p>
      </div>
    </div>
  )
}

function ContactItem({ icon, title, value, link }) {
  return (
    <div className="contact-item glass">
      <div style={{fontSize: '2rem', marginBottom: '12px'}}>{icon}</div>
      <h3>{title}</h3>
      <a href={link} target="_blank" rel="noreferrer">{value}</a>
    </div>
  )
}

export default App
