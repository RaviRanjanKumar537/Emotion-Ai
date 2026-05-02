import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Terminal = ({ logs }) => {
  const scrollRef = useRef()

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      })
    }
  }, [logs])

  return (
    <div className="w-full h-full bg-[#0a0a0f]/95 rounded-2xl border border-white/5 p-4 font-mono text-xs md:text-sm overflow-hidden flex flex-col shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] backdrop-blur-xl">
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/30 border border-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/30 border border-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/30 border border-green-500/50" />
          </div>
          <div className="h-4 w-px bg-white/10" />
          <span className="text-[10px] text-primary/70 uppercase tracking-[0.2em] font-black">Neural Link Established</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[8px] text-gray-500 uppercase font-bold tracking-widest">Live Stream</span>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto scrollbar-hide flex flex-col gap-3 pr-2 scroll-smooth"
      >
        <AnimatePresence mode='popLayout'>
          {logs.map((log, index) => {
            const isLast = index === logs.length - 1;
            const isAI = log.type === 'ai';
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 5, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.2 }}
                className={`flex gap-3 p-2 rounded-lg transition-colors ${
                  isAI ? 'bg-primary/5 border border-primary/10' : 
                  log.type === 'user' ? 'bg-white/5' : ''
                }`}
              >
                <span className={`shrink-0 font-bold ${
                  log.type === 'user' ? 'text-primary' : 
                  isAI ? 'text-secondary' : 
                  log.type === 'system' ? 'text-accent' : 'text-gray-500'
                }`}>
                  {log.type === 'user' ? 'USR>' : isAI ? 'AI>' : 'SYS>'}
                </span>
                <div className="flex-1 overflow-hidden">
                  <span className={`${
                    log.type === 'system' ? 'text-gray-400 italic font-light' : 
                    isAI ? 'text-gray-200' : 'text-gray-300'
                  } leading-relaxed break-words whitespace-pre-wrap`}>
                    {log.content}
                    {isAI && isLast && (
                      <span className="inline-block w-2 h-4 ml-1 bg-secondary animate-pulse align-middle" />
                    )}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {logs.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-gray-700 italic text-[10px] uppercase tracking-widest">
            Initialising core modules...
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Hardware Accel</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Secure Link</span>
          </div>
        </div>
        <span className="text-[9px] text-gray-600 font-mono">v3.1.0-stable</span>
      </div>
    </div>
  )
}

export default Terminal
