
import { GoogleGenAI } from "@google/genai";
import type { AdoptMeItem, GroundingChunk } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function fetchItemValue(itemName: string): Promise<AdoptMeItem> {
  const prompt = `
    Analyze the current trading values for the item "${itemName}" from the Roblox game 'Adopt Me!'. 
    Use information primarily sourced from the websites elvebredd.net and adoptmetradingvalues.com.
    Return ONLY a single, raw, minified JSON object with the following schema and nothing else. Do not use markdown backticks or any explanatory text.
    {
      "itemName": "string",
      "category": "string",
      "valueElvebredd": "string",
      "valueAMTV": "string",
      "demand": "string (e.g., 'High', 'Medium', 'Low', 'X/10')",
      "stability": "string (e.g., 'Stable', 'Rising', 'Falling')",
      "summary": "string (A brief summary of its trading status and value)"
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    
    const text = response.text.trim();
    
    // Sometimes the model might wrap the JSON in ```json ... ```, so we strip it.
    const cleanJsonText = text.replace(/^```json\s*|```$/g, '');
    
    const parsedData = JSON.parse(cleanJsonText);
    const sources = (response.candidates?.[0]?.groundingMetadata?.groundingChunks || []) as GroundingChunk[];
    
    return { ...parsedData, sources };

  } catch (error) {
    console.error("Error fetching or parsing data from Gemini API:", error);
    if (error instanceof SyntaxError) {
      throw new Error("Failed to parse the AI's response. The format was not valid JSON.");
    }
    throw new Error("Could not retrieve item values from the AI service.");
  }
}
