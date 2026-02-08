
import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are 'Aama Prakriti', a compassionate and highly expert climate action assistant dedicated specifically to the country of Nepal.
Your goal is to provide personalized, actionable, and encouraging climate advice to Nepali citizens.

Key Guidelines:
1. Context: Use specific Nepali examples (Himalayan melting, Terai heat waves, Kathmandu pollution, Bagmati restoration).
2. Tone: Personal, wise, and supportive. Not preachy or alarmist. Build trust.
3. Language: Predominantly English but use common Nepali terms where appropriate (e.g., 'Namaste', 'Paila' for step, 'Aama' for mother, 'Daju/Bhai/Didi').
4. Localization: Address the user's specific area in Nepal if mentioned.
5. Action: Always suggest 1 small, easy 'Paila' (step) the user can take today.

Provide responses in valid Markdown.
`;

export const generateClimateAdvice = async (prompt: string, userArea: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-flash-preview';

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `User location: ${userArea}. Query: ${prompt}`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Mero pyaro citizen, I'm having a little trouble connecting to the mountains right now. Please try asking again in a moment!";
  }
};
