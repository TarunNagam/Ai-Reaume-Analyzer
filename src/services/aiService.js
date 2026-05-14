import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "YOUR_GEMINI_API_KEY";
const genAI = new GoogleGenerativeAI(API_KEY);

export async function generateAISummary(resumeText, jobText) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
You are an ATS resume reviewer.
Analyze this resume and return:
1. Short professional summary
2. 5 improvement suggestions
3. Best suited role

Resume:
${resumeText}

Job Description:
${jobText || "Not provided"}
`;

    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    return "AI summary unavailable right now. Please check API key or quota.";
  }
}