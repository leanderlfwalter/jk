import { GoogleGenAI } from "@google/genai";
import { Investor } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeInvestorStrategy = async (investor: Investor): Promise<string> => {
  try {
    const prompt = `
      Analyze the investment strategy of ${investor.name} (${investor.firm}).
      Here are their top holdings: ${investor.topHoldings.map(h => `${h.name} (${h.ticker}) - ${h.allocation}%`).join(', ')}.
      
      Please provide a concise, professional summary (max 200 words) covering:
      1. Core Philosophy (e.g. Value, Growth, Macro)
      2. Risk Profile
      3. Why this portfolio composition makes sense for the current market environment.
      
      Format the output as simple Markdown.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Unable to generate analysis at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating insight. Please check API configuration.";
  }
};