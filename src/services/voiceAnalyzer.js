/**
 * Advanced Voice Analyzer Service
 * Uses Web Speech API for real-time streaming and transcription.
 */

export const startAdvancedVoiceAnalysis = (onInterim, onFinal, onStressDetected, onSystemLog) => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    if (onSystemLog) onSystemLog("❌ Error: Speech Recognition API is not supported in your browser (Try Chrome).");
    return null;
  }

  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';

  recognition.onresult = (event) => {
    let interimTranscript = '';
    let finalTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript;
      } else {
        interimTranscript += event.results[i][0].transcript;
      }
    }

    if (interimTranscript) onInterim(interimTranscript);
    if (finalTranscript) {
      onFinal(finalTranscript);
      // Heuristic stress check
      if (finalTranscript.toLowerCase().match(/stress|anxious|tired|help|overwhelmed/)) {
        onStressDetected("Stress Detected");
      }
    }
  };

  let manuallyStopped = false;

  recognition.onerror = (event) => {
    if (event.error === 'no-speech') return; // Completely normal, just silence
    
    console.error("Speech recognition error:", event.error);
    if (onSystemLog) {
      if (event.error === 'aborted') {
        onSystemLog(`⚠️ Mic Error: aborted. Your browser/OS is blocking the Cloud Speech Service.`);
      } else {
        onSystemLog(`⚠️ Mic Error: ${event.error}. Please check your browser microphone permissions.`);
      }
    }

    // If the browser totally blocks it, stop trying to auto-restart
    if (event.error === 'not-allowed' || event.error === 'aborted') {
      manuallyStopped = true;
    }
  };

  recognition.onend = () => {
    // Only restart if the user didn't explicitly click "Stop Listening" and no fatal error occurred
    if (!manuallyStopped) {
      setTimeout(() => {
        if (!manuallyStopped) {
          try {
            recognition.start();
          } catch (e) {
            console.error("Failed to auto-restart", e);
          }
        }
      }, 1000); // 1-second delay to prevent infinite crash loops
    }
  };

  try {
    recognition.start();
  } catch (e) {
    if (onSystemLog) onSystemLog(`⚠️ Failed to start mic: ${e.message}`);
  }

  // Override stop to prevent auto-restart
  return {
    stop: () => {
      manuallyStopped = true;
      try { recognition.stop(); } catch(e) {}
    }
  };
};
