import './App.css'

function App() {
  return (
    <div className="portfolio">
      <header className="topbar">
        <a className="brand" href="#home">KJ<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#focus">Focus</a>

        </nav>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Electrical engineering × software</p>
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
            </div>
            <p className="skill-line">
              Python · Django REST · React · ESP32 · IoT
            </p>
          </div>

          <aside className="signal-card">
            <p className="card-label">ENGINEERING LOG / 01</p>
            <div className="signal-visual" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
            <p className="card-caption">From physical signals to digital solutions</p>
            <div className="signal-details">
              <p><span>01</span> Observe the system</p>
              <p><span>02</span> Build the connection</p>
              <p><span>03</span> Make it useful</p>
            </div>
          </aside>
        </section>

        <section className="work-section" id="projects">
  <div className="work-heading">
    <p className="eyebrow">Selected work</p>
    <h2>Different tools. One engineer’s curiosity.</h2>
    <p>
      Projects that show how I work across software, electronics, and connected
      systems.
    </p>
  </div>

  <div className="project-grid">
    <article className="project-card">
      <p className="project-number">01 / SOFTWARE</p>
      <h3>Taskly</h3>
      <p>
        Contributed to a ClickUp-inspired task manager, including Django REST
        APIs for authentication and task workflows.
      </p>
      <div className="project-tags">
        <span>Python</span><span>Django REST</span><span>SQL</span>
      </div>
    </article>

    <article className="project-card project-card-dark">
      <p className="project-number">02 / EMBEDDED + AI</p>
      <h3>Solar Monitoring</h3>
      <p>
        Built an ESP32 sensor pipeline for voltage and current readings, with
        Python and an ANN model to analyze system efficiency.
      </p>
      <div className="project-tags">
        <span>ESP32</span><span>Python</span><span>ANN</span>
      </div>
    </article>

    <article className="project-card">
      <p className="project-number">03 / WEB + API</p>
      <h3>Weather Forecast</h3>
      <p>
        Connected a web interface to a weather API, processing live conditions
        and forecasts from JSON data.
      </p>
      <div className="project-tags">
        <span>HTML</span><span>CSS</span><span>REST API</span>
      </div>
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
        I build web applications and backend APIs, using my problem-solving
        foundation to make useful tools.
      </p>
      <p className="focus-skills">
        Python · Django REST · APIs · React
      </p>
      <p className="focus-note">
        Currently building this portfolio with React, Django REST, and PostgreSQL.
      </p>
    </article>

    <article className="focus-card focus-card-dark">
      <p className="focus-label">02 / EMBEDDED & CORE</p>
      <h3>Embedded systems</h3>
      <p>
        I connect my EEE background with sensor data, microcontrollers, and
        practical monitoring projects.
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
        From circuits to code, I like understanding how the whole system works.
      </h2>
      <p className="about-copy">
        My Electrical and Electronics Engineering background introduced me to
        physical systems and signals. I now bring that curiosity to software
        development, backend APIs, and connected projects.
      </p>
    </div>

    <div className="about-note">
      <p className="about-note-label">WHAT I’M LOOKING FOR</p>
      <p>
        Opportunities in software development and embedded or core engineering,
        where I can keep learning and contribute to useful projects.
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