import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

console.log("Gemini Key Loaded:", process.env.GEMINI_API_KEY ? "YES" : "NO");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function generateWithRetry(prompt, retries = 3) {
  try {
    const result = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    return result.text;
  } catch (err) {
    console.log("Gemini error:", err?.message);

    if (retries > 0) {
      console.log("Retrying Gemini...");
      await new Promise((resolve) => setTimeout(resolve, 3000));
      return generateWithRetry(prompt, retries - 1);
    }

    throw err;
  }
}

export const cleanJson = (text) => {
  return text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
};
