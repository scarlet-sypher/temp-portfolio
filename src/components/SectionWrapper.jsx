import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export function SectionWrapper({ children, id, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id={id} className={`relative py-24 ${className}`}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </section>
  )
}

export function SectionLabel({ text }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="font-mono text-xs text-cyan-400/70 tracking-[0.2em] uppercase">{text}</span>
      <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/20 to-transparent max-w-24" />
    </div>
  )
}

export function SectionTitle({ children }) {
  return (
    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
      {children}
    </h2>
  )
}
