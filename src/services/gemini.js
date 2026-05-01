/**
 * Gemini API Service for EmotionAI
 * Handles communication with Google's Gemini models for empathetic AI responses.
 */

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent";

export const getGeminiResponse = async (userMessage, emotionalState) => {
  if (!API_KEY) {
    console.warn("Gemini API Key missing. Returning fallback response.");
    return "I'm here to support you, but I need an API key to provide personalized AI guidance.";
  }

  const systemPrompt = `
    You are EmotionAI, a highly empathetic mental wellness assistant. 
    The user is currently feeling: ${emotionalState.finalMentalState} with a stress level of ${emotionalState.stressLevel}%.
    
    Guidelines:
    - Provide supportive, non-clinical emotional guidance.
    - Be brief but warm.
    - If stress is high, suggest a quick breathing exercise.
    - If dangerous patterns are detected, suggest professional help.
    - Use the detected emotions to tailor your response.
  `;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [{ text: systemPrompt + "\n\nUser Message: " + userMessage }]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 200,
        }
      }),
    });

    const data = await response.json();
    
    if (data.error) {
      console.error("Gemini API Error:", data.error.message);
      return `API Error: ${data.error.message}`;
    }

    if (!data.candidates || data.candidates.length === 0) {
      console.warn("Gemini API returned no candidates. Check safety filters or API key.");
      return "I'm processing what you said, but my AI safety filters or API settings might be blocking the response.";
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "I'm having trouble connecting to my AI brain right now, but I'm still listening.";
  }
};
