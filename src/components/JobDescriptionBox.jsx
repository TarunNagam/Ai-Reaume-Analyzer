function JobDescriptionBox({ jobText, setJobText }) {
  return (
    <div className="card">
      <h3>Job Description</h3>
      <textarea
        value={jobText}
        onChange={(e) => setJobText(e.target.value)}
        placeholder="Paste job description here..."
      />
    </div>
  );
}

export default JobDescriptionBox;