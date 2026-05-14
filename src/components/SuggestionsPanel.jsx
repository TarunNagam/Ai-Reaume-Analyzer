function SuggestionsPanel({ result }) {
  return (
    <div className="card">
      <h3>Suggestions</h3>
      <ul>
        {result.suggestions.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default SuggestionsPanel;