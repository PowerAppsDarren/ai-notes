import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const summarizeText = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Summarize the following text concisely, in one or two sentences:\n\n---\n${text}\n---`,
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing text:", error);
    throw new Error("Failed to communicate with the AI service.");
  }
};

export const elaborateText = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Elaborate on the following idea or text, expanding it into a short paragraph:\n\n---\n${text}\n---`,
    });
    return response.text;
  } catch (error) {
    console.error("Error elaborating text:", error);
    throw new Error("Failed to communicate with the AI service.");
  }
};

export const translateText = async (text: string, language: string): Promise<string> => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Translate the following text into ${language}. Only return the translated text, without any additional explanation or introduction.:\n\n---\n${text}\n---`,
      });
      return response.text;
    } catch (error) {
      console.error(`Error translating text to ${language}:`, error);
      throw new Error("Failed to communicate with the AI service.");
    }
  };
