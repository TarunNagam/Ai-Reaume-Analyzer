import { techSkills, atsKeywords } from "../data/keywords";

export function extractSkills(text) {
  return techSkills.filter(skill =>
    text.toLowerCase().includes(skill.toLowerCase())
  );
}

export function matchJobDescription(resumeText, jobText) {
  if (!jobText.trim()) return { matched: [], missing: [], matchScore: 0 };

  const words = atsKeywords.filter(word =>
    jobText.toLowerCase().includes(word.toLowerCase())
  );

  const matched = words.filter(word =>
    resumeText.toLowerCase().includes(word.toLowerCase())
  );

  const missing = words.filter(word =>
    !resumeText.toLowerCase().includes(word.toLowerCase())
  );

  const matchScore = words.length
    ? Math.round((matched.length / words.length) * 100)
    : 0;

  return { matched, missing, matchScore };
}

export function analyzeResume(resumeText, jobText = "") {
  const lower = resumeText.toLowerCase();
  const skills = extractSkills(resumeText);

  const keywordHits = atsKeywords.filter(word => lower.includes(word));
  const expMatch = lower.match(/(\d+)\s*year|(\d+)\+?\s*years|(\d+)\s*internship/g);
  const expYears = expMatch ? Math.max(1, expMatch.length) : 0;
  const projects = 1;

  let score = 40 + skills.length * 3 + keywordHits.length * 2 + projects * 4 + expYears * 5;
  score = Math.max(50, Math.min(98, score));

  const jd = matchJobDescription(resumeText, jobText);

  const suggestions = [];
  if (!lower.includes("github")) suggestions.push("Add GitHub profile link.");
  if (!lower.includes("linkedin")) suggestions.push("Add LinkedIn profile link.");
  if (!lower.includes("react")) suggestions.push("Mention a React project clearly.");
  if (!lower.includes("api")) suggestions.push("Include API integration experience.");
  if (!lower.includes("achievement")) suggestions.push("Add measurable achievements with numbers.");
  if (jd.missing.length) suggestions.push(`Add missing job keywords: ${jd.missing.slice(0, 5).join(", ")}`);

  return {
    score,
    skills,
    expYears,
    projects,
    keywordHits,
    matchedKeywords: jd.matched,
    missingKeywords: jd.missing,
    matchScore: jd.matchScore,
    suggestions
  };
}