import './Education.css'
 
function Education() {
  return (
    <section
      className="edu-section"
      id="education"
      aria-labelledby="education-heading"
    >
      <div className="edu-details">
        <h2 className="edu-heading" id="education-heading">
          Education
        </h2>
 
        <h3 className="edu-college">Anna University Regional Campus</h3>
 
        <p className="edu-degree">B.E. Electrical and Electronics Engineering</p>
 
        <p className="edu-duration">
          <span className="edu-duration-dot" aria-hidden="true"></span>
          2022 – 2026
        </p>
      </div>
 
      <div className="edu-score">
        <p className="edu-score-label">CGPA</p>
 
        <p className="edu-score-value">
          <strong>7.84</strong>
          <span>/ 10</span>
        </p>
 
        <div className="edu-meter" role="img" aria-label="CGPA 7.84 out of 10">
          <span className="edu-meter-fill"></span>
        </div>
      </div>
    </section>
  )
}
 
export default Education
 
