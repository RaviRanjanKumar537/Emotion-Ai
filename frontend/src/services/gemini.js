const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";
export const getGeminiResponse = async (msg, state) => {
  if (!API_KEY) return "API key missing.";
  const prompt = `User feeling: ${state.finalMentalState} (${state.stressLevel}%). Msg: ${msg}`;
  try {
    const res = await fetch(`${URL}?key=${API_KEY}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    if (data.error) return `API Error: ${data.error.message}`;
    if (!data.candidates) return "No AI response (Safety/Key issue).";
    return data.candidates[0].content.parts[0].text;
  } catch { return "Error connecting to AI."; }
};
