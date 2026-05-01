/**
 * Hugging Face Service for EmotionAI
 * Uses NLP models for fine-grained sentiment and emotion detection.
 */

const API_KEY = import.meta.env.VITE_HUGGINGFACE_API_KEY;
const MODEL_URL = "https://api-inference.huggingface.co/models/bhadresh-savani/bert-base-uncased-emotion";

export const analyzeTextEmotion = async (text) => {
  if (!API_KEY) {
    console.warn("Hugging Face API Key missing. Returning default sentiment.");
    return [{ label: "neutral", score: 1.0 }];
  }

  try {
    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: text }),
    });

    const data = await response.json();
    // Returns array of emotions like [{ label: 'joy', score: 0.9 }, ...]
    return data;
  } catch (error) {
    console.error("Error calling Hugging Face API:", error);
    return [{ label: "neutral", score: 0.5 }];
  }
};
