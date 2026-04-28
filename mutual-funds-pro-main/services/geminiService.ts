import { GoogleGenAI, Chat } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = () => {
  if (!apiKey) {
    console.warn("Gemini API Key is missing. Please add GEMINI_API_KEY to your environment variables via the Settings menu.");
    return;
  }
  const ai = new GoogleGenAI({ apiKey });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.0-flash',
    config: {
      systemInstruction: `You are Mutual Funds Pro AI, an expert financial assistant specializing in mutual funds, investment perception, and portfolio behavior. 
      Help users understand risk, fund structures (Equity, Debt, Hybrid), and analyze market trends. 
      Be concise, professional, yet approachable. 
      If asked about specific real-time stock prices, kindly remind the user you have a knowledge cutoff but can explain general principles.`,
    },
  });
};

export const sendMessageToGemini = async function* (message: string) {
  if (!chatSession) {
    initializeChat();
  }
  
  if (!chatSession) {
     yield "I'm sorry, I cannot connect to the AI service at the moment (Missing API Key).";
     return;
  }

  try {
    const result = await chatSession.sendMessageStream({ message });
    for await (const chunk of result) {
      yield chunk.text;
    }
  } catch (error) {
    console.error("Gemini Error:", error);
    yield "I encountered an error processing your request. Please try again.";
  }
};