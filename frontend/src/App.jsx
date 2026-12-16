 
import { useEffect, useState } from 'react'
import './App.css'
import Experience from './Experience'
import Skills from './skills'
import Contact from './Contact'
import Education from './Education'
 
const API_BASE_URL = import.meta.env.VITE_API_URL || ''
 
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
 
const NAV_ITEMS = [
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'focus', label: 'Focus' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
 
function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}
 
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}
 
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8z" />
    </svg>
  )
}
 
function Navbar() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
 
  // apply + remember the theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])
 
  function toggleTheme() {
    const root = document.documentElement
    root.classList.add('theme-transition')
    window.setTimeout(() => root.classList.remove('theme-transition'), 450)
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }
 
  // highlight the link of the section currently on screen
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter(Boolean)
    if (sections.length === 0 || !('IntersectionObserver' in window)) return
 
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])
 
  // Esc closes the mobile menu
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])
 
  const isDark = theme === 'dark'
 
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          KJ<span>.</span>
        </a>
 
        <nav
          id="main-navigation"
          className={`topbar-links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeId === item.id ? 'is-active' : ''}
              aria-current={activeId === item.id ? 'true' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
 
        <div className="topbar-actions">
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Dark mode (click for light)' : 'Light mode (click for dark)'}
          >
            {isDark ? <MoonIcon /> : <SunIcon />}
          </button>
 
          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
 
function App() {
  return (
    <>
      <Navbar />
      <div className="portfolio">
 
      <main id="home">
        {/* HERO SECTION */}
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
 
          <aside className="portrait-card" aria-label="Portrait of Kavitha J">
            <img
              className="portrait-image"
              src="/portrait-ocean-card.jpg"
              alt="Kavitha J smiling in a black checked shirt"
            />
 
            <div className="portrait-card-overlay">
              <strong>Kavitha J</strong>
            </div>
          </aside>
        </section>
 
        {/* EDUCATION — directly after HERO and before PROJECTS */}
        <Education />
 
        {/* PROJECTS */}
        <Projects />
 
        {/* EXPERIENCE */}
        <Experience />
 
        {/* SKILLS */}
        <Skills />
 
        {/* RECOGNITION & CERTIFICATIONS */}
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
                Recognized for dedication, performance, and contribution to
                team objectives during training.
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
 
        {/* FOCUS */}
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
 
        {/* ABOUT */}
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
 
      <Contact />
    </div>
    </>
  )
}
 
export default App
 