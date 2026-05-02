import React, { useState, useEffect, useCallback, useRef } from 'react'
import { Mic, MicOff, Terminal as TerminalIcon, Zap, Volume2 } from 'lucide-react'
import { motion } from 'framer-motion'
import Terminal from '../components/Terminal'
import { startAdvancedVoiceAnalysis } from '../services/voiceAnalyzer'
import { getGroqResponse } from '../services/groq'
import { fuseEmotions } from '../utils/emotionFusion'
import { speakText } from '../utils/textToSpeech'

const Chat = () => {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [logs, setLogs] = useState([
    { type: 'system', content: 'EmotionAI Advanced Terminal Initialized...' },
    { type: 'system', content: 'Neural Voice Engine Synced.' },
    { type: 'system', content: 'Ready for full-duplex voice chat.' },
  ])
  const [recognition, setRecognition] = useState(null)
  const [interimText, setInterimText] = useState('')
  
  const wasListeningRef = useRef(false)

  const addLog = (type, content) => {
    setLogs(prev => [...prev, { type, content }])
  }

  const updateLastLog = (content) => {
    setLogs(prev => {
      const newLogs = [...prev];
      if (newLogs.length > 0 && newLogs[newLogs.length - 1].type === 'ai') {
        newLogs[newLogs.length - 1] = { ...newLogs[newLogs.length - 1], content };
      } else {
        newLogs.push({ type: 'ai', content });
      }
      return newLogs;
    });
  }

  const handleVoiceInput = useCallback(async (text) => {
    addLog('user', text)
    
    // Stop listening while AI is thinking/speaking
    if (isListening) {
      wasListeningRef.current = true;
      recognition?.stop();
      setIsListening(false);
    }

    const emotionalState = fuseEmotions('neutral', 'neutral', text)
    addLog('system', `Sentiment Synced: ${emotionalState.finalMentalState}`)
    
    updateLastLog('...')
    
    const fullResponse = await getGroqResponse(text, emotionalState, (chunk) => {
      updateLastLog(chunk)
    })

    // Speak the response
    setIsSpeaking(true)
    speakText(fullResponse, () => {
      setIsSpeaking(false)
      // Resume listening if it was active
      if (wasListeningRef.current) {
        toggleListening();
        wasListeningRef.current = false;
      }
    })
  }, [isListening, recognition])

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop()
      setIsListening(false)
      setInterimText('')
      addLog('system', 'Voice input paused.')
    } else {
      const rec = startAdvancedVoiceAnalysis(
        (interim) => {
          setInterimText(interim)
        },
        (final) => {
          setInterimText('')
          handleVoiceInput(final)
        },
        (stress) => {
          addLog('system', `⚠️ STRESS DETECTED: ${stress}`)
        },
        (msg) => addLog('system', msg)
      )
      setRecognition(rec)
      setIsListening(true)
      addLog('system', 'Microphone Hot. Streaming to Groq...')
    }
  }

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-140px)] flex flex-col gap-6 py-4">
      <div className="flex items-center justify-between px-2">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <TerminalIcon className="text-primary" />
            Groq Voice Console
          </h1>
          <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">Llama 3.1 Neural Interface</p>
        </div>
        
        <div className="flex items-center gap-4">
          {isSpeaking && (
            <div className="flex items-center gap-2 text-secondary animate-pulse">
              <Volume2 size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest">AI Speaking...</span>
            </div>
          )}
          <button 
            onClick={toggleListening}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all ${
              isListening 
              ? 'bg-red-500/10 border border-red-500/20 text-red-500 glow-secondary scale-105' 
              : 'bg-primary text-white glow-primary hover:scale-105 active:scale-95'
            }`}
          >
            {isListening ? <MicOff size={20} className="animate-pulse" /> : <Mic size={20} />}
            {isListening ? 'Stop Listening' : 'Start Voice Input'}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 relative">
        <Terminal logs={logs} />
        
        <div className="absolute top-6 right-6 flex gap-1 items-end h-8">
          {(isListening || isSpeaking) && [1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isSpeaking ? [12, 32, 16, 40, 12][i-1] : [8, 24, 12, 32, 8][i-1],
                backgroundColor: isSpeaking ? '#10b981' : ['#3b82f6', '#8b5cf6', '#10b981', '#3b82f6', '#8b5cf6'][i-1]
              }}
              transition={{ 
                duration: isSpeaking ? 0.4 : 0.6, 
                repeat: Infinity, 
                delay: i * 0.1,
                ease: "easeInOut"
              }}
              className="w-1.5 rounded-full opacity-50"
            />
          ))}
        </div>

        {interimText && (
          <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-xl border-primary/30 shadow-2xl backdrop-blur-xl text-primary font-mono text-sm flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span className="opacity-70">Detecting: </span> {interimText}
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-6 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
        <StatusBadge icon={<Zap size={14} />} label="Llama 3.1" active />
        <StatusBadge icon={<Volume2 size={14} />} label="Neural TTS" active={isSpeaking} />
        <StatusBadge icon={<Mic size={14} />} label="Voice Active" active={isListening} />
      </div>
    </div>
  )
}

const StatusBadge = ({ icon, label, active }) => (
  <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-colors duration-500 ${active ? 'text-primary' : 'text-gray-600'}`}>
    <div className={`p-1.5 rounded-lg transition-all duration-500 ${active ? 'bg-primary/20 scale-110' : 'bg-gray-800'}`}>
      {icon}
    </div>
    {label}
  </div>
)

export default Chat
