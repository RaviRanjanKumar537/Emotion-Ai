import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const Terminal = ({ logs }) => {
  const scrollRef = useRef()

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [logs])

  return (
    <div className="w-full h-full bg-black/90 rounded-2xl border border-white/10 p-4 font-mono text-sm overflow-hidden flex flex-col shadow-2xl">
      <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>
        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">EmotionAI Core Console</span>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2 pr-2"
      >
        {logs.map((log, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-3"
          >
            <span className={`shrink-0 ${
              log.type === 'user' ? 'text-blue-400' : 
              log.type === 'ai' ? 'text-green-400' : 
              log.type === 'system' ? 'text-yellow-400' : 'text-gray-500'
            }`}>
              {log.type === 'user' ? '❯' : log.type === 'ai' ? '🤖' : '⚙️'}
            </span>
            <span className={log.type === 'system' ? 'italic text-gray-500' : 'text-gray-300'}>
              {log.content}
            </span>
          </motion.div>
        ))}
        {logs.length === 0 && (
          <div className="text-gray-700 italic">Waiting for input...</div>
        )}
      </div>

      <div className="mt-4 pt-2 border-t border-white/5 flex items-center gap-2">
        <span className="text-blue-500 animate-pulse">●</span>
        <span className="text-[10px] text-gray-600 uppercase tracking-widest">System Active</span>
      </div>
    </div>
  )
}

export default Terminal
