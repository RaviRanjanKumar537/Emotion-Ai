import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wind, X } from 'lucide-react'

const BreathingExercise = ({ onClose }) => {
  const [phase, setPhase] = useState('Inhale'); const [timer, setTimer] = useState(4)
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(t => {
        if (t === 1) {
          if (phase === 'Inhale') { setPhase('Hold'); return 4 }
          if (phase === 'Hold') { setPhase('Exhale'); return 4 }
          setPhase('Inhale'); return 4
        }
        return t - 1
      })
    }, 1000); return () => clearInterval(interval)
  }, [phase])
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-xl p-6">
      <button onClick={onClose} className="absolute top-8 right-8 p-3 rounded-full bg-white/5"><X /></button>
      <div className="flex flex-col items-center gap-12 text-center">
        <Wind className="text-primary" size={48} />
        <h2 className="text-4xl font-bold">Therapy Mode</h2>
        <motion.div animate={{ scale: phase === 'Inhale' ? 1.5 : phase === 'Exhale' ? 1 : 1.5 }} transition={{ duration: 4 }} className="w-48 h-48 rounded-full border-4 border-white/20 flex items-center justify-center">
          <div className="flex flex-col items-center"><span className="text-2xl font-black uppercase">{phase}</span><span className="text-4xl font-light opacity-50">{timer}</span></div>
        </motion.div>
      </div>
    </motion.div>
  )
}
export default BreathingExercise
