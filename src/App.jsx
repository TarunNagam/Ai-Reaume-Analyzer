import { useState } from "react";
import UploadBox from "./components/UploadBox";
import JobDescriptionBox from "./components/JobDescriptionBox";
import ScoreDashboard from "./components/ScoreDashboard";
import SkillsPanel from "./components/SkillsPanel";
import SuggestionsPanel from "./components/SuggestionsPanel";
import SummaryPanel from "./components/SummaryPanel";
import { analyzeResume } from "./services/analyzer";
import { generateAISummary } from "./services/aiService";
import "./index.css";

const sampleResume = `Nagam Tarun
Hyderabad, Telangana
B.Tech Computer Science Engineering

Skills:
HTML, CSS, JavaScript, React, Node.js, SQL, Git, Python

Projects:
AI Resume Analyzer
Portfolio Website
Chatbot UI
Student Dashboard

Experience:
1 year internship projects and freelance work

Achievements:
Solved 250+ coding problems and built responsive web applications.`;

const sampleJD = `We are hiring a Frontend Developer with skills in React, JavaScript, CSS, responsive design, API integration, Git, teamwork, debugging, and UI development.`;

function App() {
  const [resumeText, setResumeText] = useState(sampleResume);
  const [jobText, setJobText] = useState(sampleJD);
  const [result, setResult] = useState(analyzeResume(sampleResume, sampleJD));
  const [summary, setSummary] = useState("Click analyze to generate AI summary.");

  const handleAnalyze = async () => {
    const analysis = analyzeResume(resumeText, jobText);
    setResult(analysis);

    const aiText = await generateAISummary(resumeText, jobText);
    setSummary(aiText);
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>AI Resume Analyzer</h1>
        <p>Smart ATS score, keyword match, and AI suggestions without backend.</p>
      </header>

      <div className="top-grid">
        <UploadBox setResumeText={setResumeText} />
        <JobDescriptionBox jobText={jobText} setJobText={setJobText} />
      </div>

      <div className="editor-grid">
        <div className="card">
          <h3>Resume Text</h3>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste resume text here..."
          />
          <button onClick={handleAnalyze}>Analyze Resume</button>
        </div>

        <ScoreDashboard result={result} />
      </div>

      <div className="result-grid">
        <SkillsPanel result={result} />
        <SuggestionsPanel result={result} />
      </div>

      <SummaryPanel summary={summary} />
    </div>
  );
}

export default App;