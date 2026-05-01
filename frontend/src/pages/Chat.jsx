import React, { useState, useCallback } from 'react'; import { Mic, MicOff, Terminal as Icon } from 'lucide-react'; import Terminal from '../components/Terminal'; import { startAdvancedVoiceAnalysis } from '../services/voiceAnalyzer'; import { getGeminiResponse } from '../services/gemini'; import { fuseEmotions } from '../utils/emotionFusion'
const Chat = () => {
  const [listening, setListening] = useState(false); const [logs, setLogs] = useState([{ type: 'system', content: 'Console ready.' }]); const [rec, setRec] = useState(null)
  const addLog = (type, content) => setLogs(p => [...p, { type, content }])
  const handleInput = useCallback(async (text) => {
    addLog('user', text); const state = fuseEmotions('neutral', 'neutral', text);
    const res = await getGeminiResponse(text, state); addLog('ai', res)
  }, [])
  const toggle = () => {
    if (listening) { rec?.stop(); setListening(false); addLog('system', 'Paused.') }
    else { const r = startAdvancedVoiceAnalysis(() => {}, handleInput, (s) => addLog('system', s)); setRec(r); setListening(true); addLog('system', 'Listening...') }
  }
  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-140px)] flex flex-col gap-6">
      <div className="flex justify-between"><h1 className="text-2xl font-bold flex items-center gap-2"><Icon/> AI Console</h1><button onClick={toggle} className="px-6 py-2 bg-primary rounded-xl">{listening ? <MicOff/> : <Mic/>} {listening ? 'Stop' : 'Start'}</button></div>
      <div className="flex-1 min-h-0"><Terminal logs={logs} /></div>
    </div>
  )
}; export default Chat
