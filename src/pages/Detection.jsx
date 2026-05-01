import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, Brain, Mic, Camera } from 'lucide-react'
import EmotionDetector from '../components/EmotionDetector'
import BreathingExercise from '../components/BreathingExercise'
import { fuseEmotions, getWellnessRecommendation } from '../utils/emotionFusion'

const Detection = () => {
  const [faceEmotion, setFaceEmotion] = useState('neutral')
  const [voiceStress, setVoiceStress] = useState('neutral')
  const [textEmotion, setTextEmotion] = useState('neutral')
  const [fusionResult, setFusionResult] = useState({ stressLevel: 0, finalMentalState: 'Calm' })
  const [showBreathing, setShowBreathing] = useState(false)

  // Update fusion whenever any input changes
  useEffect(() => {
    const result = fuseEmotions(faceEmotion, voiceStress, textEmotion)
    setFusionResult(result)
    
    // Automatically trigger breathing exercise if stress is too high
    if (result.stressLevel > 75) {
      setShowBreathing(true)
    }
  }, [faceEmotion, voiceStress, textEmotion])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-6">
      <AnimatePresence>
        {showBreathing && <BreathingExercise onClose={() => setShowBreathing(false)} />}
      </AnimatePresence>

      {/* Main Feed */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        <EmotionDetector onEmotionDetected={setFaceEmotion} />

        <div className="grid grid-cols-2 gap-6">
          <div className="glass p-6 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400 font-medium">Facial Expression</span>
              <Camera size={18} className="text-primary" />
            </div>
            <div className="text-2xl font-bold capitalize">{faceEmotion}</div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500" 
                style={{ width: faceEmotion === 'neutral' ? '50%' : '100%' }} 
              />
            </div>
          </div>
          <div className="glass p-6 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400 font-medium">Voice Stress</span>
              <Mic size={18} className="text-secondary" />
            </div>
            <div className="text-2xl font-bold capitalize">{voiceStress}</div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-secondary transition-all duration-500" 
                style={{ width: voiceStress === 'neutral' ? '20%' : '80%' }} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Sidebar */}
      <div className="flex flex-col gap-6">
        <div className="glass p-8 rounded-3xl flex flex-col gap-8 flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
              <Activity size={20} className="text-accent" />
            </div>
            <h2 className="text-xl font-bold">Emotion Fusion ⭐</h2>
          </div>

          <div className="flex flex-col gap-6">
            <StatItem label="Stress Index" value={`${fusionResult.stressLevel}%`} color={fusionResult.stressLevel > 50 ? "bg-red-500" : "bg-secondary"} />
            <StatItem label="Mental State" value={fusionResult.finalMentalState} color="bg-primary" />
          </div>

          <hr className="border-white/5 my-2" />

          <div className="flex flex-col gap-4">
            <h3 className="font-bold flex items-center gap-2 text-sm text-gray-400 uppercase tracking-widest">
              <Brain size={14} />
              AI Recommendation
            </h3>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm leading-relaxed text-gray-300 italic">
              "{getWellnessRecommendation(fusionResult)}"
            </div>
            {fusionResult.stressLevel > 40 && (
              <button 
                onClick={() => setShowBreathing(true)}
                className="mt-2 w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold uppercase tracking-widest transition-all"
              >
                Start Breathing Exercise
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

const StatItem = ({ label, value, color }) => (
  <div className="flex flex-col gap-2">
    <div className="flex justify-between items-center text-sm font-medium">
      <span className="text-gray-400">{label}</span>
      <span>{value}</span>
    </div>
    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
      <div className={`h-full ${color} transition-all duration-1000`} style={{ width: typeof value === 'string' && value.includes('%') ? value : '100%' }} />
    </div>
  </div>
)

export default Detection
