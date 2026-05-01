import React, { useState, useEffect, useCallback } from 'react'
import { Mic, MicOff, Terminal as TerminalIcon, Sparkles } from 'lucide-react'
import Terminal from '../components/Terminal'
import { startAdvancedVoiceAnalysis } from '../services/voiceAnalyzer'
import { getGeminiResponse } from '../services/gemini'
import { fuseEmotions } from '../utils/emotionFusion'

const Chat = () => {
  const [isListening, setIsListening] = useState(false)
  const [logs, setLogs] = useState([
    { type: 'system', content: 'EmotionAI Advanced Terminal Initialized...' },
    { type: 'system', content: 'Connecting to Gemini-1.5-Flash engine...' },
    { type: 'system', content: 'Ready for voice input. Click the mic to start.' },
  ])
  const [recognition, setRecognition] = useState(null)

  const addLog = (type, content) => {
    setLogs(prev => [...prev, { type, content }])
  }

  const handleVoiceInput = useCallback(async (text) => {
    addLog('user', text)
    
    // Simulate emotion detection for fusion (can be expanded to use real state)
    const emotionalState = fuseEmotions('neutral', 'neutral', text)
    
    addLog('system', `Analyzing sentiment... Detected State: ${emotionalState.finalMentalState}`)
    
    const aiResponse = await getGeminiResponse(text, emotionalState)
    addLog('ai', aiResponse)
  }, [])

  const [interimText, setInterimText] = useState('')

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
          addLog('system', `⚠️ ALERT: ${stress}`)
        },
        (msg) => addLog('system', msg)
      )
      setRecognition(rec)
      setIsListening(true)
      addLog('system', 'Microphone active. Listening for speech...')
    }
  }

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-140px)] flex flex-col gap-6 py-4">
      <div className="flex items-center justify-between px-2">
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <TerminalIcon className="text-primary" />
            AI Console
          </h1>
          <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">Multimodal Emotion Interface</p>
        </div>
        
        <button 
          onClick={toggleListening}
          className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all ${
            isListening 
            ? 'bg-red-500/10 border border-red-500/20 text-red-500 glow-secondary' 
            : 'bg-primary text-white glow-primary'
          }`}
        >
          {isListening ? <MicOff size={20} /> : <Mic size={20} />}
          {isListening ? 'Stop Listening' : 'Start Voice Input'}
        </button>
      </div>

      <div className="flex-1 min-h-0 relative">
        <Terminal logs={logs} />
        {interimText && (
          <div className="absolute bottom-4 left-4 right-4 p-4 glass rounded-xl border-primary/30 animate-pulse text-primary font-mono text-sm">
            <span className="opacity-50">Transcribing: </span> {interimText}...
          </div>
        )}
      </div>

      <div className="flex items-center justify-center gap-6 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl">
        <StatusBadge icon={<Sparkles size={14} />} label="Gemini 1.5 Flash" active />
        <StatusBadge icon={<Mic size={14} />} label="STT Real-time" active={isListening} />
        <StatusBadge icon={<TerminalIcon size={14} />} label="Sync Terminal" active />
      </div>
    </div>
  )
}

const StatusBadge = ({ icon, label, active }) => (
  <div className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest ${active ? 'text-green-500' : 'text-gray-600'}`}>
    <div className={`p-1 rounded-md ${active ? 'bg-green-500/10' : 'bg-gray-800'}`}>
      {icon}
    </div>
    {label}
  </div>
)

export default Chat
