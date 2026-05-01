const API_KEY = import.meta.env.VITE_HUGGINGFACE_API_KEY;
const URL = "https://api-inference.huggingface.co/models/bhadresh-savani/bert-base-uncased-emotion";
export const analyzeTextEmotion = async (text) => {
  if (!API_KEY) return [{ label: "neutral", score: 1.0 }];
  try {
    const res = await fetch(URL, {
      method: "POST", headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ inputs: text })
    });
    return await res.json();
  } catch { return [{ label: "neutral", score: 0.5 }]; }
};
