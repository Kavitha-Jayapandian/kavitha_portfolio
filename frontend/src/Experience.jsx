import { useEffect, useState } from 'react'
const API_BASE_URL = import.meta.env.VITE_API_URL || '';


function Experience() {
  const [experiences, setExperiences] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadExperiences() {
      try {
        const response = await fetch(`${API_BASE_URL}/api/experiences/`)

        if (!response.ok) {
          throw new Error('The experience request failed.')
        }

        const data = await response.json()
        setExperiences(Array.isArray(data) ? data : data.results ?? [])
      } catch {
        setError('Could not load experience entries. Check that Django is running.')
      } finally {
        setLoading(false)
      }
    }

    loadExperiences()
  }, [])

  const categoryLabels = {
    software: 'SOFTWARE DEVELOPMENT',
    embedded: 'EMBEDDED & CORE',
    industry: 'ELECTRICAL & MANUFACTURING',
  }

  return (
    <section className="experience-section" id="experience">
      <div className="experience-heading">
        <p className="eyebrow">Experience &amp; training</p>
        <h2>Learning by working with real systems.</h2>
      </div>

      {loading && <p>Loading experience...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && experiences.length === 0 && (
        <p>No experience entries have been added yet.</p>
      )}

      {!loading && !error && experiences.length > 0 && (
        <div className="experience-list">
          {experiences.map((item) => (
            <article
              className={`experience-card experience-card-${item.category}`}
              key={item.id}
            >
              <p className="experience-period">{item.period}</p>

              <div className="experience-content">
                <p className="experience-category">
                  {categoryLabels[item.category] ?? item.category.toUpperCase()}
                </p>
                <h3>{item.role}</h3>
                <p className="experience-organization">{item.organization}</p>
                <p className="experience-summary">{item.summary}</p>

                {item.details && (
                  <p className="experience-details">{item.details}</p>
                )}

                {item.technologies.length > 0 && (
                  <div className="project-tags">
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Experience