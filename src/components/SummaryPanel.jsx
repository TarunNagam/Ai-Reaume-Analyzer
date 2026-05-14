function SummaryPanel({ summary }) {
  return (
    <div className="card">
      <h3>AI Summary</h3>
      <pre className="summary-box">{summary}</pre>
    </div>
  );
}

export default SummaryPanel;