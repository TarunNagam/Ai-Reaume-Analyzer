function SkillsPanel({ result }) {
  return (
    <div className="card">
      <h3>Detected Skills</h3>
      <div className="tags">
        {result.skills.map((skill, i) => (
          <span key={i} className="tag">{skill}</span>
        ))}
      </div>

      <h3>Matched Keywords</h3>
      <div className="tags">
        {result.matchedKeywords.map((item, i) => (
          <span key={i} className="tag success">{item}</span>
        ))}
      </div>

      <h3>Missing Keywords</h3>
      <div className="tags">
        {result.missingKeywords.map((item, i) => (
          <span key={i} className="tag danger">{item}</span>
        ))}
      </div>
    </div>
  );
}

export default SkillsPanel;