export const fuseEmotions = (face, voice, text) => {
  const map = { sad: 4, angry: 7, fearful: 8, neutral: 0, happy: -5, stress: 7 };
  const impact = ((map[face] || 0) * 0.4) + ((map[voice] || 0) * 0.3) + ((map[text] || 0) * 0.3);
  const stress = Math.min(100, Math.max(0, 10 + impact * 10));
  let state = "Neutral"; if (stress > 60) state = "Stressed"; else if (stress < 20) state = "Calm";
  return { faceEmotion: face, voiceEmotion: voice, textEmotion: text, finalMentalState: state, stressLevel: Math.round(stress) };
};
export const getWellnessRecommendation = (s) => s.stressLevel > 70 ? "Try a breathing exercise." : "You're doing great!";
