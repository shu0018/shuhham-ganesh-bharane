
import { GoogleGenAI } from "@google/genai";
import { BUSINESSES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartRecommendation = async (query: string) => {
  try {
    const businessContext = JSON.stringify(BUSINESSES.map(b => ({
      name: b.name,
      category: b.category,
      desc: b.description,
      location: b.location
    })));

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are "Baramati Guide", an AI assistant for the citizens of Baramati, Maharashtra.
      Based on the following list of businesses in Baramati: ${businessContext},
      answer the user's question: "${query}".
      Keep the answer helpful, concise, and mention the location if relevant. 
      If you don't have information about a specific shop from the list, suggest the nearest category.`,
    });

    return response.text || "I'm sorry, I couldn't find specific information for that right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The Baramati Guide is currently resting. Please try again later!";
  }
};
