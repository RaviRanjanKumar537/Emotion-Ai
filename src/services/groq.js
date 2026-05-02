/**
 * Groq API Service for EmotionAI
 * Handles communication with Groq's Llama models with streaming support.
 */

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

export const getGroqResponse = async (userMessage, emotionalState, onChunk) => {
  if (!API_KEY) {
    console.warn("Groq API Key missing.");
    return "Please add your Groq API Key to the .env file to enable Llama 3.1.";
  }

  const systemPrompt = `
    You are EmotionAI, an advanced, high-speed empathetic assistant powered by Groq and Llama 3.1.
    The user's detected emotional state: ${emotionalState.finalMentalState} (Stress: ${emotionalState.stressLevel}%).
    
    Guidelines:
    - Respond instantly and empathetically.
    - Keep responses concise, ideal for a terminal interface.
    - Use the emotional context to personalize the conversation.
    - If stress is high, offer comfort and a breathing tip.
  `;

  try {
    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 500,
        stream: true,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Failed to fetch from Groq");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let fullText = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("\n");

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const dataStr = line.slice(6);
          if (dataStr === "[DONE]") break;

          try {
            const data = JSON.parse(dataStr);
            const content = data.choices[0]?.delta?.content || "";
            if (content) {
              fullText += content;
              if (onChunk) onChunk(fullText);
            }
          } catch (e) {
            // Ignore incomplete JSON chunks
          }
        }
      }
    }

    return fullText;
  } catch (error) {
    console.error("Error calling Groq API:", error);
    return `Error: ${error.message}`;
  }
};

export const getGroqRecommendation = async (emotionalState) => {
  if (!API_KEY) return null;

  const prompt = `The user's current stress is ${emotionalState.stressLevel}% and state is "${emotionalState.finalMentalState}". Provide a single, short, empathetic sentence of wellness advice. No quotes.`;

  try {
    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "You are a concise, empathetic AI wellness coach." },
          { role: "user", content: prompt }
        ],
        temperature: 0.6,
        max_tokens: 50,
      }),
    });

    const data = await response.json();
    return data.choices[0]?.message?.content?.trim() || null;
  } catch (error) {
    console.error("Recommendation Error:", error);
    return null;
  }
};
