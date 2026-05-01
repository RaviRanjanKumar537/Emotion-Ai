/**
 * Emotion Fusion Engine ⭐
 * The core innovation of EmotionAI.
 * Combines facial, voice, and text signals into a unified mental state.
 */

export const fuseEmotions = (faceEmotion, voiceStress, textSentiment) => {
  // Mapping of emotions to stress impact (-10 to 10)
  const impactMap = {
    sad: 4,
    angry: 7,
    fearful: 8,
    surprised: 2,
    neutral: 0,
    happy: -5,
    disgusted: 5,
    anxiety: 6,
    stress: 7,
    hopeless: 9,
  };

  // 1. Calculate weighted stress level
  let baseStress = 10; // Baseline
  
  // Weights for different sources
  const weights = {
    face: 0.4,
    voice: 0.3,
    text: 0.3
  };

  const faceImpact = impactMap[faceEmotion?.toLowerCase()] || 0;
  const voiceImpact = impactMap[voiceStress?.toLowerCase()] || 0;
  const textImpact = impactMap[textSentiment?.toLowerCase()] || 0;

  const totalImpact = (faceImpact * weights.face) + 
                      (voiceImpact * weights.voice) + 
                      (textImpact * weights.text);

  // Normalize to 0-100
  const finalStressLevel = Math.min(100, Math.max(0, (baseStress + totalImpact * 10)));

  // 2. Determine final mental state category
  let state = "Neutral";
  if (finalStressLevel > 80) state = "High Stress / Crisis";
  else if (finalStressLevel > 60) state = "Anxious";
  else if (finalStressLevel > 40) state = "Stressed";
  else if (finalStressLevel < 20) state = "Calm / Happy";

  return {
    faceEmotion: faceEmotion || "neutral",
    voiceEmotion: voiceStress || "neutral",
    textEmotion: textSentiment || "neutral",
    finalMentalState: state,
    stressLevel: Math.round(finalStressLevel)
  };
};

export const getWellnessRecommendation = (state) => {
  if (state.stressLevel > 70) {
    return "High stress detected. Let's try a 1-minute deep breathing exercise to center ourselves.";
  }
  if (state.faceEmotion === "sad") {
    return "You seem a bit down. Remember that it's okay to feel this way. Want to listen to some calming music?";
  }
  return "You're doing great! Keep maintaining this positive momentum.";
};
