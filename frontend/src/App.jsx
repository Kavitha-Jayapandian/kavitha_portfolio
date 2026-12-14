import { useEffect, useState } from 'react'
import './App.css'
import Experience from './Experience'
import Skills from './skills'

const API_BASE_URL = import.meta.env.VITE_API_URL || '';


function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTrack, setActiveTrack] = useState('all')

  useEffect(() => {
    async function loadProjects() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/projects/`)
        if (!response.ok) {
          throw new Error('The projects request failed.')
        }

        const data = await response.json()
        setProjects(Array.isArray(data) ? data : data.results ?? [])
      } catch {
        setError('Could not load projects. Check that Django is running.')
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  const visibleProjects = projects.filter((project) => {
    if (activeTrack === 'all') return true

    if (activeTrack === 'software') {
      return project.category === 'software' || project.category === 'hybrid'
    }

    return project.category === 'embedded' || project.category === 'hybrid'
  })

  const categoryLabels = {
    software: 'SOFTWARE',
    embedded: 'EMBEDDED & CORE',
    hybrid: 'SOFTWARE + EMBEDDED',
  }

  return (
    <section className="work-section" id="projects">
      <div className="work-heading">
        <p className="eyebrow">Selected work</p>
        <h2>Different tools. One engineer’s curiosity.</h2>
        <p>Projects across software, electronics, and connected systems.</p>
      </div>

      {loading && <p>Loading projects...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && projects.length === 0 && (
        <p>No projects have been added yet.</p>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="project-filters" role="group" aria-label="Filter projects">
          <button
            type="button"
            className={`filter-button ${activeTrack === 'all' ? 'is-active' : ''}`}
            aria-pressed={activeTrack === 'all'}
            onClick={() => setActiveTrack('all')}
          >
            All projects
          </button>

          <button
            type="button"
            className={`filter-button ${activeTrack === 'software' ? 'is-active' : ''}`}
            aria-pressed={activeTrack === 'software'}
            onClick={() => setActiveTrack('software')}
          >
            Software
          </button>

          <button
            type="button"
            className={`filter-button ${activeTrack === 'embedded' ? 'is-active' : ''}`}
            aria-pressed={activeTrack === 'embedded'}
            onClick={() => setActiveTrack('embedded')}
          >
            Embedded &amp; Core
          </button>
        </div>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article
              className={`project-card ${
                project.category === 'hybrid' ? 'project-card-dark' : ''
              }`}
              key={project.id}
            >
              <p className="project-number">
                {String(index + 1).padStart(2, '0')} /{' '}
                {categoryLabels[project.category] ?? project.category.toUpperCase()}
              </p>

              <h3>{project.title}</h3>
              <p>{project.summary}</p>

              <div className="project-tags">
                {project.tech_stack.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function App() {
  return (
    <div className="portfolio">
      <header className="topbar">
        <a className="brand" href="#home">
          KJ<span>.</span>
        </a>

        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#focus">Focus</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Electrical engineering × software</p>
            <p className="availability-badge">
              <span aria-hidden="true"></span>
              Open to software &amp; embedded opportunities
              </p>
            <h1>Turning real-world signals into useful software.</h1>

            <p className="hero-text">
              I’m Kavitha J, an Electrical and Electronics Engineering graduate
              with hands-on experience building web applications, Django REST
              APIs, and sensor-based projects.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my projects
              </a>
              <a className="button button-secondary" href="#contact">
                Get in touch
              </a>
              <a className="button button-secondary" href="/resume.pdf" download>
                Download my resume
              </a>
            </div>

            <p className="skill-line">
              Python · Django REST · React · ESP32 · IoT
            </p>
          </div>

          <aside className="signal-card" aria-label="My engineering approach">
            <p className="card-label">ENGINEERING LOG / 01</p>

            <div className="signal-visual" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p className="card-caption">
              From physical signals to digital solutions
            </p>

            <div className="signal-details">
              <p><span>01</span> Observe the system</p>
              <p><span>02</span> Build the connection</p>
              <p><span>03</span> Make it useful</p>
            </div>
          </aside>
        </section>

        <Projects />
        <Experience />
        <Skills/>

        <section className="education-section" id="education">
  <p className="eyebrow">Education</p>

  <div className="education-card">
    <div>
      <p className="education-label">2022–2026</p>
      <h2>B.E. Electrical and Electronics Engineering</h2>
      <p>Anna University Regional Campus, Coimbatore</p>
    </div>
    <span className="education-mark" aria-hidden="true">EEE</span>
  </div>
</section>

        <section className="recognition-section" id="recognition">
  <div className="recognition-heading">
    <p className="eyebrow">Recognition &amp; certifications</p>
    <h2>Proof of effort, learning, and contribution.</h2>
  </div>

  <div className="recognition-grid">
    <article className="recognition-card recognition-card-featured">
      <p className="recognition-label">RECOGNITION / APR 2026</p>
      <h3>Best Employee of the Month</h3>
      <p className="recognition-organization">Motherson</p>
      <p>
        Recognized for dedication, performance, and contribution to team
        objectives during training.
      </p>
    </article>

    <article className="recognition-card">
      <p className="recognition-label">CERTIFICATIONS</p>
      <ul className="certification-list">
        <li>Oracle Cloud Infrastructure (OCI)</li>
        <li>Introduction to Internet of Things — NPTEL</li>
        <li>Employment Soft Skills — RUSA</li>
      </ul>
    </article>
  </div>
</section>

        <section className="focus-section" id="focus">
          <p className="eyebrow">Where I can contribute</p>
          <h2>Two directions, connected by one engineering mindset.</h2>

          <div className="focus-grid">
            <article className="focus-card">
              <p className="focus-label">01 / SOFTWARE</p>
              <h3>Software development</h3>
              <p>
                I build web applications and backend APIs, using my
                problem-solving foundation to make useful tools.
              </p>
              <p className="focus-skills">
                Python · Django REST · APIs · React
              </p>
              <p className="focus-note">
                Currently building this portfolio with React, Django REST, and
                PostgreSQL.
              </p>
            </article>

            <article className="focus-card focus-card-dark">
              <p className="focus-label">02 / EMBEDDED &amp; CORE</p>
              <h3>Embedded systems</h3>
              <p>
                I connect my EEE background with sensor data, microcontrollers,
                and practical monitoring projects.
              </p>
              <p className="focus-skills">
                EEE · ESP32 · Arduino IDE · Sensors · IoT
              </p>
              <p className="focus-note">
                My solar monitoring project brings these skills together.
              </p>
            </article>
          </div>
        </section>

        <section className="about-section" id="about">
          <p className="eyebrow">The engineer behind the projects</p>

          <div className="about-grid">
            <div>
              <h2>
                From circuits to code, I like understanding how the whole
                system works.
              </h2>
              <p className="about-copy">
                My Electrical and Electronics Engineering background
                introduced me to physical systems and signals. I now bring that
                curiosity to software development, backend APIs, and connected
                projects.
              </p>
            </div>

            <div className="about-note">
              <p className="about-note-label">WHAT I’M LOOKING FOR</p>
              <p>
                Opportunities in software development and embedded or core
                engineering, where I can keep learning and contribute to useful
                projects.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <p>Let’s connect about software or embedded opportunities.</p>
        <a href="mailto:kavijayam12@gmail.com">kavijayam12@gmail.com</a>
        <a href="https://www.linkedin.com/in/kavitha-j-36073b355">LinkedIn</a>
      </footer>
    </div>
  )
}

export default App