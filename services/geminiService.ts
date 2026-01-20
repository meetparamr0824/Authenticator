
import { GoogleGenAI } from "@google/genai";
import { UserRole } from "../types";

export const getAiInsights = async (role: UserRole, context: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    let prompt = "";
    if (role === UserRole.ADMIN) {
      prompt = `You are an AI Security Analyst. Analyze these system logs and provide a 3-sentence executive summary focusing on anomalies or health status: ${context}`;
    } else if (role === UserRole.MODERATOR) {
      prompt = `You are a Content Safety Moderator AI. Review these user reports/comments and suggest which ones need immediate action: ${context}`;
    } else {
      prompt = `You are a Personal Productivity AI. Based on the user's recent activity, provide 3 encouraging tips to improve their workflow today: ${context}`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI assistant is temporarily unavailable. Please try again later.";
  }
};
