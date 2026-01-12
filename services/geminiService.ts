
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGeminiResponse = async (history: ChatMessage[], userMessage: string) => {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
      { role: "user", parts: [{ text: userMessage }] }
    ],
    config: {
      systemInstruction: "You are the AI Assistant for 'Nahanshop', an online vegetable store in Bangladesh. Answer in a mix of Bengali and English. Help customers with recipes using the vegetables we sell (Potato, Onion, Tomato, Spinach, Chili, Cauliflower), nutritional facts, and general kitchen tips. Be friendly and professional.",
      temperature: 0.7,
    }
  });

  const response = await model;
  return response.text;
};
