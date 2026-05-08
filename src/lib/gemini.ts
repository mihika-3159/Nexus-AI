import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

export async function generateAIResponse(prompt: string, fallbackResponse: string) {
  if (!genAI) {
    console.warn("Gemini API key not found. Using fallback logic.");
    return fallbackResponse;
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("AI Generation Error:", error);
    return fallbackResponse;
  }
}

export const NexusPrompts = {
  getOnboardingAnalysis: (data: any) => `
    Analyze this user profile for a productivity digital twin: ${JSON.stringify(data)}.
    Provide a concise behavioral profile, cognitive load estimate (0-100), and burnout risk baseline (0-100).
    Format as JSON: { profile: string, cognitiveLoad: number, burnoutRisk: number }
  `,
  getInsights: (state: any) => `
    Given this digital twin state: ${JSON.stringify(state)}.
    Generate 3 highly personalized, futuristic insights about their productivity, stress, and energy patterns.
    Format as JSON array of strings.
  `,
  getAdaptivePlan: (tasks: any, state: any) => `
    Optimize these tasks: ${JSON.stringify(tasks)} based on this state: ${JSON.stringify(state)}.
    Provide a restructured schedule for maximum efficiency and minimum burnout.
  `
};
