export const startAdvancedVoiceAnalysis = (onInterim, onFinal, onStress) => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;
  const rec = new SpeechRecognition(); rec.continuous = true; rec.interimResults = true; rec.lang = 'en-US';
  rec.onresult = (e) => {
    let interim = ''; let final = '';
    for (let i = e.resultIndex; i < e.results.length; ++i) {
      if (e.results[i].isFinal) final += e.results[i][0].transcript; else interim += e.results[i][0].transcript;
    }
    if (interim) onInterim(interim); if (final) { onFinal(final); if (final.match(/stress|anxious/i)) onStress("Stress Detected"); }
  };
  rec.onend = () => rec.start(); rec.start(); return rec;
};
