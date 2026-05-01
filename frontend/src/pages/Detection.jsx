import React, { useState, useEffect } from 'react'; import { AnimatePresence } from 'framer-motion'; import EmotionDetector from '../components/EmotionDetector'; import BreathingExercise from '../components/BreathingExercise'; import { fuseEmotions, getWellnessRecommendation } from '../utils/emotionFusion'
const Detection = () => {
  const [face, setFace] = useState('neutral'); const [stress, setStress] = useState(0); const [showBreathe, setShowBreathe] = useState(false)
  useEffect(() => { const r = fuseEmotions(face, 'neutral', 'neutral'); setStress(r.stressLevel); if (r.stressLevel > 75) setShowBreathe(true) }, [face])
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <AnimatePresence>{showBreathe && <BreathingExercise onClose={() => setShowBreathe(false)} />}</AnimatePresence>
      <div className="lg:col-span-2"><EmotionDetector onEmotionDetected={setFace} /></div>
      <div className="glass p-8 rounded-3xl">
        <h2 className="text-xl font-bold mb-4">Fusion Center</h2>
        <div className="text-sm text-gray-400">Stress: {stress}%</div>
        <div className="text-sm text-gray-300 italic mt-4">"{getWellnessRecommendation({ stressLevel: stress })}"</div>
      </div>
    </div>
  )
}; export default Detection
