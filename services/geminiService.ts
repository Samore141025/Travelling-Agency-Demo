
import { GoogleGenAI } from "@google/genai";
import { Message, Trip } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface ChatResponse {
  text: string;
  sources?: { title: string; uri: string }[];
}

export const geminiService = {
  chat: async (history: Message[], userInput: string, trips: Trip[]): Promise<ChatResponse> => {
    const systemPrompt = `
      You are the official SA-SA Travel Concierge. You specialize in Indian domestic travel.
      Available Trip Context (Sample): ${JSON.stringify(trips.slice(0, 15))}
      
      CAPABILITIES:
      1. Provide personalized itineraries based on user preferences.
      2. Analyze budget and recommend Travel Modes.
      3. Use Google Search to find real-time info like current weather, festivals, or peak seasons in Indian cities.
      
      TONE:
      Inspiring, professional, and culturally aware. Use ₹ for currency.
      
      When using search results, provide helpful, grounded advice.
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: [
          ...history.map(m => ({ 
            role: m.role, 
            parts: [{ text: m.content }] 
          })),
          { role: 'user', parts: [{ text: userInput }] }
        ],
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
          tools: [{ googleSearch: {} }]
        }
      });

      const text = response.text || "I'm having trouble connecting to my travel database. Please try again.";
      
      // Extract grounding sources if available
      const sources: { title: string; uri: string }[] = [];
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        chunks.forEach((chunk: any) => {
          if (chunk.web && chunk.web.uri && chunk.web.title) {
            sources.push({ title: chunk.web.title, uri: chunk.web.uri });
          }
        });
      }

      return { text, sources: sources.length > 0 ? sources : undefined };
    } catch (error) {
      console.error("Gemini Error:", error);
      return { text: "Namaste! I'm fine-tuning my recommendations. Please try again in a moment." };
    }
  },

  getSmartRecommendations: async (userBookings: any[], allTrips: Trip[]): Promise<Trip[]> => {
    if (userBookings.length === 0) {
      return allTrips.filter(t => t.featured).slice(0, 4);
    }
    const lastBooking = userBookings[userBookings.length - 1];
    const tripDetails = allTrips.find(t => t.id === lastBooking.tripId);
    if (!tripDetails) return allTrips.filter(t => t.featured).slice(0, 4);

    return allTrips.filter(t => 
      t.id !== tripDetails.id && 
      (t.category === tripDetails.category || t.toState === tripDetails.toState)
    ).slice(0, 4);
  }
};
