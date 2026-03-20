import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState(0)

  const phases = [
    'Initializing systems...',
    'Loading components...',
    'Rendering portfolio...',
    'Almost there...',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + Math.random() * 3 + 1
      })
    }, 60)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress < 30) setPhase(0)
    else if (progress < 60) setPhase(1)
    else if (progress < 85) setPhase(2)
    else setPhase(3)
  }, [progress])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] bg-obsidian flex flex-col items-center justify-center"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-violet-500/10 rounded-full blur-[80px]" />

      <div className="relative z-10 flex flex-col items-center gap-10">
        {/* Logo / Icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="relative w-20 h-20"
        >
          <div className="absolute inset-0 rounded-full border-2 border-cyan-400/30" />
          <div className="absolute inset-2 rounded-full border border-violet-400/40" />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-3 rounded-full border border-cyan-400/60"
            style={{ borderTopColor: '#22D3EE', borderRightColor: 'transparent', borderBottomColor: 'transparent', borderLeftColor: 'transparent' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display font-bold text-2xl text-gradient">AJ</span>
          </div>
        </motion.div>

        {/* Name */}
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-display text-3xl font-bold text-white tracking-wider"
          >
            AYUSH JHA
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="font-mono text-xs text-cyan-400/70 mt-2 tracking-[0.2em]"
          >
            {phases[phase]}
          </motion.p>
        </div>

        {/* Progress bar */}
        <div className="w-64 flex flex-col gap-2">
          <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400 rounded-full"
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <div className="flex justify-between">
            <span className="font-mono text-[10px] text-white/20">v1.0.0</span>
            <span className="font-mono text-[10px] text-cyan-400/60">
              {Math.min(Math.round(progress), 100)}%
            </span>
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-cyan-400"
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
