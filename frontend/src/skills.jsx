function Skills() {
  const softwareSkills = [
    'Python',
    'Django REST Framework',
    'React',
    'JavaScript',
    'HTML',
    'CSS',
    'PostgreSQL',
    'REST APIs',
  ]

  const embeddedSkills = [
    'EEE',
    'ESP32',
    'Arduino IDE',
    'IoT',
    'Voltage Sensors',
    'Current Sensors',
    'Electrical Testing',
    'Troubleshooting',
  ]

  return (
    <section className="focus-section skills-section" id="skills">
      <p className="eyebrow">Skills snapshot</p>
      <h2>Software and embedded skills, side by side.</h2>

      <div className="focus-grid">
        <article className="focus-card">
          <p className="focus-label">01 / SOFTWARE &amp; BACKEND</p>
          <div className="project-tags">
            {softwareSkills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </article>

        <article className="focus-card focus-card-dark">
          <p className="focus-label">02 / EMBEDDED &amp; CORE</p>
          <div className="project-tags">
            {embeddedSkills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </article>
      </div>

      <p className="focus-note">Tools: Git · GitHub · VS Code</p>
    </section>
  )
}

export default Skills