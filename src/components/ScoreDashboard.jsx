function ScoreDashboard({ result }) {
  return (
    <div className="card score-card">
      <h3>ATS Score</h3>
      <div className="score-circle">{result.score}</div>
      <div className="mini-grid">
        <div>
          <span>Projects</span>
          <strong>{result.projects}</strong>
        </div>
        <div>
          <span>Experience</span>
          <strong>{result.expYears}+ yrs</strong>
        </div>
        <div>
          <span>JD Match</span>
          <strong>{result.matchScore}%</strong>
        </div>
      </div>
    </div>
  );
}

export default ScoreDashboard;