import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wind, X } from 'lucide-react'

const BreathingExercise = ({ onClose }) => {
  const [phase, setPhase] = useState('Inhale') // Inhale, Hold, Exhale
  const [timer, setTimer] = useState(4)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          if (phase === 'Inhale') { setPhase('Hold'); return 4; }
          if (phase === 'Hold') { setPhase('Exhale'); return 4; }
          if (phase === 'Exhale') { setPhase('Inhale'); return 4; }
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [phase])

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-xl p-6"
    >
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all"
      >
        <X />
      </button>

      <div className="flex flex-col items-center gap-12 text-center">
        <div className="flex flex-col gap-4">
          <Wind className="text-primary mx-auto" size={48} />
          <h2 className="text-4xl font-bold tracking-tight">Therapy Mode</h2>
          <p className="text-gray-400">High stress detected. Let's breathe together.</p>
        </div>

        <div className="relative flex items-center justify-center w-80 h-80">
          <motion.div
            animate={{ 
              scale: phase === 'Inhale' ? 1.5 : phase === 'Exhale' ? 1 : 1.5,
              opacity: phase === 'Hold' ? 0.8 : 1
            }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="absolute w-40 h-40 rounded-full bg-primary/20 blur-3xl"
          />
          <motion.div
            animate={{ 
              scale: phase === 'Inhale' ? 1.2 : phase === 'Exhale' ? 0.8 : 1.2,
              backgroundColor: phase === 'Inhale' ? '#3b82f6' : phase === 'Exhale' ? '#10b981' : '#8b5cf6'
            }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="w-48 h-48 rounded-full border-4 border-white/20 flex items-center justify-center relative z-10 shadow-[0_0_50px_rgba(59,130,246,0.3)]"
          >
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black uppercase tracking-widest">{phase}</span>
              <span className="text-4xl font-light opacity-50">{timer}</span>
            </div>
          </motion.div>
        </div>

        <div className="flex gap-4">
          <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase transition-all ${phase === 'Inhale' ? 'bg-primary text-white' : 'text-gray-500'}`}>Inhale</div>
          <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase transition-all ${phase === 'Hold' ? 'bg-accent text-white' : 'text-gray-500'}`}>Hold</div>
          <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase transition-all ${phase === 'Exhale' ? 'bg-secondary text-white' : 'text-gray-500'}`}>Exhale</div>
        </div>
      </div>
    </motion.div>
  )
}

export default BreathingExercise
